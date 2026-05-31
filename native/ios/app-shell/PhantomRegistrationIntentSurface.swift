import Foundation

private let REGISTRATION_INTENT_MARKER = "phantom_ios_registration_intent_surface"
private let PHASE_MARKER = "native_phase_a_protocol_compatible_app_shells"

struct PhantomRegistrationIntentPackage {
    let accountId: String
    let deviceId: String
    let accountIdentityPublicKey: String
    let deviceIdentityPublicKey: String
    let deviceSigningPublicKey: String
    let safetyNumberMaterial: String
    let qrVerificationMaterial: String
    let clientProtocolVersion: String
}

protocol PhantomRegistrationIntentBoundary {
    func prepareRegistrationIntentPackage() -> PhantomRegistrationIntentPackage
    func validatePublicKeyMaterialShape(packageRef: PhantomRegistrationIntentPackage) -> Bool
    func bindAccountIdToAccountIdentityKey(packageRef: PhantomRegistrationIntentPackage) -> Bool
    func bindDeviceIdToDeviceIdentityKey(packageRef: PhantomRegistrationIntentPackage) -> Bool
    func includeDeviceSigningPublicKey(packageRef: PhantomRegistrationIntentPackage) -> Bool
    func includeSafetyNumberMaterial(packageRef: PhantomRegistrationIntentPackage) -> Bool
    func includeQrVerificationMaterial(packageRef: PhantomRegistrationIntentPackage) -> Bool
    func showRegistrationRequiresUserConfirmation() -> Bool
    func blockRegistrationUntilSecureStorageReady() -> Bool
    func blockRegistrationUntilLocalAuthConfirmed() -> Bool
}

final class PhantomIosRegistrationIntentSurface {
    private let boundary: PhantomRegistrationIntentBoundary

    init(boundary: PhantomRegistrationIntentBoundary) {
        self.boundary = boundary
    }

    func preparedPackage() -> PhantomRegistrationIntentPackage {
        return boundary.prepareRegistrationIntentPackage()
    }

    func publicPayloadFieldNames() -> [String] {
        return [
            "account_id",
            "device_id",
            "account_identity_public_key",
            "device_identity_public_key",
            "device_signing_public_key",
            "safety_number_material",
            "qr_verification_material",
            "client_protocol_version",
        ]
    }

    func forbiddenRuntimeBehavior() -> [String] {
        return [
            "network_access",
            "server_registration_mutation",
            "telegram_auth_dependency",
            "token_issuance",
            "server_generated_private_keys",
            "private_key_export",
            "plaintext_private_key_storage",
            "silent_account_identity_rotation",
            "silent_device_identity_rotation",
            "cloud_backup_of_private_keys",
            "production_mutation",
        ]
    }
}

@available(*, deprecated, message: "marker list for Phantom protocol checks")
func phantomIosRegistrationIntentMarkers() -> [String] {
    return [
        REGISTRATION_INTENT_MARKER,
        PHASE_MARKER,
        "PhantomIosRegistrationIntentSurface",
        "PhantomRegistrationIntentBoundary",
        "docs/PROTOCOL.md",
        "docs/SECURITY_MODEL.md",
        "src/shared/identityProtocolCore.ts",
        "src/shared/deviceLifecycleProtocolCore.ts",
        "tests/fixtures/protocol-vectors.v1.json",
        "account_id",
        "device_id",
        "account_identity_public_key",
        "device_identity_public_key",
        "device_signing_public_key",
        "safety_number_material",
        "qr_verification_material",
        "client_protocol_version",
        "prepare_registration_intent_package",
        "validate_public_key_material_shape",
        "bind_account_id_to_account_identity_key",
        "bind_device_id_to_device_identity_key",
        "include_device_signing_public_key",
        "include_safety_number_material",
        "include_qr_verification_material",
        "show_registration_requires_user_confirmation",
        "block_registration_until_secure_storage_ready",
        "block_registration_until_local_auth_confirmed",
        "local_registration_intent_package_only",
        "public_registration_metadata_only",
        "network_access",
        "server_registration_mutation",
        "telegram_auth_dependency",
        "token_issuance",
        "server_generated_private_keys",
        "private_key_export",
        "plaintext_private_key_storage",
        "silent_account_identity_rotation",
        "silent_device_identity_rotation",
        "cloud_backup_of_private_keys",
        "production_mutation",
    ]
}
