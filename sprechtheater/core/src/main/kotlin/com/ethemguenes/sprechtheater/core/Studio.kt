package com.ethemguenes.sprechtheater.core

/** Uzun cümleyi söyleyiş öbeklerine ayırır: virgül, bağlaç ve edatlarda; öbekler en az iki kelimedir. */
object Chunks {
    private val heads = setOf("und", "oder", "aber", "weil", "dass", "wenn", "ob", "damit", "um", "mit", "nach", "bei", "beim", "von", "vom", "aus", "zu", "zum", "zur", "für", "ohne",
        "in", "im", "ins", "an", "am", "auf", "über", "unter", "vor", "hinter", "neben", "zwischen", "seit", "bis", "ab", "gegen", "wegen", "trotz", "während")

    fun split(sentence: String): List<String> {
        val words = sentence.split(" ").filter { it.isNotBlank() }
        val out = ArrayList<MutableList<String>>()
        for (w in words) {
            val last = out.lastOrNull()
            val starts = last == null || last.last().last() in ",.!?;:" && last.size > 1 || last.size >= 2 && GermanText.norm(w.trim(',', '.', '!', '?')) in heads || last.size >= 4
            if (starts) out += mutableListOf(w) else last!! += w
        }
        // Sonda tek kalan kelime öncekine katılır.
        if (out.size > 1 && out.last().size == 1) { val x = out.removeAt(out.lastIndex); out.last() += x }
        return out.map { it.joinToString(" ") }
    }
    /** Baştan büyüyen basamaklar; sonuncusu cümlenin tamamıdır. */
    fun forward(sentence: String): List<String> = split(sentence).let { c -> c.indices.map { c.take(it + 1).joinToString(" ") } }
    /** Sondan büyüyen basamaklar: önce cümlenin sonu, en son tamamı. */
    fun backward(sentence: String): List<String> = split(sentence).let { c -> c.indices.map { c.takeLast(it + 1).joinToString(" ") } }
}

/** Kademeli gizleme: her kademede daha çok kelime gizlenir, sonuncusunda hepsi. */
object Fading { val shares = listOf(0.25, 0.5, 0.75, 1.0) }

data class Choice(val titleTr: String, val targets: List<String>, val tr: String)

/** Diyalogda kullanıcının bir sırası. [given]: karşıdan gelen söz(ler). */
data class Beat(
    val given: String, val givenTr: String, val line: Line,
    /** Birden fazlaysa konuşma burada ayrılır; ilki ana yoldur. */
    val choices: List<Choice> = emptyList(),
    val at: Int = -1,
    /** Son sıradan sonra partnerin söyleyeceği. */
    val closing: String = "", val closingTr: String = "",
)

object DialogueFlow {
    private data class Step(val line: Line, val at: Int)

    /** [taken]: dallanma yerinde (ana diyalog sırası) seçilen dalın numarası; yoksa ana yol. */
    private fun path(l: Lesson, taken: Map<Int, Int>): List<Step> {
        val out = ArrayList<Step>(); var i = 0
        while (i < l.dialogue.size) {
            val b = l.branches.filter { it.at == i }.getOrNull((taken[i] ?: 0) - 1)
            if (b == null) { out += Step(l.dialogue[i], i); i++; continue }
            out += Step(Line("S", b.de, b.tr, b.alternatives), i)
            b.lines.forEach { out += Step(it, -1) }
            i = b.back ?: break
        }
        return out
    }

    /** [swap]: roller değişir, kullanıcı partnerin sözlerini söyler. */
    fun beats(l: Lesson, taken: Map<Int, Int> = emptyMap(), swap: Boolean = false, branching: Boolean = false): List<Beat> {
        val out = ArrayList<Beat>(); val heard = ArrayList<Line>()
        for ((line, at) in path(l, taken)) {
            if (line.mine == swap) { heard += line; continue }
            val here = if (branching && at >= 0) l.branches.filter { it.at == at } else emptyList()
            val main = l.dialogue.getOrNull(at)
            val choices = if (here.isEmpty() || main == null) emptyList()
            else listOf(Choice(main.choiceTr, listOf(main.de) + main.alternatives, main.tr)) + here.map { Choice(it.choiceTr, listOf(it.de) + it.alternatives, it.tr) }
            out += Beat(heard.joinToString(" ") { it.de }, heard.joinToString(" ") { it.tr }, line, choices, at); heard.clear()
        }
        if (heard.isNotEmpty() && out.isNotEmpty()) out[out.lastIndex] = out.last().copy(closing = heard.joinToString(" ") { it.de }, closingTr = heard.joinToString(" ") { it.tr })
        return out
    }
}

/** Dinlediğini anlama sorusu: söz duyulur, üç Türkçe anlamdan doğrusu seçilir. */
data class ListenQuestion(val key: String, val de: String, val options: List<String>, val right: Int)

object Listening {
    fun questions(l: Lesson, others: List<String> = emptyList(), seed: Int = 0): List<ListenQuestion> {
        val lines = if (l.dialogue.isNotEmpty()) l.dialogue.filter { it.tr.isNotBlank() }.mapIndexed { i, d -> Triple("${l.id}/dinle/$i", d.de, d.tr) }
        else l.sentences.filter { it.tr.isNotBlank() }.mapIndexed { i, s -> Triple("${l.id}/dinle/$i", s.de, s.tr) }
        val pool = (lines.map { it.third } + others).distinct()
        if (pool.size < 3) return emptyList()
        val random = kotlin.random.Random(l.id.hashCode() * 31 + seed)
        return lines.shuffled(random).take(8).map { (key, de, tr) ->
            // Uzunluğu yakın yanlışlar: cevap uzunluktan anlaşılmasın.
            val wrong = pool.filter { it != tr }.sortedBy { kotlin.math.abs(it.length - tr.length) }.take(5).shuffled(random).take(2)
            val options = (wrong + tr).shuffled(random)
            ListenQuestion(key, de, options, options.indexOf(tr))
        }
    }
}
