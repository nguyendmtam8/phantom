#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const declarationModule = "native/shared/app-shell/nativePhaseAReadiness.mjs";

const requiredFiles = [
  "docs/NATIVE_PHASE_A_READINESS.md",
  "native/shared/app-shell/nativePhaseAReadiness.mjs",
  "native/shared/app-shell/nativeAppShellContract.mjs",
  "native/shared/app-shell/nativeLocalDeviceIdentityBoundary.mjs",
  "native/shared/app-shell/nativeIdentityOnboardingSurface.mjs",
  "native/shared/app-shell/nativeRegistrationIntentSurface.mjs",
  "native/shared/app-shell/nativeRegistrationAuthContextSurface.mjs",
  "native/shared/app-shell/nativeRegistrationTransportAdapter.mjs",
  "native/shared/app-shell/nativeProtocolVectorRunner.mjs",
  "native/shared/app-shell/nativeSafetyVerificationSurface.mjs",
  "native/shared/app-shell/nativeCallVerificationSurface.mjs",
  "native/shared/app-shell/nativeSessionShellSurface.mjs",
  "native/shared/app-shell/nativeContactWarningEntrySurface.mjs",
  "native/shared/app-shell/nativeMessageComposerSurface.mjs",
  "native/shared/app-shell/nativeAttachmentSurface.mjs",
  "native/shared/app-shell/nativeSessionDetailSurface.mjs",
  "native/android/app-shell/README.md",
  "native/android/app-shell/phantomAndroidAppShell.mjs",
  "native/android/app-shell/phantomAndroidSecureStorageBoundary.mjs",
  "native/android/app-shell/phantomAndroidIdentityOnboardingSurface.mjs",
  "native/android/app-shell/phantomAndroidRegistrationIntentSurface.mjs",
  "native/android/app-shell/phantomAndroidRegistrationAuthContextSurface.mjs",
  "native/android/app-shell/phantomAndroidRegistrationTransportAdapter.mjs",
  "native/android/app-shell/phantomAndroidProtocolVectorRunner.mjs",
  "native/android/app-shell/phantomAndroidSafetyVerificationSurface.mjs",
  "native/android/app-shell/phantomAndroidCallVerificationSurface.mjs",
  "native/android/app-shell/phantomAndroidSessionShellSurface.mjs",
  "native/android/app-shell/phantomAndroidContactWarningEntrySurface.mjs",
  "native/android/app-shell/phantomAndroidMessageComposerSurface.mjs",
  "native/android/app-shell/phantomAndroidAttachmentSurface.mjs",
  "native/android/app-shell/phantomAndroidSessionDetailSurface.mjs",
  "native/android/app-shell/PhantomAppShell.kt",
  "native/android/app-shell/PhantomSecureStorageBoundary.kt",
  "native/android/app-shell/PhantomIdentityOnboardingSurface.kt",
  "native/android/app-shell/PhantomRegistrationIntentSurface.kt",
  "native/android/app-shell/PhantomRegistrationAuthContextSurface.kt",
  "native/android/app-shell/PhantomRegistrationTransportAdapter.kt",
  "native/android/app-shell/PhantomProtocolVectorRunner.kt",
  "native/android/app-shell/PhantomSafetyVerificationSurface.kt",
  "native/android/app-shell/PhantomCallVerificationSurface.kt",
  "native/android/app-shell/PhantomSessionShellSurface.kt",
  "native/android/app-shell/PhantomContactWarningEntrySurface.kt",
  "native/android/app-shell/PhantomMessageComposerSurface.kt",
  "native/android/app-shell/PhantomAttachmentSurface.kt",
  "native/android/app-shell/PhantomSessionDetailSurface.kt",
  "native/ios/app-shell/README.md",
  "native/ios/app-shell/phantomIosAppShell.mjs",
  "native/ios/app-shell/phantomIosSecureStorageBoundary.mjs",
  "native/ios/app-shell/phantomIosIdentityOnboardingSurface.mjs",
  "native/ios/app-shell/phantomIosRegistrationIntentSurface.mjs",
  "native/ios/app-shell/phantomIosRegistrationAuthContextSurface.mjs",
  "native/ios/app-shell/phantomIosRegistrationTransportAdapter.mjs",
  "native/ios/app-shell/phantomIosProtocolVectorRunner.mjs",
  "native/ios/app-shell/phantomIosSafetyVerificationSurface.mjs",
  "native/ios/app-shell/phantomIosCallVerificationSurface.mjs",
  "native/ios/app-shell/phantomIosSessionShellSurface.mjs",
  "native/ios/app-shell/phantomIosContactWarningEntrySurface.mjs",
  "native/ios/app-shell/phantomIosMessageComposerSurface.mjs",
  "native/ios/app-shell/phantomIosAttachmentSurface.mjs",
  "native/ios/app-shell/phantomIosSessionDetailSurface.mjs",
  "native/ios/app-shell/PhantomAppShell.swift",
  "native/ios/app-shell/PhantomSecureStorageBoundary.swift",
  "native/ios/app-shell/PhantomIdentityOnboardingSurface.swift",
  "native/ios/app-shell/PhantomRegistrationIntentSurface.swift",
  "native/ios/app-shell/PhantomRegistrationAuthContextSurface.swift",
  "native/ios/app-shell/PhantomRegistrationTransportAdapter.swift",
  "native/ios/app-shell/PhantomProtocolVectorRunner.swift",
  "native/ios/app-shell/PhantomSafetyVerificationSurface.swift",
  "native/ios/app-shell/PhantomCallVerificationSurface.swift",
  "native/ios/app-shell/PhantomSessionShellSurface.swift",
  "native/ios/app-shell/PhantomContactWarningEntrySurface.swift",
  "native/ios/app-shell/PhantomMessageComposerSurface.swift",
  "native/ios/app-shell/PhantomAttachmentSurface.swift",
  "native/ios/app-shell/PhantomSessionDetailSurface.swift",
  "tests/fixtures/protocol-vectors.v1.json",
];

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

function projectPath(relativePath) {
  return path.join(root, relativePath);
}

function readText(relativePath) {
  return fs.readFileSync(projectPath(relativePath), "utf8");
}

function fail(message, details = []) {
  console.error(message);
  for (const detail of details) {
    console.error(`- ${detail}`);
  }
  process.exit(1);
}

for (const relativePath of requiredFiles) {
  if (!fs.existsSync(projectPath(relativePath))) {
    fail("Native Phase A readiness file is missing.", [relativePath]);
  }
}

const documentationSource = [
  readText("docs/NATIVE_PHASE_A_READINESS.md"),
  readText("docs/CROSS_PLATFORM_PLAN.md"),
  readText("docs/INDEX.md"),
  readText("native/android/app-shell/README.md"),
  readText("native/ios/app-shell/README.md"),
].join("\n");

for (const marker of requiredMarkers) {
  if (!documentationSource.includes(marker)) {
    fail("Native Phase A readiness marker is missing.", [marker]);
  }
}

const packageJson = JSON.parse(readText("package.json"));
if (packageJson.scripts?.["check:native-phase-a-readiness"] !== "node scripts/check-native-phase-a-readiness.js") {
  fail("Native Phase A readiness check must be wired in package.json.", [
    "Expected check:native-phase-a-readiness script.",
  ]);
}

const verifySource = readText("scripts/verify.js");
if (!verifySource.includes('["run", "check:native-phase-a-readiness"]')) {
  fail("Native Phase A readiness check must be visible in npm run verify.", [
    "scripts/verify.js must run check:native-phase-a-readiness.",
  ]);
}

const module = await import(pathToFileURL(projectPath(declarationModule)).href);
if (typeof module.loadNativePhaseAReadiness !== "function") {
  fail("Native Phase A readiness module must export loadNativePhaseAReadiness().", [declarationModule]);
}

const declaration = module.loadNativePhaseAReadiness();
if (declaration !== module.NATIVE_PHASE_A_READINESS) {
  fail("Native Phase A readiness loader must return NATIVE_PHASE_A_READINESS.", [declarationModule]);
}

if (declaration.v !== 1 || declaration.kind !== "phantom-native-phase-a-readiness") {
  fail("Native Phase A readiness declaration has an unexpected identity.", [
    `v=${declaration.v}`,
    `kind=${declaration.kind}`,
  ]);
}

for (const platform of ["android", "ios"]) {
  if (!declaration.platforms?.includes(platform)) {
    fail("Native Phase A readiness declaration must include Android and iOS.", [platform]);
  }
}

for (const marker of requiredMarkers.slice(2, 8)) {
  if (!declaration.requiredCapabilities?.includes(marker)) {
    fail("Native Phase A readiness required capability is missing.", [marker]);
  }
}

for (const marker of requiredMarkers.slice(8)) {
  if (!declaration.forbiddenCapabilities?.includes(marker)) {
    fail("Native Phase A readiness forbidden capability is missing.", [marker]);
  }
}

const releaseBoundary = declaration.releaseBoundary ?? {};
for (const [key, expected] of Object.entries({
  publicStoreRelease: "forbidden",
  publicTokenIssuance: "forbidden",
  telegramIdentityDependency: "forbidden",
  plaintextMessages: "forbidden",
  plaintextAttachments: "forbidden",
})) {
  if (releaseBoundary[key] !== expected) {
    fail("Native Phase A release boundary drifted.", [`${key} must be ${expected}`]);
  }
}

for (const ref of requiredFiles) {
  if (!declaration.sourceRefs?.includes(ref)) {
    fail("Native Phase A readiness declaration source ref is missing.", [ref]);
  }
}

const { loadNativeAppShellContract } = await import(
  pathToFileURL(projectPath("native/shared/app-shell/nativeAppShellContract.mjs")).href
);
const { loadNativeLocalDeviceIdentityBoundary } = await import(
  pathToFileURL(projectPath("native/shared/app-shell/nativeLocalDeviceIdentityBoundary.mjs")).href
);
const { loadNativeIdentityOnboardingSurface } = await import(
  pathToFileURL(projectPath("native/shared/app-shell/nativeIdentityOnboardingSurface.mjs")).href
);
const { loadNativeRegistrationIntentSurface } = await import(
  pathToFileURL(projectPath("native/shared/app-shell/nativeRegistrationIntentSurface.mjs")).href
);
const { loadNativeRegistrationAuthContextSurface } = await import(
  pathToFileURL(projectPath("native/shared/app-shell/nativeRegistrationAuthContextSurface.mjs")).href
);
const { loadNativeRegistrationTransportAdapter } = await import(
  pathToFileURL(projectPath("native/shared/app-shell/nativeRegistrationTransportAdapter.mjs")).href
);
const { loadNativeProtocolVectorRunner } = await import(
  pathToFileURL(projectPath("native/shared/app-shell/nativeProtocolVectorRunner.mjs")).href
);
const { loadNativeSafetyVerificationSurface } = await import(
  pathToFileURL(projectPath("native/shared/app-shell/nativeSafetyVerificationSurface.mjs")).href
);
const { loadNativeCallVerificationSurface } = await import(
  pathToFileURL(projectPath("native/shared/app-shell/nativeCallVerificationSurface.mjs")).href
);
const { loadNativeSessionShellSurface } = await import(
  pathToFileURL(projectPath("native/shared/app-shell/nativeSessionShellSurface.mjs")).href
);
const { loadNativeContactWarningEntrySurface } = await import(
  pathToFileURL(projectPath("native/shared/app-shell/nativeContactWarningEntrySurface.mjs")).href
);
const { loadNativeMessageComposerSurface } = await import(
  pathToFileURL(projectPath("native/shared/app-shell/nativeMessageComposerSurface.mjs")).href
);
const { loadNativeAttachmentSurface } = await import(
  pathToFileURL(projectPath("native/shared/app-shell/nativeAttachmentSurface.mjs")).href
);
const { loadNativeSessionDetailSurface } = await import(
  pathToFileURL(projectPath("native/shared/app-shell/nativeSessionDetailSurface.mjs")).href
);
const { loadPhantomAndroidSecureStorageBoundary } = await import(
  pathToFileURL(projectPath("native/android/app-shell/phantomAndroidSecureStorageBoundary.mjs")).href
);
const { loadPhantomAndroidIdentityOnboardingSurface } = await import(
  pathToFileURL(projectPath("native/android/app-shell/phantomAndroidIdentityOnboardingSurface.mjs")).href
);
const { loadPhantomAndroidRegistrationIntentSurface } = await import(
  pathToFileURL(projectPath("native/android/app-shell/phantomAndroidRegistrationIntentSurface.mjs")).href
);
const { loadPhantomAndroidRegistrationAuthContextSurface } = await import(
  pathToFileURL(projectPath("native/android/app-shell/phantomAndroidRegistrationAuthContextSurface.mjs")).href
);
const { loadPhantomAndroidRegistrationTransportAdapter } = await import(
  pathToFileURL(projectPath("native/android/app-shell/phantomAndroidRegistrationTransportAdapter.mjs")).href
);
const { loadPhantomAndroidProtocolVectorRunner } = await import(
  pathToFileURL(projectPath("native/android/app-shell/phantomAndroidProtocolVectorRunner.mjs")).href
);
const { loadPhantomAndroidSafetyVerificationSurface } = await import(
  pathToFileURL(projectPath("native/android/app-shell/phantomAndroidSafetyVerificationSurface.mjs")).href
);
const { loadPhantomAndroidCallVerificationSurface } = await import(
  pathToFileURL(projectPath("native/android/app-shell/phantomAndroidCallVerificationSurface.mjs")).href
);
const { loadPhantomAndroidSessionShellSurface } = await import(
  pathToFileURL(projectPath("native/android/app-shell/phantomAndroidSessionShellSurface.mjs")).href
);
const { loadPhantomAndroidContactWarningEntrySurface } = await import(
  pathToFileURL(projectPath("native/android/app-shell/phantomAndroidContactWarningEntrySurface.mjs")).href
);
const { loadPhantomAndroidMessageComposerSurface } = await import(
  pathToFileURL(projectPath("native/android/app-shell/phantomAndroidMessageComposerSurface.mjs")).href
);
const { loadPhantomAndroidAttachmentSurface } = await import(
  pathToFileURL(projectPath("native/android/app-shell/phantomAndroidAttachmentSurface.mjs")).href
);
const { loadPhantomAndroidSessionDetailSurface } = await import(
  pathToFileURL(projectPath("native/android/app-shell/phantomAndroidSessionDetailSurface.mjs")).href
);
const { loadPhantomIosSecureStorageBoundary } = await import(
  pathToFileURL(projectPath("native/ios/app-shell/phantomIosSecureStorageBoundary.mjs")).href
);
const { loadPhantomIosIdentityOnboardingSurface } = await import(
  pathToFileURL(projectPath("native/ios/app-shell/phantomIosIdentityOnboardingSurface.mjs")).href
);
const { loadPhantomIosRegistrationIntentSurface } = await import(
  pathToFileURL(projectPath("native/ios/app-shell/phantomIosRegistrationIntentSurface.mjs")).href
);
const { loadPhantomIosRegistrationAuthContextSurface } = await import(
  pathToFileURL(projectPath("native/ios/app-shell/phantomIosRegistrationAuthContextSurface.mjs")).href
);
const { loadPhantomIosRegistrationTransportAdapter } = await import(
  pathToFileURL(projectPath("native/ios/app-shell/phantomIosRegistrationTransportAdapter.mjs")).href
);
const { loadPhantomIosProtocolVectorRunner } = await import(
  pathToFileURL(projectPath("native/ios/app-shell/phantomIosProtocolVectorRunner.mjs")).href
);
const { loadPhantomIosSafetyVerificationSurface } = await import(
  pathToFileURL(projectPath("native/ios/app-shell/phantomIosSafetyVerificationSurface.mjs")).href
);
const { loadPhantomIosCallVerificationSurface } = await import(
  pathToFileURL(projectPath("native/ios/app-shell/phantomIosCallVerificationSurface.mjs")).href
);
const { loadPhantomIosSessionShellSurface } = await import(
  pathToFileURL(projectPath("native/ios/app-shell/phantomIosSessionShellSurface.mjs")).href
);
const { loadPhantomIosContactWarningEntrySurface } = await import(
  pathToFileURL(projectPath("native/ios/app-shell/phantomIosContactWarningEntrySurface.mjs")).href
);
const { loadPhantomIosMessageComposerSurface } = await import(
  pathToFileURL(projectPath("native/ios/app-shell/phantomIosMessageComposerSurface.mjs")).href
);
const { loadPhantomIosAttachmentSurface } = await import(
  pathToFileURL(projectPath("native/ios/app-shell/phantomIosAttachmentSurface.mjs")).href
);
const { loadPhantomIosSessionDetailSurface } = await import(
  pathToFileURL(projectPath("native/ios/app-shell/phantomIosSessionDetailSurface.mjs")).href
);
const { loadPhantomAndroidAppShell } = await import(
  pathToFileURL(projectPath("native/android/app-shell/phantomAndroidAppShell.mjs")).href
);
const { loadPhantomIosAppShell } = await import(
  pathToFileURL(projectPath("native/ios/app-shell/phantomIosAppShell.mjs")).href
);

const appShellContract = loadNativeAppShellContract();
const localDeviceIdentityBoundary = loadNativeLocalDeviceIdentityBoundary();
const identityOnboardingSurface = loadNativeIdentityOnboardingSurface();
const registrationIntentSurface = loadNativeRegistrationIntentSurface();
const registrationAuthContextSurface = loadNativeRegistrationAuthContextSurface();
const registrationTransportAdapter = loadNativeRegistrationTransportAdapter();
const protocolVectorRunner = loadNativeProtocolVectorRunner();
const safetyVerificationSurface = loadNativeSafetyVerificationSurface();
const callVerificationSurface = loadNativeCallVerificationSurface();
const sessionShellSurface = loadNativeSessionShellSurface();
const contactWarningEntrySurface = loadNativeContactWarningEntrySurface();
const messageComposerSurface = loadNativeMessageComposerSurface();
const attachmentSurface = loadNativeAttachmentSurface();
const sessionDetailSurface = loadNativeSessionDetailSurface();
if (appShellContract.phase !== "native_phase_a_protocol_compatible_app_shells") {
  fail("Native app-shell contract is not bound to Native Phase A.", [appShellContract.phase]);
}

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
  if (!appShellContract.requiredSurfaces?.includes(surface)) {
    fail("Native app-shell contract required surface is missing.", [surface]);
  }
}

for (const surface of [
  "plaintext_message_send",
  "plaintext_attachment_send",
  "telegram_init_data_native_identity",
  "public_token_issuance",
  "production_store_release",
  "background_key_export",
]) {
  if (!appShellContract.forbiddenSurfaces?.includes(surface)) {
    fail("Native app-shell contract forbidden surface is missing.", [surface]);
  }
}

for (const property of [
  "generated_on_device",
  "private_keys_non_exportable",
  "public_keys_exportable_for_registration",
  "stable_local_device_id",
  "safety_number_material_compatible",
  "qr_verification_material_compatible",
  "call_sas_material_compatible",
]) {
  if (!localDeviceIdentityBoundary.requiredProperties?.includes(property)) {
    fail("Native local device identity required property is missing.", [property]);
  }
}

for (const property of [
  "telegram_user_id_as_account_identity",
  "private_key_export",
  "plaintext_private_key_storage",
  "cloud_backup_of_private_keys",
  "silent_identity_key_rotation",
  "server_generated_private_keys",
]) {
  if (!localDeviceIdentityBoundary.forbiddenProperties?.includes(property)) {
    fail("Native local device identity forbidden property is missing.", [property]);
  }
}

if (identityOnboardingSurface.kind !== "phantom-native-identity-onboarding-surface") {
  fail("Native identity onboarding surface has an unexpected kind.", [identityOnboardingSurface.kind]);
}
if (identityOnboardingSurface.localDeviceIdentityBoundary !== localDeviceIdentityBoundary) {
  fail("Native identity onboarding surface must reference the shared local identity boundary.", [
    String(identityOnboardingSurface.localDeviceIdentityBoundary?.kind),
  ]);
}
if (identityOnboardingSurface.safetyVerificationSurface !== safetyVerificationSurface) {
  fail("Native identity onboarding surface must reference the shared safety verification surface.", [
    String(identityOnboardingSurface.safetyVerificationSurface?.kind),
  ]);
}
for (const ref of [
  "docs/PROTOCOL.md",
  "docs/SECURITY_MODEL.md",
  "src/shared/identityProtocolCore.ts",
  "src/shared/deviceLifecycleProtocolCore.ts",
  "tests/fixtures/protocol-vectors.v1.json",
]) {
  if (!identityOnboardingSurface.protocolRefs?.includes(ref)) {
    fail("Native identity onboarding surface must reference identity onboarding contracts.", [
      String(identityOnboardingSurface.protocolRefs),
    ]);
  }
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
  if (!identityOnboardingSurface.requiredSurfaces?.includes(surface)) {
    fail("Native identity onboarding required surface is missing.", [surface]);
  }
}
if (identityOnboardingSurface.intentPolicy !== "local_identity_onboarding_intent_only") {
  fail("Native identity onboarding intent policy drifted.", [identityOnboardingSurface.intentPolicy]);
}
if (identityOnboardingSurface.outputPolicy !== "public_identity_metadata_only") {
  fail("Native identity onboarding output policy drifted.", [identityOnboardingSurface.outputPolicy]);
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
  if (!identityOnboardingSurface.forbiddenBehavior?.includes(behavior)) {
    fail("Native identity onboarding forbidden behavior is missing.", [behavior]);
  }
}

if (registrationIntentSurface.kind !== "phantom-native-registration-intent-surface") {
  fail("Native registration intent surface has an unexpected kind.", [registrationIntentSurface.kind]);
}
if (registrationIntentSurface.localDeviceIdentityBoundary !== localDeviceIdentityBoundary) {
  fail("Native registration intent surface must reference the shared local identity boundary.", [
    String(registrationIntentSurface.localDeviceIdentityBoundary?.kind),
  ]);
}
if (registrationIntentSurface.identityOnboardingSurface !== identityOnboardingSurface) {
  fail("Native registration intent surface must reference the shared identity onboarding surface.", [
    String(registrationIntentSurface.identityOnboardingSurface?.kind),
  ]);
}
for (const ref of [
  "docs/PROTOCOL.md",
  "docs/SECURITY_MODEL.md",
  "src/shared/identityProtocolCore.ts",
  "src/shared/deviceLifecycleProtocolCore.ts",
  "tests/fixtures/protocol-vectors.v1.json",
]) {
  if (!registrationIntentSurface.protocolRefs?.includes(ref)) {
    fail("Native registration intent surface must reference registration contracts.", [
      String(registrationIntentSurface.protocolRefs),
    ]);
  }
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
  if (!registrationIntentSurface.requiredPayloadFields?.includes(field)) {
    fail("Native registration intent required payload field is missing.", [field]);
  }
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
  if (!registrationIntentSurface.requiredSurfaces?.includes(surface)) {
    fail("Native registration intent required surface is missing.", [surface]);
  }
}
if (registrationIntentSurface.intentPolicy !== "local_registration_intent_package_only") {
  fail("Native registration intent policy drifted.", [registrationIntentSurface.intentPolicy]);
}
if (registrationIntentSurface.outputPolicy !== "public_registration_metadata_only") {
  fail("Native registration intent output policy drifted.", [registrationIntentSurface.outputPolicy]);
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
  if (!registrationIntentSurface.forbiddenBehavior?.includes(behavior)) {
    fail("Native registration intent forbidden behavior is missing.", [behavior]);
  }
}

if (registrationAuthContextSurface.kind !== "phantom-native-registration-auth-context-surface") {
  fail("Native registration auth context surface has an unexpected kind.", [registrationAuthContextSurface.kind]);
}
if (registrationAuthContextSurface.status !== "disabled_auth_context_contract") {
  fail("Native registration auth context surface status drifted.", [registrationAuthContextSurface.status]);
}
if (registrationAuthContextSurface.registrationIntentSurface !== registrationIntentSurface) {
  fail("Native registration auth context must reference the shared registration intent surface.", [
    String(registrationAuthContextSurface.registrationIntentSurface?.kind),
  ]);
}
for (const ref of [
  "docs/PROTOCOL.md",
  "docs/SECURITY_MODEL.md",
  "docs/LIFECYCLE_API_AUTH_AND_RATE_LIMIT.md",
  "src/services/deviceLifecycleAppTokenResolver.ts",
  "src/services/appAccountService.ts",
  "src/shared/identityProtocolCore.ts",
  "tests/fixtures/protocol-vectors.v1.json",
]) {
  if (!registrationAuthContextSurface.protocolRefs?.includes(ref)) {
    fail("Native registration auth context must reference auth contracts.", [
      String(registrationAuthContextSurface.protocolRefs),
    ]);
  }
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
  if (!registrationAuthContextSurface.requiredContextFields?.includes(field)) {
    fail("Native registration auth context required field is missing.", [field]);
  }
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
  if (!registrationAuthContextSurface.requiredSurfaces?.includes(surface)) {
    fail("Native registration auth context required surface is missing.", [surface]);
  }
}
for (const [key, expected] of Object.entries({
  contextPolicy: "app_owned_auth_context_placeholder_only",
  bindingPolicy: "bind_to_public_registration_intent_hash",
  tokenPolicy: "hash_reference_only_no_plaintext_token",
  outputPolicy: "redacted_auth_context_metadata_only",
  runtimePolicy: "disabled_until_native_registration_enablement_gate",
})) {
  if (registrationAuthContextSurface[key] !== expected) {
    fail("Native registration auth context policy drifted.", [`${key} must be ${expected}`]);
  }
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
  if (!registrationAuthContextSurface.forbiddenBehavior?.includes(behavior)) {
    fail("Native registration auth context forbidden behavior is missing.", [behavior]);
  }
}

if (registrationTransportAdapter.kind !== "phantom-native-registration-transport-adapter") {
  fail("Native registration transport adapter has an unexpected kind.", [registrationTransportAdapter.kind]);
}
if (registrationTransportAdapter.status !== "disabled_guarded_adapter") {
  fail("Native registration transport adapter status drifted.", [registrationTransportAdapter.status]);
}
if (registrationTransportAdapter.registrationIntentSurface !== registrationIntentSurface) {
  fail("Native registration transport adapter must reference the shared registration intent surface.", [
    String(registrationTransportAdapter.registrationIntentSurface?.kind),
  ]);
}
if (registrationTransportAdapter.registrationAuthContextSurface !== registrationAuthContextSurface) {
  fail("Native registration transport adapter must reference the shared registration auth context surface.", [
    String(registrationTransportAdapter.registrationAuthContextSurface?.kind),
  ]);
}
for (const ref of [
  "docs/PROTOCOL.md",
  "docs/SECURITY_MODEL.md",
  "docs/OPERATIONS_RUNBOOK.md",
  "src/shared/identityProtocolCore.ts",
  "src/shared/deviceLifecycleProtocolCore.ts",
  "tests/fixtures/protocol-vectors.v1.json",
]) {
  if (!registrationTransportAdapter.protocolRefs?.includes(ref)) {
    fail("Native registration transport adapter must reference transport contracts.", [
      String(registrationTransportAdapter.protocolRefs),
    ]);
  }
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
  if (!registrationTransportAdapter.requiredAdapterSurfaces?.includes(surface)) {
    fail("Native registration transport required adapter surface is missing.", [surface]);
  }
}
for (const [key, expected] of Object.entries({
  authPolicy: "app_owned_auth_required_before_enablement",
  runtimePolicy: "disabled_until_native_registration_enablement_gate",
  retryPolicy: "bounded_retry_metadata_only",
  outputPolicy: "redacted_registration_transport_metadata_only",
})) {
  if (registrationTransportAdapter[key] !== expected) {
    fail("Native registration transport adapter policy drifted.", [`${key} must be ${expected}`]);
  }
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
  if (!registrationTransportAdapter.forbiddenBehavior?.includes(behavior)) {
    fail("Native registration transport forbidden behavior is missing.", [behavior]);
  }
}

const androidStorage = loadPhantomAndroidSecureStorageBoundary();
const iosStorage = loadPhantomIosSecureStorageBoundary();
const androidIdentityOnboarding = loadPhantomAndroidIdentityOnboardingSurface();
const iosIdentityOnboarding = loadPhantomIosIdentityOnboardingSurface();
const androidRegistrationIntent = loadPhantomAndroidRegistrationIntentSurface();
const iosRegistrationIntent = loadPhantomIosRegistrationIntentSurface();
const androidRegistrationAuthContext = loadPhantomAndroidRegistrationAuthContextSurface();
const iosRegistrationAuthContext = loadPhantomIosRegistrationAuthContextSurface();
const androidRegistrationTransport = loadPhantomAndroidRegistrationTransportAdapter();
const iosRegistrationTransport = loadPhantomIosRegistrationTransportAdapter();
const androidVectorRunner = loadPhantomAndroidProtocolVectorRunner();
const iosVectorRunner = loadPhantomIosProtocolVectorRunner();
const androidSafetySurface = loadPhantomAndroidSafetyVerificationSurface();
const iosSafetySurface = loadPhantomIosSafetyVerificationSurface();
const androidCallSurface = loadPhantomAndroidCallVerificationSurface();
const iosCallSurface = loadPhantomIosCallVerificationSurface();
const androidSessionShell = loadPhantomAndroidSessionShellSurface();
const iosSessionShell = loadPhantomIosSessionShellSurface();
const androidContactWarningEntry = loadPhantomAndroidContactWarningEntrySurface();
const iosContactWarningEntry = loadPhantomIosContactWarningEntrySurface();
const androidMessageComposer = loadPhantomAndroidMessageComposerSurface();
const iosMessageComposer = loadPhantomIosMessageComposerSurface();
const androidAttachmentSurface = loadPhantomAndroidAttachmentSurface();
const iosAttachmentSurface = loadPhantomIosAttachmentSurface();
const androidSessionDetail = loadPhantomAndroidSessionDetailSurface();
const iosSessionDetail = loadPhantomIosSessionDetailSurface();

if (protocolVectorRunner.fixtureRef !== "tests/fixtures/protocol-vectors.v1.json") {
  fail("Native protocol vector runner must use the canonical protocol vector fixture.", [protocolVectorRunner.fixtureRef]);
}
if (protocolVectorRunner.canonicalGate !== "npm run check:protocol-vectors") {
  fail("Native protocol vector runner must point at the canonical protocol vector gate.", [protocolVectorRunner.canonicalGate]);
}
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
  if (!protocolVectorRunner.requiredVectorGroups?.includes(group)) {
    fail("Native protocol vector runner required group is missing.", [group]);
  }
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
  if (!protocolVectorRunner.forbiddenRuntimeBehavior?.includes(behavior)) {
    fail("Native protocol vector runner forbidden behavior is missing.", [behavior]);
  }
}

for (const storage of [androidStorage, iosStorage]) {
  if (storage.localDeviceIdentityBoundary !== localDeviceIdentityBoundary) {
    fail("Native secure-storage boundary must reference the shared local device identity boundary.", [storage.platform]);
  }
  if (!fs.existsSync(projectPath(storage.storageContractRef))) {
    fail("Native secure-storage boundary references a missing storage contract.", [storage.storageContractRef]);
  }
  if (!fs.existsSync(projectPath(storage.fixtureRef))) {
    fail("Native secure-storage boundary references a missing fixture.", [storage.fixtureRef]);
  }
  if (!fs.existsSync(projectPath(storage.nativeSourceRef))) {
    fail("Native secure-storage boundary points to a missing native source.", [storage.nativeSourceRef]);
  }
  for (const [key, expected] of Object.entries({
    privateKeysNonExportable: true,
    localUserAuthRequired: true,
    plaintextAtRest: "forbidden",
    publicTokenIssuance: "disabled",
    productionRelease: "forbidden",
  })) {
    if (storage[key] !== expected) {
      fail("Native secure-storage boundary drifted.", [`${storage.platform}.${key} must be ${expected}`]);
    }
  }
}

for (const surface of [androidIdentityOnboarding, iosIdentityOnboarding]) {
  if (surface.surface !== identityOnboardingSurface) {
    fail("Native identity onboarding manifest must reference the shared surface.", [surface.platform]);
  }
  if (!["android", "ios"].includes(surface.platform)) {
    fail("Native identity onboarding manifest has an unsupported platform.", [surface.platform]);
  }
  if (!fs.existsSync(projectPath(surface.nativeSourceRef))) {
    fail("Native identity onboarding manifest points to a missing native source.", [surface.nativeSourceRef]);
  }
  if (surface.platform === "android" && surface.secureStorageBoundary !== androidStorage) {
    fail("Android identity onboarding manifest must reference the Android secure-storage boundary.", [surface.platform]);
  }
  if (surface.platform === "ios" && surface.secureStorageBoundary !== iosStorage) {
    fail("iOS identity onboarding manifest must reference the iOS secure-storage boundary.", [surface.platform]);
  }
  if (surface.platform === "android" && surface.safetyVerificationSurfaceManifest !== androidSafetySurface) {
    fail("Android identity onboarding manifest must reference the Android safety verification surface.", [surface.platform]);
  }
  if (surface.platform === "ios" && surface.safetyVerificationSurfaceManifest !== iosSafetySurface) {
    fail("iOS identity onboarding manifest must reference the iOS safety verification surface.", [surface.platform]);
  }
  for (const [key, expected] of Object.entries({
    protocolDocRef: "docs/PROTOCOL.md",
    securityModelRef: "docs/SECURITY_MODEL.md",
    identityCoreRef: "src/shared/identityProtocolCore.ts",
    deviceLifecycleCoreRef: "src/shared/deviceLifecycleProtocolCore.ts",
    fixtureRef: "tests/fixtures/protocol-vectors.v1.json",
    executionMode: "local_identity_onboarding_intent_only",
    outputPolicy: "public_identity_metadata_only",
    networkAccess: "forbidden",
    serverIdentityMutation: "forbidden",
    telegramAuthDependency: "forbidden",
    tokenIssuance: "disabled",
    serverGeneratedPrivateKeys: "forbidden",
    privateKeyExport: "forbidden",
    plaintextPrivateKeyStorage: "forbidden",
    silentIdentityKeyRotation: "forbidden",
    cloudBackupOfPrivateKeys: "forbidden",
    productionMutation: "forbidden",
  })) {
    if (surface[key] !== expected) {
      fail("Native identity onboarding manifest boundary drifted.", [`${surface.platform}.${key} must be ${expected}`]);
    }
  }
}

for (const surface of [androidRegistrationIntent, iosRegistrationIntent]) {
  if (surface.surface !== registrationIntentSurface) {
    fail("Native registration intent manifest must reference the shared surface.", [surface.platform]);
  }
  if (!["android", "ios"].includes(surface.platform)) {
    fail("Native registration intent manifest has an unsupported platform.", [surface.platform]);
  }
  if (!fs.existsSync(projectPath(surface.nativeSourceRef))) {
    fail("Native registration intent manifest points to a missing native source.", [surface.nativeSourceRef]);
  }
  if (surface.platform === "android" && surface.secureStorageBoundary !== androidStorage) {
    fail("Android registration intent manifest must reference the Android secure-storage boundary.", [surface.platform]);
  }
  if (surface.platform === "ios" && surface.secureStorageBoundary !== iosStorage) {
    fail("iOS registration intent manifest must reference the iOS secure-storage boundary.", [surface.platform]);
  }
  if (surface.platform === "android" && surface.identityOnboardingSurfaceManifest !== androidIdentityOnboarding) {
    fail("Android registration intent manifest must reference the Android identity onboarding surface.", [
      surface.platform,
    ]);
  }
  if (surface.platform === "ios" && surface.identityOnboardingSurfaceManifest !== iosIdentityOnboarding) {
    fail("iOS registration intent manifest must reference the iOS identity onboarding surface.", [surface.platform]);
  }
  for (const [key, expected] of Object.entries({
    protocolDocRef: "docs/PROTOCOL.md",
    securityModelRef: "docs/SECURITY_MODEL.md",
    identityCoreRef: "src/shared/identityProtocolCore.ts",
    deviceLifecycleCoreRef: "src/shared/deviceLifecycleProtocolCore.ts",
    fixtureRef: "tests/fixtures/protocol-vectors.v1.json",
    executionMode: "local_registration_intent_package_only",
    outputPolicy: "public_registration_metadata_only",
    networkAccess: "forbidden",
    serverRegistrationMutation: "forbidden",
    telegramAuthDependency: "forbidden",
    tokenIssuance: "disabled",
    serverGeneratedPrivateKeys: "forbidden",
    privateKeyExport: "forbidden",
    plaintextPrivateKeyStorage: "forbidden",
    silentAccountIdentityRotation: "forbidden",
    silentDeviceIdentityRotation: "forbidden",
    cloudBackupOfPrivateKeys: "forbidden",
    productionMutation: "forbidden",
  })) {
    if (surface[key] !== expected) {
      fail("Native registration intent manifest boundary drifted.", [`${surface.platform}.${key} must be ${expected}`]);
    }
  }
}

for (const surface of [androidRegistrationAuthContext, iosRegistrationAuthContext]) {
  if (surface.surface !== registrationAuthContextSurface) {
    fail("Native registration auth context manifest must reference the shared surface.", [surface.platform]);
  }
  if (!["android", "ios"].includes(surface.platform)) {
    fail("Native registration auth context manifest has an unsupported platform.", [surface.platform]);
  }
  if (!fs.existsSync(projectPath(surface.nativeSourceRef))) {
    fail("Native registration auth context manifest points to a missing native source.", [surface.nativeSourceRef]);
  }
  if (surface.platform === "android" && surface.registrationIntentSurfaceManifest !== androidRegistrationIntent) {
    fail("Android registration auth context manifest must reference Android registration intent.", [surface.platform]);
  }
  if (surface.platform === "ios" && surface.registrationIntentSurfaceManifest !== iosRegistrationIntent) {
    fail("iOS registration auth context manifest must reference iOS registration intent.", [surface.platform]);
  }
  for (const [key, expected] of Object.entries({
    protocolDocRef: "docs/PROTOCOL.md",
    securityModelRef: "docs/SECURITY_MODEL.md",
    lifecycleAuthDocRef: "docs/LIFECYCLE_API_AUTH_AND_RATE_LIMIT.md",
    tokenResolverRef: "src/services/deviceLifecycleAppTokenResolver.ts",
    appAccountServiceRef: "src/services/appAccountService.ts",
    identityCoreRef: "src/shared/identityProtocolCore.ts",
    fixtureRef: "tests/fixtures/protocol-vectors.v1.json",
    executionMode: "app_owned_auth_context_placeholder_only",
    bindingPolicy: "bind_to_public_registration_intent_hash",
    tokenPolicy: "hash_reference_only_no_plaintext_token",
    outputPolicy: "redacted_auth_context_metadata_only",
    runtimePolicy: "disabled_until_native_registration_enablement_gate",
    runtimeNetworkAccess: "forbidden",
    serverAuthMutation: "forbidden",
    serverRegistrationMutation: "forbidden",
    telegramAuthDependency: "forbidden",
    tokenIssuance: "disabled",
    plaintextTokenReturn: "forbidden",
    plaintextTokenStorage: "forbidden",
    privateMaterialAccess: "forbidden",
    privateKeyExport: "forbidden",
    rawIdentifierDiagnostics: "forbidden",
    persistentAuthLogs: "forbidden",
    productionMutation: "forbidden",
  })) {
    if (surface[key] !== expected) {
      fail("Native registration auth context manifest boundary drifted.", [`${surface.platform}.${key} must be ${expected}`]);
    }
  }
}

for (const adapter of [androidRegistrationTransport, iosRegistrationTransport]) {
  if (adapter.adapter !== registrationTransportAdapter) {
    fail("Native registration transport manifest must reference the shared adapter.", [adapter.platform]);
  }
  if (!["android", "ios"].includes(adapter.platform)) {
    fail("Native registration transport manifest has an unsupported platform.", [adapter.platform]);
  }
  if (!fs.existsSync(projectPath(adapter.nativeSourceRef))) {
    fail("Native registration transport manifest points to a missing native source.", [adapter.nativeSourceRef]);
  }
  if (adapter.platform === "android" && adapter.registrationIntentSurfaceManifest !== androidRegistrationIntent) {
    fail("Android registration transport manifest must reference Android registration intent.", [adapter.platform]);
  }
  if (adapter.platform === "ios" && adapter.registrationIntentSurfaceManifest !== iosRegistrationIntent) {
    fail("iOS registration transport manifest must reference iOS registration intent.", [adapter.platform]);
  }
  if (adapter.platform === "android" && adapter.registrationAuthContextSurfaceManifest !== androidRegistrationAuthContext) {
    fail("Android registration transport manifest must reference Android registration auth context.", [adapter.platform]);
  }
  if (adapter.platform === "ios" && adapter.registrationAuthContextSurfaceManifest !== iosRegistrationAuthContext) {
    fail("iOS registration transport manifest must reference iOS registration auth context.", [adapter.platform]);
  }
  for (const [key, expected] of Object.entries({
    protocolDocRef: "docs/PROTOCOL.md",
    securityModelRef: "docs/SECURITY_MODEL.md",
    operationsRunbookRef: "docs/OPERATIONS_RUNBOOK.md",
    identityCoreRef: "src/shared/identityProtocolCore.ts",
    deviceLifecycleCoreRef: "src/shared/deviceLifecycleProtocolCore.ts",
    fixtureRef: "tests/fixtures/protocol-vectors.v1.json",
    executionMode: "disabled_until_native_registration_enablement_gate",
    authPolicy: "app_owned_auth_required_before_enablement",
    retryPolicy: "bounded_retry_metadata_only",
    outputPolicy: "redacted_registration_transport_metadata_only",
    runtimeNetworkAccess: "forbidden",
    serverRegistrationMutation: "forbidden",
    telegramAuthDependency: "forbidden",
    tokenIssuance: "disabled",
    plaintextTokenReturn: "forbidden",
    privateMaterialAccess: "forbidden",
    privateKeyExport: "forbidden",
    rawIdentifierDiagnostics: "forbidden",
    persistentTransportLogs: "forbidden",
    unboundedRetry: "forbidden",
    productionMutation: "forbidden",
  })) {
    if (adapter[key] !== expected) {
      fail("Native registration transport manifest boundary drifted.", [`${adapter.platform}.${key} must be ${expected}`]);
    }
  }
}

for (const runner of [androidVectorRunner, iosVectorRunner]) {
  if (runner.runner !== protocolVectorRunner) {
    fail("Native protocol vector runner manifest must reference the shared runner.", [runner.platform]);
  }
  if (!["android", "ios"].includes(runner.platform)) {
    fail("Native protocol vector runner manifest has an unsupported platform.", [runner.platform]);
  }
  if (!fs.existsSync(projectPath(runner.nativeSourceRef))) {
    fail("Native protocol vector runner points to a missing native source.", [runner.nativeSourceRef]);
  }
  for (const [key, expected] of Object.entries({
    executionMode: "local_deterministic_harness",
    networkAccess: "forbidden",
    authRefresh: "forbidden",
    tokenIssuance: "disabled",
    privateMaterialAccess: "forbidden",
    productionMutation: "forbidden",
  })) {
    if (runner[key] !== expected) {
      fail("Native protocol vector runner boundary drifted.", [`${runner.platform}.${key} must be ${expected}`]);
    }
  }
}

if (safetyVerificationSurface.kind !== "phantom-native-safety-verification-surface") {
  fail("Native safety verification surface has an unexpected kind.", [safetyVerificationSurface.kind]);
}
if (!safetyVerificationSurface.protocolRefs?.includes("src/shared/identityProtocolCore.ts")) {
  fail("Native safety verification surface must reference the shared identity protocol core.", [
    String(safetyVerificationSurface.protocolRefs),
  ]);
}
if (!safetyVerificationSurface.protocolRefs?.includes("tests/fixtures/protocol-vectors.v1.json")) {
  fail("Native safety verification surface must reference canonical protocol vectors.", [
    String(safetyVerificationSurface.protocolRefs),
  ]);
}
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
  if (!safetyVerificationSurface.requiredSurfaces?.includes(surface)) {
    fail("Native safety verification required surface is missing.", [surface]);
  }
}
if (safetyVerificationSurface.trustMutationPolicy !== "local_explicit_user_action_only") {
  fail("Native safety verification trust mutation policy drifted.", [
    safetyVerificationSurface.trustMutationPolicy,
  ]);
}
if (safetyVerificationSurface.outputPolicy !== "public_identity_metadata_only") {
  fail("Native safety verification output policy drifted.", [safetyVerificationSurface.outputPolicy]);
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
  if (!safetyVerificationSurface.forbiddenBehavior?.includes(behavior)) {
    fail("Native safety verification forbidden behavior is missing.", [behavior]);
  }
}

for (const surface of [androidSafetySurface, iosSafetySurface]) {
  if (surface.surface !== safetyVerificationSurface) {
    fail("Native safety verification manifest must reference the shared surface.", [surface.platform]);
  }
  if (!["android", "ios"].includes(surface.platform)) {
    fail("Native safety verification manifest has an unsupported platform.", [surface.platform]);
  }
  if (!fs.existsSync(projectPath(surface.nativeSourceRef))) {
    fail("Native safety verification manifest points to a missing native source.", [surface.nativeSourceRef]);
  }
  for (const [key, expected] of Object.entries({
    identityCoreRef: "src/shared/identityProtocolCore.ts",
    fixtureRef: "tests/fixtures/protocol-vectors.v1.json",
    executionMode: "local_public_metadata_only",
    trustMutationPolicy: "local_explicit_user_action_only",
    networkAccess: "forbidden",
    serverTrustMutation: "forbidden",
    telegramAuthDependency: "forbidden",
    privateMaterialAccess: "forbidden",
    plaintextMessages: "forbidden",
    plaintextAttachments: "forbidden",
    productionMutation: "forbidden",
  })) {
    if (surface[key] !== expected) {
      fail("Native safety verification manifest boundary drifted.", [`${surface.platform}.${key} must be ${expected}`]);
    }
  }
}

if (callVerificationSurface.kind !== "phantom-native-call-verification-surface") {
  fail("Native call verification surface has an unexpected kind.", [callVerificationSurface.kind]);
}
if (!callVerificationSurface.protocolRefs?.includes("src/shared/callVerificationProtocolCore.ts")) {
  fail("Native call verification surface must reference the shared call verification protocol core.", [
    String(callVerificationSurface.protocolRefs),
  ]);
}
if (!callVerificationSurface.protocolRefs?.includes("tests/fixtures/protocol-vectors.v1.json")) {
  fail("Native call verification surface must reference canonical protocol vectors.", [
    String(callVerificationSurface.protocolRefs),
  ]);
}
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
  if (!callVerificationSurface.requiredSurfaces?.includes(surface)) {
    fail("Native call verification required surface is missing.", [surface]);
  }
}
if (callVerificationSurface.trustMutationPolicy !== "call_trust_visible_comparison_only") {
  fail("Native call verification trust policy drifted.", [callVerificationSurface.trustMutationPolicy]);
}
if (callVerificationSurface.relayOnlyPolicy !== "user_visible_required") {
  fail("Native call verification relay-only policy drifted.", [callVerificationSurface.relayOnlyPolicy]);
}
if (callVerificationSurface.outputPolicy !== "public_call_metadata_only") {
  fail("Native call verification output policy drifted.", [callVerificationSurface.outputPolicy]);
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
  if (!callVerificationSurface.forbiddenBehavior?.includes(behavior)) {
    fail("Native call verification forbidden behavior is missing.", [behavior]);
  }
}

for (const surface of [androidCallSurface, iosCallSurface]) {
  if (surface.surface !== callVerificationSurface) {
    fail("Native call verification manifest must reference the shared surface.", [surface.platform]);
  }
  if (!["android", "ios"].includes(surface.platform)) {
    fail("Native call verification manifest has an unsupported platform.", [surface.platform]);
  }
  if (!fs.existsSync(projectPath(surface.nativeSourceRef))) {
    fail("Native call verification manifest points to a missing native source.", [surface.nativeSourceRef]);
  }
  for (const [key, expected] of Object.entries({
    callCoreRef: "src/shared/callVerificationProtocolCore.ts",
    fixtureRef: "tests/fixtures/protocol-vectors.v1.json",
    executionMode: "local_public_call_metadata_only",
    trustMutationPolicy: "call_trust_visible_comparison_only",
    relayOnlyPolicy: "user_visible_required",
    networkAccess: "forbidden",
    mediaCapture: "forbidden",
    signalingRelay: "forbidden",
    turnCredentialFetch: "forbidden",
    authRefresh: "forbidden",
    tokenIssuance: "disabled",
    privateMaterialAccess: "forbidden",
    productionMutation: "forbidden",
  })) {
    if (surface[key] !== expected) {
      fail("Native call verification manifest boundary drifted.", [`${surface.platform}.${key} must be ${expected}`]);
    }
  }
}

if (sessionShellSurface.kind !== "phantom-native-session-shell-surface") {
  fail("Native session shell surface has an unexpected kind.", [sessionShellSurface.kind]);
}
if (!sessionShellSurface.protocolRefs?.includes("docs/PROTOCOL.md")) {
  fail("Native session shell surface must reference the protocol baseline.", [String(sessionShellSurface.protocolRefs)]);
}
if (!sessionShellSurface.protocolRefs?.includes("tests/fixtures/protocol-vectors.v1.json")) {
  fail("Native session shell surface must reference canonical protocol vectors.", [
    String(sessionShellSurface.protocolRefs),
  ]);
}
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
  if (!sessionShellSurface.requiredSurfaces?.includes(surface)) {
    fail("Native session shell required surface is missing.", [surface]);
  }
}
if (sessionShellSurface.intentPolicy !== "local_pending_intent_only") {
  fail("Native session shell intent policy drifted.", [sessionShellSurface.intentPolicy]);
}
if (sessionShellSurface.outputPolicy !== "public_session_metadata_only") {
  fail("Native session shell output policy drifted.", [sessionShellSurface.outputPolicy]);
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
  if (!sessionShellSurface.forbiddenBehavior?.includes(behavior)) {
    fail("Native session shell forbidden behavior is missing.", [behavior]);
  }
}

for (const surface of [androidSessionShell, iosSessionShell]) {
  if (surface.surface !== sessionShellSurface) {
    fail("Native session shell manifest must reference the shared surface.", [surface.platform]);
  }
  if (!["android", "ios"].includes(surface.platform)) {
    fail("Native session shell manifest has an unsupported platform.", [surface.platform]);
  }
  if (!fs.existsSync(projectPath(surface.nativeSourceRef))) {
    fail("Native session shell manifest points to a missing native source.", [surface.nativeSourceRef]);
  }
  for (const [key, expected] of Object.entries({
    protocolDocRef: "docs/PROTOCOL.md",
    fixtureRef: "tests/fixtures/protocol-vectors.v1.json",
    executionMode: "local_pending_intent_only",
    outputPolicy: "public_session_metadata_only",
    networkAccess: "forbidden",
    sessionMutation: "forbidden",
    messageSend: "forbidden",
    attachmentSend: "forbidden",
    telegramNativeAuth: "forbidden",
    tokenIssuance: "disabled",
    privateMaterialAccess: "forbidden",
    plaintextStorage: "forbidden",
    productionMutation: "forbidden",
  })) {
    if (surface[key] !== expected) {
      fail("Native session shell manifest boundary drifted.", [`${surface.platform}.${key} must be ${expected}`]);
    }
  }
}

if (contactWarningEntrySurface.kind !== "phantom-native-contact-warning-entry-surface") {
  fail("Native contact-warning entry surface has an unexpected kind.", [contactWarningEntrySurface.kind]);
}
for (const ref of [
  "src/shared/contactWarningProtocolCore.ts",
  "native/shared/contact-warning/contactWarningNativeScreenUxHarness.mjs",
  "tests/fixtures/device-lifecycle-contact-warning-native-screen-ux-harness.v1.json",
]) {
  if (!contactWarningEntrySurface.protocolRefs?.includes(ref)) {
    fail("Native contact-warning entry surface must reference the shared warning contract.", [
      String(contactWarningEntrySurface.protocolRefs),
    ]);
  }
}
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
  if (!contactWarningEntrySurface.requiredSurfaces?.includes(surface)) {
    fail("Native contact-warning entry required surface is missing.", [surface]);
  }
}
if (contactWarningEntrySurface.actionPolicy !== "local_warning_action_entry_only") {
  fail("Native contact-warning entry action policy drifted.", [contactWarningEntrySurface.actionPolicy]);
}
if (contactWarningEntrySurface.resolutionPolicy !== "shared_contact_warning_harness_controls_resolution") {
  fail("Native contact-warning entry resolution policy drifted.", [contactWarningEntrySurface.resolutionPolicy]);
}
if (contactWarningEntrySurface.outputPolicy !== "redacted_warning_metadata_only") {
  fail("Native contact-warning entry output policy drifted.", [contactWarningEntrySurface.outputPolicy]);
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
  if (!contactWarningEntrySurface.forbiddenBehavior?.includes(behavior)) {
    fail("Native contact-warning entry forbidden behavior is missing.", [behavior]);
  }
}

for (const surface of [androidContactWarningEntry, iosContactWarningEntry]) {
  if (surface.surface !== contactWarningEntrySurface) {
    fail("Native contact-warning entry manifest must reference the shared surface.", [surface.platform]);
  }
  if (!["android", "ios"].includes(surface.platform)) {
    fail("Native contact-warning entry manifest has an unsupported platform.", [surface.platform]);
  }
  if (!fs.existsSync(projectPath(surface.nativeSourceRef))) {
    fail("Native contact-warning entry manifest points to a missing native source.", [surface.nativeSourceRef]);
  }
  for (const [key, expected] of Object.entries({
    contactWarningCoreRef: "src/shared/contactWarningProtocolCore.ts",
    screenUxHarnessRef: "native/shared/contact-warning/contactWarningNativeScreenUxHarness.mjs",
    fixtureRef: "tests/fixtures/device-lifecycle-contact-warning-native-screen-ux-harness.v1.json",
    executionMode: "local_warning_action_entry_only",
    resolutionPolicy: "shared_contact_warning_harness_controls_resolution",
    outputPolicy: "redacted_warning_metadata_only",
    networkAccess: "forbidden",
    serverLifecycleMutation: "forbidden",
    silentTrustUpdate: "forbidden",
    telegramAuthDependency: "forbidden",
    tokenIssuance: "disabled",
    privateMaterialAccess: "forbidden",
    rawIdentifierExport: "forbidden",
    plaintextMessages: "forbidden",
    plaintextAttachments: "forbidden",
    productionMutation: "forbidden",
  })) {
    if (surface[key] !== expected) {
      fail("Native contact-warning entry manifest boundary drifted.", [`${surface.platform}.${key} must be ${expected}`]);
    }
  }
}

if (messageComposerSurface.kind !== "phantom-native-message-composer-surface") {
  fail("Native message composer surface has an unexpected kind.", [messageComposerSurface.kind]);
}
for (const ref of [
  "src/shared/messageEnvelopeProtocolCore.ts",
  "src/shared/contactWarningProtocolCore.ts",
  "tests/fixtures/protocol-vectors.v1.json",
]) {
  if (!messageComposerSurface.protocolRefs?.includes(ref)) {
    fail("Native message composer surface must reference the shared message contracts.", [
      String(messageComposerSurface.protocolRefs),
    ]);
  }
}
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
  if (!messageComposerSurface.requiredSurfaces?.includes(surface)) {
    fail("Native message composer required surface is missing.", [surface]);
  }
}
if (messageComposerSurface.intentPolicy !== "local_encrypted_message_intent_only") {
  fail("Native message composer intent policy drifted.", [messageComposerSurface.intentPolicy]);
}
if (messageComposerSurface.outputPolicy !== "redacted_message_metadata_only") {
  fail("Native message composer output policy drifted.", [messageComposerSurface.outputPolicy]);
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
  if (!messageComposerSurface.forbiddenBehavior?.includes(behavior)) {
    fail("Native message composer forbidden behavior is missing.", [behavior]);
  }
}

for (const surface of [androidMessageComposer, iosMessageComposer]) {
  if (surface.surface !== messageComposerSurface) {
    fail("Native message composer manifest must reference the shared surface.", [surface.platform]);
  }
  if (!["android", "ios"].includes(surface.platform)) {
    fail("Native message composer manifest has an unsupported platform.", [surface.platform]);
  }
  if (!fs.existsSync(projectPath(surface.nativeSourceRef))) {
    fail("Native message composer manifest points to a missing native source.", [surface.nativeSourceRef]);
  }
  for (const [key, expected] of Object.entries({
    messageEnvelopeCoreRef: "src/shared/messageEnvelopeProtocolCore.ts",
    contactWarningCoreRef: "src/shared/contactWarningProtocolCore.ts",
    fixtureRef: "tests/fixtures/protocol-vectors.v1.json",
    executionMode: "local_encrypted_message_intent_only",
    outputPolicy: "redacted_message_metadata_only",
    networkAccess: "forbidden",
    serverMessageMutation: "forbidden",
    plaintextMessageSend: "forbidden",
    plaintextMessageStorage: "forbidden",
    attachmentSend: "forbidden",
    telegramAuthDependency: "forbidden",
    tokenIssuance: "disabled",
    privateMaterialAccess: "forbidden",
    senderKeyExport: "forbidden",
    productionMutation: "forbidden",
  })) {
    if (surface[key] !== expected) {
      fail("Native message composer manifest boundary drifted.", [`${surface.platform}.${key} must be ${expected}`]);
    }
  }
}

if (attachmentSurface.kind !== "phantom-native-attachment-surface") {
  fail("Native attachment surface has an unexpected kind.", [attachmentSurface.kind]);
}
for (const ref of [
  "src/shared/messageEnvelopeProtocolCore.ts",
  "docs/PROTOCOL.md",
  "tests/fixtures/protocol-vectors.v1.json",
]) {
  if (!attachmentSurface.protocolRefs?.includes(ref)) {
    fail("Native attachment surface must reference the shared attachment contracts.", [
      String(attachmentSurface.protocolRefs),
    ]);
  }
}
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
  if (!attachmentSurface.requiredSurfaces?.includes(surface)) {
    fail("Native attachment required surface is missing.", [surface]);
  }
}
if (attachmentSurface.intentPolicy !== "local_encrypted_attachment_intent_only") {
  fail("Native attachment intent policy drifted.", [attachmentSurface.intentPolicy]);
}
if (attachmentSurface.outputPolicy !== "redacted_attachment_metadata_only") {
  fail("Native attachment output policy drifted.", [attachmentSurface.outputPolicy]);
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
  if (!attachmentSurface.forbiddenBehavior?.includes(behavior)) {
    fail("Native attachment forbidden behavior is missing.", [behavior]);
  }
}

for (const surface of [androidAttachmentSurface, iosAttachmentSurface]) {
  if (surface.surface !== attachmentSurface) {
    fail("Native attachment manifest must reference the shared surface.", [surface.platform]);
  }
  if (!["android", "ios"].includes(surface.platform)) {
    fail("Native attachment manifest has an unsupported platform.", [surface.platform]);
  }
  if (!fs.existsSync(projectPath(surface.nativeSourceRef))) {
    fail("Native attachment manifest points to a missing native source.", [surface.nativeSourceRef]);
  }
  for (const [key, expected] of Object.entries({
    messageEnvelopeCoreRef: "src/shared/messageEnvelopeProtocolCore.ts",
    protocolDocRef: "docs/PROTOCOL.md",
    fixtureRef: "tests/fixtures/protocol-vectors.v1.json",
    executionMode: "local_encrypted_attachment_intent_only",
    outputPolicy: "redacted_attachment_metadata_only",
    networkAccess: "forbidden",
    serverAttachmentMutation: "forbidden",
    plaintextAttachmentSend: "forbidden",
    plaintextAttachmentStorage: "forbidden",
    plaintextAttachmentPreviewExport: "forbidden",
    messageSend: "forbidden",
    telegramAuthDependency: "forbidden",
    tokenIssuance: "disabled",
    privateMaterialAccess: "forbidden",
    senderKeyExport: "forbidden",
    productionMutation: "forbidden",
  })) {
    if (surface[key] !== expected) {
      fail("Native attachment manifest boundary drifted.", [`${surface.platform}.${key} must be ${expected}`]);
    }
  }
}

if (sessionDetailSurface.kind !== "phantom-native-session-detail-surface") {
  fail("Native session detail surface has an unexpected kind.", [sessionDetailSurface.kind]);
}
for (const ref of [
  "docs/PROTOCOL.md",
  "src/shared/contactWarningProtocolCore.ts",
  "src/shared/messageEnvelopeProtocolCore.ts",
  "src/shared/callVerificationProtocolCore.ts",
  "tests/fixtures/protocol-vectors.v1.json",
]) {
  if (!sessionDetailSurface.protocolRefs?.includes(ref)) {
    fail("Native session detail surface must reference the shared session detail contracts.", [
      String(sessionDetailSurface.protocolRefs),
    ]);
  }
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
  if (!sessionDetailSurface.requiredSurfaces?.includes(surface)) {
    fail("Native session detail required surface is missing.", [surface]);
  }
}
if (sessionDetailSurface.compositionPolicy !== "local_session_detail_shell_only") {
  fail("Native session detail composition policy drifted.", [sessionDetailSurface.compositionPolicy]);
}
if (sessionDetailSurface.outputPolicy !== "redacted_session_detail_metadata_only") {
  fail("Native session detail output policy drifted.", [sessionDetailSurface.outputPolicy]);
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
  if (!sessionDetailSurface.forbiddenBehavior?.includes(behavior)) {
    fail("Native session detail forbidden behavior is missing.", [behavior]);
  }
}

for (const surface of [androidSessionDetail, iosSessionDetail]) {
  if (surface.surface !== sessionDetailSurface) {
    fail("Native session detail manifest must reference the shared surface.", [surface.platform]);
  }
  if (!["android", "ios"].includes(surface.platform)) {
    fail("Native session detail manifest has an unsupported platform.", [surface.platform]);
  }
  if (!fs.existsSync(projectPath(surface.nativeSourceRef))) {
    fail("Native session detail manifest points to a missing native source.", [surface.nativeSourceRef]);
  }
  const expectedRefs =
    surface.platform === "android"
      ? [
          ["sessionShellSurfaceManifest", androidSessionShell],
          ["contactWarningEntrySurfaceManifest", androidContactWarningEntry],
          ["messageComposerSurfaceManifest", androidMessageComposer],
          ["attachmentSurfaceManifest", androidAttachmentSurface],
          ["callVerificationSurfaceManifest", androidCallSurface],
        ]
      : [
          ["sessionShellSurfaceManifest", iosSessionShell],
          ["contactWarningEntrySurfaceManifest", iosContactWarningEntry],
          ["messageComposerSurfaceManifest", iosMessageComposer],
          ["attachmentSurfaceManifest", iosAttachmentSurface],
          ["callVerificationSurfaceManifest", iosCallSurface],
        ];
  for (const [key, expectedRef] of expectedRefs) {
    if (surface[key] !== expectedRef) {
      fail("Native session detail manifest dependency drifted.", [`${surface.platform}.${key}`]);
    }
  }
  for (const [key, expected] of Object.entries({
    protocolDocRef: "docs/PROTOCOL.md",
    fixtureRef: "tests/fixtures/protocol-vectors.v1.json",
    executionMode: "local_session_detail_shell_only",
    outputPolicy: "redacted_session_detail_metadata_only",
    networkAccess: "forbidden",
    sessionMutation: "forbidden",
    serverMessageMutation: "forbidden",
    serverAttachmentMutation: "forbidden",
    plaintextMessages: "forbidden",
    plaintextMessageStorage: "forbidden",
    plaintextAttachments: "forbidden",
    plaintextAttachmentStorage: "forbidden",
    telegramAuthDependency: "forbidden",
    tokenIssuance: "disabled",
    privateMaterialAccess: "forbidden",
    senderKeyExport: "forbidden",
    productionMutation: "forbidden",
  })) {
    if (surface[key] !== expected) {
      fail("Native session detail manifest boundary drifted.", [`${surface.platform}.${key} must be ${expected}`]);
    }
  }
}

for (const shell of [loadPhantomAndroidAppShell(), loadPhantomIosAppShell()]) {
  if (shell.contract !== appShellContract) {
    fail("Native app-shell manifest must reference the shared app-shell contract.", [shell.platform]);
  }
  if (!["android", "ios"].includes(shell.platform)) {
    fail("Native app-shell manifest has an unsupported platform.", [shell.platform]);
  }
  for (const [key, expected] of Object.entries({
    relayOnlyCallMode: "required",
    plaintextMessages: "forbidden",
    plaintextAttachments: "forbidden",
    telegramNativeIdentity: "forbidden",
    publicTokenIssuance: "disabled",
    productionRelease: "forbidden",
  })) {
    if (shell[key] !== expected) {
      fail("Native app-shell manifest boundary drifted.", [`${shell.platform}.${key} must be ${expected}`]);
    }
  }
  if (!fs.existsSync(projectPath(shell.nativeSourceRef))) {
    fail("Native app-shell manifest points to a missing native source.", [shell.nativeSourceRef]);
  }
  if (shell.platform === "android" && shell.secureStorageBoundary !== androidStorage) {
    fail("Android app-shell manifest must reference the Android secure-storage boundary.", [shell.platform]);
  }
  if (shell.platform === "ios" && shell.secureStorageBoundary !== iosStorage) {
    fail("iOS app-shell manifest must reference the iOS secure-storage boundary.", [shell.platform]);
  }
  if (shell.platform === "android" && shell.identityOnboardingSurfaceManifest !== androidIdentityOnboarding) {
    fail("Android app-shell manifest must reference the Android identity onboarding surface.", [shell.platform]);
  }
  if (shell.platform === "ios" && shell.identityOnboardingSurfaceManifest !== iosIdentityOnboarding) {
    fail("iOS app-shell manifest must reference the iOS identity onboarding surface.", [shell.platform]);
  }
  if (shell.platform === "android" && shell.registrationIntentSurfaceManifest !== androidRegistrationIntent) {
    fail("Android app-shell manifest must reference the Android registration intent surface.", [shell.platform]);
  }
  if (shell.platform === "ios" && shell.registrationIntentSurfaceManifest !== iosRegistrationIntent) {
    fail("iOS app-shell manifest must reference the iOS registration intent surface.", [shell.platform]);
  }
  if (shell.platform === "android" && shell.registrationAuthContextSurfaceManifest !== androidRegistrationAuthContext) {
    fail("Android app-shell manifest must reference the Android registration auth context surface.", [shell.platform]);
  }
  if (shell.platform === "ios" && shell.registrationAuthContextSurfaceManifest !== iosRegistrationAuthContext) {
    fail("iOS app-shell manifest must reference the iOS registration auth context surface.", [shell.platform]);
  }
  if (shell.platform === "android" && shell.registrationTransportAdapterManifest !== androidRegistrationTransport) {
    fail("Android app-shell manifest must reference the Android registration transport adapter.", [shell.platform]);
  }
  if (shell.platform === "ios" && shell.registrationTransportAdapterManifest !== iosRegistrationTransport) {
    fail("iOS app-shell manifest must reference the iOS registration transport adapter.", [shell.platform]);
  }
  if (shell.platform === "android" && shell.protocolVectorRunner !== androidVectorRunner) {
    fail("Android app-shell manifest must reference the Android protocol vector runner.", [shell.platform]);
  }
  if (shell.platform === "ios" && shell.protocolVectorRunner !== iosVectorRunner) {
    fail("iOS app-shell manifest must reference the iOS protocol vector runner.", [shell.platform]);
  }
  if (shell.platform === "android" && shell.safetyVerificationSurfaceManifest !== androidSafetySurface) {
    fail("Android app-shell manifest must reference the Android safety verification surface.", [shell.platform]);
  }
  if (shell.platform === "ios" && shell.safetyVerificationSurfaceManifest !== iosSafetySurface) {
    fail("iOS app-shell manifest must reference the iOS safety verification surface.", [shell.platform]);
  }
  if (shell.platform === "android" && shell.callVerificationSurfaceManifest !== androidCallSurface) {
    fail("Android app-shell manifest must reference the Android call verification surface.", [shell.platform]);
  }
  if (shell.platform === "ios" && shell.callVerificationSurfaceManifest !== iosCallSurface) {
    fail("iOS app-shell manifest must reference the iOS call verification surface.", [shell.platform]);
  }
  if (shell.platform === "android" && shell.sessionShellSurfaceManifest !== androidSessionShell) {
    fail("Android app-shell manifest must reference the Android session shell surface.", [shell.platform]);
  }
  if (shell.platform === "ios" && shell.sessionShellSurfaceManifest !== iosSessionShell) {
    fail("iOS app-shell manifest must reference the iOS session shell surface.", [shell.platform]);
  }
  if (shell.platform === "android" && shell.contactWarningEntrySurfaceManifest !== androidContactWarningEntry) {
    fail("Android app-shell manifest must reference the Android contact-warning entry surface.", [shell.platform]);
  }
  if (shell.platform === "ios" && shell.contactWarningEntrySurfaceManifest !== iosContactWarningEntry) {
    fail("iOS app-shell manifest must reference the iOS contact-warning entry surface.", [shell.platform]);
  }
  if (shell.platform === "android" && shell.messageComposerSurfaceManifest !== androidMessageComposer) {
    fail("Android app-shell manifest must reference the Android message composer surface.", [shell.platform]);
  }
  if (shell.platform === "ios" && shell.messageComposerSurfaceManifest !== iosMessageComposer) {
    fail("iOS app-shell manifest must reference the iOS message composer surface.", [shell.platform]);
  }
  if (shell.platform === "android" && shell.attachmentSurfaceManifest !== androidAttachmentSurface) {
    fail("Android app-shell manifest must reference the Android attachment surface.", [shell.platform]);
  }
  if (shell.platform === "ios" && shell.attachmentSurfaceManifest !== iosAttachmentSurface) {
    fail("iOS app-shell manifest must reference the iOS attachment surface.", [shell.platform]);
  }
  if (shell.platform === "android" && shell.sessionDetailSurfaceManifest !== androidSessionDetail) {
    fail("Android app-shell manifest must reference the Android session detail surface.", [shell.platform]);
  }
  if (shell.platform === "ios" && shell.sessionDetailSurfaceManifest !== iosSessionDetail) {
    fail("iOS app-shell manifest must reference the iOS session detail surface.", [shell.platform]);
  }
}

for (const [platform, sourcePath, className] of [
  ["android", "native/android/app-shell/PhantomAppShell.kt", "PhantomAndroidAppShell"],
  ["ios", "native/ios/app-shell/PhantomAppShell.swift", "PhantomIosAppShell"],
]) {
  const source = readText(sourcePath);
  for (const marker of [
    className,
    "PhantomProtocolBoundary",
    "native_phase_a_protocol_compatible_app_shells",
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
    if (!source.includes(marker)) {
      fail("Native app-shell source marker is missing.", [`${platform}: ${marker}`]);
    }
  }
}

for (const [platform, sourcePath, className] of [
  ["android", "native/android/app-shell/PhantomProtocolVectorRunner.kt", "PhantomAndroidProtocolVectorRunner"],
  ["ios", "native/ios/app-shell/PhantomProtocolVectorRunner.swift", "PhantomIosProtocolVectorRunner"],
]) {
  const source = readText(sourcePath);
  for (const marker of [
    className,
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
    if (!source.includes(marker)) {
      fail("Native protocol vector runner source marker is missing.", [`${platform}: ${marker}`]);
    }
  }
}

for (const [platform, sourcePath, className] of [
  ["android", "native/android/app-shell/PhantomSecureStorageBoundary.kt", "PhantomAndroidSecureStoragePlan"],
  ["ios", "native/ios/app-shell/PhantomSecureStorageBoundary.swift", "PhantomIosSecureStoragePlan"],
]) {
  const source = readText(sourcePath);
  for (const marker of [
    className,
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
    if (!source.includes(marker)) {
      fail("Native secure-storage source marker is missing.", [`${platform}: ${marker}`]);
    }
  }
}

for (const [platform, sourcePath, className] of [
  ["android", "native/android/app-shell/PhantomIdentityOnboardingSurface.kt", "PhantomAndroidIdentityOnboardingSurface"],
  ["ios", "native/ios/app-shell/PhantomIdentityOnboardingSurface.swift", "PhantomIosIdentityOnboardingSurface"],
]) {
  const source = readText(sourcePath);
  for (const marker of [
    className,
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
    if (!source.includes(marker)) {
      fail("Native identity onboarding source marker is missing.", [`${platform}: ${marker}`]);
    }
  }
}

for (const [platform, sourcePath, className] of [
  ["android", "native/android/app-shell/PhantomRegistrationIntentSurface.kt", "PhantomAndroidRegistrationIntentSurface"],
  ["ios", "native/ios/app-shell/PhantomRegistrationIntentSurface.swift", "PhantomIosRegistrationIntentSurface"],
]) {
  const source = readText(sourcePath);
  for (const marker of [
    className,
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
    if (!source.includes(marker)) {
      fail("Native registration intent source marker is missing.", [`${platform}: ${marker}`]);
    }
  }
}

for (const [platform, sourcePath, className] of [
  ["android", "native/android/app-shell/PhantomRegistrationAuthContextSurface.kt", "PhantomAndroidRegistrationAuthContextSurface"],
  ["ios", "native/ios/app-shell/PhantomRegistrationAuthContextSurface.swift", "PhantomIosRegistrationAuthContextSurface"],
]) {
  const source = readText(sourcePath);
  for (const marker of [
    className,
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
    if (!source.includes(marker)) {
      fail("Native registration auth context source marker is missing.", [`${platform}: ${marker}`]);
    }
  }
}

for (const [platform, sourcePath, className] of [
  ["android", "native/android/app-shell/PhantomRegistrationTransportAdapter.kt", "PhantomAndroidRegistrationTransportAdapter"],
  ["ios", "native/ios/app-shell/PhantomRegistrationTransportAdapter.swift", "PhantomIosRegistrationTransportAdapter"],
]) {
  const source = readText(sourcePath);
  for (const marker of [
    className,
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
    if (!source.includes(marker)) {
      fail("Native registration transport source marker is missing.", [`${platform}: ${marker}`]);
    }
  }
}

for (const [platform, sourcePath, className] of [
  ["android", "native/android/app-shell/PhantomSafetyVerificationSurface.kt", "PhantomAndroidSafetyVerificationSurface"],
  ["ios", "native/ios/app-shell/PhantomSafetyVerificationSurface.swift", "PhantomIosSafetyVerificationSurface"],
]) {
  const source = readText(sourcePath);
  for (const marker of [
    className,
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
    if (!source.includes(marker)) {
      fail("Native safety verification source marker is missing.", [`${platform}: ${marker}`]);
    }
  }
}

for (const [platform, sourcePath, className] of [
  ["android", "native/android/app-shell/PhantomCallVerificationSurface.kt", "PhantomAndroidCallVerificationSurface"],
  ["ios", "native/ios/app-shell/PhantomCallVerificationSurface.swift", "PhantomIosCallVerificationSurface"],
]) {
  const source = readText(sourcePath);
  for (const marker of [
    className,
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
    if (!source.includes(marker)) {
      fail("Native call verification source marker is missing.", [`${platform}: ${marker}`]);
    }
  }
}

for (const [platform, sourcePath, className] of [
  ["android", "native/android/app-shell/PhantomSessionShellSurface.kt", "PhantomAndroidSessionShellSurface"],
  ["ios", "native/ios/app-shell/PhantomSessionShellSurface.swift", "PhantomIosSessionShellSurface"],
]) {
  const source = readText(sourcePath);
  for (const marker of [
    className,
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
    if (!source.includes(marker)) {
      fail("Native session shell source marker is missing.", [`${platform}: ${marker}`]);
    }
  }
}

for (const [platform, sourcePath, className] of [
  ["android", "native/android/app-shell/PhantomContactWarningEntrySurface.kt", "PhantomAndroidContactWarningEntrySurface"],
  ["ios", "native/ios/app-shell/PhantomContactWarningEntrySurface.swift", "PhantomIosContactWarningEntrySurface"],
]) {
  const source = readText(sourcePath);
  for (const marker of [
    className,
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
    if (!source.includes(marker)) {
      fail("Native contact-warning entry source marker is missing.", [`${platform}: ${marker}`]);
    }
  }
}

for (const [platform, sourcePath, className] of [
  ["android", "native/android/app-shell/PhantomMessageComposerSurface.kt", "PhantomAndroidMessageComposerSurface"],
  ["ios", "native/ios/app-shell/PhantomMessageComposerSurface.swift", "PhantomIosMessageComposerSurface"],
]) {
  const source = readText(sourcePath);
  for (const marker of [
    className,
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
    if (!source.includes(marker)) {
      fail("Native message composer source marker is missing.", [`${platform}: ${marker}`]);
    }
  }
}

for (const [platform, sourcePath, className] of [
  ["android", "native/android/app-shell/PhantomAttachmentSurface.kt", "PhantomAndroidAttachmentSurface"],
  ["ios", "native/ios/app-shell/PhantomAttachmentSurface.swift", "PhantomIosAttachmentSurface"],
]) {
  const source = readText(sourcePath);
  for (const marker of [
    className,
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
    if (!source.includes(marker)) {
      fail("Native attachment source marker is missing.", [`${platform}: ${marker}`]);
    }
  }
}

for (const [platform, sourcePath, className] of [
  ["android", "native/android/app-shell/PhantomSessionDetailSurface.kt", "PhantomAndroidSessionDetailSurface"],
  ["ios", "native/ios/app-shell/PhantomSessionDetailSurface.swift", "PhantomIosSessionDetailSurface"],
]) {
  const source = readText(sourcePath);
  for (const marker of [
    className,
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
    if (!source.includes(marker)) {
      fail("Native session detail source marker is missing.", [`${platform}: ${marker}`]);
    }
  }
}

console.log("Native Phase A readiness check passed.");
