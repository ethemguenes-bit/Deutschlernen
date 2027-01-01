package com.ethemguenes.sprechtheater

import android.annotation.SuppressLint
import android.content.Context
import com.ethemguenes.sprechtheater.audio.*
import com.ethemguenes.sprechtheater.core.HeardWord
import com.ethemguenes.sprechtheater.data.*
import com.ethemguenes.sprechtheater.providers.*
import java.io.File
import java.time.LocalDate

/** Modülün bütün bağımlılıkları tek yerde. Barındıran uygulama ya da testler [install] ile kendi parçasını verir. */
open class Graph(val context: Context) {
    open val db: SprechTheaterDb by lazy { SprechTheaterDb.open(context) }
    val dao get() = db.dao()
    open val settings by lazy { SettingsStore(context) }
    open val secrets: Secrets by lazy { KeystoreSecrets(context) }
    val lessons by lazy { LessonRepository(context.assets, dao) }
    open val recorder: VoiceRecorder by lazy { MicRecorder() }
    open val speaker: Speaker by lazy { AndroidSpeaker(context) }
    open val player: ClipPlayer by lazy { MediaClipPlayer(context) }
    open val deviceTranscription: TranscriptionProvider by lazy { DeviceTranscription(context) }
    val recordingsDir by lazy { File(context.filesDir, "sprechtheater-kayitlar").apply { mkdirs() } }
    val takeFile by lazy { File(context.cacheDir, "sprechtheater-deneme.wav") }

    open fun today(): Long = LocalDate.now().toEpochDay()
    open fun now(): Long = System.currentTimeMillis()

    /** Yapay zekâ ancak anahtar girilmiş VE metin gönderme onayı verilmişse kullanılır. */
    val aiReady get() = settings.value.textConsent && secrets.has(SecretName.CHAT)
    open fun coach(): Coach? = if (aiReady) Coach(Metered(chat())) else null
    protected open fun chat(): ChatProvider = settings.value.let { ProviderFactory.chat(it.chatKind, secrets.get(SecretName.CHAT), it.chatModel, it.chatUrl) }
    open fun cloudTranscription(): TranscriptionProvider? = secrets.get(SecretName.SPEECH).ifEmpty { null }
        ?.let { ProviderFactory.transcription(it, settings.value.speechModel, settings.value.speechUrl) }?.let { p ->
            object : TranscriptionProvider by p { override suspend fun transcribe(wav: File): List<HeardWord> { countPaidCall(); return p.transcribe(wav) } }
        }
    open fun pronunciation(): PronunciationProvider? = secrets.get(SecretName.AZURE).ifEmpty { null }
        ?.let { ProviderFactory.pronunciation(it, settings.value.azureRegion.trim().lowercase()) }?.let { p ->
            object : PronunciationProvider { override suspend fun assess(wav: File, reference: String): PronunciationReport { countPaidCall(); return p.assess(wav, reference) } }
        }

    private inner class Metered(private val chat: ChatProvider) : ChatProvider {
        override suspend fun complete(system: String, messages: List<ChatMessage>, jsonOnly: Boolean): String { countPaidCall(); return chat.complete(system, messages, jsonOnly) }
    }
    fun month(): String = LocalDate.ofEpochDay(today()).toString().take(7)
    /** Ücretli istekten önce çağrılır; aylık sınır dolduysa istek hiç gönderilmez. */
    @Synchronized private fun countPaidCall() {
        val s = settings.value; val n = s.callsIn(month())
        if (n >= s.aiLimit) throw ProviderException("Bu ay için belirlediğin ${s.aiLimit} istek sınırı doldu; hiçbir şey gönderilmedi. Ayarlardan sınırı değiştirebilirsin.")
        settings.update { it.copy(aiMonth = month(), aiCalls = n + 1) }
    }

    private val pictures by lazy { context.assets.list("gorseller").orEmpty().toSet() }
    /** Sahnenin, yoksa konusunun görseli (assets yolu). */
    fun picture(id: String, category: String): String? = listOf("$id.webp", "$category.webp").firstOrNull { it in pictures }?.let { "gorseller/$it" }

    /** Kalıp kurucudan çalışma ekranına verilen cümle; süreç kapanırsa kaybolması sorun değildir. */
    var built: PracticeItem? = null

    companion object {
        @SuppressLint("StaticFieldLeak") private var current: Graph? = null
        fun get(context: Context): Graph = current ?: synchronized(this) { current ?: Graph(context.applicationContext).also { current = it } }
        fun install(graph: Graph?) { current = graph }
    }
}
