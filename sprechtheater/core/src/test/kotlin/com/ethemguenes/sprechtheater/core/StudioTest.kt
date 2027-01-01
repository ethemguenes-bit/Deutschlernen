package com.ethemguenes.sprechtheater.core

import org.junit.Assert.*
import org.junit.Test

class StudioTest {
    private fun line(who: String, de: String, s: Int? = null) = Line(who, de, "tr $de", sentence = s)
    private val lesson = Lesson("x", "t", Level.A2, "T", "T", "yer", listOf(Sentence("Ja, gern.", "Evet")), RolePlay("P", "S", "", emptyList()), schema = 2,
        dialogue = listOf(line("P", "Kaffee?"), line("S", "Ja, gern.", 0).copy(choiceTr = "Kabul et"), line("P", "Mit Milch?"), line("S", "Ohne Milch."), line("P", "Hier, bitte.")),
        branches = listOf(Branch(1, "Reddet", "Nein, danke.", "Hayır", lines = listOf(line("P", "Vielleicht ein Tee?"), line("S", "Ja, Tee.")), back = 4), Branch(1, "Git", "Ich muss los.", "Gitmeliyim")))

    @Test fun `cumle obeklere ayrilir ve hicbir kelime kaybolmaz`() {
        val s = "Ich rufe an, weil ich morgen einen Termin bei Doktor Lang habe."
        assertEquals(listOf("Ich rufe an,", "weil ich morgen einen", "Termin bei Doktor Lang habe.").joinToString(" "), Chunks.split(s).joinToString(" "))
        assertTrue(Chunks.split(s).all { it.split(" ").size >= 2 })
        assertEquals(s, Chunks.forward(s).last()); assertEquals(s, Chunks.backward(s).last())
        assertTrue(s.endsWith(Chunks.backward(s).first())); assertTrue(s.startsWith(Chunks.forward(s).first()))
        assertEquals(listOf("Ja."), Chunks.split("Ja."))
    }

    @Test fun `kademeli gizleme sonunda butun kelimeler gizli`() {
        val s = "Könnten Sie mir bitte kurz helfen?"
        val hidden = Fading.shares.map { Masker.mask(s, 0, it).count { w -> w.hidden } }
        assertEquals(hidden.sorted(), hidden); assertEquals(6, hidden.last()); assertTrue(hidden.first() in 1..3)
    }

    @Test fun `ana yol ve dallar`() {
        val main = DialogueFlow.beats(lesson, branching = true)
        assertEquals(listOf("Ja, gern.", "Ohne Milch."), main.map { it.line.de }); assertEquals(listOf("Kabul et", "Reddet", "Git"), main[0].choices.map { it.titleTr }); assertEquals("Hier, bitte.", main.last().closing)
        val no = DialogueFlow.beats(lesson, mapOf(1 to 1), branching = true)
        assertEquals(listOf("Nein, danke.", "Ja, Tee."), no.map { it.line.de }); assertEquals("Vielleicht ein Tee?", no[1].given); assertEquals("Hier, bitte.", no.last().closing)
        assertEquals(listOf("Ich muss los."), DialogueFlow.beats(lesson, mapOf(1 to 2)).map { it.line.de })
        assertTrue(DialogueFlow.beats(lesson).all { it.choices.isEmpty() })
    }

    @Test fun `rol degistirme partnerin sozlerini verir`() {
        val b = DialogueFlow.beats(lesson, swap = true)
        assertEquals(listOf("Kaffee?", "Mit Milch?", "Hier, bitte."), b.map { it.line.de }); assertEquals(listOf("", "Ja, gern.", "Ohne Milch."), b.map { it.given })
    }

    @Test fun `soylenen sozden dal taninir, ilgisiz soz taninmaz`() {
        val o = DialogueFlow.beats(lesson, branching = true)[0].choices.map { it.targets }
        fun h(t: String) = GermanText.words(t).map { HeardWord(it) }
        assertEquals(0, AnswerChecker.closest(o, h("ja gern"))); assertEquals(1, AnswerChecker.closest(o, h("nein danke"))); assertNull(AnswerChecker.closest(o, h("wie spät ist es eigentlich")))
    }

    @Test fun `dinleme sorusunda tek dogru vardir`() {
        val q = Listening.questions(lesson)
        assertEquals(5, q.size); q.forEach { assertEquals(3, it.options.toSet().size); assertEquals("tr ${it.de}", it.options[it.right]) }
        assertEquals(5, q.map { it.key }.toSet().size)
        assertTrue(Listening.questions(lesson.copy(dialogue = emptyList())).isEmpty())
    }

    @Test fun `hatalar turune ayrilir ve tekrarlanandan ders cikar`() {
        fun kind(want: String, got: String) = AnswerChecker.check(Sentence(want), GermanText.words(got).map { HeardWord(it) }).issues.mapNotNull { MistakeKind.of(it.kind) }
        assertEquals(listOf(MistakeKind.ARTICLE), kind("Ich suche den Schlüssel.", "ich suche die Schlüssel")); assertEquals(listOf(MistakeKind.VERB_FORM), kind("Er kommt heute später.", "er kommen heute später"))
        assertEquals(listOf(MistakeKind.WORD_ORDER), kind("Heute komme ich später.", "heute ich komme später")); assertEquals(listOf(MistakeKind.MISSING), kind("Ich warte auf den Bus.", "ich warte den Bus"))
        assertEquals(listOf(MistakeKind.WRONG_WORD), kind("Ich brauche ein Rezept.", "ich brauche ein Fahrrad")); assertNull(MistakeKind.of(IssueKind.AI))
        fun n(k: MistakeKind, de: String, c: Int) = MistakeNote(k, "x#0", de, "", "", "", c, 1)
        val l = MiniLessons.from(listOf(n(MistakeKind.ARTICLE, "a", 2), n(MistakeKind.ARTICLE, "b", 3), n(MistakeKind.MISSING, "c", 2)))
        assertEquals(1, l.size); assertEquals(5, l[0].total); assertEquals("b", l[0].items[0].de)
    }

    @Test fun `program seviye meslek ve konuya gore siralar`() {
        fun i(id: String, lv: Level, cat: String, vararg p: String) = LessonInfo(id, id, id, "", lv, cat, p.toList())
        val all = listOf(i("a", Level.A2, "alltag"), i("b", Level.A2, "arbeit", "paket"), i("c", Level.C1, "arbeit", "paket"), i("d", Level.A2, "wohnen"), i("e", Level.B1, "arbeit", "paket"), i("f", Level.A2, "alltag"))
        val s = Program.scenes(Profile(Level.A2, 20, Pack.PAKET, setOf(Category.WOHNEN)), all, setOf("f")).map { it.id }
        assertEquals("b", s[0]); assertEquals("d", s[1]); assertEquals("c", s.last()); assertFalse("f" in s)
        for (m in listOf(10, 15, 20, 30)) for (due in listOf(0, 5)) { val t = Program.today(m, due); assertEquals(m, t.sumOf { it.minutes }); assertEquals(due > 0, t.any { it.block == Block.REVIEW }); assertTrue(t.first { it.block == Block.SCENE }.minutes >= 5) }
    }

    @Test fun `sahne disa aktarilip geri alinir, bozuk dosya anlatilir`() {
        val own = OwnScenes.build("y", "Beim Chef", "Büro", "Chef", "Mitarbeiter", Level.A2, listOf(line("P", "Was gibt es?"), line("S", "Ich brauche morgen frei."), line("P", "Gut.")))
        assertEquals(1, own.sentences.size); assertEquals(0, own.dialogue[1].sentence); assertTrue(own.sentences[0].situation.contains("Was gibt es?"))
        val back = OwnScenes.import(OwnScenes.export(listOf(own, lesson)), "ic"); assertEquals(listOf("ic-1", "ic-2"), back.map { it.id }); assertTrue(back.all { it.custom }); assertEquals(own.dialogue, back[0].dialogue)
        assertEquals(1, OwnScenes.import(LessonJson.encode(own), "z").size)
        fun error(t: String) = assertThrows(SceneFileException::class.java) { OwnScenes.import(t, "z") }.message!!
        assertTrue("okunamadı" in error("bu json değil")); assertTrue("okunamadı" in error("{}")); assertTrue("sahne yok" in error("[]")); assertTrue("okunamadı" in error("5"))
        assertTrue("sürüm" in error("""{"format":"sprechtheater-sahne","version":9,"scenes":[]}""")); assertTrue("dosyası değil" in error("""{"format":"x","scenes":[]}"""))
        assertTrue("Dallanma" in error(OwnScenes.export(listOf(lesson.copy(branches = listOf(Branch(0, "", "x", "x")))))))
        assertTrue("Dallanma" in error(OwnScenes.export(listOf(lesson.copy(branches = listOf(Branch(1, "", "x", "x", back = 0)))))))
    }

    @Test fun `kurucu artikel hal cekim ve soz dizimini dogru kurar`() {
        fun make(t: String, vararg w: Pair<String, String>): String { val b = SentenceBuilder(t)
            return b.build(b.slots.associate { s -> s.id to w.firstOrNull { s.id.startsWith(it.first) }.let { c -> if (c == null) 0 else s.options.indexOfFirst { it.de == c.second || it.de.endsWith(c.second) }.also { i -> assertTrue("${c.second} yok", i >= 0) } } }) }
        assertEquals("Ich suche den Schlüssel.", make("{subj:suchen} {akk}.", "isim" to "Schlüssel"))
        assertEquals("Ich spreche mit meinem Kollegen.", make("Ich spreche mit {dat:p}.", "isim" to "der Kollege", "art" to "mein/meine"))
        assertEquals("Ich habe ein Problem mit den Handschuhen.", make("Ich habe ein Problem mit {dat}.", "isim" to "Handschuhe"))
        assertEquals("Ich habe vergessen, mich anzumelden.", make("Ich habe vergessen, {zu}.", "eylem" to "sich anmelden"))
        assertEquals("Könnten Sie bitte sich anmelden?", make("Könnten Sie bitte {inf}?", "eylem" to "sich anmelden"))
        assertEquals("Ich komme später, weil du mit dem Bus fährst.", make("Ich komme später, weil {neben}.", "kişi" to "du", "eylem" to "mit dem Bus fahren"))
        assertEquals("Vielleicht holt er das Paket ab.", make("Vielleicht {vsatz}.", "kişi" to "er", "eylem" to "das Paket abholen"))
        assertEquals("Wir sind zum Arzt gegangen.", make("{perfekt}.", "kişi" to "wir", "eylem" to "zum Arzt gehen"))
        assertEquals("Ich konnte nicht zum Arzt gehen.", make("Ich konnte {nichtinf}.", "eylem" to "zum Arzt gehen")); assertEquals("Ich konnte das Formular nicht ausfüllen.", make("Ich konnte {nichtinf}."))
        assertEquals("Gibt es hier einen Aufzug?", make("Gibt es hier {akk:u}?", "isim" to "Aufzug")); assertEquals("Wo finde ich den Aufzug?", make("Wo finde ich {akk:o}?", "isim" to "Aufzug"))
        assertTrue(SentenceBuilder("{nom} fehlt.").slots.last().options.none { "Unterlagen" in it.de })
    }
}

class RepeatedWordTest {
    private fun h(t: String) = GermanText.words(t).map { HeardWord(it) }
    @Test fun `cumlede yinelenen kelime kusur sayilmaz, kekeleme de sayilmaz`() {
        val s = Sentence("Könnten Sie sie bitte etwas leiser machen?")
        assertEquals(Verdict.CORRECT, AnswerChecker.check(s, h("könnten sie sie bitte etwas leiser machen")).verdict)
        assertEquals(Verdict.CORRECT, AnswerChecker.check(Sentence("Ich habe ein Paket."), h("ich habe ich habe ein ein paket")).verdict)
    }
}
