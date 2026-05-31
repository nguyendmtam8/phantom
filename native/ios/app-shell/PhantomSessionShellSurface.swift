import Foundation

private let SESSION_SHELL_MARKER = "phantom_ios_session_shell_surface"
private let PHASE_MARKER = "native_phase_a_protocol_compatible_app_shells"

struct PhantomSessionShellState {
    let sessionListVisible: Bool
    let emptyStateVisible: Bool
    let createSessionFormVisible: Bool
    let joinSessionFormVisible: Bool
    let sendDisabledUntilIdentityGate: Bool
}

protocol PhantomSessionShellBoundary {
    func renderSessionListShell() -> [String]
    func renderEmptySessionState() -> Bool
    func renderCreateSessionForm() -> Bool
    func renderJoinSessionForm() -> Bool
    func validateInviteCodeShape(inviteCode: String) -> Bool
    func validateSessionTtlChoice(ttlSeconds: Int) -> Bool
    func displaySecurityModeChoice() -> [String]
    func prepareCreateSessionIntent(ttlSeconds: Int, securityMode: String) -> String
    func prepareJoinSessionIntent(inviteCode: String) -> String
    func showSendDisabledUntilIdentityGate() -> Bool
}

final class PhantomIosSessionShellSurface {
    private let boundary: PhantomSessionShellBoundary

    init(boundary: PhantomSessionShellBoundary) {
        self.boundary = boundary
    }

    func initialState() -> PhantomSessionShellState {
        return PhantomSessionShellState(
            sessionListVisible: true,
            emptyStateVisible: boundary.renderEmptySessionState(),
            createSessionFormVisible: false,
            joinSessionFormVisible: false,
            sendDisabledUntilIdentityGate: true
        )
    }

    func prepareCreate(ttlSeconds: Int, securityMode: String) -> String {
        if !boundary.validateSessionTtlChoice(ttlSeconds: ttlSeconds) {
            return "blocked_invalid_ttl"
        }
        return boundary.prepareCreateSessionIntent(ttlSeconds: ttlSeconds, securityMode: securityMode)
    }

    func prepareJoin(inviteCode: String) -> String {
        if !boundary.validateInviteCodeShape(inviteCode: inviteCode) {
            return "blocked_invalid_invite"
        }
        return boundary.prepareJoinSessionIntent(inviteCode: inviteCode)
    }

    func forbiddenRuntimeBehavior() -> [String] {
        return [
            "session_network_mutation",
            "message_send",
            "attachment_send",
            "telegram_init_data_native_auth",
            "token_issuance",
            "private_key_access",
            "plaintext_message_storage",
            "plaintext_attachment_storage",
            "production_mutation",
        ]
    }
}

@available(*, deprecated, message: "marker list for Phantom protocol checks")
func phantomIosSessionShellMarkers() -> [String] {
    return [
        SESSION_SHELL_MARKER,
        PHASE_MARKER,
        "PhantomIosSessionShellSurface",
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
    ]
}
