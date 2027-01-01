package com.ethemguenes.sprechtheater

import android.annotation.SuppressLint
import android.content.Context
import com.ethemguenes.sprechtheater.audio.*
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
    open fun coach(): Coach? {
        if (!aiReady) return null
        val s = settings.value
        return Coach(ProviderFactory.chat(s.chatKind, secrets.get(SecretName.CHAT), s.chatModel, s.chatUrl))
    }
    open fun cloudTranscription(): TranscriptionProvider? = secrets.get(SecretName.SPEECH).ifEmpty { null }
        ?.let { ProviderFactory.transcription(it, settings.value.speechModel, settings.value.speechUrl) }
    open fun pronunciation(): PronunciationProvider? = secrets.get(SecretName.AZURE).ifEmpty { null }
        ?.let { ProviderFactory.pronunciation(it, settings.value.azureRegion.trim().lowercase()) }

    companion object {
        @SuppressLint("StaticFieldLeak") private var current: Graph? = null
        fun get(context: Context): Graph = current ?: synchronized(this) { current ?: Graph(context.applicationContext).also { current = it } }
        fun install(graph: Graph?) { current = graph }
    }
}
