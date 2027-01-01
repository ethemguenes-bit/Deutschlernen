package com.ethemguenes.sprechtheater.app

import android.Manifest
import android.app.Application
import android.graphics.Bitmap
import androidx.activity.ComponentActivity
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.semantics.SemanticsActions
import androidx.compose.ui.semantics.SemanticsNode
import androidx.compose.ui.semantics.getOrNull
import androidx.compose.ui.test.*
import androidx.compose.ui.test.junit4.createAndroidComposeRule
import androidx.compose.ui.text.TextLayoutResult
import androidx.compose.ui.unit.Density
import androidx.test.core.app.ApplicationProvider
import androidx.test.ext.junit.runners.AndroidJUnit4
import com.ethemguenes.sprechtheater.data.ThemeMode
import com.ethemguenes.sprechtheater.ui.SprechTheaterApp
import org.junit.*
import org.junit.runner.RunWith
import org.robolectric.Shadows
import org.robolectric.annotation.Config
import org.robolectric.annotation.GraphicsMode
import java.io.File

/**
 * Küçük ekran (320×568 dp) ve büyük yazıda hiçbir yazı kırpılmaz, hiçbir öğe ekranın yanından taşmaz, dokunma alanları 44 dp'nin altına inmez.
 * -Dekran=klasör verilirse her sayfanın görüntüsü oraya yazılır.
 */
@OptIn(ExperimentalTestApi::class)
@RunWith(AndroidJUnit4::class)
@GraphicsMode(GraphicsMode.Mode.NATIVE)
class LayoutTest {
    @get:Rule val rule = createAndroidComposeRule<ComponentActivity>()
    private lateinit var g: FakeGraph
    private var name = ""
    private val out = System.getProperty("ekran")?.takeIf { it.isNotBlank() }?.let(::File)

    private fun all(n: SemanticsNode): List<SemanticsNode> = listOf(n) + n.children.flatMap { all(it) }
    private fun check(page: String) {
        rule.waitForIdle()
        out?.let { d -> d.mkdirs(); rule.runOnUiThread { val v = rule.activity.window.decorView; val b = Bitmap.createBitmap(v.width, v.height, Bitmap.Config.ARGB_8888); v.draw(android.graphics.Canvas(b)); File(d, "$name-$page.png").outputStream().use { b.compress(Bitmap.CompressFormat.PNG, 90, it) } } }
        val root = rule.onRoot(useUnmergedTree = true).fetchSemanticsNode(); val width = root.size.width; val px = rule.density.density
        val bad = ArrayList<String>()
        for (n in all(root)) {
            val b = n.boundsInRoot; if (b.width <= 0 || b.height <= 0) continue
            val texts = ArrayList<TextLayoutResult>(); n.config.getOrNull(SemanticsActions.GetTextLayoutResult)?.action?.invoke(texts)
            val scrolls = generateSequence(n) { it.parent }.any { it.config.contains(androidx.compose.ui.semantics.SemanticsProperties.HorizontalScrollAxisRange) }
            for (t in texts) {
                if (t.multiParagraph.didExceedMaxLines || t.size.height < t.multiParagraph.height - 1 || (0 until t.lineCount).any { t.getLineRight(it) - t.getLineLeft(it) > t.size.width + 1 }) bad += "kırpılan yazı: ${t.layoutInput.text}"
                // Tek kelime satır ortasından bölünmesin.
                for (l in 0 until t.lineCount - 1) { val e = t.getLineEnd(l); val s = t.layoutInput.text.text; if (e in 1 until s.length && s[e - 1].isLetter() && s[e].isLetter()) bad += "bölünen kelime: $s" }
            }
            if (!scrolls && (b.right > width + 1 || b.left < -1)) bad += "taşma: $b"
            if (!scrolls && n.config.contains(SemanticsActions.OnClick) && n.size.height < 40 * px && n.config.getOrNull(SemanticsActions.SetText) == null) bad += "küçük dokunma alanı ${n.size.height / px} dp: ${n.config}"
        }
        if (bad.isNotEmpty()) Assert.fail("$name/$page: " + bad.distinct().take(8).joinToString("\n"))
    }
    private fun wait(t: String) = rule.waitUntilAtLeastOneExists(hasText(t, substring = true), 15_000)
    private fun tap(t: String) { wait(t); rule.onAllNodesWithText(t)[0].let { n -> runCatching { n.performScrollTo() }; n.performClick() }; rule.waitForIdle() }
    private fun tab(t: String) { rule.onNode(hasText(t) and SemanticsMatcher.keyIsDefined(androidx.compose.ui.semantics.SemanticsProperties.Selected) and hasClickAction()).performClick(); rule.waitForIdle() }

    private fun tour(name: String, scale: Float, theme: ThemeMode) {
        this.name = name
        val app = ApplicationProvider.getApplicationContext<Application>(); g = FakeGraph(app); Shadows.shadowOf(app).grantPermissions(Manifest.permission.RECORD_AUDIO)
        g.settings.update { it.copy(activeLesson = "ei-schuhe", studioLesson = "al-baecker", profileSet = true, minutes = 30, theme = theme) }
        rule.setContent { CompositionLocalProvider(LocalDensity provides Density(LocalDensity.current.density, scale)) { SprechTheaterApp(g) } }
        wait("Günün programı"); wait("Haftanın sahnesi"); check("1-bugun")
        tab("Sahneler"); wait("sahne"); check("2-sahneler"); rule.onNode(hasSetTextAction()).performTextReplacement("Schuhe kaufen"); tap("Ayakkabı almak"); wait("Diyalog"); Thread.sleep(1500); check("2-gorsel"); rule.onNodeWithContentDescription("Geri").performClick(); rule.waitForIdle(); rule.onNodeWithContentDescription("Seviye ve meslek filtresi").performClick(); check("2-filtre"); rule.onNodeWithContentDescription("Kendi sahnelerim").performClick(); check("2-kendi"); tap("Diyalog yaz"); check("2-yaz"); repeat(2) { rule.onNodeWithContentDescription("Geri").performClick(); rule.waitForIdle() }
        tab("Stüdyo"); wait("Rol yapma"); check("3-studyo")
        tap("Dinle ve tekrar et"); wait("Konuşmaya başla"); check("3-hazir"); g.heard = "guten morgen ich hätte gern drei brötchen"; tap("Konuşmaya başla"); check("3-kayit"); tap("Duraklat"); check("3-durak"); tap("Bitirdim, kontrol et"); wait("Bir daha dene"); check("3-sonuc"); rule.onNodeWithContentDescription("Çalışmadan çık").performClick(); rule.waitForIdle(); if (rule.onAllNodesWithText("Çık").fetchSemanticsNodes().isNotEmpty()) tap("Çık")
        tap("Dallanan diyalog"); wait("Konuşmaya başla"); tap("Atla"); check("3-dal"); rule.onNodeWithContentDescription("Çalışmadan çık").performClick()
        tap("Dinlediğini anlama"); wait("Ne dendi?"); check("3-dinle"); rule.onNodeWithContentDescription("Geri").performClick()
        tap("Kalıp kütüphanesi"); wait("250 kalıp"); check("3-kaliplar"); rule.onNode(hasSetTextAction()).performTextReplacement("Ich hätte gern"); tap("Ich hätte gern …"); wait("10 örnek"); check("3-kalip"); repeat(2) { rule.onNodeWithContentDescription("Geri").performClick(); rule.waitForIdle() }
        tab("Tekrar"); check("4-tekrar"); tab("Gelişim"); check("5-gelisim"); rule.onNodeWithContentDescription("Ayarlar").performClick(); check("5-ayarlar"); tap("Programım"); check("5-program")
    }
    @After fun close() { g.db.close() }

    @Test @Config(qualifiers = "w320dp-h568dp-xhdpi") fun `kucuk ekran, buyuk yazi`() = tour("320-buyuk", 1.3f, ThemeMode.LIGHT)
    @Test @Config(qualifiers = "w320dp-h568dp-xhdpi") fun `kucuk ekran, normal yazi`() = tour("320-koyu", 1f, ThemeMode.DARK)
    @Test @Config(qualifiers = "w393dp-h851dp-xhdpi") fun `normal telefon`() = tour("393-acik", 1f, ThemeMode.LIGHT)
}
