import Foundation

private let IDENTITY_ONBOARDING_MARKER = "phantom_ios_identity_onboarding_surface"
private let PHASE_MARKER = "native_phase_a_protocol_compatible_app_shells"

struct PhantomIdentityOnboardingState {
    let identityGateVisible: Bool
    let createLocalIdentityVisible: Bool
    let linkExistingDeviceVisible: Bool
    let secureStorageRequired: Bool
    let localAuthRequired: Bool
    let tokenBootstrapDisabled: Bool
}

protocol PhantomIdentityOnboardingBoundary {
    func renderIdentityOnboardingGate() -> Bool
    func renderCreateLocalDeviceIdentityStep() -> Bool
    func renderLinkExistingDeviceStep() -> Bool
    func requirePlatformSecureStorage() -> Bool
    func requireLocalUserAuthConfirmation() -> Bool
    func prepareLocalDeviceIdentityIntent() -> String
    func exportPublicRegistrationMaterial() -> [String: String]
    func openSafetyNumberOrQrSurface() -> Bool
    func showTokenBootstrapDisabledState() -> Bool
    func blockUntilIdentityGateReady() -> Bool
}

final class PhantomIosIdentityOnboardingSurface {
    private let boundary: PhantomIdentityOnboardingBoundary

    init(boundary: PhantomIdentityOnboardingBoundary) {
        self.boundary = boundary
    }

    func initialState() -> PhantomIdentityOnboardingState {
        return PhantomIdentityOnboardingState(
            identityGateVisible: boundary.renderIdentityOnboardingGate(),
            createLocalIdentityVisible: boundary.renderCreateLocalDeviceIdentityStep(),
            linkExistingDeviceVisible: boundary.renderLinkExistingDeviceStep(),
            secureStorageRequired: boundary.requirePlatformSecureStorage(),
            localAuthRequired: boundary.requireLocalUserAuthConfirmation(),
            tokenBootstrapDisabled: boundary.showTokenBootstrapDisabledState()
        )
    }

    func publicRegistrationMaterialKeys() -> Set<String> {
        return Set(boundary.exportPublicRegistrationMaterial().keys)
    }

    func forbiddenRuntimeBehavior() -> [String] {
        return [
            "network_access",
            "server_identity_mutation",
            "telegram_auth_dependency",
            "token_issuance",
            "server_generated_private_keys",
            "private_key_export",
            "plaintext_private_key_storage",
            "silent_identity_key_rotation",
            "cloud_backup_of_private_keys",
            "production_mutation",
        ]
    }
}

@available(*, deprecated, message: "marker list for Phantom protocol checks")
func phantomIosIdentityOnboardingMarkers() -> [String] {
    return [
        IDENTITY_ONBOARDING_MARKER,
        PHASE_MARKER,
        "PhantomIosIdentityOnboardingSurface",
        "PhantomIdentityOnboardingBoundary",
        "docs/PROTOCOL.md",
        "docs/SECURITY_MODEL.md",
        "src/shared/identityProtocolCore.ts",
        "src/shared/deviceLifecycleProtocolCore.ts",
        "tests/fixtures/protocol-vectors.v1.json",
        "render_identity_onboarding_gate",
        "render_create_local_device_identity_step",
        "render_link_existing_device_step",
        "require_platform_secure_storage",
        "require_local_user_auth_confirmation",
        "prepare_local_device_identity_intent",
        "export_public_registration_material",
        "open_safety_number_or_qr_surface",
        "show_token_bootstrap_disabled_state",
        "block_until_identity_gate_ready",
        "local_identity_onboarding_intent_only",
        "public_identity_metadata_only",
        "network_access",
        "server_identity_mutation",
        "telegram_auth_dependency",
        "token_issuance",
        "server_generated_private_keys",
        "private_key_export",
        "plaintext_private_key_storage",
        "silent_identity_key_rotation",
        "cloud_backup_of_private_keys",
        "production_mutation",
    ]
}
