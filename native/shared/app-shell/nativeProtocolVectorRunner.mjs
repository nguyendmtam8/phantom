export const NATIVE_PROTOCOL_VECTOR_RUNNER = Object.freeze({
  v: 1,
  kind: "phantom-native-protocol-vector-runner",
  phase: "native_phase_a_protocol_compatible_app_shells",
  fixtureRef: "tests/fixtures/protocol-vectors.v1.json",
  canonicalGate: "npm run check:protocol-vectors",
  requiredVectorGroups: Object.freeze([
    "identity_fingerprints",
    "identity_safety_number",
    "identity_qr_verification",
    "device_lifecycle_signed_event",
    "message_plaintext_envelope",
    "message_ciphertext_aad",
    "attachment_ciphertext_aad",
    "call_sas",
  ]),
  forbiddenRuntimeBehavior: Object.freeze([
    "network_access",
    "auth_refresh",
    "token_issuance",
    "private_key_export",
    "plaintext_message_send",
    "plaintext_attachment_send",
    "production_mutation",
  ]),
  outputPolicy: Object.freeze({
    deterministic: true,
    localOnly: true,
    metadataOnly: true,
    noPrivateMaterial: true,
    noTelegramAuth: true,
  }),
});

export function loadNativeProtocolVectorRunner() {
  return NATIVE_PROTOCOL_VECTOR_RUNNER;
}
