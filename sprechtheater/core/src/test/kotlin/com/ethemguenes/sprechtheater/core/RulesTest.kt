package com.ethemguenes.sprechtheater.core

import org.junit.Assert.*
import org.junit.Test
import java.io.File

class RulesTest {
    @Test fun `tekrar araliklari 1 3 7 14 30`() {
        var c = Spacing.newMistake(100); val due = ArrayList<Long>()
        var today = 100L
        repeat(5) { due += c.dueDay - today; today = c.dueDay; c = Spacing.review(c, Recall.GOOD, today) }
        assertEquals(listOf(1L, 3L, 7L, 14L, 30L), due); assertTrue(c.learned)
    }
    @Test fun `hata basa dondurur, zor ayni araligi korur, erken tekrar ileri atmaz`() {
        val c = Card(stage = 3, dueDay = 50, errors = 1)
        assertEquals(Card(0, 51, 2), Spacing.review(c, Recall.WRONG, 50))
        assertEquals(64, Spacing.review(c, Recall.HARD, 50).dueDay)
        assertEquals(c, Spacing.review(c, Recall.GOOD, 40))
        assertEquals(Card(2, 57, 1), Spacing.reschedule(c, 7, 50))
    }
    @Test fun `cumlelere ayirma`() {
        assertEquals(
            listOf("Guten Tag, Dr. Müller ist z.B. am 3. Mai da.", "Das kostet 2.500 Euro!", "Wirklich?", "Ja, ca. 20 Min. später."),
            SentenceSplitter.split("Guten Tag, Dr. Müller ist z.B. am 3. Mai da. Das kostet 2.500 Euro! Wirklich?\nJa, ca. 20 Min. später."),
        )
        assertEquals(listOf("„Kommst du?“", "Er nickte."), SentenceSplitter.split("„Kommst du?“ Er nickte."))
        assertTrue(SentenceSplitter.split("  \n 123 \n").isEmpty())
    }
    @Test fun `uzun metin haftalara bolunur`() {
        assertEquals(listOf(5, 4), SentenceSplitter.weeks(List(9) { "S$it." }).map { it.size })
        for (n in 1..60) { val w = SentenceSplitter.weeks(List(n) { "$it" }); assertEquals(n, w.sumOf { it.size }); assertTrue(w.all { it.size <= 8 }) }
    }
    @Test fun `maskeleme her zaman bir sey gizler ve bir sey birakir`() {
        for (r in 0..30) { val m = Masker.mask("Könnten Sie bitte hier unterschreiben?", r); assertTrue(m.any { it.hidden } && m.any { !it.hidden }) }
        assertTrue((0..9).map { Masker.mask("Ich brauche noch Ihre Unterschrift.", it) }.toSet().size > 1)
    }
    @Test fun `seviye tahmini hazir metinlerde en fazla bir basamak sapar`() {
        val dir = File(System.getProperty("sprechtheater.root"), "feature/src/main/assets/dersler")
        val off = dir.listFiles()!!.filter { it.name != "index.json" && it.extension == "json" }.map { LessonJson.decode(it.readText()) }.map { l ->
            val e = LevelEstimator.estimate(l.sentences.joinToString(" ") { it.de }); Triple(l.id, l.level, e)
        }.filter { kotlin.math.abs(it.second.ordinal - it.third.ordinal) > 1 }
        assertTrue(off.toString(), off.isEmpty())
    }
    @Test fun `kalip bulma`() {
        assertEquals("Könnten Sie (bitte) …?", PatternFinder.find("Könnten Sie bitte kommen?")!!.de)
        assertNull(PatternFinder.find("Rot."))
    }
    @Test fun `tek soru`() {
        assertEquals("Gut. Wo wohnen Sie?", OneQuestion.enforce("Gut. Wo wohnen Sie? Und was machen Sie?"))
        assertEquals("Danke.", OneQuestion.enforce(" Danke. "))
    }
    @Test fun `sonraki gun`() { assertEquals(Day.MEMORIZE, Day.next(setOf(1, 2, 4))); assertNull(Day.next((1..7).toSet())) }
    @Test fun `yalniz uzun sessizligin ortasi atlanir`() {
        fun tone(sec: Int, amp: Int) = ByteArray(sec * 32_000).also { b -> for (i in b.indices step 2) { val v = if (i / 2 % 40 < 20) amp else -amp; b[i] = v.toByte(); b[i + 1] = (v shr 8).toByte() } }
        fun seconds(vararg p: ByteArray): Double { val a = p.reduce(ByteArray::plus); val f = java.io.File.createTempFile("ses", ".wav").apply { writeBytes(Wav.header(a.size) + a) }
            return (Wav.speechParts(f).sumOf { it.last - it.first + 1 } / 32_000.0).also { f.delete() } }
        assertEquals(4.0, seconds(tone(1, 3000), tone(2, 0), tone(1, 3000)), 0.0)            // kısa duraksama aynen kalır
        assertEquals(4.0, seconds(tone(1, 3000), tone(120, 0), tone(1, 3000)), 0.0)          // iki dakika → iki saniye
        assertEquals(122.0, seconds(tone(1, 3000), tone(120, 300), tone(1, 3000)), 0.0)      // kısık ses sessizlik değildir
        assertEquals(2.0, seconds(tone(60, 0)), 0.0)
        assertEquals(0.0, seconds(ByteArray(0)), 0.0)
    }
    @Test fun `uzun kayit parcalara bolunur, ses kaybolmaz`() {
        val f = File.createTempFile("ses", ".wav"); f.writeBytes(Wav.header(0) + ByteArray(100_001 * 2) { (it % 7).toByte() }); Wav.finish(f)
        val parts = Wav.chunks(f, 64_000)
        assertEquals(200_002, parts.sumOf { it.size - Wav.HEADER }); assertEquals(6250, Wav.millis(f)); f.delete()
    }
}
