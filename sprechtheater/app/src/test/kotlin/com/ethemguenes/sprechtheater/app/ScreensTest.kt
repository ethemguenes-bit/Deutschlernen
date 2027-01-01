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
    private fun start(edit: (com.ethemguenes.sprechtheater.data.Settings) -> com.ethemguenes.sprechtheater.data.Settings = { it }) { g.settings.update(edit); rule.setContent { SprechTheaterApp(g) }; wait("Günün programı") }
    private fun wait(t: String) = rule.waitUntilAtLeastOneExists(hasText(t, substring = true), 15_000)
    private fun tap(t: String) { wait(t); rule.onAllNodesWithText(t)[0].let { n -> runCatching { n.performScrollTo() }; n.performClick() }; rule.waitForIdle() }
    private fun tab(t: String) { rule.onNode(hasText(t) and SemanticsMatcher.keyIsDefined(androidx.compose.ui.semantics.SemanticsProperties.Selected) and hasClickAction()).performClick(); rule.waitForIdle() }
    private fun icon(t: String) { rule.onNodeWithContentDescription(t).performClick(); rule.waitForIdle() }
    private fun find(t: String) { rule.onNode(hasSetTextAction()).performTextReplacement(t); rule.waitForIdle() }

    @Test fun `bes bolum acilir`() {
        start(); tab("Sahneler"); wait("Sahne ara"); tab("Stüdyo"); wait("Konuşma stüdyosu"); tab("Tekrar"); wait("Akıllı tekrar"); tab("Gelişim"); wait("Üç beceri"); tab("Bugün"); wait("Günün programı")
    }
    @Test fun `hafta sec, ikinci gunu konus, hata gor, tekrar et, bitir`() {
        start(); tab("Sahneler"); find("Paketzustellung"); rule.onAllNodesWithText("Paketzustellung")[1].performClick(); tap("Bu haftanın sahnesi yap"); tap("Dinleme ve tekrar")
        g.heard = "guten tag ich habe eine paket für sie"; tap("Konuşmaya başla")
        rule.mainClock.advanceTimeBy(5_000); g.mic.silence(300_000); rule.waitForIdle()
        rule.onNodeWithText("Acele yok, düşün. Kayıt sürüyor.").assertExists(); rule.onNodeWithTag("sira").assertTextEquals("1 / 5")
        rule.onAllNodesWithText("Sonraki").assertCountEquals(0)
        tap("Bitirdim, kontrol et"); wait("Bir daha dene"); wait("ein Paket")
        tap("Tekrar söyle"); g.heard = "guten tag ich habe ein paket für sie"; tap("Konuşmaya başla"); tap("Bitirdim, kontrol et"); wait("Doğru")
        rule.onNodeWithTag("sira").assertTextEquals("1 / 5"); tap("Sonraki"); rule.onNodeWithTag("sira").assertTextEquals("2 / 5")
        repeat(3) { tap("Atla") }; tap("Bitir"); wait("2. gün tamam")
    }
    @Test fun `kendi metnim haftaya donusur`() {
        start(); tab("Sahneler"); icon("Kendi sahnelerim"); tap("Metinden oluştur")
        rule.onNodeWithText("Almanca metin").performTextInput("Ich muss morgen früh aufstehen. Könnten Sie mich bitte um 7 Uhr anrufen? Danke!")
        tap("Cümlelere ayır"); wait("3 cümle, 1 hafta"); tap("Yedi günlük programa dönüştür"); wait("Yedi gün")
        val l = runBlocking { g.lessons.own.first() }.single(); Assert.assertTrue(l.custom); Assert.assertEquals(3, l.sentences.size)
    }
    @Test fun `diyalog yazilir, duzenlenir ve calisilir`() {
        start(); tab("Sahneler"); icon("Kendi sahnelerim"); tap("Diyalog yaz")
        rule.onNodeWithText("Başlık (Almanca)").performTextInput("An der Tür")
        rule.onAllNodesWithText("Almanca")[0].performScrollTo().performTextInput("Wer ist da?"); rule.onAllNodesWithText("Almanca")[1].performScrollTo().performTextInput("Ich bin der neue Nachbar.")
        rule.onAllNodesWithText("Türkçe")[0].performScrollTo().performTextInput("Kim o?"); rule.onAllNodesWithText("Türkçe")[1].performScrollTo().performTextInput("Ben yeni komşuyum.")
        tap("Kaydet"); wait("Yedi gün"); val a = runBlocking { g.lessons.own.first() }.single(); Assert.assertEquals(listOf("P", "S"), a.dialogue.map { it.who }); Assert.assertEquals("Ich bin der neue Nachbar.", a.sentences.single().de)
        tap("Düzenle"); tap("Söz ekle"); rule.onNodeWithContentDescription("3. sözü sil").performScrollTo().performClick(); rule.onNodeWithText("An der Tür").performScrollTo().performTextReplacement("Vor der Tür"); tap("Kaydet"); wait("Yedi gün")
        Assert.assertEquals("Vor der Tür", runBlocking { g.lessons.get(a.id) }!!.titleDe); Assert.assertEquals(1, runBlocking { g.lessons.own.first() }.size)
    }
    @Test fun `dort asama ve geri donus`() {
        start { it.copy(activeLesson = "a2-paket") }; tab("Stüdyo"); tap("Sesli ezber"); wait("Boşluklu")
        val de = "Guten Tag, ich habe ein Paket für Sie."; val tr = "İyi günler, sizin için bir paketim var."
        rule.onAllNodesWithText(de).assertCountEquals(0); rule.onNodeWithText(tr).assertExists()
        tap("Türkçesi"); rule.onAllNodesWithText(de).assertCountEquals(0); rule.onNodeWithText(tr).assertExists()
        tap("Sahne"); rule.onAllNodesWithText(tr).assertCountEquals(0); wait("Kapıyı açan kişiyi selamla")
        tap("Metin"); rule.onNodeWithText(de).assertExists(); rule.onNodeWithText(tr).assertExists()
    }
    @Test fun `serbest anlatimda almanca gizli`() {
        start { it.copy(studioLesson = "a2-paket") }; tab("Stüdyo"); tap("Serbest anlatım"); wait("Takıldım")
        rule.onAllNodesWithText("Guten Tag, ich habe ein Paket für Sie.").assertCountEquals(0); rule.onAllNodesWithText("Dinle 1×").assertCountEquals(0)
    }
    @Test fun `studyodaki butun calismalar acilir`() {
        start { it.copy(studioLesson = "al-baecker") }; tab("Stüdyo")
        for (p in listOf("Dinle ve tekrar et", "Shadowing", "Parçalı ezber", "Geriye doğru ezber", "Kademeli kelime gizleme", "Türkçeden Almancaya", "Cümle dönüştürme", "Serbest konuşma", "Rol yapma", "Rol değiştirme", "Dallanan diyalog", "Beklenmedik sorular")) {
            tap(p); runCatching { wait("Konuşmaya başla") }.onFailure { rule.onRoot().printToLog("X"); throw AssertionError(p, it) }; icon("Çalışmadan çık"); wait("Konuşma stüdyosu")
        }
        tap("Kayıtlarımı karşılaştır"); wait("saklanmış kayıt yok"); icon("Geri"); tap("Dinlediğini anlama"); wait("Ne dendi?")
    }
    @Test fun `dinledigini anlama ayri olculur`() {
        start { it.copy(studioLesson = "al-baecker") }; tab("Stüdyo"); tap("Dinlediğini anlama"); wait("Ne dendi?")
        val l = runBlocking { g.lessons.get("al-baecker") }!!; val q = Listening.questions(l, seed = g.day.toInt())
        rule.onAllNodesWithText(q[0].de).assertCountEquals(0); tap(q[0].options[q[0].right]); wait("Doğru anlam"); wait(q[0].de)
        val a = runBlocking { g.dao.attemptsSince(0).first() }.single(); Assert.assertEquals("LISTEN", a.mode); Assert.assertTrue(a.good)
        tap("Sonraki söz"); tap(q[1].options[(q[1].right + 1) % 3]); wait("Senin seçtiğin")
    }
    @Test fun `kalip kutuphanesinde cumle kurulur ve tekrara eklenir`() {
        start(); tab("Stüdyo"); tap("Kalıp kütüphanesi"); wait("250 kalıp"); find("Ich hätte gern"); tap("Ich hätte gern …"); wait("10 örnek"); tap("Tekrara ekle"); wait("Yarından itibaren")
        Assert.assertTrue(runBlocking { g.dao.reviews().first() }.single().de.startsWith("Ich hätte gern")); tap("Bu cümleyi söyle"); wait("Konuşmaya başla")
    }
    @Test fun `program kurulur, filtre ve meslek paketi calisir`() {
        start(); tap("Programımı kur"); tap("B1"); tap("Sağlık ve bakım"); tap("Programımı hazırla"); wait("Günün programı"); rule.onAllNodesWithText("Programımı kur").assertCountEquals(0)
        Assert.assertEquals(Pack.PFLEGE, g.settings.value.pack); tab("Sahneler"); icon("Seviye ve meslek filtresi"); tap("A1"); wait("sahne · A1"); rule.onAllNodesWithText("Notruf 112").assertCountEquals(0)
    }
    @Test fun `butun sayfalar acilir`() {
        start(); icon("Ayarlar"); wait("Ücretli istek sınırı"); icon("Geri"); tab("Tekrar"); for (p in listOf("Hata defterim", "Bütün tekrar kartları")) { tap(p); icon("Geri"); wait("Akıllı tekrar") }
        tab("Gelişim"); tap("Ses kayıtlarım"); wait("Saklanan kayıt yok")
    }
    @Test fun `koyu temada renksiz yazi okunur kalir`() {
        var dark = androidx.compose.ui.graphics.Color.Unspecified; var light = dark
        rule.setContent { NotebookTheme(true) { dark = LocalContentColor.current }; NotebookTheme(false) { light = LocalContentColor.current } }
        rule.waitForIdle(); Assert.assertTrue("$dark", dark.luminance() > .6f); Assert.assertTrue("$light", light.luminance() < .1f)
    }
}
