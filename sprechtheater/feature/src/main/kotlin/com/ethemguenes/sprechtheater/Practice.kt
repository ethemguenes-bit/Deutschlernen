package com.ethemguenes.sprechtheater

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.ethemguenes.sprechtheater.core.*
import com.ethemguenes.sprechtheater.data.AttemptEntity
import com.ethemguenes.sprechtheater.data.Checker
import com.ethemguenes.sprechtheater.data.DayProgressEntity
import com.ethemguenes.sprechtheater.data.RecordingEntity
import com.ethemguenes.sprechtheater.data.MistakeEntity
import com.ethemguenes.sprechtheater.data.ReviewEntity
import com.ethemguenes.sprechtheater.providers.ProviderException
import kotlinx.coroutines.CancellationException
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.Job
import kotlinx.coroutines.delay
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.first
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext
import java.io.File

enum class Mode(val titleTr: String, val aboutTr: String, val day: Day?, val skill: Skill) {
    REPEAT("Dinle ve tekrar et", "Cümleyi dinle, sonra kendin söyle", Day.REPEAT, Skill.MEMORY),
    SHADOW("Shadowing", "Sesle birlikte söyle, sonra tek başına", null, Skill.MEMORY),
    CHUNKS("Parçalı ezber", "Cümleyi baştan büyüt", null, Skill.MEMORY),
    BACKWARD("Geriye doğru ezber", "Cümlenin sonundan başla", null, Skill.MEMORY),
    HIDE("Kademeli kelime gizleme", "Her turda daha az kelime görünür", null, Skill.MEMORY),
    MEMORIZE("Sesli ezber", "Dört aşamada ezberle", Day.MEMORIZE, Skill.MEMORY),
    REHEARSE("Tiyatro provası", "Vurgu ve tonla sahnele", Day.REHEARSE, Skill.MEMORY),
    TRANSFORM("Cümle dönüştürme", "Kalıbı koru, parçaları değiştir", Day.TRANSFORM, Skill.MEMORY),
    TR2DE("Türkçeden Almancaya", "Türkçesini gör, Almancasını söyle", null, Skill.MEMORY),
    FREE("Serbest anlatım", "Sahneyi Almancasını görmeden anlat", Day.FREE, Skill.FREE),
    ROLEPLAY("Rol yapma", "Partnerin sözüne cevap ver", Day.ROLEPLAY, Skill.FREE),
    SWAP("Rol değiştirme", "Bu kez karşı tarafı sen oyna", null, Skill.FREE),
    BRANCH("Dallanan diyalog", "Cevabın konuşmanın yönünü değiştirir", null, Skill.FREE),
    SURPRISE("Beklenmedik sorular", "Hazırlıksız soruları cevapla", null, Skill.FREE),
    FREETALK("Serbest konuşma", "Görevi kendi cümlelerinle anlat", null, Skill.FREE),
    LISTEN("Dinlediğini anlama", "Duyduğun sözün anlamını seç", null, Skill.LISTENING),
    PATTERN("Kalıp çalışması", "Kalıbı yeni cümlelerde kullan", null, Skill.MEMORY),
    MINI("Mini ders", "Tekrar eden hatana özel", null, Skill.MEMORY),
    REVIEW("Tekrar", "Günü gelen cümleler", null, Skill.MEMORY);
    /** Karşılıklı konuşma: önce partnerin sözü gelir. */
    val talk get() = this == ROLEPLAY || this == SWAP || this == BRANCH || this == SURPRISE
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
    /** Üstte görünen yer: "Cümle 2/6 · adım 1/3". */
    val label: String = "",
    /** Cümlenin yalnız bir parçası ya da ara kademe; sonucu sayılmaz, hata defterine yazılmaz. */
    val step: Boolean = false,
    /** Kademeli gizlemede gizlenen kelime oranı. */
    val share: Double? = null,
    /** Mini derste boşluk olarak gösterilen kelimeler. */
    val gap: Set<String> = emptySet(),
    /** Diyalogdaki kendi sözün: yakın söylenirse ayrıntılı kontrol edilir. */
    val line: Boolean = false,
    val choices: List<Choice> = emptyList(),
    val at: Int = -1,
    val closing: String = "",
    val closingTr: String = "",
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
    /** Karşılıklı konuşmada istenen yardım: 1 Türkçe ne diyeceği, 2 Almancası. */
    val help: Int = 0,
    /** Dallanan diyalogda seçilen yol; null ise henüz anlaşılamadı. */
    val chosen: Int? = null,
    /** Mini dersin hata türü ya da çalışılan kalıp. */
    val topic: String = "",
    val topicTr: String = "",
) {
    val item get() = items.getOrNull(machine.index)
    /** Şu an dinlenebilecek Almanca. Cevap gizliyken kullanıcı istemeden duyulmaz. */
    val sound: String get() {
        val i = item ?: return ""
        val answered = machine.phase == Phase.FEEDBACK || revealed
        return when {
            mode.talk -> i.given.ifBlank { if (help >= 2 || machine.phase == Phase.FEEDBACK) i.de else "" }
            i.given.isNotBlank() -> if (answered && i.de.isNotBlank()) i.de else i.given
            mode == Mode.FREE || mode == Mode.TR2DE || mode == Mode.PATTERN || mode == Mode.MINI -> if (answered) i.de else ""
            else -> i.de
        }
    }
}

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
    private var undoMistakes: List<Pair<MistakeEntity, MistakeEntity?>> = emptyList()
    private val taken = HashMap<Int, Int>()
    private var attemptId: Long? = null
    private var consentTicket = 0

    init { viewModelScope.launch { load() } }

    private suspend fun load() {
        val lesson = lessonId?.takeIf { mode != Mode.PATTERN && mode != Mode.MINI }?.let { graph.lessons.get(it) }
        val pattern = lessonId?.takeIf { mode == Mode.PATTERN }?.let { graph.lessons.pattern(it) }
        val kind = lessonId?.takeIf { mode == Mode.MINI }?.let { id -> MistakeKind.entries.firstOrNull { it.name == id } }
        val ai = mode == Mode.ROLEPLAY && graph.settings.value.aiRoleplay && graph.aiReady
        val items = when {
            mode == Mode.REVIEW -> reviewItems()
            mode == Mode.PATTERN -> if (pattern == null) listOfNotNull(graph.built) else pattern.examples.withIndex().shuffled().take(5).map { (i, e) ->
                PracticeItem("kalip/${pattern.id}#$i", "kalip", listOf(e.de), e.tr) }
            mode == Mode.MINI -> kind?.let { miniItems(it) }.orEmpty()
            mode == Mode.SURPRISE -> surprises(lesson)
            lesson == null -> emptyList()
            ai && lesson.dialogue.isNotEmpty() -> lesson.dialogue.firstOrNull { !it.mine }.let { listOf(PracticeItem(lessonId = lesson.id, given = it?.de.orEmpty(), givenTr = it?.tr.orEmpty())) }
            else -> itemsFor(lesson)
        }
        take.delete()
        state.value = PracticeUi(
            loading = false, mode = mode, lesson = lesson, items = items, usesAi = ai,
            machine = PracticeState(size = if (ai) AI_TURNS else maxOf(1, items.size)),
            stage = if (mode == Mode.MEMORIZE) Stage.GAPS else Stage.FULL,
            canAssessPronunciation = graph.pronunciation() != null,
            help = startHelp, topic = pattern?.de ?: kind?.lessonTr.orEmpty(), topicTr = pattern?.tr ?: kind?.tipTr.orEmpty(),
        )
    }
    /** Rol değiştirmede sözler ezberlenmedi; ne diyeceğinin Türkçesi baştan görünür. */
    private val startHelp = if (mode == Mode.SWAP) 1 else 0

    private fun itemsFor(l: Lesson): List<PracticeItem> = when (mode) {
        Mode.TRANSFORM -> l.sentences.flatMapIndexed { i, s ->
            if (s.transforms.isNotEmpty()) s.transforms.mapIndexed { j, t -> transformItem(l, i, j, s, t) }
            else listOf(PracticeItem(lessonId = l.id, task = "Cümlede bir şeyi değiştir: kişi, nesne, yer ya da zaman.", given = s.de, givenTr = s.tr))
        }
        Mode.ROLEPLAY, Mode.BRANCH -> if (l.dialogue.isNotEmpty()) talkItems(l)
            else (l.rolePlay.turns.filter { !it.surprise } + l.rolePlay.turns.filter { it.surprise }.shuffled().take(2)).map { turnItem(l, it) }
        Mode.SWAP -> if (l.dialogue.isNotEmpty()) talkItems(l) else emptyList()
        Mode.FREETALK -> l.freeTasks.map { PracticeItem(lessonId = l.id, task = it) }
        Mode.CHUNKS -> steps(l) { Chunks.forward(it) }
        Mode.BACKWARD -> steps(l) { Chunks.backward(it) }
        Mode.HIDE -> l.sentences.flatMapIndexed { i, s -> Fading.shares.mapIndexed { j, share ->
            val last = j == Fading.shares.lastIndex
            sentenceItem(l, i, s).copy(share = share, step = !last, label = "Cümle ${i + 1}/${l.sentences.size} · kademe ${j + 1}/${Fading.shares.size}")
        } }
        else -> l.sentences.mapIndexed { i, s -> sentenceItem(l, i, s) }
    }

    private fun steps(l: Lesson, grow: (String) -> List<String>) = l.sentences.flatMapIndexed { i, s ->
        val parts = grow(s.de)
        parts.mapIndexed { j, part ->
            val last = j == parts.lastIndex
            sentenceItem(l, i, s).copy(targets = listOf(part), step = !last, label = "Cümle ${i + 1}/${l.sentences.size} · adım ${j + 1}/${parts.size}")
        }
    }
    private fun talkItems(l: Lesson) = DialogueFlow.beats(l, taken, swap = mode == Mode.SWAP, branching = mode == Mode.BRANCH).map { b ->
        val s = b.line.sentence?.takeIf { mode != Mode.SWAP }
        PracticeItem(
            s?.let { sentenceKey(l.id, it) }, l.id, listOf(b.line.de) + b.line.alternatives, b.line.tr, given = b.given, givenTr = b.givenTr,
            slots = s?.let { l.sentences.getOrNull(it)?.slots }.orEmpty(), line = true, choices = b.choices, at = b.at, closing = b.closing, closingTr = b.closingTr,
        )
    }
    private fun turnItem(l: Lesson, t: Turn) = PracticeItem(lessonId = l.id, given = t.de, givenTr = t.tr, targets = t.ideas)

    /** Önce sahnenin kendi soruları, sonra aynı konudan ve seviyeye uygun başka sahnelerinkiler. */
    private suspend fun surprises(lesson: Lesson?): List<PracticeItem> {
        val level = lesson?.level ?: graph.settings.value.level
        val more = graph.lessons.infos.first().filter { !it.custom && it.id != lesson?.id && it.level <= level }.shuffled()
            .sortedByDescending { (if (it.category == lesson?.category) 2 else 0) + (if (it.level == level) 1 else 0) }.take(SURPRISES)
        return (listOfNotNull(lesson) + more.mapNotNull { graph.lessons.get(it.id) })
            .flatMap { l -> l.rolePlay.turns.filter { it.surprise }.map { turnItem(l, it).copy(situation = l.scenarioTr) } }.take(SURPRISES)
    }

    private suspend fun miniItems(kind: MistakeKind): List<PracticeItem> =
        MiniLessons.from(graph.dao.mistakes().first().mapNotNull { it.note }).firstOrNull { it.kind == kind }?.items.orEmpty().map { n ->
            val base = byKey(n.key, n.de) ?: PracticeItem(n.key, n.key.substringBefore('#'), listOf(n.de), n.tr)
            // Kelime sırasında gizlenecek tek kelime yoktur; cümle Türkçesinden kurulur.
            base.copy(given = "", givenTr = "", tr = base.tr.ifBlank { n.tr }.ifBlank { base.task }, task = "", gap = if (kind == MistakeKind.WORD_ORDER) emptySet() else GermanText.tokens(n.want).toSet(),
                label = if (n.got.isBlank()) "Geçen sefer eksikti: ${n.want}" else if (n.want.isBlank()) "" else "Geçen sefer: ${n.got}")
        }

    private fun sentenceItem(l: Lesson, i: Int, s: Sentence) = PracticeItem(
        sentenceKey(l.id, i), l.id, listOf(s.de) + s.alternatives, s.tr, s.situation.ifBlank { l.scenarioTr }, stress = s.stress, tip = s.tip, slots = s.slots,
    )
    private fun transformItem(l: Lesson, i: Int, j: Int, s: Sentence, t: Transform) = PracticeItem(
        "${sentenceKey(l.id, i)}/$j", l.id, listOf(t.de) + t.accept, task = t.askTr, given = s.de, givenTr = s.tr, slots = s.slots,
    )

    private suspend fun reviewItems(): List<PracticeItem> {
        val due = graph.dao.due(graph.today(), 100)
        return due.take(DailyPlan.reviewCount(graph.settings.value.minutes, due.size)).map { r -> byKey(r.key, r.de) ?: PracticeItem(r.key, r.lessonId, listOf(r.de), r.tr, r.tr) }
    }
    /** Kayıtlı anahtardan alıştırmayı yeniden kurar; metin o günden beri değiştiyse null. */
    private suspend fun byKey(key: String, de: String): PracticeItem? {
        val l = graph.lessons.get(key.substringBeforeLast('#')) ?: return null
        val n = key.substringAfterLast('#').split("/").map { it.toIntOrNull() }
        val i = n.getOrNull(0) ?: return null; val s = l.sentences.getOrNull(i) ?: return null
        val j = n.getOrNull(1); val t = j?.let { s.transforms.getOrNull(it) }
        return if (t != null && t.de == de) transformItem(l, i, j, s, t) else if (j == null && s.de == de) sentenceItem(l, i, s) else null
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
            state.value = state.value.copy(revealed = false, maskRound = 0, help = startHelp, chosen = null)
            // Partner yalnız kullanıcının onayından sonra konuşur.
            if (mode.talk && action == UserAction.Next && graph.settings.value.partnerSpeaks && state.value.item?.given?.isNotBlank() == true) dispatch(UserAction.Listen(1f))
        }
        if (new.finished && !old.finished) complete()
        if (new.phase == Phase.RECORDING || (new.phase == Phase.READY && old.phase != Phase.READY)) { undo = null; undoMistakes = emptyList(); attemptId = null; state.value = state.value.copy(judged = null, chosen = null) }
    }

    fun setStage(stage: Stage) { state.value = state.value.copy(stage = stage, revealed = false) }
    fun otherGaps() { state.value = state.value.copy(maskRound = state.value.maskRound + 1) }
    fun reveal(show: Boolean) { state.value = state.value.copy(revealed = show) }
    fun help(level: Int) { state.value = state.value.copy(help = level) }
    /** Dallanan diyalogda yol: ses tanıma anlayamadıysa ya da yanıldıysa kullanıcı seçer. */
    fun choose(n: Int) {
        val s = state.value; val item = s.item ?: return; val l = s.lesson ?: return
        if (item.choices.isEmpty() || s.machine.phase != Phase.FEEDBACK) return
        taken[item.at] = n
        val items = s.items.take(s.machine.index + 1) + talkItems(l).drop(s.machine.index + 1)
        state.value = s.copy(chosen = n, items = items, machine = s.machine.copy(size = items.size, evaluation = s.machine.evaluation?.copy(reference = item.choices[n].targets.first())))
    }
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
        viewModelScope.launch { record(recall, s.machine.evaluation ?: return@launch, s.item, self = true) }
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
            undoMistakes.forEach { (new, old) -> if (old == null) graph.dao.delete(new) else graph.dao.save(old) }; undoMistakes = emptyList()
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
            is Effect.Speak -> graph.speaker.speak(state.value.sound, effect.rate) { dispatch(SystemEvent.SoundEnded) }
            Effect.PlayRecording -> graph.player.play(take) { dispatch(SystemEvent.SoundEnded) }
            Effect.StopSound -> { graph.speaker.stop(); graph.player.stop() }
            is Effect.Evaluate -> startEvaluation(effect.ticket)
        }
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
        val good = checked.verdict == Verdict.CORRECT || checked.verdict == Verdict.CORRECT_OTHER_WORDS
        return when (mode) {
            Mode.BRANCH -> {
                val way = if (item.choices.isEmpty()) null else AnswerChecker.closest(item.choices.map { it.targets }, heard)
                if (way == null && item.choices.isNotEmpty()) return Evaluation(Verdict.SELF_CHECK, text)
                answerInTalk(item, AnswerChecker.check(way?.let { item.choices[it].targets } ?: item.targets, heard, item.slots)).also { pending = way }
            }
            Mode.SURPRISE -> if (good) checked.copy(verdict = Verdict.CORRECT, noteTr = "") else coach?.judge(text, "Soruya uygun bir cevap: " + item.givenTr + " (" + item.given + ")", item.de) ?: Evaluation(Verdict.SELF_CHECK, text, reference = item.de)
            Mode.ROLEPLAY -> if (ui.usesAi && coach != null) {
                // Geçmiş: önceki sorular ve söylenenler.
                coach.roleplay(ui.lesson!!, ui.items.take(ui.machine.index).mapIndexed { i, it -> it.given to said.getOrElse(i) { "" } }, item.given, text)
            } else answerInTalk(item, checked)
            Mode.FREETALK -> coach?.freeTalk(item.task, ui.lesson?.level ?: settings.level, text) ?: Evaluation(Verdict.SELF_CHECK, text)
            else -> when {
                checked.verdict == Verdict.UNSURE && checked.issues.isEmpty() && coach != null -> coach.judge(text, item.tr.ifBlank { item.task }, item.de)
                checked.verdict == Verdict.SELF_CHECK && coach != null -> coach.judge(text, item.task.ifBlank { item.tr } + " (" + item.given + ")", item.de)
                else -> checked
            }
        }
    }
    /** Diyalogda metne yakın söz ayrıntılı kontrol edilir; bambaşka bir cevap yanlış sayılmaz, kararı kullanıcı verir. */
    private fun answerInTalk(item: PracticeItem, e: Evaluation) = when {
        e.verdict == Verdict.CORRECT || e.verdict == Verdict.CORRECT_OTHER_WORDS -> e.copy(verdict = Verdict.CORRECT, noteTr = "")
        item.line && e.verdict == Verdict.NEEDS_WORK -> e
        else -> Evaluation(Verdict.SELF_CHECK, e.heard, reference = item.de)
    }
    private var pending: Int? = null
    private val said = ArrayList<String>()

    private suspend fun afterFeedback(e: Evaluation, item: PracticeItem) {
        if (mode == Mode.ROLEPLAY) { val i = state.value.machine.index; while (said.size <= i) said += ""; said[i] = e.heard }
        pending?.let { choose(it) }; pending = null
        keep(item, e)
        when (e.verdict) {
            Verdict.CORRECT, Verdict.CORRECT_OTHER_WORDS -> record(Recall.GOOD, e, item)
            Verdict.NEEDS_WORK -> record(Recall.WRONG, e, item)
            else -> Unit // Karar kullanıcıda: judge()
        }
    }

    private suspend fun record(recall: Recall, e: Evaluation, item: PracticeItem?, self: Boolean = false) {
        item ?: return
        if (item.step) return
        val good = recall == Recall.GOOD
        state.value = state.value.let { if (good) it.copy(good = it.good + 1) else it.copy(toRepeat = it.toRepeat + 1) }
        val today = graph.today(); val key = item.key
        attemptId = graph.dao.add(AttemptEntity(key = key ?: "${item.lessonId}/${mode.name}/${state.value.machine.index}", mode = mode.name, good = good, day = today, at = graph.now(), self = self))
        if (key == null || item.de.isBlank()) return
        if (recall == Recall.WRONG) noteMistakes(key, item, e, today)
        else if (good && mode == Mode.MINI) lessonId?.let { graph.dao.improved(it, key) }
        val old = graph.dao.review(key)
        undo = key to old
        val card = when {
            // Boşluklu cümleyi tamamlamak, cümlenin bütününü hatırlamak değildir; tekrar tarihi ilerlemez.
            good && mode == Mode.MINI -> return
            old != null -> Spacing.review(old.card, recall, today)
            good -> return
            else -> Spacing.newMistake(today)
        }
        val note = e.issues.joinToString(" ") { it.explanationTr }
        val base = old ?: ReviewEntity(key, item.lessonId, item.de, item.tr.ifBlank { item.task }, 0, today, 0, false)
        graph.dao.save(base.with(card).let { if (good) it else it.copy(lastHeard = e.heard, lastNote = note) })
    }

    private suspend fun noteMistakes(key: String, item: PracticeItem, e: Evaluation, today: Long) {
        undoMistakes = e.issues.mapNotNull { i -> MistakeKind.of(i.kind)?.let { it to i } }.distinctBy { (k, i) -> k to i.want }.map { (kind, i) ->
            val old = graph.dao.mistake(kind.name, key, i.want)
            val new = MistakeEntity(kind.name, key, item.lessonId, e.reference.ifBlank { item.de }.takeIf { it in item.targets } ?: item.de, item.tr.ifBlank { item.task }, i.want, i.got, (old?.count ?: 0) + 1, today)
            graph.dao.save(new); new to old
        }
    }

    private suspend fun keep(item: PracticeItem, e: Evaluation) {
        if (item.step || !graph.settings.value.keepRecordings || !take.exists()) return
        val now = graph.now()
        val file = File(graph.recordingsDir, "$now.wav")
        withContext(Dispatchers.IO) { runCatching { take.copyTo(file, overwrite = true) } }.onFailure { file.delete(); return }
        graph.dao.add(RecordingEntity(title = item.de.ifBlank { item.task.ifBlank { item.given } }, path = file.path, millis = Wav.millis(file), at = now, key = item.key.orEmpty()))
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

    private companion object { const val AI_TURNS = 10; const val SURPRISES = 8 }
}
