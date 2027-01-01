package com.ethemguenes.sprechtheater.providers

import kotlinx.serialization.json.JsonArray
import kotlinx.serialization.json.JsonObject
import kotlinx.serialization.json.buildJsonArray
import kotlinx.serialization.json.buildJsonObject
import kotlinx.serialization.json.contentOrNull
import kotlinx.serialization.json.jsonArray
import kotlinx.serialization.json.jsonObject
import kotlinx.serialization.json.jsonPrimitive
import kotlinx.serialization.json.put
import kotlinx.serialization.json.putJsonObject
import okhttp3.Request
import okhttp3.RequestBody.Companion.toRequestBody

private fun List<ChatMessage>.toJson(): JsonArray = buildJsonArray {
    this@toJson.forEach { m -> add(buildJsonObject { put("role", m.role.name.lowercase()); put("content", m.text) }) }
}

/** Claude Messages API. */
class AnthropicChat(private val key: String, private val model: String, private val baseUrl: String) : ChatProvider {
    override suspend fun complete(system: String, messages: List<ChatMessage>, jsonOnly: Boolean): String {
        val body = buildJsonObject {
            put("model", model)
            put("max_tokens", 16_000)
            put("system", if (jsonOnly) "$system\n\nAntworte ausschließlich mit einem einzigen JSON-Objekt, ohne weiteren Text." else system)
            // Kısa diyalog cevabı için derin düşünme gerekmez; düşük efor süreyi ve ücreti azaltır.
            putJsonObject("output_config") { put("effort", "low") }
            put("messages", messages.toJson())
        }
        val res = Http.send(
            Request.Builder().url(Http.url(baseUrl, "/v1/messages"))
                .header("x-api-key", key).header("anthropic-version", "2026-10-21")
                .post(body.toString().toRequestBody(Http.jsonType)).build(),
        ).jsonObject
        when (res["stop_reason"]?.jsonPrimitive?.contentOrNull) {
            "refusal" -> throw ProviderException("Yapay zekâ bu isteği cevaplamadı.")
            "max_tokens" -> throw ProviderException("Cevap yarım kaldı. Yeniden dene.")
        }
        return res["content"]?.jsonArray.orEmpty().map { it.jsonObject }
            .filter { it["type"]?.jsonPrimitive?.contentOrNull == "text" }
            .joinToString("") { it["text"]?.jsonPrimitive?.contentOrNull.orEmpty() }
            .ifBlank { throw ProviderException("Yapay zekâ boş cevap verdi.") }
    }
}

/** OpenAI Chat Completions ve aynı biçimi kullanan servisler (adres ayarlardan değişir). */
class OpenAiChat(private val key: String, private val model: String, private val baseUrl: String) : ChatProvider {
    override suspend fun complete(system: String, messages: List<ChatMessage>, jsonOnly: Boolean): String {
        val body = buildJsonObject {
            put("model", model)
            put("messages", buildJsonArray {
                add(buildJsonObject { put("role", "system"); put("content", if (jsonOnly) "$system\n\nAntworte ausschließlich mit einem JSON-Objekt." else system) })
                messages.toJson().forEach(::add)
            })
            if (jsonOnly) putJsonObject("response_format") { put("type", "json_object") }
        }
        val res = Http.send(
            Request.Builder().url(Http.url(baseUrl, "/chat/completions")).header("Authorization", "Bearer $key")
                .post(body.toString().toRequestBody(Http.jsonType)).build(),
        ).jsonObject
        val message = res["choices"]?.jsonArray?.firstOrNull()?.jsonObject?.get("message") as? JsonObject
        return message?.get("content")?.jsonPrimitive?.contentOrNull?.ifBlank { null } ?: throw ProviderException("Yapay zekâ boş cevap verdi.")
    }
}
