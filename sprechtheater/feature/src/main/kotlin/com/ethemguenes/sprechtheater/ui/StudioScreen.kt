package com.ethemguenes.sprechtheater.ui

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.semantics.LiveRegionMode
import androidx.compose.ui.semantics.liveRegion
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.unit.dp
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import androidx.navigation.NavHostController
import com.ethemguenes.sprechtheater.Graph
import com.ethemguenes.sprechtheater.Mode
import com.ethemguenes.sprechtheater.core.*
import com.ethemguenes.sprechtheater.data.AttemptEntity
import com.ethemguenes.sprechtheater.data.RecordingEntity
import kotlinx.coroutines.launch
import java.io.File

private fun icon(m: Mode) = when (m) {
    Mode.REPEAT -> Ic.Echo; Mode.SHADOW -> Ic.Shadow; Mode.CHUNKS -> Ic.Chunks; Mode.BACKWARD -> Ic.Undo; Mode.HIDE -> Ic.Hide; Mode.MEMORIZE -> Ic.School
    Mode.TR2DE -> Ic.Translate; Mode.TRANSFORM -> Ic.Puzzle; Mode.REHEARSE -> Ic.Scenes; Mode.FREE -> Ic.Mic; Mode.FREETALK -> Ic.Talk
    Mode.ROLEPLAY -> Ic.People; Mode.SWAP -> Ic.Swap; Mode.BRANCH -> Ic.Branch; Mode.SURPRISE -> Ic.Bolt; else -> Ic.Hearing
}

@Composable
fun StudioScreen(graph: Graph, nav: NavHostController) {
    val s by graph.settings.flow.collectAsStateWithLifecycle()
    val id = s.studioLesson ?: s.activeLesson
    val lesson = id?.let { rememberLesson(graph, it) }
    Page("Konuşma stüdyosu", null) {
        Sheet(onClick = { nav.navigate("sec") }, color = LocalInk.current.accentBg) {
            Row(verticalAlignment = Alignment.CenterVertically) {
                Column(Modifier.weight(1f)) {
                    Text("Çalışılan sahne", style = MaterialTheme.typography.labelMedium, color = LocalInk.current.accent)
                    Text(lesson?.titleDe ?: if (id == null) "Önce bir sahne seç" else "…", style = deMedium)
                    if (lesson != null) Soft("${lesson.titleTr} · ${lesson.level}")
                }
                Text(if (id == null) "Seç" else "Değiştir", style = MaterialTheme.typography.labelLarge, color = LocalInk.current.accent)
            }
        }
        Gap(6); Soft("Kayıt yalnız sen bitirince durur; sessizlik hiçbir şeyi başlatmaz ya da bitirmez.")
        @Composable fun group(title: String, vararg modes: Mode) {
            SectionTitle(title)
            modes.forEach { m ->
                val needsTalk = m == Mode.SWAP || m == Mode.BRANCH || m == Mode.ROLEPLAY
                val missing = lesson != null && (needsTalk && lesson.dialogue.none { !it.mine } && (m != Mode.ROLEPLAY || lesson.rolePlay.turns.isEmpty()) || m == Mode.BRANCH && lesson.branches.isEmpty())
                GoRow(icon(m), m.titleTr, if (missing) "Bu sahnede ${if (m == Mode.BRANCH) "dal" else "diyalog"} yok" else m.aboutTr, enabled = !missing) { nav.navigate(if (id == null) "sec" else modeRoute(m, id)) }
            }
        }
        group("Duy ve söyle", Mode.REPEAT, Mode.SHADOW, Mode.LISTEN)
        GoRow(Ic.Compare, "Kayıtlarımı karşılaştır", "İlk ve son söyleyişini örnekle yan yana dinle") { nav.navigate(if (id == null) "sec" else "karsilastir/$id") }
        group("Ezberle", Mode.CHUNKS, Mode.BACKWARD, Mode.HIDE, Mode.MEMORIZE)
        group("Kendin kur", Mode.TR2DE, Mode.TRANSFORM, Mode.FREE, Mode.FREETALK)
        GoRow(Ic.Puzzle, "Kalıp kütüphanesi", "250 kalıp; parçalarını değiştirip cümle kur") { nav.navigate("kaliplar") }
        group("Karşılıklı konuş", Mode.ROLEPLAY, Mode.SWAP, Mode.BRANCH, Mode.SURPRISE)
    }
}

/** Söz duyulur, anlamı seçilir. Mikrofon kullanılmaz; yazılı Almanca ancak cevaptan sonra görünür. */
@Composable
fun ListenScreen(graph: Graph, id: String, back: () -> Unit) {
    val lesson = rememberLesson(graph, id) ?: return Page("Dinlediğini anlama", back) {}
    val questions = remember(lesson) { Listening.questions(lesson, seed = graph.today().toInt()) }
    var at by rememberSaveable { mutableIntStateOf(0) }
    var chosen by rememberSaveable { mutableStateOf<Int?>(null) }
    var good by rememberSaveable { mutableIntStateOf(0) }
    var playing by remember { mutableStateOf(false) }
    val scope = rememberCoroutineScope()
    DisposableEffect(Unit) { onDispose { graph.speaker.stop() } }
    StudyClock(graph)
    fun play(rate: Float) { playing = true; graph.speaker.speak(questions[at].de, rate) { playing = false } }
    Page("Dinlediğini anlama", back) {
        if (questions.isEmpty()) return@Page Text("Bu sahnede çevirisi olan yeterli söz yok.")
        val q = questions.getOrNull(at)
        if (q == null) {
            TextCard { Text("$good / ${questions.size}", style = deLarge); Text("sözün anlamını doğru seçtin.") }
            Gap(20); BigButton("Tamam", onClick = back); return@Page
        }
        Soft("${lesson.titleDe} · ${at + 1} / ${questions.size}")
        VoiceNotice(graph)
        Gap()
        Text("Dinle. Ne dendi?", style = MaterialTheme.typography.titleLarge)
        Gap(); SpeedButtons(playing, ::play) { graph.speaker.stop(); playing = false }; Gap(16)
        val ink = LocalInk.current; val picked = chosen
        q.options.forEachIndexed { i, o ->
            val right = picked != null && i == q.right; val wrong = picked == i && i != q.right
            Surface({
                chosen = i; if (i == q.right) good++
                scope.launch { graph.dao.add(AttemptEntity(key = q.key, mode = Mode.LISTEN.name, good = i == q.right, day = graph.today(), at = graph.now())) }
            }, Modifier.fillMaxWidth().padding(vertical = 5.dp), enabled = picked == null, shape = RoundedCornerShape(16.dp), color = if (right) ink.greenBg else if (wrong) ink.redBg else ink.sheet, border = BorderStroke(1.dp, if (right) ink.green else if (wrong) ink.red else ink.line)) {
                Column(Modifier.heightIn(min = 56.dp).padding(16.dp), Arrangement.Center) {
                    Text(o, style = MaterialTheme.typography.bodyLarge, color = ink.ink)
                    if (right) Text("Doğru anlam", style = MaterialTheme.typography.labelMedium, color = ink.green)
                    if (wrong) Text("Senin seçtiğin", style = MaterialTheme.typography.labelMedium, color = ink.red)
                }
            }
        }
        if (picked != null) {
            Gap(); DeText(q.de, deMedium, Modifier.semantics { liveRegion = LiveRegionMode.Polite }); Gap(20)
            BigButton(if (at == questions.lastIndex) "Bitir" else "Sonraki söz") { graph.speaker.stop(); playing = false; chosen = null; at++ }
        }
    }
}

/** Aynı cümlenin ilk ve son kaydı, aralarında örnek sesle. Puan verilmez; farkı kullanıcı duyar. */
@Composable
fun CompareScreen(graph: Graph, id: String, back: () -> Unit) {
    val lesson = rememberLesson(graph, id) ?: return Page("Kayıtlarımı karşılaştır", back) {}
    val all by graph.dao.recordings().collectAsStateWithLifecycle(emptyList())
    val keep = graph.settings.flow.collectAsStateWithLifecycle().value.keepRecordings
    var playing by remember { mutableStateOf<String?>(null) }
    fun stop() { graph.player.stop(); graph.speaker.stop(); playing = null }
    DisposableEffect(Unit) { onDispose { graph.player.stop(); graph.speaker.stop() } }
    Page("Kayıtlarımı karşılaştır", back) {
        Soft(lesson.titleDe); VoiceNotice(graph)
        val mine = lesson.sentences.mapIndexedNotNull { i, s -> all.filter { it.key == sentenceKey(id, i) }.sortedBy { it.at }.takeIf { it.isNotEmpty() }?.let { s to it } }
        if (!keep) { Gap(); Text("Kayıtların saklanması kapalı. Ayarlar → Gizlilik bölümünden açarsan yeni kayıtların burada karşılaştırılır.") }
        if (mine.isEmpty()) { Gap(); Text("Bu sahneden saklanmış kayıt yok. Cümleleri söyledikçe kayıtların burada birikir."); return@Page }
        mine.forEach { (s, r) ->
            Gap()
            TextCard {
                DeText(s.de, deMedium); Gap(10)
                fun clip(name: String, rec: RecordingEntity, then: () -> Unit = { playing = null }) { playing = name; graph.player.play(File(rec.path), then) }
                val k = s.de
                if (playing?.startsWith(k) == true) SideButton("Sustur", icon = Ic.Stop) { stop() }
                else {
                    @OptIn(ExperimentalLayoutApi::class)
                    FlowRow(horizontalArrangement = Arrangement.spacedBy(8.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                        if (r.size > 1) SideButton("İlk: ${day(r.first().at)}") { stop(); clip(k, r.first()) }
                        SideButton("Örnek") { stop(); playing = k; graph.speaker.speak(s.de, 1f) { playing = null } }
                        SideButton("Son: ${day(r.last().at)}") { stop(); clip(k, r.last()) }
                    }
                    Gap(8)
                    if (r.size > 1) SideButton("Üçünü sırayla dinle", icon = Ic.Play) { stop(); clip(k, r.first()) { graph.speaker.speak(s.de, 1f) { if (playing == k) clip(k, r.last()) } } }
                    else Soft("Bu cümleyi bir kez daha söyleyince ilk ve son kaydın karşılaştırılır.")
                }
            }
        }
    }
}
