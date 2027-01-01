package com.ethemguenes.sprechtheater.ui

import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Icon
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.*
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.SpanStyle
import androidx.compose.ui.text.buildAnnotatedString
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.withStyle
import androidx.compose.ui.unit.dp
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import androidx.navigation.NavHostController
import com.ethemguenes.sprechtheater.Graph
import com.ethemguenes.sprechtheater.audio.VoiceState
import com.ethemguenes.sprechtheater.core.*
import com.ethemguenes.sprechtheater.data.DayProgressEntity
import kotlinx.coroutines.launch

@Composable
fun ScenesScreen(graph: Graph, title: String, back: (() -> Unit)?, actions: @Composable RowScope.() -> Unit = {}, open: (String) -> Unit) {
    val all by graph.lessons.infos.collectAsStateWithLifecycle(emptyList())
    val progress by graph.dao.progress().collectAsStateWithLifecycle(emptyList())
    val settings by graph.settings.flow.collectAsStateWithLifecycle()
    var query by rememberSaveable { mutableStateOf("") }
    var topic by rememberSaveable { mutableStateOf<Category?>(null) }
    var level by rememberSaveable { mutableStateOf<Level?>(null) }
    var pack by rememberSaveable { mutableStateOf<Pack?>(null) }
    var more by rememberSaveable { mutableStateOf(false) }
    val days = remember(progress) { progress.groupingBy { it.lessonId }.eachCount() }
    val shown = remember(all, query, topic, level, pack, settings.profile) {
        val q = query.trim()
        val hit = all.filter { l -> (topic == null || l.category == topic?.id) && (level == null || l.level == level) && (pack == null || pack!!.id in l.packs) && (q.isEmpty() || l.titleDe.contains(q, true) || l.titleTr.contains(q, true)) }
        // Filtre yokken programa uygunluk sırası; kendi sahneleri hep önde.
        hit.filter { it.custom } + Program.scenes(settings.profile, hit, emptySet(), Int.MAX_VALUE)
    }
    ListPage(title, back, { IconAction(Ic.Tune, if (more) "Filtreleri kapat" else "Seviye ve meslek filtresi", if (more || level != null || pack != null) LocalInk.current.accent else LocalInk.current.ink) { more = !more }; actions() }, head = {
        SearchField(query, "Sahne ara") { query = it }; Gap(6)
        ChipRow(listOf<Category?>(null) + Category.entries, topic, { it?.titleTr ?: "Bütün konular" }, { c -> c?.let { Ic.of(it) } }) { topic = it }
        if (more) {
            ChipRow(listOf<Level?>(null) + Level.entries, level, { it?.name ?: "Bütün seviyeler" }) { level = it }
            ChipRow(listOf<Pack?>(null) + Pack.entries, pack, { it?.titleTr ?: "Bütün meslekler" }) { pack = it }
        }
        Gap(6)
    }) {
        item { Soft(listOfNotNull("${shown.size} sahne", level?.name, pack?.titleTr).joinToString(" · ")); Gap(4) }
        items(shown, { it.id }) { l -> SceneRow(graph, l, days[l.id] ?: 0) { open(l.id) } }
        if (shown.isEmpty()) item { Gap(); Text("Bu seçimle sahne yok. Filtreleri azalt ya da aramayı temizle.") }
    }
}

@Composable
fun rememberLesson(graph: Graph, id: String): Lesson? = produceState<Lesson?>(null, id) { value = graph.lessons.get(id) }.value

@Composable
fun LessonScreen(graph: Graph, id: String, nav: NavHostController, back: () -> Unit) {
    val lesson = rememberLesson(graph, id) ?: return Page("", back) {}
    val settings by graph.settings.flow.collectAsStateWithLifecycle()
    val progress by graph.dao.progress().collectAsStateWithLifecycle(emptyList())
    val done = progress.filter { it.lessonId == id }.map { it.number }.toSet()
    val next = Day.next(done)
    val scope = rememberCoroutineScope()
    var deleting by remember { mutableStateOf(false) }
    var showTr by rememberSaveable { mutableStateOf(false) }
    var playing by remember { mutableStateOf<String?>(null) }
    var message by remember { mutableStateOf<String?>(null) }
    val export = rememberExport(listOf(lesson)) { message = it }
    DisposableEffect(Unit) { onDispose { graph.speaker.stop() } }
    val ink = LocalInk.current
    Page(Category.of(lesson.category)?.titleTr ?: lesson.topic, back) {
        ScenePicture(graph, id, lesson.category, Modifier.fillMaxWidth().then(if (graph.picture(id, lesson.category) != null) Modifier.aspectRatio(4f / 3f) else Modifier.height(96.dp)).clip(RoundedCornerShape(20.dp)), 44)
        Gap(14)
        Text(lesson.titleDe, style = deLarge); Text(lesson.titleTr, style = MaterialTheme.typography.titleSmall, color = ink.soft)
        Gap(8)
        Text(listOf(lesson.level.name).plus(lesson.packs.mapNotNull { Pack.of(it)?.titleTr }).joinToString(" · "), style = MaterialTheme.typography.labelMedium, color = ink.accent)
        if (lesson.goalTr.isNotBlank()) { Gap(10); Text("Amaç: ${lesson.goalTr}") }
        Gap(4); Soft(lesson.scenarioTr)
        if (lesson.rolePlay.userRole.isNotBlank()) Soft((if (lesson.rolePlay.userRole == "Sen") "" else "Sen: ${lesson.rolePlay.userRole} · ") + "Karşındaki: ${lesson.rolePlay.partnerRole}")
        lesson.note?.let { Gap(6); Soft(it) }
        Gap(14)
        if (settings.activeLesson != id) BigButton("Bu haftanın sahnesi yap") { graph.settings.update { it.copy(activeLesson = id, studioLesson = id) } }
        else Text("Bu haftanın sahnesi", color = ink.green, style = MaterialTheme.typography.titleSmall)
        Gap(8)
        SideButton("Stüdyoda çalış", Modifier.fillMaxWidth(), icon = Ic.Mic) { graph.settings.update { it.copy(studioLesson = id) }; nav.tab(Tab.STUDIO) }
        SectionTitle(if (lesson.dialogue.isEmpty()) "Cümleler" else "Diyalog")
        VoiceNotice(graph)
        val lines = lesson.dialogue.ifEmpty { lesson.sentences.map { Line("S", it.de, it.tr) } }
        lines.forEach { l ->
            val sounding = playing == l.de
            Row(Modifier.fillMaxWidth().padding(vertical = 3.dp), horizontalArrangement = if (l.mine) Arrangement.End else Arrangement.Start) {
                Row(Modifier.fillMaxWidth(.9f).clip(RoundedCornerShape(16.dp)).background(if (l.mine) ink.accentBg else ink.sheet)
                    .clickable(role = Role.Button, onClickLabel = if (sounding) "Sustur" else "Dinle") { if (sounding) { graph.speaker.stop(); playing = null } else { playing = l.de; graph.speaker.speak(l.de, 1f) { if (playing == l.de) playing = null } } }
                    .padding(14.dp), verticalAlignment = Alignment.CenterVertically) {
                    Column(Modifier.weight(1f)) { Text(l.de, style = deSmall); if (showTr && l.tr.isNotBlank()) Soft(l.tr) }
                    Icon(if (sounding) Ic.Stop else Ic.Volume, null, Modifier.padding(start = 8.dp).size(20.dp), tint = ink.accent)
                }
            }
        }
        TextButton({ showTr = !showTr }) { Text(if (showTr) "Türkçelerini gizle" else "Türkçelerini göster") }
        if (lesson.branches.isNotEmpty()) Soft("Bu konuşma ${lesson.branches.size} yerde başka yöne dönebilir: Stüdyo → Dallanan diyalog.")
        if (lesson.grammar.isNotEmpty()) { Gap(6); Soft("Dil bilgisi: " + lesson.grammar.joinToString(", ")) }
        SectionTitle("Yedi gün")
        Day.entries.forEach { d ->
            Sheet(Modifier.padding(bottom = 8.dp), onClick = { nav.navigate(dayRoute(d, id)) }, color = if (d == next) LocalInk.current.accentBg else LocalInk.current.sheet) {
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Text("${d.number}", Modifier.width(32.dp), style = MaterialTheme.typography.headlineSmall, color = if (d.number in done) LocalInk.current.green else LocalInk.current.ink)
                    Column(Modifier.weight(1f)) {
                        Text(d.titleTr, style = MaterialTheme.typography.titleSmall); Soft(d.taskTr)
                        if (d.number in done) Text("Tamam", color = LocalInk.current.green, style = MaterialTheme.typography.labelMedium)
                    }
                }
            }
        }
        if (done.isNotEmpty()) TextButton({ scope.launch { graph.dao.resetProgress(id) } }) { Text("Haftayı baştan başlat") }
        if (lesson.custom) {
            SectionTitle("Kendi sahnem")
            message?.let { Soft(it) }
            GoRow(Ic.Edit, "Düzenle", "Sözleri, rolleri ve çevirileri değiştir") { nav.navigate("yaz/$id") }
            GoRow(Ic.Upload, "JSON olarak dışa aktar", "Paylaşmak ya da saklamak için") { export("sprechtheater-sahne") }
            TextButton({ deleting = true }) { Text("Bu metni sil", color = LocalInk.current.red) }
        }
    }
    if (deleting) Confirm("Metin silinsin mi?", "Metin, ilerlemesi ve hata defterindeki cümleleri silinir. Geri alınamaz.", "Sil", {
        deleting = false
        scope.launch {
            if (settings.activeLesson == id) graph.settings.update { it.copy(activeLesson = null, studioLesson = null) }
            graph.lessons.deleteOwn(id); back()
        }
    }, onNo = { deleting = false })
}

/** 1. gün: metin, anlam, kelimeler, kalıp, alternatif ve üç hızda dinleme. */
@Composable
fun UnderstandScreen(graph: Graph, id: String, pattern: (String) -> Unit, back: () -> Unit) {
    val lesson = rememberLesson(graph, id) ?: return Page("", back) {}
    val scope = rememberCoroutineScope()
    var playing by remember { mutableStateOf<Int?>(null) }
    DisposableEffect(Unit) { onDispose { graph.speaker.stop() } }
    StudyClock(graph)
    Page("1. gün: Anlama", back) {
        Soft(lesson.scenarioTr)
        VoiceNotice(graph)
        lesson.sentences.forEachIndexed { i, s ->
            Gap()
            TextCard {
                DeText(s.de, deMedium)
                if (s.tr.isNotBlank()) Text(s.tr, style = MaterialTheme.typography.bodyLarge, color = LocalInk.current.soft)
                Gap(10)
                SpeedButtons(playing == i, { rate -> playing = i; graph.speaker.speak(s.de, rate) { if (playing == i) playing = null } }) { graph.speaker.stop(); playing = null }
                if (s.words.isNotEmpty()) {
                    Label("Kelimeler"); s.words.forEach { Pair(it.de, it.tr) }
                }
                s.pattern?.let { Label("Kalıp"); Pair(it.de, it.tr); if (s.patternId.isNotBlank()) TextButton({ pattern(s.patternId) }, contentPadding = PaddingValues(0.dp)) { Text("Kalıpla yeni cümle kur") } }
                if (s.alternatives.isNotEmpty()) { Label("Şöyle de denir"); s.alternatives.forEach { Text(it, Modifier.padding(bottom = 4.dp), style = deSmall) } }
                if (s.tip.isNotBlank()) { Label("İpucu"); Text(s.tip) }
            }
        }
        Gap(20)
        BigButton("Anladım, 1. günü tamamla") { scope.launch { graph.dao.complete(DayProgressEntity(id, 1, graph.today())); back() } }
    }
}

@Composable
private fun Label(text: String) {
    Gap(12); HorizontalDivider(color = LocalInk.current.line); Gap(8)
    Text(text, style = MaterialTheme.typography.labelMedium, color = LocalInk.current.soft); Gap(4)
}

@Composable
private fun Pair(de: String, tr: String) = Text(buildAnnotatedString {
    withStyle(SpanStyle(fontFamily = German, fontWeight = FontWeight.SemiBold)) { append(de) }; append("  "); append(tr)
}, Modifier.padding(bottom = 3.dp))

@Composable
fun SpeedButtons(sounding: Boolean, speak: (Float) -> Unit, stop: () -> Unit) {
    Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
        if (sounding) SideButton("Sustur", onClick = stop)
        else listOf(0.5f to "0,5×", 0.75f to "0,75×", 1f to "Dinle 1×").forEach { (r, t) -> SideButton(t) { speak(r) } }
    }
}

/** Almanca ses yoksa sessizce başarısız olma; ne yapılacağını söyle. */
@Composable
fun VoiceNotice(graph: Graph) {
    val voice by graph.speaker.state.collectAsStateWithLifecycle()
    val context = androidx.compose.ui.platform.LocalContext.current
    if (voice != VoiceState.NO_ENGINE && voice != VoiceState.NO_GERMAN) return
    Gap()
    Sheet(color = LocalInk.current.amberBg) {
        Text(
            if (voice == VoiceState.NO_ENGINE) "Telefonda çalışan bir seslendirme motoru bulunamadı. Play Store'dan “Google Speech Services” kurulabilir."
            else "Telefonda Almanca ses yüklü değil. Ses ayarlarından “Almanca (Almanya)” indirilebilir.",
        )
        Gap(8)
        SideButton("Ses ayarlarını aç") {
            runCatching { context.startActivity(android.content.Intent("com.android.settings.TTS_SETTINGS").addFlags(android.content.Intent.FLAG_ACTIVITY_NEW_TASK)) }
                .onFailure { runCatching { context.startActivity(android.content.Intent(android.provider.Settings.ACTION_SETTINGS).addFlags(android.content.Intent.FLAG_ACTIVITY_NEW_TASK)) } }
        }
        TextButton({ (graph.speaker as? com.ethemguenes.sprechtheater.audio.AndroidSpeaker)?.start() }) { Text("Yükledim, yeniden dene") }
    }
}
