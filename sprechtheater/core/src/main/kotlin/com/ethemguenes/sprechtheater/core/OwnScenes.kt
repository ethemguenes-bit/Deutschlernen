package com.ethemguenes.sprechtheater.core

import kotlinx.serialization.Serializable
import kotlinx.serialization.SerializationException
import kotlinx.serialization.encodeToString
import kotlinx.serialization.json.JsonObject
import kotlinx.serialization.json.decodeFromJsonElement

/** Dışa aktarılan dosyanın zarfı. [version] biçim sürümüdür; daha yeni bir sürüm okunmaya çalışılmaz. */
@Serializable
data class SceneFile(val format: String = FORMAT, val version: Int = VERSION, val scenes: List<Lesson>) {
    companion object { const val FORMAT = "sprechtheater-sahne"; const val VERSION = 2 }
}

class SceneFileException(message: String) : Exception(message)

object OwnScenes {
    const val MAX_BYTES = 2_000_000
    private const val MAX_SCENES = 200
    private const val MAX_LINES = 60

    fun export(scenes: List<Lesson>): String = LessonJson.json.encodeToString(SceneFile(scenes = scenes))

    /**
     * Zarf, tek sahne ya da sahne listesi kabul edilir. Hata iletileri kullanıcıya gösterilir.
     * Kimlikler yenilenir: içe aktarma var olan bir sahnenin ya da ilerlemenin üstüne yazamaz.
     */
    fun import(text: String, idBase: String): List<Lesson> {
        if (text.length > MAX_BYTES) throw SceneFileException("Dosya çok büyük (en fazla 2 MB).")
        val scenes = try {
            val root = LessonJson.json.parseToJsonElement(text)
            when {
                root is JsonObject && "scenes" in root -> LessonJson.json.decodeFromJsonElement<SceneFile>(root).also {
                    if (it.format != SceneFile.FORMAT) throw SceneFileException("Bu dosya SprechTheater sahne dosyası değil.")
                    if (it.version > SceneFile.VERSION) throw SceneFileException("Dosya daha yeni bir uygulama sürümünden. Uygulamayı güncelle.")
                }.scenes
                root is JsonObject -> listOf(LessonJson.json.decodeFromJsonElement<Lesson>(root))
                else -> LessonJson.json.decodeFromJsonElement<List<Lesson>>(root)
            }
        } catch (e: SerializationException) { throw SceneFileException("Dosya okunamadı: JSON biçimi ya da zorunlu bir alan hatalı.")
        } catch (e: IllegalArgumentException) { throw SceneFileException("Dosya okunamadı: beklenmeyen bir değer var.") }
        if (scenes.isEmpty()) throw SceneFileException("Dosyada sahne yok.")
        if (scenes.size > MAX_SCENES) throw SceneFileException("Bir dosyada en fazla $MAX_SCENES sahne olabilir.")
        return scenes.mapIndexed { i, l -> check(l, i + 1); l.copy(id = "$idBase-${i + 1}", custom = true, schema = 2) }
    }

    fun problems(l: Lesson): List<String> = buildList {
        if (l.titleDe.isBlank()) add("Başlık boş")
        if (l.sentences.isEmpty()) add("En az bir ezber cümlesi gerekli")
        if (l.sentences.any { it.de.isBlank() } || l.dialogue.any { it.de.isBlank() }) add("Boş Almanca söz var")
        if (l.dialogue.size > MAX_LINES || l.sentences.size > MAX_LINES) add("En fazla $MAX_LINES söz olabilir")
        if (l.dialogue.any { it.who != "P" && it.who != "S" }) add("Konuşan yalnız P ya da S olabilir")
        if (l.dialogue.any { d -> d.sentence?.let { it !in l.sentences.indices } == true }) add("Ezber cümlesi sırası hatalı")
        if (l.branches.any { b -> l.dialogue.getOrNull(b.at)?.mine != true || b.back != null && b.back !in b.at + 1..l.dialogue.size }) add("Dallanma yeri hatalı")
    }
    private fun check(l: Lesson, n: Int) { problems(l).firstOrNull()?.let { throw SceneFileException("$n. sahne: $it.") } }

    /** Kullanıcının yazdığı karşılıklı konuşmadan sahne kurar; kendi sözleri ezber cümlesi olur. */
    fun build(id: String, titleDe: String, placeTr: String, partner: String, me: String, level: Level, lines: List<Line>): Lesson {
        val sentences = ArrayList<Sentence>()
        val dialogue = lines.filter { it.de.isNotBlank() }.mapIndexed { i, raw ->
            val l = raw.copy(de = raw.de.trim(), tr = raw.tr.trim(), sentence = null)
            if (!l.mine) l else {
                val before = lines.getOrNull(i - 1)?.takeIf { !it.mine }
                sentences += Sentence(l.de, l.tr, before?.let { "$partner: „${it.de}“ Cevabını ver." } ?: placeTr, pattern = PatternFinder.find(l.de), alternatives = l.alternatives)
                l.copy(sentence = sentences.lastIndex)
            }
        }
        return Lesson(id, "Kendi diyaloğum", level, titleDe.trim(), "Kendi diyaloğum", placeTr, sentences, RolePlay(partner, me, placeTr), listOf("Bu sahneyi kendi cümlelerinle anlat."),
            custom = true, schema = 2, dialogue = dialogue)
    }
}
