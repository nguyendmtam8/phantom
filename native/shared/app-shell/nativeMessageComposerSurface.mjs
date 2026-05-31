export const NATIVE_MESSAGE_COMPOSER_SURFACE = Object.freeze({
  v: 1,
  kind: "phantom-native-message-composer-surface",
  phase: "native_phase_a_protocol_compatible_app_shells",
  protocolRefs: Object.freeze([
    "src/shared/messageEnvelopeProtocolCore.ts",
    "src/shared/contactWarningProtocolCore.ts",
    "tests/fixtures/protocol-vectors.v1.json",
  ]),
  requiredSurfaces: Object.freeze([
    "render_encrypted_message_list_shell",
    "render_ciphertext_placeholder",
    "render_message_composer_shell",
    "validate_message_plaintext_shape_locally",
    "prepare_encrypted_message_intent",
    "show_encryption_pending_state",
    "require_identity_send_gate",
    "require_contact_warning_send_gate",
    "require_sender_key_epoch_metadata",
    "block_plaintext_message_storage",
  ]),
  intentPolicy: "local_encrypted_message_intent_only",
  outputPolicy: "redacted_message_metadata_only",
  forbiddenBehavior: Object.freeze([
    "network_access",
    "server_message_mutation",
    "plaintext_message_send",
    "plaintext_message_storage",
    "attachment_send",
    "telegram_auth_dependency",
    "token_issuance",
    "private_key_access",
    "sender_key_export",
    "production_mutation",
  ]),
});

export function loadNativeMessageComposerSurface() {
  return NATIVE_MESSAGE_COMPOSER_SURFACE;
}
