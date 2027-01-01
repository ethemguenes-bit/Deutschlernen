package com.ethemguenes.sprechtheater.core

import java.io.File
import java.io.RandomAccessFile
import java.nio.ByteBuffer
import java.nio.ByteOrder

/** 16 kHz, tek kanal, 16 bit PCM WAV. Duraklatıp devam edince aynı dosyanın sonuna eklenir. */
object Wav {
    const val RATE = 16_000
    const val HEADER = 44

    fun header(pcmBytes: Int): ByteArray = ByteBuffer.allocate(HEADER).order(ByteOrder.LITTLE_ENDIAN).apply {
        put("RIFF".toByteArray()); putInt(36 + pcmBytes); put("WAVEfmt ".toByteArray())
        putInt(16); putShort(1); putShort(1); putInt(RATE); putInt(RATE * 2); putShort(2); putShort(16)
        put("data".toByteArray()); putInt(pcmBytes)
    }.array()

    fun finish(file: File) = RandomAccessFile(file, "rw").use { f ->
        val pcm = (f.length() - HEADER).coerceAtLeast(0).toInt()
        f.seek(0); f.write(header(pcm))
    }

    fun millis(file: File): Long = ((file.length() - HEADER).coerceAtLeast(0)) * 1000 / (RATE * 2)

    /** Haricî servislerin dosya sınırı için: uzun kaydı parçalara böler (kısa kayıtta dosyanın kendisi). */
    fun chunks(file: File, maxPcmBytes: Int): List<ByteArray> {
        val pcm = file.readBytes().let { it.copyOfRange(minOf(HEADER, it.size), it.size) }
        val step = maxPcmBytes - maxPcmBytes % 2
        return (pcm.indices step step).map { at ->
            val part = pcm.copyOfRange(at, minOf(pcm.size, at + step))
            header(part.size) + part
        }
    }

    private const val FRAME = RATE * 2 / 10 // 100 ms
    private const val RUN = 30              // 3 sn'den kısa sessizliğe dokunulmaz
    private const val EDGE = 10             // kesilen sessizliğin iki yanında 1 sn kalır

    /**
     * Transkripsiyona verilecek bölümler (ses verisi içinde bayt aralıkları). Kullanıcı dakikalarca düşünebilir; telefon o sessizliği
     * çözmek için ayrıca bekletmesin. Yalnız 3 sn'den uzun ve konuşmadan en az 26 dB sessiz bölümün ortası atlanır: gürültülü odada
     * hiçbir şey atlanmaz, kısık söylenen kelime de sessizlik sayılmaz. Dosyanın kendisi değişmez.
     */
    fun speechParts(file: File): List<LongRange> {
        val rms = ArrayList<Double>(); val b = ByteArray(FRAME); var size = 0L
        file.inputStream().buffered().use { input ->
            input.skip(HEADER.toLong())
            while (true) {
                val n = input.readNBytes(b); if (n < 2) break
                var sum = 0.0
                for (i in 0 until n - 1 step 2) { val v = (b[i + 1].toInt() shl 8) or (b[i].toInt() and 0xff); sum += v.toDouble() * v }
                rms += Math.sqrt(sum / (n / 2)); size += n
            }
        }
        if (size == 0L) return emptyList()
        // En yüksek sesli bir saniyenin ortancası: tek bir tıkırtı ölçüyü bozmaz.
        val loud = rms.sortedDescending().take(10).let { it[it.size / 2] }
        val limit = maxOf(30.0, loud * 0.05)
        val parts = ArrayList<LongRange>(); var start = 0; var i = 0
        while (i < rms.size) {
            if (rms[i] >= limit) { i++; continue }
            val from = i; while (i < rms.size && rms[i] < limit) i++
            if (i - from > RUN) { parts += start.toLong() * FRAME until (from + EDGE).toLong() * FRAME; start = i - EDGE }
        }
        parts += start.toLong() * FRAME until size
        return parts
    }

    private fun java.io.InputStream.readNBytes(into: ByteArray): Int { var n = 0; while (n < into.size) { val k = read(into, n, into.size - n); if (k < 0) break; n += k }; return n }

    /** [speechParts] bölümlerini yarım saniyelik parçalarla sırayla verir. */
    inline fun readSpeech(file: File, onChunk: (ByteArray, Int) -> Unit) = RandomAccessFile(file, "r").use { f ->
        val buffer = ByteArray(RATE)
        for (p in speechParts(file)) {
            f.seek(HEADER + p.first); var left = p.last - p.first + 1
            while (left > 0) { val n = f.read(buffer, 0, minOf(left, buffer.size.toLong()).toInt()); if (n <= 0) break; onChunk(buffer, n); left -= n }
        }
    }
}
