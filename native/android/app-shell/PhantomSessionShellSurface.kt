package app.phantom.appshell

private const val SESSION_SHELL_MARKER = "phantom_android_session_shell_surface"
private const val PHASE_MARKER = "native_phase_a_protocol_compatible_app_shells"

data class PhantomSessionShellState(
    val sessionListVisible: Boolean,
    val emptyStateVisible: Boolean,
    val createSessionFormVisible: Boolean,
    val joinSessionFormVisible: Boolean,
    val sendDisabledUntilIdentityGate: Boolean,
)

interface PhantomSessionShellBoundary {
    fun renderSessionListShell(): List<String>
    fun renderEmptySessionState(): Boolean
    fun renderCreateSessionForm(): Boolean
    fun renderJoinSessionForm(): Boolean
    fun validateInviteCodeShape(inviteCode: String): Boolean
    fun validateSessionTtlChoice(ttlSeconds: Int): Boolean
    fun displaySecurityModeChoice(): List<String>
    fun prepareCreateSessionIntent(ttlSeconds: Int, securityMode: String): String
    fun prepareJoinSessionIntent(inviteCode: String): String
    fun showSendDisabledUntilIdentityGate(): Boolean
}

class PhantomAndroidSessionShellSurface(
    private val boundary: PhantomSessionShellBoundary,
) {
    fun initialState(): PhantomSessionShellState {
        return PhantomSessionShellState(
            sessionListVisible = true,
            emptyStateVisible = boundary.renderEmptySessionState(),
            createSessionFormVisible = false,
            joinSessionFormVisible = false,
            sendDisabledUntilIdentityGate = true,
        )
    }

    fun prepareCreate(ttlSeconds: Int, securityMode: String): String {
        if (!boundary.validateSessionTtlChoice(ttlSeconds)) {
            return "blocked_invalid_ttl"
        }
        return boundary.prepareCreateSessionIntent(ttlSeconds, securityMode)
    }

    fun prepareJoin(inviteCode: String): String {
        if (!boundary.validateInviteCodeShape(inviteCode)) {
            return "blocked_invalid_invite"
        }
        return boundary.prepareJoinSessionIntent(inviteCode)
    }

    fun forbiddenRuntimeBehavior(): List<String> {
        return listOf(
            "session_network_mutation",
            "message_send",
            "attachment_send",
            "telegram_init_data_native_auth",
            "token_issuance",
            "private_key_access",
            "plaintext_message_storage",
            "plaintext_attachment_storage",
            "production_mutation",
        )
    }
}

@Suppress("unused")
fun phantomAndroidSessionShellMarkers(): List<String> {
    return listOf(
        SESSION_SHELL_MARKER,
        PHASE_MARKER,
        "PhantomAndroidSessionShellSurface",
        "PhantomSessionShellBoundary",
        "docs/PROTOCOL.md",
        "tests/fixtures/protocol-vectors.v1.json",
        "render_session_list_shell",
        "render_empty_session_state",
        "render_create_session_form",
        "render_join_session_form",
        "validate_invite_code_shape",
        "validate_session_ttl_choice",
        "display_security_mode_choice",
        "prepare_create_session_intent",
        "prepare_join_session_intent",
        "show_send_disabled_until_identity_gate",
        "local_pending_intent_only",
        "public_session_metadata_only",
        "session_network_mutation",
        "message_send",
        "attachment_send",
        "telegram_init_data_native_auth",
        "token_issuance",
        "private_key_access",
        "plaintext_message_storage",
        "plaintext_attachment_storage",
        "production_mutation",
    )
}
