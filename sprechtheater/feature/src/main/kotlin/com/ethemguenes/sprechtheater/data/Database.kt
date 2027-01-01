package com.ethemguenes.sprechtheater.data

import android.content.Context
import androidx.room.*
import com.ethemguenes.sprechtheater.core.Card
import kotlinx.coroutines.flow.Flow

/** Hata defteri ve aralıklı tekrar kartı. [errors] > 0 ise hata defterinde görünür. */
@Entity(tableName = "reviews")
data class ReviewEntity(
    @PrimaryKey val key: String,
    val lessonId: String,
    val de: String,
    val tr: String,
    val stage: Int,
    val dueDay: Long,
    val errors: Int,
    val learned: Boolean,
    val lastHeard: String = "",
    val lastNote: String = "",
) {
    val card get() = Card(stage, dueDay, errors, learned)
    fun with(c: Card) = copy(stage = c.stage, dueDay = c.dueDay, errors = c.errors, learned = c.learned)
}

@Entity(tableName = "attempts", indices = [Index("day")])
data class AttemptEntity(
    @PrimaryKey(autoGenerate = true) val id: Long = 0,
    val key: String, val mode: String, val good: Boolean, val day: Long, val at: Long,
)

@Entity(tableName = "day_progress", primaryKeys = ["lessonId", "number"])
data class DayProgressEntity(val lessonId: String, val number: Int, val day: Long)

@Entity(tableName = "custom_lessons")
data class CustomLessonEntity(@PrimaryKey val id: String, val json: String, val createdAt: Long)

@Entity(tableName = "recordings")
data class RecordingEntity(
    @PrimaryKey(autoGenerate = true) val id: Long = 0,
    val title: String, val path: String, val millis: Long, val at: Long,
)

@Entity(tableName = "study_time")
data class StudyTimeEntity(@PrimaryKey val day: Long, val seconds: Long)

@Dao
interface StudyDao {
    @Query("SELECT * FROM reviews ORDER BY learned, dueDay, `key`") fun reviews(): Flow<List<ReviewEntity>>
    @Query("SELECT * FROM reviews WHERE learned = 0 AND dueDay <= :today ORDER BY dueDay, errors DESC LIMIT :limit") suspend fun due(today: Long, limit: Int): List<ReviewEntity>
    @Query("SELECT * FROM reviews WHERE `key` = :key") suspend fun review(key: String): ReviewEntity?
    @Upsert suspend fun save(review: ReviewEntity)
    @Insert(onConflict = OnConflictStrategy.IGNORE) suspend fun addIfMissing(reviews: List<ReviewEntity>)
    @Query("DELETE FROM reviews WHERE `key` = :key") suspend fun deleteReview(key: String)
    @Query("DELETE FROM reviews WHERE lessonId = :lessonId") suspend fun deleteReviewsOf(lessonId: String)

    @Insert suspend fun add(attempt: AttemptEntity): Long
    @Query("UPDATE attempts SET good = :good WHERE id = :id") suspend fun correctAttempt(id: Long, good: Boolean)
    @Query("SELECT * FROM attempts WHERE day >= :from ORDER BY at") fun attemptsSince(from: Long): Flow<List<AttemptEntity>>
    @Query("SELECT COUNT(DISTINCT `key`) FROM attempts WHERE good = 1") fun spokenWell(): Flow<Int>

    @Query("SELECT * FROM day_progress") fun progress(): Flow<List<DayProgressEntity>>
    @Insert(onConflict = OnConflictStrategy.REPLACE) suspend fun complete(p: DayProgressEntity)
    @Query("DELETE FROM day_progress WHERE lessonId = :lessonId") suspend fun resetProgress(lessonId: String)

    @Query("SELECT * FROM custom_lessons ORDER BY createdAt DESC") fun customLessons(): Flow<List<CustomLessonEntity>>
    @Upsert suspend fun save(lessons: List<CustomLessonEntity>)
    @Query("DELETE FROM custom_lessons WHERE id = :id") suspend fun deleteCustom(id: String)

    @Query("SELECT * FROM recordings ORDER BY at DESC") fun recordings(): Flow<List<RecordingEntity>>
    @Query("SELECT * FROM recordings") suspend fun allRecordings(): List<RecordingEntity>
    @Insert suspend fun add(recording: RecordingEntity): Long
    @Delete suspend fun delete(recording: RecordingEntity)

    @Query("SELECT * FROM study_time ORDER BY day") fun studyTime(): Flow<List<StudyTimeEntity>>
    @Query("INSERT OR IGNORE INTO study_time(day, seconds) VALUES(:day, 0)") suspend fun openStudyDay(day: Long)
    @Query("UPDATE study_time SET seconds = seconds + :seconds WHERE day = :day") suspend fun addSeconds(day: Long, seconds: Long)
    @Transaction suspend fun addStudyTime(day: Long, seconds: Long) { openStudyDay(day); addSeconds(day, seconds) }
}

@Database(
    entities = [ReviewEntity::class, AttemptEntity::class, DayProgressEntity::class, CustomLessonEntity::class, RecordingEntity::class, StudyTimeEntity::class],
    version = 1,
)
abstract class SprechTheaterDb : RoomDatabase() {
    abstract fun dao(): StudyDao
    companion object {
        /** Ad, modülü barındıran uygulamanın kendi veritabanlarıyla çakışmaz. */
        fun open(context: Context) = Room.databaseBuilder(context, SprechTheaterDb::class.java, "sprechtheater.db").build()
    }
}
