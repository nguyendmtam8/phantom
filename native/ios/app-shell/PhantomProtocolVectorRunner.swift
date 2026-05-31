import Foundation

private let VECTOR_RUNNER_MARKER = "phantom_ios_protocol_vector_runner_phase_a"
private let FIXTURE_REF = "tests/fixtures/protocol-vectors.v1.json"

struct PhantomProtocolVectorRunResult {
    let group: String
    let passed: Bool
    let metadataOnly: Bool
}

protocol PhantomProtocolVectorRunnerBoundary {
    func runIdentityFingerprints() -> PhantomProtocolVectorRunResult
    func runIdentitySafetyNumber() -> PhantomProtocolVectorRunResult
    func runIdentityQrVerification() -> PhantomProtocolVectorRunResult
    func runDeviceLifecycleSignedEvent() -> PhantomProtocolVectorRunResult
    func runMessagePlaintextEnvelope() -> PhantomProtocolVectorRunResult
    func runMessageCiphertextAad() -> PhantomProtocolVectorRunResult
    func runAttachmentCiphertextAad() -> PhantomProtocolVectorRunResult
    func runCallSas() -> PhantomProtocolVectorRunResult
}

final class PhantomIosProtocolVectorRunner {
    private let boundary: PhantomProtocolVectorRunnerBoundary

    init(boundary: PhantomProtocolVectorRunnerBoundary) {
        self.boundary = boundary
    }

    func runAllLocalOnly() -> [PhantomProtocolVectorRunResult] {
        return [
            boundary.runIdentityFingerprints(),
            boundary.runIdentitySafetyNumber(),
            boundary.runIdentityQrVerification(),
            boundary.runDeviceLifecycleSignedEvent(),
            boundary.runMessagePlaintextEnvelope(),
            boundary.runMessageCiphertextAad(),
            boundary.runAttachmentCiphertextAad(),
            boundary.runCallSas(),
        ]
    }

    func forbiddenRuntimeBehavior() -> [String] {
        return [
            "network_access",
            "auth_refresh",
            "token_issuance",
            "private_key_export",
            "plaintext_message_send",
            "plaintext_attachment_send",
            "production_mutation",
        ]
    }

    func runnerMarkers() -> [String] {
        return [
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
        ]
    }
}
