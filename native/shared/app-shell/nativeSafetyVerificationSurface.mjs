export const NATIVE_SAFETY_VERIFICATION_SURFACE = Object.freeze({
  v: 1,
  kind: "phantom-native-safety-verification-surface",
  phase: "native_phase_a_protocol_compatible_app_shells",
  protocolRefs: Object.freeze([
    "src/shared/identityProtocolCore.ts",
    "tests/fixtures/protocol-vectors.v1.json",
  ]),
  requiredSurfaces: Object.freeze([
    "display_own_safety_number",
    "display_peer_safety_number",
    "display_own_qr_payload",
    "scan_peer_qr_payload",
    "parse_peer_qr_payload",
    "compare_safety_number",
    "explicit_mark_device_verified",
    "changed_key_blocker",
  ]),
  trustMutationPolicy: "local_explicit_user_action_only",
  outputPolicy: "public_identity_metadata_only",
  forbiddenBehavior: Object.freeze([
    "silent_trust_update",
    "server_trust_mutation",
    "telegram_auth_dependency",
    "private_key_access",
    "plaintext_message_send",
    "plaintext_attachment_send",
    "production_mutation",
  ]),
});

export function loadNativeSafetyVerificationSurface() {
  return NATIVE_SAFETY_VERIFICATION_SURFACE;
}
