package com.ethemguenes.sprechtheater.app

import android.content.Context
import androidx.room.Room
import com.ethemguenes.sprechtheater.Graph
import com.ethemguenes.sprechtheater.audio.*
import com.ethemguenes.sprechtheater.core.*
import com.ethemguenes.sprechtheater.data.*
import com.ethemguenes.sprechtheater.providers.ChatMessage
import com.ethemguenes.sprechtheater.providers.ChatProvider
import com.ethemguenes.sprechtheater.providers.TranscriptionProvider
import kotlinx.coroutines.flow.MutableStateFlow
import java.io.File

/** Mikrofon, hoparlör ve ses tanıma sahte; kurallar, veritabanı ve ekranlar gerçek. Olaylar sırayla [log]'a yazılır. */
class FakeGraph(context: Context) : Graph(context) {
    val log = ArrayList<String>()
    var heard: String = ""
    var day = 20_000L
    var failTranscription: Exception? = null
    var chatReply = ""; var chatCalls = 0
    override fun chat() = object : ChatProvider { override suspend fun complete(system: String, messages: List<ChatMessage>, jsonOnly: Boolean): String { chatCalls++; return chatReply } }

    override val db = Room.inMemoryDatabaseBuilder(context, SprechTheaterDb::class.java).allowMainThreadQueries().build()
    override val secrets = object : Secrets {
        val map = HashMap<SecretName, String>()
        override fun get(name: SecretName) = map[name].orEmpty()
        override fun set(name: SecretName, value: String) { map[name] = value }
    }
    inner class FakeMic : VoiceRecorder {
        override val level = MutableStateFlow(0f)
        var isOpen = false; var silence: (Long) -> Unit = {}; var fail: (String) -> Unit = {}
        override fun open(file: File, onSilence: (Long) -> Unit, onFailure: (String) -> Unit): Boolean {
            if (!file.exists()) file.writeBytes(Wav.header(0))
            file.appendBytes(ByteArray(32_000)); Wav.finish(file)
            log += "mikrofon açık"; isOpen = true; silence = onSilence; fail = onFailure; return true
        }
        override fun close() { if (isOpen) log += "mikrofon kapalı"; isOpen = false }
    }
    val mic = FakeMic()
    override val recorder: VoiceRecorder get() = mic
    inner class FakeVoice : Speaker {
        override val state = MutableStateFlow(VoiceState.READY)
        var done: () -> Unit = {}
        override fun speak(text: String, rate: Float, onDone: () -> Unit) { check(!mic.isOpen) { "mikrofon açıkken seslendirme" }; log += "ses:$rate:$text"; done = onDone }
        override fun stop() { log += "sus" }
    }
    val voice = FakeVoice()
    override val speaker: Speaker get() = voice
    override val player = object : ClipPlayer { override fun play(file: File, onDone: () -> Unit) { log += "kayıt çalınıyor"; onDone() }; override fun stop() = Unit }
    override val deviceTranscription = object : TranscriptionProvider {
        override suspend fun transcribe(wav: File): List<HeardWord> { log += "transkripsiyon"; failTranscription?.let { throw it }; return GermanText.words(heard).map { HeardWord(it) } }
    }
    override fun today() = day
}
