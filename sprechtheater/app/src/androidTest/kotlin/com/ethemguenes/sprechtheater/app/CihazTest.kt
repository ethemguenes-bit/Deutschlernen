package com.ethemguenes.sprechtheater.app

import android.Manifest
import android.content.Intent
import android.os.Build
import android.util.Log
import androidx.test.ext.junit.runners.AndroidJUnit4
import androidx.test.platform.app.InstrumentationRegistry
import androidx.test.uiautomator.By
import androidx.test.uiautomator.UiDevice
import androidx.test.uiautomator.Until
import com.ethemguenes.sprechtheater.Graph
import com.ethemguenes.sprechtheater.SprechTheaterActivity
import com.ethemguenes.sprechtheater.audio.DeviceTranscription
import com.ethemguenes.sprechtheater.audio.MicRecorder
import com.ethemguenes.sprechtheater.core.*
import com.ethemguenes.sprechtheater.data.KeystoreSecrets
import com.ethemguenes.sprechtheater.data.SecretName
import kotlinx.coroutines.runBlocking
import org.junit.Assert.*
import org.junit.After
import org.junit.Before
import org.junit.Test
import org.junit.runner.RunWith
import java.io.File

/** Sahte parça yok: gerçek Android, gerçek AudioRecord, gerçek Vosk, gerçek Keystore ve Room. */
@RunWith(AndroidJUnit4::class)
class CihazTest {
    private val ins = InstrumentationRegistry.getInstrumentation()
    private val app = ins.targetContext
    private val target = Sentence("Ich habe ein Paket für Sie.")

    @Before fun izin() { ins.uiAutomation.grantRuntimePermission(app.packageName, Manifest.permission.RECORD_AUDIO); Log.i("CihazTest", "SDK ${Build.VERSION.SDK_INT}") }

    private fun pcm(name: String) = ins.context.assets.open("$name.wav").use { it.readBytes() }.let { b -> b.copyOfRange(String(b, 0, 200, Charsets.ISO_8859_1).indexOf("data") + 8, b.size) }
    private fun wav(vararg parts: ByteArray) = File(app.cacheDir, "test.wav").apply { writeBytes(Wav.header(0) + parts.fold(ByteArray(0)) { a, b -> a + b }); Wav.finish(this) }

    @Test fun cihazda_otuz_saniye_duraksamali_cumle_eksiksiz_yazilir() = runBlocking {
        val t0 = System.currentTimeMillis()
        val heard = DeviceTranscription(app).transcribe(wav(pcm("a"), ByteArray(30 * 32_000), pcm("b")))
        Log.i("CihazTest", "duyulan: ${heard.joinToString(" ") { it.text }} (${System.currentTimeMillis() - t0} ms)")
        assertEquals(heard.toString(), Verdict.CORRECT, AnswerChecker.check(target, heard).verdict)
    }

    @Test fun mikrofon_sessizlikte_durmaz_ve_duraklatinca_ayni_dosyaya_ekler() {
        val f = File(app.cacheDir, "mic.wav").apply { delete() }
        val rec = MicRecorder(); var silent = 0L; var failed: String? = null
        assertTrue(rec.open(f, { silent = it }, { failed = it }))
        Thread.sleep(20_000); ins.waitForIdleSync()
        rec.close(); val first = Wav.millis(f)
        Log.i("CihazTest", "ilk bölüm $first ms, ölçülen sessizlik $silent ms")
        assertNull(failed); assertTrue("kayıt erken bitti: $first", first > 10_000)
        assertTrue(rec.open(f, {}, { failed = it })); Thread.sleep(5_000); rec.close()
        assertTrue(Wav.millis(f) > first + 1_000)
    }

    @Test fun anahtar_sifreli_saklanir() {
        val s = KeystoreSecrets(app); s.set(SecretName.CHAT, "sk-gizli-deneme")
        assertEquals("sk-gizli-deneme", KeystoreSecrets(app).get(SecretName.CHAT))
        assertFalse(File(app.applicationInfo.dataDir, "shared_prefs/sprechtheater_keys.xml").let { it.exists() && "gizli" in it.readText() })
        s.set(SecretName.CHAT, ""); assertFalse(s.has(SecretName.CHAT))
    }
}

/** Telefonu tutan kullanıcı gibi: gerçek uygulama, gerçek mikrofon, gerçek saat, Android'in TTS yolu ([TestTts] motoruyla). */
@RunWith(AndroidJUnit4::class)
class SessizlikEkranTest {
    private val ins = InstrumentationRegistry.getInstrumentation()
    private val app = ins.targetContext
    private val d = UiDevice.getInstance(ins)
    private val de = "Guten Tag, ich habe ein Paket für Sie."

    @Before fun hazirla() {
        ins.uiAutomation.grantRuntimePermission(app.packageName, Manifest.permission.RECORD_AUDIO)
        d.executeShellCommand("settings put secure tts_default_synth com.ethemguenes.sprechtheater.test"); d.executeShellCommand("logcat -c")
        Graph.get(app).settings.update { it.copy(activeLesson = "a2-paket") }
        app.startActivity(SprechTheaterActivity.intent(app).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_CLEAR_TASK))
    }
    @After fun topla() { d.executeShellCommand("settings delete secure tts_default_synth") }

    private fun spoken() = d.executeShellCommand("logcat -d -v raw -s TestTts").lines().map { it.trim() }.filter { it.startsWith("hız=") }
    private fun find(t: String, ms: Long = 60_000) = d.wait(Until.findObject(By.textContains(t)), ms) ?: throw AssertionError("ekranda yok: $t")
    private fun tap(t: String) {
        repeat(8) { n -> d.wait(Until.findObject(By.textContains(t)), if (n == 0) 20_000 else 2_000)?.let { it.click(); Thread.sleep(1_500); return }; d.swipe(360, 1100, 360, 500, 30) }
        throw AssertionError("ekranda yok: $t")
    }
    private fun studyo(mod: String) { find("Stüdyo"); d.findObject(By.text("Stüdyo")).click(); Thread.sleep(2_000); tap(mod) }
    /** Kayıt sürerken: ekran değişmedi, sıradaki cümle teklif edilmedi, motordan tek kelime istenmedi. */
    private fun staysQuiet(ms: Long, before: Int) {
        val end = System.currentTimeMillis() + ms; var looks = 0
        while (System.currentTimeMillis() < end) {
            assertTrue(d.hasObject(By.text("Bitirdim, kontrol et"))); assertTrue(d.hasObject(By.text("1 / 5"))); assertFalse(d.hasObject(By.text("Sonraki")))
            looks++; Thread.sleep(1_000)
        }
        Log.i("CihazTest", "$ms ms sessizlikte $looks kez bakıldı"); assertTrue(looks > 1); assertEquals(before, spoken().size)
    }

    @Test fun uc_hizda_seslendirir_ve_kayitta_susar() {
        studyo("Dinle ve tekrar et")
        for ((i, b) in listOf("Dinle 1×", "0,75×", "0,5×").withIndex()) {
            tap(b); val end = System.currentTimeMillis() + 30_000
            while (spoken().size <= i && System.currentTimeMillis() < end) Thread.sleep(500)
            find(b) // ses bitince düğmeler geri gelir
        }
        assertEquals(listOf("hız=100 metin=$de", "hız=75 metin=$de", "hız=50 metin=$de"), spoken())
        tap("Konuşmaya başla"); find("Kayıt "); staysQuiet(40_000, 3); find("Acele yok, düşün")
    }

    @Test fun sessiz_kayit_bitirilince_hata_yazilmaz_ve_ilerlenmez() {
        studyo("Sesli ezber"); tap("Konuşmaya başla"); find("Kayıt "); staysQuiet(15_000, 0)
        tap("Bitirdim, kontrol et"); find("Ses algılanamadı", 900_000) // hızlandırmasız emülatörde Vosk çok yavaş
        assertTrue(d.hasObject(By.text("1 / 5"))); assertEquals(0, spoken().size)
    }
}
