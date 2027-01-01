package com.ethemguenes.sprechtheater.app

import android.app.Application
import androidx.test.core.app.ApplicationProvider
import androidx.test.ext.junit.runners.AndroidJUnit4
import com.ethemguenes.sprechtheater.*
import com.ethemguenes.sprechtheater.core.*
import com.ethemguenes.sprechtheater.data.Checker
import com.ethemguenes.sprechtheater.providers.ProviderException
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.flow.first
import kotlinx.coroutines.Job
import kotlinx.coroutines.runBlocking
import kotlinx.coroutines.test.resetMain
import kotlinx.coroutines.test.setMain
import org.junit.*
import org.junit.Assert.*
import org.junit.runner.RunWith

@OptIn(kotlinx.coroutines.ExperimentalCoroutinesApi::class)
@RunWith(AndroidJUnit4::class)
class PracticeViewModelTest {
    private lateinit var g: FakeGraph
    @Before fun setUp() { Dispatchers.setMain(Dispatchers.Unconfined); g = FakeGraph(ApplicationProvider.getApplicationContext<Application>()) }
    @After fun tearDown() { g.db.close(); g.recordingsDir.deleteRecursively(); Dispatchers.resetMain() }

    private fun until(what: String, ok: () -> Boolean) { val end = System.currentTimeMillis() + 10_000; while (!ok()) { if (System.currentTimeMillis() > end) fail("olmadı: $what, ${g.log}"); Thread.sleep(5) } }
    private fun vm(mode: Mode, lesson: String? = "a2-paket") = PracticeViewModel(g, mode, lesson).also { v -> until("yükleme") { !v.ui.value.loading } }
    /** Sonuç ekrana veritabanından önce gelir; sabit süre beklemek yüklü bilgisayarda yetmez. */
    private val job = PracticeViewModel::class.java.getDeclaredField("evaluation").apply { isAccessible = true }
    private fun PracticeViewModel.say(text: String) { g.heard = text; act(UserAction.Record); act(UserAction.Finish); until("geri bildirim") { ui.value.machine.phase == Phase.FEEDBACK }; until("kaydetme") { (job.get(this) as Job?)?.isActive != true } }
    private fun reviews() = runBlocking { g.dao.reviews().first() }

    @Test fun `on dakikalik sessizlikte uygulama ne konusur ne ilerler`() {
        val v = vm(Mode.REPEAT); v.act(UserAction.Record)
        for (s in 1..600) g.mic.silence(s * 1000L)
        assertEquals(listOf("mikrofon açık"), g.log); assertEquals(Phase.RECORDING, v.ui.value.machine.phase); assertEquals(0, v.ui.value.machine.index)
        v.act(UserAction.Finish); assertEquals(listOf("mikrofon açık", "mikrofon kapalı", "transkripsiyon"), g.log)
    }
    @Test fun `yanlis cumle deftere yazilir, ertesi gun tekrar gelir ve araliklar uzar`() {
        vm(Mode.MEMORIZE).say("guten tag ich habe eine paket für sie")
        val r = reviews().single(); assertEquals("a2-paket#0", r.key); assertEquals(g.day + 1, r.dueDay); assertEquals(1, r.errors); assertTrue("ein Paket" in r.lastNote)
        assertTrue(vm(Mode.REVIEW, null).ui.value.items.isEmpty())
        for (next in listOf(3L, 7L, 14L, 30L)) {
            g.day = reviews().single().dueDay
            val v = vm(Mode.REVIEW, null); assertEquals(1, v.ui.value.items.size); v.say("guten tag ich habe ein paket für sie")
            assertEquals(g.day + next, reviews().single().dueDay)
        }
    }
    @Test fun `ses tanima yanildi denince kayit geri alinir`() {
        val v = vm(Mode.MEMORIZE); v.say("guten tag ich habe eine paket für sie"); assertEquals(1, reviews().size)
        v.wasCorrect(); until("geri alma") { reviews().isEmpty() }; assertEquals(1, v.ui.value.good); assertEquals(0, v.ui.value.toRepeat)
    }
    @Test fun `dogru cumle ilerletmez, onay bekler`() {
        val v = vm(Mode.MEMORIZE); v.say("guten tag ich habe ein paket für sie")
        assertEquals(Verdict.CORRECT, v.ui.value.machine.evaluation!!.verdict); Thread.sleep(200)
        assertEquals(0, v.ui.value.machine.index); v.act(UserAction.Next); assertEquals(1, v.ui.value.machine.index); assertTrue(g.log.none { it.startsWith("ses") })
    }
    @Test fun `dinle dugmesi kaydi duraklatir`() {
        val v = vm(Mode.REPEAT); v.act(UserAction.Record); v.act(UserAction.Listen(0.75f))
        assertEquals(listOf("mikrofon açık", "mikrofon kapalı", "ses:0.75:Guten Tag, ich habe ein Paket für Sie."), g.log)
        g.voice.done(); assertEquals(Phase.PAUSED, v.ui.value.machine.phase)
        val before = v.ui.value.recordedMillis; v.act(UserAction.Record); v.act(UserAction.Pause); assertTrue(v.ui.value.recordedMillis > before)
    }
    @Test fun `servis hatasinda kayit durur ve yeniden denenebilir`() {
        g.failTranscription = ProviderException("ağ yok"); val v = vm(Mode.REPEAT); v.act(UserAction.Record); v.act(UserAction.Finish)
        until("hata") { v.ui.value.machine.error == "ağ yok" }; assertEquals(Phase.PAUSED, v.ui.value.machine.phase); assertTrue(g.takeFile.exists())
        g.failTranscription = null; g.heard = "x"; v.act(UserAction.Finish); until("ikinci") { v.ui.value.machine.phase == Phase.FEEDBACK }
    }
    @Test fun `onay verilmeden ses gonderilmez`() {
        g.settings.update { it.copy(checker = Checker.CLOUD) }
        val v = vm(Mode.REPEAT); v.act(UserAction.Record); v.act(UserAction.Finish)
        assertEquals(Consent.AUDIO, v.ui.value.consent); assertFalse("transkripsiyon" in g.log)
        v.answerConsent(false); assertEquals(Phase.PAUSED, v.ui.value.machine.phase); assertFalse(g.settings.value.audioConsent)
    }
    @Test fun `ses tanimasiz calisma, karar kullanicida`() {
        g.settings.update { it.copy(checker = Checker.SELF) }
        val v = vm(Mode.FREE); v.say(""); assertFalse("transkripsiyon" in g.log); assertTrue(reviews().isEmpty())
        v.judge(Recall.WRONG); until("defter") { reviews().size == 1 }
    }
    @Test fun `serbest anlatim bitince hafta tekrara girer`() {
        val v = vm(Mode.FREE); repeat(5) { v.act(UserAction.Next) }; assertTrue(v.ui.value.machine.finished)
        until("tekrar") { reviews().size == 5 }; assertTrue(reviews().all { it.dueDay == g.day + 1 && it.errors == 0 })
        assertEquals(6, runBlocking { g.dao.progress().first() }.single().number)
    }
    @Test fun `partner yalniz kullanici devam edince konusur, her seferinde tek soru`() {
        val v = vm(Mode.ROLEPLAY); assertTrue(g.log.isEmpty())
        v.say("guten tag ich habe ein paket für sie"); assertTrue(g.log.none { it.startsWith("ses") })
        v.act(UserAction.Next); val line = g.log.last(); assertTrue(line, line.startsWith("ses:1.0:")); assertEquals(1, OneQuestion.count(line))
    }
    @Test fun `donusturme eski cumleyi degil yenisini ister`() {
        val v = vm(Mode.TRANSFORM); v.say("ich habe einen brief für sie"); assertEquals(Verdict.CORRECT, v.ui.value.machine.evaluation!!.verdict)
        v.act(UserAction.Next); v.say("ich habe ein nachricht für sie"); assertEquals(listOf(IssueKind.ARTICLE), v.ui.value.machine.evaluation!!.issues.map { it.kind })
    }
    @Test fun `kayit saklama ayari`() {
        vm(Mode.REPEAT).say("x"); assertEquals(1, runBlocking { g.dao.allRecordings() }.size); assertEquals(1, g.recordingsDir.list()!!.size)
        g.settings.update { it.copy(keepRecordings = false) }; vm(Mode.REPEAT).say("x"); assertEquals(1, runBlocking { g.dao.allRecordings() }.size)
    }

    // --- 2.0 çalışma biçimleri ---
    private fun mistakes() = runBlocking { g.dao.mistakes().first() }
    private fun attempts() = runBlocking { g.dao.attemptsSince(0).first() }

    @Test fun `parcali ve geriye dogru ezber cumlenin tamaminda biter, ara adim sayilmaz`() {
        for (mode in listOf(Mode.CHUNKS, Mode.BACKWARD)) {
            val v = vm(mode, "al-baecker"); val items = v.ui.value.items; val de = "Guten Morgen, ich hätte gern vier Brötchen."
            val first = items.takeWhile { it.key == "al-baecker#0" }; assertTrue(first.size > 1); assertTrue(first.dropLast(1).all { it.step }); assertEquals(de, first.last().de); assertFalse(first.last().step)
            assertTrue(if (mode == Mode.CHUNKS) de.startsWith(first[0].de) else de.endsWith(first[0].de))
            val before = attempts().size; v.say("ganz falsch"); assertEquals(before, attempts().size); assertTrue(reviews().isEmpty()); assertEquals(0, v.ui.value.toRepeat)
        }
    }
    @Test fun `kademeli gizleme artar, yalniz son kademe sayilir`() {
        val v = vm(Mode.HIDE, "al-baecker"); assertEquals(Fading.shares, v.ui.value.items.take(4).map { it.share }); assertEquals(listOf(true, true, true, false), v.ui.value.items.take(4).map { it.step })
    }
    @Test fun `golgeleme sirasinda mikrofon kapali kalir`() {
        val v = vm(Mode.SHADOW); v.act(UserAction.Listen(0.75f)); assertFalse(g.mic.isOpen); v.act(UserAction.Record); assertEquals("mikrofon açık", g.log.last()); assertTrue("sus" in g.log)
    }
    @Test fun `turkceden almancaya cevap gizliyken dinlenemez`() {
        val v = vm(Mode.TR2DE); assertEquals("", v.ui.value.sound); v.reveal(true); assertEquals(v.ui.value.item!!.de, v.ui.value.sound)
    }
    @Test fun `rol degistirmede kullanici partnerin sozlerini soyler`() {
        val v = vm(Mode.SWAP, "al-baecker"); val i = v.ui.value.items; assertEquals("Guten Morgen! Was darf es sein?", i[0].de); assertEquals("", i[0].given); assertTrue(i[1].given.contains("vier Brötchen")); assertTrue(i.all { it.key == null })
        v.say("guten morgen was darf es sein"); assertEquals(Verdict.CORRECT, v.ui.value.machine.evaluation!!.verdict); assertTrue(reviews().isEmpty())
    }
    @Test fun `dalda soylenen cevap konusmanin yonunu degistirir`() {
        val v = vm(Mode.BRANCH, "al-baecker"); v.act(UserAction.Next); assertEquals(2, v.ui.value.item!!.choices.size)
        v.say("ja einen kaffee zum mitnehmen bitte"); until("dal") { v.ui.value.chosen == 1 }; v.act(UserAction.Next); assertEquals("Mit Milch und Zucker?", v.ui.value.item!!.given)
    }
    @Test fun `anlasilmayan dalda uygulama yol secmez, kullanici secer`() {
        val v = vm(Mode.BRANCH, "al-baecker"); v.act(UserAction.Next); v.say("das wetter ist schön"); assertNull(v.ui.value.chosen); assertEquals(Verdict.SELF_CHECK, v.ui.value.machine.evaluation!!.verdict)
        v.choose(1); assertEquals("Mit Milch und Zucker?", v.ui.value.items[2].given); v.choose(0); assertEquals("Geschnitten oder am Stück?", v.ui.value.items[2].given)
    }
    @Test fun `diyalogda baska bir cevap yanlis sayilmaz`() {
        val v = vm(Mode.ROLEPLAY, "al-baecker"); v.say("hallo haben sie heute auch kuchen da"); assertEquals(Verdict.SELF_CHECK, v.ui.value.machine.evaluation!!.verdict); assertTrue(attempts().isEmpty())
        v.judge(Recall.GOOD); until("karar") { attempts().size == 1 }; assertTrue(attempts().single().let { it.self && it.good })
    }
    @Test fun `beklenmedik sorular baska sahnelerden de gelir`() {
        val v = vm(Mode.SURPRISE, "al-baecker"); assertTrue(v.ui.value.items.size >= 4); assertEquals("al-baecker", v.ui.value.items[0].lessonId); assertTrue(v.ui.value.items.any { it.lessonId != "al-baecker" }); assertTrue(v.ui.value.items.all { it.given.isNotBlank() && it.de.isNotBlank() })
        assertTrue(vm(Mode.SURPRISE, "-").ui.value.items.isNotEmpty())
    }
    @Test fun `hata turune gore saklanir, uc tekrarda mini ders olur ve dogru soyledikce azalir`() {
        repeat(3) { vm(Mode.MEMORIZE).say("guten tag ich habe eine paket für sie") }
        val m = mistakes().single(); assertEquals(listOf("ARTICLE", 3, "a2-paket#0"), listOf(m.kind, m.count, m.key)); assertEquals(MistakeKind.ARTICLE, MiniLessons.from(listOf(m.note!!)).single().kind)
        val due = reviews().single().dueDay
        val v = vm(Mode.MINI, "ARTICLE"); assertTrue(v.ui.value.item!!.gap.isNotEmpty()); v.say("guten tag ich habe ein paket für sie"); until("azalma") { mistakes().single().count == 1 }; assertEquals(due, reviews().single().dueDay)
        vm(Mode.MINI, "ARTICLE").ui.value.let { assertTrue("artık yeterli tekrar yok", it.items.isEmpty()) }
    }
    @Test fun `ses tanima yanildi denince hata turu de geri alinir`() {
        val v = vm(Mode.MEMORIZE); v.say("guten tag ich habe eine paket für sie"); assertEquals(1, mistakes().size); v.wasCorrect(); until("geri alma") { mistakes().isEmpty() }
    }
    @Test fun `kalip calismasi ve kurulan cumle`() {
        val id = runBlocking { g.lessons.patterns() }.first().id; assertEquals(5, vm(Mode.PATTERN, id).ui.value.items.size)
        g.built = PracticeItem("kalip/x/1", "kalip", listOf("Ich hätte gern einen Kaffee."), "kahve"); val v = vm(Mode.PATTERN, "kurulan"); v.say("ich hätte gern einen kaffee"); assertEquals(Verdict.CORRECT, v.ui.value.machine.evaluation!!.verdict)
    }
    @Test fun `aylik istek siniri dolunca servise gidilmez`() {
        g.settings.update { it.copy(aiLimit = 1, textConsent = true) }; g.secrets.set(com.ethemguenes.sprechtheater.data.SecretName.CHAT, "x")
        g.chatReply = """{"ok":true}"""
        runBlocking { g.coach()!!.judge("a", "b", "c") }; assertEquals(1, g.chatCalls)
        val e = runCatching { runBlocking { g.coach()!!.judge("a", "b", "c") } }.exceptionOrNull(); assertTrue("$e", e is ProviderException && "sınır" in e.message!!); assertEquals(1, g.chatCalls)
        g.day += 40; runBlocking { g.coach()!!.judge("a", "b", "c") }; assertEquals(2, g.chatCalls)
    }
    @Test fun `duzenlenen sahnede tekrar karti cumlesini izler`() {
        val a = OwnScenes.build("own-1", "Test", "yer", "P", "S", Level.A2, listOf(Line("S", "Guten Tag.", "İyi günler."), Line("P", "Hallo.", "Merhaba."), Line("S", "Ich komme morgen.", "Yarın geliyorum.")))
        val b = OwnScenes.build("own-1", "Test", "yer", "P", "S", Level.A2, listOf(Line("S", "Ich komme morgen.", "Yarın geliyorum."), Line("P", "Gut.", "İyi."), Line("S", "Bis dann.", "Görüşürüz.")))
        runBlocking {
            g.lessons.saveOwn(listOf(a), 1); g.dao.addIfMissing(a.sentences.mapIndexed { i, s -> com.ethemguenes.sprechtheater.data.ReviewEntity("own-1#$i", "own-1", s.de, s.tr, i, g.day, 1, false) })
            g.lessons.replaceOwn(a, b)
        }
        val r = reviews().associateBy { it.de }; assertEquals("own-1#0", r["Ich komme morgen."]!!.key); assertEquals(1, r["Ich komme morgen."]!!.stage); assertTrue(r["Guten Tag."]!!.key.startsWith("own-1#eski-")); assertEquals(2, vm(Mode.REVIEW, null).ui.value.items.size)
    }
}
