package com.ethemguenes.sprechtheater.core

import kotlinx.serialization.Serializable

/** Vosk'un JSON sonucunu okur. */
object VoskResult {
    @Serializable private data class W(val word: String, val conf: Float = 1f)
    @Serializable private data class R(val result: List<W> = emptyList())
    fun words(json: String): List<HeardWord> = LessonJson.json.decodeFromString<R>(json).result.map { HeardWord(it.word, it.conf) }
}
