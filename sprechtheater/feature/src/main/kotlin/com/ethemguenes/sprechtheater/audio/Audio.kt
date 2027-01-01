package com.ethemguenes.sprechtheater.audio

import android.annotation.SuppressLint
import android.content.Context
import android.media.AudioAttributes
import android.media.AudioFocusRequest
import android.media.AudioFormat
import android.media.AudioManager
import android.media.AudioRecord
import android.media.MediaPlayer
import android.media.MediaRecorder
import android.os.Handler
import android.os.Looper
import android.speech.tts.TextToSpeech
import android.speech.tts.UtteranceProgressListener
import com.ethemguenes.sprechtheater.core.Wav
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import java.io.File
import java.io.FileOutputStream
import java.util.Locale
import kotlin.math.sqrt

/**
 * Elle yönetilen kayıt. Sessizlik ölçülür ama yalnız bildirilir: kaydı durduran tek şey [close] çağrısıdır.
 * Android'in SpeechRecognizer'ı duraksamada dinlemeyi bitirdiği için bilerek kullanılmaz.
 */
interface VoiceRecorder {
    /** 0..1 ses düzeyi. */
    val level: StateFlow<Float>
    /** Dosya varsa sonuna ekler. Mikrofon açılamazsa false. */
    fun open(file: File, onSilence: (Long) -> Unit, onFailure: (String) -> Unit): Boolean
    /** Mikrofonu kapatır ve dosyayı tamamlar; döndüğünde kayıt okunmaya hazırdır. */
    fun close()
}

class MicRecorder : VoiceRecorder {
    private val main = Handler(Looper.getMainLooper())
    override val level = MutableStateFlow(0f)
    @Volatile private var running = false
    private var thread: Thread? = null

    @SuppressLint("MissingPermission") // İzin ekranda istenir; yine de yoksa AudioRecord açılamaz ve false döner.
    override fun open(file: File, onSilence: (Long) -> Unit, onFailure: (String) -> Unit): Boolean {
        close()
        val min = AudioRecord.getMinBufferSize(Wav.RATE, AudioFormat.CHANNEL_IN_MONO, AudioFormat.ENCODING_PCM_16BIT)
        val record = runCatching {
            AudioRecord(MediaRecorder.AudioSource.VOICE_RECOGNITION, Wav.RATE, AudioFormat.CHANNEL_IN_MONO, AudioFormat.ENCODING_PCM_16BIT, maxOf(min, Wav.RATE * 2))
        }.getOrNull() ?: return false
        if (record.state != AudioRecord.STATE_INITIALIZED || runCatching { record.startRecording() }.isFailure || record.recordingState != AudioRecord.RECORDSTATE_RECORDING) {
            record.release(); return false
        }
        if (!file.exists() || file.length() < Wav.HEADER) file.writeBytes(Wav.header(0))
        running = true
        thread = Thread({
            val buffer = ShortArray(Wav.RATE / 10)
            val bytes = ByteArray(buffer.size * 2)
            var silent = 0L
            var failure: String? = null
            try {
                FileOutputStream(file, true).use { out ->
                    while (running) {
                        val n = record.read(buffer, 0, buffer.size)
                        if (n < 0) { failure = "Mikrofon bağlantısı kesildi. Kaydın duruyor; devam edebilirsin."; break }
                        var sum = 0.0
                        for (i in 0 until n) { val s = buffer[i].toInt(); sum += s * s; bytes[2 * i] = s.toByte(); bytes[2 * i + 1] = (s shr 8).toByte() }
                        out.write(bytes, 0, n * 2)
                        val rms = if (n == 0) 0.0 else sqrt(sum / n)
                        level.value = (rms / 4000).toFloat().coerceIn(0f, 1f)
                        silent = if (rms < 300) silent + n * 1000L / Wav.RATE else 0
                        if (silent > 0 && silent % 1000 == 0L) silent.let { ms -> main.post { onSilence(ms) } }
                    }
                }
            } catch (e: java.io.IOException) {
                failure = "Kayıt yazılamadı. Telefonda yer kalmamış olabilir."
            }
            runCatching { record.stop() }; record.release()
            runCatching { Wav.finish(file) }
            level.value = 0f
            failure?.let { m -> main.post { onFailure(m) } }
        }, "SprechTheater-Mikrofon").apply { start() }
        return true
    }

    override fun close() { running = false; thread?.join(2_000); thread = null }
}

enum class VoiceState { STARTING, READY, NO_ENGINE, NO_GERMAN }

/** Almanca seslendirme. [onDone] yalnız o anki seslendirme bitince ya da yapılamayınca çağrılır. */
interface Speaker {
    val state: StateFlow<VoiceState>
    fun speak(text: String, rate: Float, onDone: () -> Unit)
    fun stop()
}

class AndroidSpeaker(private val context: Context) : Speaker {
    private val main = Handler(Looper.getMainLooper())
    private val focus = Focus(context)
    override val state = MutableStateFlow(VoiceState.STARTING)
    private var tts: TextToSpeech? = null
    private var turn = 0
    private var done: (() -> Unit)? = null
    private val silentEngine = Runnable { if (state.value == VoiceState.STARTING) state.value = VoiceState.NO_ENGINE }

    init { start() }

    /** Kullanıcı ses verisini sonradan kurarsa yeniden denenebilsin diye ayrı. */
    fun start() {
        tts?.shutdown(); state.value = VoiceState.STARTING
        tts = TextToSpeech(context.applicationContext) { status -> main.post { onInit(status) } }
        // Motor çöker ya da hiç yanıt vermezse kullanıcı nedenini görsün; geç de olsa yanıt gelirse onInit düzeltir.
        main.removeCallbacks(silentEngine); main.postDelayed(silentEngine, 15_000)
    }

    private fun onInit(status: Int) {
        val t = tts
        if (status != TextToSpeech.SUCCESS || t == null) { state.value = VoiceState.NO_ENGINE; return }
        val lang = runCatching { t.setLanguage(Locale.GERMANY) }.getOrDefault(TextToSpeech.LANG_NOT_SUPPORTED)
        state.value = if (lang == TextToSpeech.LANG_MISSING_DATA || lang == TextToSpeech.LANG_NOT_SUPPORTED) VoiceState.NO_GERMAN else VoiceState.READY
        t.setAudioAttributes(AudioAttributes.Builder().setUsage(AudioAttributes.USAGE_MEDIA).setContentType(AudioAttributes.CONTENT_TYPE_SPEECH).build())
        t.setOnUtteranceProgressListener(object : UtteranceProgressListener() {
            override fun onStart(id: String) = Unit
            override fun onDone(id: String) { main.post { finish(id) } }
            @Deprecated("Deprecated in Java") override fun onError(id: String) { main.post { finish(id) } }
            override fun onError(id: String, code: Int) { main.post { finish(id) } }
        })
    }

    private fun finish(id: String) { if (id == "st-$turn") { focus.release(); done?.also { done = null }?.invoke() } }

    override fun speak(text: String, rate: Float, onDone: () -> Unit) {
        turn++; done = onDone
        val t = tts
        if (state.value != VoiceState.READY || t == null) { done = null; onDone(); return }
        focus.request()
        t.setSpeechRate(rate)
        if (t.speak(text, TextToSpeech.QUEUE_FLUSH, null, "st-$turn") != TextToSpeech.SUCCESS) finish("st-$turn")
    }

    override fun stop() { turn++; done = null; tts?.stop(); focus.release() }
}

interface ClipPlayer { fun play(file: File, onDone: () -> Unit); fun stop() }

class MediaClipPlayer(context: Context) : ClipPlayer {
    private val focus = Focus(context)
    private var player: MediaPlayer? = null
    override fun play(file: File, onDone: () -> Unit) {
        stop()
        val p = MediaPlayer()
        player = p
        val end = { if (player === p) { stop(); onDone() } }
        runCatching {
            p.setAudioAttributes(AudioAttributes.Builder().setUsage(AudioAttributes.USAGE_MEDIA).setContentType(AudioAttributes.CONTENT_TYPE_SPEECH).build())
            p.setDataSource(file.path)
            p.setOnCompletionListener { end() }
            p.setOnErrorListener { _, _, _ -> end(); true }
            p.prepare(); focus.request(); p.start()
        }.onFailure { end() }
    }
    override fun stop() { player?.let { p -> player = null; runCatching { p.stop() }; p.release(); focus.release() } }
}

/** Çalan müziği geçici olarak kısar; odak alınamasa da ses çalınır. */
private class Focus(context: Context) {
    private val manager = context.getSystemService(Context.AUDIO_SERVICE) as AudioManager
    private val request = AudioFocusRequest.Builder(AudioManager.AUDIOFOCUS_GAIN_TRANSIENT_MAY_DUCK).build()
    fun request() { manager.requestAudioFocus(request) }
    fun release() { manager.abandonAudioFocusRequest(request) }
}
