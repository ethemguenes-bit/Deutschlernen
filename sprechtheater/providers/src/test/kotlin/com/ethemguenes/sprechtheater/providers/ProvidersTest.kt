package com.ethemguenes.sprechtheater.providers

import com.ethemguenes.sprechtheater.core.*
import kotlinx.coroutines.runBlocking
import kotlinx.serialization.json.*
import okhttp3.mockwebserver.MockResponse
import okhttp3.mockwebserver.MockWebServer
import org.junit.*
import org.junit.Assert.*
import java.io.File
import java.util.Base64

class ProvidersTest {
    private val server = MockWebServer()
    private val base get() = server.url("/").toString().replace("localhost", "127.0.0.1")
    private val lesson = LessonJson.decode(File(System.getProperty("sprechtheater.root"), "feature/src/main/assets/dersler/a2-paket.json").readText())
    private fun wav(seconds: Double = 1.0) = File.createTempFile("ses", ".wav").apply { writeBytes(Wav.header(0) + ByteArray((seconds * 32000).toInt() / 2 * 2)); Wav.finish(this); deleteOnExit() }
    private fun body(s: String) = server.enqueue(MockResponse().setBody(s))
    private fun openAi(content: String) = body(buildJsonObject { putJsonArray("choices") { addJsonObject { putJsonObject("message") { put("content", content) } } } }.toString())
    private fun sent() = server.takeRequest()
    private fun failure(block: suspend () -> Unit): ProviderException = try { runBlocking { block() }; throw AssertionError("hata bekleniyordu") } catch (e: ProviderException) { e }

    @After fun stop() = server.shutdown()

    @Test fun `claude istegi ve cevabi`() = runBlocking {
        body("""{"stop_reason":"end_turn","content":[{"type":"thinking","thinking":""},{"type":"text","text":"Hallo"}]}""")
        assertEquals("Hallo", AnthropicChat("gizli", "claude-opus-5-6", base).complete("S", listOf(ChatMessage(ChatMessage.Role.USER, "Hi"))))
        val r = sent(); val j = Json.parseToJsonElement(r.body.readUtf8()).jsonObject
        assertEquals("/v1/messages", r.path); assertEquals("gizli", r.getHeader("x-api-key")); assertEquals("2026-10-21", r.getHeader("anthropic-version"))
        assertEquals("claude-opus-5-6", j["model"]!!.jsonPrimitive.content); assertNull(j["temperature"])
    }
    @Test fun `claude reddi anlasilir hataya donusur`() {
        body("""{"stop_reason":"refusal","content":[]}""")
        assertTrue("cevaplamadı" in failure { AnthropicChat("k", "m", base).complete("S", emptyList()) }.message!!)
    }
    @Test fun `hata iletileri anahtar tasimaz`() {
        for ((code, word) in listOf(401 to "anahtarı", 429 to "sınırına", 500 to "cevap vermiyor", 404 to "bulunamadı")) {
            server.enqueue(MockResponse().setResponseCode(code).setBody("""{"error":"key gizli-123"}"""))
            val e = failure { OpenAiChat("gizli-123", "m", base).complete("S", emptyList()) }
            assertEquals(code, e.code); assertTrue(e.message!!, word in e.message!!); assertFalse("gizli" in e.message!!)
        }
    }
    @Test fun `http adresi reddedilir`() { assertTrue("https" in failure { OpenAiChat("k", "m", "http://example.com").complete("S", emptyList()) }.message!!) }

    @Test fun `rol oyununda iki duzeltme ve tek soru siniri kodda zorlanir`() = runBlocking {
        openAi("""{"reply":"Oh! Von wem ist das? Und wie schwer?","replyTr":"Kimden? Ne kadar ağır?","fixes":[{"wrong":"a","right":"b","whyTr":"1"},{"wrong":"c","right":"d","whyTr":"2"},{"wrong":"e","right":"f","whyTr":"3"}]}""")
        val e = Coach(OpenAiChat("k", "m", base)).roleplay(lesson, listOf("Ja bitte?" to "ich habe paket"), "Was ist das?", "das ist paket")
        assertEquals(2, e.issues.size); assertEquals("Oh! Von wem ist das?", e.replyDe)
        val msgs = Json.parseToJsonElement(sent().body.readUtf8()).jsonObject["messages"]!!.jsonArray.map { it.jsonObject["role"]!!.jsonPrimitive.content }
        assertEquals(listOf("system", "user", "assistant", "user", "assistant", "user"), msgs)
    }
    @Test fun `bozuk json okunamadi hatasi verir`() { openAi("özür dilerim"); assertTrue("okunamadı" in failure { Coach(OpenAiChat("k", "m", base)).judge("x", "y", "z") }.message!!) }
    @Test fun `farkli ama dogru cumle kabul edilir`() = runBlocking {
        openAi("""```json
{"ok":true,"fixes":[],"better":"Das hier ist für Sie."}
```"""); assertEquals(Verdict.CORRECT_OTHER_WORDS, Coach(OpenAiChat("k", "m", base)).judge("das hier ist für sie", "…", "…").verdict)
    }
    @Test fun `metin analizinde cumle sayisi tutmazsa kabul edilmez`() {
        openAi("""{"level":"A2","sentences":[{"tr":"x"}]}"""); assertTrue("eksik" in failure { Coach(OpenAiChat("k", "m", base)).analyse(lesson) }.message!!)
    }
    @Test fun `uzun kayit parca parca yazilir`() = runBlocking {
        repeat(3) { body("""{"text":"teil $it"}""") }
        val h = OpenAiTranscription("k", "m", base, maxBytes = 40_000).transcribe(wav(3.0))
        assertEquals(listOf("teil", "0", "teil", "1", "teil", "2"), h.map { it.text })
        assertTrue("name=\"language\"" in sent().body.readUtf8())
    }
    @Test fun `azure telaffuz raporu`() = runBlocking {
        body("""{"RecognitionStatus":"Success","NBest":[{"AccuracyScore":81.0,"FluencyScore":70.0,"CompletenessScore":100.0,"Words":[{"Word":"Paket","AccuracyScore":40.0},{"Word":"ein","AccuracyScore":95.0}]}]}""")
        val r = AzurePronunciation("k", "westeurope", base).assess(wav(), "Ich habe ein Paket.")
        assertEquals(PronunciationReport(81, 70, 100, listOf(WeakWord("Paket", 40))), r)
        val cfg = String(Base64.getDecoder().decode(sent().getHeader("Pronunciation-Assessment")))
        assertTrue(cfg, "Ich habe ein Paket." in cfg)
    }
    @Test fun `azure uzun kaydi ve hatali bolgeyi gondermez`() {
        failure { AzurePronunciation("k", "westeurope", base).assess(wav(31.0), "x") }; failure { AzurePronunciation("k", "https://x", base).assess(wav(), "x") }
        assertEquals(0, server.requestCount)
    }
}
