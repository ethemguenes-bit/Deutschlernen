package com.ethemguenes.sprechtheater.core

enum class Day(val number: Int, val titleTr: String, val taskTr: String) {
    UNDERSTAND(1, "Anlama", "Metni oku, kelimeleri ve kalıpları tanı."),
    REPEAT(2, "Dinleme ve tekrar", "Dinle, sesini kaydet, kendini dinle."),
    MEMORIZE(3, "Ezberleme", "Gizli kelimeleri sesli tamamla."),
    REHEARSE(4, "Tiyatro provası", "Vurguyla, rolüne girerek söyle."),
    TRANSFORM(5, "Cümle dönüştürme", "Kalıbı koru, parçaları değiştir."),
    FREE(6, "Serbest anlatım", "Almancaya bakmadan kendi cümlenle anlat."),
    ROLEPLAY(7, "Gerçek hayat simülasyonu", "Karşındakiyle konuş, sürprizlere cevap ver.");

    companion object {
        fun of(number: Int) = entries.first { it.number == number }
        /** Sıradaki gün: tamamlanmamış ilk gün; hepsi bittiyse null. */
        fun next(done: Set<Int>): Day? = entries.firstOrNull { it.number !in done }
    }
}

object DailyPlan {
    val options = listOf(10, 15, 20, 30)

    /**
     * Günlük süreye göre önce kaç tekrar yapılacağı. Süre yalnız öneri içindir: dolunca
     * hiçbir şey kesilmez, ekran değişmez.
     */
    fun reviewCount(minutes: Int, due: Int): Int = minOf(due, when {
        minutes <= 10 -> 3
        minutes <= 15 -> 5
        minutes <= 20 -> 7
        else -> 12
    })
}
