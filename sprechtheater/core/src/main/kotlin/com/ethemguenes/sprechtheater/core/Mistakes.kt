package com.ethemguenes.sprechtheater.core

/** Hata defterinde saklanan beş tür. */
enum class MistakeKind(val titleTr: String, val lessonTr: String, val tipTr: String) {
    ARTICLE("Artikel", "Artikeller", "Kelimeyi artikeliyle tek parça öğren: „das Paket“. Akkusativde yalnız eril değişir: der → den, ein → einen. Dativde der/das → dem, die → der."),
    VERB_FORM("Fiil çekimi", "Fiil çekimi", "Özneye bak: ich -e, du -st, er/sie/es -t, wir/Sie -en. Bazı fiillerde du ve er/sie biçiminde ünlü değişir: du sprichst, er fährt."),
    WORD_ORDER("Kelime sırası", "Söz dizimi", "Ana cümlede çekimli fiil ikinci sıradadır: „Heute komme ich später.“ weil, dass, wenn ile başlayan yan cümlede fiil sona gider."),
    MISSING("Eksik kelime", "Eksik kelimeler", "Küçük kelimeler (zu, es, für, mit) hızlı konuşurken düşer. Cümleyi önce yavaş ve öbek öbek söyle, sonra hızlandır."),
    WRONG_WORD("Yanlış kelime", "Kelime seçimi", "Kelimeyi tek başına değil, içinde geçtiği öbekle tekrar et. Söyleyişi benzeyen kelimelerde kaydını dinle: belki kelime değil, ses farklıydı.");

    companion object {
        fun of(kind: IssueKind): MistakeKind? = when (kind) {
            IssueKind.ARTICLE -> ARTICLE
            IssueKind.VERB_FORM -> VERB_FORM
            IssueKind.WORD_ORDER -> WORD_ORDER
            IssueKind.MISSING, IssueKind.UNFINISHED -> MISSING
            IssueKind.WRONG_WORD, IssueKind.ENDING, IssueKind.EXTRA -> WRONG_WORD
            // Yapay zekânın serbest açıklaması türe ayrılamaz; yanlış sınıflandırmaktansa sayılmaz.
            IssueKind.AI -> null
        }
    }
}

/** Kaydedilmiş bir hata; aynı cümledeki aynı hata tek kayıttır, [count] artar. */
data class MistakeNote(val kind: MistakeKind, val key: String, val de: String, val tr: String, val want: String, val got: String, val count: Int, val day: Long)

data class MiniLesson(val kind: MistakeKind, val total: Int, val items: List<MistakeNote>)

object MiniLessons {
    /** Bir tür, kişiye özel ders olmak için en az bu kadar tekrarlanmış olmalı. */
    const val MIN = 3
    private const val SIZE = 6

    fun from(notes: List<MistakeNote>): List<MiniLesson> = notes.groupBy { it.kind }
        .map { (k, n) -> MiniLesson(k, n.sumOf { it.count }, n.sortedWith(compareByDescending<MistakeNote> { it.count }.thenByDescending { it.day }).distinctBy { it.de }.take(SIZE)) }
        .filter { it.total >= MIN }.sortedByDescending { it.total }
}

/** Üç başarı ayrı ölçülür; birbirine karıştırılmaz. */
enum class Skill(val titleTr: String, val aboutTr: String) {
    MEMORY("Ezber", "Ezber ve tekrar çalışmalarında doğru söylenen"),
    FREE("Serbest konuşma", "Serbest anlatım, diyalog ve beklenmedik sorularda başarılı olan"),
    LISTENING("Dinlediğini anlama", "Duyduğun sözün anlamını doğru seçme"),
}
