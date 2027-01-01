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
}
