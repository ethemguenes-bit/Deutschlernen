package com.ethemguenes.sprechtheater.app

import android.app.Application
import android.database.sqlite.SQLiteDatabase
import androidx.test.core.app.ApplicationProvider
import androidx.test.ext.junit.runners.AndroidJUnit4
import com.ethemguenes.sprechtheater.core.*
import com.ethemguenes.sprechtheater.data.*
import kotlinx.coroutines.flow.first
import kotlinx.coroutines.runBlocking
import kotlinx.serialization.json.*
import org.junit.Assert.*
import org.junit.Test
import org.junit.runner.RunWith
import java.io.File

/** 1.0 veritabanı, dışa aktarılmış gerçek şemasından kurulur ve 2.0 ile açılır. Room açılışta şemayı ayrıca doğrular. */
@RunWith(AndroidJUnit4::class)
class MigrationTest {
    @Test fun `1,0 verisi 2,0'da eksiksiz durur`() {
        val app = ApplicationProvider.getApplicationContext<Application>()
        val schema = Json.parseToJsonElement(File("../feature/schemas/com.ethemguenes.sprechtheater.data.SprechTheaterDb/1.json").readText()).jsonObject["database"]!!.jsonObject
        val file = app.getDatabasePath("gecis.db"); file.parentFile!!.mkdirs(); file.delete()
        SQLiteDatabase.openOrCreateDatabase(file, null).use { db ->
            for (e in schema["entities"]!!.jsonArray.map { it.jsonObject }) {
                val table = e["tableName"]!!.jsonPrimitive.content
                db.execSQL(e["createSql"]!!.jsonPrimitive.content.replace("\${TABLE_NAME}", table))
                e["indices"]?.jsonArray?.forEach { db.execSQL(it.jsonObject["createSql"]!!.jsonPrimitive.content.replace("\${TABLE_NAME}", table)) }
            }
            schema["setupQueries"]!!.jsonArray.forEach { db.execSQL(it.jsonPrimitive.content) }
            db.execSQL("INSERT INTO reviews VALUES('a2-paket#0','a2-paket','Guten Tag, ich habe ein Paket für Sie.','İyi günler','2','20005','3','0','eine paket','ein Paket')")
            db.execSQL("INSERT INTO attempts(`key`,mode,good,day,at) VALUES('a2-paket#0','MEMORIZE',1,19999,5)")
            db.execSQL("INSERT INTO day_progress VALUES('a2-paket',1,19990)")
            val own = OwnText.lessons("own-7", "Mein Text", listOf("Ich komme morgen."), listOf("Yarın geliyorum."), Level.A2).single()
            db.execSQL("INSERT INTO custom_lessons VALUES(?,?,?)", arrayOf(own.id, LessonJson.encode(own), 7))
            db.execSQL("INSERT INTO recordings(title,path,millis,at) VALUES('Guten Tag','/x.wav',1500,9)")
            db.execSQL("INSERT INTO study_time VALUES(19999,640)")
            db.version = 1
        }
        val db = SprechTheaterDb.open(app, "gecis.db")
        runBlocking {
            val dao = db.dao()
            val r = dao.reviews().first().single(); assertEquals(listOf("a2-paket#0", 2, 20005L, 3, "ein Paket"), listOf(r.key, r.stage, r.dueDay, r.errors, r.lastNote))
            val a = dao.attemptsSince(0).first().single(); assertTrue(a.good); assertFalse(a.self); assertEquals("MEMORIZE", a.mode)
            assertEquals(1, dao.progress().first().single().number)
            val rec = dao.allRecordings().single(); assertEquals("/x.wav", rec.path); assertEquals("", rec.key)
            assertEquals(640L, dao.studyTime().first().single().seconds)
            val lessons = LessonRepository(app.assets, dao); assertEquals("Ich komme morgen.", lessons.own.first().single().sentences.single().de); assertNotNull(lessons.get("own-7"))
            assertTrue(dao.mistakes().first().isEmpty())
        }
        db.close()
    }

    @Test fun `ilk 19 metnin kimligi ve cumleleri degismedi`() {
        val app = ApplicationProvider.getApplicationContext<Application>(); val g = FakeGraph(app)
        val ids = Json.parseToJsonElement(app.assets.open("dersler/index.json").reader().readText()).jsonArray.map { it.jsonPrimitive.content }
        assertEquals(19, ids.size)
        runBlocking { ids.forEach { id ->
            val before = LessonJson.decode(app.assets.open("dersler/$id.json").reader().readText()); val now = g.lessons.get(id)!!
            assertEquals(id, before.sentences, now.sentences); assertEquals(before.titleDe, now.titleDe); assertTrue(now.rolePlay.turns.containsAll(before.rolePlay.turns))
        } }
        g.db.close()
    }
}
