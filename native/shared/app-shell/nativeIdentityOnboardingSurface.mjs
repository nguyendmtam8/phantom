import {
  NATIVE_LOCAL_DEVICE_IDENTITY_BOUNDARY,
} from "./nativeLocalDeviceIdentityBoundary.mjs";
import {
  NATIVE_SAFETY_VERIFICATION_SURFACE,
} from "./nativeSafetyVerificationSurface.mjs";

export const NATIVE_IDENTITY_ONBOARDING_SURFACE = Object.freeze({
  v: 1,
  kind: "phantom-native-identity-onboarding-surface",
  phase: "native_phase_a_protocol_compatible_app_shells",
  localDeviceIdentityBoundary: NATIVE_LOCAL_DEVICE_IDENTITY_BOUNDARY,
  safetyVerificationSurface: NATIVE_SAFETY_VERIFICATION_SURFACE,
  protocolRefs: Object.freeze([
    "docs/PROTOCOL.md",
    "docs/SECURITY_MODEL.md",
    "src/shared/identityProtocolCore.ts",
    "src/shared/deviceLifecycleProtocolCore.ts",
    "tests/fixtures/protocol-vectors.v1.json",
  ]),
  requiredSurfaces: Object.freeze([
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
  ]),
  intentPolicy: "local_identity_onboarding_intent_only",
  outputPolicy: "public_identity_metadata_only",
  forbiddenBehavior: Object.freeze([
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
  ]),
});

export function loadNativeIdentityOnboardingSurface() {
  return NATIVE_IDENTITY_ONBOARDING_SURFACE;
}
