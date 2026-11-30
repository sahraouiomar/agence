package tn.englishapp

import com.anthropic.client.AnthropicClient
import com.anthropic.client.okhttp.AnthropicOkHttpClient
import com.anthropic.core.JsonValue
import com.anthropic.errors.AnthropicIoException
import com.anthropic.errors.AnthropicServiceException
import com.anthropic.errors.BadRequestException
import com.anthropic.errors.PermissionDeniedException
import com.anthropic.errors.RateLimitException
import com.anthropic.errors.UnauthorizedException
import com.anthropic.models.beta.messages.BetaJsonOutputFormat
import com.anthropic.models.beta.messages.BetaOutputConfig
import com.anthropic.models.beta.messages.BetaStopReason
import com.anthropic.models.beta.messages.MessageCreateParams
import com.fasterxml.jackson.databind.ObjectMapper
import java.time.Duration

/**
 * AI conversation partner (Claude). Used only when the learner adds their own Anthropic API key.
 * No Android dependencies, so it can be unit-tested on the JVM against a local mock server.
 *
 * Every reply is constrained to a JSON object (structured output):
 *   reply, reply_ar, correction, explanation_ar, suggestions[]
 */
class TutorClient(apiKey: String, baseUrl: String? = null) {

    data class Turn(val role: String, val text: String)

    /** Result of one turn: [json] on success, otherwise an error [code] ("auth", "rate", "network", "refusal", "bad", "server"). */
    data class Result(val json: String? = null, val code: String? = null, val message: String? = null)

    private val client: AnthropicClient = AnthropicOkHttpClient.builder()
        .apiKey(apiKey)
        .apply { if (baseUrl != null) baseUrl(baseUrl) }
        .timeout(Duration.ofSeconds(120))
        .maxRetries(2)
        .build()

    private val mapper = ObjectMapper()

    fun reply(system: String, history: List<Turn>): Result {
        val builder = MessageCreateParams.builder()
            .model(MODEL)
            .maxTokens(8000L)
            .system(system)
            // Refusal fallback: if a safety classifier declines, the server retries on a suitable model.
            .addBeta("server-side-fallback-2026-07-01")
            .fallbacksDefault()
            .outputConfig(
                BetaOutputConfig.builder()
                    .effort(BetaOutputConfig.Effort.LOW) // short chat turns: low effort is fast and cheap
                    .format(BetaJsonOutputFormat.builder().schema(schema()).build())
                    .build()
            )
        for (t in history) {
            if (t.role == "assistant") builder.addAssistantMessage(t.text) else builder.addUserMessage(t.text)
        }
        return try {
            val msg = client.beta().messages().create(builder.build())
            val stop = msg.stopReason().orElse(null)
            if (stop == BetaStopReason.REFUSAL) return Result(code = "refusal")
            val text = msg.content().mapNotNull { block -> block.text().orElse(null)?.text() }.joinToString("")
            if (stop == BetaStopReason.MAX_TOKENS || text.isBlank()) return Result(code = "server", message = "incomplete reply")
            mapper.readTree(text) // validate it is JSON
            Result(json = text)
        } catch (e: UnauthorizedException) {
            Result(code = "auth", message = e.message)
        } catch (e: PermissionDeniedException) {
            Result(code = "auth", message = e.message)
        } catch (e: RateLimitException) {
            Result(code = "rate", message = e.message)
        } catch (e: BadRequestException) {
            Result(code = "bad", message = e.message)
        } catch (e: AnthropicServiceException) {
            Result(code = "server", message = e.message)
        } catch (e: AnthropicIoException) {
            Result(code = "network", message = e.message)
        } catch (e: Exception) {
            Result(code = "network", message = e.message)
        }
    }

    fun close() = client.close()

    private fun schema(): BetaJsonOutputFormat.Schema {
        val str = mapOf("type" to "string")
        return BetaJsonOutputFormat.Schema.builder()
            .putAdditionalProperty("type", JsonValue.from("object"))
            .putAdditionalProperty(
                "properties",
                JsonValue.from(
                    mapOf(
                        "reply" to str + ("description" to "Your next line in English (1-3 short sentences)."),
                        "reply_ar" to str + ("description" to "Arabic translation of reply."),
                        "correction" to str + ("description" to "Corrected version of the learner's last message, or empty string if it was correct."),
                        "explanation_ar" to str + ("description" to "Very short explanation in Arabic of the correction, or empty string."),
                        "suggestions" to mapOf(
                            "type" to "array",
                            "items" to str,
                            "description" to "Two short English replies the learner could say next."
                        )
                    )
                )
            )
            .putAdditionalProperty("required", JsonValue.from(listOf("reply", "reply_ar", "correction", "explanation_ar", "suggestions")))
            .putAdditionalProperty("additionalProperties", JsonValue.from(false))
            .build()
    }

    companion object {
        const val MODEL = "claude-opus-5-5"
    }
}
