import Foundation

private let REGISTRATION_TRANSPORT_MARKER = "phantom_ios_registration_transport_adapter"
private let PHASE_MARKER = "native_phase_a_protocol_compatible_app_shells"

struct PhantomRegistrationTransportResult {
    let accepted: Bool
    let disabled: Bool
    let retryable: Bool
    let redactedDiagnosticRef: String
}

protocol PhantomRegistrationTransportBoundary {
    func acceptPublicRegistrationIntentPackage(packageRef: PhantomRegistrationIntentPackage) -> Bool
    func validateRegistrationIntentBeforeTransport(packageRef: PhantomRegistrationIntentPackage) -> Bool
    func requireAppOwnedAuthContextSurface() -> Bool
    func bindAppOwnedAuthContextToRegistrationIntent(contextRef: PhantomRegistrationAuthContextRef, packageRef: PhantomRegistrationIntentPackage) -> Bool
    func prepareDisabledRegistrationRequest(packageRef: PhantomRegistrationIntentPackage) -> PhantomRegistrationTransportResult
    func mapRegistrationSuccessWithoutTokens() -> PhantomRegistrationTransportResult
    func mapRegistrationConflictErrors(status: String) -> PhantomRegistrationTransportResult
    func mapRegistrationRetryableErrors(status: String) -> PhantomRegistrationTransportResult
    func redactRegistrationTransportDiagnostics(status: String) -> String
    func dropRequestWithoutRuntimeEnablement() -> Bool
    func showRegistrationTransportDisabledState() -> Bool
}

final class PhantomIosRegistrationTransportAdapter {
    private let boundary: PhantomRegistrationTransportBoundary

    init(boundary: PhantomRegistrationTransportBoundary) {
        self.boundary = boundary
    }

    func disabledResult(packageRef: PhantomRegistrationIntentPackage) -> PhantomRegistrationTransportResult {
        return boundary.prepareDisabledRegistrationRequest(packageRef: packageRef)
    }

    func policies() -> [String] {
        return [
            "app_owned_auth_required_before_enablement",
            "disabled_until_native_registration_enablement_gate",
            "bounded_retry_metadata_only",
            "redacted_registration_transport_metadata_only",
        ]
    }

    func forbiddenRuntimeBehavior() -> [String] {
        return [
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
        ]
    }
}

@available(*, deprecated, message: "marker list for Phantom protocol checks")
func phantomIosRegistrationTransportMarkers() -> [String] {
    return [
        REGISTRATION_TRANSPORT_MARKER,
        PHASE_MARKER,
        "PhantomIosRegistrationTransportAdapter",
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
    ]
}
