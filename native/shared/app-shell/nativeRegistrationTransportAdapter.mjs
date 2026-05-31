import {
  NATIVE_REGISTRATION_INTENT_SURFACE,
} from "./nativeRegistrationIntentSurface.mjs";
import {
  NATIVE_REGISTRATION_AUTH_CONTEXT_SURFACE,
} from "./nativeRegistrationAuthContextSurface.mjs";

export const NATIVE_REGISTRATION_TRANSPORT_ADAPTER = Object.freeze({
  v: 1,
  kind: "phantom-native-registration-transport-adapter",
  phase: "native_phase_a_protocol_compatible_app_shells",
  status: "disabled_guarded_adapter",
  registrationIntentSurface: NATIVE_REGISTRATION_INTENT_SURFACE,
  registrationAuthContextSurface: NATIVE_REGISTRATION_AUTH_CONTEXT_SURFACE,
  protocolRefs: Object.freeze([
    "docs/PROTOCOL.md",
    "docs/SECURITY_MODEL.md",
    "docs/OPERATIONS_RUNBOOK.md",
    "src/shared/identityProtocolCore.ts",
    "src/shared/deviceLifecycleProtocolCore.ts",
    "tests/fixtures/protocol-vectors.v1.json",
  ]),
  requiredAdapterSurfaces: Object.freeze([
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
  ]),
  authPolicy: "app_owned_auth_required_before_enablement",
  runtimePolicy: "disabled_until_native_registration_enablement_gate",
  retryPolicy: "bounded_retry_metadata_only",
  outputPolicy: "redacted_registration_transport_metadata_only",
  forbiddenBehavior: Object.freeze([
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
  ]),
});

export function loadNativeRegistrationTransportAdapter() {
  return NATIVE_REGISTRATION_TRANSPORT_ADAPTER;
}
