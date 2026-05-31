package app.phantom.appshell

private const val STORAGE_BOUNDARY_MARKER = "phantom_android_secure_storage_boundary_phase_a"
private const val STORAGE_CONTRACT_REF = "docs/ANDROID_SECURE_STORAGE_CONTRACT.md"

data class PhantomAndroidLocalDeviceIdentity(
    val stableLocalDeviceId: String,
    val accountIdentityPublicKey: String,
    val deviceIdentityPublicKey: String,
    val deviceSigningPublicKey: String,
)

interface PhantomAndroidSecureStorageBoundary {
    fun generateLocalDeviceIdentityOnDevice(): PhantomAndroidLocalDeviceIdentity
    fun loadLocalDeviceIdentityPublicOnly(): PhantomAndroidLocalDeviceIdentity?
    fun requireUserAuthForPrivateKeyUse(operation: String): Boolean
    fun forbidPrivateKeyExport(): Boolean
    fun forbidCloudBackup(): Boolean
    fun forbidPlaintextAtRest(): Boolean
}

class PhantomAndroidSecureStoragePlan(
    private val boundary: PhantomAndroidSecureStorageBoundary,
) {
    fun initializePublicIdentityBoundary(): PhantomAndroidLocalDeviceIdentity {
        return boundary.loadLocalDeviceIdentityPublicOnly()
            ?: boundary.generateLocalDeviceIdentityOnDevice()
    }

    fun canUsePrivateKeysFor(operation: String): Boolean {
        return boundary.requireUserAuthForPrivateKeyUse(operation) &&
            boundary.forbidPrivateKeyExport() &&
            boundary.forbidCloudBackup() &&
            boundary.forbidPlaintextAtRest()
    }

    fun storageMarkers(): List<String> {
        return listOf(
            STORAGE_BOUNDARY_MARKER,
            STORAGE_CONTRACT_REF,
            "AndroidKeyStore",
            "keystore-encrypted-secret",
            "keystore-generated-private-key",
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
        )
    }
}
