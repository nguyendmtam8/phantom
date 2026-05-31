import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

import {
  loadNativePhaseAReadiness,
  NATIVE_PHASE_A_READINESS,
} from "../native/shared/app-shell/nativePhaseAReadiness.mjs";
import {
  loadNativeAppShellContract,
  NATIVE_APP_SHELL_CONTRACT,
} from "../native/shared/app-shell/nativeAppShellContract.mjs";
import {
  loadNativeLocalDeviceIdentityBoundary,
  NATIVE_LOCAL_DEVICE_IDENTITY_BOUNDARY,
} from "../native/shared/app-shell/nativeLocalDeviceIdentityBoundary.mjs";
import {
  loadNativeIdentityOnboardingSurface,
  NATIVE_IDENTITY_ONBOARDING_SURFACE,
} from "../native/shared/app-shell/nativeIdentityOnboardingSurface.mjs";
import {
  loadNativeRegistrationIntentSurface,
  NATIVE_REGISTRATION_INTENT_SURFACE,
} from "../native/shared/app-shell/nativeRegistrationIntentSurface.mjs";
import {
  loadNativeRegistrationAuthContextSurface,
  NATIVE_REGISTRATION_AUTH_CONTEXT_SURFACE,
} from "../native/shared/app-shell/nativeRegistrationAuthContextSurface.mjs";
import {
  loadNativeRegistrationTransportAdapter,
  NATIVE_REGISTRATION_TRANSPORT_ADAPTER,
} from "../native/shared/app-shell/nativeRegistrationTransportAdapter.mjs";
import {
  loadNativeProtocolVectorRunner,
  NATIVE_PROTOCOL_VECTOR_RUNNER,
} from "../native/shared/app-shell/nativeProtocolVectorRunner.mjs";
import {
  loadNativeSafetyVerificationSurface,
  NATIVE_SAFETY_VERIFICATION_SURFACE,
} from "../native/shared/app-shell/nativeSafetyVerificationSurface.mjs";
import {
  loadNativeCallVerificationSurface,
  NATIVE_CALL_VERIFICATION_SURFACE,
} from "../native/shared/app-shell/nativeCallVerificationSurface.mjs";
import {
  loadNativeSessionShellSurface,
  NATIVE_SESSION_SHELL_SURFACE,
} from "../native/shared/app-shell/nativeSessionShellSurface.mjs";
import {
  loadNativeContactWarningEntrySurface,
  NATIVE_CONTACT_WARNING_ENTRY_SURFACE,
} from "../native/shared/app-shell/nativeContactWarningEntrySurface.mjs";
import {
  loadNativeMessageComposerSurface,
  NATIVE_MESSAGE_COMPOSER_SURFACE,
} from "../native/shared/app-shell/nativeMessageComposerSurface.mjs";
import {
  loadNativeAttachmentSurface,
  NATIVE_ATTACHMENT_SURFACE,
} from "../native/shared/app-shell/nativeAttachmentSurface.mjs";
import {
  loadNativeSessionDetailSurface,
  NATIVE_SESSION_DETAIL_SURFACE,
} from "../native/shared/app-shell/nativeSessionDetailSurface.mjs";
import {
  loadPhantomAndroidAppShell,
  PHANTOM_ANDROID_APP_SHELL,
} from "../native/android/app-shell/phantomAndroidAppShell.mjs";
import {
  loadPhantomAndroidSecureStorageBoundary,
  PHANTOM_ANDROID_SECURE_STORAGE_BOUNDARY,
} from "../native/android/app-shell/phantomAndroidSecureStorageBoundary.mjs";
import {
  loadPhantomAndroidIdentityOnboardingSurface,
  PHANTOM_ANDROID_IDENTITY_ONBOARDING_SURFACE,
} from "../native/android/app-shell/phantomAndroidIdentityOnboardingSurface.mjs";
import {
  loadPhantomAndroidRegistrationIntentSurface,
  PHANTOM_ANDROID_REGISTRATION_INTENT_SURFACE,
} from "../native/android/app-shell/phantomAndroidRegistrationIntentSurface.mjs";
import {
  loadPhantomAndroidRegistrationAuthContextSurface,
  PHANTOM_ANDROID_REGISTRATION_AUTH_CONTEXT_SURFACE,
} from "../native/android/app-shell/phantomAndroidRegistrationAuthContextSurface.mjs";
import {
  loadPhantomAndroidRegistrationTransportAdapter,
  PHANTOM_ANDROID_REGISTRATION_TRANSPORT_ADAPTER,
} from "../native/android/app-shell/phantomAndroidRegistrationTransportAdapter.mjs";
import {
  loadPhantomAndroidProtocolVectorRunner,
  PHANTOM_ANDROID_PROTOCOL_VECTOR_RUNNER,
} from "../native/android/app-shell/phantomAndroidProtocolVectorRunner.mjs";
import {
  loadPhantomAndroidSafetyVerificationSurface,
  PHANTOM_ANDROID_SAFETY_VERIFICATION_SURFACE,
} from "../native/android/app-shell/phantomAndroidSafetyVerificationSurface.mjs";
import {
  loadPhantomAndroidCallVerificationSurface,
  PHANTOM_ANDROID_CALL_VERIFICATION_SURFACE,
} from "../native/android/app-shell/phantomAndroidCallVerificationSurface.mjs";
import {
  loadPhantomAndroidSessionShellSurface,
  PHANTOM_ANDROID_SESSION_SHELL_SURFACE,
} from "../native/android/app-shell/phantomAndroidSessionShellSurface.mjs";
import {
  loadPhantomAndroidContactWarningEntrySurface,
  PHANTOM_ANDROID_CONTACT_WARNING_ENTRY_SURFACE,
} from "../native/android/app-shell/phantomAndroidContactWarningEntrySurface.mjs";
import {
  loadPhantomAndroidMessageComposerSurface,
  PHANTOM_ANDROID_MESSAGE_COMPOSER_SURFACE,
} from "../native/android/app-shell/phantomAndroidMessageComposerSurface.mjs";
import {
  loadPhantomAndroidAttachmentSurface,
  PHANTOM_ANDROID_ATTACHMENT_SURFACE,
} from "../native/android/app-shell/phantomAndroidAttachmentSurface.mjs";
import {
  loadPhantomAndroidSessionDetailSurface,
  PHANTOM_ANDROID_SESSION_DETAIL_SURFACE,
} from "../native/android/app-shell/phantomAndroidSessionDetailSurface.mjs";
import {
  loadPhantomIosAppShell,
  PHANTOM_IOS_APP_SHELL,
} from "../native/ios/app-shell/phantomIosAppShell.mjs";
import {
  loadPhantomIosSecureStorageBoundary,
  PHANTOM_IOS_SECURE_STORAGE_BOUNDARY,
} from "../native/ios/app-shell/phantomIosSecureStorageBoundary.mjs";
import {
  loadPhantomIosIdentityOnboardingSurface,
  PHANTOM_IOS_IDENTITY_ONBOARDING_SURFACE,
} from "../native/ios/app-shell/phantomIosIdentityOnboardingSurface.mjs";
import {
  loadPhantomIosRegistrationIntentSurface,
  PHANTOM_IOS_REGISTRATION_INTENT_SURFACE,
} from "../native/ios/app-shell/phantomIosRegistrationIntentSurface.mjs";
import {
  loadPhantomIosRegistrationAuthContextSurface,
  PHANTOM_IOS_REGISTRATION_AUTH_CONTEXT_SURFACE,
} from "../native/ios/app-shell/phantomIosRegistrationAuthContextSurface.mjs";
import {
  loadPhantomIosRegistrationTransportAdapter,
  PHANTOM_IOS_REGISTRATION_TRANSPORT_ADAPTER,
} from "../native/ios/app-shell/phantomIosRegistrationTransportAdapter.mjs";
import {
  loadPhantomIosProtocolVectorRunner,
  PHANTOM_IOS_PROTOCOL_VECTOR_RUNNER,
} from "../native/ios/app-shell/phantomIosProtocolVectorRunner.mjs";
import {
  loadPhantomIosSafetyVerificationSurface,
  PHANTOM_IOS_SAFETY_VERIFICATION_SURFACE,
} from "../native/ios/app-shell/phantomIosSafetyVerificationSurface.mjs";
import {
  loadPhantomIosCallVerificationSurface,
  PHANTOM_IOS_CALL_VERIFICATION_SURFACE,
} from "../native/ios/app-shell/phantomIosCallVerificationSurface.mjs";
import {
  loadPhantomIosSessionShellSurface,
  PHANTOM_IOS_SESSION_SHELL_SURFACE,
} from "../native/ios/app-shell/phantomIosSessionShellSurface.mjs";
import {
  loadPhantomIosContactWarningEntrySurface,
  PHANTOM_IOS_CONTACT_WARNING_ENTRY_SURFACE,
} from "../native/ios/app-shell/phantomIosContactWarningEntrySurface.mjs";
import {
  loadPhantomIosMessageComposerSurface,
  PHANTOM_IOS_MESSAGE_COMPOSER_SURFACE,
} from "../native/ios/app-shell/phantomIosMessageComposerSurface.mjs";
import {
  loadPhantomIosAttachmentSurface,
  PHANTOM_IOS_ATTACHMENT_SURFACE,
} from "../native/ios/app-shell/phantomIosAttachmentSurface.mjs";
import {
  loadPhantomIosSessionDetailSurface,
  PHANTOM_IOS_SESSION_DETAIL_SURFACE,
} from "../native/ios/app-shell/phantomIosSessionDetailSurface.mjs";

const requiredMarkers = [
  "native_phase_a_protocol_compatible_app_shells",
  "android_ios_required",
  "shared_protocol_vectors_required",
  "platform_secure_storage_required",
  "local_device_identity_required",
  "safety_number_or_qr_required",
  "call_sas_required",
  "relay_only_call_mode_required",
  "plaintext_messages_forbidden",
  "plaintext_attachments_forbidden",
  "telegram_auth_for_native_identity_forbidden",
  "public_token_issuance_forbidden",
  "production_release_forbidden",
];

function read(relativePath: string): string {
  return readFileSync(new URL(`../${relativePath}`, import.meta.url), "utf8");
}

test("native phase a readiness declaration is loadable and scoped to Android and iOS", () => {
  assert.equal(loadNativePhaseAReadiness(), NATIVE_PHASE_A_READINESS);
  assert.equal(NATIVE_PHASE_A_READINESS.v, 1);
  assert.equal(NATIVE_PHASE_A_READINESS.kind, "phantom-native-phase-a-readiness");
  assert.equal(NATIVE_PHASE_A_READINESS.phase, "native_phase_a_protocol_compatible_app_shells");
  assert.deepEqual(NATIVE_PHASE_A_READINESS.platforms, ["android", "ios"]);
});

test("native phase a readiness keeps security boundaries explicit", () => {
  assert.deepEqual(NATIVE_PHASE_A_READINESS.releaseBoundary, {
    publicStoreRelease: "forbidden",
    publicTokenIssuance: "forbidden",
    telegramIdentityDependency: "forbidden",
    plaintextMessages: "forbidden",
    plaintextAttachments: "forbidden",
  });

  for (const marker of requiredMarkers.slice(2, 8)) {
    assert.equal(NATIVE_PHASE_A_READINESS.requiredCapabilities.includes(marker), true, marker);
  }

  for (const marker of requiredMarkers.slice(8)) {
    assert.equal(NATIVE_PHASE_A_READINESS.forbiddenCapabilities.includes(marker), true, marker);
  }
});

test("native phase a app-shell contract keeps required and forbidden surfaces explicit", () => {
  assert.equal(loadNativeAppShellContract(), NATIVE_APP_SHELL_CONTRACT);
  assert.equal(NATIVE_APP_SHELL_CONTRACT.phase, "native_phase_a_protocol_compatible_app_shells");
  assert.equal(NATIVE_APP_SHELL_CONTRACT.tokenIssuance, "disabled");
  assert.equal(NATIVE_APP_SHELL_CONTRACT.productionRelease, "forbidden");

  for (const surface of [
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
    "session_detail_surface",
    "message_composer_surface",
    "attachment_surface",
    "call_sas_surface",
    "relay_only_call_mode_toggle",
  ]) {
    assert.equal(NATIVE_APP_SHELL_CONTRACT.requiredSurfaces.includes(surface), true, surface);
  }

  for (const surface of [
    "plaintext_message_send",
    "plaintext_attachment_send",
    "telegram_init_data_native_identity",
    "public_token_issuance",
    "production_store_release",
    "background_key_export",
  ]) {
    assert.equal(NATIVE_APP_SHELL_CONTRACT.forbiddenSurfaces.includes(surface), true, surface);
  }
});

test("native phase a Android and iOS app-shell manifests bind to the shared contract", () => {
  assert.equal(loadPhantomAndroidAppShell(), PHANTOM_ANDROID_APP_SHELL);
  assert.equal(loadPhantomIosAppShell(), PHANTOM_IOS_APP_SHELL);

  for (const shell of [PHANTOM_ANDROID_APP_SHELL, PHANTOM_IOS_APP_SHELL]) {
    assert.equal(shell.contract, NATIVE_APP_SHELL_CONTRACT);
    assert.equal(shell.relayOnlyCallMode, "required");
    assert.equal(shell.plaintextMessages, "forbidden");
    assert.equal(shell.plaintextAttachments, "forbidden");
    assert.equal(shell.telegramNativeIdentity, "forbidden");
    assert.equal(shell.publicTokenIssuance, "disabled");
    assert.equal(shell.productionRelease, "forbidden");
  }

  assert.equal(PHANTOM_ANDROID_APP_SHELL.secureStorageBoundary, PHANTOM_ANDROID_SECURE_STORAGE_BOUNDARY);
  assert.equal(PHANTOM_IOS_APP_SHELL.secureStorageBoundary, PHANTOM_IOS_SECURE_STORAGE_BOUNDARY);
  assert.equal(PHANTOM_ANDROID_APP_SHELL.identityOnboardingSurfaceManifest, PHANTOM_ANDROID_IDENTITY_ONBOARDING_SURFACE);
  assert.equal(PHANTOM_IOS_APP_SHELL.identityOnboardingSurfaceManifest, PHANTOM_IOS_IDENTITY_ONBOARDING_SURFACE);
  assert.equal(PHANTOM_ANDROID_APP_SHELL.registrationIntentSurfaceManifest, PHANTOM_ANDROID_REGISTRATION_INTENT_SURFACE);
  assert.equal(PHANTOM_IOS_APP_SHELL.registrationIntentSurfaceManifest, PHANTOM_IOS_REGISTRATION_INTENT_SURFACE);
  assert.equal(
    PHANTOM_ANDROID_APP_SHELL.registrationAuthContextSurfaceManifest,
    PHANTOM_ANDROID_REGISTRATION_AUTH_CONTEXT_SURFACE,
  );
  assert.equal(
    PHANTOM_IOS_APP_SHELL.registrationAuthContextSurfaceManifest,
    PHANTOM_IOS_REGISTRATION_AUTH_CONTEXT_SURFACE,
  );
  assert.equal(
    PHANTOM_ANDROID_APP_SHELL.registrationTransportAdapterManifest,
    PHANTOM_ANDROID_REGISTRATION_TRANSPORT_ADAPTER,
  );
  assert.equal(PHANTOM_IOS_APP_SHELL.registrationTransportAdapterManifest, PHANTOM_IOS_REGISTRATION_TRANSPORT_ADAPTER);
  assert.equal(PHANTOM_ANDROID_APP_SHELL.protocolVectorRunner, PHANTOM_ANDROID_PROTOCOL_VECTOR_RUNNER);
  assert.equal(PHANTOM_IOS_APP_SHELL.protocolVectorRunner, PHANTOM_IOS_PROTOCOL_VECTOR_RUNNER);
  assert.equal(PHANTOM_ANDROID_APP_SHELL.safetyVerificationSurfaceManifest, PHANTOM_ANDROID_SAFETY_VERIFICATION_SURFACE);
  assert.equal(PHANTOM_IOS_APP_SHELL.safetyVerificationSurfaceManifest, PHANTOM_IOS_SAFETY_VERIFICATION_SURFACE);
  assert.equal(PHANTOM_ANDROID_APP_SHELL.callVerificationSurfaceManifest, PHANTOM_ANDROID_CALL_VERIFICATION_SURFACE);
  assert.equal(PHANTOM_IOS_APP_SHELL.callVerificationSurfaceManifest, PHANTOM_IOS_CALL_VERIFICATION_SURFACE);
  assert.equal(PHANTOM_ANDROID_APP_SHELL.sessionShellSurfaceManifest, PHANTOM_ANDROID_SESSION_SHELL_SURFACE);
  assert.equal(PHANTOM_IOS_APP_SHELL.sessionShellSurfaceManifest, PHANTOM_IOS_SESSION_SHELL_SURFACE);
  assert.equal(PHANTOM_ANDROID_APP_SHELL.contactWarningEntrySurfaceManifest, PHANTOM_ANDROID_CONTACT_WARNING_ENTRY_SURFACE);
  assert.equal(PHANTOM_IOS_APP_SHELL.contactWarningEntrySurfaceManifest, PHANTOM_IOS_CONTACT_WARNING_ENTRY_SURFACE);
  assert.equal(PHANTOM_ANDROID_APP_SHELL.messageComposerSurfaceManifest, PHANTOM_ANDROID_MESSAGE_COMPOSER_SURFACE);
  assert.equal(PHANTOM_IOS_APP_SHELL.messageComposerSurfaceManifest, PHANTOM_IOS_MESSAGE_COMPOSER_SURFACE);
  assert.equal(PHANTOM_ANDROID_APP_SHELL.attachmentSurfaceManifest, PHANTOM_ANDROID_ATTACHMENT_SURFACE);
  assert.equal(PHANTOM_IOS_APP_SHELL.attachmentSurfaceManifest, PHANTOM_IOS_ATTACHMENT_SURFACE);
  assert.equal(PHANTOM_ANDROID_APP_SHELL.sessionDetailSurfaceManifest, PHANTOM_ANDROID_SESSION_DETAIL_SURFACE);
  assert.equal(PHANTOM_IOS_APP_SHELL.sessionDetailSurfaceManifest, PHANTOM_IOS_SESSION_DETAIL_SURFACE);
});

test("native phase a Kotlin and Swift app-shell sources expose only safe shell markers", () => {
  const sources = [
    read("native/android/app-shell/PhantomAppShell.kt"),
    read("native/ios/app-shell/PhantomAppShell.swift"),
  ].join("\n");

  for (const marker of [
    "PhantomProtocolBoundary",
    "shared_protocol_vectors_required",
    "safety_number_or_qr_required",
    "call_sas_required",
    "relay_only_call_mode_required",
    "plaintext_messages_forbidden",
    "plaintext_attachments_forbidden",
    "telegram_auth_for_native_identity_forbidden",
    "public_token_issuance_forbidden",
    "production_release_forbidden",
  ]) {
    assert.match(sources, new RegExp(marker));
  }
});

test("native phase a local device identity boundary forbids weak identity handling", () => {
  assert.equal(loadNativeLocalDeviceIdentityBoundary(), NATIVE_LOCAL_DEVICE_IDENTITY_BOUNDARY);
  assert.equal(NATIVE_LOCAL_DEVICE_IDENTITY_BOUNDARY.phase, "native_phase_a_protocol_compatible_app_shells");

  for (const property of [
    "generated_on_device",
    "private_keys_non_exportable",
    "public_keys_exportable_for_registration",
    "stable_local_device_id",
    "safety_number_material_compatible",
    "qr_verification_material_compatible",
    "call_sas_material_compatible",
  ]) {
    assert.equal(NATIVE_LOCAL_DEVICE_IDENTITY_BOUNDARY.requiredProperties.includes(property), true, property);
  }

  for (const property of [
    "telegram_user_id_as_account_identity",
    "private_key_export",
    "plaintext_private_key_storage",
    "cloud_backup_of_private_keys",
    "silent_identity_key_rotation",
    "server_generated_private_keys",
  ]) {
    assert.equal(NATIVE_LOCAL_DEVICE_IDENTITY_BOUNDARY.forbiddenProperties.includes(property), true, property);
  }
});

test("native phase a identity onboarding surface prepares local identity intents only", () => {
  assert.equal(loadNativeIdentityOnboardingSurface(), NATIVE_IDENTITY_ONBOARDING_SURFACE);
  assert.equal(NATIVE_IDENTITY_ONBOARDING_SURFACE.kind, "phantom-native-identity-onboarding-surface");
  assert.equal(NATIVE_IDENTITY_ONBOARDING_SURFACE.localDeviceIdentityBoundary, NATIVE_LOCAL_DEVICE_IDENTITY_BOUNDARY);
  assert.equal(NATIVE_IDENTITY_ONBOARDING_SURFACE.safetyVerificationSurface, NATIVE_SAFETY_VERIFICATION_SURFACE);
  assert.equal(NATIVE_IDENTITY_ONBOARDING_SURFACE.intentPolicy, "local_identity_onboarding_intent_only");
  assert.equal(NATIVE_IDENTITY_ONBOARDING_SURFACE.outputPolicy, "public_identity_metadata_only");

  for (const ref of [
    "docs/PROTOCOL.md",
    "docs/SECURITY_MODEL.md",
    "src/shared/identityProtocolCore.ts",
    "src/shared/deviceLifecycleProtocolCore.ts",
    "tests/fixtures/protocol-vectors.v1.json",
  ]) {
    assert.equal(NATIVE_IDENTITY_ONBOARDING_SURFACE.protocolRefs.includes(ref), true, ref);
  }

  for (const surface of [
    "render_identity_onboarding_gate",
    "render_create_local_device_identity_step",
    "render_link_existing_device_step",
    "require_platform_secure_storage",
    "require_local_user_auth_confirmation",
    "prepare_local_device_identity_intent",
    "export_public_registration_material",
    "open_safety_number_or_qr_surface",
    "show_token_bootstrap_disabled_state",
    "block_until_identity_gate_ready",
  ]) {
    assert.equal(NATIVE_IDENTITY_ONBOARDING_SURFACE.requiredSurfaces.includes(surface), true, surface);
  }

  for (const behavior of [
    "network_access",
    "server_identity_mutation",
    "telegram_auth_dependency",
    "token_issuance",
    "server_generated_private_keys",
    "private_key_export",
    "plaintext_private_key_storage",
    "silent_identity_key_rotation",
    "cloud_backup_of_private_keys",
    "production_mutation",
  ]) {
    assert.equal(NATIVE_IDENTITY_ONBOARDING_SURFACE.forbiddenBehavior.includes(behavior), true, behavior);
  }
});

test("native phase a registration intent surface prepares public registration metadata only", () => {
  assert.equal(loadNativeRegistrationIntentSurface(), NATIVE_REGISTRATION_INTENT_SURFACE);
  assert.equal(NATIVE_REGISTRATION_INTENT_SURFACE.kind, "phantom-native-registration-intent-surface");
  assert.equal(NATIVE_REGISTRATION_INTENT_SURFACE.localDeviceIdentityBoundary, NATIVE_LOCAL_DEVICE_IDENTITY_BOUNDARY);
  assert.equal(NATIVE_REGISTRATION_INTENT_SURFACE.identityOnboardingSurface, NATIVE_IDENTITY_ONBOARDING_SURFACE);
  assert.equal(NATIVE_REGISTRATION_INTENT_SURFACE.intentPolicy, "local_registration_intent_package_only");
  assert.equal(NATIVE_REGISTRATION_INTENT_SURFACE.outputPolicy, "public_registration_metadata_only");

  for (const ref of [
    "docs/PROTOCOL.md",
    "docs/SECURITY_MODEL.md",
    "src/shared/identityProtocolCore.ts",
    "src/shared/deviceLifecycleProtocolCore.ts",
    "tests/fixtures/protocol-vectors.v1.json",
  ]) {
    assert.equal(NATIVE_REGISTRATION_INTENT_SURFACE.protocolRefs.includes(ref), true, ref);
  }

  for (const field of [
    "account_id",
    "device_id",
    "account_identity_public_key",
    "device_identity_public_key",
    "device_signing_public_key",
    "safety_number_material",
    "qr_verification_material",
    "client_protocol_version",
  ]) {
    assert.equal(NATIVE_REGISTRATION_INTENT_SURFACE.requiredPayloadFields.includes(field), true, field);
  }

  for (const surface of [
    "prepare_registration_intent_package",
    "validate_public_key_material_shape",
    "bind_account_id_to_account_identity_key",
    "bind_device_id_to_device_identity_key",
    "include_device_signing_public_key",
    "include_safety_number_material",
    "include_qr_verification_material",
    "show_registration_requires_user_confirmation",
    "block_registration_until_secure_storage_ready",
    "block_registration_until_local_auth_confirmed",
  ]) {
    assert.equal(NATIVE_REGISTRATION_INTENT_SURFACE.requiredSurfaces.includes(surface), true, surface);
  }

  for (const behavior of [
    "network_access",
    "server_registration_mutation",
    "telegram_auth_dependency",
    "token_issuance",
    "server_generated_private_keys",
    "private_key_export",
    "plaintext_private_key_storage",
    "silent_account_identity_rotation",
    "silent_device_identity_rotation",
    "cloud_backup_of_private_keys",
    "production_mutation",
  ]) {
    assert.equal(NATIVE_REGISTRATION_INTENT_SURFACE.forbiddenBehavior.includes(behavior), true, behavior);
  }
});

test("native phase a registration auth context surface stays disabled and hash-only", () => {
  assert.equal(loadNativeRegistrationAuthContextSurface(), NATIVE_REGISTRATION_AUTH_CONTEXT_SURFACE);
  assert.equal(NATIVE_REGISTRATION_AUTH_CONTEXT_SURFACE.kind, "phantom-native-registration-auth-context-surface");
  assert.equal(NATIVE_REGISTRATION_AUTH_CONTEXT_SURFACE.status, "disabled_auth_context_contract");
  assert.equal(NATIVE_REGISTRATION_AUTH_CONTEXT_SURFACE.registrationIntentSurface, NATIVE_REGISTRATION_INTENT_SURFACE);
  assert.equal(NATIVE_REGISTRATION_AUTH_CONTEXT_SURFACE.contextPolicy, "app_owned_auth_context_placeholder_only");
  assert.equal(NATIVE_REGISTRATION_AUTH_CONTEXT_SURFACE.bindingPolicy, "bind_to_public_registration_intent_hash");
  assert.equal(NATIVE_REGISTRATION_AUTH_CONTEXT_SURFACE.tokenPolicy, "hash_reference_only_no_plaintext_token");
  assert.equal(NATIVE_REGISTRATION_AUTH_CONTEXT_SURFACE.outputPolicy, "redacted_auth_context_metadata_only");
  assert.equal(
    NATIVE_REGISTRATION_AUTH_CONTEXT_SURFACE.runtimePolicy,
    "disabled_until_native_registration_enablement_gate",
  );

  for (const ref of [
    "docs/PROTOCOL.md",
    "docs/SECURITY_MODEL.md",
    "docs/LIFECYCLE_API_AUTH_AND_RATE_LIMIT.md",
    "src/services/deviceLifecycleAppTokenResolver.ts",
    "src/services/appAccountService.ts",
    "src/shared/identityProtocolCore.ts",
    "tests/fixtures/protocol-vectors.v1.json",
  ]) {
    assert.equal(NATIVE_REGISTRATION_AUTH_CONTEXT_SURFACE.protocolRefs.includes(ref), true, ref);
  }

  for (const field of [
    "account_id_ref",
    "device_id_ref",
    "active_identity_device_ref",
    "active_app_account_ref",
    "auth_scheme_label",
    "token_hash_ref",
    "registration_intent_binding_hash",
    "local_confirmation_ref",
  ]) {
    assert.equal(NATIVE_REGISTRATION_AUTH_CONTEXT_SURFACE.requiredContextFields.includes(field), true, field);
  }

  for (const surface of [
    "resolve_app_owned_auth_context_placeholder",
    "require_active_app_account_ownership",
    "require_active_identity_device_ownership",
    "require_hash_only_token_reference",
    "bind_auth_context_to_registration_intent",
    "require_local_user_confirmation_ref",
    "reject_telegram_auth_artifacts",
    "redact_auth_context_diagnostics",
    "drop_context_without_runtime_enablement",
    "show_auth_context_disabled_state",
  ]) {
    assert.equal(NATIVE_REGISTRATION_AUTH_CONTEXT_SURFACE.requiredSurfaces.includes(surface), true, surface);
  }

  for (const behavior of [
    "runtime_network_access",
    "server_auth_mutation",
    "server_registration_mutation",
    "telegram_init_data_dependency",
    "token_issuance",
    "plaintext_token_return",
    "plaintext_token_storage",
    "private_key_access",
    "private_key_export",
    "raw_identifier_diagnostics",
    "persistent_auth_logs",
    "production_mutation",
  ]) {
    assert.equal(NATIVE_REGISTRATION_AUTH_CONTEXT_SURFACE.forbiddenBehavior.includes(behavior), true, behavior);
  }
});

test("native phase a registration transport adapter stays disabled and redacted", () => {
  assert.equal(loadNativeRegistrationTransportAdapter(), NATIVE_REGISTRATION_TRANSPORT_ADAPTER);
  assert.equal(NATIVE_REGISTRATION_TRANSPORT_ADAPTER.kind, "phantom-native-registration-transport-adapter");
  assert.equal(NATIVE_REGISTRATION_TRANSPORT_ADAPTER.status, "disabled_guarded_adapter");
  assert.equal(NATIVE_REGISTRATION_TRANSPORT_ADAPTER.registrationIntentSurface, NATIVE_REGISTRATION_INTENT_SURFACE);
  assert.equal(
    NATIVE_REGISTRATION_TRANSPORT_ADAPTER.registrationAuthContextSurface,
    NATIVE_REGISTRATION_AUTH_CONTEXT_SURFACE,
  );
  assert.equal(NATIVE_REGISTRATION_TRANSPORT_ADAPTER.authPolicy, "app_owned_auth_required_before_enablement");
  assert.equal(
    NATIVE_REGISTRATION_TRANSPORT_ADAPTER.runtimePolicy,
    "disabled_until_native_registration_enablement_gate",
  );
  assert.equal(NATIVE_REGISTRATION_TRANSPORT_ADAPTER.retryPolicy, "bounded_retry_metadata_only");
  assert.equal(NATIVE_REGISTRATION_TRANSPORT_ADAPTER.outputPolicy, "redacted_registration_transport_metadata_only");

  for (const ref of [
    "docs/PROTOCOL.md",
    "docs/SECURITY_MODEL.md",
    "docs/OPERATIONS_RUNBOOK.md",
    "src/shared/identityProtocolCore.ts",
    "src/shared/deviceLifecycleProtocolCore.ts",
    "tests/fixtures/protocol-vectors.v1.json",
  ]) {
    assert.equal(NATIVE_REGISTRATION_TRANSPORT_ADAPTER.protocolRefs.includes(ref), true, ref);
  }

  for (const surface of [
    "accept_public_registration_intent_package",
    "validate_registration_intent_before_transport",
    "require_app_owned_auth_context_surface",
    "bind_app_owned_auth_context_to_registration_intent",
    "prepare_disabled_registration_request",
    "map_registration_success_without_tokens",
    "map_registration_conflict_errors",
    "map_registration_retryable_errors",
    "redact_registration_transport_diagnostics",
    "drop_request_without_runtime_enablement",
    "show_registration_transport_disabled_state",
  ]) {
    assert.equal(NATIVE_REGISTRATION_TRANSPORT_ADAPTER.requiredAdapterSurfaces.includes(surface), true, surface);
  }

  for (const behavior of [
    "runtime_network_access",
    "server_registration_mutation",
    "telegram_auth_dependency",
    "token_issuance",
    "plaintext_token_return",
    "private_key_access",
    "private_key_export",
    "raw_identifier_diagnostics",
    "persistent_transport_logs",
    "unbounded_retry",
    "production_mutation",
  ]) {
    assert.equal(NATIVE_REGISTRATION_TRANSPORT_ADAPTER.forbiddenBehavior.includes(behavior), true, behavior);
  }
});

test("native phase a Android and iOS secure-storage boundaries bind to existing storage contracts", () => {
  assert.equal(loadPhantomAndroidSecureStorageBoundary(), PHANTOM_ANDROID_SECURE_STORAGE_BOUNDARY);
  assert.equal(loadPhantomIosSecureStorageBoundary(), PHANTOM_IOS_SECURE_STORAGE_BOUNDARY);

  assert.equal(
    PHANTOM_ANDROID_SECURE_STORAGE_BOUNDARY.localDeviceIdentityBoundary,
    NATIVE_LOCAL_DEVICE_IDENTITY_BOUNDARY,
  );
  assert.equal(PHANTOM_ANDROID_SECURE_STORAGE_BOUNDARY.storageContractRef, "docs/ANDROID_SECURE_STORAGE_CONTRACT.md");
  assert.equal(PHANTOM_ANDROID_SECURE_STORAGE_BOUNDARY.fixtureRef, "tests/fixtures/android-secure-storage-adapter.v1.json");
  assert.equal(PHANTOM_ANDROID_SECURE_STORAGE_BOUNDARY.keystoreProvider, "AndroidKeyStore");

  assert.equal(
    PHANTOM_IOS_SECURE_STORAGE_BOUNDARY.localDeviceIdentityBoundary,
    NATIVE_LOCAL_DEVICE_IDENTITY_BOUNDARY,
  );
  assert.equal(PHANTOM_IOS_SECURE_STORAGE_BOUNDARY.storageContractRef, "docs/IOS_SECURE_STORAGE_LOCAL_AUTH_CONTRACT.md");
  assert.equal(PHANTOM_IOS_SECURE_STORAGE_BOUNDARY.fixtureRef, "tests/fixtures/ios-secure-storage-local-auth-adapter.v1.json");
  assert.equal(PHANTOM_IOS_SECURE_STORAGE_BOUNDARY.keychainProvider, "AppleKeychain");

  for (const storage of [PHANTOM_ANDROID_SECURE_STORAGE_BOUNDARY, PHANTOM_IOS_SECURE_STORAGE_BOUNDARY]) {
    assert.equal(storage.privateKeysNonExportable, true);
    assert.equal(storage.localUserAuthRequired, true);
    assert.equal(storage.plaintextAtRest, "forbidden");
    assert.equal(storage.publicTokenIssuance, "disabled");
    assert.equal(storage.productionRelease, "forbidden");
  }
});

test("native phase a Android and iOS identity onboarding manifests bind to storage and safety surfaces", () => {
  assert.equal(loadPhantomAndroidIdentityOnboardingSurface(), PHANTOM_ANDROID_IDENTITY_ONBOARDING_SURFACE);
  assert.equal(loadPhantomIosIdentityOnboardingSurface(), PHANTOM_IOS_IDENTITY_ONBOARDING_SURFACE);

  assert.equal(PHANTOM_ANDROID_IDENTITY_ONBOARDING_SURFACE.surface, NATIVE_IDENTITY_ONBOARDING_SURFACE);
  assert.equal(PHANTOM_ANDROID_IDENTITY_ONBOARDING_SURFACE.secureStorageBoundary, PHANTOM_ANDROID_SECURE_STORAGE_BOUNDARY);
  assert.equal(
    PHANTOM_ANDROID_IDENTITY_ONBOARDING_SURFACE.safetyVerificationSurfaceManifest,
    PHANTOM_ANDROID_SAFETY_VERIFICATION_SURFACE,
  );

  assert.equal(PHANTOM_IOS_IDENTITY_ONBOARDING_SURFACE.surface, NATIVE_IDENTITY_ONBOARDING_SURFACE);
  assert.equal(PHANTOM_IOS_IDENTITY_ONBOARDING_SURFACE.secureStorageBoundary, PHANTOM_IOS_SECURE_STORAGE_BOUNDARY);
  assert.equal(
    PHANTOM_IOS_IDENTITY_ONBOARDING_SURFACE.safetyVerificationSurfaceManifest,
    PHANTOM_IOS_SAFETY_VERIFICATION_SURFACE,
  );

  for (const surface of [PHANTOM_ANDROID_IDENTITY_ONBOARDING_SURFACE, PHANTOM_IOS_IDENTITY_ONBOARDING_SURFACE]) {
    assert.equal(surface.protocolDocRef, "docs/PROTOCOL.md");
    assert.equal(surface.securityModelRef, "docs/SECURITY_MODEL.md");
    assert.equal(surface.identityCoreRef, "src/shared/identityProtocolCore.ts");
    assert.equal(surface.deviceLifecycleCoreRef, "src/shared/deviceLifecycleProtocolCore.ts");
    assert.equal(surface.fixtureRef, "tests/fixtures/protocol-vectors.v1.json");
    assert.equal(surface.executionMode, "local_identity_onboarding_intent_only");
    assert.equal(surface.outputPolicy, "public_identity_metadata_only");
    assert.equal(surface.networkAccess, "forbidden");
    assert.equal(surface.serverIdentityMutation, "forbidden");
    assert.equal(surface.telegramAuthDependency, "forbidden");
    assert.equal(surface.tokenIssuance, "disabled");
    assert.equal(surface.serverGeneratedPrivateKeys, "forbidden");
    assert.equal(surface.privateKeyExport, "forbidden");
    assert.equal(surface.plaintextPrivateKeyStorage, "forbidden");
    assert.equal(surface.silentIdentityKeyRotation, "forbidden");
    assert.equal(surface.cloudBackupOfPrivateKeys, "forbidden");
    assert.equal(surface.productionMutation, "forbidden");
  }
});

test("native phase a Android and iOS registration intent manifests bind to storage and onboarding", () => {
  assert.equal(loadPhantomAndroidRegistrationIntentSurface(), PHANTOM_ANDROID_REGISTRATION_INTENT_SURFACE);
  assert.equal(loadPhantomIosRegistrationIntentSurface(), PHANTOM_IOS_REGISTRATION_INTENT_SURFACE);

  assert.equal(PHANTOM_ANDROID_REGISTRATION_INTENT_SURFACE.surface, NATIVE_REGISTRATION_INTENT_SURFACE);
  assert.equal(PHANTOM_ANDROID_REGISTRATION_INTENT_SURFACE.secureStorageBoundary, PHANTOM_ANDROID_SECURE_STORAGE_BOUNDARY);
  assert.equal(
    PHANTOM_ANDROID_REGISTRATION_INTENT_SURFACE.identityOnboardingSurfaceManifest,
    PHANTOM_ANDROID_IDENTITY_ONBOARDING_SURFACE,
  );

  assert.equal(PHANTOM_IOS_REGISTRATION_INTENT_SURFACE.surface, NATIVE_REGISTRATION_INTENT_SURFACE);
  assert.equal(PHANTOM_IOS_REGISTRATION_INTENT_SURFACE.secureStorageBoundary, PHANTOM_IOS_SECURE_STORAGE_BOUNDARY);
  assert.equal(
    PHANTOM_IOS_REGISTRATION_INTENT_SURFACE.identityOnboardingSurfaceManifest,
    PHANTOM_IOS_IDENTITY_ONBOARDING_SURFACE,
  );

  for (const surface of [PHANTOM_ANDROID_REGISTRATION_INTENT_SURFACE, PHANTOM_IOS_REGISTRATION_INTENT_SURFACE]) {
    assert.equal(surface.protocolDocRef, "docs/PROTOCOL.md");
    assert.equal(surface.securityModelRef, "docs/SECURITY_MODEL.md");
    assert.equal(surface.identityCoreRef, "src/shared/identityProtocolCore.ts");
    assert.equal(surface.deviceLifecycleCoreRef, "src/shared/deviceLifecycleProtocolCore.ts");
    assert.equal(surface.fixtureRef, "tests/fixtures/protocol-vectors.v1.json");
    assert.equal(surface.executionMode, "local_registration_intent_package_only");
    assert.equal(surface.outputPolicy, "public_registration_metadata_only");
    assert.equal(surface.networkAccess, "forbidden");
    assert.equal(surface.serverRegistrationMutation, "forbidden");
    assert.equal(surface.telegramAuthDependency, "forbidden");
    assert.equal(surface.tokenIssuance, "disabled");
    assert.equal(surface.serverGeneratedPrivateKeys, "forbidden");
    assert.equal(surface.privateKeyExport, "forbidden");
    assert.equal(surface.plaintextPrivateKeyStorage, "forbidden");
    assert.equal(surface.silentAccountIdentityRotation, "forbidden");
    assert.equal(surface.silentDeviceIdentityRotation, "forbidden");
    assert.equal(surface.cloudBackupOfPrivateKeys, "forbidden");
    assert.equal(surface.productionMutation, "forbidden");
  }
});

test("native phase a Android and iOS registration auth context manifests bind to registration intent", () => {
  assert.equal(loadPhantomAndroidRegistrationAuthContextSurface(), PHANTOM_ANDROID_REGISTRATION_AUTH_CONTEXT_SURFACE);
  assert.equal(loadPhantomIosRegistrationAuthContextSurface(), PHANTOM_IOS_REGISTRATION_AUTH_CONTEXT_SURFACE);

  assert.equal(PHANTOM_ANDROID_REGISTRATION_AUTH_CONTEXT_SURFACE.surface, NATIVE_REGISTRATION_AUTH_CONTEXT_SURFACE);
  assert.equal(
    PHANTOM_ANDROID_REGISTRATION_AUTH_CONTEXT_SURFACE.registrationIntentSurfaceManifest,
    PHANTOM_ANDROID_REGISTRATION_INTENT_SURFACE,
  );

  assert.equal(PHANTOM_IOS_REGISTRATION_AUTH_CONTEXT_SURFACE.surface, NATIVE_REGISTRATION_AUTH_CONTEXT_SURFACE);
  assert.equal(
    PHANTOM_IOS_REGISTRATION_AUTH_CONTEXT_SURFACE.registrationIntentSurfaceManifest,
    PHANTOM_IOS_REGISTRATION_INTENT_SURFACE,
  );

  for (const surface of [
    PHANTOM_ANDROID_REGISTRATION_AUTH_CONTEXT_SURFACE,
    PHANTOM_IOS_REGISTRATION_AUTH_CONTEXT_SURFACE,
  ]) {
    assert.equal(surface.protocolDocRef, "docs/PROTOCOL.md");
    assert.equal(surface.securityModelRef, "docs/SECURITY_MODEL.md");
    assert.equal(surface.lifecycleAuthDocRef, "docs/LIFECYCLE_API_AUTH_AND_RATE_LIMIT.md");
    assert.equal(surface.tokenResolverRef, "src/services/deviceLifecycleAppTokenResolver.ts");
    assert.equal(surface.appAccountServiceRef, "src/services/appAccountService.ts");
    assert.equal(surface.identityCoreRef, "src/shared/identityProtocolCore.ts");
    assert.equal(surface.fixtureRef, "tests/fixtures/protocol-vectors.v1.json");
    assert.equal(surface.executionMode, "app_owned_auth_context_placeholder_only");
    assert.equal(surface.bindingPolicy, "bind_to_public_registration_intent_hash");
    assert.equal(surface.tokenPolicy, "hash_reference_only_no_plaintext_token");
    assert.equal(surface.outputPolicy, "redacted_auth_context_metadata_only");
    assert.equal(surface.runtimePolicy, "disabled_until_native_registration_enablement_gate");
    assert.equal(surface.runtimeNetworkAccess, "forbidden");
    assert.equal(surface.serverAuthMutation, "forbidden");
    assert.equal(surface.serverRegistrationMutation, "forbidden");
    assert.equal(surface.telegramAuthDependency, "forbidden");
    assert.equal(surface.tokenIssuance, "disabled");
    assert.equal(surface.plaintextTokenReturn, "forbidden");
    assert.equal(surface.plaintextTokenStorage, "forbidden");
    assert.equal(surface.privateMaterialAccess, "forbidden");
    assert.equal(surface.privateKeyExport, "forbidden");
    assert.equal(surface.rawIdentifierDiagnostics, "forbidden");
    assert.equal(surface.persistentAuthLogs, "forbidden");
    assert.equal(surface.productionMutation, "forbidden");
  }
});

test("native phase a Android and iOS registration transport manifests bind to registration intent", () => {
  assert.equal(loadPhantomAndroidRegistrationTransportAdapter(), PHANTOM_ANDROID_REGISTRATION_TRANSPORT_ADAPTER);
  assert.equal(loadPhantomIosRegistrationTransportAdapter(), PHANTOM_IOS_REGISTRATION_TRANSPORT_ADAPTER);

  assert.equal(PHANTOM_ANDROID_REGISTRATION_TRANSPORT_ADAPTER.adapter, NATIVE_REGISTRATION_TRANSPORT_ADAPTER);
  assert.equal(
    PHANTOM_ANDROID_REGISTRATION_TRANSPORT_ADAPTER.registrationIntentSurfaceManifest,
    PHANTOM_ANDROID_REGISTRATION_INTENT_SURFACE,
  );
  assert.equal(
    PHANTOM_ANDROID_REGISTRATION_TRANSPORT_ADAPTER.registrationAuthContextSurfaceManifest,
    PHANTOM_ANDROID_REGISTRATION_AUTH_CONTEXT_SURFACE,
  );

  assert.equal(PHANTOM_IOS_REGISTRATION_TRANSPORT_ADAPTER.adapter, NATIVE_REGISTRATION_TRANSPORT_ADAPTER);
  assert.equal(
    PHANTOM_IOS_REGISTRATION_TRANSPORT_ADAPTER.registrationIntentSurfaceManifest,
    PHANTOM_IOS_REGISTRATION_INTENT_SURFACE,
  );
  assert.equal(
    PHANTOM_IOS_REGISTRATION_TRANSPORT_ADAPTER.registrationAuthContextSurfaceManifest,
    PHANTOM_IOS_REGISTRATION_AUTH_CONTEXT_SURFACE,
  );

  for (const adapter of [PHANTOM_ANDROID_REGISTRATION_TRANSPORT_ADAPTER, PHANTOM_IOS_REGISTRATION_TRANSPORT_ADAPTER]) {
    assert.equal(adapter.protocolDocRef, "docs/PROTOCOL.md");
    assert.equal(adapter.securityModelRef, "docs/SECURITY_MODEL.md");
    assert.equal(adapter.operationsRunbookRef, "docs/OPERATIONS_RUNBOOK.md");
    assert.equal(adapter.identityCoreRef, "src/shared/identityProtocolCore.ts");
    assert.equal(adapter.deviceLifecycleCoreRef, "src/shared/deviceLifecycleProtocolCore.ts");
    assert.equal(adapter.fixtureRef, "tests/fixtures/protocol-vectors.v1.json");
    assert.equal(adapter.executionMode, "disabled_until_native_registration_enablement_gate");
    assert.equal(adapter.authPolicy, "app_owned_auth_required_before_enablement");
    assert.equal(adapter.retryPolicy, "bounded_retry_metadata_only");
    assert.equal(adapter.outputPolicy, "redacted_registration_transport_metadata_only");
    assert.equal(adapter.runtimeNetworkAccess, "forbidden");
    assert.equal(adapter.serverRegistrationMutation, "forbidden");
    assert.equal(adapter.telegramAuthDependency, "forbidden");
    assert.equal(adapter.tokenIssuance, "disabled");
    assert.equal(adapter.plaintextTokenReturn, "forbidden");
    assert.equal(adapter.privateMaterialAccess, "forbidden");
    assert.equal(adapter.privateKeyExport, "forbidden");
    assert.equal(adapter.rawIdentifierDiagnostics, "forbidden");
    assert.equal(adapter.persistentTransportLogs, "forbidden");
    assert.equal(adapter.unboundedRetry, "forbidden");
    assert.equal(adapter.productionMutation, "forbidden");
  }
});

test("native phase a secure-storage source markers preserve local-only identity storage", () => {
  const sources = [
    read("native/android/app-shell/PhantomSecureStorageBoundary.kt"),
    read("native/ios/app-shell/PhantomSecureStorageBoundary.swift"),
  ].join("\n");

  for (const marker of [
    "generated_on_device",
    "stable_local_device_id",
    "public_keys_exportable_for_registration",
    "private_key_export forbidden",
    "plaintext_private_key_storage forbidden",
    "cloud_backup_of_private_keys forbidden",
    "silent_identity_key_rotation forbidden",
    "server_generated_private_keys forbidden",
    "public_token_issuance_forbidden",
    "production_release_forbidden",
  ]) {
    assert.match(sources, new RegExp(marker));
  }
});

test("native phase a identity onboarding source markers keep onboarding local-only", () => {
  const sources = [
    read("native/android/app-shell/PhantomIdentityOnboardingSurface.kt"),
    read("native/ios/app-shell/PhantomIdentityOnboardingSurface.swift"),
  ].join("\n");

  for (const marker of [
    "PhantomIdentityOnboardingBoundary",
    "docs/PROTOCOL.md",
    "docs/SECURITY_MODEL.md",
    "src/shared/identityProtocolCore.ts",
    "src/shared/deviceLifecycleProtocolCore.ts",
    "tests/fixtures/protocol-vectors.v1.json",
    "render_identity_onboarding_gate",
    "render_create_local_device_identity_step",
    "render_link_existing_device_step",
    "require_platform_secure_storage",
    "require_local_user_auth_confirmation",
    "prepare_local_device_identity_intent",
    "export_public_registration_material",
    "open_safety_number_or_qr_surface",
    "show_token_bootstrap_disabled_state",
    "block_until_identity_gate_ready",
    "local_identity_onboarding_intent_only",
    "public_identity_metadata_only",
    "network_access",
    "server_identity_mutation",
    "telegram_auth_dependency",
    "token_issuance",
    "server_generated_private_keys",
    "private_key_export",
    "plaintext_private_key_storage",
    "silent_identity_key_rotation",
    "cloud_backup_of_private_keys",
    "production_mutation",
  ]) {
    assert.match(sources, new RegExp(marker));
  }
});

test("native phase a registration intent source markers keep registration local-only", () => {
  const sources = [
    read("native/android/app-shell/PhantomRegistrationIntentSurface.kt"),
    read("native/ios/app-shell/PhantomRegistrationIntentSurface.swift"),
  ].join("\n");

  for (const marker of [
    "PhantomRegistrationIntentBoundary",
    "docs/PROTOCOL.md",
    "docs/SECURITY_MODEL.md",
    "src/shared/identityProtocolCore.ts",
    "src/shared/deviceLifecycleProtocolCore.ts",
    "tests/fixtures/protocol-vectors.v1.json",
    "account_id",
    "device_id",
    "account_identity_public_key",
    "device_identity_public_key",
    "device_signing_public_key",
    "safety_number_material",
    "qr_verification_material",
    "client_protocol_version",
    "prepare_registration_intent_package",
    "validate_public_key_material_shape",
    "bind_account_id_to_account_identity_key",
    "bind_device_id_to_device_identity_key",
    "include_device_signing_public_key",
    "include_safety_number_material",
    "include_qr_verification_material",
    "show_registration_requires_user_confirmation",
    "block_registration_until_secure_storage_ready",
    "block_registration_until_local_auth_confirmed",
    "local_registration_intent_package_only",
    "public_registration_metadata_only",
    "network_access",
    "server_registration_mutation",
    "telegram_auth_dependency",
    "token_issuance",
    "server_generated_private_keys",
    "private_key_export",
    "plaintext_private_key_storage",
    "silent_account_identity_rotation",
    "silent_device_identity_rotation",
    "cloud_backup_of_private_keys",
    "production_mutation",
  ]) {
    assert.match(sources, new RegExp(marker));
  }
});

test("native phase a registration auth context source markers keep auth disabled and redacted", () => {
  const sources = [
    read("native/android/app-shell/PhantomRegistrationAuthContextSurface.kt"),
    read("native/ios/app-shell/PhantomRegistrationAuthContextSurface.swift"),
  ].join("\n");

  for (const marker of [
    "PhantomRegistrationAuthContextBoundary",
    "docs/PROTOCOL.md",
    "docs/SECURITY_MODEL.md",
    "docs/LIFECYCLE_API_AUTH_AND_RATE_LIMIT.md",
    "src/services/deviceLifecycleAppTokenResolver.ts",
    "src/services/appAccountService.ts",
    "src/shared/identityProtocolCore.ts",
    "tests/fixtures/protocol-vectors.v1.json",
    "account_id_ref",
    "device_id_ref",
    "active_identity_device_ref",
    "active_app_account_ref",
    "auth_scheme_label",
    "token_hash_ref",
    "registration_intent_binding_hash",
    "local_confirmation_ref",
    "resolve_app_owned_auth_context_placeholder",
    "require_active_app_account_ownership",
    "require_active_identity_device_ownership",
    "require_hash_only_token_reference",
    "bind_auth_context_to_registration_intent",
    "require_local_user_confirmation_ref",
    "reject_telegram_auth_artifacts",
    "redact_auth_context_diagnostics",
    "drop_context_without_runtime_enablement",
    "show_auth_context_disabled_state",
    "app_owned_auth_context_placeholder_only",
    "bind_to_public_registration_intent_hash",
    "hash_reference_only_no_plaintext_token",
    "redacted_auth_context_metadata_only",
    "disabled_until_native_registration_enablement_gate",
    "runtime_network_access",
    "server_auth_mutation",
    "server_registration_mutation",
    "telegram_init_data_dependency",
    "token_issuance",
    "plaintext_token_return",
    "plaintext_token_storage",
    "private_key_access",
    "private_key_export",
    "raw_identifier_diagnostics",
    "persistent_auth_logs",
    "production_mutation",
  ]) {
    assert.match(sources, new RegExp(marker));
  }
});

test("native phase a registration transport source markers keep transport disabled", () => {
  const sources = [
    read("native/android/app-shell/PhantomRegistrationTransportAdapter.kt"),
    read("native/ios/app-shell/PhantomRegistrationTransportAdapter.swift"),
  ].join("\n");

  for (const marker of [
    "PhantomRegistrationTransportBoundary",
    "docs/PROTOCOL.md",
    "docs/SECURITY_MODEL.md",
    "docs/OPERATIONS_RUNBOOK.md",
    "src/shared/identityProtocolCore.ts",
    "src/shared/deviceLifecycleProtocolCore.ts",
    "tests/fixtures/protocol-vectors.v1.json",
    "accept_public_registration_intent_package",
    "validate_registration_intent_before_transport",
    "require_app_owned_auth_context_surface",
    "bind_app_owned_auth_context_to_registration_intent",
    "prepare_disabled_registration_request",
    "map_registration_success_without_tokens",
    "map_registration_conflict_errors",
    "map_registration_retryable_errors",
    "redact_registration_transport_diagnostics",
    "drop_request_without_runtime_enablement",
    "show_registration_transport_disabled_state",
    "app_owned_auth_required_before_enablement",
    "disabled_until_native_registration_enablement_gate",
    "bounded_retry_metadata_only",
    "redacted_registration_transport_metadata_only",
    "runtime_network_access",
    "server_registration_mutation",
    "telegram_auth_dependency",
    "token_issuance",
    "plaintext_token_return",
    "private_key_access",
    "private_key_export",
    "raw_identifier_diagnostics",
    "persistent_transport_logs",
    "unbounded_retry",
    "production_mutation",
  ]) {
    assert.match(sources, new RegExp(marker));
  }
});

test("native phase a shared protocol vector runner pins canonical vector groups", () => {
  assert.equal(loadNativeProtocolVectorRunner(), NATIVE_PROTOCOL_VECTOR_RUNNER);
  assert.equal(NATIVE_PROTOCOL_VECTOR_RUNNER.fixtureRef, "tests/fixtures/protocol-vectors.v1.json");
  assert.equal(NATIVE_PROTOCOL_VECTOR_RUNNER.canonicalGate, "npm run check:protocol-vectors");

  for (const group of [
    "identity_fingerprints",
    "identity_safety_number",
    "identity_qr_verification",
    "device_lifecycle_signed_event",
    "message_plaintext_envelope",
    "message_ciphertext_aad",
    "attachment_ciphertext_aad",
    "call_sas",
  ]) {
    assert.equal(NATIVE_PROTOCOL_VECTOR_RUNNER.requiredVectorGroups.includes(group), true, group);
  }

  for (const behavior of [
    "network_access",
    "auth_refresh",
    "token_issuance",
    "private_key_export",
    "plaintext_message_send",
    "plaintext_attachment_send",
    "production_mutation",
  ]) {
    assert.equal(NATIVE_PROTOCOL_VECTOR_RUNNER.forbiddenRuntimeBehavior.includes(behavior), true, behavior);
  }
});

test("native phase a Android and iOS protocol vector runners are local deterministic harnesses", () => {
  assert.equal(loadPhantomAndroidProtocolVectorRunner(), PHANTOM_ANDROID_PROTOCOL_VECTOR_RUNNER);
  assert.equal(loadPhantomIosProtocolVectorRunner(), PHANTOM_IOS_PROTOCOL_VECTOR_RUNNER);

  for (const runner of [PHANTOM_ANDROID_PROTOCOL_VECTOR_RUNNER, PHANTOM_IOS_PROTOCOL_VECTOR_RUNNER]) {
    assert.equal(runner.runner, NATIVE_PROTOCOL_VECTOR_RUNNER);
    assert.equal(runner.executionMode, "local_deterministic_harness");
    assert.equal(runner.networkAccess, "forbidden");
    assert.equal(runner.authRefresh, "forbidden");
    assert.equal(runner.tokenIssuance, "disabled");
    assert.equal(runner.privateMaterialAccess, "forbidden");
    assert.equal(runner.productionMutation, "forbidden");
  }
});

test("native phase a safety verification surface is local explicit trust only", () => {
  assert.equal(loadNativeSafetyVerificationSurface(), NATIVE_SAFETY_VERIFICATION_SURFACE);
  assert.equal(NATIVE_SAFETY_VERIFICATION_SURFACE.kind, "phantom-native-safety-verification-surface");
  assert.equal(NATIVE_SAFETY_VERIFICATION_SURFACE.trustMutationPolicy, "local_explicit_user_action_only");
  assert.equal(NATIVE_SAFETY_VERIFICATION_SURFACE.outputPolicy, "public_identity_metadata_only");
  assert.equal(NATIVE_SAFETY_VERIFICATION_SURFACE.protocolRefs.includes("src/shared/identityProtocolCore.ts"), true);
  assert.equal(NATIVE_SAFETY_VERIFICATION_SURFACE.protocolRefs.includes("tests/fixtures/protocol-vectors.v1.json"), true);

  for (const surface of [
    "display_own_safety_number",
    "display_peer_safety_number",
    "display_own_qr_payload",
    "scan_peer_qr_payload",
    "parse_peer_qr_payload",
    "compare_safety_number",
    "explicit_mark_device_verified",
    "changed_key_blocker",
  ]) {
    assert.equal(NATIVE_SAFETY_VERIFICATION_SURFACE.requiredSurfaces.includes(surface), true, surface);
  }

  for (const behavior of [
    "silent_trust_update",
    "server_trust_mutation",
    "telegram_auth_dependency",
    "private_key_access",
    "plaintext_message_send",
    "plaintext_attachment_send",
    "production_mutation",
  ]) {
    assert.equal(NATIVE_SAFETY_VERIFICATION_SURFACE.forbiddenBehavior.includes(behavior), true, behavior);
  }
});

test("native phase a Android and iOS safety verification manifests bind to the shared surface", () => {
  assert.equal(loadPhantomAndroidSafetyVerificationSurface(), PHANTOM_ANDROID_SAFETY_VERIFICATION_SURFACE);
  assert.equal(loadPhantomIosSafetyVerificationSurface(), PHANTOM_IOS_SAFETY_VERIFICATION_SURFACE);

  for (const surface of [PHANTOM_ANDROID_SAFETY_VERIFICATION_SURFACE, PHANTOM_IOS_SAFETY_VERIFICATION_SURFACE]) {
    assert.equal(surface.surface, NATIVE_SAFETY_VERIFICATION_SURFACE);
    assert.equal(surface.identityCoreRef, "src/shared/identityProtocolCore.ts");
    assert.equal(surface.fixtureRef, "tests/fixtures/protocol-vectors.v1.json");
    assert.equal(surface.executionMode, "local_public_metadata_only");
    assert.equal(surface.trustMutationPolicy, "local_explicit_user_action_only");
    assert.equal(surface.networkAccess, "forbidden");
    assert.equal(surface.serverTrustMutation, "forbidden");
    assert.equal(surface.telegramAuthDependency, "forbidden");
    assert.equal(surface.privateMaterialAccess, "forbidden");
    assert.equal(surface.plaintextMessages, "forbidden");
    assert.equal(surface.plaintextAttachments, "forbidden");
    assert.equal(surface.productionMutation, "forbidden");
  }
});

test("native phase a safety verification source markers keep trust updates explicit", () => {
  const sources = [
    read("native/android/app-shell/PhantomSafetyVerificationSurface.kt"),
    read("native/ios/app-shell/PhantomSafetyVerificationSurface.swift"),
  ].join("\n");

  for (const marker of [
    "PhantomSafetyVerificationBoundary",
    "src/shared/identityProtocolCore.ts",
    "tests/fixtures/protocol-vectors.v1.json",
    "display_own_safety_number",
    "display_peer_safety_number",
    "display_own_qr_payload",
    "scan_peer_qr_payload",
    "parse_peer_qr_payload",
    "compare_safety_number",
    "explicit_mark_device_verified",
    "changed_key_blocker",
    "local_public_metadata_only",
    "local_explicit_user_action_only",
    "silent_trust_update",
    "server_trust_mutation",
    "telegram_auth_dependency",
    "private_key_access",
    "plaintext_message_send",
    "plaintext_attachment_send",
    "production_mutation",
  ]) {
    assert.match(sources, new RegExp(marker));
  }
});

test("native phase a call verification surface is local call metadata only", () => {
  assert.equal(loadNativeCallVerificationSurface(), NATIVE_CALL_VERIFICATION_SURFACE);
  assert.equal(NATIVE_CALL_VERIFICATION_SURFACE.kind, "phantom-native-call-verification-surface");
  assert.equal(NATIVE_CALL_VERIFICATION_SURFACE.trustMutationPolicy, "call_trust_visible_comparison_only");
  assert.equal(NATIVE_CALL_VERIFICATION_SURFACE.relayOnlyPolicy, "user_visible_required");
  assert.equal(NATIVE_CALL_VERIFICATION_SURFACE.outputPolicy, "public_call_metadata_only");
  assert.equal(NATIVE_CALL_VERIFICATION_SURFACE.protocolRefs.includes("src/shared/callVerificationProtocolCore.ts"), true);
  assert.equal(NATIVE_CALL_VERIFICATION_SURFACE.protocolRefs.includes("tests/fixtures/protocol-vectors.v1.json"), true);

  for (const surface of [
    "display_local_call_sas",
    "display_peer_call_sas",
    "compare_call_sas",
    "show_sas_mismatch_warning",
    "show_relay_only_call_mode",
    "toggle_relay_only_call_mode",
    "show_connection_type_metadata",
    "clear_call_trust_on_rekey",
  ]) {
    assert.equal(NATIVE_CALL_VERIFICATION_SURFACE.requiredSurfaces.includes(surface), true, surface);
  }

  for (const behavior of [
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
  ]) {
    assert.equal(NATIVE_CALL_VERIFICATION_SURFACE.forbiddenBehavior.includes(behavior), true, behavior);
  }
});

test("native phase a Android and iOS call verification manifests bind to the shared surface", () => {
  assert.equal(loadPhantomAndroidCallVerificationSurface(), PHANTOM_ANDROID_CALL_VERIFICATION_SURFACE);
  assert.equal(loadPhantomIosCallVerificationSurface(), PHANTOM_IOS_CALL_VERIFICATION_SURFACE);

  for (const surface of [PHANTOM_ANDROID_CALL_VERIFICATION_SURFACE, PHANTOM_IOS_CALL_VERIFICATION_SURFACE]) {
    assert.equal(surface.surface, NATIVE_CALL_VERIFICATION_SURFACE);
    assert.equal(surface.callCoreRef, "src/shared/callVerificationProtocolCore.ts");
    assert.equal(surface.fixtureRef, "tests/fixtures/protocol-vectors.v1.json");
    assert.equal(surface.executionMode, "local_public_call_metadata_only");
    assert.equal(surface.trustMutationPolicy, "call_trust_visible_comparison_only");
    assert.equal(surface.relayOnlyPolicy, "user_visible_required");
    assert.equal(surface.networkAccess, "forbidden");
    assert.equal(surface.mediaCapture, "forbidden");
    assert.equal(surface.signalingRelay, "forbidden");
    assert.equal(surface.turnCredentialFetch, "forbidden");
    assert.equal(surface.authRefresh, "forbidden");
    assert.equal(surface.tokenIssuance, "disabled");
    assert.equal(surface.privateMaterialAccess, "forbidden");
    assert.equal(surface.productionMutation, "forbidden");
  }
});

test("native phase a call verification source markers keep calls metadata-only", () => {
  const sources = [
    read("native/android/app-shell/PhantomCallVerificationSurface.kt"),
    read("native/ios/app-shell/PhantomCallVerificationSurface.swift"),
  ].join("\n");

  for (const marker of [
    "PhantomCallVerificationBoundary",
    "src/shared/callVerificationProtocolCore.ts",
    "tests/fixtures/protocol-vectors.v1.json",
    "display_local_call_sas",
    "display_peer_call_sas",
    "compare_call_sas",
    "show_sas_mismatch_warning",
    "show_relay_only_call_mode",
    "toggle_relay_only_call_mode",
    "show_connection_type_metadata",
    "clear_call_trust_on_rekey",
    "local_public_call_metadata_only",
    "call_trust_visible_comparison_only",
    "user_visible_required",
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
  ]) {
    assert.match(sources, new RegExp(marker));
  }
});

test("native phase a session shell surface prepares local intents only", () => {
  assert.equal(loadNativeSessionShellSurface(), NATIVE_SESSION_SHELL_SURFACE);
  assert.equal(NATIVE_SESSION_SHELL_SURFACE.kind, "phantom-native-session-shell-surface");
  assert.equal(NATIVE_SESSION_SHELL_SURFACE.intentPolicy, "local_pending_intent_only");
  assert.equal(NATIVE_SESSION_SHELL_SURFACE.outputPolicy, "public_session_metadata_only");
  assert.equal(NATIVE_SESSION_SHELL_SURFACE.protocolRefs.includes("docs/PROTOCOL.md"), true);
  assert.equal(NATIVE_SESSION_SHELL_SURFACE.protocolRefs.includes("tests/fixtures/protocol-vectors.v1.json"), true);

  for (const surface of [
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
  ]) {
    assert.equal(NATIVE_SESSION_SHELL_SURFACE.requiredSurfaces.includes(surface), true, surface);
  }

  for (const behavior of [
    "session_network_mutation",
    "message_send",
    "attachment_send",
    "telegram_init_data_native_auth",
    "token_issuance",
    "private_key_access",
    "plaintext_message_storage",
    "plaintext_attachment_storage",
    "production_mutation",
  ]) {
    assert.equal(NATIVE_SESSION_SHELL_SURFACE.forbiddenBehavior.includes(behavior), true, behavior);
  }
});

test("native phase a Android and iOS session shell manifests bind to the shared surface", () => {
  assert.equal(loadPhantomAndroidSessionShellSurface(), PHANTOM_ANDROID_SESSION_SHELL_SURFACE);
  assert.equal(loadPhantomIosSessionShellSurface(), PHANTOM_IOS_SESSION_SHELL_SURFACE);

  for (const surface of [PHANTOM_ANDROID_SESSION_SHELL_SURFACE, PHANTOM_IOS_SESSION_SHELL_SURFACE]) {
    assert.equal(surface.surface, NATIVE_SESSION_SHELL_SURFACE);
    assert.equal(surface.protocolDocRef, "docs/PROTOCOL.md");
    assert.equal(surface.fixtureRef, "tests/fixtures/protocol-vectors.v1.json");
    assert.equal(surface.executionMode, "local_pending_intent_only");
    assert.equal(surface.outputPolicy, "public_session_metadata_only");
    assert.equal(surface.networkAccess, "forbidden");
    assert.equal(surface.sessionMutation, "forbidden");
    assert.equal(surface.messageSend, "forbidden");
    assert.equal(surface.attachmentSend, "forbidden");
    assert.equal(surface.telegramNativeAuth, "forbidden");
    assert.equal(surface.tokenIssuance, "disabled");
    assert.equal(surface.privateMaterialAccess, "forbidden");
    assert.equal(surface.plaintextStorage, "forbidden");
    assert.equal(surface.productionMutation, "forbidden");
  }
});

test("native phase a session shell source markers keep session actions local-only", () => {
  const sources = [
    read("native/android/app-shell/PhantomSessionShellSurface.kt"),
    read("native/ios/app-shell/PhantomSessionShellSurface.swift"),
  ].join("\n");

  for (const marker of [
    "PhantomSessionShellBoundary",
    "docs/PROTOCOL.md",
    "tests/fixtures/protocol-vectors.v1.json",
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
    "local_pending_intent_only",
    "public_session_metadata_only",
    "session_network_mutation",
    "message_send",
    "attachment_send",
    "telegram_init_data_native_auth",
    "token_issuance",
    "private_key_access",
    "plaintext_message_storage",
    "plaintext_attachment_storage",
    "production_mutation",
  ]) {
    assert.match(sources, new RegExp(marker));
  }
});

test("native phase a contact-warning entry surface routes local warning actions only", () => {
  assert.equal(loadNativeContactWarningEntrySurface(), NATIVE_CONTACT_WARNING_ENTRY_SURFACE);
  assert.equal(NATIVE_CONTACT_WARNING_ENTRY_SURFACE.kind, "phantom-native-contact-warning-entry-surface");
  assert.equal(NATIVE_CONTACT_WARNING_ENTRY_SURFACE.actionPolicy, "local_warning_action_entry_only");
  assert.equal(
    NATIVE_CONTACT_WARNING_ENTRY_SURFACE.resolutionPolicy,
    "shared_contact_warning_harness_controls_resolution",
  );
  assert.equal(NATIVE_CONTACT_WARNING_ENTRY_SURFACE.outputPolicy, "redacted_warning_metadata_only");
  assert.equal(NATIVE_CONTACT_WARNING_ENTRY_SURFACE.protocolRefs.includes("src/shared/contactWarningProtocolCore.ts"), true);
  assert.equal(
    NATIVE_CONTACT_WARNING_ENTRY_SURFACE.protocolRefs.includes(
      "native/shared/contact-warning/contactWarningNativeScreenUxHarness.mjs",
    ),
    true,
  );
  assert.equal(
    NATIVE_CONTACT_WARNING_ENTRY_SURFACE.protocolRefs.includes(
      "tests/fixtures/device-lifecycle-contact-warning-native-screen-ux-harness.v1.json",
    ),
    true,
  );

  for (const surface of [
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
  ]) {
    assert.equal(NATIVE_CONTACT_WARNING_ENTRY_SURFACE.requiredSurfaces.includes(surface), true, surface);
  }

  for (const behavior of [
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
  ]) {
    assert.equal(NATIVE_CONTACT_WARNING_ENTRY_SURFACE.forbiddenBehavior.includes(behavior), true, behavior);
  }
});

test("native phase a Android and iOS contact-warning entry manifests bind to the shared surface", () => {
  assert.equal(loadPhantomAndroidContactWarningEntrySurface(), PHANTOM_ANDROID_CONTACT_WARNING_ENTRY_SURFACE);
  assert.equal(loadPhantomIosContactWarningEntrySurface(), PHANTOM_IOS_CONTACT_WARNING_ENTRY_SURFACE);

  for (const surface of [PHANTOM_ANDROID_CONTACT_WARNING_ENTRY_SURFACE, PHANTOM_IOS_CONTACT_WARNING_ENTRY_SURFACE]) {
    assert.equal(surface.surface, NATIVE_CONTACT_WARNING_ENTRY_SURFACE);
    assert.equal(surface.contactWarningCoreRef, "src/shared/contactWarningProtocolCore.ts");
    assert.equal(surface.screenUxHarnessRef, "native/shared/contact-warning/contactWarningNativeScreenUxHarness.mjs");
    assert.equal(surface.fixtureRef, "tests/fixtures/device-lifecycle-contact-warning-native-screen-ux-harness.v1.json");
    assert.equal(surface.executionMode, "local_warning_action_entry_only");
    assert.equal(surface.resolutionPolicy, "shared_contact_warning_harness_controls_resolution");
    assert.equal(surface.outputPolicy, "redacted_warning_metadata_only");
    assert.equal(surface.networkAccess, "forbidden");
    assert.equal(surface.serverLifecycleMutation, "forbidden");
    assert.equal(surface.silentTrustUpdate, "forbidden");
    assert.equal(surface.telegramAuthDependency, "forbidden");
    assert.equal(surface.tokenIssuance, "disabled");
    assert.equal(surface.privateMaterialAccess, "forbidden");
    assert.equal(surface.rawIdentifierExport, "forbidden");
    assert.equal(surface.plaintextMessages, "forbidden");
    assert.equal(surface.plaintextAttachments, "forbidden");
    assert.equal(surface.productionMutation, "forbidden");
  }
});

test("native phase a contact-warning entry source markers keep warning resolution in the shared harness", () => {
  const sources = [
    read("native/android/app-shell/PhantomContactWarningEntrySurface.kt"),
    read("native/ios/app-shell/PhantomContactWarningEntrySurface.swift"),
  ].join("\n");

  for (const marker of [
    "PhantomContactWarningEntryBoundary",
    "src/shared/contactWarningProtocolCore.ts",
    "native/shared/contact-warning/contactWarningNativeScreenUxHarness.mjs",
    "tests/fixtures/device-lifecycle-contact-warning-native-screen-ux-harness.v1.json",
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
    "local_warning_action_entry_only",
    "shared_contact_warning_harness_controls_resolution",
    "redacted_warning_metadata_only",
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
  ]) {
    assert.match(sources, new RegExp(marker));
  }
});

test("native phase a message composer surface prepares encrypted-only local intents", () => {
  assert.equal(loadNativeMessageComposerSurface(), NATIVE_MESSAGE_COMPOSER_SURFACE);
  assert.equal(NATIVE_MESSAGE_COMPOSER_SURFACE.kind, "phantom-native-message-composer-surface");
  assert.equal(NATIVE_MESSAGE_COMPOSER_SURFACE.intentPolicy, "local_encrypted_message_intent_only");
  assert.equal(NATIVE_MESSAGE_COMPOSER_SURFACE.outputPolicy, "redacted_message_metadata_only");
  assert.equal(NATIVE_MESSAGE_COMPOSER_SURFACE.protocolRefs.includes("src/shared/messageEnvelopeProtocolCore.ts"), true);
  assert.equal(NATIVE_MESSAGE_COMPOSER_SURFACE.protocolRefs.includes("src/shared/contactWarningProtocolCore.ts"), true);
  assert.equal(NATIVE_MESSAGE_COMPOSER_SURFACE.protocolRefs.includes("tests/fixtures/protocol-vectors.v1.json"), true);

  for (const surface of [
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
  ]) {
    assert.equal(NATIVE_MESSAGE_COMPOSER_SURFACE.requiredSurfaces.includes(surface), true, surface);
  }

  for (const behavior of [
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
  ]) {
    assert.equal(NATIVE_MESSAGE_COMPOSER_SURFACE.forbiddenBehavior.includes(behavior), true, behavior);
  }
});

test("native phase a Android and iOS message composer manifests bind to the shared surface", () => {
  assert.equal(loadPhantomAndroidMessageComposerSurface(), PHANTOM_ANDROID_MESSAGE_COMPOSER_SURFACE);
  assert.equal(loadPhantomIosMessageComposerSurface(), PHANTOM_IOS_MESSAGE_COMPOSER_SURFACE);

  for (const surface of [PHANTOM_ANDROID_MESSAGE_COMPOSER_SURFACE, PHANTOM_IOS_MESSAGE_COMPOSER_SURFACE]) {
    assert.equal(surface.surface, NATIVE_MESSAGE_COMPOSER_SURFACE);
    assert.equal(surface.messageEnvelopeCoreRef, "src/shared/messageEnvelopeProtocolCore.ts");
    assert.equal(surface.contactWarningCoreRef, "src/shared/contactWarningProtocolCore.ts");
    assert.equal(surface.fixtureRef, "tests/fixtures/protocol-vectors.v1.json");
    assert.equal(surface.executionMode, "local_encrypted_message_intent_only");
    assert.equal(surface.outputPolicy, "redacted_message_metadata_only");
    assert.equal(surface.networkAccess, "forbidden");
    assert.equal(surface.serverMessageMutation, "forbidden");
    assert.equal(surface.plaintextMessageSend, "forbidden");
    assert.equal(surface.plaintextMessageStorage, "forbidden");
    assert.equal(surface.attachmentSend, "forbidden");
    assert.equal(surface.telegramAuthDependency, "forbidden");
    assert.equal(surface.tokenIssuance, "disabled");
    assert.equal(surface.privateMaterialAccess, "forbidden");
    assert.equal(surface.senderKeyExport, "forbidden");
    assert.equal(surface.productionMutation, "forbidden");
  }
});

test("native phase a message composer source markers keep sends encrypted and local-only", () => {
  const sources = [
    read("native/android/app-shell/PhantomMessageComposerSurface.kt"),
    read("native/ios/app-shell/PhantomMessageComposerSurface.swift"),
  ].join("\n");

  for (const marker of [
    "PhantomMessageComposerBoundary",
    "src/shared/messageEnvelopeProtocolCore.ts",
    "src/shared/contactWarningProtocolCore.ts",
    "tests/fixtures/protocol-vectors.v1.json",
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
    "local_encrypted_message_intent_only",
    "redacted_message_metadata_only",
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
  ]) {
    assert.match(sources, new RegExp(marker));
  }
});

test("native phase a attachment surface prepares encrypted-only local attachment intents", () => {
  assert.equal(loadNativeAttachmentSurface(), NATIVE_ATTACHMENT_SURFACE);
  assert.equal(NATIVE_ATTACHMENT_SURFACE.kind, "phantom-native-attachment-surface");
  assert.equal(NATIVE_ATTACHMENT_SURFACE.intentPolicy, "local_encrypted_attachment_intent_only");
  assert.equal(NATIVE_ATTACHMENT_SURFACE.outputPolicy, "redacted_attachment_metadata_only");
  assert.equal(NATIVE_ATTACHMENT_SURFACE.protocolRefs.includes("src/shared/messageEnvelopeProtocolCore.ts"), true);
  assert.equal(NATIVE_ATTACHMENT_SURFACE.protocolRefs.includes("docs/PROTOCOL.md"), true);
  assert.equal(NATIVE_ATTACHMENT_SURFACE.protocolRefs.includes("tests/fixtures/protocol-vectors.v1.json"), true);

  for (const surface of [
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
  ]) {
    assert.equal(NATIVE_ATTACHMENT_SURFACE.requiredSurfaces.includes(surface), true, surface);
  }

  for (const behavior of [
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
  ]) {
    assert.equal(NATIVE_ATTACHMENT_SURFACE.forbiddenBehavior.includes(behavior), true, behavior);
  }
});

test("native phase a Android and iOS attachment manifests bind to the shared surface", () => {
  assert.equal(loadPhantomAndroidAttachmentSurface(), PHANTOM_ANDROID_ATTACHMENT_SURFACE);
  assert.equal(loadPhantomIosAttachmentSurface(), PHANTOM_IOS_ATTACHMENT_SURFACE);

  for (const surface of [PHANTOM_ANDROID_ATTACHMENT_SURFACE, PHANTOM_IOS_ATTACHMENT_SURFACE]) {
    assert.equal(surface.surface, NATIVE_ATTACHMENT_SURFACE);
    assert.equal(surface.messageEnvelopeCoreRef, "src/shared/messageEnvelopeProtocolCore.ts");
    assert.equal(surface.protocolDocRef, "docs/PROTOCOL.md");
    assert.equal(surface.fixtureRef, "tests/fixtures/protocol-vectors.v1.json");
    assert.equal(surface.executionMode, "local_encrypted_attachment_intent_only");
    assert.equal(surface.outputPolicy, "redacted_attachment_metadata_only");
    assert.equal(surface.networkAccess, "forbidden");
    assert.equal(surface.serverAttachmentMutation, "forbidden");
    assert.equal(surface.plaintextAttachmentSend, "forbidden");
    assert.equal(surface.plaintextAttachmentStorage, "forbidden");
    assert.equal(surface.plaintextAttachmentPreviewExport, "forbidden");
    assert.equal(surface.messageSend, "forbidden");
    assert.equal(surface.telegramAuthDependency, "forbidden");
    assert.equal(surface.tokenIssuance, "disabled");
    assert.equal(surface.privateMaterialAccess, "forbidden");
    assert.equal(surface.senderKeyExport, "forbidden");
    assert.equal(surface.productionMutation, "forbidden");
  }
});

test("native phase a attachment source markers keep attachment flow encrypted and local-only", () => {
  const sources = [
    read("native/android/app-shell/PhantomAttachmentSurface.kt"),
    read("native/ios/app-shell/PhantomAttachmentSurface.swift"),
  ].join("\n");

  for (const marker of [
    "PhantomAttachmentBoundary",
    "src/shared/messageEnvelopeProtocolCore.ts",
    "docs/PROTOCOL.md",
    "tests/fixtures/protocol-vectors.v1.json",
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
    "local_encrypted_attachment_intent_only",
    "redacted_attachment_metadata_only",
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
  ]) {
    assert.match(sources, new RegExp(marker));
  }
});

test("native phase a session detail surface composes checked local shells only", () => {
  assert.equal(loadNativeSessionDetailSurface(), NATIVE_SESSION_DETAIL_SURFACE);
  assert.equal(NATIVE_SESSION_DETAIL_SURFACE.kind, "phantom-native-session-detail-surface");
  assert.equal(NATIVE_SESSION_DETAIL_SURFACE.compositionPolicy, "local_session_detail_shell_only");
  assert.equal(NATIVE_SESSION_DETAIL_SURFACE.outputPolicy, "redacted_session_detail_metadata_only");
  for (const ref of [
    "docs/PROTOCOL.md",
    "src/shared/contactWarningProtocolCore.ts",
    "src/shared/messageEnvelopeProtocolCore.ts",
    "src/shared/callVerificationProtocolCore.ts",
    "tests/fixtures/protocol-vectors.v1.json",
  ]) {
    assert.equal(NATIVE_SESSION_DETAIL_SURFACE.protocolRefs.includes(ref), true, ref);
  }

  for (const surface of [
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
  ]) {
    assert.equal(NATIVE_SESSION_DETAIL_SURFACE.requiredSurfaces.includes(surface), true, surface);
  }

  for (const behavior of [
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
  ]) {
    assert.equal(NATIVE_SESSION_DETAIL_SURFACE.forbiddenBehavior.includes(behavior), true, behavior);
  }
});

test("native phase a Android and iOS session detail manifests compose checked surfaces", () => {
  assert.equal(loadPhantomAndroidSessionDetailSurface(), PHANTOM_ANDROID_SESSION_DETAIL_SURFACE);
  assert.equal(loadPhantomIosSessionDetailSurface(), PHANTOM_IOS_SESSION_DETAIL_SURFACE);

  assert.equal(PHANTOM_ANDROID_SESSION_DETAIL_SURFACE.sessionShellSurfaceManifest, PHANTOM_ANDROID_SESSION_SHELL_SURFACE);
  assert.equal(PHANTOM_ANDROID_SESSION_DETAIL_SURFACE.contactWarningEntrySurfaceManifest, PHANTOM_ANDROID_CONTACT_WARNING_ENTRY_SURFACE);
  assert.equal(PHANTOM_ANDROID_SESSION_DETAIL_SURFACE.messageComposerSurfaceManifest, PHANTOM_ANDROID_MESSAGE_COMPOSER_SURFACE);
  assert.equal(PHANTOM_ANDROID_SESSION_DETAIL_SURFACE.attachmentSurfaceManifest, PHANTOM_ANDROID_ATTACHMENT_SURFACE);
  assert.equal(PHANTOM_ANDROID_SESSION_DETAIL_SURFACE.callVerificationSurfaceManifest, PHANTOM_ANDROID_CALL_VERIFICATION_SURFACE);

  assert.equal(PHANTOM_IOS_SESSION_DETAIL_SURFACE.sessionShellSurfaceManifest, PHANTOM_IOS_SESSION_SHELL_SURFACE);
  assert.equal(PHANTOM_IOS_SESSION_DETAIL_SURFACE.contactWarningEntrySurfaceManifest, PHANTOM_IOS_CONTACT_WARNING_ENTRY_SURFACE);
  assert.equal(PHANTOM_IOS_SESSION_DETAIL_SURFACE.messageComposerSurfaceManifest, PHANTOM_IOS_MESSAGE_COMPOSER_SURFACE);
  assert.equal(PHANTOM_IOS_SESSION_DETAIL_SURFACE.attachmentSurfaceManifest, PHANTOM_IOS_ATTACHMENT_SURFACE);
  assert.equal(PHANTOM_IOS_SESSION_DETAIL_SURFACE.callVerificationSurfaceManifest, PHANTOM_IOS_CALL_VERIFICATION_SURFACE);

  for (const surface of [PHANTOM_ANDROID_SESSION_DETAIL_SURFACE, PHANTOM_IOS_SESSION_DETAIL_SURFACE]) {
    assert.equal(surface.surface, NATIVE_SESSION_DETAIL_SURFACE);
    assert.equal(surface.protocolDocRef, "docs/PROTOCOL.md");
    assert.equal(surface.fixtureRef, "tests/fixtures/protocol-vectors.v1.json");
    assert.equal(surface.executionMode, "local_session_detail_shell_only");
    assert.equal(surface.outputPolicy, "redacted_session_detail_metadata_only");
    assert.equal(surface.networkAccess, "forbidden");
    assert.equal(surface.sessionMutation, "forbidden");
    assert.equal(surface.serverMessageMutation, "forbidden");
    assert.equal(surface.serverAttachmentMutation, "forbidden");
    assert.equal(surface.plaintextMessages, "forbidden");
    assert.equal(surface.plaintextMessageStorage, "forbidden");
    assert.equal(surface.plaintextAttachments, "forbidden");
    assert.equal(surface.plaintextAttachmentStorage, "forbidden");
    assert.equal(surface.telegramAuthDependency, "forbidden");
    assert.equal(surface.tokenIssuance, "disabled");
    assert.equal(surface.privateMaterialAccess, "forbidden");
    assert.equal(surface.senderKeyExport, "forbidden");
    assert.equal(surface.productionMutation, "forbidden");
  }
});

test("native phase a session detail source markers keep the detail shell local-only", () => {
  const sources = [
    read("native/android/app-shell/PhantomSessionDetailSurface.kt"),
    read("native/ios/app-shell/PhantomSessionDetailSurface.swift"),
  ].join("\n");

  for (const marker of [
    "PhantomSessionDetailBoundary",
    "docs/PROTOCOL.md",
    "src/shared/contactWarningProtocolCore.ts",
    "src/shared/messageEnvelopeProtocolCore.ts",
    "src/shared/callVerificationProtocolCore.ts",
    "tests/fixtures/protocol-vectors.v1.json",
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
    "local_session_detail_shell_only",
    "redacted_session_detail_metadata_only",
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
  ]) {
    assert.match(sources, new RegExp(marker));
  }
});

test("native phase a protocol vector runner source markers keep vectors local-only", () => {
  const sources = [
    read("native/android/app-shell/PhantomProtocolVectorRunner.kt"),
    read("native/ios/app-shell/PhantomProtocolVectorRunner.swift"),
  ].join("\n");

  for (const marker of [
    "tests/fixtures/protocol-vectors.v1.json",
    "identity_fingerprints",
    "identity_safety_number",
    "identity_qr_verification",
    "device_lifecycle_signed_event",
    "message_plaintext_envelope",
    "message_ciphertext_aad",
    "attachment_ciphertext_aad",
    "call_sas",
    "local_deterministic_harness",
    "network_access",
    "auth_refresh",
    "token_issuance",
    "private_key_export",
    "plaintext_message_send",
    "plaintext_attachment_send",
    "production_mutation",
    "no_private_material",
    "no_telegram_auth",
  ]) {
    assert.match(sources, new RegExp(marker));
  }
});

test("native phase a readiness markers are visible in docs and platform shell entry points", () => {
  const source = [
    read("docs/NATIVE_PHASE_A_READINESS.md"),
    read("docs/CROSS_PLATFORM_PLAN.md"),
    read("docs/INDEX.md"),
    read("native/android/app-shell/README.md"),
    read("native/ios/app-shell/README.md"),
  ].join("\n");

  for (const marker of requiredMarkers) {
    assert.match(source, new RegExp(marker));
  }
});

test("native phase a readiness check is wired and syntax-valid", () => {
  const packageJson = JSON.parse(read("package.json")) as { scripts: Record<string, string> };
  assert.equal(
    packageJson.scripts["check:native-phase-a-readiness"],
    "node scripts/check-native-phase-a-readiness.js",
  );

  const verifySource = read("scripts/verify.js");
  assert.match(verifySource, /\["run", "check:native-phase-a-readiness"\]/);

  const scriptUrl = new URL("../scripts/check-native-phase-a-readiness.js", import.meta.url);
  const scriptPath = fileURLToPath(scriptUrl);
  const syntax = spawnSync(process.execPath, ["--check", scriptPath], { encoding: "utf8" });
  assert.equal(syntax.status, 0, syntax.stderr);
});
