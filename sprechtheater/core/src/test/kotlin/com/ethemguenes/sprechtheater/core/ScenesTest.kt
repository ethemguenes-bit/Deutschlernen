package com.ethemguenes.sprechtheater.core

import org.junit.Assert.*
import org.junit.Test
import java.io.File

/** 2.0 sahneleri, eski metinlerin ekleri ve kalıp kütüphanesi: uygulamaya giren dosyaların kendisi. */
class ScenesTest {
    private val assets = File(System.getProperty("sprechtheater.root"), "feature/src/main/assets")
    private val catalog = LessonJson.json.decodeFromString<List<LessonInfo>>(File(assets, "sahneler/katalog.json").readText())
    private val scenes = File(assets, "sahneler").listFiles()!!.filter { it.name.endsWith(".json") && !it.name.endsWith(".ek.json") && it.name != "katalog.json" }
        .map { LessonJson.decode(it.readText()) }
    private val patterns = LessonJson.json.decodeFromString<List<SpeechPattern>>(File(assets, "kaliplar/kaliplar.json").readText())
    private fun heard(t: String) = GermanText.words(t).map { HeardWord(it) }
    private val good = setOf(Verdict.CORRECT, Verdict.CORRECT_OTHER_WORDS)
    private fun fail(all: List<String>) { if (all.isNotEmpty()) fail("${all.size} sorun:\n" + all.take(60).joinToString("\n")) }

    @Test fun `katalog dosyalarla ayni`() {
        assertEquals(catalog.size, catalog.map { it.id }.toSet().size)
        val byId = catalog.associateBy { it.id }
        scenes.forEach { assertEquals(it.info(), byId[it.id]) }
        catalog.forEach { assertNotNull(it.id, Category.of(it.category)); it.packs.forEach { p -> assertNotNull(p, Pack.of(p)) } }
    }

    @Test fun `her sahne istenen butun bolumleri tasir`() = fail(scenes.flatMap { l ->
        fun need(ok: Boolean, what: String) = if (ok) null else "${l.id}: $what"
        listOfNotNull(need(l.schema == 2, "şema"), need(l.goalTr.isNotBlank() && l.scenarioTr.isNotBlank(), "amaç/ortam"), need(l.rolePlay.partnerRole.isNotBlank() && l.rolePlay.userRole.isNotBlank(), "roller"),
            need(l.sentences.size in 5..8, "${l.sentences.size} ezber cümlesi"), need(l.dialogue.size in 8..16, "${l.dialogue.size} söz"), need(l.branches.isNotEmpty(), "dal"),
            need(l.rolePlay.turns.any { it.surprise }, "beklenmedik soru"), need(l.freeTasks.isNotEmpty(), "serbest görev"), need(l.grammar.isNotEmpty(), "dil bilgisi"), need(l.imagePrompt.length > 40, "görsel istemi"),
            need(l.sentences.all { it.tr.isNotBlank() && it.situation.isNotBlank() && it.words.isNotEmpty() && it.alternatives.isNotEmpty() && it.transforms.isNotEmpty() && it.stress.isNotEmpty() }, "cümle alanları"),
            need(l.dialogue.all { it.tr.isNotBlank() }, "çeviri")) + OwnScenes.problems(l).map { "${l.id}: $it" }
    })

    @Test fun `metin secenekler ve donusumler dogru sayilir eski cumle sayilmaz`() = fail(scenes.flatMap { l -> l.sentences.flatMap { s ->
        val out = ArrayList<String>()
        if (AnswerChecker.check(s, heard(s.de)).verdict != Verdict.CORRECT) out += "${l.id}: kendisi doğru sayılmadı: ${s.de}"
        s.alternatives.filter { AnswerChecker.check(s, heard(it)).verdict !in good }.forEach { out += "${l.id}: seçenek: $it" }
        s.transforms.forEach { t ->
            val all = listOf(t.de) + t.accept
            all.filter { AnswerChecker.check(all, heard(it)).verdict !in good }.forEach { out += "${l.id}: dönüşüm: $it" }
            if (AnswerChecker.check(all, heard(s.de)).verdict in good) out += "${l.id}: eski cümle dönüşümde geçiyor: ${s.de} → ${t.askTr}"
        }
        out
    } })

    @Test fun `partner bir sozde en cok bir soru sorar`() = fail(scenes.flatMap { l ->
        (l.dialogue.filter { !it.mine }.map { it.de } + l.branches.flatMap { b -> b.lines.filter { !it.mine }.map { it.de } } + l.rolePlay.turns.map { it.de }).filter { OneQuestion.count(it) > 1 }.map { "${l.id}: $it" }
    })

    @Test fun `her dal bastan sona yurur ve secimler birbirinden ayirt edilir`() = fail(scenes.flatMap { l ->
        val out = ArrayList<String>()
        val main = DialogueFlow.beats(l, branching = true)
        if (main.size != l.dialogue.count { it.mine }) out += "${l.id}: ana yolda sıra eksik"
        main.filter { it.choices.size > 1 }.forEach { beat ->
            beat.choices.forEachIndexed { n, c ->
                if (c.titleTr.isBlank()) out += "${l.id}: seçeneğin adı yok: ${c.targets.first()}"
                c.targets.forEach { if (AnswerChecker.closest(beat.choices.map { x -> x.targets }, heard(it)) != n) out += "${l.id}: dal ayırt edilmiyor: $it" }
                val walked = DialogueFlow.beats(l, mapOf(beat.at to n), branching = true)
                if (walked.none { it.line.de == c.targets.first() }) out += "${l.id}: dal yürümüyor: ${c.targets.first()}"
            }
        }
        if (DialogueFlow.beats(l, swap = true).size != l.dialogue.count { !it.mine }) out += "${l.id}: rol değiştirmede sıra eksik"
        out
    })

    @Test fun `kimlikler basliklar ve ezber cumleleri yinelenmez`() {
        fail(scenes.groupBy { GermanText.norm(it.titleDe) }.filter { it.value.size > 1 }.map { "başlık: ${it.key}" } +
            scenes.flatMap { l -> l.sentences.map { GermanText.norm(it.de) to l.id } }.groupBy({ it.first }, { it.second }).filter { it.value.size > 1 }.map { "cümle: ${it.key} ${it.value}" })
    }

    @Test fun `iki yuz elli kalip ve on ornek`() {
        assertEquals(250, patterns.size); assertEquals(250, patterns.map { it.id }.toSet().size)
        assertEquals(Function.entries.map { it.id }.toSet(), patterns.map { it.function }.toSet())
        fail(patterns.flatMap { p ->
            // Masaüstü Java'da \b yalnız ASCII bilir; Android ve içerik derleyicisi Unicode kullanır.
            val r = java.util.regex.Pattern.compile(p.regex, java.util.regex.Pattern.CASE_INSENSITIVE or java.util.regex.Pattern.UNICODE_CHARACTER_CLASS).toRegex()
            p.examples.filter { !r.containsMatchIn(it.de) || it.tr.isBlank() }.map { "${p.id}: $it" } + (if (p.examples.map { GermanText.norm(it.de) }.toSet().size != 10) listOf("${p.id}: örnek sayısı") else emptyList())
        })
        val known = patterns.map { it.id }.toSet()
        scenes.flatMap { it.sentences }.filter { it.patternId.isNotEmpty() }.forEach { assertTrue(it.patternId, it.patternId in known) }
    }

    /** Her parçanın her seçeneği en az bir kez kurulur; sonuç dil denetimi için dosyaya yazılır. */
    @Test fun `kalip kurucu her secenekle tam cumle kurar`() {
        val out = ArrayList<String>()
        patterns.filter { it.template.isNotEmpty() }.forEach { p ->
            val b = SentenceBuilder(p.template); assertTrue(p.id, b.slots.isNotEmpty())
            val made = b.slots.flatMapIndexed { k, s -> s.options.indices.map { i -> b.build(b.slots.mapIndexed { m, x -> x.id to if (m == k) i else (i * (m + 3) + k) % x.options.size }.toMap()) } }
            made.forEach { assertFalse("${p.id}: $it", '{' in it || "  " in it || it.isBlank()) }
            out += made.distinct().map { "${p.id}\t$it" }
        }
        File(System.getProperty("sprechtheater.root"), "core/build/kurulan-cumleler.tsv").apply { parentFile.mkdirs() }.writeText(out.joinToString("\n"))
    }
}
