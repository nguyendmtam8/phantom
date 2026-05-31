import {
  NATIVE_REGISTRATION_INTENT_SURFACE,
} from "./nativeRegistrationIntentSurface.mjs";

export const NATIVE_REGISTRATION_AUTH_CONTEXT_SURFACE = Object.freeze({
  v: 1,
  kind: "phantom-native-registration-auth-context-surface",
  phase: "native_phase_a_protocol_compatible_app_shells",
  status: "disabled_auth_context_contract",
  registrationIntentSurface: NATIVE_REGISTRATION_INTENT_SURFACE,
  protocolRefs: Object.freeze([
    "docs/PROTOCOL.md",
    "docs/SECURITY_MODEL.md",
    "docs/LIFECYCLE_API_AUTH_AND_RATE_LIMIT.md",
    "src/services/deviceLifecycleAppTokenResolver.ts",
    "src/services/appAccountService.ts",
    "src/shared/identityProtocolCore.ts",
    "tests/fixtures/protocol-vectors.v1.json",
  ]),
  requiredContextFields: Object.freeze([
    "account_id_ref",
    "device_id_ref",
    "active_identity_device_ref",
    "active_app_account_ref",
    "auth_scheme_label",
    "token_hash_ref",
    "registration_intent_binding_hash",
    "local_confirmation_ref",
  ]),
  requiredSurfaces: Object.freeze([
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
  ]),
  contextPolicy: "app_owned_auth_context_placeholder_only",
  bindingPolicy: "bind_to_public_registration_intent_hash",
  tokenPolicy: "hash_reference_only_no_plaintext_token",
  outputPolicy: "redacted_auth_context_metadata_only",
  runtimePolicy: "disabled_until_native_registration_enablement_gate",
  forbiddenBehavior: Object.freeze([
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
  ]),
});

export function loadNativeRegistrationAuthContextSurface() {
  return NATIVE_REGISTRATION_AUTH_CONTEXT_SURFACE;
}
