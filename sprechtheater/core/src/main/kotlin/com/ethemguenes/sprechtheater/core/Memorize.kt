package com.ethemguenes.sprechtheater.core

import kotlin.random.Random

/** Akıllı ezberin dört görünümü. */
enum class Stage(val number: Int, val titleTr: String, val hintTr: String) {
    FULL(1, "Metin", "Almancası ve Türkçesi görünür"),
    GAPS(2, "Boşluklu", "Bazı Almanca kelimeler gizli"),
    MEANING(3, "Türkçesi", "Yalnızca Türkçe anlam görünür"),
    SCENE(4, "Sahne", "Yalnızca konuşma senaryosu görünür"),
}

data class MaskedWord(val text: String, val hidden: Boolean)

object Masker {
    private val smallWords = setOf("ich", "sie", "er", "es", "wir", "ihr", "du", "und", "oder", "zu", "in", "im", "am", "an", "das", "der", "die")

    /** Aynı [round] aynı boşlukları verir; "Başka kelimeleri gizle" round'u artırır. */
    fun mask(sentence: String, round: Int = 0, share: Double = 0.4): List<MaskedWord> {
        val parts = sentence.split(" ").filter { it.isNotEmpty() }
        val candidates = parts.indices.filter { parts[it].any(Char::isLetter) }
        if (candidates.isEmpty()) return parts.map { MaskedWord(it, false) }
        // Bütün kelimeler yalnız son kademede (pay 1) gizlenir.
        val count = if (share >= 1) candidates.size else (candidates.size * share).toInt().coerceIn(1, maxOf(1, candidates.size - 1))
        val random = Random(sentence.hashCode() * 31 + round)
        val hidden = candidates.shuffled(random)
            .sortedBy { if (GermanText.norm(parts[it].trim('.', ',', '!', '?')) in smallWords) 1 else 0 }
            .take(count).toSet()
        return parts.mapIndexed { i, p -> MaskedWord(p, i in hidden) }
    }
}
