package com.ethemguenes.sprechtheater.core

/**
 * Konuşma ekranlarının tek karar noktası.
 *
 * Temel kural tür düzeyinde korunur: cümle değiştirme ve değerlendirme başlatma yalnızca [UserAction]
 * ile olur. [SystemEvent] (sessizlik, arka plana geçme, seslendirmenin bitmesi…) hiçbir zaman
 * değerlendirme başlatamaz, uygulamayı konuşturamaz ve sonraki cümleye geçiremez.
 */
enum class Phase { READY, RECORDING, PAUSED, EVALUATING, FEEDBACK }

data class PracticeState(
    val index: Int = 0,
    val size: Int = 1,
    val phase: Phase = Phase.READY,
    /** Uygulamadan ses çıkıyor mu (seslendirme ya da kaydı dinleme)? */
    val sounding: Boolean = false,
    /** Her kontrol isteğinde artar; geciken eski sonuçlar bu numarayla ayıklanır. */
    val ticket: Int = 0,
    val evaluation: Evaluation? = null,
    val error: String? = null,
    val finished: Boolean = false,
) {
    val isLast get() = index >= size - 1
    val micOpen get() = phase == Phase.RECORDING
    val hasAudio get() = phase == Phase.RECORDING || phase == Phase.PAUSED
}

sealed interface PracticeEvent

sealed interface UserAction : PracticeEvent {
    data class Listen(val rate: Float) : UserAction
    data object ListenToMyself : UserAction
    data object StopListening : UserAction
    /** Kaydı başlatır; duraklatılmışsa aynı kayda devam eder. */
    data object Record : UserAction
    data object Pause : UserAction
    /** "Bitirdim, kontrol et" */
    data object Finish : UserAction
    data object Retry : UserAction
    data object Next : UserAction
    data object Previous : UserAction
}

sealed interface SystemEvent : PracticeEvent {
    data class Silence(val millis: Long) : SystemEvent
    data object SoundEnded : SystemEvent
    data object AppInBackground : SystemEvent
    data class MicFailed(val message: String) : SystemEvent
    data class EvaluationReady(val ticket: Int, val evaluation: Evaluation) : SystemEvent
    data class EvaluationFailed(val ticket: Int, val message: String) : SystemEvent
}

sealed interface Effect {
    data object OpenMic : Effect
    data object CloseMic : Effect
    data object DiscardAudio : Effect
    data class Speak(val rate: Float) : Effect
    data object PlayRecording : Effect
    data object StopSound : Effect
    data class Evaluate(val ticket: Int) : Effect
}

data class Step(val state: PracticeState, val effects: List<Effect> = emptyList())

object PracticeMachine {

    fun reduce(s: PracticeState, event: PracticeEvent): Step = when (event) {
        is UserAction -> onUser(s, event)
        is SystemEvent -> onSystem(s, event)
    }

    private fun onUser(s: PracticeState, a: UserAction): Step {
        if (s.finished) return Step(s)
        return when (a) {
            is UserAction.Listen -> sound(s, Effect.Speak(a.rate))
            UserAction.ListenToMyself ->
                if (s.phase == Phase.PAUSED || s.phase == Phase.FEEDBACK) sound(s, Effect.PlayRecording) else Step(s)
            UserAction.StopListening ->
                if (s.sounding) Step(s.copy(sounding = false), listOf(Effect.StopSound)) else Step(s)
            UserAction.Record -> when (s.phase) {
                Phase.READY, Phase.PAUSED ->
                    Step(s.copy(phase = Phase.RECORDING, sounding = false, error = null), stopSound(s) + Effect.OpenMic)
                Phase.FEEDBACK -> Step(
                    s.copy(phase = Phase.RECORDING, sounding = false, evaluation = null, error = null),
                    stopSound(s) + Effect.DiscardAudio + Effect.OpenMic,
                )
                else -> Step(s)
            }
            UserAction.Pause ->
                if (s.micOpen) Step(s.copy(phase = Phase.PAUSED), listOf(Effect.CloseMic)) else Step(s)
            UserAction.Finish ->
                if (!s.hasAudio) Step(s) else Step(
                    s.copy(phase = Phase.EVALUATING, sounding = false, ticket = s.ticket + 1, error = null),
                    stopSound(s) + (if (s.micOpen) listOf(Effect.CloseMic) else emptyList()) + Effect.Evaluate(s.ticket + 1),
                )
            UserAction.Retry -> Step(reset(s), closeAll(s) + Effect.DiscardAudio)
            // Konuşurken ve kontrol sürerken cümle değişmez: yanlış dokunuş kaydı yok etmesin.
            UserAction.Next -> when {
                s.micOpen || s.phase == Phase.EVALUATING -> Step(s)
                s.isLast -> Step(reset(s).copy(finished = true), closeAll(s) + Effect.DiscardAudio)
                else -> Step(reset(s).copy(index = s.index + 1), closeAll(s) + Effect.DiscardAudio)
            }
            UserAction.Previous ->
                if (s.micOpen || s.phase == Phase.EVALUATING || s.index == 0) Step(s)
                else Step(reset(s).copy(index = s.index - 1), closeAll(s) + Effect.DiscardAudio)
        }
    }

    private fun onSystem(s: PracticeState, e: SystemEvent): Step = when (e) {
        // Duraksama, düşünme, kelime arama: hiçbir etkisi yok. Bilerek boş.
        is SystemEvent.Silence -> Step(s)
        SystemEvent.SoundEnded -> Step(s.copy(sounding = false))
        SystemEvent.AppInBackground -> Step(
            s.copy(phase = if (s.micOpen) Phase.PAUSED else s.phase, sounding = false), closeAll(s),
        )
        is SystemEvent.MicFailed ->
            if (s.micOpen) Step(s.copy(phase = Phase.PAUSED, error = e.message), listOf(Effect.CloseMic))
            else Step(s.copy(error = e.message))
        is SystemEvent.EvaluationReady ->
            if (s.phase == Phase.EVALUATING && e.ticket == s.ticket) Step(s.copy(phase = Phase.FEEDBACK, evaluation = e.evaluation))
            else Step(s)
        // Kayıt silinmez; kullanıcı yeniden kontrol ettirebilir.
        is SystemEvent.EvaluationFailed ->
            if (s.phase == Phase.EVALUATING && e.ticket == s.ticket) Step(s.copy(phase = Phase.PAUSED, error = e.message))
            else Step(s)
    }

    /** Ses çalmadan önce mikrofon mutlaka kapanır; kayıt silinmez, kullanıcı isterse devam eder. */
    private fun sound(s: PracticeState, effect: Effect): Step {
        if (s.phase == Phase.EVALUATING) return Step(s)
        val before = if (s.micOpen) listOf(Effect.CloseMic) else stopSound(s)
        return Step(s.copy(phase = if (s.micOpen) Phase.PAUSED else s.phase, sounding = true), before + effect)
    }

    private fun reset(s: PracticeState) =
        s.copy(phase = Phase.READY, sounding = false, ticket = s.ticket + 1, evaluation = null, error = null)

    private fun stopSound(s: PracticeState): List<Effect> = if (s.sounding) listOf(Effect.StopSound) else emptyList()
    private fun closeAll(s: PracticeState): List<Effect> =
        stopSound(s) + if (s.micOpen) listOf(Effect.CloseMic) else emptyList()
}
