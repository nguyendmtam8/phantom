export const NATIVE_ATTACHMENT_SURFACE = Object.freeze({
  v: 1,
  kind: "phantom-native-attachment-surface",
  phase: "native_phase_a_protocol_compatible_app_shells",
  protocolRefs: Object.freeze([
    "src/shared/messageEnvelopeProtocolCore.ts",
    "docs/PROTOCOL.md",
    "tests/fixtures/protocol-vectors.v1.json",
  ]),
  requiredSurfaces: Object.freeze([
    "render_attachment_picker_shell",
    "render_attachment_preview_metadata",
    "validate_attachment_size_locally",
    "validate_attachment_mime_metadata_locally",
    "prepare_encrypted_attachment_intent",
    "require_attachment_aad_metadata",
    "require_identity_send_gate",
    "require_contact_warning_send_gate",
    "show_attachment_encryption_pending_state",
    "block_plaintext_attachment_storage",
  ]),
  intentPolicy: "local_encrypted_attachment_intent_only",
  outputPolicy: "redacted_attachment_metadata_only",
  forbiddenBehavior: Object.freeze([
    "network_access",
    "server_attachment_mutation",
    "plaintext_attachment_send",
    "plaintext_attachment_storage",
    "plaintext_attachment_preview_export",
    "message_send",
    "telegram_auth_dependency",
    "token_issuance",
    "private_key_access",
    "sender_key_export",
    "production_mutation",
  ]),
});

export function loadNativeAttachmentSurface() {
  return NATIVE_ATTACHMENT_SURFACE;
}
