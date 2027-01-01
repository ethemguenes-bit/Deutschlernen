package com.ethemguenes.sprechtheater.core

import kotlinx.serialization.Serializable
import kotlinx.serialization.encodeToString
import kotlinx.serialization.json.Json

enum class Level { A1, A2, B1, B2, C1 }

/** Bir haftalık metin. Dosya biçimi: feature/src/main/assets/dersler/README.md */
@Serializable
data class Lesson(
    val id: String,
    val topic: String,
    val level: Level,
    val titleDe: String,
    val titleTr: String,
    val scenarioTr: String,
    val sentences: List<Sentence>,
    val rolePlay: RolePlay,
    val freeTasks: List<String> = emptyList(),
    val custom: Boolean = false,
    /** Kullanıcı metinlerinde çeviri ve analizin nereden geldiği. */
    val note: String? = null,
    /** Dosya biçimi: 1 = ilk sürüm (diyalogsuz), 2 = diyaloglu sahne. Eski dosyalar olduğu gibi okunur. */
    val schema: Int = 1,
    val category: String = "",
    val goalTr: String = "",
    /** Meslek paketleri, bkz. [Pack]. */
    val packs: List<String> = emptyList(),
    val grammar: List<String> = emptyList(),
    val imagePrompt: String = "",
    val dialogue: List<Line> = emptyList(),
    val branches: List<Branch> = emptyList(),
)

/** Diyalogdaki bir söz. [who]: "P" partner, "S" kullanıcı. */
@Serializable
data class Line(
    val who: String,
    val de: String,
    val tr: String,
    val alternatives: List<String> = emptyList(),
    /** Bu söz ezber cümlesiyse sırası. */
    val sentence: Int? = null,
    /** Bu sözde konuşma ayrılabiliyorsa ana yolun Türkçe adı. */
    val choiceTr: String = "",
) { val mine get() = who == "S" }

/** [at] sırasındaki kullanıcı sözünün yerine söylenebilecek başka söz ve ardından gelen konuşma. */
@Serializable
data class Branch(
    val at: Int,
    val choiceTr: String,
    val de: String,
    val tr: String,
    val alternatives: List<String> = emptyList(),
    val lines: List<Line> = emptyList(),
    /** Daldan sonra ana diyaloğun hangi sözünden sürüleceği; null ise konuşma biter. */
    val back: Int? = null,
)

enum class Category(val id: String, val titleTr: String) {
    ALLTAG("alltag", "Günlük yaşam"), ARBEIT("arbeit", "İş hayatı"), EINKAUFEN("einkaufen", "Alışveriş"), GESUNDHEIT("gesundheit", "Sağlık"),
    BEHOERDE("behoerde", "Resmî kurumlar"), TELEFON("telefon", "Telefon"), WOHNEN("wohnen", "Ev ve komşuluk"), VERKEHR("verkehr", "Ulaşım ve araç"),
    SOZIALES("soziales", "Sosyal ilişkiler"), PROBLEME("probleme", "Sorun çözme");
    companion object { fun of(id: String) = entries.firstOrNull { it.id == id } }
}

enum class Pack(val id: String, val titleTr: String) {
    LOGISTIK("logistik", "Lojistik ve depo"), PAKET("paket", "Paket dağıtımı"), PFLEGE("pflege", "Sağlık ve bakım"),
    HANDEL("handel", "Perakende"), GASTRO("gastro", "Gastronomi"), PRODUKTION("produktion", "Üretim");
    companion object { fun of(id: String) = entries.firstOrNull { it.id == id } }
}

/** Liste ekranları için özet; 250 sahnenin tamamı açılışta okunmaz. */
@Serializable
data class LessonInfo(
    val id: String, val titleDe: String, val titleTr: String, val topic: String, val level: Level, val category: String = "",
    val packs: List<String> = emptyList(), val sentences: Int = 0, val lines: Int = 0, val custom: Boolean = false,
)

fun Lesson.info() = LessonInfo(id, titleDe, titleTr, topic, level, category, packs, sentences.size, dialogue.size, custom)

@Serializable
data class Sentence(
    val de: String,
    val tr: String = "",
    /** 4. aşama ve serbest anlatım: Almancası gizliyken ne yapılacağını söyleyen sahne yönergesi. */
    val situation: String = "",
    val words: List<Word> = emptyList(),
    val pattern: Word? = null,
    /** Kalıp kütüphanesindeki karşılığı, varsa. */
    val patternId: String = "",
    val alternatives: List<String> = emptyList(),
    /** Vurgulanacak kelimeler (cümlede geçtiği gibi). */
    val stress: List<String> = emptyList(),
    val tip: String = "",
    /** Kişiye göre değişen bölümler (ad, adres): yerine söylenen her şey kabul edilir. */
    val slots: List<String> = emptyList(),
    val transforms: List<Transform> = emptyList(),
)

@Serializable
data class Word(val de: String, val tr: String)

@Serializable
data class Transform(val askTr: String, val de: String, val accept: List<String> = emptyList())

@Serializable
data class RolePlay(
    val partnerRole: String = "",
    val userRole: String = "",
    val introTr: String = "",
    val turns: List<Turn> = emptyList(),
)

@Serializable
data class Turn(val de: String, val tr: String, val ideas: List<String> = emptyList(), val surprise: Boolean = false)

object LessonJson {
    val json = Json { ignoreUnknownKeys = true; encodeDefaults = false; prettyPrint = true }
    fun decode(text: String): Lesson = json.decodeFromString(text)
    fun encode(lesson: Lesson): String = json.encodeToString(lesson)
}

/** Tekrar ve hata defteri kayıtlarının kalıcı anahtarı. */
fun sentenceKey(lessonId: String, index: Int) = "$lessonId#$index"
