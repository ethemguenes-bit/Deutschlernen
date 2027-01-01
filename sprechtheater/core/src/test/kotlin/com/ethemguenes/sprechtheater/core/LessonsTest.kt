package com.ethemguenes.sprechtheater.core

import org.junit.Assert.*
import org.junit.Test
import java.io.File

/** Uygulamaya giren JSON dosyalarının kendisini denetler. */
class LessonsTest {
    private val dir = File(System.getProperty("sprechtheater.root"), "feature/src/main/assets/dersler")
    private val ids = LessonJson.json.decodeFromString<List<String>>(File(dir, "index.json").readText())
    private val lessons = ids.map { LessonJson.decode(File(dir, "$it.json").readText()) }
    private fun heard(t: String) = GermanText.words(t).map { HeardWord(it) }
    private val good = setOf(Verdict.CORRECT, Verdict.CORRECT_OTHER_WORDS)

    @Test fun `on bes konu ve bes seviye var`() {
        val topics = setOf("Kendini tanıtma", "Market alışverişi", "Doktor randevusu", "Telefon görüşmesi", "İş arkadaşlarıyla konuşma",
            "İş yerinde sorun bildirme", "Paket teslimatı", "Komşuya paket bırakma", "Müşteriden imza isteme", "Adres sorma",
            "Ev sahibiyle görüşme", "Jobcenter görüşmesi", "Resmî kurumlarda işlem yapma", "Araç arızasını anlatma", "Günlük sohbet")
        assertEquals(topics, lessons.map { it.topic }.toSet())
        assertEquals(Level.entries.toSet(), lessons.map { it.level }.toSet())
        assertEquals(ids, lessons.map { it.id }); assertEquals(ids.size, ids.toSet().size)
    }

    @Test fun `her hafta bes sekiz cumle ve alanlar dolu`() = lessons.forEach { l ->
        assertTrue(l.id, l.sentences.size in 5..8); assertTrue(l.id, l.freeTasks.isNotEmpty() && l.scenarioTr.isNotBlank())
        l.sentences.forEach { s ->
            val at = "${l.id}: ${s.de}"
            assertTrue(at, s.tr.isNotBlank() && s.situation.isNotBlank() && s.words.isNotEmpty() && s.pattern != null)
            assertTrue(at, s.alternatives.isNotEmpty() && s.transforms.isNotEmpty() && s.stress.isNotEmpty())
            s.stress.forEach { b -> assertTrue("$at vurgu: $b", s.de.contains(b, ignoreCase = true)) }
        }
    }

    @Test fun `metin alternatifler ve donusumler dogru kabul edilir`() = lessons.forEach { l ->
        l.sentences.forEach { s ->
            assertEquals(s.de, Verdict.CORRECT, AnswerChecker.check(s, heard(s.de)).verdict)
            s.alternatives.forEach { assertTrue(it, AnswerChecker.check(s, heard(it)).verdict in good) }
            s.transforms.forEach { t -> (listOf(t.de) + t.accept).forEach { assertTrue(it, AnswerChecker.check(listOf(t.de) + t.accept, heard(it)).verdict in good) } }
        }
    }

    /** Dönüştürme gerçekten bir şey değiştirmeli: eski cümle yeni görevde doğru sayılmamalı. */
    @Test fun `eski cumle donusturme gorevinde gecmez`() = lessons.forEach { l ->
        l.sentences.forEach { s -> s.transforms.forEach { t ->
            assertFalse("${s.de} → ${t.askTr}", AnswerChecker.check(listOf(t.de) + t.accept, heard(s.de)).verdict in good)
        } }
    }

    @Test fun `partner her seferinde tek soru sorar`() = lessons.forEach { l ->
        assertTrue(l.id, l.rolePlay.turns.count { !it.surprise } >= 4 && l.rolePlay.turns.any { it.surprise })
        l.rolePlay.turns.forEach { assertEquals(it.de, 1, OneQuestion.count(it.de)) }
    }
}
