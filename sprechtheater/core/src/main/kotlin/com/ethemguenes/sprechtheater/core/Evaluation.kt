package com.ethemguenes.sprechtheater.core

enum class Verdict {
    CORRECT,
    /** Ezber metninden farklı ama doğru. */
    CORRECT_OTHER_WORDS,
    NEEDS_WORK,
    /** Metinden belirgin biçimde farklı ya da tanıma belirsiz: uygulama yanlış demez, kararı kullanıcıya bırakır. */
    UNSURE,
    /** Transkripsiyon kapalı ya da karşılaştırılacak metin yok. */
    SELF_CHECK,
    NOTHING_HEARD,
}

enum class IssueKind { UNFINISHED, WORD_ORDER, WRONG_WORD, ARTICLE, VERB_FORM, ENDING, MISSING, EXTRA, AI }

data class Issue(val kind: IssueKind, val explanationTr: String, val want: String = "", val got: String = "")

data class HeardWord(val text: String, val confidence: Float = 1f)

data class Marked(val text: String, val wrong: Boolean)

data class Evaluation(
    val verdict: Verdict,
    val heard: String = "",
    /** Duyulan metin; metinden ayrılan kelimeler işaretli. */
    val heardMarked: List<Marked> = emptyList(),
    val issues: List<Issue> = emptyList(),
    val moreIssues: Int = 0,
    /** Karşılaştırmanın yapıldığı cümle (hedef ya da alternatiflerden en yakını). */
    val reference: String = "",
    val noteTr: String = "",
    val replyDe: String = "",
    val replyTr: String = "",
) {
    init {
        require(issues.size <= MAX_ISSUES) { "Bir değerlendirmede en fazla $MAX_ISSUES hata açıklanır" }
    }

    companion object { const val MAX_ISSUES = 2 }
}
