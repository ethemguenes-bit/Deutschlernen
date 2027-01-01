package com.ethemguenes.sprechtheater.ui

import androidx.compose.foundation.layout.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import androidx.lifecycle.ViewModel
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import androidx.lifecycle.viewModelScope
import androidx.lifecycle.viewmodel.compose.viewModel
import com.ethemguenes.sprechtheater.DeviceTranslation
import com.ethemguenes.sprechtheater.Graph
import com.ethemguenes.sprechtheater.core.*
import com.ethemguenes.sprechtheater.data.SecretName
import com.ethemguenes.sprechtheater.providers.ProviderException
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.launch

data class DraftUi(
    val text: String = "", val title: String = "", val sentences: List<String> = emptyList(), val translations: List<String> = emptyList(),
    val level: Level = Level.A2, val working: String? = null, val message: String? = null,
)

class AddTextViewModel(private val graph: Graph) : ViewModel() {
    val ui = MutableStateFlow(DraftUi())
    private fun set(change: DraftUi.() -> DraftUi) { ui.value = ui.value.change() }
    fun text(t: String) = set { copy(text = t.take(MAX)) }
    fun title(t: String) = set { copy(title = t) }
    fun level(l: Level) = set { copy(level = l) }
    fun translation(i: Int, t: String) = set { copy(translations = translations.toMutableList().also { it[i] = t }) }
    fun edit() = set { copy(sentences = emptyList(), message = null) }

    fun split() {
        val s = SentenceSplitter.split(ui.value.text)
        set {
            if (s.isEmpty()) copy(message = "Metinde cümle bulunamadı.")
            else copy(sentences = s, translations = List(s.size) { "" }, level = LevelEstimator.estimate(text), message = null,
                title = title.ifBlank { s.first().split(" ").take(4).joinToString(" ").trimEnd('.', ',', '!', '?') })
        }
    }

    fun translateOnDevice() = work("Çevriliyor… İlk seferde dil paketi iner.") {
        val tr = DeviceTranslation().translate(ui.value.sentences)
        set { copy(translations = tr, message = "Çeviri hazır. Otomatik çeviri hata yapabilir; düzeltebilirsin.") }
    }

    private fun build() = ui.value.let { OwnText.lessons("own-${graph.now()}", it.title.ifBlank { "Mein Text" }, it.sentences, it.translations, it.level) }

    fun save(done: (String) -> Unit) = work("Kaydediliyor…") { val l = build(); graph.lessons.saveOwn(l, graph.now()); done(l.first().id) }

    fun analyse(done: (String) -> Unit) = work("Yapay zekâ çeviriyor ve alıştırmaları hazırlıyor…") {
        val coach = graph.coach() ?: throw ProviderException("Önce Ayarlar'da API anahtarı gir ve metin gönderme onayı ver.")
        val l = build().map { coach.analyse(it) }
        graph.lessons.saveOwn(l, graph.now()); done(l.first().id)
    }

    private fun work(what: String, block: suspend () -> Unit) {
        if (ui.value.working != null) return
        set { copy(working = what, message = null) }
        viewModelScope.launch {
            try { block() } catch (e: ProviderException) { set { copy(message = e.message) } } finally { set { copy(working = null) } }
        }
    }
    private companion object { const val MAX = 6000 }
}

@Composable
fun AddTextScreen(graph: Graph, back: () -> Unit, open: (String) -> Unit) {
    val vm = viewModel { AddTextViewModel(graph) }
    val ui by vm.ui.collectAsStateWithLifecycle()
    Page("Kendi metnimi ekle", back) {
        ui.message?.let { Sheet(color = LocalInk.current.amberBg) { Text(it) }; Gap() }
        if (ui.sentences.isEmpty()) {
            OutlinedTextField(ui.text, vm::text, Modifier.fillMaxWidth().heightIn(min = 220.dp), label = { Text("Almanca metin") }, textStyle = deSmall)
            Gap(8); Soft("5–8 cümle bir hafta eder. Daha uzun metin birkaç haftaya bölünür.")
            Gap(); BigButton("Cümlelere ayır", enabled = ui.text.isNotBlank(), onClick = vm::split)
            return@Page
        }
        OutlinedTextField(ui.title, vm::title, Modifier.fillMaxWidth(), label = { Text("Başlık") }, singleLine = true)
        SectionTitle("Tahminî seviye"); Choices(Level.entries, ui.level, { it.name }, vm::level)
        val weeks = SentenceSplitter.weeks(ui.sentences).size
        Gap(4); Soft("Seviye, cümle uzunluğu ve yapısından tahmin edildi. ${ui.sentences.size} cümle, $weeks hafta.")
        SectionTitle("Cümleler")
        ui.sentences.forEachIndexed { i, s ->
            Text(s, style = deSmall)
            PatternFinder.find(s)?.let { Soft("Kalıp: ${it.de} (${it.tr})") }
            OutlinedTextField(ui.translations[i], { vm.translation(i, it) }, Modifier.fillMaxWidth().padding(top = 4.dp, bottom = 16.dp), label = { Text("Türkçesi") })
        }
        val w = ui.working
        if (w != null) { LinearProgressIndicator(Modifier.fillMaxWidth()); Gap(8); Text(w); return@Page }
        SideButton("Ücretsiz çevir (cihazda)", Modifier.fillMaxWidth(), onClick = vm::translateOnDevice)
        Soft("Google ML Kit. İlk kullanımda yaklaşık 60 MB dil paketi iner; metnin telefondan çıkmaz.")
        Gap()
        SideButton("Yapay zekâyla hazırla (ücretli API)", Modifier.fillMaxWidth(), enabled = graph.secrets.has(SecretName.CHAT)) { vm.analyse(open) }
        Soft("Çeviri, seviye, kelimeler, alternatifler ve dönüştürme görevleri. Metin, seçtiğin servise gönderilir.")
        Gap(20)
        BigButton("Yedi günlük programa dönüştür") { vm.save(open) }
        TextButton(vm::edit) { Text("Metni düzenle") }
    }
}
