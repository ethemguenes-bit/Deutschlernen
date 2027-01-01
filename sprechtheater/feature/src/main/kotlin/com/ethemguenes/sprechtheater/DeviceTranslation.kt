package com.ethemguenes.sprechtheater

import com.ethemguenes.sprechtheater.providers.ProviderException
import com.google.android.gms.tasks.Task
import com.google.mlkit.common.model.DownloadConditions
import com.google.mlkit.nl.translate.TranslateLanguage
import com.google.mlkit.nl.translate.Translation
import com.google.mlkit.nl.translate.TranslatorOptions
import kotlinx.coroutines.suspendCancellableCoroutine
import kotlin.coroutines.resume
import kotlin.coroutines.resumeWithException

/** Ücretsiz çeviri (Google ML Kit). Dil paketi ilk seferde iner; metin telefondan çıkmaz. */
class DeviceTranslation {
    suspend fun translate(sentences: List<String>): List<String> {
        val t = Translation.getClient(TranslatorOptions.Builder().setSourceLanguage(TranslateLanguage.GERMAN).setTargetLanguage(TranslateLanguage.TURKISH).build())
        return try {
            t.downloadModelIfNeeded(DownloadConditions.Builder().build()).wait("Çeviri paketi indirilemedi. İnternet bağlantısı ve yaklaşık 60 MB boş yer gerekir.")
            sentences.map { t.translate(it).wait("Çeviri yapılamadı.") }
        } finally { t.close() }
    }
    private suspend fun <T> Task<T>.wait(error: String): T = suspendCancellableCoroutine { c ->
        addOnSuccessListener { if (c.isActive) c.resume(it) }
        addOnFailureListener { if (c.isActive) c.resumeWithException(ProviderException(error, cause = it)) }
    }
}
