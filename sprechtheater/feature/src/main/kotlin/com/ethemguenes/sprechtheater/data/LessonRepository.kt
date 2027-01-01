package com.ethemguenes.sprechtheater.data

import android.content.res.AssetManager
import com.ethemguenes.sprechtheater.core.*
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.combine
import kotlinx.coroutines.flow.first
import kotlinx.coroutines.flow.flow
import kotlinx.coroutines.flow.flowOn

class LessonRepository(private val assets: AssetManager, private val dao: StudyDao) {
    private fun read(path: String) = assets.open(path).bufferedReader().use { it.readText() }
    private val builtIn: List<Lesson> by lazy {
        LessonJson.json.decodeFromString<List<String>>(read("dersler/index.json")).map { LessonJson.decode(read("dersler/$it.json")) }
    }

    /** Kullanıcının metinleri önce, hazır haftalar sonra. */
    val all: Flow<List<Lesson>> = combine(flow { emit(builtIn) }, dao.customLessons()) { ready, own ->
        own.mapNotNull { runCatching { LessonJson.decode(it.json) }.getOrNull() } + ready
    }.flowOn(Dispatchers.IO)

    suspend fun get(id: String): Lesson? = all.first().firstOrNull { it.id == id }

    suspend fun saveOwn(lessons: List<Lesson>, now: Long) =
        dao.save(lessons.mapIndexed { i, l -> CustomLessonEntity(l.id, LessonJson.encode(l), now - i) })

    suspend fun deleteOwn(id: String) { dao.deleteCustom(id); dao.deleteReviewsOf(id); dao.resetProgress(id) }
}
