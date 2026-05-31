import Foundation

private let SAFETY_SURFACE_MARKER = "phantom_ios_safety_verification_surface"
private let PHASE_MARKER = "native_phase_a_protocol_compatible_app_shells"

struct PhantomSafetyVerificationState {
    let ownSafetyNumberVisible: Bool
    let peerSafetyNumberVisible: Bool
    let ownQrPayloadVisible: Bool
    let peerQrParsed: Bool
    let changedKeyBlocked: Bool
}

protocol PhantomSafetyVerificationBoundary {
    func displayOwnSafetyNumber() -> String
    func displayPeerSafetyNumber(peerDeviceId: String) -> String
    func displayOwnQrPayload() -> String
    func scanPeerQrPayload() -> String?
    func parsePeerQrPayload(payload: String) -> Bool
    func compareSafetyNumber(peerDeviceId: String, digits: String) -> Bool
    func markDeviceVerifiedAfterExplicitAction(peerDeviceId: String) -> Bool
    func showChangedKeyBlocker(peerDeviceId: String) -> Bool
}

final class PhantomIosSafetyVerificationSurface {
    private let boundary: PhantomSafetyVerificationBoundary

    init(boundary: PhantomSafetyVerificationBoundary) {
        self.boundary = boundary
    }

    func initialState() -> PhantomSafetyVerificationState {
        return PhantomSafetyVerificationState(
            ownSafetyNumberVisible: false,
            peerSafetyNumberVisible: false,
            ownQrPayloadVisible: false,
            peerQrParsed: false,
            changedKeyBlocked: false
        )
    }

    func openOwnVerificationMaterial() -> (String, String) {
        return (boundary.displayOwnSafetyNumber(), boundary.displayOwnQrPayload())
    }

    func verifyPeerAfterExplicitAction(peerDeviceId: String, digits: String) -> Bool {
        if !boundary.compareSafetyNumber(peerDeviceId: peerDeviceId, digits: digits) {
            return boundary.showChangedKeyBlocker(peerDeviceId: peerDeviceId)
        }
        return boundary.markDeviceVerifiedAfterExplicitAction(peerDeviceId: peerDeviceId)
    }

    func forbiddenRuntimeBehavior() -> [String] {
        return [
            "silent_trust_update",
            "server_trust_mutation",
            "telegram_auth_dependency",
            "private_key_access",
            "plaintext_message_send",
            "plaintext_attachment_send",
            "production_mutation",
        ]
    }
}

@available(*, deprecated, message: "marker list for Phantom protocol checks")
func phantomIosSafetyVerificationMarkers() -> [String] {
    return [
        SAFETY_SURFACE_MARKER,
        PHASE_MARKER,
        "PhantomIosSafetyVerificationSurface",
        "PhantomSafetyVerificationBoundary",
        "src/shared/identityProtocolCore.ts",
        "tests/fixtures/protocol-vectors.v1.json",
        "display_own_safety_number",
        "display_peer_safety_number",
        "display_own_qr_payload",
        "scan_peer_qr_payload",
        "parse_peer_qr_payload",
        "compare_safety_number",
        "explicit_mark_device_verified",
        "changed_key_blocker",
        "local_public_metadata_only",
        "local_explicit_user_action_only",
        "silent_trust_update",
        "server_trust_mutation",
        "telegram_auth_dependency",
        "private_key_access",
        "plaintext_message_send",
        "plaintext_attachment_send",
        "production_mutation",
    ]
}
