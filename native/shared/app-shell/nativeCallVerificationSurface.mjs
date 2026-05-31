export const NATIVE_CALL_VERIFICATION_SURFACE = Object.freeze({
  v: 1,
  kind: "phantom-native-call-verification-surface",
  phase: "native_phase_a_protocol_compatible_app_shells",
  protocolRefs: Object.freeze([
    "src/shared/callVerificationProtocolCore.ts",
    "tests/fixtures/protocol-vectors.v1.json",
  ]),
  requiredSurfaces: Object.freeze([
    "display_local_call_sas",
    "display_peer_call_sas",
    "compare_call_sas",
    "show_sas_mismatch_warning",
    "show_relay_only_call_mode",
    "toggle_relay_only_call_mode",
    "show_connection_type_metadata",
    "clear_call_trust_on_rekey",
  ]),
  trustMutationPolicy: "call_trust_visible_comparison_only",
  relayOnlyPolicy: "user_visible_required",
  outputPolicy: "public_call_metadata_only",
  forbiddenBehavior: Object.freeze([
    "webrtc_media_capture",
    "sdp_or_ice_relay",
    "turn_credential_fetch",
    "network_access",
    "auth_refresh",
    "token_issuance",
    "private_key_access",
    "silent_call_trust_update",
    "plaintext_message_send",
    "plaintext_attachment_send",
    "production_mutation",
  ]),
});

export function loadNativeCallVerificationSurface() {
  return NATIVE_CALL_VERIFICATION_SURFACE;
}
