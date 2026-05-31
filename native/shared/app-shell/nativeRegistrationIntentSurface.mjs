import {
  NATIVE_IDENTITY_ONBOARDING_SURFACE,
} from "./nativeIdentityOnboardingSurface.mjs";
import {
  NATIVE_LOCAL_DEVICE_IDENTITY_BOUNDARY,
} from "./nativeLocalDeviceIdentityBoundary.mjs";

export const NATIVE_REGISTRATION_INTENT_SURFACE = Object.freeze({
  v: 1,
  kind: "phantom-native-registration-intent-surface",
  phase: "native_phase_a_protocol_compatible_app_shells",
  localDeviceIdentityBoundary: NATIVE_LOCAL_DEVICE_IDENTITY_BOUNDARY,
  identityOnboardingSurface: NATIVE_IDENTITY_ONBOARDING_SURFACE,
  protocolRefs: Object.freeze([
    "docs/PROTOCOL.md",
    "docs/SECURITY_MODEL.md",
    "src/shared/identityProtocolCore.ts",
    "src/shared/deviceLifecycleProtocolCore.ts",
    "tests/fixtures/protocol-vectors.v1.json",
  ]),
  requiredPayloadFields: Object.freeze([
    "account_id",
    "device_id",
    "account_identity_public_key",
    "device_identity_public_key",
    "device_signing_public_key",
    "safety_number_material",
    "qr_verification_material",
    "client_protocol_version",
  ]),
  requiredSurfaces: Object.freeze([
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
  ]),
  intentPolicy: "local_registration_intent_package_only",
  outputPolicy: "public_registration_metadata_only",
  forbiddenBehavior: Object.freeze([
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
  ]),
});

export function loadNativeRegistrationIntentSurface() {
  return NATIVE_REGISTRATION_INTENT_SURFACE;
}
