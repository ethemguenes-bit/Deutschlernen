package com.ethemguenes.sprechtheater.audio

import android.content.Context
import com.ethemguenes.sprechtheater.core.HeardWord
import com.ethemguenes.sprechtheater.core.VoskResult
import com.ethemguenes.sprechtheater.core.Wav
import com.ethemguenes.sprechtheater.providers.ProviderException
import com.ethemguenes.sprechtheater.providers.TranscriptionProvider
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.ensureActive
import kotlinx.coroutines.sync.Mutex
import kotlinx.coroutines.sync.withLock
import kotlinx.coroutines.withContext
import org.vosk.LibVosk
import org.vosk.LogLevel
import org.vosk.Model
import org.vosk.Recognizer
import java.io.File
import kotlin.coroutines.coroutineContext

/**
 * Cihazda, internetsiz Almanca transkripsiyon (Vosk). Canlı dinlemez: bitmiş kaydın tamamını okur.
 * Uzun sessizlik motoru cümleyi bölmeye iter; bölümler birleştirildiği için hiçbir kelime kaybolmaz.
 */
class DeviceTranscription(private val context: Context) : TranscriptionProvider {
    private val lock = Mutex()
    private var model: Model? = null

    private suspend fun model(): Model {
        model?.let { return it }
        val dir = File(context.noBackupFilesDir, "vosk-de-0.15")
        val ready = File(dir, "tamam")
        if (!ready.exists()) {
            dir.deleteRecursively()
            copy("vosk-de", dir)
            ready.createNewFile()
        }
        LibVosk.setLogLevel(LogLevel.WARNINGS)
        return Model(dir.path).also { model = it }
    }

    private fun copy(asset: String, to: File) {
        val children = context.assets.list(asset).orEmpty()
        if (children.isNotEmpty()) { to.mkdirs(); children.forEach { copy("$asset/$it", File(to, it)) } }
        else context.assets.open(asset).use { i -> to.outputStream().use(i::copyTo) }
    }

    override suspend fun warmUp() = withContext(Dispatchers.Default) {
        lock.withLock { try { model() } catch (_: java.io.IOException) { } catch (_: UnsatisfiedLinkError) { } }
        Unit
    }

    override suspend fun transcribe(wav: File): List<HeardWord> = withContext(Dispatchers.Default) {
        lock.withLock {
            try {
                Recognizer(model(), Wav.RATE.toFloat()).use { rec ->
                    rec.setWords(true)
                    val out = ArrayList<HeardWord>()
                    wav.inputStream().buffered().use { input ->
                        input.skip(Wav.HEADER.toLong())
                        val buffer = ByteArray(16_000)
                        while (true) {
                            coroutineContext.ensureActive()
                            val n = input.read(buffer); if (n <= 0) break
                            if (rec.acceptWaveForm(buffer, n)) out += VoskResult.words(rec.result)
                        }
                    }
                    out + VoskResult.words(rec.finalResult)
                }
            } catch (e: java.io.IOException) {
                throw ProviderException("Cihazdaki ses tanıma açılamadı. Telefonda yaklaşık 100 MB boş yer gerekir.", cause = e)
            } catch (e: UnsatisfiedLinkError) {
                throw ProviderException("Cihazdaki ses tanıma bu telefonda çalışmıyor. Ayarlardan “Kendim değerlendiririm” seçilebilir.", cause = e)
            }
        }
    }
}
