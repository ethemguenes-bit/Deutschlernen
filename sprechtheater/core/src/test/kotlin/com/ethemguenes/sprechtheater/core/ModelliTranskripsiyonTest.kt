package com.ethemguenes.sprechtheater.core

import org.junit.Assert.*
import org.junit.Assume.assumeTrue
import org.junit.BeforeClass
import org.junit.Test
import org.vosk.Model
import org.vosk.Recognizer
import java.io.ByteArrayOutputStream
import java.io.File

/**
 * Uygulamaya konan Almanca modelin kendisiyle, gerçek (sentetik sesli) kayıtlar üzerinde uçtan uca:
 * kayıt → transkripsiyon → karşılaştırma. Model indirilmemişse atlanır (araclar/model-indir.sh).
 */
class ModelliTranskripsiyonTest {
    companion object {
        private var model: Model? = null
        @JvmStatic @BeforeClass fun load() {
            val dir = File(System.getProperty("sprechtheater.root"), "feature/src/main/assets/vosk-de")
            assumeTrue("Model yok: $dir", File(dir, "am/final.mdl").exists())
            model = Model(dir.path)
        }
    }

    private fun pcm(name: String): ByteArray {
        val b = javaClass.getResourceAsStream("/ses/$name.wav")!!.readBytes()
        val at = String(b, 0, 200, Charsets.ISO_8859_1).indexOf("data") + 8
        return b.copyOfRange(at, b.size)
    }
    /** Gerçek odadaki gibi hafif gürültülü sessizlik. */
    private fun silence(seconds: Int, noise: Int = 12) = ByteArray(seconds * 32_000).also { b ->
        val r = java.util.Random(1); for (i in b.indices step 2) { val v = (r.nextGaussian() * noise).toInt(); b[i] = v.toByte(); b[i + 1] = (v shr 8).toByte() }
    }
    private fun transcribe(vararg parts: ByteArray): List<HeardWord> {
        val audio = ByteArrayOutputStream().also { o -> parts.forEach(o::write) }.toByteArray()
        return Recognizer(model, 16_000f).use { rec ->
            rec.setWords(true)
            val out = ArrayList<HeardWord>()
            val file = File.createTempFile("ses", ".wav").apply { writeBytes(Wav.header(audio.size) + audio) }
            Wav.readSpeech(file) { b, n -> if (rec.acceptWaveForm(b, n)) out += VoskResult.words(rec.result) }
            file.delete()
            out + VoskResult.words(rec.finalResult)
        }
    }
    private val target = Sentence("Ich habe ein Paket für Sie.")

    @Test fun duzCumle() = assertEquals(Verdict.CORRECT, AnswerChecker.check(target, transcribe(pcm("c"))).verdict)

    @Test fun `cumle ortasinda 30 saniye duraksama`() {
        val h = transcribe(silence(5), pcm("a"), silence(30), pcm("b"), silence(10))
        assertEquals(h.toString(), Verdict.CORRECT, AnswerChecker.check(target, h).verdict)
    }
    @Test fun `gurultulu odada uzun duraksama`() {
        val h = transcribe(silence(5, 200), pcm("a"), silence(30, 200), pcm("b"), silence(10, 200))
        assertEquals(h.toString(), Verdict.CORRECT, AnswerChecker.check(target, h).verdict)
    }
    @Test fun `uzun sessizlikten sonra kisik sesle devam`() {
        val quiet = pcm("b").also { b -> for (i in b.indices step 2) { val v = (((b[i + 1].toInt() shl 8) or (b[i].toInt() and 0xff)) * 0.25).toInt(); b[i] = v.toByte(); b[i + 1] = (v shr 8).toByte() } }
        val h = transcribe(pcm("a"), silence(60), quiet, silence(60))
        assertEquals(h.toString(), Verdict.CORRECT, AnswerChecker.check(target, h).verdict)
    }
    @Test fun `kelime arama ve tekrar`() {
        val h = transcribe(pcm("a"), silence(4), pcm("e"))
        val e = AnswerChecker.check(target, h)
        assertTrue("$h → $e", e.verdict == Verdict.CORRECT || e.issues.size <= 2)
    }
    @Test fun `art arda uc tekrar`() =
        assertEquals(Verdict.CORRECT, AnswerChecker.check(target, transcribe(pcm("c"), silence(3), pcm("c"), silence(3), pcm("c"))).verdict)
    @Test fun `yarim birakilan cumle`() {
        val e = AnswerChecker.check(Sentence("Ich brauche noch Ihre Unterschrift, bevor ich gehen kann."), transcribe(pcm("f"), silence(8)))
        assertTrue(e.toString(), e.issues.any { it.kind == IssueKind.UNFINISHED })
    }
    @Test fun `yanlis artikel yakalanir`() {
        val e = AnswerChecker.check(target, transcribe(pcm("d")))
        assertEquals(e.toString(), listOf(IssueKind.ARTICLE), e.issues.map { it.kind })
    }
    @Test fun `yalniz sessizlik`() = assertEquals(Verdict.NOTHING_HEARD, AnswerChecker.check(target, transcribe(silence(20))).verdict)
}
