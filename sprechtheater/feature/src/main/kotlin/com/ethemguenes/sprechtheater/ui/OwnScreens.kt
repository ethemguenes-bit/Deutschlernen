package com.ethemguenes.sprechtheater.ui

import android.net.Uri
import androidx.activity.compose.BackHandler
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.layout.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.unit.dp
import androidx.lifecycle.ViewModel
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import androidx.lifecycle.viewModelScope
import androidx.lifecycle.viewmodel.compose.viewModel
import androidx.navigation.NavHostController
import com.ethemguenes.sprechtheater.Graph
import com.ethemguenes.sprechtheater.core.*
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext
import java.io.IOException

/** Sahneleri kullanıcının seçtiği dosyaya yazar; depolama izni istemez. */
@Composable
fun rememberExport(scenes: List<Lesson>, told: (String) -> Unit): (String) -> Unit {
    val context = LocalContext.current; val scope = rememberCoroutineScope(); val now by rememberUpdatedState(scenes)
    val pick = rememberLauncherForActivityResult(ActivityResultContracts.CreateDocument("application/json")) { uri ->
        if (uri != null) scope.launch {
            told(withContext(Dispatchers.IO) { runCatching { context.contentResolver.openOutputStream(uri, "wt")!!.use { it.write(OwnScenes.export(now).toByteArray()) } } }.fold({ "${now.size} sahne dışa aktarıldı." }, { "Dosya yazılamadı." }))
        }
    }
    return { name -> runCatching { pick.launch("$name.json") }.onFailure { told("Telefonda dosya seçici bulunamadı.") } }
}

@Composable
fun OwnScenesScreen(graph: Graph, nav: NavHostController, back: () -> Unit) {
    val own by graph.lessons.own.collectAsStateWithLifecycle(emptyList())
    val progress by graph.dao.progress().collectAsStateWithLifecycle(emptyList())
    val context = LocalContext.current; val scope = rememberCoroutineScope()
    var message by remember { mutableStateOf<String?>(null) }
    val export = rememberExport(own) { message = it }
    fun read(uri: Uri): String {
        val bytes = context.contentResolver.openInputStream(uri)?.use { it.readNBytesUpTo(OwnScenes.MAX_BYTES + 1) } ?: throw IOException()
        if (bytes.size > OwnScenes.MAX_BYTES) throw SceneFileException("Dosya çok büyük (en fazla 2 MB).")
        return bytes.decodeToString().removePrefix("\uFEFF")
    }
    val import = rememberLauncherForActivityResult(ActivityResultContracts.OpenDocument()) { uri ->
        if (uri != null) scope.launch {
            message = try {
                val l = withContext(Dispatchers.IO) { OwnScenes.import(read(uri), "own-${graph.now()}") }
                graph.lessons.saveOwn(l, graph.now()); "${l.size} sahne eklendi."
            } catch (e: SceneFileException) { e.message } catch (e: IOException) { "Dosya açılamadı." } catch (e: SecurityException) { "Dosya açılamadı." }
        }
    }
    Page("Kendi sahnelerim", back) {
        message?.let { Sheet(color = LocalInk.current.accentBg) { Text(it) }; Gap() }
        GoRow(Ic.Add, "Diyalog yaz", "Kendi karşılıklı konuşmanı gir") { nav.navigate("yaz/yeni") }
        GoRow(Ic.Book, "Metinden oluştur", "Almanca metni yapıştır, haftaya dönüştür") { nav.navigate("add") }
        GoRow(Ic.Download, "JSON dosyasından al", "Var olan sahnelerin üstüne yazılmaz") { runCatching { import.launch(arrayOf("application/json", "text/*", "application/octet-stream")) }.onFailure { message = "Telefonda dosya seçici bulunamadı." } }
        GoRow(Ic.Upload, "JSON olarak dışa aktar", if (own.isEmpty()) "Henüz kendi sahnen yok" else "${own.size} sahne tek dosyada", enabled = own.isNotEmpty()) { export("sprechtheater-sahnelerim") }
        if (own.isNotEmpty()) SectionTitle("Sahnelerim")
        own.forEach { l -> SceneRow(graph, l.info(), progress.count { it.lessonId == l.id }) { nav.navigate("lesson/${l.id}") } }
    }
}

private fun java.io.InputStream.readNBytesUpTo(max: Int): ByteArray {
    val out = java.io.ByteArrayOutputStream(); val buffer = ByteArray(16_384)
    while (out.size() < max) { val n = read(buffer, 0, minOf(buffer.size, max - out.size())); if (n < 0) break; out.write(buffer, 0, n) }
    return out.toByteArray()
}

data class EditorUi(
    val title: String = "", val place: String = "", val partner: String = "", val me: String = "", val level: Level = Level.A2,
    val lines: List<Line> = listOf(Line("P", "", ""), Line("S", "", "")), val changed: Boolean = false, val message: String? = null, val loading: Boolean = true, val branches: Int = 0,
)

class EditorViewModel(private val graph: Graph, private val id: String?) : ViewModel() {
    val ui = MutableStateFlow(EditorUi(level = graph.settings.value.level, loading = id != null))
    private var old: Lesson? = null
    init {
        if (id != null) viewModelScope.launch {
            val l = graph.lessons.get(id); old = l
            ui.value = if (l == null) EditorUi(loading = false) else EditorUi(l.titleDe, l.scenarioTr, l.rolePlay.partnerRole, l.rolePlay.userRole, l.level,
                l.dialogue.ifEmpty { l.sentences.map { Line("S", it.de, it.tr, it.alternatives) } }, loading = false, branches = l.branches.size)
        }
    }
    fun set(change: EditorUi.() -> EditorUi) { ui.value = ui.value.change().copy(changed = true, message = null) }
    fun line(i: Int, change: Line.() -> Line) = set { copy(lines = lines.mapIndexed { n, l -> if (n == i) l.change() else l }) }
    fun add() = set { copy(lines = lines + Line(if (lines.lastOrNull()?.who == "P") "S" else "P", "", "")) }
    fun remove(i: Int) = set { copy(lines = lines.filterIndexed { n, _ -> n != i }) }
    fun move(i: Int, by: Int) = set { if (i + by !in lines.indices) this else copy(lines = lines.toMutableList().also { it.add(i + by, it.removeAt(i)) }) }

    fun save(done: (String) -> Unit) {
        val u = ui.value; val before = old
        val built = OwnScenes.build(before?.id ?: "own-${graph.now()}", u.title, u.place, u.partner.ifBlank { "Partner" }, u.me.ifBlank { "Ben" }, u.level, u.lines.map { l -> l.copy(alternatives = l.alternatives.map { it.trim() }.filter { it.isNotEmpty() }) })
        // Sözü değişmeyen cümlelerin kelimeleri, görevleri ve ipuçları korunur.
        val kept = built.sentences.map { n -> before?.sentences?.firstOrNull { it.de == n.de }?.copy(tr = n.tr, alternatives = n.alternatives) ?: n }
        val loose = if (before == null || before.dialogue.isEmpty()) emptyList() else before.sentences.filterIndexed { i, _ -> before.dialogue.none { it.sentence == i } }
        val same = before != null && before.dialogue.map { it.who to it.de } == built.dialogue.map { it.who to it.de }
        val l = if (before == null) built else built.copy(
            sentences = kept + loose, topic = before.topic, titleTr = before.titleTr, category = before.category, goalTr = before.goalTr, packs = before.packs, grammar = before.grammar, note = before.note, imagePrompt = before.imagePrompt,
            freeTasks = before.freeTasks.ifEmpty { built.freeTasks }, rolePlay = built.rolePlay.copy(turns = before.rolePlay.turns), branches = if (same) before.branches else emptyList(),
            dialogue = if (same) built.dialogue.mapIndexed { i, d -> d.copy(choiceTr = before.dialogue[i].choiceTr) } else built.dialogue)
        OwnScenes.problems(l).firstOrNull()?.let { ui.value = u.copy(message = "$it."); return }
        viewModelScope.launch { if (before == null) graph.lessons.saveOwn(listOf(l), graph.now()) else graph.lessons.replaceOwn(before, l); done(l.id) }
    }
}

@Composable
fun EditorScreen(graph: Graph, id: String?, back: () -> Unit, saved: (String) -> Unit) {
    val vm = viewModel(key = "yaz/$id") { EditorViewModel(graph, id) }
    val ui by vm.ui.collectAsStateWithLifecycle()
    var leaving by remember { mutableStateOf(false) }
    val close = { if (ui.changed) leaving = true else back() }
    BackHandler(onBack = close)
    Page(if (id == null) "Yeni diyalog" else "Diyaloğu düzenle", close) {
        if (ui.loading) return@Page
        @Composable fun field(label: String, value: String, set: (String) -> Unit) = OutlinedTextField(value, set, Modifier.fillMaxWidth().padding(top = 6.dp), label = { Text(label) })
        field("Başlık (Almanca)", ui.title) { t -> vm.set { copy(title = t) } }
        field("Nerede, ne oluyor? (Türkçe)", ui.place) { t -> vm.set { copy(place = t) } }
        field("Karşımdaki kim?", ui.partner) { t -> vm.set { copy(partner = t) } }
        field("Ben kimim?", ui.me) { t -> vm.set { copy(me = t) } }
        SectionTitle("Seviye"); Choices(Level.entries, ui.level, { it.name }) { l -> vm.set { copy(level = l) } }
        SectionTitle("Konuşma"); Soft("Senin sözlerin ezber cümlesi olur. Her sözün Türkçesini yazarsan bütün çalışmalar açılır.")
        if (ui.branches > 0) { Gap(4); Soft("Bu sahnede ${ui.branches} dal var. Sözleri değiştirirsen dallar silinir; yalnız Türkçeleri değiştirirsen kalır.") }
        ui.lines.forEachIndexed { i, l ->
            Gap(10)
            Sheet(color = if (l.mine) LocalInk.current.accentBg else LocalInk.current.sheet) {
                Row(verticalAlignment = Alignment.CenterVertically) {
                    TextButton({ vm.line(i) { copy(who = if (mine) "P" else "S") } }, Modifier.weight(1f)) { Icon(Ic.Swap, null, Modifier.size(20.dp)); Spacer(Modifier.width(6.dp)); Text(if (l.mine) "Ben" else ui.partner.ifBlank { "Partner" }, maxLines = 1) }
                    if (i > 0) IconAction(Ic.Up, "${i + 1}. sözü yukarı al") { vm.move(i, -1) }
                    if (i < ui.lines.lastIndex) IconAction(Ic.Down, "${i + 1}. sözü aşağı al") { vm.move(i, 1) }
                    IconAction(Ic.Delete, "${i + 1}. sözü sil", LocalInk.current.red) { vm.remove(i) }
                }
                OutlinedTextField(l.de, { t -> vm.line(i) { copy(de = t) } }, Modifier.fillMaxWidth(), label = { Text("Almanca") }, textStyle = deSmall)
                OutlinedTextField(l.tr, { t -> vm.line(i) { copy(tr = t) } }, Modifier.fillMaxWidth().padding(top = 6.dp), label = { Text("Türkçe") })
                if (l.mine) OutlinedTextField(l.alternatives.joinToString("\n"), { t -> vm.line(i) { copy(alternatives = if (t.isEmpty()) emptyList() else t.split("\n")) } }, Modifier.fillMaxWidth().padding(top = 6.dp), label = { Text("Başka nasıl denir? (satır satır, isteğe bağlı)") })
            }
        }
        Gap(); SideButton("Söz ekle", Modifier.fillMaxWidth(), icon = Ic.Add, onClick = vm::add)
        ui.message?.let { Gap(); Sheet(color = LocalInk.current.amberBg) { Text(it) } }
        Gap(20); BigButton("Kaydet", enabled = ui.lines.any { it.mine && it.de.isNotBlank() }, icon = Ic.Check) { vm.save(saved) }
    }
    if (leaving) Confirm("Çıkılsın mı?", "Yazdıkların kaydedilmedi.", "Kaydetmeden çık", { leaving = false; back() }, "Kal") { leaving = false }
}
