package com.ethemguenes.sprechtheater.ui

import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.unit.dp
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import androidx.navigation.NavHostController
import com.ethemguenes.sprechtheater.Graph
import com.ethemguenes.sprechtheater.Mode
import com.ethemguenes.sprechtheater.core.*
import kotlinx.coroutines.flow.map

@Composable
fun TodayScreen(graph: Graph, nav: NavHostController) {
    val settings by graph.settings.flow.collectAsStateWithLifecycle()
    val loaded by graph.lessons.infos.collectAsStateWithLifecycle(null)
    val patterns by produceState(emptyList<SpeechPattern>()) { value = graph.lessons.patterns() }
    val progress by graph.dao.progress().collectAsStateWithLifecycle(emptyList())
    val today = graph.today()
    val due by remember { graph.dao.reviews().map { all -> all.count { !it.learned && it.dueDay <= graph.today() } } }.collectAsStateWithLifecycle(0)
    val seconds by remember { graph.dao.studyTime().map { t -> t.firstOrNull { it.day == graph.today() }?.seconds ?: 0 } }.collectAsStateWithLifecycle(0L)
    val done by remember(today) { graph.dao.attemptsOn(today).map { a -> a.map { it.mode }.toSet() } }.collectAsStateWithLifecycle(emptySet())
    val lesson = loaded?.firstOrNull { it.id == settings.activeLesson }
    val days = progress.filter { it.lessonId == lesson?.id }.map { it.number }.toSet()
    val next = Day.next(days)
    Page("Bugün", null, { IconAction(Ic.Settings, "Ayarlar") { nav.navigate("settings") } }) {
        // Kart yerine oturunca çıkar: yüklenirken kayan satırda yanlış düğmeye basılmasın.
        val all = loaded ?: return@Page Soft("Sahneler açılıyor…")
        if (!settings.profileSet) {
            Sheet(color = LocalInk.current.accentBg) {
                Text("Programını kur", style = MaterialTheme.typography.titleMedium); Gap(4)
                Text("Seviyeni, günlük süreni, mesleğini ve ilgilendiğin konuları seç; sahneler sana göre sıralansın.")
                Gap(); SideButton("Programımı kur", icon = Ic.Tune) { nav.navigate("profil") }
            }
            Gap()
        }
        if (lesson != null) Sheet {
            ScenePicture(graph, lesson.id, lesson.category, Modifier.fillMaxWidth().height(if (graph.picture(lesson.id, lesson.category) != null) 170.dp else 84.dp).clip(RoundedCornerShape(14.dp)), 40)
            Gap()
            Text("Haftanın sahnesi", style = MaterialTheme.typography.labelMedium, color = LocalInk.current.accent)
            Text(lesson.titleDe, style = deMedium); Soft(lesson.titleTr)
            Gap(10)
            if (next != null) { Text("${next.number}. gün: ${next.titleTr}", style = MaterialTheme.typography.titleSmall); Soft(next.taskTr) }
            else Text("Bu haftanın yedi günü tamam.", style = MaterialTheme.typography.titleSmall)
            Gap(); SevenDays(days.size); Gap(14)
            if (next != null) BigButton("${next.number}. güne başla", icon = Ic.Play) { nav.navigate(dayRoute(next, lesson.id)) }
            TextButton({ nav.navigate("lesson/${lesson.id}") }) { Text("Sahneyi aç") }
        }
        if (lesson == null || next == null) {
            val finished = progress.groupBy { it.lessonId }.filterValues { it.size >= Day.entries.size }.keys
            SectionTitle(if (lesson == null) "Haftanın sahnesini seç" else "Sıradaki sahneler")
            if (lesson == null) { Soft("Her gün küçük bir adımla o sahneyi konuşmana katacaksın. Sana uygun olanlar:"); Gap(6) }
            Program.scenes(settings.profile, all, finished + setOfNotNull(lesson?.id), 4).forEach { l -> SceneRow(graph, l, progress.count { it.lessonId == l.id }) { nav.navigate("lesson/${l.id}") } }
            TextButton({ nav.tab(Tab.SCENES) }) { Text("Bütün sahneler") }
        }
        SectionTitle("Günün programı")
        val minutes = (seconds / 60).toInt()
        LinearProgressIndicator({ (seconds / 60f / settings.minutes).coerceIn(0f, 1f) }, Modifier.fillMaxWidth().height(8.dp).clip(RoundedCornerShape(4.dp)), color = LocalInk.current.green, trackColor = LocalInk.current.line, drawStopIndicator = {}, gapSize = 0.dp)
        Gap(6); Soft("Bugün $minutes / ${settings.minutes} dakika"); Gap(4)
        val studio = lesson ?: all.firstOrNull { it.id == settings.studioLesson }
        Program.today(settings.minutes, due).forEach { t ->
            fun row(icon: androidx.compose.ui.graphics.vector.ImageVector, title: String, sub: String, ok: Boolean, go: () -> Unit) = Triple(icon to ok, title to sub, go)
            val pattern = patterns.filter { it.level <= settings.level }.ifEmpty { patterns }.let { p -> if (p.isEmpty()) null else p[(today % p.size).toInt()] }
            val (a, b, go) = when (t.block) {
                Block.REVIEW -> row(Ic.Review, t.block.titleTr, "Bugün ${DailyPlan.reviewCount(settings.minutes, due)} cümle yeter", false) { nav.navigate("review") }
                Block.SCENE -> row(Ic.Scenes, t.block.titleTr, lesson?.let { l -> next?.let { "${l.titleDe}, ${it.number}. gün" } ?: l.titleDe } ?: "Önce bir sahne seç",
                    progress.any { it.lessonId == lesson?.id && it.day == today }) { if (lesson != null && next != null) nav.navigate(dayRoute(next, lesson.id)) else if (lesson != null) nav.navigate("lesson/${lesson.id}") else nav.tab(Tab.SCENES) }
                Block.PATTERN -> row(Ic.Puzzle, t.block.titleTr, pattern?.de.orEmpty(), Mode.PATTERN.name in done) { pattern?.let { nav.navigate("kalip/${it.id}") } }
                Block.LISTENING -> row(Ic.Hearing, t.block.titleTr, studio?.titleDe ?: "Sahne seçince açılır", Mode.LISTEN.name in done) { if (studio != null) nav.navigate("dinle/${studio.id}") else nav.tab(Tab.SCENES) }
                Block.SURPRISE -> row(Ic.Bolt, t.block.titleTr, "Hazırlıksız cevap ver", Mode.SURPRISE.name in done) { nav.navigate("practice/${Mode.SURPRISE}/${studio?.id ?: "-"}") }
            }
            GoRow(a.first, b.first, b.second, trailing = if (a.second) "Tamam" else "${t.minutes} dk", onClick = go)
        }
    }
}

@Composable
fun ProfileScreen(graph: Graph, back: () -> Unit) {
    val s by graph.settings.flow.collectAsStateWithLifecycle()
    fun set(change: (com.ethemguenes.sprechtheater.data.Settings) -> com.ethemguenes.sprechtheater.data.Settings) = graph.settings.update(change)
    Page("Programım", back) {
        SectionTitle("Seviyem"); Choices(Level.entries, s.level, { it.name }) { v -> set { it.copy(level = v) } }
        SectionTitle("Günde ne kadar?"); Choices(DailyPlan.options, s.minutes, { "$it dk" }) { v -> set { it.copy(minutes = v) } }
        SectionTitle("Mesleğim"); Choices(listOf<Pack?>(null) + Pack.entries, s.pack, { it?.titleTr ?: "Seçmek istemiyorum" }) { v -> set { it.copy(pack = v) } }
        SectionTitle("İlgilendiğim konular"); Soft("İstediğin kadar seç. Hiçbiri seçili değilse bütün konular gelir."); Gap(6)
        @OptIn(ExperimentalLayoutApi::class)
        FlowRow(horizontalArrangement = Arrangement.spacedBy(8.dp), verticalArrangement = Arrangement.spacedBy(6.dp)) {
            Category.entries.forEach { c -> FilterChip(c in s.topics, { set { it.copy(topics = if (c in it.topics) it.topics - c else it.topics + c) } }, { Text(c.titleTr) }, Modifier.heightIn(min = 48.dp), leadingIcon = { Icon(Ic.of(c), null, Modifier.size(18.dp)) }) }
        }
        Gap(24)
        BigButton("Programımı hazırla", icon = Ic.Check) { set { it.copy(profileSet = true) }; back() }
        Gap(8); Soft("Bütün sahneler her zaman açıktır; seçimin yalnız sıralamayı değiştirir.")
    }
}
