package com.ethemguenes.sprechtheater.ui

import android.app.Activity
import androidx.compose.ui.platform.LocalView
import androidx.core.view.WindowCompat
import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.unit.dp
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import androidx.navigation.NavHostController
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import androidx.navigation.compose.rememberNavController
import com.ethemguenes.sprechtheater.Graph
import com.ethemguenes.sprechtheater.Mode
import com.ethemguenes.sprechtheater.core.*
import com.ethemguenes.sprechtheater.data.ThemeMode
import kotlinx.coroutines.flow.map

@Composable
fun SprechTheaterApp(graph: Graph, startLesson: String? = null) {
    val settings by graph.settings.flow.collectAsStateWithLifecycle()
    val dark = when (settings.theme) { ThemeMode.SYSTEM -> isSystemInDarkTheme(); ThemeMode.DARK -> true; ThemeMode.LIGHT -> false }
    val view = LocalView.current
    // Tema telefon ayarından farklı seçilebilir; üst ve alt çubuğun simgeleri uygulamanınkine uysun.
    SideEffect { (view.context as? Activity)?.window?.let { w -> WindowCompat.getInsetsController(w, view).run { isAppearanceLightStatusBars = !dark; isAppearanceLightNavigationBars = !dark } } }
    NotebookTheme(dark, settings.textScale) {
        val nav = rememberNavController()
        val back: () -> Unit = { nav.popBackStack() }
        NavHost(nav, startDestination = "home") {
            composable("home") { Home(graph, nav) }
            composable("lessons") { LessonList(graph, "Haftalık tiyatro metinleri", back) { nav.navigate("lesson/$it") } }
            composable("lesson/{id}") { e -> LessonScreen(graph, e.arguments?.getString("id").orEmpty(), nav, back) }
            composable("understand/{id}") { e -> UnderstandScreen(graph, e.arguments?.getString("id").orEmpty(), back) }
            composable("pick/{mode}") { e -> val m = Mode.valueOf(e.arguments?.getString("mode")!!); LessonList(graph, m.titleTr, back) { nav.navigate("practice/$m/$it") } }
            composable("practice/{mode}/{id}") { e -> PracticeScreen(graph, Mode.valueOf(e.arguments?.getString("mode")!!), e.arguments?.getString("id"), back) }
            composable("review") { PracticeScreen(graph, Mode.REVIEW, null, back) }
            composable("mistakes") { MistakesScreen(graph, back) }
            composable("due") { DueScreen(graph, back) { nav.navigate("review") } }
            composable("progress") { ProgressScreen(graph, back) }
            composable("add") { AddTextScreen(graph, back) { id -> nav.popBackStack(); nav.navigate("lesson/$id") } }
            composable("settings") { SettingsScreen(graph, back) { nav.navigate("recordings") } }
            composable("recordings") { RecordingsScreen(graph, back) }
        }
        LaunchedEffect(startLesson) { if (startLesson != null && graph.lessons.get(startLesson) != null) nav.navigate("lesson/$startLesson") }
    }
}

/** Haftanın sıradaki günü için rota. */
fun dayRoute(day: Day, lessonId: String) = when (day) {
    Day.UNDERSTAND -> "understand/$lessonId"
    else -> "practice/${Mode.entries.first { it.day == day }}/$lessonId"
}

@Composable
private fun Home(graph: Graph, nav: NavHostController) {
    val settings by graph.settings.flow.collectAsStateWithLifecycle()
    val loaded by graph.lessons.all.collectAsStateWithLifecycle(null)
    val lessons = loaded.orEmpty()
    val progress by graph.dao.progress().collectAsStateWithLifecycle(emptyList())
    val today = graph.today()
    val due by remember { graph.dao.reviews().map { all -> all.count { !it.learned && it.dueDay <= graph.today() } } }.collectAsStateWithLifecycle(0)
    val seconds by remember { graph.dao.studyTime().map { t -> t.firstOrNull { it.day == graph.today() }?.seconds ?: 0 } }.collectAsStateWithLifecycle(0L)
    val lesson = lessons.firstOrNull { it.id == settings.activeLesson }
    val done = progress.filter { it.lessonId == lesson?.id }.map { it.number }.toSet()
    val next = Day.next(done)

    Page("SprechTheater", null) {
        // Menü, kart yerine oturunca çıkar: yüklenirken kayan satırda yanlış düğmeye basılmasın.
        if (loaded == null) { Soft("Metinler açılıyor…"); return@Page }
        Sheet(color = LocalInk.current.accentBg) {
            Text("Bugünkü çalışma", style = MaterialTheme.typography.titleMedium)
            Gap(6)
            if (lesson == null) {
                Text("Haftalık metnini seç. Her gün küçük bir adımla o metni konuşmana katacaksın.")
                Gap()
                BigButton("Haftanın metnini seç") { nav.navigate("lessons") }
            } else {
                Text(lesson.titleDe, style = deMedium)
                if (next != null) {
                    Text("${next.number}. gün: ${next.titleTr}", style = MaterialTheme.typography.titleSmall)
                    Soft(next.taskTr)
                } else Text("Bu haftanın yedi günü tamam.")
                if (due > 0) { Gap(6); Soft("Önce $due cümlenin tekrar günü geldi; bugün ${DailyPlan.reviewCount(settings.minutes, due)} tanesi yeter.") }
                Gap()
                SevenDays(done.size)
                Gap(6)
                Soft("Bugün ${seconds / 60} / ${settings.minutes} dakika")
                Gap()
                if (due > 0) { BigButton("Tekrarla başla") { nav.navigate("review") }; Gap(8) }
                if (next != null) {
                    if (due > 0) SideButton("${next.number}. güne geç", Modifier.fillMaxWidth()) { nav.navigate(dayRoute(next, lesson.id)) }
                    else BigButton("${next.number}. güne başla") { nav.navigate(dayRoute(next, lesson.id)) }
                } else if (due == 0) BigButton("Yeni hafta seç") { nav.navigate("lessons") }
            }
        }
        Gap(8)
        // Seçili hafta varsa çalışmalar onunla açılır; değiştirmek için "Haftalık tiyatro metinleri".
        fun practice(m: Mode) = nav.navigate(if (lesson != null) "practice/$m/${lesson.id}" else "pick/$m")
        MenuRow("Haftalık tiyatro metinleri", "${lessons.size} metin, A1–C1") { nav.navigate("lessons") }
        MenuRow("Sesli ezber", "Dört aşamada ezberle") { practice(Mode.MEMORIZE) }
        MenuRow("Rol yapma", "Karşılıklı konuş") { practice(Mode.ROLEPLAY) }
        MenuRow("Cümle dönüştürme", "Kalıbı koru, parçaları değiştir") { practice(Mode.TRANSFORM) }
        MenuRow("Serbest konuşma", "Kendi cümlelerinle anlat") { practice(Mode.FREETALK) }
        MenuRow("Hata defterim", "Otomatik kaydedilen cümleler") { nav.navigate("mistakes") }
        MenuRow("Tekrar edilmesi gereken cümleler", if (due > 0) "Bugün $due cümle" else "Bugün tekrar yok") { nav.navigate("due") }
        MenuRow("İlerleme durumum", "Günler, süre, öğrenilen cümleler") { nav.navigate("progress") }
        MenuRow("Kendi metnimi ekle", "Yapıştır, haftaya dönüştür") { nav.navigate("add") }
        MenuRow("Ayarlar", "Seviye, süre, ses, gizlilik") { nav.navigate("settings") }
    }
}

@Composable
private fun MenuRow(title: String, sub: String, onClick: () -> Unit) {
    Column(Modifier.fillMaxWidth().clickable(role = Role.Button, onClick = onClick)) {
        Row(Modifier.fillMaxWidth().heightIn(min = 64.dp).padding(vertical = 10.dp), verticalAlignment = Alignment.CenterVertically) {
            Column(Modifier.weight(1f)) { Text(title, style = MaterialTheme.typography.titleMedium); Soft(sub) }
        }
        HorizontalDivider(color = LocalInk.current.line)
    }
}
