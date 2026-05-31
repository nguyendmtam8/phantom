import Foundation
import LocalAuthentication
import Security

private let APP_SHELL_MARKER = "phantom_ios_app_shell_phase_a"
private let PHASE_MARKER = "native_phase_a_protocol_compatible_app_shells"

struct PhantomAppShellState {
    let onboardingVisible: Bool
    let localDeviceIdentityReady: Bool
    let secureStorageReady: Bool
    let protocolVectorsReady: Bool
    let safetyVerificationVisible: Bool
    let sessionShellVisible: Bool
    let callSasVisible: Bool
    let relayOnlyCallModeEnabled: Bool
}

protocol PhantomProtocolBoundary {
    func loadProtocolVectorsLocalOnly() -> Bool
    func loadLocalDeviceIdentityBoundary() -> Bool
    func loadSecureStorageBoundary() -> Bool
    func renderSafetyNumberOrQrSurface() -> String
    func renderCallSasSurface() -> String
    func setRelayOnlyCallMode(enabled: Bool) -> Bool
}

final class PhantomIosAppShell {
    private let protocolBoundary: PhantomProtocolBoundary

    init(protocolBoundary: PhantomProtocolBoundary) {
        self.protocolBoundary = protocolBoundary
    }

    func initialState() -> PhantomAppShellState {
        return PhantomAppShellState(
            onboardingVisible: true,
            localDeviceIdentityReady: protocolBoundary.loadLocalDeviceIdentityBoundary(),
            secureStorageReady: protocolBoundary.loadSecureStorageBoundary(),
            protocolVectorsReady: protocolBoundary.loadProtocolVectorsLocalOnly(),
            safetyVerificationVisible: false,
            sessionShellVisible: false,
            callSasVisible: false,
            relayOnlyCallModeEnabled: true
        )
    }

    func openSafetyVerification() -> String {
        return protocolBoundary.renderSafetyNumberOrQrSurface()
    }

    func openCallVerification() -> String {
        _ = protocolBoundary.setRelayOnlyCallMode(enabled: true)
        return protocolBoundary.renderCallSasSurface()
    }

    func forbiddenRuntimeCapabilities() -> [String] {
        return [
            "plaintext_message_send",
            "plaintext_attachment_send",
            "telegram_init_data_native_identity",
            "public_token_issuance",
            "production_store_release",
            "background_key_export",
        ]
    }
}

@available(*, deprecated, message: "marker list for Phantom protocol checks")
func phantomIosAppShellMarkers() -> [String] {
    return [
        APP_SHELL_MARKER,
        PHASE_MARKER,
        "PhantomIosAppShell",
        "PhantomProtocolBoundary",
        "Keychain Secure Enclave boundary",
        "local_device_identity_boundary",
        "shared_protocol_vectors_required",
        "safety_number_or_qr_required",
        "call_sas_required",
        "relay_only_call_mode_required",
        "plaintext_messages_forbidden",
        "plaintext_attachments_forbidden",
        "telegram_auth_for_native_identity_forbidden",
        "public_token_issuance_forbidden",
        "production_release_forbidden",
    ]
}
