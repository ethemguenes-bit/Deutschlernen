package com.ethemguenes.sprechtheater.core

/** 1, 3, 7, 14, 30 günlük aralıklı tekrar. */
data class Card(
    val stage: Int = 0,
    val dueDay: Long,
    val errors: Int = 0,
    val learned: Boolean = false,
)

enum class Recall { GOOD, HARD, WRONG }

object Spacing {
    val intervals = listOf(1L, 3L, 7L, 14L, 30L)

    fun newMistake(today: Long) = Card(stage = 0, dueDay = today + intervals[0], errors = 1)
    fun newFromWeek(today: Long) = Card(stage = 0, dueDay = today + intervals[0], errors = 0)

    fun review(card: Card, recall: Recall, today: Long): Card = when (recall) {
        Recall.WRONG -> card.copy(stage = 0, dueDay = today + intervals[0], errors = card.errors + 1, learned = false)
        // Günü gelmeden yapılan başarılı tekrar takvimi ileri atmaz: aralık anlamını korur.
        Recall.GOOD -> when {
            card.dueDay > today || card.learned -> card
            card.stage >= intervals.lastIndex -> card.copy(learned = true)
            else -> card.copy(stage = card.stage + 1, dueDay = today + intervals[card.stage + 1])
        }
        Recall.HARD -> if (card.dueDay > today) card else card.copy(dueDay = today + intervals[card.stage])
    }

    /** Kullanıcının elle seçtiği aralık (gün olarak 1, 3, 7, 14 ya da 30). */
    fun reschedule(card: Card, interval: Long, today: Long): Card {
        val stage = intervals.indexOf(interval)
        require(stage >= 0) { "Geçersiz aralık: $interval" }
        return card.copy(stage = stage, dueDay = today + interval, learned = false)
    }
}
