package app.phantom.appshell

private const val REGISTRATION_TRANSPORT_MARKER = "phantom_android_registration_transport_adapter"
private const val PHASE_MARKER = "native_phase_a_protocol_compatible_app_shells"

data class PhantomRegistrationTransportResult(
    val accepted: Boolean,
    val disabled: Boolean,
    val retryable: Boolean,
    val redactedDiagnosticRef: String,
)

interface PhantomRegistrationTransportBoundary {
    fun acceptPublicRegistrationIntentPackage(packageRef: PhantomRegistrationIntentPackage): Boolean
    fun validateRegistrationIntentBeforeTransport(packageRef: PhantomRegistrationIntentPackage): Boolean
    fun requireAppOwnedAuthContextSurface(): Boolean
    fun bindAppOwnedAuthContextToRegistrationIntent(contextRef: PhantomRegistrationAuthContextRef, packageRef: PhantomRegistrationIntentPackage): Boolean
    fun prepareDisabledRegistrationRequest(packageRef: PhantomRegistrationIntentPackage): PhantomRegistrationTransportResult
    fun mapRegistrationSuccessWithoutTokens(): PhantomRegistrationTransportResult
    fun mapRegistrationConflictErrors(status: String): PhantomRegistrationTransportResult
    fun mapRegistrationRetryableErrors(status: String): PhantomRegistrationTransportResult
    fun redactRegistrationTransportDiagnostics(status: String): String
    fun dropRequestWithoutRuntimeEnablement(): Boolean
    fun showRegistrationTransportDisabledState(): Boolean
}

class PhantomAndroidRegistrationTransportAdapter(
    private val boundary: PhantomRegistrationTransportBoundary,
) {
    fun disabledResult(packageRef: PhantomRegistrationIntentPackage): PhantomRegistrationTransportResult {
        return boundary.prepareDisabledRegistrationRequest(packageRef)
    }

    fun policies(): List<String> {
        return listOf(
            "app_owned_auth_required_before_enablement",
            "disabled_until_native_registration_enablement_gate",
            "bounded_retry_metadata_only",
            "redacted_registration_transport_metadata_only",
        )
    }

    fun forbiddenRuntimeBehavior(): List<String> {
        return listOf(
            "runtime_network_access",
            "server_registration_mutation",
            "telegram_auth_dependency",
            "token_issuance",
            "plaintext_token_return",
            "private_key_access",
            "private_key_export",
            "raw_identifier_diagnostics",
            "persistent_transport_logs",
            "unbounded_retry",
            "production_mutation",
        )
    }
}

@Suppress("unused")
fun phantomAndroidRegistrationTransportMarkers(): List<String> {
    return listOf(
        REGISTRATION_TRANSPORT_MARKER,
        PHASE_MARKER,
        "PhantomAndroidRegistrationTransportAdapter",
        "PhantomRegistrationTransportBoundary",
        "docs/PROTOCOL.md",
        "docs/SECURITY_MODEL.md",
        "docs/OPERATIONS_RUNBOOK.md",
        "src/shared/identityProtocolCore.ts",
        "src/shared/deviceLifecycleProtocolCore.ts",
        "tests/fixtures/protocol-vectors.v1.json",
        "accept_public_registration_intent_package",
        "validate_registration_intent_before_transport",
        "require_app_owned_auth_context_surface",
        "bind_app_owned_auth_context_to_registration_intent",
        "prepare_disabled_registration_request",
        "map_registration_success_without_tokens",
        "map_registration_conflict_errors",
        "map_registration_retryable_errors",
        "redact_registration_transport_diagnostics",
        "drop_request_without_runtime_enablement",
        "show_registration_transport_disabled_state",
        "app_owned_auth_required_before_enablement",
        "disabled_until_native_registration_enablement_gate",
        "bounded_retry_metadata_only",
        "redacted_registration_transport_metadata_only",
        "runtime_network_access",
        "server_registration_mutation",
        "telegram_auth_dependency",
        "token_issuance",
        "plaintext_token_return",
        "private_key_access",
        "private_key_export",
        "raw_identifier_diagnostics",
        "persistent_transport_logs",
        "unbounded_retry",
        "production_mutation",
    )
}
