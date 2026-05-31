export const NATIVE_CONTACT_WARNING_ENTRY_SURFACE = Object.freeze({
  v: 1,
  kind: "phantom-native-contact-warning-entry-surface",
  phase: "native_phase_a_protocol_compatible_app_shells",
  protocolRefs: Object.freeze([
    "src/shared/contactWarningProtocolCore.ts",
    "native/shared/contact-warning/contactWarningNativeScreenUxHarness.mjs",
    "tests/fixtures/device-lifecycle-contact-warning-native-screen-ux-harness.v1.json",
  ]),
  requiredSurfaces: Object.freeze([
    "render_warning_entry_badge",
    "render_warning_list_entry",
    "open_warning_detail_surface",
    "route_verify_new_device_action",
    "route_reverify_account_action",
    "route_stop_using_revoked_device_action",
    "route_review_lost_device_action",
    "show_send_blocker_from_warning",
    "keep_seen_only_verification_unresolved",
    "require_confirmation_for_destructive_review",
  ]),
  actionPolicy: "local_warning_action_entry_only",
  resolutionPolicy: "shared_contact_warning_harness_controls_resolution",
  outputPolicy: "redacted_warning_metadata_only",
  forbiddenBehavior: Object.freeze([
    "network_access",
    "server_lifecycle_mutation",
    "silent_trust_update",
    "telegram_auth_dependency",
    "token_issuance",
    "private_key_access",
    "raw_identifier_export",
    "plaintext_message_send",
    "plaintext_attachment_send",
    "production_mutation",
  ]),
});

export function loadNativeContactWarningEntrySurface() {
  return NATIVE_CONTACT_WARNING_ENTRY_SURFACE;
}
