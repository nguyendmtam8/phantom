import Foundation

private let MESSAGE_COMPOSER_MARKER = "phantom_ios_message_composer_surface"
private let PHASE_MARKER = "native_phase_a_protocol_compatible_app_shells"

struct PhantomMessageComposerState {
    let messageListVisible: Bool
    let composerVisible: Bool
    let encryptionPending: Bool
    let sendBlocked: Bool
}

protocol PhantomMessageComposerBoundary {
    func renderEncryptedMessageListShell() -> [String]
    func renderCiphertextPlaceholder(messageRef: String) -> String
    func renderMessageComposerShell() -> Bool
    func validateMessagePlaintextShapeLocally(plaintext: String) -> Bool
    func prepareEncryptedMessageIntent(plaintext: String) -> String
    func showEncryptionPendingState() -> Bool
    func requireIdentitySendGate(peerRef: String) -> Bool
    func requireContactWarningSendGate(peerRef: String) -> Bool
    func requireSenderKeyEpochMetadata(sessionRef: String) -> Bool
    func blockPlaintextMessageStorage() -> Bool
}

final class PhantomIosMessageComposerSurface {
    private let boundary: PhantomMessageComposerBoundary

    init(boundary: PhantomMessageComposerBoundary) {
        self.boundary = boundary
    }

    func initialState(peerRef: String) -> PhantomMessageComposerState {
        let blocked = boundary.requireIdentitySendGate(peerRef: peerRef) ||
            boundary.requireContactWarningSendGate(peerRef: peerRef)
        return PhantomMessageComposerState(
            messageListVisible: !boundary.renderEncryptedMessageListShell().isEmpty,
            composerVisible: boundary.renderMessageComposerShell(),
            encryptionPending: boundary.showEncryptionPendingState(),
            sendBlocked: blocked
        )
    }

    func prepareSendIntent(sessionRef: String, peerRef: String, plaintext: String) -> String {
        if boundary.requireIdentitySendGate(peerRef: peerRef) {
            return "blocked_identity_send_gate"
        }
        if boundary.requireContactWarningSendGate(peerRef: peerRef) {
            return "blocked_contact_warning_send_gate"
        }
        if !boundary.requireSenderKeyEpochMetadata(sessionRef: sessionRef) {
            return "blocked_missing_sender_key_epoch"
        }
        if !boundary.validateMessagePlaintextShapeLocally(plaintext: plaintext) {
            return "blocked_invalid_plaintext_shape"
        }
        if !boundary.blockPlaintextMessageStorage() {
            return "blocked_plaintext_message_storage"
        }
        return boundary.prepareEncryptedMessageIntent(plaintext: plaintext)
    }

    func forbiddenRuntimeBehavior() -> [String] {
        return [
            "network_access",
            "server_message_mutation",
            "plaintext_message_send",
            "plaintext_message_storage",
            "attachment_send",
            "telegram_auth_dependency",
            "token_issuance",
            "private_key_access",
            "sender_key_export",
            "production_mutation",
        ]
    }
}

@available(*, deprecated, message: "marker list for Phantom protocol checks")
func phantomIosMessageComposerMarkers() -> [String] {
    return [
        MESSAGE_COMPOSER_MARKER,
        PHASE_MARKER,
        "PhantomIosMessageComposerSurface",
        "PhantomMessageComposerBoundary",
        "src/shared/messageEnvelopeProtocolCore.ts",
        "src/shared/contactWarningProtocolCore.ts",
        "tests/fixtures/protocol-vectors.v1.json",
        "render_encrypted_message_list_shell",
        "render_ciphertext_placeholder",
        "render_message_composer_shell",
        "validate_message_plaintext_shape_locally",
        "prepare_encrypted_message_intent",
        "show_encryption_pending_state",
        "require_identity_send_gate",
        "require_contact_warning_send_gate",
        "require_sender_key_epoch_metadata",
        "block_plaintext_message_storage",
        "local_encrypted_message_intent_only",
        "redacted_message_metadata_only",
        "network_access",
        "server_message_mutation",
        "plaintext_message_send",
        "plaintext_message_storage",
        "attachment_send",
        "telegram_auth_dependency",
        "token_issuance",
        "private_key_access",
        "sender_key_export",
        "production_mutation",
    ]
}
