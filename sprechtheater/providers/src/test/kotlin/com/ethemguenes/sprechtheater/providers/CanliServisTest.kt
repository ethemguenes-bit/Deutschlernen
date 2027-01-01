package com.ethemguenes.sprechtheater.providers

import com.ethemguenes.sprechtheater.core.*
import kotlinx.coroutines.runBlocking
import org.junit.Assert.*
import org.junit.Assume.assumeTrue
import org.junit.Before
import org.junit.Test
import java.io.File

/**
 * Gerçek OpenAI servisine istek atar, ücretlidir; yalnız SPRECHTHEATER_CANLI=1 iken çalışır.
 * Anahtar OPENAI_API_KEY ortam değişkeninden okunur.
 */
class CanliServisTest {
    private val root = System.getProperty("sprechtheater.root")
    private val key = System.getenv("OPENAI_API_KEY") ?: "ortam-vekili"
    private val coach = Coach(ProviderFactory.chat(ChatKind.OPENAI_COMPATIBLE, key, "", ""))
    private val lesson = LessonJson.decode(File(root, "feature/src/main/assets/dersler/a2-paket.json").readText())
    @Before fun only() = assumeTrue(System.getenv("SPRECHTHEATER_CANLI") == "1")

    @Test fun rolOyunu() = runBlocking {
        val e = coach.roleplay(lesson, emptyList(), "Ja bitte, wer sind Sie?", "guten tag ich habe eine paket für sie")
        println("CANLI rol: $e")
        assertEquals(1, OneQuestion.count(e.replyDe)); assertTrue(e.issues.size in 1..2); assertTrue(e.replyTr.isNotBlank())
    }
    @Test fun anlamKontrolu() = runBlocking {
        val ok = coach.judge("schauen sie mal das wurde für sie abgegeben", "Sizin için bir paketim var.", "Ich habe ein Paket für Sie.")
        val bad = coach.judge("ich haben paket für du", "Sizin için bir paketim var.", "Ich habe ein Paket für Sie.")
        println("CANLI anlam: $ok\n$bad"); assertEquals(Verdict.NEEDS_WORK, bad.verdict); assertTrue(bad.issues.isNotEmpty())
    }
    @Test fun metinAnalizi() = runBlocking {
        val l = OwnText.lessons("x", "Test", listOf("Ich muss morgen früh aufstehen.", "Könnten Sie mich bitte zurückrufen?"), emptyList(), Level.A2).single()
        val r = coach.analyse(l); println("CANLI analiz: $r")
        assertTrue(r.sentences.all { it.tr.isNotBlank() && it.situation.isNotBlank() && it.transforms.isNotEmpty() })
    }
    @Test fun transkripsiyon() = runBlocking {
        val h = ProviderFactory.transcription(key, "", "").transcribe(File(root, "core/src/test/resources/ses/d.wav"))
        println("CANLI ses: ${h.joinToString(" ") { it.text }}")
        assertEquals(listOf(IssueKind.ARTICLE), AnswerChecker.check(Sentence("Ich habe ein Paket für Sie."), h).issues.map { it.kind })
    }
}
