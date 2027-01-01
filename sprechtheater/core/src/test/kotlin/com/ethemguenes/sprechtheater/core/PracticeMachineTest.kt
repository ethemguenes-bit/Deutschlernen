package com.ethemguenes.sprechtheater.core

import org.junit.Assert.*
import org.junit.Test
import kotlin.random.Random

/** Temel çalışma prensibi: uygulama araya girmez, kendiliğinden ilerlemez. */
class PracticeMachineTest {
    private fun run(vararg events: PracticeEvent, from: PracticeState = PracticeState(size = 5)): Pair<PracticeState, List<Effect>> {
        var s = from; val fx = ArrayList<Effect>()
        for (e in events) { val step = PracticeMachine.reduce(s, e); s = step.state; fx += step.effects }
        return s to fx
    }
    private val ok = Evaluation(Verdict.CORRECT)

    @Test fun `uzun sessizlik hicbir seyi degistirmez`() {
        val (before, _) = run(UserAction.Record)
        for (ms in listOf(1_000L, 15_000L, 120_000L, 3_600_000L)) {
            val step = PracticeMachine.reduce(before, SystemEvent.Silence(ms))
            assertEquals(before, step.state)
            assertTrue(step.effects.isEmpty())
        }
    }

    @Test fun `bitirdim denmeden degerlendirme yok`() {
        val (s, fx) = run(UserAction.Record, SystemEvent.Silence(60_000), UserAction.Pause, UserAction.Record, SystemEvent.Silence(60_000))
        assertEquals(Phase.RECORDING, s.phase)
        assertTrue(fx.none { it is Effect.Evaluate })
        val (done, fx2) = run(UserAction.Finish, from = s)
        assertEquals(Phase.EVALUATING, done.phase)
        assertEquals(listOf(Effect.CloseMic, Effect.Evaluate(1)), fx2)
    }

    @Test fun `duraklatip devam etmek ayni kayda ekler`() {
        val (_, fx) = run(UserAction.Record, UserAction.Pause, UserAction.Record)
        assertEquals(listOf(Effect.OpenMic, Effect.CloseMic, Effect.OpenMic), fx)
        assertFalse(Effect.DiscardAudio in fx)
    }

    @Test fun `seslendirme baslamadan once mikrofon kapanir ve kendiliginden acilmaz`() {
        val (s, fx) = run(UserAction.Record, UserAction.Listen(1f), SystemEvent.SoundEnded)
        assertEquals(listOf(Effect.OpenMic, Effect.CloseMic, Effect.Speak(1f)), fx)
        assertEquals(Phase.PAUSED, s.phase)
    }

    @Test fun `kayit baslarken seslendirme susar`() {
        val (s, fx) = run(UserAction.Listen(0.5f), UserAction.Record)
        assertEquals(listOf(Effect.Speak(0.5f), Effect.StopSound, Effect.OpenMic), fx)
        assertFalse(s.sounding)
    }

    @Test fun `sinirsiz tekrar`() {
        var s = PracticeState(size = 3)
        repeat(100) {
            s = run(UserAction.Record, UserAction.Finish, from = s).first
            s = run(SystemEvent.EvaluationReady(s.ticket, ok), UserAction.Retry, from = s).first
            assertEquals(0, s.index); assertEquals(Phase.READY, s.phase)
        }
    }

    @Test fun `dogru sonuc bile kullanici onaylamadan ilerletmez`() {
        val (s, _) = run(UserAction.Record, UserAction.Finish, SystemEvent.EvaluationReady(1, ok), SystemEvent.Silence(99_999), SystemEvent.SoundEnded)
        assertEquals(0, s.index); assertEquals(Phase.FEEDBACK, s.phase)
        assertEquals(1, run(UserAction.Next, from = s).first.index)
    }

    @Test fun `konusurken sonraki cumleye gecilemez`() {
        val (s, fx) = run(UserAction.Record, UserAction.Next, UserAction.Previous)
        assertEquals(0, s.index); assertEquals(Phase.RECORDING, s.phase); assertEquals(listOf<Effect>(Effect.OpenMic), fx)
    }

    @Test fun `geciken eski sonuc yeni denemeye karismaz`() {
        val (s, _) = run(UserAction.Record, UserAction.Finish, UserAction.Retry, UserAction.Record, SystemEvent.EvaluationReady(1, ok))
        assertEquals(Phase.RECORDING, s.phase); assertNull(s.evaluation)
    }

    @Test fun `degerlendirme hatasinda kayit kaybolmaz`() {
        val (s, fx) = run(UserAction.Record, UserAction.Finish, SystemEvent.EvaluationFailed(1, "ağ yok"))
        assertEquals(Phase.PAUSED, s.phase); assertTrue(s.hasAudio); assertFalse(Effect.DiscardAudio in fx)
    }

    @Test fun `arka plana gecince kayit duraklar ama silinmez`() {
        val (s, fx) = run(UserAction.Record, SystemEvent.AppInBackground)
        assertEquals(Phase.PAUSED, s.phase); assertEquals(Effect.CloseMic, fx.last())
    }

    /** 200.000 rastgele olay: hiçbir sistem olayı değerlendirme, konuşma ya da geçiş başlatamaz; mikrofon ve ses birlikte açık olamaz. */
    @Test fun `rastgele olay dizilerinde kurallar bozulmaz`() {
        val random = Random(42)
        var s = PracticeState(size = 6)
        var mic = false; var sound = false
        repeat(200_000) {
            val e: PracticeEvent = when (random.nextInt(15)) {
                0 -> UserAction.Listen(0.75f); 1 -> UserAction.ListenToMyself; 2 -> UserAction.StopListening
                3, 4 -> UserAction.Record; 5 -> UserAction.Pause; 6 -> UserAction.Finish; 7 -> UserAction.Retry
                8 -> UserAction.Next; 9 -> UserAction.Previous
                10 -> SystemEvent.Silence(random.nextLong(100_000)); 11 -> SystemEvent.SoundEnded
                12 -> SystemEvent.AppInBackground
                13 -> SystemEvent.EvaluationReady(s.ticket - random.nextInt(2), ok)
                else -> if (random.nextBoolean()) SystemEvent.MicFailed("x") else SystemEvent.EvaluationFailed(s.ticket, "x")
            }
            val step = PracticeMachine.reduce(s, e)
            if (e is SystemEvent) {
                assertEquals("sistem olayı cümle değiştirdi: $e", s.index, step.state.index)
                assertTrue("sistem olayı etki başlattı: $e", step.effects.none { it is Effect.Evaluate || it is Effect.Speak || it is Effect.OpenMic || it is Effect.DiscardAudio })
                if (e is SystemEvent.SoundEnded) sound = false
            }
            if (Effect.Evaluate(step.state.ticket) in step.effects) assertEquals(UserAction.Finish, e)
            if (step.state.index != s.index) assertTrue(e == UserAction.Next || e == UserAction.Previous)
            for (fx in step.effects) when (fx) {
                Effect.OpenMic -> { assertFalse("ses çalarken mikrofon açıldı", sound); mic = true }
                Effect.CloseMic -> mic = false
                is Effect.Speak, Effect.PlayRecording -> { assertFalse("mikrofon açıkken ses çalındı", mic); sound = true }
                Effect.StopSound -> sound = false
                else -> Unit
            }
            assertEquals(mic, step.state.micOpen); assertEquals(sound, step.state.sounding)
            s = if (step.state.finished) { mic = false; sound = false; PracticeState(size = 6) } else step.state
        }
    }
}
