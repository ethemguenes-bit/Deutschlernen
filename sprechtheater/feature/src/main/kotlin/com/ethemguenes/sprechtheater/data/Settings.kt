package com.ethemguenes.sprechtheater.data

import android.content.Context
import android.content.SharedPreferences
import android.security.keystore.KeyGenParameterSpec
import android.security.keystore.KeyProperties
import android.util.Base64
import androidx.core.content.edit
import com.ethemguenes.sprechtheater.core.Category
import com.ethemguenes.sprechtheater.core.Level
import com.ethemguenes.sprechtheater.core.Pack
import com.ethemguenes.sprechtheater.core.Profile
import com.ethemguenes.sprechtheater.providers.ChatKind
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import java.security.KeyStore
import javax.crypto.Cipher
import javax.crypto.KeyGenerator
import javax.crypto.SecretKey
import javax.crypto.spec.GCMParameterSpec

enum class ThemeMode(val titleTr: String) { SYSTEM("Telefon ayarı"), LIGHT("Açık"), DARK("Koyu") }

enum class Checker(val titleTr: String, val descriptionTr: String) {
    DEVICE("Cihazda kontrol", "Ücretsiz, internetsiz. Sesin telefondan çıkmaz."),
    CLOUD("Haricî transkripsiyon", "Ücretli API. Ses, onayınla seçtiğin servise gönderilir."),
    SELF("Kendim değerlendiririm", "Ses tanıma kullanılmaz; örnekle karşılaştırıp kararı sen verirsin."),
}

data class Settings(
    val level: Level = Level.A2,
    val minutes: Int = 15,
    val theme: ThemeMode = ThemeMode.SYSTEM,
    val textScale: Float = 1f,
    val checker: Checker = Checker.DEVICE,
    val partnerSpeaks: Boolean = true,
    val keepRecordings: Boolean = true,
    val activeLesson: String? = null,
    val aiRoleplay: Boolean = false,
    val chatKind: ChatKind = ChatKind.ANTHROPIC,
    val chatModel: String = "",
    val chatUrl: String = "",
    val speechModel: String = "",
    val speechUrl: String = "",
    val azureRegion: String = "",
    /** Sesin haricî servise gönderilmesine verilen onay. */
    val audioConsent: Boolean = false,
    /** Yazıya dökülen cümlelerin yapay zekâ servisine gönderilmesine verilen onay. */
    val textConsent: Boolean = false,
    val pack: Pack? = null,
    val topics: Set<Category> = emptySet(),
    /** Program soruları bir kez yanıtlandı. */
    val profileSet: Boolean = false,
    /** Stüdyoda çalışılan sahne; seçilmediyse haftanın sahnesi. */
    val studioLesson: String? = null,
    /** Ücretli servislere bir ayda en çok kaç istek gidebilir. */
    val aiLimit: Int = 200,
    val aiMonth: String = "",
    val aiCalls: Int = 0,
) {
    val profile get() = Profile(level, minutes, pack, topics)
    fun callsIn(month: String) = if (aiMonth == month) aiCalls else 0
}

class SettingsStore(context: Context) {
    private val prefs: SharedPreferences = context.getSharedPreferences("sprechtheater", Context.MODE_PRIVATE)
    private val state = MutableStateFlow(read())
    val flow: StateFlow<Settings> = state
    val value get() = state.value

    fun update(change: (Settings) -> Settings) {
        val s = change(state.value)
        prefs.edit {
            putString("level", s.level.name); putInt("minutes", s.minutes); putString("theme", s.theme.name); putFloat("textScale", s.textScale)
            putString("checker", s.checker.name); putBoolean("partnerSpeaks", s.partnerSpeaks); putBoolean("keepRecordings", s.keepRecordings)
            putString("activeLesson", s.activeLesson); putBoolean("aiRoleplay", s.aiRoleplay); putString("chatKind", s.chatKind.name)
            putString("chatModel", s.chatModel); putString("chatUrl", s.chatUrl); putString("speechModel", s.speechModel); putString("speechUrl", s.speechUrl)
            putString("azureRegion", s.azureRegion); putBoolean("audioConsent", s.audioConsent); putBoolean("textConsent", s.textConsent)
            putString("pack", s.pack?.id); putStringSet("topics", s.topics.map { it.id }.toSet()); putBoolean("profileSet", s.profileSet); putString("studioLesson", s.studioLesson)
            putInt("aiLimit", s.aiLimit); putString("aiMonth", s.aiMonth); putInt("aiCalls", s.aiCalls)
        }
        state.value = s
    }

    private inline fun <reified T : Enum<T>> enum(key: String, default: T) = enumValues<T>().firstOrNull { it.name == prefs.getString(key, null) } ?: default
    private fun text(key: String) = prefs.getString(key, "").orEmpty()
    private fun read() = Settings().let { d ->
        Settings(
            enum("level", d.level), prefs.getInt("minutes", d.minutes), enum("theme", d.theme), prefs.getFloat("textScale", d.textScale),
            enum("checker", d.checker), prefs.getBoolean("partnerSpeaks", d.partnerSpeaks), prefs.getBoolean("keepRecordings", d.keepRecordings),
            prefs.getString("activeLesson", null), prefs.getBoolean("aiRoleplay", d.aiRoleplay), enum("chatKind", d.chatKind), text("chatModel"), text("chatUrl"),
            text("speechModel"), text("speechUrl"), text("azureRegion"), prefs.getBoolean("audioConsent", false), prefs.getBoolean("textConsent", false),
            Pack.of(prefs.getString("pack", "").orEmpty()), prefs.getStringSet("topics", null).orEmpty().mapNotNull(Category::of).toSet(), prefs.getBoolean("profileSet", false),
            prefs.getString("studioLesson", null), prefs.getInt("aiLimit", d.aiLimit), text("aiMonth"), prefs.getInt("aiCalls", 0),
        )
    }
}

enum class SecretName { CHAT, SPEECH, AZURE }

interface Secrets {
    fun get(name: SecretName): String
    fun set(name: SecretName, value: String)
    fun has(name: SecretName) = get(name).isNotEmpty()
}

/** API anahtarları Android Keystore'daki anahtarla AES-GCM şifrelenir; düz metin diske yazılmaz. */
class KeystoreSecrets(context: Context) : Secrets {
    private val prefs = context.getSharedPreferences("sprechtheater_keys", Context.MODE_PRIVATE)

    private fun key(): SecretKey {
        val store = KeyStore.getInstance("AndroidKeyStore").apply { load(null) }
        (store.getKey(ALIAS, null) as? SecretKey)?.let { return it }
        return KeyGenerator.getInstance(KeyProperties.KEY_ALGORITHM_AES, "AndroidKeyStore").apply {
            init(
                KeyGenParameterSpec.Builder(ALIAS, KeyProperties.PURPOSE_ENCRYPT or KeyProperties.PURPOSE_DECRYPT)
                    .setBlockModes(KeyProperties.BLOCK_MODE_GCM).setEncryptionPaddings(KeyProperties.ENCRYPTION_PADDING_NONE).build(),
            )
        }.generateKey()
    }

    override fun get(name: SecretName): String {
        val raw = prefs.getString(name.name, null) ?: return ""
        return runCatching {
            val b = Base64.decode(raw, Base64.NO_WRAP)
            val cipher = Cipher.getInstance("AES/GCM/NoPadding")
            cipher.init(Cipher.DECRYPT_MODE, key(), GCMParameterSpec(128, b, 0, 12))
            String(cipher.doFinal(b, 12, b.size - 12))
        }.getOrDefault("") // Anahtar deposu sıfırlanmışsa kullanıcı anahtarı yeniden girer.
    }

    override fun set(name: SecretName, value: String) {
        if (value.isBlank()) return prefs.edit { remove(name.name) }
        val cipher = Cipher.getInstance("AES/GCM/NoPadding").apply { init(Cipher.ENCRYPT_MODE, key()) }
        prefs.edit { putString(name.name, Base64.encodeToString(cipher.iv + cipher.doFinal(value.trim().toByteArray()), Base64.NO_WRAP)) }
    }

    private companion object { const val ALIAS = "sprechtheater.keys" }
}
