import Foundation

private let ATTACHMENT_MARKER = "phantom_ios_attachment_surface"
private let PHASE_MARKER = "native_phase_a_protocol_compatible_app_shells"

struct PhantomAttachmentState {
    let pickerVisible: Bool
    let previewMetadataVisible: Bool
    let encryptionPending: Bool
    let sendBlocked: Bool
}

protocol PhantomAttachmentBoundary {
    func renderAttachmentPickerShell() -> Bool
    func renderAttachmentPreviewMetadata(attachmentRef: String) -> String
    func validateAttachmentSizeLocally(byteLength: Int64) -> Bool
    func validateAttachmentMimeMetadataLocally(mimeType: String) -> Bool
    func prepareEncryptedAttachmentIntent(attachmentRef: String) -> String
    func requireAttachmentAadMetadata(attachmentRef: String) -> Bool
    func requireIdentitySendGate(peerRef: String) -> Bool
    func requireContactWarningSendGate(peerRef: String) -> Bool
    func showAttachmentEncryptionPendingState() -> Bool
    func blockPlaintextAttachmentStorage() -> Bool
}

final class PhantomIosAttachmentSurface {
    private let boundary: PhantomAttachmentBoundary

    init(boundary: PhantomAttachmentBoundary) {
        self.boundary = boundary
    }

    func initialState(peerRef: String) -> PhantomAttachmentState {
        let blocked = boundary.requireIdentitySendGate(peerRef: peerRef) ||
            boundary.requireContactWarningSendGate(peerRef: peerRef)
        return PhantomAttachmentState(
            pickerVisible: boundary.renderAttachmentPickerShell(),
            previewMetadataVisible: false,
            encryptionPending: boundary.showAttachmentEncryptionPendingState(),
            sendBlocked: blocked
        )
    }

    func prepareAttachmentIntent(
        peerRef: String,
        attachmentRef: String,
        byteLength: Int64,
        mimeType: String
    ) -> String {
        if boundary.requireIdentitySendGate(peerRef: peerRef) {
            return "blocked_identity_send_gate"
        }
        if boundary.requireContactWarningSendGate(peerRef: peerRef) {
            return "blocked_contact_warning_send_gate"
        }
        if !boundary.validateAttachmentSizeLocally(byteLength: byteLength) {
            return "blocked_attachment_size"
        }
        if !boundary.validateAttachmentMimeMetadataLocally(mimeType: mimeType) {
            return "blocked_attachment_mime_metadata"
        }
        if !boundary.requireAttachmentAadMetadata(attachmentRef: attachmentRef) {
            return "blocked_missing_attachment_aad_metadata"
        }
        if !boundary.blockPlaintextAttachmentStorage() {
            return "blocked_plaintext_attachment_storage"
        }
        return boundary.prepareEncryptedAttachmentIntent(attachmentRef: attachmentRef)
    }

    func forbiddenRuntimeBehavior() -> [String] {
        return [
            "network_access",
            "server_attachment_mutation",
            "plaintext_attachment_send",
            "plaintext_attachment_storage",
            "plaintext_attachment_preview_export",
            "message_send",
            "telegram_auth_dependency",
            "token_issuance",
            "private_key_access",
            "sender_key_export",
            "production_mutation",
        ]
    }
}

@available(*, deprecated, message: "marker list for Phantom protocol checks")
func phantomIosAttachmentMarkers() -> [String] {
    return [
        ATTACHMENT_MARKER,
        PHASE_MARKER,
        "PhantomIosAttachmentSurface",
        "PhantomAttachmentBoundary",
        "src/shared/messageEnvelopeProtocolCore.ts",
        "docs/PROTOCOL.md",
        "tests/fixtures/protocol-vectors.v1.json",
        "render_attachment_picker_shell",
        "render_attachment_preview_metadata",
        "validate_attachment_size_locally",
        "validate_attachment_mime_metadata_locally",
        "prepare_encrypted_attachment_intent",
        "require_attachment_aad_metadata",
        "require_identity_send_gate",
        "require_contact_warning_send_gate",
        "show_attachment_encryption_pending_state",
        "block_plaintext_attachment_storage",
        "local_encrypted_attachment_intent_only",
        "redacted_attachment_metadata_only",
        "network_access",
        "server_attachment_mutation",
        "plaintext_attachment_send",
        "plaintext_attachment_storage",
        "plaintext_attachment_preview_export",
        "message_send",
        "telegram_auth_dependency",
        "token_issuance",
        "private_key_access",
        "sender_key_export",
        "production_mutation",
    ]
}
