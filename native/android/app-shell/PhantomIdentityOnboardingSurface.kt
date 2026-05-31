package app.phantom.appshell

private const val IDENTITY_ONBOARDING_MARKER = "phantom_android_identity_onboarding_surface"
private const val PHASE_MARKER = "native_phase_a_protocol_compatible_app_shells"

data class PhantomIdentityOnboardingState(
    val identityGateVisible: Boolean,
    val createLocalIdentityVisible: Boolean,
    val linkExistingDeviceVisible: Boolean,
    val secureStorageRequired: Boolean,
    val localAuthRequired: Boolean,
    val tokenBootstrapDisabled: Boolean,
)

interface PhantomIdentityOnboardingBoundary {
    fun renderIdentityOnboardingGate(): Boolean
    fun renderCreateLocalDeviceIdentityStep(): Boolean
    fun renderLinkExistingDeviceStep(): Boolean
    fun requirePlatformSecureStorage(): Boolean
    fun requireLocalUserAuthConfirmation(): Boolean
    fun prepareLocalDeviceIdentityIntent(): String
    fun exportPublicRegistrationMaterial(): Map<String, String>
    fun openSafetyNumberOrQrSurface(): Boolean
    fun showTokenBootstrapDisabledState(): Boolean
    fun blockUntilIdentityGateReady(): Boolean
}

class PhantomAndroidIdentityOnboardingSurface(
    private val boundary: PhantomIdentityOnboardingBoundary,
) {
    fun initialState(): PhantomIdentityOnboardingState {
        return PhantomIdentityOnboardingState(
            identityGateVisible = boundary.renderIdentityOnboardingGate(),
            createLocalIdentityVisible = boundary.renderCreateLocalDeviceIdentityStep(),
            linkExistingDeviceVisible = boundary.renderLinkExistingDeviceStep(),
            secureStorageRequired = boundary.requirePlatformSecureStorage(),
            localAuthRequired = boundary.requireLocalUserAuthConfirmation(),
            tokenBootstrapDisabled = boundary.showTokenBootstrapDisabledState(),
        )
    }

    fun publicRegistrationMaterialKeys(): Set<String> {
        return boundary.exportPublicRegistrationMaterial().keys
    }

    fun forbiddenRuntimeBehavior(): List<String> {
        return listOf(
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
        )
    }
}

@Suppress("unused")
fun phantomAndroidIdentityOnboardingMarkers(): List<String> {
    return listOf(
        IDENTITY_ONBOARDING_MARKER,
        PHASE_MARKER,
        "PhantomAndroidIdentityOnboardingSurface",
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
    )
}
