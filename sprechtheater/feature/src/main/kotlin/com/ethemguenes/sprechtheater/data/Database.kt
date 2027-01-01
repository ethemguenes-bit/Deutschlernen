package com.ethemguenes.sprechtheater.data

import android.content.Context
import androidx.room.*
import androidx.room.migration.Migration
import androidx.sqlite.db.SupportSQLiteDatabase
import com.ethemguenes.sprechtheater.core.Card
import com.ethemguenes.sprechtheater.core.MistakeKind
import com.ethemguenes.sprechtheater.core.MistakeNote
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
    /** Kararı ses tanıma değil kullanıcı verdi. */
    @ColumnInfo(defaultValue = "0") val self: Boolean = false,
)

@Entity(tableName = "day_progress", primaryKeys = ["lessonId", "number"])
data class DayProgressEntity(val lessonId: String, val number: Int, val day: Long)

@Entity(tableName = "custom_lessons")
data class CustomLessonEntity(@PrimaryKey val id: String, val json: String, val createdAt: Long)

@Entity(tableName = "recordings")
data class RecordingEntity(
    @PrimaryKey(autoGenerate = true) val id: Long = 0,
    val title: String, val path: String, val millis: Long, val at: Long,
    /** Hangi cümle; aynı cümlenin eski ve yeni kaydı bununla karşılaştırılır. 1.0 kayıtlarında boştur. */
    @ColumnInfo(defaultValue = "''") val key: String = "",
)

@Entity(tableName = "study_time")
data class StudyTimeEntity(@PrimaryKey val day: Long, val seconds: Long)

/** Türüne göre ayrılmış hata: aynı cümlede aynı beklenen söz tek satırdır, [count] artar. */
@Entity(tableName = "mistakes", primaryKeys = ["kind", "key", "want"])
data class MistakeEntity(val kind: String, val key: String, val lessonId: String, val de: String, val tr: String, val want: String, val got: String, val count: Int, val day: Long) {
    val note get() = MistakeKind.entries.firstOrNull { it.name == kind }?.let { MistakeNote(it, key, de, tr, want, got, count, day) }
}

@Dao
interface StudyDao {
    @Query("SELECT * FROM reviews ORDER BY learned, dueDay, `key`") fun reviews(): Flow<List<ReviewEntity>>
    @Query("SELECT * FROM reviews WHERE learned = 0 AND dueDay <= :today ORDER BY dueDay, errors DESC LIMIT :limit") suspend fun due(today: Long, limit: Int): List<ReviewEntity>
    @Query("SELECT * FROM reviews WHERE `key` = :key") suspend fun review(key: String): ReviewEntity?
    @Upsert suspend fun save(review: ReviewEntity)
    @Insert(onConflict = OnConflictStrategy.IGNORE) suspend fun addIfMissing(reviews: List<ReviewEntity>)
    @Query("DELETE FROM reviews WHERE `key` = :key") suspend fun deleteReview(key: String)
    @Query("DELETE FROM reviews WHERE lessonId = :lessonId") suspend fun deleteReviewsOf(lessonId: String)

    @Query("SELECT * FROM mistakes ORDER BY count DESC, day DESC") fun mistakes(): Flow<List<MistakeEntity>>
    @Query("SELECT * FROM mistakes WHERE kind = :kind AND `key` = :key AND want = :want") suspend fun mistake(kind: String, key: String, want: String): MistakeEntity?
    @Upsert suspend fun save(mistake: MistakeEntity)
    @Delete suspend fun delete(mistake: MistakeEntity)
    /** Mini derste doğru söylenen cümlenin hatası yarıya iner; 1 ise silinir. */
    @Query("DELETE FROM mistakes WHERE kind = :kind AND `key` = :key AND count < 2") suspend fun dropSmall(kind: String, key: String)
    @Query("UPDATE mistakes SET count = count / 2 WHERE kind = :kind AND `key` = :key") suspend fun halve(kind: String, key: String)
    @Transaction suspend fun improved(kind: String, key: String) { dropSmall(kind, key); halve(kind, key) }
    @Query("SELECT * FROM reviews WHERE lessonId = :lessonId") suspend fun reviewsOf(lessonId: String): List<ReviewEntity>
    /** Düzenlenen metinde cümlelerin yeri değişince kartlar yeni anahtarına taşınır. */
    @Transaction suspend fun moveReviews(old: List<ReviewEntity>, new: List<ReviewEntity>) { old.forEach { deleteReview(it.key) }; new.forEach { save(it) } }
    @Query("DELETE FROM mistakes WHERE lessonId = :lessonId") suspend fun deleteMistakesOf(lessonId: String)

    @Insert suspend fun add(attempt: AttemptEntity): Long
    @Query("UPDATE attempts SET good = :good WHERE id = :id") suspend fun correctAttempt(id: Long, good: Boolean)
    @Query("SELECT * FROM attempts WHERE day >= :from ORDER BY at") fun attemptsSince(from: Long): Flow<List<AttemptEntity>>
    @Query("SELECT * FROM attempts WHERE day = :day") fun attemptsOn(day: Long): Flow<List<AttemptEntity>>
    @Query("SELECT COUNT(DISTINCT `key`) FROM attempts WHERE good = 1") fun spokenWell(): Flow<Int>

    @Query("SELECT * FROM day_progress") fun progress(): Flow<List<DayProgressEntity>>
    @Insert(onConflict = OnConflictStrategy.REPLACE) suspend fun complete(p: DayProgressEntity)
    @Query("DELETE FROM day_progress WHERE lessonId = :lessonId") suspend fun resetProgress(lessonId: String)

    @Query("SELECT * FROM custom_lessons ORDER BY createdAt DESC") fun customLessons(): Flow<List<CustomLessonEntity>>
    @Query("SELECT * FROM custom_lessons WHERE id = :id") suspend fun customLesson(id: String): CustomLessonEntity?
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
    entities = [ReviewEntity::class, AttemptEntity::class, DayProgressEntity::class, CustomLessonEntity::class, RecordingEntity::class, StudyTimeEntity::class, MistakeEntity::class],
    version = 2,
)
abstract class SprechTheaterDb : RoomDatabase() {
    abstract fun dao(): StudyDao
    companion object {
        /** Ad, modülü barındıran uygulamanın kendi veritabanlarıyla çakışmaz. */
        fun open(context: Context, name: String = "sprechtheater.db") = Room.databaseBuilder(context, SprechTheaterDb::class.java, name).addMigrations(from1to2).build()

        /** 1.0 → 2.0: yalnız ekleme yapar; kayıtlar, ilerleme, tekrar kartları ve kullanıcının metinleri olduğu gibi kalır. */
        val from1to2 = object : Migration(1, 2) {
            override fun migrate(db: SupportSQLiteDatabase) {
                db.execSQL("ALTER TABLE attempts ADD COLUMN self INTEGER NOT NULL DEFAULT 0")
                db.execSQL("ALTER TABLE recordings ADD COLUMN `key` TEXT NOT NULL DEFAULT ''")
                db.execSQL("CREATE TABLE IF NOT EXISTS mistakes (kind TEXT NOT NULL, `key` TEXT NOT NULL, lessonId TEXT NOT NULL, de TEXT NOT NULL, tr TEXT NOT NULL, want TEXT NOT NULL, got TEXT NOT NULL, count INTEGER NOT NULL, day INTEGER NOT NULL, PRIMARY KEY(kind, `key`, want))")
            }
        }
    }
}
