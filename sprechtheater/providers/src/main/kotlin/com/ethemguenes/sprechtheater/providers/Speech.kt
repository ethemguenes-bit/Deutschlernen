package com.ethemguenes.sprechtheater.providers

import com.ethemguenes.sprechtheater.core.GermanText
import com.ethemguenes.sprechtheater.core.HeardWord
import com.ethemguenes.sprechtheater.core.Wav
import kotlinx.serialization.json.buildJsonObject
import kotlinx.serialization.json.contentOrNull
import kotlinx.serialization.json.doubleOrNull
import kotlinx.serialization.json.jsonArray
import kotlinx.serialization.json.jsonObject
import kotlinx.serialization.json.jsonPrimitive
import kotlinx.serialization.json.put
import okhttp3.MediaType.Companion.toMediaType
import okhttp3.MultipartBody
import okhttp3.Request
import okhttp3.RequestBody.Companion.toRequestBody
import java.io.File
import java.util.Base64

/** OpenAI /audio/transcriptions ve uyumlu servisler. Uzun kayıt dosya sınırına göre parçalanır. */
class OpenAiTranscription(
    private val key: String, private val model: String, private val baseUrl: String, private val maxBytes: Int = 24_000_000,
) : TranscriptionProvider {
    override suspend fun transcribe(wav: File): List<HeardWord> = Wav.chunks(wav, maxBytes).flatMap { part ->
        val form = MultipartBody.Builder().setType(MultipartBody.FORM)
            .addFormDataPart("model", model).addFormDataPart("language", "de")
            // Öğrencinin hatası düzeltilmeden yazılsın: hata bulabilmek için gerekli.
            .addFormDataPart("prompt", "Ein Deutschlerner spricht. Wörtlich transkribieren, auch Fehler: ich habe eine Paket, ähm, er hat gesagen.")
            .addFormDataPart("file", "aufnahme.wav", part.toRequestBody("audio/wav".toMediaType())).build()
        val res = Http.send(
            Request.Builder().url(Http.url(baseUrl, "/audio/transcriptions")).header("Authorization", "Bearer $key").post(form).build(),
        )
        GermanText.words(res.jsonObject["text"]?.jsonPrimitive?.contentOrNull.orEmpty()).map { HeardWord(it) }
    }
    companion object { const val DEFAULT_MODEL = "gpt-4o-transcribe" }
}

/** Azure Speech telaffuz değerlendirmesi: sesin kendisini puanlar; transkripsiyon metninden puan üretmez. */
class AzurePronunciation(private val key: String, private val region: String, private val baseUrl: String? = null) : PronunciationProvider {
    override suspend fun assess(wav: File, reference: String): PronunciationReport {
        if (!Regex("[a-z0-9-]+").matches(region)) throw ProviderException("Azure bölgesi eksik ya da hatalı (ör. westeurope).")
        if (Wav.millis(wav) > MAX_MILLIS) throw ProviderException("Telaffuz değerlendirmesi en fazla 30 saniyelik kayıtla çalışır.")
        val config = buildJsonObject {
            put("ReferenceText", reference); put("GradingSystem", "HundredMark"); put("Granularity", "Word"); put("Dimension", "Comprehensive")
        }
        val base = baseUrl ?: "https://$region.stt.speech.microsoft.com"
        val res = Http.send(
            Request.Builder().url(Http.url(base, "/speech/recognition/conversation/cognitiveservices/v1?language=de-DE&format=detailed"))
                .header("Ocp-Apim-Subscription-Key", key).header("Accept", "application/json")
                .header("Pronunciation-Assessment", Base64.getEncoder().encodeToString(config.toString().toByteArray()))
                // Azure'un belgelediği tür tırnaksızdır; OkHttp MediaType bunu kabul etmediği için başlık olarak yazılır.
                .header("Content-Type", "audio/wav; codecs=audio/pcm; samplerate=16000")
                .post(wav.readBytes().toRequestBody(null)).build(),
        ).jsonObject
        if (res["RecognitionStatus"]?.jsonPrimitive?.contentOrNull != "Success") throw ProviderException("Telaffuz değerlendirilemedi: konuşma algılanamadı.")
        val best = res["NBest"]?.jsonArray?.firstOrNull()?.jsonObject ?: throw ProviderException("Telaffuz sonucu boş geldi.")
        // REST cevabında puanlar doğrudan ya da "PronunciationAssessment" altında gelebilir.
        fun score(o: kotlinx.serialization.json.JsonObject, name: String) =
            ((o["PronunciationAssessment"]?.jsonObject ?: o)[name]?.jsonPrimitive?.doubleOrNull ?: 0.0).toInt()
        return PronunciationReport(
            score(best, "AccuracyScore"), score(best, "FluencyScore"), score(best, "CompletenessScore"),
            best["Words"]?.jsonArray.orEmpty().map { it.jsonObject }
                .map { WeakWord(it["Word"]?.jsonPrimitive?.contentOrNull.orEmpty(), score(it, "AccuracyScore")) }
                .filter { it.accuracy < 70 }.sortedBy { it.accuracy }.take(2),
        )
    }
    companion object { const val MAX_MILLIS = 30_000L }
}
