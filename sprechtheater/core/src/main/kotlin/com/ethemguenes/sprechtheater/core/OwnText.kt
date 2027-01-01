package com.ethemguenes.sprechtheater.core

import kotlinx.serialization.Serializable

object SentenceSplitter {
    private val abbreviations = listOf("z.B.", "z. B.", "d.h.", "d. h.", "u.a.", "u. a.", "Dr.", "Prof.", "Hr.", "Fr.", "Nr.", "Str.", "ca.", "bzw.",
        "usw.", "evtl.", "inkl.", "zzgl.", "ggf.", "Tel.", "Abs.", "St.", "min.", "Min.", "Std.", "max.", "Mio.", "Mrd.")
    private const val DOT = '\u0001'

    fun split(text: String): List<String> {
        var t = text.replace('\u00A0', ' ')
        for (a in abbreviations) t = t.replace(Regex("(?<![\\p{L}])" + Regex.escape(a)), a.replace('.', DOT).replace("$", ""))
        // Sıra sayıları ve ondalıklar: "am 3. Mai", "2.500 Euro"
        t = t.replace(Regex("(\\d)\\.(?=\\s*\\d)"), "$1$DOT")
        t = t.replace(Regex("(?<=\\b\\d{1,2})\\.(?=\\s+\\p{Lu})"), DOT.toString())
        return t.split(Regex("(?<=[.!?…][\"“”»«')]?)\\s+|\\n+"))
            .map { it.replace(DOT, '.').trim().trim('-', '–', '•', '*').trim() }
            .filter { s -> s.any(Char::isLetter) }
    }

    /** Uzun metin 5–8 cümlelik haftalara dengeli bölünür; kısa metin tek hafta olur. */
    fun weeks(sentences: List<String>): List<List<String>> {
        if (sentences.size <= 8) return if (sentences.isEmpty()) emptyList() else listOf(sentences)
        val n = (sentences.size + 7) / 8
        val base = sentences.size / n; val extra = sentences.size % n
        var at = 0
        return (0 until n).map { i -> val size = base + if (i < extra) 1 else 0; sentences.subList(at, at + size).also { at += size } }
    }
}

/** Cümle uzunluğu ve yapı işaretlerine dayanan kaba tahmin; ölçüm değildir. */
object LevelEstimator {
    private val a2 = Regex("\\b(weil|dass|wenn|oder|musste|konnte|wollte|würde|könnten|hätte|habe \\w+ ge\\w+|bin \\w*ge\\w+|deshalb|trotzdem)\\b", RegexOption.IGNORE_CASE)
    private val b1 = Regex("\\b(obwohl|damit|während|nachdem|bevor|falls|ob|wegen|trotz|um|wurde|wurden|worden|sobald|außerdem|je|desto)\\b", RegexOption.IGNORE_CASE)
    private val b2 = Regex("\\b(sofern|indem|sodass|hinsichtlich|aufgrund|bezüglich|sowohl|weder|hingegen|dennoch|folglich|zumal|anstatt|lassen sich|lässt sich|wäre|hätten)\\b", RegexOption.IGNORE_CASE)
    private val c1 = Regex("\\b(infolgedessen|nichtsdestotrotz|gleichwohl|ungeachtet|insofern|angesichts|zufolge|mithin|demzufolge|dergestalt|obgleich|wohingegen|seitens|mittels|zugunsten)\\b", RegexOption.IGNORE_CASE)

    fun estimate(text: String): Level {
        val sentences = SentenceSplitter.split(text).ifEmpty { return Level.A1 }
        val words = sentences.flatMap(GermanText::words)
        val perSentence = words.size.toDouble() / sentences.size
        val length = words.sumOf { it.length }.toDouble() / maxOf(1, words.size)
        val long = words.count { it.length >= 9 }.toDouble() / maxOf(1, words.size)
        fun per(r: Regex) = r.findAll(text).count().toDouble() / sentences.size
        val structure = per(a2) * 0.2 + per(b1) * 0.5 + per(b2) * 0.9 + per(c1) * 2.0
        val score = (perSentence - 4) * 0.45 + (length - 4.2) * 1.1 + long * 4 + structure
        return when {
            score < 1.6 -> Level.A1
            score < 2.6 -> Level.A2
            score < 3.9 -> Level.B1
            score < 5.4 -> Level.B2
            else -> Level.C1
        }
    }
}

@Serializable
data class PatternRule(val regex: String, val de: String, val tr: String)

/** Sık kullanılan konuşma kalıplarını bulur. Liste: resources/kaliplar.json */
object PatternFinder {
    private val rules: List<Pair<Regex, PatternRule>> by lazy {
        val text = PatternFinder::class.java.getResourceAsStream("/kaliplar.json")!!.bufferedReader().use { it.readText() }
        LessonJson.json.decodeFromString<List<PatternRule>>(text).map { Regex(it.regex, RegexOption.IGNORE_CASE) to it }
    }
    fun all(): List<PatternRule> = rules.map { it.second }
    fun find(sentence: String): Word? = rules.firstOrNull { it.first.containsMatchIn(sentence) }?.second?.let { Word(it.de, it.tr) }
}

object OwnText {
    /** İnternetsiz hazırlık: çeviriler [translations] ile gelir (boş olabilir), analiz kurallarla yapılır. */
    fun lessons(idBase: String, title: String, sentences: List<String>, translations: List<String>, level: Level): List<Lesson> {
        val weeks = SentenceSplitter.weeks(sentences)
        var at = 0
        return weeks.mapIndexed { w, part ->
            val items = part.map { de ->
                val tr = translations.getOrElse(at++) { "" }
                Sentence(de = de, tr = tr, situation = "", pattern = PatternFinder.find(de))
            }
            Lesson(
                id = if (weeks.size == 1) idBase else "$idBase-${w + 1}", topic = "Kendi metnim", level = level,
                titleDe = if (weeks.size == 1) title else "$title (${w + 1}/${weeks.size})", titleTr = "Kendi metnim",
                scenarioTr = "Kendi eklediğin metin.", sentences = items,
                rolePlay = RolePlay("Partner", "Sen", "Metnin konusu hakkında sohbet.", genericTurns),
                freeTasks = listOf("Metnin konusunu kendi cümlelerinle anlat."), custom = true,
            )
        }
    }

    private val genericTurns = listOf(
        Turn("Worum geht es in Ihrem Text?", "Metniniz ne hakkında?"),
        Turn("Was ist daran für Sie besonders wichtig?", "Bunda sizin için özellikle önemli olan ne?"),
        Turn("Können Sie mir ein Beispiel geben?", "Bana bir örnek verebilir misiniz?"),
        Turn("Das habe ich nicht verstanden. Können Sie das anders sagen?", "Bunu anlamadım. Başka türlü söyleyebilir misiniz?", surprise = true),
    )
}
