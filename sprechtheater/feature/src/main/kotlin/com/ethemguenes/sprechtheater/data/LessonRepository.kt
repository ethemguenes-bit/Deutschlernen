package com.ethemguenes.sprechtheater.data

import android.content.res.AssetManager
import android.util.LruCache
import com.ethemguenes.sprechtheater.core.*
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.combine
import kotlinx.coroutines.flow.flow
import kotlinx.coroutines.flow.flowOn
import kotlinx.coroutines.withContext
import kotlinx.serialization.json.JsonObject
import kotlinx.serialization.json.decodeFromJsonElement
import kotlinx.serialization.json.jsonObject

/** Sahneler tek tek dosyadadır; listeler yalnız kataloğu okur, sahnenin kendisi açılınca yüklenir. */
class LessonRepository(private val assets: AssetManager, private val dao: StudyDao) {
    private fun read(path: String) = assets.open(path).bufferedReader().use { it.readText() }
    private val firstWeeks: Set<String> by lazy { LessonJson.json.decodeFromString<Set<String>>(read("dersler/index.json")) }
    private val catalog: List<LessonInfo> by lazy { LessonJson.json.decodeFromString<List<LessonInfo>>(read("sahneler/katalog.json")) }
    private val cache = LruCache<String, Lesson>(24)
    private val library: List<SpeechPattern> by lazy { LessonJson.json.decodeFromString<List<SpeechPattern>>(read("kaliplar/kaliplar.json")) }

    /** Kullanıcının sahneleri önce, hazır sahneler sonra. */
    val infos: Flow<List<LessonInfo>> = combine(flow { emit(catalog) }, dao.customLessons()) { ready, own -> own.mapNotNull { it.lesson()?.info() } + ready }.flowOn(Dispatchers.IO)
    val own: Flow<List<Lesson>> = combine(flow { emit(Unit) }, dao.customLessons()) { _, own -> own.mapNotNull { it.lesson() } }.flowOn(Dispatchers.IO)

    private fun CustomLessonEntity.lesson() = runCatching { LessonJson.decode(json) }.getOrNull()

    suspend fun get(id: String): Lesson? = withContext(Dispatchers.IO) {
        dao.customLesson(id)?.lesson() ?: cache.get(id) ?: builtIn(id)?.also { cache.put(id, it) }
    }

    /** İlk sürümün metinleri değişmedi (kimlik ve cümle sırası ilerlemenin anahtarıdır); diyalogları ek dosyadan gelir. */
    private fun builtIn(id: String): Lesson? = when {
        id in firstWeeks -> {
            val base = LessonJson.json.parseToJsonElement(read("dersler/$id.json")).jsonObject
            val extra = runCatching { LessonJson.json.parseToJsonElement(read("sahneler/$id.ek.json")).jsonObject }.getOrDefault(JsonObject(emptyMap()))
            LessonJson.json.decodeFromJsonElement<Lesson>(JsonObject(base + extra))
        }
        catalog.any { it.id == id } -> LessonJson.decode(read("sahneler/$id.json"))
        else -> null
    }

    suspend fun patterns(): List<SpeechPattern> = withContext(Dispatchers.IO) { library }
    suspend fun pattern(id: String): SpeechPattern? = patterns().firstOrNull { it.id == id }

    suspend fun saveOwn(lessons: List<Lesson>, now: Long) =
        dao.save(lessons.mapIndexed { i, l -> CustomLessonEntity(l.id, LessonJson.encode(l), now - i) })

    /** Düzenlenmiş sahneyi aynı kimlikle kaydeder; tekrar kartları cümlesini izler, silinen cümlenin kartı da kaybolmaz. */
    suspend fun replaceOwn(old: Lesson, new: Lesson) {
        val at = dao.customLesson(old.id)?.createdAt ?: return
        dao.save(listOf(CustomLessonEntity(new.id, LessonJson.encode(new), at)))
        val cards = dao.reviewsOf(old.id)
        dao.moveReviews(cards, cards.map { r ->
            val rest = r.key.substringAfterLast('#'); val i = rest.substringBefore('/').toIntOrNull()
            val to = i?.let { old.sentences.getOrNull(it) }?.let { s -> new.sentences.indexOfFirst { it.de == s.de } } ?: -1
            r.copy(key = if (to >= 0) "${old.id}#$to" + rest.drop(rest.substringBefore('/').length) else "${old.id}#eski-${Integer.toHexString(r.de.hashCode())}")
        })
    }

    suspend fun deleteOwn(id: String) { dao.deleteCustom(id); dao.deleteReviewsOf(id); dao.deleteMistakesOf(id); dao.resetProgress(id) }
}
