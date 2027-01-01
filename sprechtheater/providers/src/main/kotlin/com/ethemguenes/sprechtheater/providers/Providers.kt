package com.ethemguenes.sprechtheater.providers

import com.ethemguenes.sprechtheater.core.HeardWord
import java.io.File

/**
 * Haricî servislerin değiştirilebilir sözleşmeleri. Yeni bir sağlayıcı eklemek için yalnızca
 * ilgili arayüzü uygulamak ve [ProviderFactory]'ye bir satır eklemek gerekir.
 */
interface ChatProvider {
    /** [jsonOnly]: cevap tek bir JSON nesnesi olmalı. */
    suspend fun complete(system: String, messages: List<ChatMessage>, jsonOnly: Boolean = false): String
}

data class ChatMessage(val role: Role, val text: String) { enum class Role { USER, ASSISTANT } }

interface TranscriptionProvider {
    /** 16 kHz mono WAV. Kayıt bittikten sonra, kullanıcı istediğinde çağrılır. */
    suspend fun transcribe(wav: File): List<HeardWord>
    /** Varsa modeli önceden yükler; ses dinlemez. Hata vermez, asıl hata [transcribe] sırasında söylenir. */
    suspend fun warmUp() = Unit
}

interface PronunciationProvider {
    suspend fun assess(wav: File, reference: String): PronunciationReport
}

data class PronunciationReport(val accuracy: Int, val fluency: Int, val completeness: Int, val weakWords: List<WeakWord>)
data class WeakWord(val word: String, val accuracy: Int)

/** Kullanıcıya gösterilebilir Türkçe ileti taşır; anahtar ya da istek içeriği taşımaz. */
class ProviderException(message: String, val code: Int = 0, cause: Throwable? = null) : Exception(message, cause)

enum class ChatKind(val titleTr: String, val defaultModel: String, val defaultUrl: String) {
    ANTHROPIC("Anthropic (Claude)", "claude-opus-5-6", "https://api.anthropic.com"),
    OPENAI_COMPATIBLE("OpenAI uyumlu", "gpt-5.4-mini", "https://api.openai.com/v1"),
}

object ProviderFactory {
    fun chat(kind: ChatKind, key: String, model: String, baseUrl: String): ChatProvider = when (kind) {
        ChatKind.ANTHROPIC -> AnthropicChat(key, model.ifBlank { kind.defaultModel }, baseUrl.ifBlank { kind.defaultUrl })
        ChatKind.OPENAI_COMPATIBLE -> OpenAiChat(key, model.ifBlank { kind.defaultModel }, baseUrl.ifBlank { kind.defaultUrl })
    }
    fun transcription(key: String, model: String, baseUrl: String): TranscriptionProvider =
        OpenAiTranscription(key, model.ifBlank { OpenAiTranscription.DEFAULT_MODEL }, baseUrl.ifBlank { "https://api.openai.com/v1" })
    fun pronunciation(key: String, region: String): PronunciationProvider = AzurePronunciation(key, region)
}
