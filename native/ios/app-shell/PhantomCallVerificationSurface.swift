import Foundation

private let CALL_SURFACE_MARKER = "phantom_ios_call_verification_surface"
private let PHASE_MARKER = "native_phase_a_protocol_compatible_app_shells"

struct PhantomCallVerificationState {
    let localCallSasVisible: Bool
    let peerCallSasVisible: Bool
    let sasMismatchVisible: Bool
    let relayOnlyVisible: Bool
    let connectionTypeVisible: Bool
}

protocol PhantomCallVerificationBoundary {
    func displayLocalCallSas() -> String
    func displayPeerCallSas(peerDeviceId: String) -> String
    func compareCallSas(peerDeviceId: String, sasCode: String) -> Bool
    func showSasMismatchWarning(peerDeviceId: String) -> Bool
    func showRelayOnlyCallMode() -> Bool
    func toggleRelayOnlyCallMode(enabled: Bool) -> Bool
    func showConnectionTypeMetadata() -> String
    func clearCallTrustOnRekey(peerDeviceId: String) -> Bool
}

final class PhantomIosCallVerificationSurface {
    private let boundary: PhantomCallVerificationBoundary

    init(boundary: PhantomCallVerificationBoundary) {
        self.boundary = boundary
    }

    func initialState() -> PhantomCallVerificationState {
        return PhantomCallVerificationState(
            localCallSasVisible: false,
            peerCallSasVisible: false,
            sasMismatchVisible: false,
            relayOnlyVisible: true,
            connectionTypeVisible: false
        )
    }

    func openCallTrustMaterial(peerDeviceId: String) -> (String, String) {
        return (boundary.displayLocalCallSas(), boundary.displayPeerCallSas(peerDeviceId: peerDeviceId))
    }

    func compareVisibleSas(peerDeviceId: String, sasCode: String) -> Bool {
        if !boundary.compareCallSas(peerDeviceId: peerDeviceId, sasCode: sasCode) {
            return boundary.showSasMismatchWarning(peerDeviceId: peerDeviceId)
        }
        return true
    }

    func enforceRelayOnlyVisibility(enabled: Bool) -> Bool {
        _ = boundary.showRelayOnlyCallMode()
        return boundary.toggleRelayOnlyCallMode(enabled: enabled)
    }

    func forbiddenRuntimeBehavior() -> [String] {
        return [
            "webrtc_media_capture",
            "sdp_or_ice_relay",
            "turn_credential_fetch",
            "network_access",
            "auth_refresh",
            "token_issuance",
            "private_key_access",
            "silent_call_trust_update",
            "plaintext_message_send",
            "plaintext_attachment_send",
            "production_mutation",
        ]
    }
}

@available(*, deprecated, message: "marker list for Phantom protocol checks")
func phantomIosCallVerificationMarkers() -> [String] {
    return [
        CALL_SURFACE_MARKER,
        PHASE_MARKER,
        "PhantomIosCallVerificationSurface",
        "PhantomCallVerificationBoundary",
        "src/shared/callVerificationProtocolCore.ts",
        "tests/fixtures/protocol-vectors.v1.json",
        "display_local_call_sas",
        "display_peer_call_sas",
        "compare_call_sas",
        "show_sas_mismatch_warning",
        "show_relay_only_call_mode",
        "toggle_relay_only_call_mode",
        "show_connection_type_metadata",
        "clear_call_trust_on_rekey",
        "local_public_call_metadata_only",
        "call_trust_visible_comparison_only",
        "user_visible_required",
        "webrtc_media_capture",
        "sdp_or_ice_relay",
        "turn_credential_fetch",
        "network_access",
        "auth_refresh",
        "token_issuance",
        "private_key_access",
        "silent_call_trust_update",
        "plaintext_message_send",
        "plaintext_attachment_send",
        "production_mutation",
    ]
}
