package tn.englishapp

import com.fasterxml.jackson.databind.ObjectMapper
import okhttp3.mockwebserver.MockResponse
import okhttp3.mockwebserver.MockWebServer
import org.junit.After
import org.junit.Assert.assertEquals
import org.junit.Assert.assertNull
import org.junit.Assert.assertTrue
import org.junit.Before
import org.junit.Test

/** Runs TutorClient against a local fake Messages API: checks the request shape and the reply parsing. */
class TutorClientTest {
    private lateinit var server: MockWebServer
    private var lastBody = ""
    private var lastBeta = ""
    private var lastKey = ""

    @Before
    fun start() { server = MockWebServer(); server.start() }

    @After
    fun stop() = server.shutdown()

    private fun enqueue(status: Int, body: String, times: Int = 1) = repeat(times) {
        server.enqueue(MockResponse().setResponseCode(status).setHeader("Content-Type", "application/json").setBody(body))
    }

    private fun captured() {
        val req = server.takeRequest()
        lastBody = req.body.readUtf8()
        lastBeta = req.getHeader("anthropic-beta") ?: ""
        // SDK 3.x sends the static credential as "Authorization: Bearer <key>".
        lastKey = req.getHeader("Authorization") ?: ""
    }

    private fun client() = TutorClient("sk-test-key", server.url("/").toString().trimEnd('/'))

    private fun message(text: String, stop: String = "end_turn") = ObjectMapper().writeValueAsString(
        mapOf(
            "id" to "msg_test", "type" to "message", "role" to "assistant", "model" to "claude-opus-5-5",
            "content" to listOf(mapOf("type" to "text", "text" to text)),
            "stop_reason" to stop, "stop_sequence" to null,
            "usage" to mapOf("input_tokens" to 10, "output_tokens" to 20)
        )
    )

    @Test
    fun sendsExpectedRequestAndParsesReply() {
        val reply = """{"reply":"Nice! What do you do?","reply_ar":"رائع! ماذا تعمل؟","correction":"I am a student.","explanation_ar":"لا تنسَ am","suggestions":["I work in a bank.","I am a teacher."]}"""
        enqueue(200, message(reply))
        val r = client().reply("You are a tutor.", listOf(TutorClient.Turn("user", "Hello"), TutorClient.Turn("assistant", "{\"reply\":\"Hi\"}"), TutorClient.Turn("user", "I student")))
        assertNull(r.code)
        assertEquals(reply, r.json)
        captured()

        val body = ObjectMapper().readTree(lastBody)
        assertEquals("claude-opus-5-5", body["model"].asText())
        assertEquals("default", body["fallbacks"].asText())
        assertEquals("low", body["output_config"]["effort"].asText())
        assertEquals("json_schema", body["output_config"]["format"]["type"].asText())
        assertEquals(false, body["output_config"]["format"]["schema"]["additionalProperties"].asBoolean())
        assertEquals(5, body["output_config"]["format"]["schema"]["required"].size())
        assertEquals("You are a tutor.", body["system"].asText())
        assertEquals(3, body["messages"].size())
        assertEquals("assistant", body["messages"][1]["role"].asText())
        assertTrue(lastBeta, lastBeta.contains("server-side-fallback-2026-07-01"))
        assertEquals("Bearer sk-test-key", lastKey)
        println("REQUEST BODY: $lastBody")
    }

    @Test
    fun refusalIsReported() {
        enqueue(200, message("", "refusal"))
        assertEquals("refusal", client().reply("s", listOf(TutorClient.Turn("user", "hi"))).code)
    }

    @Test
    fun badKeyIsReported() {
        enqueue(401, """{"type":"error","error":{"type":"authentication_error","message":"invalid x-api-key"}}""")
        assertEquals("auth", client().reply("s", listOf(TutorClient.Turn("user", "hi"))).code)
    }

    @Test
    fun rateLimitIsReported() {
        enqueue(429, """{"type":"error","error":{"type":"rate_limit_error","message":"slow down"}}""", times = 3) // SDK retries twice
        assertEquals("rate", client().reply("s", listOf(TutorClient.Turn("user", "hi"))).code)
    }
}
