import Foundation

private let SESSION_DETAIL_MARKER = "phantom_ios_session_detail_surface"
private let PHASE_MARKER = "native_phase_a_protocol_compatible_app_shells"

struct PhantomSessionDetailState {
    let headerVisible: Bool
    let peerSecurityVisible: Bool
    let timelineVisible: Bool
    let warningBlockerVisible: Bool
    let sendDisabled: Bool
}

protocol PhantomSessionDetailBoundary {
    func renderSessionDetailHeader(sessionRef: String) -> String
    func renderPeerSecurityState(peerRef: String) -> String
    func renderSessionExpiryState(sessionRef: String) -> String
    func renderEncryptedTimelineShell(sessionRef: String) -> [String]
    func renderWarningBlockerPanel(peerRef: String) -> Bool
    func mountMessageComposerSurface() -> Bool
    func mountAttachmentSurface() -> Bool
    func mountContactWarningEntrySurface() -> Bool
    func mountCallEntrySurface() -> Bool
    func showSendDisabledUntilGatesClear(peerRef: String) -> Bool
}

final class PhantomIosSessionDetailSurface {
    private let boundary: PhantomSessionDetailBoundary

    init(boundary: PhantomSessionDetailBoundary) {
        self.boundary = boundary
    }

    func initialState(sessionRef: String, peerRef: String) -> PhantomSessionDetailState {
        return PhantomSessionDetailState(
            headerVisible: !boundary.renderSessionDetailHeader(sessionRef: sessionRef).isEmpty,
            peerSecurityVisible: !boundary.renderPeerSecurityState(peerRef: peerRef).isEmpty,
            timelineVisible: !boundary.renderEncryptedTimelineShell(sessionRef: sessionRef).isEmpty,
            warningBlockerVisible: boundary.renderWarningBlockerPanel(peerRef: peerRef),
            sendDisabled: boundary.showSendDisabledUntilGatesClear(peerRef: peerRef)
        )
    }

    func mountedSurfaces() -> [String] {
        return [
            "mount_message_composer_surface",
            "mount_attachment_surface",
            "mount_contact_warning_entry_surface",
            "mount_call_entry_surface",
        ]
    }

    func forbiddenRuntimeBehavior() -> [String] {
        return [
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
        ]
    }
}

@available(*, deprecated, message: "marker list for Phantom protocol checks")
func phantomIosSessionDetailMarkers() -> [String] {
    return [
        SESSION_DETAIL_MARKER,
        PHASE_MARKER,
        "PhantomIosSessionDetailSurface",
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
    ]
}
