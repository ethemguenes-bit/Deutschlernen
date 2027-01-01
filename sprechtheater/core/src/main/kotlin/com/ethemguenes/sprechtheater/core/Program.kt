package com.ethemguenes.sprechtheater.core

data class Profile(val level: Level, val minutes: Int, val pack: Pack? = null, val topics: Set<Category> = emptySet())

/** Günün çalışma adımları. Süreler öneridir. */
enum class Block(val titleTr: String) { REVIEW("Günü gelen tekrarlar"), SCENE("Haftanın sahnesi"), PATTERN("Günün kalıbı"), LISTENING("Dinlediğini anlama"), SURPRISE("Beklenmedik sorular") }
data class Task(val block: Block, val minutes: Int)

object Program {
    /** Sahneleri kullanıcıya uygunluğa göre sıralar. Seviye belirleyicidir; meslek ve konu aynı seviyede öne geçirir. */
    fun scenes(p: Profile, all: List<LessonInfo>, finished: Set<String>, limit: Int = 12): List<LessonInfo> {
        val pool = all.filter { !it.custom && it.id !in finished }
        fun score(l: LessonInfo): Int {
            val d = l.level.ordinal - p.level.ordinal
            val level = when { d == 0 -> 40; d == 1 -> 18; d == -1 -> 14; d < 0 -> -20; else -> -60 }
            return level + (if (p.pack != null && p.pack.id in l.packs) 22 else 0) + (if (p.topics.any { it.id == l.category }) 20 else 0)
        }
        val ranked = pool.sortedWith(compareByDescending<LessonInfo> { score(it) }.thenBy { it.id })
        // Arka arkaya aynı konu gelmesin: puanı eşit olanlar arasında konuları dönüştür.
        val out = ArrayList<LessonInfo>(); val rest = ranked.toMutableList()
        while (out.size < limit && rest.isNotEmpty()) {
            val top = score(rest.first()); val last = out.lastOrNull()?.category
            val next = rest.firstOrNull { it.category != last && score(it) >= top - 8 } ?: rest.first()
            out += next; rest.remove(next)
        }
        return out
    }

    fun today(minutes: Int, due: Int): List<Task> = buildList {
        val review = if (due == 0) 0 else when { minutes <= 10 -> 3; minutes <= 15 -> 4; minutes <= 20 -> 5; else -> 8 }
        if (review > 0) add(Task(Block.REVIEW, review))
        val extra = when { minutes <= 10 -> 0; minutes <= 15 -> 3; else -> 4 }
        val more = if (minutes >= 20) 3 else 0; val surprise = if (minutes >= 30) 4 else 0
        add(Task(Block.SCENE, minutes - review - extra - more - surprise))
        if (extra > 0) add(Task(Block.PATTERN, extra))
        if (more > 0) add(Task(Block.LISTENING, more))
        if (surprise > 0) add(Task(Block.SURPRISE, surprise))
    }
}
