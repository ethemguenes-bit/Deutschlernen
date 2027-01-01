package com.ethemguenes.sprechtheater.core

import org.junit.Assert.*
import org.junit.Test

class AnswerCheckerTest {
    private val paket = Sentence("Guten Tag, ich habe ein Paket für Sie.", alternatives = listOf("Guten Tag, hier ist ein Paket für Sie."))
    private fun say(text: String, s: Sentence = paket, conf: Float = 1f) =
        AnswerChecker.check(s, text.split(" ").filter { it.isNotEmpty() }.map { HeardWord(it, conf) })
    private fun kinds(e: Evaluation) = e.issues.map { it.kind }

    @Test fun tamDogru() = assertEquals(Verdict.CORRECT, say("guten tag ich habe ein paket für sie").verdict)
    @Test fun alternatifDogru() = assertEquals(Verdict.CORRECT_OTHER_WORDS, say("guten tag hier ist ein paket für sie").verdict)
    @Test fun esDegerSelam() = assertEquals(Verdict.CORRECT_OTHER_WORDS, say("hallo ich habe ein paket für sie").verdict)

    @Test fun `kelime ararken soylenenler hata degil`() {
        for (t in listOf(
            "guten tag äh ich ähm habe ein paket für sie",
            "guten tag ich ich habe ein ein paket für sie",
            "guten tag ich habe guten tag ich habe ein paket für sie",
            "guten tag ich habe eine ein paket für sie",
            "guten tag ich habe einen brief guten tag ich habe ein paket für sie",
        )) assertEquals(t, Verdict.CORRECT, say(t).verdict)
    }

    @Test fun `art arda tekrar tek deneme sayilir`() {
        val s = "guten tag ich habe ein paket für sie"
        assertEquals(Verdict.CORRECT, say("$s $s $s $s").verdict)
        assertEquals(Verdict.CORRECT, say("guten tag ich habe paket für sie $s").verdict)
    }

    @Test fun `yarim kalan cumle`() {
        val e = say("guten tag ich habe ein")
        assertEquals(Verdict.NEEDS_WORK, e.verdict)
        assertEquals(listOf(IssueKind.UNFINISHED), kinds(e))
        assertTrue(e.issues[0].explanationTr, "Paket für Sie" in e.issues[0].explanationTr)
    }

    @Test fun artikelHatasi() {
        val e = say("guten tag ich habe eine paket für sie")
        assertEquals(Verdict.NEEDS_WORK, e.verdict); assertEquals(listOf(IssueKind.ARTICLE), kinds(e))
        assertEquals("„ein“ olmalı, „eine“ değil: „ein Paket“.", e.issues[0].explanationTr)
        assertEquals(listOf("eine"), e.heardMarked.filter { it.wrong }.map { it.text })
    }

    @Test fun fiilCekimi() = assertEquals(listOf(IssueKind.VERB_FORM), kinds(say("guten tag ich hat ein paket für sie")))
    @Test fun eksikKelime() = assertEquals("„ein“ kelimesi eksik.", say("guten tag ich habe paket für sie").issues.single().explanationTr)
    @Test fun yanlisKelime() = assertEquals(listOf(IssueKind.WRONG_WORD), kinds(say("guten tag ich habe ein auto für sie")))

    @Test fun sozDizimi() {
        val s = Sentence("Könnten Sie mir ausrichten, dass ich angerufen habe?")
        val e = say("könnten sie mir ausrichten dass ich habe angerufen", s)
        assertEquals(listOf(IssueKind.WORD_ORDER), kinds(e))
    }

    @Test fun `en fazla iki hata aciklanir`() {
        val e = say("guten tag ich hat eine auto sie")
        assertEquals(2, e.issues.size); assertTrue(e.moreIssues >= 1)
    }

    @Test fun `bambaska cumleye yanlis denmez`() {
        val e = say("schauen sie mal das wurde gerade abgegeben")
        assertEquals(Verdict.UNSURE, e.verdict); assertTrue(e.issues.isEmpty())
    }

    @Test fun `tanima emin degilse hata kesin sayilmaz`() =
        assertEquals(Verdict.UNSURE, AnswerChecker.check(Sentence("Ich brauche noch Ihre Unterschrift."),
            listOf(HeardWord("ich"), HeardWord("brauche"), HeardWord("noch"), HeardWord("ihrer", 0.6f), HeardWord("unterschrift"))).verdict)

    @Test fun sessizKayit() { assertEquals(Verdict.NOTHING_HEARD, say("").verdict); assertEquals(Verdict.NOTHING_HEARD, say("äh ähm").verdict) }

    @Test fun `kisiye ozel bolum serbest`() {
        val s = Sentence("Hallo, ich heiße Elif Demir.", slots = listOf("Elif Demir"))
        for (t in listOf("hallo ich heiße ethem", "hallo ich heiße mehmet ali yılmaz", "hallo ich heiße elif demir"))
            assertEquals(t, Verdict.CORRECT, say(t, s).verdict)
        assertEquals(Verdict.NEEDS_WORK, say("hallo ich heißt mehmet", s).verdict)
    }

    @Test fun `bolunmus bilesik kelime ve sayilar`() {
        assertEquals(Verdict.CORRECT, say("ich bin ab 16 uhr zu hause", Sentence("Ich bin ab sechzehn Uhr zu Hause.")).verdict)
        assertEquals(Verdict.CORRECT, say("ich habe starke rücken schmerzen", Sentence("Ich habe starke Rückenschmerzen.")).verdict)
        assertEquals("zweihundertfünfundvierzig", GermanText.number(245)); assertEquals("zweitausendeins", GermanText.number(2001))
    }

    @Test fun olumsuzlukFarkiYakalanir() =
        assertEquals(Verdict.NEEDS_WORK, say("ich brauche eine tüte danke", Sentence("Ich brauche keine Tüte, danke.")).verdict)
}
