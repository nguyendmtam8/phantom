export const NATIVE_SESSION_DETAIL_SURFACE = Object.freeze({
  v: 1,
  kind: "phantom-native-session-detail-surface",
  phase: "native_phase_a_protocol_compatible_app_shells",
  protocolRefs: Object.freeze([
    "docs/PROTOCOL.md",
    "src/shared/contactWarningProtocolCore.ts",
    "src/shared/messageEnvelopeProtocolCore.ts",
    "src/shared/callVerificationProtocolCore.ts",
    "tests/fixtures/protocol-vectors.v1.json",
  ]),
  requiredSurfaces: Object.freeze([
    "render_session_detail_header",
    "render_peer_security_state",
    "render_session_expiry_state",
    "render_encrypted_timeline_shell",
    "render_warning_blocker_panel",
    "mount_message_composer_surface",
    "mount_attachment_surface",
    "mount_contact_warning_entry_surface",
    "mount_call_entry_surface",
    "show_send_disabled_until_gates_clear",
  ]),
  compositionPolicy: "local_session_detail_shell_only",
  outputPolicy: "redacted_session_detail_metadata_only",
  forbiddenBehavior: Object.freeze([
    "network_access",
    "session_network_mutation",
    "server_message_mutation",
    "server_attachment_mutation",
    "plaintext_message_send",
    "plaintext_message_storage",
    "plaintext_attachment_send",
    "plaintext_attachment_storage",
    "telegram_auth_dependency",
    "token_issuance",
    "private_key_access",
    "sender_key_export",
    "production_mutation",
  ]),
});

export function loadNativeSessionDetailSurface() {
  return NATIVE_SESSION_DETAIL_SURFACE;
}
