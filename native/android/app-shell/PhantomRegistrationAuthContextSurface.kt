package app.phantom.appshell

private const val REGISTRATION_AUTH_CONTEXT_MARKER = "phantom_android_registration_auth_context_surface"
private const val PHASE_MARKER = "native_phase_a_protocol_compatible_app_shells"

data class PhantomRegistrationAuthContextRef(
    val accountIdRef: String,
    val deviceIdRef: String,
    val activeIdentityDeviceRef: String,
    val activeAppAccountRef: String,
    val authSchemeLabel: String,
    val tokenHashRef: String,
    val registrationIntentBindingHash: String,
    val localConfirmationRef: String,
)

interface PhantomRegistrationAuthContextBoundary {
    fun resolveAppOwnedAuthContextPlaceholder(): PhantomRegistrationAuthContextRef?
    fun requireActiveAppAccountOwnership(contextRef: PhantomRegistrationAuthContextRef): Boolean
    fun requireActiveIdentityDeviceOwnership(contextRef: PhantomRegistrationAuthContextRef): Boolean
    fun requireHashOnlyTokenReference(contextRef: PhantomRegistrationAuthContextRef): Boolean
    fun bindAuthContextToRegistrationIntent(contextRef: PhantomRegistrationAuthContextRef, packageRef: PhantomRegistrationIntentPackage): Boolean
    fun requireLocalUserConfirmationRef(contextRef: PhantomRegistrationAuthContextRef): Boolean
    fun rejectTelegramAuthArtifacts(): Boolean
    fun redactAuthContextDiagnostics(status: String): String
    fun dropContextWithoutRuntimeEnablement(): Boolean
    fun showAuthContextDisabledState(): Boolean
}

class PhantomAndroidRegistrationAuthContextSurface(
    private val boundary: PhantomRegistrationAuthContextBoundary,
) {
    fun disabledState(): Boolean {
        return boundary.showAuthContextDisabledState()
    }

    fun policies(): List<String> {
        return listOf(
            "app_owned_auth_context_placeholder_only",
            "bind_to_public_registration_intent_hash",
            "hash_reference_only_no_plaintext_token",
            "redacted_auth_context_metadata_only",
            "disabled_until_native_registration_enablement_gate",
        )
    }

    fun forbiddenRuntimeBehavior(): List<String> {
        return listOf(
            "runtime_network_access",
            "server_auth_mutation",
            "server_registration_mutation",
            "telegram_init_data_dependency",
            "token_issuance",
            "plaintext_token_return",
            "plaintext_token_storage",
            "private_key_access",
            "private_key_export",
            "raw_identifier_diagnostics",
            "persistent_auth_logs",
            "production_mutation",
        )
    }
}

@Suppress("unused")
fun phantomAndroidRegistrationAuthContextMarkers(): List<String> {
    return listOf(
        REGISTRATION_AUTH_CONTEXT_MARKER,
        PHASE_MARKER,
        "PhantomAndroidRegistrationAuthContextSurface",
        "PhantomRegistrationAuthContextBoundary",
        "docs/PROTOCOL.md",
        "docs/SECURITY_MODEL.md",
        "docs/LIFECYCLE_API_AUTH_AND_RATE_LIMIT.md",
        "src/services/deviceLifecycleAppTokenResolver.ts",
        "src/services/appAccountService.ts",
        "src/shared/identityProtocolCore.ts",
        "tests/fixtures/protocol-vectors.v1.json",
        "account_id_ref",
        "device_id_ref",
        "active_identity_device_ref",
        "active_app_account_ref",
        "auth_scheme_label",
        "token_hash_ref",
        "registration_intent_binding_hash",
        "local_confirmation_ref",
        "resolve_app_owned_auth_context_placeholder",
        "require_active_app_account_ownership",
        "require_active_identity_device_ownership",
        "require_hash_only_token_reference",
        "bind_auth_context_to_registration_intent",
        "require_local_user_confirmation_ref",
        "reject_telegram_auth_artifacts",
        "redact_auth_context_diagnostics",
        "drop_context_without_runtime_enablement",
        "show_auth_context_disabled_state",
        "app_owned_auth_context_placeholder_only",
        "bind_to_public_registration_intent_hash",
        "hash_reference_only_no_plaintext_token",
        "redacted_auth_context_metadata_only",
        "disabled_until_native_registration_enablement_gate",
        "runtime_network_access",
        "server_auth_mutation",
        "server_registration_mutation",
        "telegram_init_data_dependency",
        "token_issuance",
        "plaintext_token_return",
        "plaintext_token_storage",
        "private_key_access",
        "private_key_export",
        "raw_identifier_diagnostics",
        "persistent_auth_logs",
        "production_mutation",
    )
}
