package com.ethemguenes.sprechtheater.ui

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.unit.dp
import androidx.navigation.NavHostController
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import com.ethemguenes.sprechtheater.Graph
import com.ethemguenes.sprechtheater.Mode
import com.ethemguenes.sprechtheater.core.*
import com.ethemguenes.sprechtheater.data.RecordingEntity
import com.ethemguenes.sprechtheater.data.ReviewEntity
import kotlinx.coroutines.launch
import java.io.File
import java.time.Instant
import java.time.LocalDate
import java.time.ZoneId
import java.time.format.DateTimeFormatter
import java.util.Locale

private val turkish = Locale.forLanguageTag("tr")
private val dateTime = DateTimeFormatter.ofPattern("d MMMM HH:mm", turkish)
private val dayMonth = DateTimeFormatter.ofPattern("d MMMM", turkish)

fun day(at: Long): String = Instant.ofEpochMilli(at).atZone(ZoneId.systemDefault()).format(dayMonth)

private fun dueText(r: ReviewEntity, today: Long) = when {
    r.learned -> "Öğrenildi"
    r.dueDay <= today -> "Bugün tekrar"
    r.dueDay == today + 1 -> "Yarın tekrar"
    else -> "${r.dueDay - today} gün sonra (${LocalDate.ofEpochDay(r.dueDay).format(dayMonth)})"
}

@Composable
private fun ReviewCard(graph: Graph, r: ReviewEntity, showMistake: Boolean) {
    val scope = rememberCoroutineScope(); val today = graph.today()
    var open by remember(r.key) { mutableStateOf(false) }
    Sheet(Modifier.padding(top = 10.dp), onClick = { open = !open }) {
        Text(r.de, style = deSmall)
        if (r.tr.isNotBlank()) Soft(r.tr)
        if (showMistake) {
            if (r.lastHeard.isNotBlank()) { Gap(6); Text("Senin söylediğin: ${r.lastHeard}") }
            if (r.lastNote.isNotBlank()) Text(r.lastNote, color = LocalInk.current.red)
        }
        Gap(4)
        Text(dueText(r, today) + if (r.errors > 0) " · ${r.errors} hata" else "", style = MaterialTheme.typography.labelMedium, color = LocalInk.current.accent)
        if (open) {
            Gap(8); Soft("Tekrar tarihini ayarla")
            Choices(Spacing.intervals, if (r.learned) -1L else Spacing.intervals[r.stage.coerceIn(0, 4)], { "$it gün" }) { d ->
                scope.launch { graph.dao.save(r.with(Spacing.reschedule(r.card, d, today))) }
            }
            TextButton({ scope.launch { graph.dao.deleteReview(r.key) } }) { Text("Listeden çıkar", color = LocalInk.current.red) }
        }
    }
}

@Composable
fun ReviewHome(graph: Graph, nav: NavHostController) {
    val all by graph.dao.reviews().collectAsStateWithLifecycle(emptyList())
    val mistakes by graph.dao.mistakes().collectAsStateWithLifecycle(emptyList())
    val minutes = graph.settings.flow.collectAsStateWithLifecycle().value.minutes
    val due = all.count { !it.learned && it.dueDay <= graph.today() }
    val notes = mistakes.mapNotNull { it.note }
    val lessons = MiniLessons.from(notes)
    Page("Akıllı tekrar", null) {
        Sheet(color = LocalInk.current.accentBg) {
            Text("$due", style = deLarge); Text(if (due == 0) "Bugün tekrar yok. Cümleler 1, 3, 7, 14 ve 30 gün arayla geri gelir." else "cümlenin tekrar günü geldi.")
            if (due > 0) { Gap(); BigButton("Sesli tekrara başla", icon = Ic.Mic) { nav.navigate("review") }; Gap(6); Soft("$minutes dakikalık programında ${DailyPlan.reviewCount(minutes, due)} cümle sorulur.") }
        }
        SectionTitle("Sana özel mini dersler")
        if (lessons.isEmpty()) Soft("Aynı türden hata ${MiniLessons.MIN} kez tekrarlanınca o konudan kısa bir ders burada açılır.")
        lessons.forEach { m -> GoRow(Ic.School, m.kind.lessonTr, "${m.total} hatadan ${m.items.size} cümle") { nav.navigate("practice/${Mode.MINI}/${m.kind.name}") } }
        SectionTitle("Hata türlerim")
        if (notes.isEmpty()) Soft("Henüz kayıtlı hata yok. Kontrolde bulunan hatalar türüne göre burada toplanır.")
        else MistakeKind.entries.forEach { k ->
            val n = notes.filter { it.kind == k }
            if (n.isNotEmpty()) GoRow(Ic.List, k.titleTr, "${n.distinctBy { it.key }.size} cümlede", trailing = "${n.sumOf { it.count }} kez") { nav.navigate("hatalar/${k.name}") }
        }
        SectionTitle("Cümleler")
        GoRow(Ic.Book, "Hata defterim", "${all.count { it.errors > 0 }} cümle") { nav.navigate("mistakes") }
        GoRow(Ic.History, "Bütün tekrar kartları", "${all.size} cümle, tarihleriyle") { nav.navigate("due") }
    }
}

/** Ses tanıma yanılabilir: yanlış kaydedilen hatayı kullanıcı siler. */
@Composable
fun MistakeKindScreen(graph: Graph, kindName: String, nav: NavHostController, back: () -> Unit) {
    val kind = MistakeKind.entries.firstOrNull { it.name == kindName } ?: return Page("", back) {}
    val all by graph.dao.mistakes().collectAsStateWithLifecycle(emptyList())
    val scope = rememberCoroutineScope(); val mine = all.filter { it.kind == kindName }
    Page(kind.titleTr, back) {
        Text(kind.tipTr)
        if (mine.sumOf { it.count } >= MiniLessons.MIN) { Gap(); BigButton("Mini derse başla", icon = Ic.School) { nav.navigate("practice/${Mode.MINI}/$kindName") } }
        mine.forEach { m ->
            Sheet(Modifier.padding(top = 10.dp)) {
                Text(m.de, style = deSmall); if (m.tr.isNotBlank()) Soft(m.tr); Gap(6)
                if (m.want.isNotBlank()) Text("Olması gereken: ${m.want}", color = LocalInk.current.green)
                if (m.got.isNotBlank()) Text("Duyulan: ${m.got}", color = LocalInk.current.red)
                Soft("${m.count} kez")
                TextButton({ scope.launch { graph.dao.delete(m) } }, contentPadding = PaddingValues(0.dp)) { Text("Bu bir hata değildi, sil") }
            }
        }
        if (mine.isEmpty()) { Gap(); Text("Bu türde kayıtlı hata kalmadı.") }
    }
}

@Composable
fun MistakesScreen(graph: Graph, back: () -> Unit) {
    val all by graph.dao.reviews().collectAsStateWithLifecycle(emptyList())
    val mistakes = all.filter { it.errors > 0 }.sortedByDescending { it.errors }
    Page("Hata defterim", back) {
        if (mistakes.isEmpty()) Text("Defterin boş. Kontrolde hatalı çıkan cümleler buraya kendiliğinden yazılır.")
        else Soft("Tarihi değiştirmek için cümleye dokun.")
        mistakes.forEach { ReviewCard(graph, it, true) }
    }
}

@Composable
fun DueScreen(graph: Graph, back: () -> Unit, start: () -> Unit) {
    val all by graph.dao.reviews().collectAsStateWithLifecycle(emptyList())
    val today = graph.today()
    val (due, later) = all.filter { !it.learned }.partition { it.dueDay <= today }
    Page("Tekrar kartları", back) {
        if (due.isEmpty()) Text("Bugün tekrar yok. Cümleler 1, 3, 7, 14 ve 30 gün arayla geri gelir.")
        else { Text("Bugün ${due.size} cümle var."); Gap(); BigButton("Sesli tekrara başla", onClick = start) }
        due.forEach { ReviewCard(graph, it, false) }
        if (later.isNotEmpty()) { SectionTitle("Sırada"); later.forEach { ReviewCard(graph, it, false) } }
        val learned = all.filter { it.learned }
        if (learned.isNotEmpty()) { SectionTitle("Öğrenilenler"); learned.forEach { ReviewCard(graph, it, false) } }
    }
}

@Composable
fun ProgressScreen(graph: Graph, nav: NavHostController) {
    val today = graph.today()
    val reviews by graph.dao.reviews().collectAsStateWithLifecycle(emptyList())
    val spoken by graph.dao.spokenWell().collectAsStateWithLifecycle(0)
    val attempts by remember { graph.dao.attemptsSince(today - 29) }.collectAsStateWithLifecycle(emptyList())
    val time by graph.dao.studyTime().collectAsStateWithLifecycle(emptyList())
    val days by graph.dao.progress().collectAsStateWithLifecycle(emptyList())
    val lessons by graph.lessons.infos.collectAsStateWithLifecycle(emptyList())
    val seconds = time.associate { it.day to it.seconds }
    val studied = seconds.filterValues { it >= 60 }.keys
    // Bugün henüz çalışılmadıysa seri dünden sayılır.
    val streak = generateSequence(if (today in studied) today else today - 1) { it - 1 }.takeWhile { it in studied }.count()
    Page("Gelişim", null, { IconAction(Ic.Settings, "Ayarlar") { nav.navigate("settings") } }) {
        TextCard {
            Text("$spoken", style = deLarge); Text("farklı alıştırmada doğru yaptın.")
            Gap(10); Text("Art arda $streak gün · öğrenilen cümle: ${reviews.count { it.learned }} · tekrarda: ${reviews.count { !it.learned }}")
        }
        SectionTitle("Üç beceri, son 30 gün")
        val bySkill = attempts.groupBy { a -> Mode.entries.firstOrNull { it.name == a.mode }?.skill }
        Skill.entries.forEach { s ->
            val a = bySkill[s].orEmpty(); val good = a.count { it.good }; val self = a.count { it.self }
            Sheet(Modifier.padding(bottom = 10.dp)) {
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Text(s.titleTr, Modifier.weight(1f), style = MaterialTheme.typography.titleSmall)
                    Text(if (a.isEmpty()) "–" else "%${good * 100 / a.size}", style = MaterialTheme.typography.titleLarge, color = LocalInk.current.accent)
                }
                Gap(6)
                Box(Modifier.fillMaxWidth().height(8.dp).clip(RoundedCornerShape(4.dp)).background(LocalInk.current.line)) { if (a.isNotEmpty()) Box(Modifier.fillMaxHeight().fillMaxWidth(good.toFloat() / a.size).background(LocalInk.current.green)) }
                Gap(6)
                Soft(if (a.isEmpty()) "${s.aboutTr}. Henüz deneme yok." else "${s.aboutTr}: ${a.size} denemede $good." + if (self > 0) " $self tanesine sen karar verdin." else "")
            }
        }
        Soft("Oranlar doğru söylenen sözleri ya da doğru seçilen anlamları sayar; telaffuz puanı değildir.")
        SectionTitle("Son yedi gün")
        val goal = graph.settings.value.minutes
        val max = maxOf(goal * 60L, (0..6).maxOf { seconds[today - it] ?: 0 })
        for (i in 6 downTo 0) {
            val d = today - i; val min = (seconds[d] ?: 0) / 60
            Row(Modifier.fillMaxWidth().padding(vertical = 4.dp).semantics(mergeDescendants = true) { contentDescription = "${LocalDate.ofEpochDay(d).format(dayMonth)}: $min dakika" }, verticalAlignment = Alignment.CenterVertically) {
                Text(if (i == 0) "Bugün" else LocalDate.ofEpochDay(d).format(dayMonth), Modifier.width(96.dp), style = MaterialTheme.typography.bodyMedium)
                Box(Modifier.weight(1f).height(14.dp).clip(RoundedCornerShape(3.dp)).background(LocalInk.current.line)) {
                    Box(Modifier.fillMaxHeight().fillMaxWidth(((seconds[d] ?: 0).toFloat() / max).coerceIn(0f, 1f)).background(if (min >= goal) LocalInk.current.green else LocalInk.current.accent))
                }
                Text("$min dk", Modifier.width(60.dp).padding(start = 8.dp), style = MaterialTheme.typography.bodyMedium)
            }
        }
        val started = lessons.mapNotNull { l -> days.count { it.lessonId == l.id }.takeIf { it > 0 }?.let { l to it } }
        if (started.isNotEmpty()) SectionTitle("Haftalar")
        started.forEach { (l, n) -> Text(l.titleDe, style = deSmall); Gap(4); SevenDays(n); Soft("$n / 7 gün"); Gap(8) }
        SectionTitle("Kayıtlar"); GoRow(Ic.Shadow, "Ses kayıtlarım", "Dinle ya da sil") { nav.navigate("recordings") }
    }
}

@Composable
fun RecordingsScreen(graph: Graph, back: () -> Unit) {
    val all by graph.dao.recordings().collectAsStateWithLifecycle(emptyList())
    val scope = rememberCoroutineScope()
    var playing by remember { mutableStateOf<Long?>(null) }
    var clearing by remember { mutableStateOf(false) }
    DisposableEffect(Unit) { onDispose { graph.player.stop() } }
    suspend fun delete(r: RecordingEntity) { File(r.path).delete(); graph.dao.delete(r) }
    Page("Ses kayıtlarım", back) {
        if (all.isEmpty()) return@Page Text("Saklanan kayıt yok.")
        Soft("${all.size} kayıt, ${"%.1f".format(turkish, all.sumOf { it.millis } * 32 / 1_000_000.0)} MB. Yalnızca bu telefonda durur.")
        TextButton({ clearing = true }) { Text("Bütün kayıtları sil", color = LocalInk.current.red) }
        all.forEach { r ->
            Sheet(Modifier.padding(top = 8.dp)) {
                Text(r.title, style = deSmall)
                Soft("${Instant.ofEpochMilli(r.at).atZone(ZoneId.systemDefault()).format(dateTime)} · ${r.millis / 1000} sn")
                Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    SideButton(if (playing == r.id) "Sustur" else "Dinle") {
                        if (playing == r.id) { graph.player.stop(); playing = null }
                        else { playing = r.id; graph.player.play(File(r.path)) { if (playing == r.id) playing = null } }
                    }
                    TextButton({ scope.launch { if (playing == r.id) { graph.player.stop(); playing = null }; delete(r) } }) { Text("Sil", color = LocalInk.current.red) }
                }
            }
        }
    }
    if (clearing) Confirm("Bütün kayıtlar silinsin mi?", "${all.size} ses kaydı kalıcı olarak silinir.", "Hepsini sil", {
        clearing = false; graph.player.stop(); playing = null; scope.launch { graph.dao.allRecordings().forEach { delete(it) } }
    }, onNo = { clearing = false })
}
