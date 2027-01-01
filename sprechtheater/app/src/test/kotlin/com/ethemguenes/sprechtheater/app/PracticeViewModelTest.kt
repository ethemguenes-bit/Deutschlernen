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
    private fun PracticeViewModel.say(text: String) { g.heard = text; act(UserAction.Record); act(UserAction.Finish); until("geri bildirim") { ui.value.machine.phase == Phase.FEEDBACK }; Thread.sleep(60) }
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
}
