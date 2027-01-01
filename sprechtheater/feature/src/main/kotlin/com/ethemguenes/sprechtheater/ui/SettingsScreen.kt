package com.ethemguenes.sprechtheater.ui

import androidx.compose.foundation.layout.*
import androidx.compose.foundation.selection.selectable
import androidx.compose.foundation.selection.toggleable
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.input.PasswordVisualTransformation
import androidx.compose.ui.unit.dp
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import com.ethemguenes.sprechtheater.Graph
import com.ethemguenes.sprechtheater.data.Checker
import com.ethemguenes.sprechtheater.data.SecretName
import com.ethemguenes.sprechtheater.data.Settings
import com.ethemguenes.sprechtheater.data.ThemeMode
import com.ethemguenes.sprechtheater.providers.ChatKind
import com.ethemguenes.sprechtheater.providers.OpenAiTranscription

@Composable
fun SettingsScreen(graph: Graph, back: () -> Unit, profile: () -> Unit, recordings: () -> Unit) {
    val s by graph.settings.flow.collectAsStateWithLifecycle()
    fun set(change: (Settings) -> Settings) = graph.settings.update(change)
    Page("Ayarlar", back) {
        GoRow(Ic.Tune, "Programım", listOfNotNull("Seviye ${s.level}", "günde ${s.minutes} dk", s.pack?.titleTr).joinToString(" · "), onClick = profile)
        SectionTitle("Tema"); Choices(ThemeMode.entries, s.theme, { it.titleTr }) { v -> set { it.copy(theme = v) } }
        SectionTitle("Yazı boyutu"); Choices(listOf(0.9f, 1f, 1.15f, 1.3f), s.textScale, { when (it) { 0.9f -> "Küçük"; 1f -> "Normal"; 1.15f -> "Büyük"; else -> "Çok büyük" } }) { v -> set { it.copy(textScale = v) } }

        SectionTitle("Söylediklerim nasıl kontrol edilsin?")
        Checker.entries.forEach { c ->
            Row(Modifier.fillMaxWidth().selectable(c == s.checker, role = Role.RadioButton) { set { it.copy(checker = c) } }.padding(vertical = 8.dp), verticalAlignment = Alignment.CenterVertically) {
                RadioButton(c == s.checker, null); Column(Modifier.padding(start = 12.dp)) { Text(c.titleTr, style = MaterialTheme.typography.titleSmall); Soft(c.descriptionTr) }
            }
        }
        Soft("Kontrol, kelimeleri karşılaştırır; telaffuz puanı değildir. Ses tanıma yanılabilir.")
        if (s.checker == Checker.CLOUD) {
            Gap(8); KeyField(graph, SecretName.SPEECH, "Transkripsiyon API anahtarı")
            Field("Model", s.speechModel, OpenAiTranscription.DEFAULT_MODEL) { v -> set { it.copy(speechModel = v) } }
            Field("Servis adresi", s.speechUrl, "https://api.openai.com/v1") { v -> set { it.copy(speechUrl = v) } }
        }

        SectionTitle("Rol oyunu")
        Toggle("Partner sorusunu sesli söylesin", "Yalnızca sen devam edince konuşur.", s.partnerSpeaks) { v -> set { it.copy(partnerSpeaks = v) } }
        Toggle("Yapay zekâ partneri (ücretli API)", "Kapalıyken hazır sorularla çalışır.", s.aiRoleplay) { v -> set { it.copy(aiRoleplay = v) } }

        SectionTitle("Yapay zekâ (isteğe bağlı, ücretli API)")
        Soft("Serbest konuşma ve metinden farklı cümlelerin kontrolü, rol oyunu ve kendi metnini hazırlama için. Girilmezse temel çalışma eksiksiz sürer.")
        Gap(8); Choices(ChatKind.entries, s.chatKind, { it.titleTr }) { v -> set { it.copy(chatKind = v, chatModel = "", chatUrl = "") } }
        KeyField(graph, SecretName.CHAT, "API anahtarı")
        Field("Model", s.chatModel, s.chatKind.defaultModel) { v -> set { it.copy(chatModel = v) } }
        Field("Servis adresi", s.chatUrl, s.chatKind.defaultUrl) { v -> set { it.copy(chatUrl = v) } }

        SectionTitle("Ücretli istek sınırı")
        Text("Bu ay ${s.callsIn(graph.month())} / ${s.aiLimit} istek gönderildi.")
        Soft("Yapay zekâ, transkripsiyon ve telaffuz istekleri birlikte sayılır. Sınır dolunca hiçbir şey gönderilmez, çevrimdışı çalışma sürer. Ücreti kendi hesabın üzerinden servis sağlayıcı alır; tutarı uygulama bilemez, sağlayıcının kullanım sayfasından izle.")
        Gap(6); Choices(listOf(50, 200, 500, 2000), s.aiLimit, { "$it" }) { v -> set { it.copy(aiLimit = v) } }

        SectionTitle("Telaffuz değerlendirmesi (isteğe bağlı, ücretli API)")
        Soft("Azure Speech kullanır. Ayrı bir özelliktir; kelime kontrolünü etkilemez.")
        KeyField(graph, SecretName.AZURE, "Azure Speech anahtarı")
        Field("Bölge", s.azureRegion, "westeurope") { v -> set { it.copy(azureRegion = v) } }

        SectionTitle("Gizlilik")
        Toggle("Ses kayıtlarımı telefonda sakla", "Kapalıyken kayıt, çalışmadan çıkınca silinir.", s.keepRecordings) { v -> set { it.copy(keepRecordings = v) } }
        Toggle("Sesim haricî servise gönderilebilir", "Transkripsiyon ve telaffuz servisi için onay.", s.audioConsent) { v -> set { it.copy(audioConsent = v) } }
        Toggle("Metinlerim yapay zekâya gönderilebilir", "Yazıya dökülen cümleler ve eklediğin metinler için onay.", s.textConsent) { v -> set { it.copy(textConsent = v) } }
        Gap(8); SideButton("Ses kayıtlarım", Modifier.fillMaxWidth(), onClick = recordings)
        Gap(20)
        Soft("Hazır metinler yapay zekâyla yazıldı, bir öğretmen tarafından incelenmedi. Cihazdaki ses tanıma: Vosk (Apache 2.0). Yazı tipleri: Literata, Schibsted Grotesk (OFL). Simgeler: Material Design (Apache 2.0).")
    }
}

@Composable
private fun Toggle(title: String, sub: String, on: Boolean, set: (Boolean) -> Unit) =
    Row(Modifier.fillMaxWidth().toggleable(on, role = Role.Switch, onValueChange = set).padding(vertical = 8.dp), verticalAlignment = Alignment.CenterVertically) {
        Column(Modifier.weight(1f).padding(end = 12.dp)) { Text(title, style = MaterialTheme.typography.titleSmall); Soft(sub) }
        Switch(on, null)
    }

@Composable
private fun Field(label: String, value: String, hint: String, set: (String) -> Unit) =
    OutlinedTextField(value, { set(it.trim()) }, Modifier.fillMaxWidth().padding(top = 8.dp), label = { Text(label) }, placeholder = { Text(hint) }, singleLine = true)

/** Kayıtlı anahtar hiçbir zaman ekranda gösterilmez. */
@Composable
private fun KeyField(graph: Graph, name: SecretName, label: String) {
    var saved by remember(name) { mutableStateOf(graph.secrets.has(name)) }
    var draft by remember(name) { mutableStateOf("") }
    if (saved) Row(Modifier.fillMaxWidth(), verticalAlignment = Alignment.CenterVertically) {
        Text("$label kayıtlı", Modifier.weight(1f), color = LocalInk.current.green)
        TextButton({ graph.secrets.set(name, ""); saved = false }) { Text("Sil", color = LocalInk.current.red) }
    } else Row(Modifier.fillMaxWidth().padding(top = 8.dp), verticalAlignment = Alignment.CenterVertically) {
        OutlinedTextField(draft, { draft = it.trim() }, Modifier.weight(1f), label = { Text(label) }, singleLine = true, visualTransformation = PasswordVisualTransformation())
        TextButton({ graph.secrets.set(name, draft); draft = ""; saved = graph.secrets.has(name) }, enabled = draft.isNotBlank()) { Text("Kaydet") }
    }
}
