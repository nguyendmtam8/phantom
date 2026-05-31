package app.phantom.appshell

private const val VECTOR_RUNNER_MARKER = "phantom_android_protocol_vector_runner_phase_a"
private const val FIXTURE_REF = "tests/fixtures/protocol-vectors.v1.json"

data class PhantomProtocolVectorRunResult(
    val group: String,
    val passed: Boolean,
    val metadataOnly: Boolean,
)

interface PhantomProtocolVectorRunnerBoundary {
    fun runIdentityFingerprints(): PhantomProtocolVectorRunResult
    fun runIdentitySafetyNumber(): PhantomProtocolVectorRunResult
    fun runIdentityQrVerification(): PhantomProtocolVectorRunResult
    fun runDeviceLifecycleSignedEvent(): PhantomProtocolVectorRunResult
    fun runMessagePlaintextEnvelope(): PhantomProtocolVectorRunResult
    fun runMessageCiphertextAad(): PhantomProtocolVectorRunResult
    fun runAttachmentCiphertextAad(): PhantomProtocolVectorRunResult
    fun runCallSas(): PhantomProtocolVectorRunResult
}

class PhantomAndroidProtocolVectorRunner(
    private val boundary: PhantomProtocolVectorRunnerBoundary,
) {
    fun runAllLocalOnly(): List<PhantomProtocolVectorRunResult> {
        return listOf(
            boundary.runIdentityFingerprints(),
            boundary.runIdentitySafetyNumber(),
            boundary.runIdentityQrVerification(),
            boundary.runDeviceLifecycleSignedEvent(),
            boundary.runMessagePlaintextEnvelope(),
            boundary.runMessageCiphertextAad(),
            boundary.runAttachmentCiphertextAad(),
            boundary.runCallSas(),
        )
    }

    fun forbiddenRuntimeBehavior(): List<String> {
        return listOf(
            "network_access",
            "auth_refresh",
            "token_issuance",
            "private_key_export",
            "plaintext_message_send",
            "plaintext_attachment_send",
            "production_mutation",
        )
    }

    fun runnerMarkers(): List<String> {
        return listOf(
            VECTOR_RUNNER_MARKER,
            FIXTURE_REF,
            "identity_fingerprints",
            "identity_safety_number",
            "identity_qr_verification",
            "device_lifecycle_signed_event",
            "message_plaintext_envelope",
            "message_ciphertext_aad",
            "attachment_ciphertext_aad",
            "call_sas",
            "local_deterministic_harness",
            "metadata_only",
            "no_private_material",
            "no_telegram_auth",
        )
    }
}
