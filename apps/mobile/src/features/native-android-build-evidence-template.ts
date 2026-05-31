import type { NativeAndroidEasBuildHandoffState } from "./native-android-eas-build-handoff";

export type NativeAndroidBuildEvidenceTemplateState = {
  localOnly: true;
  metadataOnly: true;
  postBuildReviewOnly: true;
  platform: "android";
  targetArtifact: "development-apk";
  buildType: "apk";
  profile: "development";
  channel: "development";
  applicationId: "space.aeternia.phantom";
  handoffReady: boolean;
  allowsEvidenceTemplateReview: boolean;
  evidenceTemplateCommand: "npm run prepare:native-android-build-evidence-template";
  evidenceTemplateGateCommand: "npm run check:native-android-build-evidence-template";
  requiredChecks: readonly string[];
  requiredMetadataRefs: readonly string[];
  forbiddenEvidenceFields: readonly string[];
  externalCloudUploadApprovalRequired: true;
  explicitOperatorApprovalRequired: true;
  artifactImportEnabled: false;
  artifactPathPersisted: false;
  artifactDownloadUrlAllowed: false;
  buildLogImportEnabled: false;
  buildLogUploadEnabled: false;
  deviceInstallEnabled: false;
  devClientLaunchEnabled: false;
  nativeRuntimeEnabled: false;
  nativeRegistrationEnabled: false;
  tokenIssuanceEnabled: false;
  privateKeyMaterialAccessible: false;
  secureStorageSecretWriteEnabled: false;
  persistentEvidenceEnabled: false;
  diagnosticsExportEnabled: false;
  networkEnabled: false;
  mediaCaptureEnabled: false;
  productionReady: false;
  blockers: readonly string[];
};

const requiredChecks = Object.freeze([
  "npm run verify",
  "npm run check:native-android-development-build-readiness",
  "npm run check:native-android-eas-upload-hygiene",
  "npm run check:native-android-eas-build-handoff",
  "npm run check:native-android-build-evidence-template",
  "npm --prefix apps/mobile audit --omit=dev",
]);

const requiredMetadataRefs = Object.freeze([
  "eas_build_id_ref",
  "eas_project_id_ref",
  "android_artifact_metadata_hash_ref",
  "android_signed_artifact_metadata_ref",
  "android_development_profile_match_ref",
  "android_application_id_match_ref",
  "android_no_production_channel_ref",
  "android_runtime_gates_closed_ref",
]);

const forbiddenEvidenceFields = Object.freeze([
  "artifactPath",
  "apkPath",
  "aabPath",
  "localFilePath",
  "downloadUrl",
  "artifactUrl",
  "buildLog",
  "rawBuildLog",
  "keystore",
  "signingKey",
  "privateKey",
  "token",
  "secret",
  "env",
  "credential",
  "googleServicesJson",
  "firebaseConfig",
]);

export function deriveNativeAndroidBuildEvidenceTemplate(
  handoff: NativeAndroidEasBuildHandoffState,
): NativeAndroidBuildEvidenceTemplateState {
  const runtimeGatesClosed =
    !handoff.allowsEasCommandExecution
    && !handoff.commandCopyEnabled
    && !handoff.packageScriptEnabled
    && !handoff.sourceUploadFromAppEnabled
    && !handoff.projectBindingFromAppEnabled
    && !handoff.cloudBuildFromAppEnabled
    && !handoff.localBuildExecutionEnabled
    && !handoff.appInstallEnabled
    && !handoff.devClientLaunchEnabled
    && !handoff.nativeRuntimeEnabled
    && !handoff.nativeRegistrationEnabled
    && !handoff.tokenIssuanceEnabled
    && !handoff.privateKeyMaterialAccessible
    && !handoff.secureStorageSecretWriteEnabled
    && !handoff.persistentEvidenceEnabled
    && !handoff.diagnosticsExportEnabled
    && !handoff.networkEnabled
    && !handoff.mediaCaptureEnabled
    && !handoff.productionReady;
  const blockers = [
    !handoff.allowsHandoffReview ? "android_eas_handoff_not_ready" : null,
    runtimeGatesClosed ? null : "android_build_evidence_template_runtime_gate_open",
  ].filter((blocker): blocker is string => blocker != null);

  return Object.freeze({
    localOnly: true,
    metadataOnly: true,
    postBuildReviewOnly: true,
    platform: "android",
    targetArtifact: "development-apk",
    buildType: "apk",
    profile: "development",
    channel: "development",
    applicationId: "space.aeternia.phantom",
    handoffReady: handoff.allowsHandoffReview,
    allowsEvidenceTemplateReview: blockers.length === 0,
    evidenceTemplateCommand: "npm run prepare:native-android-build-evidence-template",
    evidenceTemplateGateCommand: "npm run check:native-android-build-evidence-template",
    requiredChecks,
    requiredMetadataRefs,
    forbiddenEvidenceFields,
    externalCloudUploadApprovalRequired: true,
    explicitOperatorApprovalRequired: true,
    artifactImportEnabled: false,
    artifactPathPersisted: false,
    artifactDownloadUrlAllowed: false,
    buildLogImportEnabled: false,
    buildLogUploadEnabled: false,
    deviceInstallEnabled: false,
    devClientLaunchEnabled: false,
    nativeRuntimeEnabled: false,
    nativeRegistrationEnabled: false,
    tokenIssuanceEnabled: false,
    privateKeyMaterialAccessible: false,
    secureStorageSecretWriteEnabled: false,
    persistentEvidenceEnabled: false,
    diagnosticsExportEnabled: false,
    networkEnabled: false,
    mediaCaptureEnabled: false,
    productionReady: false,
    blockers: Object.freeze(blockers),
  });
}

export function nativeAndroidBuildEvidenceTemplateSummary(
  evidenceTemplate: NativeAndroidBuildEvidenceTemplateState,
): string {
  if (!evidenceTemplate.allowsEvidenceTemplateReview) {
    return `Android build evidence template review is blocked: ${evidenceTemplate.blockers.join(", ")}. APK artifacts, URLs, logs, installs, launch, runtime, network, tokens, media, and production remain disabled.`;
  }

  return "Android build evidence template is ready for post-build metadata review only; APK artifacts, download URLs, build logs, installs, dev-client launch, native runtime, network, tokens, media capture, and production remain disabled.";
}
