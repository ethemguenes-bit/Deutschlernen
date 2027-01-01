package com.ethemguenes.sprechtheater.ui

import androidx.compose.foundation.layout.*
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.*
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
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
fun LessonList(graph: Graph, title: String, back: () -> Unit, open: (String) -> Unit) {
    val lessons by graph.lessons.all.collectAsStateWithLifecycle(emptyList())
    val progress by graph.dao.progress().collectAsStateWithLifecycle(emptyList())
    val own = graph.settings.flow.collectAsStateWithLifecycle().value.level
    var level by rememberSaveable { mutableStateOf<Level?>(own) }
    Page(title, back) {
        Choices(listOf<Level?>(null) + Level.entries, level, { it?.name ?: "Hepsi" }) { level = it }
        Gap(4)
        lessons.filter { level == null || it.level == level || it.custom }.forEach { l ->
            val n = progress.count { it.lessonId == l.id }
            Sheet(Modifier.padding(top = 10.dp), onClick = { open(l.id) }) {
                Text(l.titleDe, style = deMedium)
                Text("${l.topic} · ${l.level} · ${l.sentences.size} cümle", style = MaterialTheme.typography.bodyMedium)
                if (n > 0) Soft("$n / 7 gün tamam")
            }
        }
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
    Page(lesson.topic, back) {
        NotebookSheet {
            Text("${lesson.titleDe} · ${lesson.level}", style = MaterialTheme.typography.labelMedium, color = LocalInk.current.soft)
            Gap(8)
            lesson.sentences.forEach { Written(it.de, deSmall, Modifier.padding(bottom = 6.dp)) }
        }
        Gap()
        Soft(lesson.scenarioTr)
        lesson.note?.let { Gap(6); Soft(it) }
        Gap()
        if (settings.activeLesson != id) BigButton("Bu haftanın metni yap") { graph.settings.update { it.copy(activeLesson = id) } }
        else Text("Bu haftanın metni", color = LocalInk.current.green, style = MaterialTheme.typography.titleSmall)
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
        if (lesson.custom) TextButton({ deleting = true }) { Text("Bu metni sil", color = LocalInk.current.red) }
    }
    if (deleting) Confirm("Metin silinsin mi?", "Metin, ilerlemesi ve hata defterindeki cümleleri silinir. Geri alınamaz.", "Sil", {
        deleting = false
        scope.launch {
            if (settings.activeLesson == id) graph.settings.update { it.copy(activeLesson = null) }
            graph.lessons.deleteOwn(id); back()
        }
    }, onNo = { deleting = false })
}

/** 1. gün: metin, anlam, kelimeler, kalıp, alternatif ve üç hızda dinleme. */
@Composable
fun UnderstandScreen(graph: Graph, id: String, back: () -> Unit) {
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
            NotebookSheet {
                Written(s.de, deMedium)
                if (s.tr.isNotBlank()) Text(s.tr, style = MaterialTheme.typography.bodyLarge, color = LocalInk.current.soft)
                Gap(10)
                SpeedButtons(playing == i, { rate -> playing = i; graph.speaker.speak(s.de, rate) { if (playing == i) playing = null } }) { graph.speaker.stop(); playing = null }
                if (s.words.isNotEmpty()) {
                    Label("Kelimeler"); s.words.forEach { Pair(it.de, it.tr) }
                }
                s.pattern?.let { Label("Kalıp"); Pair(it.de, it.tr) }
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
