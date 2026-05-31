export const NATIVE_LOCAL_DEVICE_IDENTITY_BOUNDARY = Object.freeze({
  v: 1,
  kind: "phantom-native-local-device-identity-boundary",
  phase: "native_phase_a_protocol_compatible_app_shells",
  identityMaterials: Object.freeze([
    "account_identity_public_key",
    "device_identity_public_key",
    "device_signing_public_key",
  ]),
  privateMaterials: Object.freeze([
    "account_identity_private_key",
    "device_identity_private_key",
    "device_signing_private_key",
  ]),
  requiredProperties: Object.freeze([
    "generated_on_device",
    "private_keys_non_exportable",
    "public_keys_exportable_for_registration",
    "stable_local_device_id",
    "safety_number_material_compatible",
    "qr_verification_material_compatible",
    "call_sas_material_compatible",
  ]),
  forbiddenProperties: Object.freeze([
    "telegram_user_id_as_account_identity",
    "private_key_export",
    "plaintext_private_key_storage",
    "cloud_backup_of_private_keys",
    "silent_identity_key_rotation",
    "server_generated_private_keys",
  ]),
});

export function loadNativeLocalDeviceIdentityBoundary() {
  return NATIVE_LOCAL_DEVICE_IDENTITY_BOUNDARY;
}
