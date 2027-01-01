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
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import com.ethemguenes.sprechtheater.Graph
import com.ethemguenes.sprechtheater.core.Spacing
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
    Page("Tekrar edilmesi gereken cümleler", back) {
        if (due.isEmpty()) Text("Bugün tekrar yok. Cümleler 1, 3, 7, 14 ve 30 gün arayla geri gelir.")
        else { Text("Bugün ${due.size} cümle var."); Gap(); BigButton("Sesli tekrara başla", onClick = start) }
        due.forEach { ReviewCard(graph, it, false) }
        if (later.isNotEmpty()) { SectionTitle("Sırada"); later.forEach { ReviewCard(graph, it, false) } }
        val learned = all.filter { it.learned }
        if (learned.isNotEmpty()) { SectionTitle("Öğrenilenler"); learned.forEach { ReviewCard(graph, it, false) } }
    }
}

@Composable
fun ProgressScreen(graph: Graph, back: () -> Unit) {
    val today = graph.today()
    val reviews by graph.dao.reviews().collectAsStateWithLifecycle(emptyList())
    val spoken by graph.dao.spokenWell().collectAsStateWithLifecycle(0)
    val attempts by remember { graph.dao.attemptsSince(today - 6) }.collectAsStateWithLifecycle(emptyList())
    val time by graph.dao.studyTime().collectAsStateWithLifecycle(emptyList())
    val days by graph.dao.progress().collectAsStateWithLifecycle(emptyList())
    val lessons by graph.lessons.all.collectAsStateWithLifecycle(emptyList())
    val seconds = time.associate { it.day to it.seconds }
    val studied = seconds.filterValues { it >= 60 }.keys
    // Bugün henüz çalışılmadıysa seri dünden sayılır.
    val streak = generateSequence(if (today in studied) today else today - 1) { it - 1 }.takeWhile { it in studied }.count()
    Page("İlerleme durumum", back) {
        NotebookSheet {
            Text("$spoken", style = deLarge); Text("farklı cümleyi doğru söyledin.")
            Gap(10)
            Text("Art arda $streak gün · son 7 günde ${attempts.size} deneme, ${attempts.count { it.good }} doğru")
            Text("Öğrenilen: ${reviews.count { it.learned }} · tekrarda: ${reviews.count { !it.learned }}")
        }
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
