package com.ethemguenes.sprechtheater.app

import androidx.compose.material3.LocalContentColor
import androidx.compose.ui.graphics.luminance
import com.ethemguenes.sprechtheater.ui.NotebookTheme
import android.Manifest
import android.app.Application
import androidx.activity.ComponentActivity
import androidx.compose.ui.test.*
import androidx.compose.ui.test.junit4.createAndroidComposeRule
import androidx.test.core.app.ApplicationProvider
import androidx.test.ext.junit.runners.AndroidJUnit4
import com.ethemguenes.sprechtheater.core.*
import com.ethemguenes.sprechtheater.ui.SprechTheaterApp
import kotlinx.coroutines.flow.first
import kotlinx.coroutines.runBlocking
import org.junit.*
import org.junit.runner.RunWith
import org.robolectric.Shadows

/** Gerçek ekranlar üzerinde, kullanıcının yaptığı gibi. */
@OptIn(ExperimentalTestApi::class)
@RunWith(AndroidJUnit4::class)
class ScreensTest {
    @get:Rule val rule = createAndroidComposeRule<ComponentActivity>()
    private lateinit var g: FakeGraph
    @Before fun setUp() {
        val app = ApplicationProvider.getApplicationContext<Application>(); g = FakeGraph(app)
        Shadows.shadowOf(app).grantPermissions(Manifest.permission.RECORD_AUDIO)
    }
    private fun start() { rule.setContent { SprechTheaterApp(g) }; wait("SprechTheater") }
    private fun wait(t: String) = rule.waitUntilAtLeastOneExists(hasText(t, substring = true), 15_000)
    private fun tap(t: String) { wait(t); rule.onAllNodesWithText(t)[0].let { n -> runCatching { n.performScrollTo() }; n.performClick() }; rule.waitForIdle() }

    @Test fun `ana menude on bir bolum var`() {
        start()
        listOf("Bugünkü çalışma", "Haftalık tiyatro metinleri", "Sesli ezber", "Rol yapma", "Cümle dönüştürme", "Serbest konuşma", "Hata defterim",
            "Tekrar edilmesi gereken cümleler", "İlerleme durumum", "Kendi metnimi ekle", "Ayarlar").forEach { rule.onNodeWithText(it).performScrollTo().assertIsDisplayed() }
    }
    @Test fun `hafta sec, ikinci gunu konus, hata gor, tekrar et, bitir`() {
        start(); tap("Haftanın metnini seç"); tap("Paketzustellung"); tap("Bu haftanın metni yap"); tap("Dinleme ve tekrar")
        g.heard = "guten tag ich habe eine paket für sie"; tap("Konuşmaya başla")
        rule.mainClock.advanceTimeBy(5_000); g.mic.silence(300_000); rule.waitForIdle()
        rule.onNodeWithText("Acele yok, düşün. Kayıt sürüyor.").assertExists(); rule.onNodeWithTag("sira").assertTextEquals("1 / 5")
        rule.onAllNodesWithText("Sonraki cümle").assertCountEquals(0)
        tap("Bitirdim, kontrol et"); wait("Bir daha dene"); wait("ein Paket")
        tap("Tekrar söyle"); g.heard = "guten tag ich habe ein paket für sie"; tap("Konuşmaya başla"); tap("Bitirdim, kontrol et"); wait("Doğru")
        rule.onNodeWithTag("sira").assertTextEquals("1 / 5"); tap("Sonraki cümle"); rule.onNodeWithTag("sira").assertTextEquals("2 / 5")
        repeat(3) { tap("Bu cümleyi atla") }; tap("Bitir"); wait("2. gün tamam")
    }
    @Test fun `kendi metnim haftaya donusur`() {
        start(); tap("Kendi metnimi ekle")
        rule.onNodeWithText("Almanca metin").performTextInput("Ich muss morgen früh aufstehen. Könnten Sie mich bitte um 7 Uhr anrufen? Danke!")
        tap("Cümlelere ayır"); wait("3 cümle, 1 hafta"); tap("Yedi günlük programa dönüştür"); wait("Yedi gün")
        val l = runBlocking { g.lessons.all.first() }.first(); Assert.assertTrue(l.custom); Assert.assertEquals(3, l.sentences.size)
    }
    @Test fun `dort asama ve geri donus`() {
        g.settings.update { it.copy(activeLesson = "a2-paket") }; start(); tap("Sesli ezber"); wait("Boşluklu")
        val de = "Guten Tag, ich habe ein Paket für Sie."; val tr = "İyi günler, sizin için bir paketim var."
        rule.onAllNodesWithText(de).assertCountEquals(0); rule.onNodeWithText(tr).assertExists()
        tap("Türkçesi"); rule.onAllNodesWithText(de).assertCountEquals(0); rule.onNodeWithText(tr).assertExists()
        tap("Sahne"); rule.onAllNodesWithText(tr).assertCountEquals(0); wait("Kapıyı açan kişiyi selamla")
        tap("Metin"); rule.onNodeWithText(de).assertExists(); rule.onNodeWithText(tr).assertExists()
    }
    @Test fun `serbest anlatimda almanca gizli`() {
        g.settings.update { it.copy(activeLesson = "a2-paket") }; start(); tap("Haftalık tiyatro metinleri"); tap("Paketzustellung"); tap("Serbest anlatım"); wait("Takıldım")
        rule.onAllNodesWithText("Guten Tag, ich habe ein Paket für Sie.").assertCountEquals(0); rule.onAllNodesWithText("Dinle 1×").assertCountEquals(0)
    }
    @Test fun `koyu temada renksiz yazi okunur kalir`() {
        var dark = androidx.compose.ui.graphics.Color.Unspecified; var light = dark
        rule.setContent { NotebookTheme(true) { dark = LocalContentColor.current }; NotebookTheme(false) { light = LocalContentColor.current } }
        rule.waitForIdle(); Assert.assertTrue("$dark", dark.luminance() > .6f); Assert.assertTrue("$light", light.luminance() < .1f)
    }
    @Test fun `butun sayfalar acilir`() {
        start(); for (p in listOf("Hata defterim", "Tekrar edilmesi gereken cümleler", "İlerleme durumum", "Ayarlar")) { tap(p); rule.onNodeWithContentDescription("Geri").performClick(); wait("SprechTheater") }
        g.settings.update { it.copy(activeLesson = "a1-weg") }
        for (p in listOf("Rol yapma", "Cümle dönüştürme", "Serbest konuşma")) { tap(p); wait("Konuşmaya başla"); rule.onNodeWithContentDescription("Çalışmadan çık").performClick(); wait("SprechTheater") }
    }
}
