import Foundation
import LocalAuthentication
import Security

private let STORAGE_BOUNDARY_MARKER = "phantom_ios_secure_storage_boundary_phase_a"
private let STORAGE_CONTRACT_REF = "docs/IOS_SECURE_STORAGE_LOCAL_AUTH_CONTRACT.md"

struct PhantomIosLocalDeviceIdentity {
    let stableLocalDeviceId: String
    let accountIdentityPublicKey: String
    let deviceIdentityPublicKey: String
    let deviceSigningPublicKey: String
}

protocol PhantomIosSecureStorageBoundary {
    func generateLocalDeviceIdentityOnDevice() -> PhantomIosLocalDeviceIdentity
    func loadLocalDeviceIdentityPublicOnly() -> PhantomIosLocalDeviceIdentity?
    func requireUserAuthForPrivateKeyUse(operation: String) -> Bool
    func forbidPrivateKeyExport() -> Bool
    func forbidICloudBackupOrSync() -> Bool
    func forbidPlaintextAtRest() -> Bool
}

final class PhantomIosSecureStoragePlan {
    private let boundary: PhantomIosSecureStorageBoundary

    init(boundary: PhantomIosSecureStorageBoundary) {
        self.boundary = boundary
    }

    func initializePublicIdentityBoundary() -> PhantomIosLocalDeviceIdentity {
        return boundary.loadLocalDeviceIdentityPublicOnly()
            ?? boundary.generateLocalDeviceIdentityOnDevice()
    }

    func canUsePrivateKeys(operation: String) -> Bool {
        return boundary.requireUserAuthForPrivateKeyUse(operation: operation)
            && boundary.forbidPrivateKeyExport()
            && boundary.forbidICloudBackupOrSync()
            && boundary.forbidPlaintextAtRest()
    }

    func storageMarkers() -> [String] {
        return [
            STORAGE_BOUNDARY_MARKER,
            STORAGE_CONTRACT_REF,
            "AppleKeychain",
            "Secure Enclave",
            "keychain-generic-password",
            "secure-enclave-private-key-when-available",
            "private_keys_non_exportable",
            "local_user_auth_required",
            "generated_on_device",
            "stable_local_device_id",
            "public_keys_exportable_for_registration",
            "safety_number_material_compatible",
            "qr_verification_material_compatible",
            "call_sas_material_compatible",
            "telegram_user_id_as_account_identity forbidden",
            "private_key_export forbidden",
            "plaintext_private_key_storage forbidden",
            "cloud_backup_of_private_keys forbidden",
            "silent_identity_key_rotation forbidden",
            "server_generated_private_keys forbidden",
            "public_token_issuance_forbidden",
            "production_release_forbidden",
        ]
    }
}
