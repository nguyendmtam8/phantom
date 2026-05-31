export const NATIVE_SESSION_SHELL_SURFACE = Object.freeze({
  v: 1,
  kind: "phantom-native-session-shell-surface",
  phase: "native_phase_a_protocol_compatible_app_shells",
  protocolRefs: Object.freeze([
    "docs/PROTOCOL.md",
    "tests/fixtures/protocol-vectors.v1.json",
  ]),
  requiredSurfaces: Object.freeze([
    "render_session_list_shell",
    "render_empty_session_state",
    "render_create_session_form",
    "render_join_session_form",
    "validate_invite_code_shape",
    "validate_session_ttl_choice",
    "display_security_mode_choice",
    "prepare_create_session_intent",
    "prepare_join_session_intent",
    "show_send_disabled_until_identity_gate",
  ]),
  intentPolicy: "local_pending_intent_only",
  outputPolicy: "public_session_metadata_only",
  forbiddenBehavior: Object.freeze([
    "session_network_mutation",
    "message_send",
    "attachment_send",
    "telegram_init_data_native_auth",
    "token_issuance",
    "private_key_access",
    "plaintext_message_storage",
    "plaintext_attachment_storage",
    "production_mutation",
  ]),
});

export function loadNativeSessionShellSurface() {
  return NATIVE_SESSION_SHELL_SURFACE;
}
