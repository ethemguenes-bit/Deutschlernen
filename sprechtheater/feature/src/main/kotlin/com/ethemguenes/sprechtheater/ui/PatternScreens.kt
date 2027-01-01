package com.ethemguenes.sprechtheater.ui

import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.items
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.unit.dp
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import androidx.navigation.NavHostController
import com.ethemguenes.sprechtheater.Graph
import com.ethemguenes.sprechtheater.Mode
import com.ethemguenes.sprechtheater.PracticeItem
import com.ethemguenes.sprechtheater.core.*
import com.ethemguenes.sprechtheater.core.Function
import com.ethemguenes.sprechtheater.data.ReviewEntity
import kotlinx.coroutines.launch

@Composable
fun PatternList(graph: Graph, back: () -> Unit, open: (String) -> Unit) {
    val all by produceState(emptyList<SpeechPattern>()) { value = graph.lessons.patterns() }
    var function by rememberSaveable { mutableStateOf<Function?>(null) }
    var query by rememberSaveable { mutableStateOf("") }
    val shown = remember(all, function, query) { all.filter { (function == null || it.function == function?.id) && (query.isBlank() || it.de.contains(query.trim(), true) || it.tr.contains(query.trim(), true)) } }
    ListPage("Kalıp kütüphanesi", back, head = {
        SearchField(query, "Almanca ya da Türkçe ara") { query = it }; Gap(6)
        ChipRow(listOf<Function?>(null) + Function.entries, function, { it?.titleTr ?: "Hepsi" }) { function = it }; Gap(6)
    }) {
        item { Soft("${shown.size} kalıp") }
        items(shown, { it.id }) { p ->
            Sheet(Modifier.padding(top = 8.dp), onClick = { open(p.id) }) {
                Text(p.de, style = deSmall); Soft(p.tr)
                Text("${p.level} · ${Function.of(p.function)?.titleTr.orEmpty()}" + if (p.template.isNotBlank()) " · cümle kurulabilir" else "", style = MaterialTheme.typography.labelMedium, color = LocalInk.current.accent)
            }
        }
    }
}

@Composable
fun PatternScreen(graph: Graph, id: String, nav: NavHostController, back: () -> Unit) {
    val p = produceState<SpeechPattern?>(null, id) { value = graph.lessons.pattern(id) }.value ?: return Page("", back) {}
    var playing by remember { mutableStateOf<String?>(null) }
    fun play(t: String) { playing = t; graph.speaker.speak(t, 1f) { if (playing == t) playing = null } }
    fun stop() { graph.speaker.stop(); playing = null }
    DisposableEffect(Unit) { onDispose { graph.speaker.stop() } }
    StudyClock(graph)
    Page(Function.of(p.function)?.titleTr ?: "Kalıp", back) {
        TextCard { DeText(p.de, deLarge); Text(p.tr, style = MaterialTheme.typography.bodyLarge, color = LocalInk.current.soft); Gap(6); Soft("Seviye ${p.level}") }
        VoiceNotice(graph)
        Gap(); BigButton("Örneklerle sesli çalış", icon = Ic.Mic) { nav.navigate("practice/${Mode.PATTERN}/${p.id}") }
        if (p.template.isNotBlank()) { SectionTitle("Kendi cümleni kur"); Builder(graph, p, nav, playing, ::play, ::stop) }
        SectionTitle("${p.examples.size} örnek")
        p.examples.forEach { e ->
            Row(Modifier.fillMaxWidth().clickable(role = Role.Button, onClickLabel = "Dinle") { if (playing == e.de) stop() else play(e.de) }.padding(vertical = 8.dp), verticalAlignment = Alignment.CenterVertically) {
                Column(Modifier.weight(1f).padding(end = 12.dp)) { Text(e.de, style = deSmall); Soft(e.tr) }
                Icon(if (playing == e.de) Ic.Stop else Ic.Volume, null, tint = LocalInk.current.accent)
            }
            HorizontalDivider(color = LocalInk.current.line)
        }
    }
}

/** Parçalar değişince artikel, çekim ve kelime sırası kurallarla yeniden kurulur; yapay zekâ kullanılmaz. */
@Composable
private fun Builder(graph: Graph, p: SpeechPattern, nav: NavHostController, playing: String?, play: (String) -> Unit, stop: () -> Unit) {
    val builder = remember(p.id) { SentenceBuilder(p.template) }
    val choice = remember(p.id) { mutableStateMapOf<String, Int>() }
    val built = builder.build(choice.toMap())
    val meaning = p.tr + builder.slots.joinToString("") { s -> s.options.getOrNull(choice[s.id] ?: 0)?.tr?.takeIf { it.isNotBlank() }?.let { " · $it" }.orEmpty() }
    val key = "kalip/${p.id}/${Integer.toHexString(built.hashCode())}"
    val cards by graph.dao.reviews().collectAsStateWithLifecycle(emptyList())
    val scope = rememberCoroutineScope()
    TextCard {
        DeText(built, deMedium); Gap()
        builder.slots.forEach { s ->
            var open by remember(s.id) { mutableStateOf(false) }
            val now = s.options.getOrNull(choice[s.id] ?: 0)
            Row(Modifier.fillMaxWidth(), verticalAlignment = Alignment.CenterVertically) {
                Box(Modifier.weight(1f)) {
                    Row(Modifier.fillMaxWidth().clickable(role = Role.DropdownList, onClickLabel = "Değiştir") { open = true }.heightIn(min = 52.dp), verticalAlignment = Alignment.CenterVertically) {
                        Column(Modifier.weight(1f)) { Text(s.titleTr, style = MaterialTheme.typography.labelMedium, color = LocalInk.current.soft); Text(listOfNotNull(now?.de, now?.tr?.takeIf { it.isNotBlank() && it != now.de }).joinToString(" · ")) }
                        Icon(Ic.Down, null, tint = LocalInk.current.accent)
                    }
                    DropdownMenu(open, { open = false }, Modifier.heightIn(max = 360.dp)) {
                        s.options.forEachIndexed { i, o -> DropdownMenuItem({ Text(o.de + if (o.tr.isNotBlank() && o.tr != o.de) "  ·  ${o.tr}" else "") }, { choice[s.id] = i; open = false }) }
                    }
                }
            }
            HorizontalDivider(color = LocalInk.current.line)
        }
        Gap()
        @OptIn(ExperimentalLayoutApi::class)
        FlowRow(horizontalArrangement = Arrangement.spacedBy(8.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
            if (playing == built) SideButton("Sustur", icon = Ic.Stop, onClick = stop) else SideButton("Dinle", icon = Ic.Volume) { play(built) }
            SideButton("Bu cümleyi söyle", icon = Ic.Mic) { graph.built = PracticeItem(key, "kalip", listOf(built), meaning); nav.navigate("practice/${Mode.PATTERN}/kurulan") }
            if (cards.none { it.key == key }) SideButton("Tekrara ekle", icon = Ic.Add) { scope.launch { graph.dao.addIfMissing(listOf(ReviewEntity(key, "kalip", built, meaning, 0, graph.today() + 1, 0, false))) } }
            else Text("Yarından itibaren tekrarda", Modifier.padding(vertical = 14.dp), color = LocalInk.current.green)
        }
    }
}
