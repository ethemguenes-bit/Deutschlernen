package com.ethemguenes.sprechtheater.core

import java.util.Locale

/** Karşılaştırma için ortak metin işlemleri. */
object GermanText {
    private val word = Regex("[\\p{L}\\p{N}][\\p{L}\\p{N}'’:-]*")

    val fillers = setOf("äh", "ähm", "öh", "öhm", "hm", "hmm", "mh", "mhm", "em", "ehm", "eh")

    /** Anlamı değiştirmeyen kelimeler: eksik ya da fazla olması hata sayılmaz. */
    val softWords = setOf("bitte", "mal", "doch", "ja", "denn", "noch", "gern", "gerne", "vielleicht", "also", "so", "auch", "einfach", "kurz", "dann", "okay")

    private val contractions = mapOf(
        "geht's" to "geht es", "gibt's" to "gibt es", "ist's" to "ist es", "hab" to "habe", "hab's" to "habe es",
        "wie's" to "wie es", "wär" to "wäre", "hätt" to "hätte", "könnt'" to "könnte",
    )

    /** Birbirinin yerine geçen kalıplar. Her satır aynı işlevi görür. */
    private val samePhrases = listOf(
        listOf("guten morgen", "guten tag", "guten abend", "grüß gott", "hallo"),
        listOf("vielen herzlichen dank", "herzlichen dank", "vielen dank", "danke schön", "danke sehr", "danke"),
        listOf("auf wiedersehen", "auf wiederschauen", "tschüss"),
        listOf("einen moment", "einen augenblick", "moment", "augenblick"),
        listOf("in ordnung", "alles klar"),
    )

    fun words(text: String): List<String> = word.findAll(text).map { it.value.trimEnd('\'', '’', '-', ':') }.toList()

    fun norm(w: String): String = w.lowercase(Locale.GERMAN).replace('’', '\'').replace("ß", "ss")

    /** Küçük harf, sayılar yazıyla, kısaltmalar açık. */
    fun tokens(text: String): List<String> = words(text).flatMap { raw ->
        val w = raw.lowercase(Locale.GERMAN).replace('’', '\'')
        when {
            w.all(Char::isDigit) && w.length <= 4 -> listOf(number(w.toInt()))
            Regex("\\d{1,2}:\\d{2}").matches(w) -> {
                val (h, m) = w.split(":").map(String::toInt)
                listOf(number(h), "uhr") + if (m == 0) emptyList() else listOf(number(m))
            }
            else -> (contractions[w] ?: w).split(" ")
        }
    }.map(::norm)

    /** Eş değer kalıpları tek biçime indirir. */
    fun unify(tokens: List<String>): List<String> {
        var text = " " + tokens.joinToString(" ") + " "
        for (group in samePhrases) {
            val head = " " + norm(group.first()) + " "
            for (p in group.drop(1)) text = text.replace(" " + norm(p) + " ", head)
        }
        return text.trim().split(" ").filter { it.isNotEmpty() }
    }

    private val ones = listOf("null", "eins", "zwei", "drei", "vier", "fünf", "sechs", "sieben", "acht", "neun", "zehn", "elf", "zwölf",
        "dreizehn", "vierzehn", "fünfzehn", "sechzehn", "siebzehn", "achtzehn", "neunzehn")
    private val tens = listOf("", "", "zwanzig", "dreißig", "vierzig", "fünfzig", "sechzig", "siebzig", "achtzig", "neunzig")

    fun number(n: Int): String {
        fun unit(x: Int) = if (x == 1) "ein" else ones[x]
        fun below100(x: Int) = when {
            x < 20 -> ones[x]
            x % 10 == 0 -> tens[x / 10]
            else -> unit(x % 10) + "und" + tens[x / 10]
        }
        fun below1000(x: Int) = if (x < 100) below100(x) else unit(x / 100) + "hundert" + if (x % 100 == 0) "" else below100(x % 100)
        return if (n < 1000) below1000(n) else below1000(n / 1000).let { if (it == "eins") "ein" else it } + "tausend" + if (n % 1000 == 0) "" else below1000(n % 1000)
    }

    fun distance(a: String, b: String): Int {
        var prev = IntArray(b.length + 1) { it }
        for (i in 1..a.length) {
            val cur = IntArray(b.length + 1); cur[0] = i
            for (j in 1..b.length) cur[j] = minOf(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + if (a[i - 1] == b[j - 1]) 0 else 1)
            prev = cur
        }
        return prev[b.length]
    }
}
