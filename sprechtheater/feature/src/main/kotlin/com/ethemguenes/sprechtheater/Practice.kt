package com.ethemguenes.sprechtheater

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.ethemguenes.sprechtheater.core.*
import com.ethemguenes.sprechtheater.data.AttemptEntity
import com.ethemguenes.sprechtheater.data.Checker
import com.ethemguenes.sprechtheater.data.DayProgressEntity
import com.ethemguenes.sprechtheater.data.RecordingEntity
import com.ethemguenes.sprechtheater.data.ReviewEntity
import com.ethemguenes.sprechtheater.providers.ProviderException
import kotlinx.coroutines.CancellationException
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.Job
import kotlinx.coroutines.delay
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext
import java.io.File

enum class Mode(val titleTr: String, val day: Day?) {
    REPEAT("Dinleme ve tekrar", Day.REPEAT),
    MEMORIZE("Sesli ezber", Day.MEMORIZE),
    REHEARSE("Tiyatro provası", Day.REHEARSE),
    TRANSFORM("Cümle dönüştürme", Day.TRANSFORM),
    FREE("Serbest anlatım", Day.FREE),
    ROLEPLAY("Rol yapma", Day.ROLEPLAY),
    FREETALK("Serbest konuşma", null),
    REVIEW("Tekrar", null),
}

/** Konuşulacak tek adım. [key] yoksa sonuç hata defterine yazılmaz. */
data class PracticeItem(
    val key: String? = null,
    val lessonId: String = "",
    /** Kabul edilen cümleler; ilki örnek. Boşsa karşılaştırma yapılmaz. */
    val targets: List<String> = emptyList(),
    val tr: String = "",
    val situation: String = "",
    /** Ekranda duran görev ("Paket yerine Brief kullan"). */
    val task: String = "",
    /** Görevden önce dinlenebilen Almanca (dönüştürmede temel cümle, rol oyununda partnerin sözü). */
    val given: String = "",
    val givenTr: String = "",
    val stress: List<String> = emptyList(),
    val tip: String = "",
    val slots: List<String> = emptyList(),
) { val de get() = targets.firstOrNull().orEmpty() }

enum class Consent { AUDIO, TEXT }

data class PracticeUi(
    val loading: Boolean = true,
    val mode: Mode = Mode.REPEAT,
    val lesson: Lesson? = null,
    val items: List<PracticeItem> = emptyList(),
    val machine: PracticeState = PracticeState(),
    val stage: Stage = Stage.FULL,
    val maskRound: Int = 0,
    /** Gizli Almancayı kullanıcı kendi isteğiyle açtı. */
    val revealed: Boolean = false,
    val recordedMillis: Long = 0,
    val quietSeconds: Long = 0,
    val consent: Consent? = null,
    /** UNSURE / SELF_CHECK sonucunda kullanıcının verdiği karar. */
    val judged: Recall? = null,
    val usesAi: Boolean = false,
    val good: Int = 0,
    val toRepeat: Int = 0,
    val pronunciation: String? = null,
    val canAssessPronunciation: Boolean = false,
) { val item get() = items.getOrNull(machine.index) }

class PracticeViewModel(private val graph: Graph, private val mode: Mode, private val lessonId: String?) : ViewModel() {
    private val state = MutableStateFlow(PracticeUi(mode = mode))
    val ui: StateFlow<PracticeUi> = state
    val level get() = graph.recorder.level
    val voice get() = graph.speaker.state

    private val take = graph.takeFile
    private var evaluation: Job? = null
    private var clock: Job? = null
    /** "Aslında doğru söyledim" denirse geri konacak kayıt. */
    private var undo: Pair<String, ReviewEntity?>? = null
    private var attemptId: Long? = null
    private var consentTicket = 0

    init { viewModelScope.launch { load() } }

    private suspend fun load() {
        val lesson = lessonId?.let { graph.lessons.get(it) }
        val items = when {
            mode == Mode.REVIEW -> reviewItems()
            lesson == null -> emptyList()
            else -> itemsFor(lesson)
        }
        take.delete()
        val ai = mode == Mode.ROLEPLAY && graph.settings.value.aiRoleplay && graph.aiReady
        state.value = PracticeUi(
            loading = false, mode = mode, lesson = lesson, items = items, usesAi = ai,
            machine = PracticeState(size = if (ai) AI_TURNS else maxOf(1, items.size)),
            stage = if (mode == Mode.MEMORIZE) Stage.GAPS else Stage.FULL,
            canAssessPronunciation = graph.pronunciation() != null,
        )
    }

    private fun itemsFor(l: Lesson): List<PracticeItem> = when (mode) {
        Mode.TRANSFORM -> l.sentences.flatMapIndexed { i, s ->
            if (s.transforms.isNotEmpty()) s.transforms.mapIndexed { j, t -> transformItem(l, i, j, s, t) }
            else listOf(PracticeItem(lessonId = l.id, task = "Cümlede bir şeyi değiştir: kişi, nesne, yer ya da zaman.", given = s.de, givenTr = s.tr))
        }
        Mode.ROLEPLAY -> (l.rolePlay.turns.filter { !it.surprise } + l.rolePlay.turns.filter { it.surprise }.shuffled().take(2))
            .map { PracticeItem(lessonId = l.id, given = it.de, givenTr = it.tr, targets = it.ideas) }
        Mode.FREETALK -> l.freeTasks.map { PracticeItem(lessonId = l.id, task = it) }
        else -> l.sentences.mapIndexed { i, s -> sentenceItem(l, i, s) }
    }

    private fun sentenceItem(l: Lesson, i: Int, s: Sentence) = PracticeItem(
        sentenceKey(l.id, i), l.id, listOf(s.de) + s.alternatives, s.tr, s.situation.ifBlank { l.scenarioTr }, stress = s.stress, tip = s.tip, slots = s.slots,
    )
    private fun transformItem(l: Lesson, i: Int, j: Int, s: Sentence, t: Transform) = PracticeItem(
        "${sentenceKey(l.id, i)}/$j", l.id, listOf(t.de) + t.accept, task = t.askTr, given = s.de, givenTr = s.tr, slots = s.slots,
    )

    private suspend fun reviewItems(): List<PracticeItem> {
        val due = graph.dao.due(graph.today(), 100)
        val n = DailyPlan.reviewCount(graph.settings.value.minutes, due.size)
        return due.take(n).map { r ->
            val l = graph.lessons.get(r.lessonId)
            val (i, j) = r.key.substringAfterLast('#').split("/").map { it.toIntOrNull() }.let { it.getOrNull(0) to it.getOrNull(1) }
            val s = i?.let { l?.sentences?.getOrNull(it) }
            val t = j?.let { s?.transforms?.getOrNull(it) }
            when {
                l != null && s != null && t != null && t.de == r.de -> transformItem(l, i, j, s, t)
                l != null && s != null && s.de == r.de -> sentenceItem(l, i, s)
                else -> PracticeItem(r.key, r.lessonId, listOf(r.de), r.tr, r.tr)
            }
        }
    }

    // --- Kullanıcı eylemleri ---

    fun act(action: UserAction) {
        val before = state.value
        if (action is UserAction.Record || action is UserAction.Retry) state.value = before.copy(pronunciation = null)
        val wasFeedback = before.machine.phase == Phase.FEEDBACK
        // Yapay zekâ partnerinin karşılığı, kullanıcı "devam" deyince sıradaki söz olur.
        if (action == UserAction.Next && before.usesAi && wasFeedback) {
            val e = before.machine.evaluation
            if (e != null && e.replyDe.isNotBlank() && !before.machine.isLast) state.value = before.copy(
                items = before.items.take(before.machine.index + 1) + PracticeItem(lessonId = lessonId.orEmpty(), given = e.replyDe, givenTr = e.replyTr),
            )
        }
        val old = state.value.machine
        dispatch(action)
        val new = state.value.machine
        if (new.index != old.index) {
            state.value = state.value.copy(revealed = false, maskRound = 0)
            // Partner yalnız kullanıcının onayından sonra konuşur.
            if (mode == Mode.ROLEPLAY && action == UserAction.Next && graph.settings.value.partnerSpeaks) dispatch(UserAction.Listen(1f))
        }
        if (new.finished && !old.finished) complete()
        if (new.phase == Phase.RECORDING || (new.phase == Phase.READY && old.phase != Phase.READY)) { undo = null; attemptId = null; state.value = state.value.copy(judged = null) }
    }

    fun setStage(stage: Stage) { state.value = state.value.copy(stage = stage, revealed = false) }
    fun otherGaps() { state.value = state.value.copy(maskRound = state.value.maskRound + 1) }
    fun reveal(show: Boolean) { state.value = state.value.copy(revealed = show) }
    fun background() = dispatch(SystemEvent.AppInBackground)
    fun retryVoice() { (graph.speaker as? com.ethemguenes.sprechtheater.audio.AndroidSpeaker)?.start() }

    /** Rol oyunu istenen yerde bitirilebilir. */
    fun finishSession() {
        val m = state.value.machine
        if (m.micOpen || m.phase == Phase.EVALUATING || m.finished) return
        dispatch(SystemEvent.AppInBackground)
        state.value = state.value.copy(machine = state.value.machine.copy(finished = true)); take.delete(); complete()
    }

    fun answerConsent(yes: Boolean) {
        val which = state.value.consent ?: return
        state.value = state.value.copy(consent = null)
        if (!yes) return dispatch(SystemEvent.EvaluationFailed(consentTicket, "Onay vermedin, hiçbir şey gönderilmedi. Ayarlardan “Cihazda kontrol” seçilebilir."))
        graph.settings.update { if (which == Consent.AUDIO) it.copy(audioConsent = true) else it.copy(textConsent = true) }
        startEvaluation(consentTicket)
    }

    /** UNSURE, SELF_CHECK: karar kullanıcının. */
    fun judge(recall: Recall) {
        val s = state.value
        if (s.judged != null || s.machine.phase != Phase.FEEDBACK) return
        state.value = s.copy(judged = recall)
        viewModelScope.launch { record(recall, s.machine.evaluation ?: return@launch, s.item) }
    }

    /** Ses tanıma yanıldıysa kullanıcı sonucu düzeltir; hata defterine eklenen kayıt geri alınır. */
    fun wasCorrect() {
        val s = state.value
        if (s.judged != null) return
        state.value = s.copy(judged = Recall.GOOD, good = s.good + 1, toRepeat = maxOf(0, s.toRepeat - 1))
        viewModelScope.launch {
            attemptId?.let { graph.dao.correctAttempt(it, true) }
            undo?.let { (key, old) -> if (old == null) graph.dao.deleteReview(key) else graph.dao.save(old) }
            undo = null
        }
    }

    fun assessPronunciation() {
        val s = state.value; val item = s.item ?: return
        val provider = graph.pronunciation() ?: return
        if (s.machine.phase != Phase.FEEDBACK) return
        if (!graph.settings.value.audioConsent) { state.value = s.copy(pronunciation = "Önce Ayarlar → Gizlilik bölümünden ses gönderme onayı ver."); return }
        state.value = s.copy(pronunciation = "Telaffuz değerlendiriliyor…")
        val ticket = s.machine.ticket
        viewModelScope.launch {
            val text = try {
                val r = provider.assess(take, item.de.ifBlank { s.machine.evaluation?.heard.orEmpty() })
                "Telaffuz (Azure): doğruluk ${r.accuracy}, akıcılık ${r.fluency}, bütünlük ${r.completeness}." +
                    if (r.weakWords.isEmpty()) "" else " Çalışılacak: " + r.weakWords.joinToString { it.word }
            } catch (e: ProviderException) { e.message.orEmpty() }
            if (state.value.machine.ticket == ticket) state.value = state.value.copy(pronunciation = text)
        }
    }

    // --- Makine ve etkileri ---

    private fun dispatch(event: PracticeEvent) {
        val step = PracticeMachine.reduce(state.value.machine, event)
        state.value = state.value.copy(machine = step.state)
        step.effects.forEach(::perform)
    }

    private fun perform(effect: Effect) {
        when (effect) {
            Effect.OpenMic -> {
                val ok = graph.recorder.open(take, onSilence = { ms ->
                    dispatch(SystemEvent.Silence(ms)); state.value = state.value.copy(quietSeconds = ms / 1000)
                }, onFailure = { dispatch(SystemEvent.MicFailed(it)) })
                if (ok && graph.settings.value.checker == Checker.DEVICE) viewModelScope.launch { graph.deviceTranscription.warmUp() }
                if (ok) startClock() else dispatch(SystemEvent.MicFailed("Mikrofon açılamadı. Başka bir uygulama kullanıyor olabilir."))
            }
            Effect.CloseMic -> { clock?.cancel(); graph.recorder.close(); state.value = state.value.copy(recordedMillis = Wav.millis(take), quietSeconds = 0) }
            Effect.DiscardAudio -> { evaluation?.cancel(); take.delete(); state.value = state.value.copy(recordedMillis = 0) }
            is Effect.Speak -> graph.speaker.speak(textToSpeak(), effect.rate) { dispatch(SystemEvent.SoundEnded) }
            Effect.PlayRecording -> graph.player.play(take) { dispatch(SystemEvent.SoundEnded) }
            Effect.StopSound -> { graph.speaker.stop(); graph.player.stop() }
            is Effect.Evaluate -> startEvaluation(effect.ticket)
        }
    }

    /** Dönüştürme ve rol oyununda cevap verilmeden önce verilen söz, sonra örnek cevap okunur. */
    private fun textToSpeak(): String {
        val s = state.value; val item = s.item ?: return ""
        val answered = s.machine.phase == Phase.FEEDBACK || s.revealed
        return if (item.given.isNotBlank() && !(answered && mode == Mode.TRANSFORM && item.de.isNotBlank())) item.given else item.de
    }

    private fun startClock() {
        clock?.cancel()
        clock = viewModelScope.launch { while (true) { state.value = state.value.copy(recordedMillis = Wav.millis(take)); delay(200) } }
    }

    private fun startEvaluation(ticket: Int) {
        val s = graph.settings.value
        val need = when {
            s.checker == Checker.CLOUD && !s.audioConsent -> Consent.AUDIO
            state.value.usesAi && !s.textConsent -> Consent.TEXT
            else -> null
        }
        if (need != null) { consentTicket = ticket; state.value = state.value.copy(consent = need); return }
        val item = state.value.item ?: return
        evaluation?.cancel()
        evaluation = viewModelScope.launch {
            val event = try {
                SystemEvent.EvaluationReady(ticket, evaluate(item))
            } catch (e: CancellationException) { throw e
            } catch (e: ProviderException) { SystemEvent.EvaluationFailed(ticket, e.message ?: "Kontrol yapılamadı.")
            } catch (e: Exception) { SystemEvent.EvaluationFailed(ticket, "Kontrol yapılamadı. Kaydın duruyor, yeniden deneyebilirsin.") }
            dispatch(event)
            if (event is SystemEvent.EvaluationReady && state.value.machine.phase == Phase.FEEDBACK && state.value.machine.ticket == ticket) afterFeedback(event.evaluation, item)
        }
    }

    private suspend fun evaluate(item: PracticeItem): Evaluation {
        val settings = graph.settings.value
        val heard = when (settings.checker) {
            Checker.SELF -> null
            Checker.DEVICE -> graph.deviceTranscription.transcribe(take)
            Checker.CLOUD -> (graph.cloudTranscription() ?: throw ProviderException("Haricî transkripsiyon için API anahtarı girilmemiş (Ayarlar).")).transcribe(take)
        }
        val coach = graph.coach()
        val ui = state.value
        if (heard == null) {
            if (ui.usesAi) throw ProviderException("Yapay zekâ partneri söylediğini yazıya dökebilmeli. Ayarlardan bir kontrol yöntemi seç.")
            return Evaluation(Verdict.SELF_CHECK, reference = item.de)
        }
        val checked = AnswerChecker.check(item.targets, heard, item.slots)
        val text = checked.heard
        if (checked.verdict == Verdict.NOTHING_HEARD) return checked
        return when (mode) {
            Mode.ROLEPLAY -> if (ui.usesAi && coach != null) {
                // Geçmiş: önceki sorular ve söylenenler.
                coach.roleplay(ui.lesson!!, ui.items.take(ui.machine.index).mapIndexed { i, it -> it.given to said.getOrElse(i) { "" } }, item.given, text)
            } else if (checked.verdict == Verdict.CORRECT || checked.verdict == Verdict.CORRECT_OTHER_WORDS) checked.copy(verdict = Verdict.CORRECT, noteTr = "")
            else Evaluation(Verdict.SELF_CHECK, text, reference = item.de)
            Mode.FREETALK -> coach?.freeTalk(item.task, ui.lesson?.level ?: settings.level, text) ?: Evaluation(Verdict.SELF_CHECK, text)
            else -> when {
                checked.verdict == Verdict.UNSURE && checked.issues.isEmpty() && coach != null -> coach.judge(text, item.tr.ifBlank { item.task }, item.de)
                checked.verdict == Verdict.SELF_CHECK && coach != null -> coach.judge(text, item.task.ifBlank { item.tr } + " (" + item.given + ")", item.de)
                else -> checked
            }
        }
    }
    private val said = ArrayList<String>()

    private suspend fun afterFeedback(e: Evaluation, item: PracticeItem) {
        if (mode == Mode.ROLEPLAY) { val i = state.value.machine.index; while (said.size <= i) said += ""; said[i] = e.heard }
        keep(item, e)
        when (e.verdict) {
            Verdict.CORRECT, Verdict.CORRECT_OTHER_WORDS -> record(Recall.GOOD, e, item)
            Verdict.NEEDS_WORK -> record(Recall.WRONG, e, item)
            else -> Unit // Karar kullanıcıda: judge()
        }
    }

    private suspend fun record(recall: Recall, e: Evaluation, item: PracticeItem?) {
        item ?: return
        state.value = state.value.let { if (recall == Recall.GOOD) it.copy(good = it.good + 1) else it.copy(toRepeat = it.toRepeat + 1) }
        val today = graph.today()
        val key = item.key
        attemptId = graph.dao.add(AttemptEntity(key = key ?: "${item.lessonId}/${mode.name}/${state.value.machine.index}", mode = mode.name, good = recall == Recall.GOOD, day = today, at = graph.now()))
        if (key == null || item.de.isBlank()) return
        val old = graph.dao.review(key)
        undo = key to old
        val card = when {
            old != null -> Spacing.review(old.card, recall, today)
            recall == Recall.GOOD -> return
            else -> Spacing.newMistake(today)
        }
        val note = e.issues.joinToString(" ") { it.explanationTr }
        val base = old ?: ReviewEntity(key, item.lessonId, item.de, item.tr.ifBlank { item.task }, 0, today, 0, false)
        graph.dao.save(base.with(card).let { if (recall == Recall.GOOD) it else it.copy(lastHeard = e.heard, lastNote = note) })
    }

    private suspend fun keep(item: PracticeItem, e: Evaluation) {
        if (!graph.settings.value.keepRecordings || !take.exists()) return
        val now = graph.now()
        val file = File(graph.recordingsDir, "$now.wav")
        withContext(Dispatchers.IO) { runCatching { take.copyTo(file, overwrite = true) } }.onFailure { file.delete(); return }
        graph.dao.add(RecordingEntity(title = item.de.ifBlank { item.task.ifBlank { item.given } }, path = file.path, millis = Wav.millis(file), at = now))
    }

    private fun complete() {
        val day = mode.day ?: return
        val l = state.value.lesson ?: return
        viewModelScope.launch {
            graph.dao.complete(DayProgressEntity(l.id, day.number, graph.today()))
            // Serbest anlatımdan sonra haftanın bütün cümleleri aralıklı tekrara girer.
            if (day == Day.FREE) graph.dao.addIfMissing(l.sentences.mapIndexed { i, s ->
                ReviewEntity(sentenceKey(l.id, i), l.id, s.de, s.tr, 0, 0, 0, false).with(Spacing.newFromWeek(graph.today()))
            })
        }
    }

    override fun onCleared() { graph.recorder.close(); graph.speaker.stop(); graph.player.stop(); take.delete() }

    private companion object { const val AI_TURNS = 10 }
}
