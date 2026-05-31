package app.phantom.appshell

private const val REGISTRATION_INTENT_MARKER = "phantom_android_registration_intent_surface"
private const val PHASE_MARKER = "native_phase_a_protocol_compatible_app_shells"

data class PhantomRegistrationIntentPackage(
    val accountId: String,
    val deviceId: String,
    val accountIdentityPublicKey: String,
    val deviceIdentityPublicKey: String,
    val deviceSigningPublicKey: String,
    val safetyNumberMaterial: String,
    val qrVerificationMaterial: String,
    val clientProtocolVersion: String,
)

interface PhantomRegistrationIntentBoundary {
    fun prepareRegistrationIntentPackage(): PhantomRegistrationIntentPackage
    fun validatePublicKeyMaterialShape(packageRef: PhantomRegistrationIntentPackage): Boolean
    fun bindAccountIdToAccountIdentityKey(packageRef: PhantomRegistrationIntentPackage): Boolean
    fun bindDeviceIdToDeviceIdentityKey(packageRef: PhantomRegistrationIntentPackage): Boolean
    fun includeDeviceSigningPublicKey(packageRef: PhantomRegistrationIntentPackage): Boolean
    fun includeSafetyNumberMaterial(packageRef: PhantomRegistrationIntentPackage): Boolean
    fun includeQrVerificationMaterial(packageRef: PhantomRegistrationIntentPackage): Boolean
    fun showRegistrationRequiresUserConfirmation(): Boolean
    fun blockRegistrationUntilSecureStorageReady(): Boolean
    fun blockRegistrationUntilLocalAuthConfirmed(): Boolean
}

class PhantomAndroidRegistrationIntentSurface(
    private val boundary: PhantomRegistrationIntentBoundary,
) {
    fun preparedPackage(): PhantomRegistrationIntentPackage {
        return boundary.prepareRegistrationIntentPackage()
    }

    fun publicPayloadFieldNames(): List<String> {
        return listOf(
            "account_id",
            "device_id",
            "account_identity_public_key",
            "device_identity_public_key",
            "device_signing_public_key",
            "safety_number_material",
            "qr_verification_material",
            "client_protocol_version",
        )
    }

    fun forbiddenRuntimeBehavior(): List<String> {
        return listOf(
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
        )
    }
}

@Suppress("unused")
fun phantomAndroidRegistrationIntentMarkers(): List<String> {
    return listOf(
        REGISTRATION_INTENT_MARKER,
        PHASE_MARKER,
        "PhantomAndroidRegistrationIntentSurface",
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
    )
}
