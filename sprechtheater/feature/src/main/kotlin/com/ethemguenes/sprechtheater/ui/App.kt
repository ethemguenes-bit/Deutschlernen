package com.ethemguenes.sprechtheater.ui

import android.app.Activity
import androidx.compose.foundation.background
import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.foundation.layout.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.platform.LocalView
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.Density
import androidx.core.view.WindowCompat
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import androidx.navigation.NavBackStackEntry
import androidx.navigation.NavGraph.Companion.findStartDestination
import androidx.navigation.NavHostController
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import androidx.navigation.compose.currentBackStackEntryAsState
import androidx.navigation.compose.rememberNavController
import com.ethemguenes.sprechtheater.Graph
import com.ethemguenes.sprechtheater.Mode
import com.ethemguenes.sprechtheater.core.Day
import com.ethemguenes.sprechtheater.data.ThemeMode

enum class Tab(val route: String, val titleTr: String, val icon: ImageVector) {
    TODAY("bugun", "Bugün", Ic.Today), SCENES("sahneler", "Sahneler", Ic.Scenes), STUDIO("studyo", "Stüdyo", Ic.Mic),
    REVIEW("tekrar", "Tekrar", Ic.Review), PROGRESS("gelisim", "Gelişim", Ic.Progress),
}

fun NavHostController.tab(t: Tab) = navigate(t.route) { popUpTo(graph.findStartDestination().id) { saveState = true }; launchSingleTop = true; restoreState = true }
private fun NavBackStackEntry.arg(name: String) = arguments?.getString(name).orEmpty()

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
        val here by nav.currentBackStackEntryAsState()
        val tab = Tab.entries.firstOrNull { it.route == here?.destination?.route }
        Column(Modifier.fillMaxSize().background(LocalInk.current.paper)) {
            Box(Modifier.weight(1f).then(if (tab != null) Modifier.consumeWindowInsets(WindowInsets.navigationBars) else Modifier)) {
                NavHost(nav, startDestination = Tab.TODAY.route) {
                    composable(Tab.TODAY.route) { TodayScreen(graph, nav) }
                    composable(Tab.SCENES.route) { ScenesScreen(graph, "Sahneler", null, { IconAction(Ic.Edit, "Kendi sahnelerim") { nav.navigate("kendi") } }) { nav.navigate("lesson/$it") } }
                    composable(Tab.STUDIO.route) { StudioScreen(graph, nav) }
                    composable(Tab.REVIEW.route) { ReviewHome(graph, nav) }
                    composable(Tab.PROGRESS.route) { ProgressScreen(graph, nav) }

                    composable("lesson/{id}") { e -> LessonScreen(graph, e.arg("id"), nav, back) }
                    composable("understand/{id}") { e -> UnderstandScreen(graph, e.arg("id"), { nav.navigate("kalip/$it") }, back) }
                    composable("sec") { ScenesScreen(graph, "Sahne seç", back) { id -> graph.settings.update { it.copy(studioLesson = id) }; back() } }
                    composable("practice/{mode}/{id}") { e -> PracticeScreen(graph, Mode.valueOf(e.arg("mode")), e.arg("id"), back) }
                    composable("review") { PracticeScreen(graph, Mode.REVIEW, null, back) }
                    composable("dinle/{id}") { e -> ListenScreen(graph, e.arg("id"), back) }
                    composable("karsilastir/{id}") { e -> CompareScreen(graph, e.arg("id"), back) }
                    composable("kaliplar") { PatternList(graph, back) { nav.navigate("kalip/$it") } }
                    composable("kalip/{id}") { e -> PatternScreen(graph, e.arg("id"), nav, back) }
                    composable("mistakes") { MistakesScreen(graph, back) }
                    composable("hatalar/{kind}") { e -> MistakeKindScreen(graph, e.arg("kind"), nav, back) }
                    composable("due") { DueScreen(graph, back) { nav.navigate("review") } }
                    composable("kendi") { OwnScenesScreen(graph, nav, back) }
                    composable("yaz/{id}") { e -> EditorScreen(graph, e.arg("id").takeIf { it != "yeni" }, back) { id -> nav.popBackStack(); if (nav.currentDestination?.route != "lesson/{id}") nav.navigate("lesson/$id") } }
                    composable("add") { AddTextScreen(graph, back) { id -> nav.popBackStack(); nav.navigate("lesson/$id") } }
                    composable("profil") { ProfileScreen(graph, back) }
                    composable("settings") { SettingsScreen(graph, back, { nav.navigate("profil") }) { nav.navigate("recordings") } }
                    composable("recordings") { RecordingsScreen(graph, back) }
                }
            }
            if (tab != null) TabBar(tab) { nav.tab(it) }
        }
        LaunchedEffect(startLesson) { if (startLesson != null && graph.lessons.get(startLesson) != null) nav.navigate("lesson/$startLesson") }
    }
}

/** Beş bölüm. Adlar dar ekranda da tek satırda kalsın diye yazı büyütmesi burada sınırlıdır; simgeler büyümez. */
@Composable
private fun TabBar(selected: Tab, open: (Tab) -> Unit) {
    val c = LocalInk.current; val d = LocalDensity.current
    CompositionLocalProvider(LocalDensity provides Density(d.density, d.fontScale.coerceAtMost(1.1f))) {
        NavigationBar(containerColor = c.sheet, tonalElevation = androidx.compose.ui.unit.Dp(0f)) {
            Tab.entries.forEach { t ->
                NavigationBarItem(
                    t == selected, { if (t != selected) open(t) }, { Icon(t.icon, null) }, label = { Text(t.titleTr, maxLines = 1, softWrap = false, overflow = TextOverflow.Visible, style = MaterialTheme.typography.labelSmall) },
                    colors = NavigationBarItemDefaults.colors(selectedIconColor = c.onAccent, indicatorColor = c.accent, selectedTextColor = c.accent, unselectedIconColor = c.soft, unselectedTextColor = c.soft),
                )
            }
        }
    }
}

/** Haftanın sıradaki günü için rota. */
fun dayRoute(day: Day, lessonId: String) = when (day) {
    Day.UNDERSTAND -> "understand/$lessonId"
    else -> "practice/${Mode.entries.first { it.day == day }}/$lessonId"
}
fun modeRoute(mode: Mode, lessonId: String) = if (mode == Mode.LISTEN) "dinle/$lessonId" else "practice/$mode/$lessonId"
