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
)

@Serializable
data class Sentence(
    val de: String,
    val tr: String = "",
    /** 4. aşama ve serbest anlatım: Almancası gizliyken ne yapılacağını söyleyen sahne yönergesi. */
    val situation: String = "",
    val words: List<Word> = emptyList(),
    val pattern: Word? = null,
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
