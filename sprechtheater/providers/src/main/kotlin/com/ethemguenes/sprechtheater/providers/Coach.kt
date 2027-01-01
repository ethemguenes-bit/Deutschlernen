package com.ethemguenes.sprechtheater.providers

import com.ethemguenes.sprechtheater.core.*
import kotlinx.serialization.Serializable
import kotlinx.serialization.json.Json

/** Dil modelinin öğretmenlik görevleri. Hangi sağlayıcı olduğunu bilmez. */
class Coach(private val chat: ChatProvider) {
    private val json = Json { ignoreUnknownKeys = true; isLenient = true; explicitNulls = false; coerceInputValues = true }

    @Serializable private data class Fix(val wrong: String = "", val right: String = "", val whyTr: String = "")
    @Serializable private data class Judged(val ok: Boolean = false, val fixes: List<Fix> = emptyList(), val better: String = "")
    @Serializable private data class Reply(val reply: String = "", val replyTr: String = "", val fixes: List<Fix> = emptyList())
    @Serializable private data class Analysed(val level: String = "", val sentences: List<Item> = emptyList())
    @Serializable private data class Item(
        val tr: String = "", val situation: String = "", val words: List<Word> = emptyList(), val pattern: Word? = null,
        val alternatives: List<String> = emptyList(), val stress: List<String> = emptyList(), val transforms: List<Transform> = emptyList(),
    )

    /** Söylenen, hedef anlamı doğru Almancayla veriyor mu? Ezber metninden farklı olması hata değildir. */
    suspend fun judge(heard: String, meaningTr: String, example: String): Evaluation {
        val system = """
            Du prüfst gesprochenes Deutsch eines türkischsprachigen Lernenden. Der Text stammt aus einer Spracherkennung: Groß-/Kleinschreibung, Satzzeichen, Füllwörter, Wiederholungen und Selbstkorrekturen ignorieren.
            Die Äußerung ist richtig, wenn sie die Absicht ausdrückt und grammatisch korrekt ist. Sie muss NICHT mit dem Beispiel übereinstimmen.
            Nenne höchstens zwei Fehler, die wichtigsten zuerst. Erkläre jeden auf Türkisch in einem kurzen Satz.
            JSON: {"ok":bool,"fixes":[{"wrong":"","right":"","whyTr":""}],"better":"korrigierter Satz"}
        """.trimIndent()
        val r = ask<Judged>(system, "Absicht (Türkisch): $meaningTr\nBeispiel: $example\nGesagt: $heard")
        val issues = r.fixes.toIssues()
        return Evaluation(
            verdict = if (r.ok && issues.isEmpty()) Verdict.CORRECT_OTHER_WORDS else Verdict.NEEDS_WORK,
            heard = heard, issues = issues, reference = r.better.ifBlank { example },
            noteTr = if (r.ok && issues.isEmpty()) "Metindekinden farklı söyledin, doğru ve anlaşılır." else "",
        )
    }

    /** Rol oyununda bir tur: en fazla iki düzeltme ve tek soruluk bir karşılık. */
    suspend fun roleplay(lesson: Lesson, history: List<Pair<String, String>>, lastQuestion: String, heard: String): Evaluation {
        val rp = lesson.rolePlay
        val system = """
            Rollenspiel auf Deutsch, Niveau ${lesson.level}. Du spielst: ${rp.partnerRole}. Die lernende Person spielt: ${rp.userRole}.
            Situation: ${lesson.scenarioTr} ${rp.introTr}
            Diese Sätze übt die Person, gib ihr Gelegenheit, sie zu benutzen: ${lesson.sentences.joinToString(" | ") { it.de }}
            Regeln: Bleib in der Rolle. Ein bis zwei kurze Sätze auf Niveau ${lesson.level}. Genau EINE Frage, am Ende. Bring ab und zu eine unerwartete, aber alltägliche Wendung.
            Die Äußerung stammt aus einer Spracherkennung: Groß-/Kleinschreibung, Satzzeichen, Füllwörter, Wiederholungen ignorieren.
            Korrigiere höchstens zwei echte Fehler der letzten Äußerung, erklärt auf Türkisch in je einem kurzen Satz. Andere richtige Formulierungen sind kein Fehler.
            JSON: {"reply":"","replyTr":"türkische Übersetzung","fixes":[{"wrong":"","right":"","whyTr":""}]}
        """.trimIndent()
        val messages = ArrayList<ChatMessage>()
        for ((q, a) in history) { messages += ChatMessage(ChatMessage.Role.ASSISTANT, q); messages += ChatMessage(ChatMessage.Role.USER, a) }
        messages += ChatMessage(ChatMessage.Role.ASSISTANT, lastQuestion)
        messages += ChatMessage(ChatMessage.Role.USER, heard)
        // Mesaj dizisi kullanıcıyla başlamalı.
        val r = ask<Reply>(system, listOf(ChatMessage(ChatMessage.Role.USER, "(Das Gespräch beginnt.)")) + messages)
        val issues = r.fixes.toIssues()
        return Evaluation(
            if (issues.isEmpty()) Verdict.CORRECT else Verdict.NEEDS_WORK, heard, issues = issues,
            replyDe = OneQuestion.enforce(r.reply).ifBlank { throw ProviderException("Yapay zekâ boş cevap verdi.") },
            replyTr = OneQuestion.enforce(r.replyTr),
        )
    }

    /** Serbest konuşma: konuya göre geri bildirim. */
    suspend fun freeTalk(taskTr: String, level: Level, heard: String): Evaluation =
        judge(heard, "Serbest görev (seviye $level): $taskTr. Kısa da olsa göreve uygun her anlatım kabul edilir.", "")

    /** Kullanıcının metni: çeviri, seviye, kalıplar, alternatifler ve dönüştürme görevleri. */
    suspend fun analyse(lesson: Lesson): Lesson {
        val system = """
            Du bereitest einen deutschen Text für türkischsprachige Lernende auf. Für jeden nummerierten Satz genau ein Eintrag in gleicher Reihenfolge:
            tr = natürliche türkische Übersetzung; situation = kurze türkische Regieanweisung, was die Person sagen soll, ohne deutsche Wörter;
            words = 2–4 wichtige Wörter, Nomen mit Artikel {"de","tr"}; pattern = nützliches Satzmuster {"de":"Ich brauche …","tr":"Bana … lazım"};
            alternatives = 1–3 gleichbedeutende, korrekte Sätze; stress = 1–2 betonte Wörter genau wie im Satz;
            transforms = 2 Umformungsaufgaben {"askTr":"türkische Anweisung","de":"Lösung","accept":["weitere Lösungen"]}.
            level = A1, A2, B1, B2 oder C1 für den ganzen Text.
            JSON: {"level":"","sentences":[{"tr":"","situation":"","words":[],"pattern":{},"alternatives":[],"stress":[],"transforms":[]}]}
        """.trimIndent()
        val r = ask<Analysed>(system, lesson.sentences.mapIndexed { i, s -> "${i + 1}. ${s.de}" }.joinToString("\n"))
        if (r.sentences.size != lesson.sentences.size) throw ProviderException("Çeviri eksik geldi. Yeniden dene.")
        return lesson.copy(
            level = Level.entries.firstOrNull { it.name == r.level } ?: lesson.level,
            sentences = lesson.sentences.zip(r.sentences) { s, a ->
                s.copy(
                    tr = s.tr.ifBlank { a.tr }, situation = a.situation, words = a.words, pattern = a.pattern?.takeIf { it.de.isNotBlank() } ?: s.pattern,
                    alternatives = a.alternatives, stress = a.stress.filter { s.de.contains(it, ignoreCase = true) }, transforms = a.transforms.filter { it.de.isNotBlank() },
                )
            },
            note = "Çeviri ve analiz yapay zekâyla hazırlandı; hata içerebilir.",
        )
    }

    private fun List<Fix>.toIssues() = filter { it.whyTr.isNotBlank() && it.right.isNotBlank() && it.right != it.wrong }.take(Evaluation.MAX_ISSUES)
        .map { Issue(IssueKind.AI, (if (it.wrong.isBlank()) "„${it.right}“" else "„${it.wrong}“ → „${it.right}“") + ": " + it.whyTr) }

    private suspend inline fun <reified T> ask(system: String, user: String): T = ask(system, listOf(ChatMessage(ChatMessage.Role.USER, user)))
    private suspend inline fun <reified T> ask(system: String, messages: List<ChatMessage>): T {
        val text = chat.complete(system, messages, jsonOnly = true)
        val start = text.indexOf('{'); val end = text.lastIndexOf('}')
        if (start < 0 || end <= start) throw ProviderException("Yapay zekânın cevabı okunamadı. Yeniden dene.")
        return runCatching { json.decodeFromString<T>(text.substring(start, end + 1)) }
            .getOrElse { throw ProviderException("Yapay zekânın cevabı okunamadı. Yeniden dene.", cause = it) }
    }
}
