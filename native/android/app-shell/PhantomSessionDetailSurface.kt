package app.phantom.appshell

private const val SESSION_DETAIL_MARKER = "phantom_android_session_detail_surface"
private const val PHASE_MARKER = "native_phase_a_protocol_compatible_app_shells"

data class PhantomSessionDetailState(
    val headerVisible: Boolean,
    val peerSecurityVisible: Boolean,
    val timelineVisible: Boolean,
    val warningBlockerVisible: Boolean,
    val sendDisabled: Boolean,
)

interface PhantomSessionDetailBoundary {
    fun renderSessionDetailHeader(sessionRef: String): String
    fun renderPeerSecurityState(peerRef: String): String
    fun renderSessionExpiryState(sessionRef: String): String
    fun renderEncryptedTimelineShell(sessionRef: String): List<String>
    fun renderWarningBlockerPanel(peerRef: String): Boolean
    fun mountMessageComposerSurface(): Boolean
    fun mountAttachmentSurface(): Boolean
    fun mountContactWarningEntrySurface(): Boolean
    fun mountCallEntrySurface(): Boolean
    fun showSendDisabledUntilGatesClear(peerRef: String): Boolean
}

class PhantomAndroidSessionDetailSurface(
    private val boundary: PhantomSessionDetailBoundary,
) {
    fun initialState(sessionRef: String, peerRef: String): PhantomSessionDetailState {
        return PhantomSessionDetailState(
            headerVisible = boundary.renderSessionDetailHeader(sessionRef).isNotBlank(),
            peerSecurityVisible = boundary.renderPeerSecurityState(peerRef).isNotBlank(),
            timelineVisible = boundary.renderEncryptedTimelineShell(sessionRef).isNotEmpty(),
            warningBlockerVisible = boundary.renderWarningBlockerPanel(peerRef),
            sendDisabled = boundary.showSendDisabledUntilGatesClear(peerRef),
        )
    }

    fun mountedSurfaces(): List<String> {
        return listOf(
            "mount_message_composer_surface",
            "mount_attachment_surface",
            "mount_contact_warning_entry_surface",
            "mount_call_entry_surface",
        )
    }

    fun forbiddenRuntimeBehavior(): List<String> {
        return listOf(
            "network_access",
            "session_network_mutation",
            "server_message_mutation",
            "server_attachment_mutation",
            "plaintext_message_send",
            "plaintext_message_storage",
            "plaintext_attachment_send",
            "plaintext_attachment_storage",
            "telegram_auth_dependency",
            "token_issuance",
            "private_key_access",
            "sender_key_export",
            "production_mutation",
        )
    }
}

@Suppress("unused")
fun phantomAndroidSessionDetailMarkers(): List<String> {
    return listOf(
        SESSION_DETAIL_MARKER,
        PHASE_MARKER,
        "PhantomAndroidSessionDetailSurface",
        "PhantomSessionDetailBoundary",
        "docs/PROTOCOL.md",
        "src/shared/contactWarningProtocolCore.ts",
        "src/shared/messageEnvelopeProtocolCore.ts",
        "src/shared/callVerificationProtocolCore.ts",
        "tests/fixtures/protocol-vectors.v1.json",
        "render_session_detail_header",
        "render_peer_security_state",
        "render_session_expiry_state",
        "render_encrypted_timeline_shell",
        "render_warning_blocker_panel",
        "mount_message_composer_surface",
        "mount_attachment_surface",
        "mount_contact_warning_entry_surface",
        "mount_call_entry_surface",
        "show_send_disabled_until_gates_clear",
        "local_session_detail_shell_only",
        "redacted_session_detail_metadata_only",
        "network_access",
        "session_network_mutation",
        "server_message_mutation",
        "server_attachment_mutation",
        "plaintext_message_send",
        "plaintext_message_storage",
        "plaintext_attachment_send",
        "plaintext_attachment_storage",
        "telegram_auth_dependency",
        "token_issuance",
        "private_key_access",
        "sender_key_export",
        "production_mutation",
    )
}
