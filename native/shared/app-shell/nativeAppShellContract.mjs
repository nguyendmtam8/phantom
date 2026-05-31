export const NATIVE_APP_SHELL_CONTRACT = Object.freeze({
  v: 1,
  kind: "phantom-native-app-shell-contract",
  phase: "native_phase_a_protocol_compatible_app_shells",
  requiredSurfaces: Object.freeze([
    "onboarding_shell",
    "identity_onboarding_surface",
    "registration_intent_surface",
    "registration_auth_context_surface",
    "registration_transport_adapter",
    "local_device_identity_boundary",
    "secure_storage_boundary",
    "protocol_vector_runner",
    "safety_number_or_qr_surface",
    "contact_warning_entry_surface",
    "session_list_shell",
    "session_join_create_shell",
    "session_detail_surface",
    "message_composer_surface",
    "attachment_surface",
    "call_sas_surface",
    "relay_only_call_mode_toggle",
  ]),
  forbiddenSurfaces: Object.freeze([
    "plaintext_message_send",
    "plaintext_attachment_send",
    "telegram_init_data_native_identity",
    "public_token_issuance",
    "production_store_release",
    "background_key_export",
  ]),
  networkPolicy: "no_auth_or_message_network_until_identity_gate",
  tokenIssuance: "disabled",
  productionRelease: "forbidden",
});

export function loadNativeAppShellContract() {
  return NATIVE_APP_SHELL_CONTRACT;
}
