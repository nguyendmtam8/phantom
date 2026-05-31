package app.phantom.appshell

private const val MESSAGE_COMPOSER_MARKER = "phantom_android_message_composer_surface"
private const val PHASE_MARKER = "native_phase_a_protocol_compatible_app_shells"

data class PhantomMessageComposerState(
    val messageListVisible: Boolean,
    val composerVisible: Boolean,
    val encryptionPending: Boolean,
    val sendBlocked: Boolean,
)

interface PhantomMessageComposerBoundary {
    fun renderEncryptedMessageListShell(): List<String>
    fun renderCiphertextPlaceholder(messageRef: String): String
    fun renderMessageComposerShell(): Boolean
    fun validateMessagePlaintextShapeLocally(plaintext: String): Boolean
    fun prepareEncryptedMessageIntent(plaintext: String): String
    fun showEncryptionPendingState(): Boolean
    fun requireIdentitySendGate(peerRef: String): Boolean
    fun requireContactWarningSendGate(peerRef: String): Boolean
    fun requireSenderKeyEpochMetadata(sessionRef: String): Boolean
    fun blockPlaintextMessageStorage(): Boolean
}

class PhantomAndroidMessageComposerSurface(
    private val boundary: PhantomMessageComposerBoundary,
) {
    fun initialState(peerRef: String): PhantomMessageComposerState {
        val blocked = boundary.requireIdentitySendGate(peerRef) ||
            boundary.requireContactWarningSendGate(peerRef)
        return PhantomMessageComposerState(
            messageListVisible = boundary.renderEncryptedMessageListShell().isNotEmpty(),
            composerVisible = boundary.renderMessageComposerShell(),
            encryptionPending = boundary.showEncryptionPendingState(),
            sendBlocked = blocked,
        )
    }

    fun prepareSendIntent(sessionRef: String, peerRef: String, plaintext: String): String {
        if (boundary.requireIdentitySendGate(peerRef)) {
            return "blocked_identity_send_gate"
        }
        if (boundary.requireContactWarningSendGate(peerRef)) {
            return "blocked_contact_warning_send_gate"
        }
        if (!boundary.requireSenderKeyEpochMetadata(sessionRef)) {
            return "blocked_missing_sender_key_epoch"
        }
        if (!boundary.validateMessagePlaintextShapeLocally(plaintext)) {
            return "blocked_invalid_plaintext_shape"
        }
        if (!boundary.blockPlaintextMessageStorage()) {
            return "blocked_plaintext_message_storage"
        }
        return boundary.prepareEncryptedMessageIntent(plaintext)
    }

    fun forbiddenRuntimeBehavior(): List<String> {
        return listOf(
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
        )
    }
}

@Suppress("unused")
fun phantomAndroidMessageComposerMarkers(): List<String> {
    return listOf(
        MESSAGE_COMPOSER_MARKER,
        PHASE_MARKER,
        "PhantomAndroidMessageComposerSurface",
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
    )
}
