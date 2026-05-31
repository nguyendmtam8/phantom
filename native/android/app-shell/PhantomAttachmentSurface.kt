package app.phantom.appshell

private const val ATTACHMENT_MARKER = "phantom_android_attachment_surface"
private const val PHASE_MARKER = "native_phase_a_protocol_compatible_app_shells"

data class PhantomAttachmentState(
    val pickerVisible: Boolean,
    val previewMetadataVisible: Boolean,
    val encryptionPending: Boolean,
    val sendBlocked: Boolean,
)

interface PhantomAttachmentBoundary {
    fun renderAttachmentPickerShell(): Boolean
    fun renderAttachmentPreviewMetadata(attachmentRef: String): String
    fun validateAttachmentSizeLocally(byteLength: Long): Boolean
    fun validateAttachmentMimeMetadataLocally(mimeType: String): Boolean
    fun prepareEncryptedAttachmentIntent(attachmentRef: String): String
    fun requireAttachmentAadMetadata(attachmentRef: String): Boolean
    fun requireIdentitySendGate(peerRef: String): Boolean
    fun requireContactWarningSendGate(peerRef: String): Boolean
    fun showAttachmentEncryptionPendingState(): Boolean
    fun blockPlaintextAttachmentStorage(): Boolean
}

class PhantomAndroidAttachmentSurface(
    private val boundary: PhantomAttachmentBoundary,
) {
    fun initialState(peerRef: String): PhantomAttachmentState {
        val blocked = boundary.requireIdentitySendGate(peerRef) ||
            boundary.requireContactWarningSendGate(peerRef)
        return PhantomAttachmentState(
            pickerVisible = boundary.renderAttachmentPickerShell(),
            previewMetadataVisible = false,
            encryptionPending = boundary.showAttachmentEncryptionPendingState(),
            sendBlocked = blocked,
        )
    }

    fun prepareAttachmentIntent(
        peerRef: String,
        attachmentRef: String,
        byteLength: Long,
        mimeType: String,
    ): String {
        if (boundary.requireIdentitySendGate(peerRef)) {
            return "blocked_identity_send_gate"
        }
        if (boundary.requireContactWarningSendGate(peerRef)) {
            return "blocked_contact_warning_send_gate"
        }
        if (!boundary.validateAttachmentSizeLocally(byteLength)) {
            return "blocked_attachment_size"
        }
        if (!boundary.validateAttachmentMimeMetadataLocally(mimeType)) {
            return "blocked_attachment_mime_metadata"
        }
        if (!boundary.requireAttachmentAadMetadata(attachmentRef)) {
            return "blocked_missing_attachment_aad_metadata"
        }
        if (!boundary.blockPlaintextAttachmentStorage()) {
            return "blocked_plaintext_attachment_storage"
        }
        return boundary.prepareEncryptedAttachmentIntent(attachmentRef)
    }

    fun forbiddenRuntimeBehavior(): List<String> {
        return listOf(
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
        )
    }
}

@Suppress("unused")
fun phantomAndroidAttachmentMarkers(): List<String> {
    return listOf(
        ATTACHMENT_MARKER,
        PHASE_MARKER,
        "PhantomAndroidAttachmentSurface",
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
    )
}
