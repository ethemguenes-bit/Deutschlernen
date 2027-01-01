package com.ethemguenes.sprechtheater.providers

import kotlinx.coroutines.suspendCancellableCoroutine
import kotlinx.serialization.json.Json
import kotlinx.serialization.json.JsonElement
import okhttp3.Call
import okhttp3.Callback
import okhttp3.MediaType.Companion.toMediaType
import okhttp3.OkHttpClient
import okhttp3.Request
import okhttp3.Response
import java.io.IOException
import java.util.concurrent.TimeUnit
import kotlin.coroutines.resume
import kotlin.coroutines.resumeWithException

internal object Http {
    val json = Json { ignoreUnknownKeys = true }
    val jsonType = "application/json; charset=utf-8".toMediaType()
    private val client = OkHttpClient.Builder()
        .connectTimeout(20, TimeUnit.SECONDS).writeTimeout(120, TimeUnit.SECONDS).readTimeout(180, TimeUnit.SECONDS).build()

    fun url(base: String, path: String): String {
        val b = base.trim().trimEnd('/')
        if (!b.startsWith("https://") && !b.startsWith("http://localhost") && !b.startsWith("http://127.0.0.1"))
            throw ProviderException("Servis adresi https:// ile başlamalı.")
        return b + path
    }

    suspend fun send(request: Request): JsonElement = suspendCancellableCoroutine { cont ->
        val call = client.newCall(request)
        cont.invokeOnCancellation { call.cancel() }
        call.enqueue(object : Callback {
            override fun onFailure(call: Call, e: IOException) {
                if (cont.isActive) cont.resumeWithException(ProviderException("Servise ulaşılamadı. İnternet bağlantını kontrol et.", cause = e))
            }
            override fun onResponse(call: Call, response: Response) {
                val result = runCatching {
                    response.use { r ->
                        val body = r.body?.string().orEmpty()
                        if (!r.isSuccessful) throw ProviderException(explain(r.code), r.code)
                        json.parseToJsonElement(body)
                    }
                }.recoverCatching { throw it as? ProviderException ?: ProviderException("Servisin cevabı okunamadı.", cause = it) }
                if (cont.isActive) result.fold({ cont.resume(it) }, { cont.resumeWithException(it) })
            }
        })
    }

    private fun explain(code: Int) = when (code) {
        400, 422 -> "Servis isteği kabul etmedi ($code). Ayarlardaki model adını kontrol et."
        401, 403 -> "API anahtarı geçersiz ya da yetkisiz ($code)."
        402 -> "Servis hesabında bakiye yok ($code)."
        404 -> "Model ya da adres bulunamadı ($code)."
        413 -> "Kayıt bu servis için çok büyük ($code)."
        429 -> "Kullanım sınırına ulaşıldı ya da servis hesabında bakiye bitti ($code)."
        else -> "Servis şu an cevap vermiyor ($code)."
    }
}
