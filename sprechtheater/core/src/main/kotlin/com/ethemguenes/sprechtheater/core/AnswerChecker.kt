package com.ethemguenes.sprechtheater.core

/**
 * Söylenen ile hedef cümleyi kelime kelime karşılaştırır; internet ve ücretli servis gerektirmez.
 *
 * Konuşmaya özgü durumlar hata sayılmaz: "äh", kelimeyi tekrar etme, baştan başlama, kendini düzeltme.
 * Alternatif cümleler ve eş değer kalıplar doğru kabul edilir. Metinden çok uzak bir cümleye "yanlış" demez,
 * [Verdict.UNSURE] döner: anlamın doğru olup olmadığını kelime karşılaştırması bilemez.
 */
object AnswerChecker {
    private const val CONFIDENT = 0.8f

    private enum class Op { MATCH, SUB, DEL, INS }
    private data class Cell(val op: Op, val t: Int, val h: Int)
    private data class Alignment(val cells: List<Cell>, val cost: Double, val target: List<String>, val heard: List<String>, val reference: String, val usedUnify: Boolean)

    fun check(sentence: Sentence, heard: List<HeardWord>): Evaluation =
        check(listOf(sentence.de) + sentence.alternatives, heard, sentence.slots)

    fun check(targets: List<String>, heard: List<HeardWord>, slots: List<String> = emptyList()): Evaluation {
        val heardText = heard.joinToString(" ") { it.text }
        val confidence = HashMap<String, Float>()
        val raw = heard.flatMap { h -> GermanText.tokens(h.text).onEach { confidence[it] = minOf(confidence[it] ?: 1f, h.confidence) } }
        val spoken = raw.filter { it !in GermanText.fillers }
        val clean = collapseRepeats(spoken)
        if (clean.isEmpty()) return Evaluation(Verdict.NOTHING_HEARD, heardText, noteTr = "Konuşma algılanamadı. Kaydını dinleyip yeniden deneyebilirsin.")
        if (targets.isEmpty() || targets.all { it.isBlank() }) return Evaluation(Verdict.SELF_CHECK, heardText)

        val best = targets.map { alignBest(it, clean, spoken, slots) }.withIndex().minBy { it.value.cost + it.index * 0.01 }
        val a = best.value
        val originals = GermanText.words(a.reference).associateBy { GermanText.norm(it) }
        val (issues, badHeard, uncertain) = explain(a, originals, confidence)

        val matched = a.cells.count { it.op == Op.MATCH }
        val marked = a.heard.mapIndexed { i, w -> Marked(originals[w] ?: w, i in badHeard) }
        val base = Evaluation(Verdict.CORRECT, heardText, marked, reference = a.reference)
        if (issues.isEmpty()) return when {
            best.index == 0 && !a.usedUnify -> base
            else -> base.copy(verdict = Verdict.CORRECT_OTHER_WORDS, noteTr = "Metindekinden farklı söyledin, anlamı aynı.")
        }
        val unfinished = issues.any { it.kind == IssueKind.UNFINISHED }
        val ratio = matched.toDouble() / a.target.size
        if (!unfinished && ratio < 0.5 && a.heard.size >= 3) return base.copy(
            verdict = Verdict.UNSURE, heardMarked = emptyList(), reference = targets.first(),
            noteTr = "Metinden farklı bir cümle kurdun. Anlamı doğru olabilir; örnekle karşılaştırıp kararı sen ver.",
        )
        val shown = issues.sortedBy { it.kind.ordinal }.take(Evaluation.MAX_ISSUES)
        return base.copy(
            verdict = if (uncertain) Verdict.UNSURE else Verdict.NEEDS_WORK,
            issues = shown, moreIssues = issues.size - shown.size,
            noteTr = if (uncertain) "Ses tanıma bu bölümden emin değil. Kaydını dinleyip kararı sen ver." else "",
        )
    }

    /** Söylenen, seçeneklerden hangisine en yakın? Hiçbirine benzemiyorsa null: karar kullanıcınındır. */
    fun closest(options: List<List<String>>, heard: List<HeardWord>): Int? {
        val spoken = heard.flatMap { GermanText.tokens(it.text) }.filter { it !in GermanText.fillers }
        val clean = collapseRepeats(spoken)
        if (clean.isEmpty()) return null
        val cost = options.map { o -> o.filter { it.isNotBlank() }.minOfOrNull { t -> alignBest(t, clean, spoken, emptyList()).let { it.cost / it.target.size } } ?: 9.0 }
        val best = cost.indices.minByOrNull { cost[it] } ?: return null
        val second = cost.filterIndexed { i, _ -> i != best }.minOrNull() ?: 9.0
        return best.takeIf { cost[best] < 0.6 && second - cost[best] > 0.1 }
    }

    /** "ein ein Paket", "ich habe ich habe ein Paket" → tekrarlar tek sayılır. */
    internal fun collapseRepeats(words: List<String>): List<String> {
        val out = words.toMutableList()
        for (n in 8 downTo 1) {
            var i = 0
            while (i + 2 * n <= out.size) {
                if (out.subList(i, i + n) == out.subList(i + n, i + 2 * n)) repeat(n) { out.removeAt(i) } else i++
            }
        }
        return out
    }

    /** Cümlenin kendisinde yinelenen kelime olabilir ("Könnten Sie sie …", "Das verstehe ich. Ich …"); o zaman söylenenin ham hâli daha iyi uyar. */
    private fun alignBest(reference: String, clean: List<String>, spoken: List<String>, slots: List<String>): Alignment {
        val a = align(reference, clean, slots)
        if (a.cost == 0.0 || clean.size == spoken.size) return a
        return align(reference, spoken, slots).takeIf { it.cost < a.cost } ?: a
    }

    private fun align(reference: String, heardRaw: List<String>, slots: List<String>): Alignment {
        val plain = GermanText.tokens(reference)
        val unified = GermanText.unify(plain)
        val slotTokens = slots.flatMap(GermanText::tokens).toSet()
        fun run(target: List<String>, heard: List<String>, unify: Boolean): Alignment {
            val h = joinCompounds(heard, target)
            val first = target.first()
            val restarts = h.indices.filter { it > 0 && h[it] == first }
            val windows = (listOf(0) + restarts).flatMap { s -> (restarts.filter { it > s } + h.size).map { s to it } }
            return windows.map { (s, e) ->
                val (cells, cost) = solve(target, h.subList(s, e), slotTokens)
                Alignment(cells, cost, target, h.subList(s, e), reference, unify)
            }.minBy { it.cost }
        }
        val direct = run(plain, heardRaw, false)
        if (direct.cost < 0.5) return direct
        val loose = run(unified, GermanText.unify(heardRaw), true)
        return if (loose.cost < direct.cost - 0.3) loose else direct
    }

    /** Tanıma bileşik kelimeyi bölebilir ("miet vertrag") ya da ayrı kelimeleri birleştirebilir. */
    private fun joinCompounds(heard: List<String>, target: List<String>): List<String> {
        val set = target.toSet()
        val out = ArrayList<String>()
        var i = 0
        while (i < heard.size) {
            val three = if (i + 2 < heard.size) heard[i] + heard[i + 1] + heard[i + 2] else null
            val two = if (i + 1 < heard.size) heard[i] + heard[i + 1] else null
            when {
                three != null && three in set -> { out += three; i += 3 }
                two != null && two in set -> { out += two; i += 2 }
                else -> {
                    val split = if (heard[i] in set) -1 else target.zipWithNext().indexOfFirst { (x, y) -> x + y == heard[i] }
                    if (split >= 0) { out += target[split]; out += target[split + 1] } else out += heard[i]
                    i++
                }
            }
        }
        return out
    }

    private fun solve(t: List<String>, h: List<String>, slot: Set<String>): Pair<List<Cell>, Double> {
        val d = Array(t.size + 1) { DoubleArray(h.size + 1) }
        fun del(i: Int) = when (t[i]) { in slot -> 0.3; in GermanText.softWords -> 0.05; else -> 1.0 }
        fun ins(j: Int, i: Int) = when {
            (i > 0 && t[i - 1] in slot) || (i < t.size && t[i] in slot) -> 0.1
            h[j] in GermanText.softWords -> 0.05
            else -> 1.0
        }
        fun sub(i: Int, j: Int) = when {
            t[i] == h[j] -> 0.0
            t[i] in slot -> 0.01
            related(t[i], h[j]) -> 1.0
            else -> 1.6
        }
        for (i in 1..t.size) d[i][0] = d[i - 1][0] + del(i - 1)
        for (j in 1..h.size) d[0][j] = d[0][j - 1] + ins(j - 1, 0)
        for (i in 1..t.size) for (j in 1..h.size)
            d[i][j] = minOf(d[i - 1][j - 1] + sub(i - 1, j - 1), d[i - 1][j] + del(i - 1), d[i][j - 1] + ins(j - 1, i))
        val cells = ArrayList<Cell>()
        var i = t.size; var j = h.size
        fun eq(a: Double, b: Double) = kotlin.math.abs(a - b) < 1e-9
        while (i > 0 || j > 0) {
            if (i > 0 && j > 0 && eq(d[i][j], d[i - 1][j - 1] + sub(i - 1, j - 1))) {
                cells += Cell(if (sub(i - 1, j - 1) < 0.1) Op.MATCH else Op.SUB, i - 1, j - 1); i--; j--
            } else if (i > 0 && eq(d[i][j], d[i - 1][j] + del(i - 1))) { cells += Cell(Op.DEL, i - 1, j); i-- }
            else { cells += Cell(Op.INS, i, j - 1); j-- }
        }
        cells.reverse()
        // Serbest bölümün (ad gibi) kelime sayısı farklı olabilir; bunlar hata değildir.
        val visible = cells.filterNot { c ->
            (c.op == Op.DEL && (t[c.t] in slot || t[c.t] in GermanText.softWords)) ||
                (c.op == Op.INS && (h[c.h] in GermanText.softWords || (c.t > 0 && t[c.t - 1] in slot) || (c.t < t.size && t[c.t] in slot)))
        }
        return visible to d[t.size][h.size]
    }

    private fun explain(a: Alignment, originals: Map<String, String>, conf: Map<String, Float>): Triple<List<Issue>, Set<Int>, Boolean> {
        fun show(w: String) = originals[w] ?: w
        val issues = ArrayList<Issue>()
        val bad = HashSet<Int>()
        var sure = false
        val cells = a.cells.toMutableList()

        // Kendini düzeltme: "eine… ein Paket" → yalnız son söylenen sayılır.
        cells.removeAll { c ->
            c.op == Op.INS && cells.any { it.op == Op.MATCH && it.h in c.h + 1..c.h + 3 && related(a.target[it.t], a.heard[c.h]) }
        }
        // Yer değiştirmiş kelime: hem eksik hem fazla görünür.
        for (del in cells.filter { it.op == Op.DEL }) {
            val ins = cells.firstOrNull { it.op == Op.INS && a.heard[it.h] == a.target[del.t] } ?: continue
            cells.remove(del); cells.remove(ins); bad += ins.h; sure = true
            issues += Issue(IssueKind.WORD_ORDER, "Söz dizimi: „${show(a.target[del.t])}“ yanlış yerde. Doğrusu: „${context(a, del.t, ::show)}“", context(a, del.t, ::show))
        }
        for (c in cells.filter { it.op == Op.SUB }) {
            val want = a.target[c.t]; val got = a.heard[c.h]
            bad += c.h
            if ((conf[got] ?: 1f) >= CONFIDENT) sure = true
            issues += when {
                isArticle(want) && isArticle(got) -> {
                    val noun = a.target.drop(c.t + 1).map(::show).firstOrNull { it.first().isUpperCase() && !isArticle(GermanText.norm(it)) }
                    Issue(IssueKind.ARTICLE, "„${show(want)}“ olmalı, „$got“ değil" + if (noun != null) ": „${show(want)} $noun“." else ".", listOfNotNull(show(want), noun).joinToString(" "), got)
                }
                sameVerb(want, got) -> Issue(IssueKind.VERB_FORM, "Fiil çekimi: „${show(want)}“ olmalı, „$got“ değil.", show(want), got)
                related(want, got) -> Issue(IssueKind.ENDING, "Kelime biçimi: „${show(want)}“ olmalı, „$got“ duyuldu.", show(want), got)
                else -> Issue(IssueKind.WRONG_WORD, "„${show(want)}“ yerine „$got“ duyuldu.", show(want), got)
            }
        }
        val missing = cells.filter { it.op == Op.DEL }.map { it.t }
        // Sondaki eksikler (arada yumuşak kelimeler görünmez olabilir) = yarım kalan cümle
        val lastSpoken = cells.filter { it.op == Op.MATCH || it.op == Op.SUB }.maxOfOrNull { it.t } ?: -1
        val tail = missing.filter { it > lastSpoken }
        if (tail.size >= 2) {
            sure = true
            val rest = a.target.subList(tail.first(), a.target.size).joinToString(" ", transform = ::show)
            issues += Issue(IssueKind.UNFINISHED, "Cümle yarım kaldı. Devamı: „$rest“", rest)
        }
        for (run in groupRuns(if (tail.size >= 2) missing - tail.toSet() else missing)) {
            sure = true
            val words = run.joinToString(" ") { show(a.target[it]) }
            issues += Issue(IssueKind.MISSING, if (run.size == 1) "„$words“ kelimesi eksik." else "„$words“ bölümü eksik.", words)
        }
        for (run in groupRuns(cells.filter { it.op == Op.INS }.map { it.h })) {
            bad += run
            if (run.any { (conf[a.heard[it]] ?: 1f) >= CONFIDENT }) sure = true
            val extra = run.joinToString(" ") { a.heard[it] }
            issues += Issue(IssueKind.EXTRA, "„$extra“ fazladan duyuldu.", got = extra)
        }
        return Triple(issues, bad, issues.isNotEmpty() && !sure)
    }

    private fun context(a: Alignment, i: Int, show: (String) -> String) =
        a.target.subList(maxOf(0, i - 2), minOf(a.target.size, i + 2)).joinToString(" ", transform = show)

    private fun groupRuns(xs: List<Int>): List<List<Int>> {
        val out = ArrayList<MutableList<Int>>()
        for (x in xs.sorted()) if (out.isNotEmpty() && out.last().last() == x - 1) out.last() += x else out += mutableListOf(x)
        return out
    }

    // --- Kelime akrabalığı ---

    private val articleStems = listOf("ein", "kein", "mein", "dein", "sein", "ihr", "unser", "dies", "jed", "welch")
    private val articleEndings = setOf("", "e", "en", "em", "er", "es")
    private val definite = setOf("der", "die", "das", "den", "dem", "des")
    private fun articleStem(w: String): String? =
        if (w in definite) "d" else articleStems.firstOrNull { w.startsWith(it) && w.removePrefix(it) in articleEndings }
    private fun isArticle(w: String) = articleStem(w) != null

    private val verbs = listOf(
        "haben habe hast hat habt hatte hattest hatten hätte hätten hättest gehabt",
        "sein bin bist ist sind seid war waren warst wäre wären gewesen",
        "werden werde wirst wird werdet wurde wurden würde würden würdest worden",
        "können kann kannst könnt konnte konnten könnte könnten könntest",
        "müssen muss musst müsst musste mussten müsste müssten",
        "dürfen darf darfst dürft durfte durften dürfte dürften",
        "sollen soll sollst sollt sollte sollten solltest",
        "wollen will willst wollt wollte wollten",
        "mögen mag magst mögt mochte möchte möchten möchtest möchtet",
        "geben gebe gibst gibt gebt gab gaben gäbe", "nehmen nehme nimmst nimmt nehmt nahm nahmen genommen",
        "sprechen spreche sprichst spricht sprecht sprach sprachen gesprochen", "sehen sehe siehst sieht sah sahen gesehen",
        "helfen helfe hilfst hilft helft half geholfen", "wissen weiß weißt wisst wusste wussten gewusst",
        "fahren fahre fährst fährt fahrt fuhr gefahren", "kommen komme kommst kommt kam kamen gekommen",
        "gehen gehe gehst geht ging gingen gegangen", "heißen heiße heißt hieß", "stehen stehe stehst steht stand standen gestanden",
        "finden finde findest findet fand fanden gefunden", "bringen bringe bringst bringt brachte gebracht",
    ).map { line -> line.split(" ").map(GermanText::norm).toSet() }

    private fun sameVerb(a: String, b: String) = verbs.any { a in it && b in it }

    internal fun related(a: String, b: String): Boolean {
        if (a == b) return true
        val x = articleStem(a); val y = articleStem(b)
        // ein/kein gibi anlamı ters kelimeler akraba sayılmaz
        if (x != null && y != null) return x == y || (x in setOf("ein", "d") && y in setOf("ein", "d"))
        if (sameVerb(a, b)) return true
        val common = a.commonPrefixWith(b).length
        val longest = maxOf(a.length, b.length)
        return longest >= 4 && common >= 3 && common >= longest - 3 && common >= longest / 2
    }
}
