import assert from "node:assert/strict";
import { test } from "node:test";

import {
  deriveNativeAndroidDevelopmentBuildPreflight,
} from "../apps/mobile/src/features/native-android-development-build-preflight.ts";
import {
  deriveNativeAndroidEasBuildHandoff,
} from "../apps/mobile/src/features/native-android-eas-build-handoff.ts";
import {
  deriveNativeAndroidBuildEvidenceTemplate,
  nativeAndroidBuildEvidenceTemplateSummary,
} from "../apps/mobile/src/features/native-android-build-evidence-template.ts";
import {
  deriveNativeDevClientEasBuildPlan,
} from "../apps/mobile/src/features/native-dev-client-eas-build-plan.ts";
import type { NativeDevClientBuildGateState } from "../apps/mobile/src/features/native-dev-client-build-gate.ts";
import type { NativeAndroidEasBuildHandoffState } from "../apps/mobile/src/features/native-android-eas-build-handoff.ts";

const readyBuildGate: NativeDevClientBuildGateState = Object.freeze({
  localOnly: true,
  devClientPlanReady: true,
  androidDevelopmentProfileReady: true,
  iosDevelopmentProfileReady: true,
  secureStorageProofReady: true,
  localAuthProofReady: true,
  mediaPermissionProofReady: true,
  protocolVectorProofReady: true,
  nativeProofReviewReady: true,
  allowsDevelopmentClientBuildPlanning: true,
  allowsDevelopmentClientBuildStart: false,
  expoDevClientDependencyInstalled: false,
  easBuildScriptEnabled: false,
  devClientStartScriptEnabled: false,
  nativeBuildStarted: false,
  nativeCodeExecutionEnabled: false,
  nativeRegistrationEnabled: false,
  tokenIssuanceEnabled: false,
  privateKeyMaterialAccessible: false,
  nativePermissionPromptEnabled: false,
  localAuthPromptEnabled: false,
  secureStorageSecretWriteEnabled: false,
  persistentEvidenceEnabled: false,
  diagnosticsExportEnabled: false,
  networkEnabled: false,
  mediaCaptureEnabled: false,
  productionReady: false,
  blockers: Object.freeze([]),
});

const readyHandoff = deriveNativeAndroidEasBuildHandoff(
  deriveNativeAndroidDevelopmentBuildPreflight(deriveNativeDevClientEasBuildPlan(readyBuildGate)),
);

test("native Android build evidence template blocks until handoff is ready", () => {
  const blockedHandoff: NativeAndroidEasBuildHandoffState = {
    ...readyHandoff,
    allowsHandoffReview: false,
    blockers: Object.freeze(["android_eas_handoff_runtime_gate_open"]),
  };
  const evidenceTemplate = deriveNativeAndroidBuildEvidenceTemplate(blockedHandoff);

  assert.equal(evidenceTemplate.allowsEvidenceTemplateReview, false);
  assert.equal(evidenceTemplate.artifactImportEnabled, false);
  assert.equal(evidenceTemplate.artifactDownloadUrlAllowed, false);
  assert.equal(evidenceTemplate.buildLogImportEnabled, false);
  assert.equal(evidenceTemplate.deviceInstallEnabled, false);
  assert.equal(evidenceTemplate.devClientLaunchEnabled, false);
  assert.equal(evidenceTemplate.nativeRuntimeEnabled, false);
  assert.equal(evidenceTemplate.networkEnabled, false);
  assert.equal(evidenceTemplate.tokenIssuanceEnabled, false);
  assert.equal(evidenceTemplate.mediaCaptureEnabled, false);
  assert.equal(evidenceTemplate.productionReady, false);
  assert.equal(evidenceTemplate.blockers.includes("android_eas_handoff_not_ready"), true);
  assert.match(nativeAndroidBuildEvidenceTemplateSummary(evidenceTemplate), /APK artifacts, URLs, logs/);
});

test("native Android build evidence template exposes metadata refs only", () => {
  const evidenceTemplate = deriveNativeAndroidBuildEvidenceTemplate(readyHandoff);

  assert.equal(evidenceTemplate.localOnly, true);
  assert.equal(evidenceTemplate.metadataOnly, true);
  assert.equal(evidenceTemplate.postBuildReviewOnly, true);
  assert.equal(evidenceTemplate.platform, "android");
  assert.equal(evidenceTemplate.targetArtifact, "development-apk");
  assert.equal(evidenceTemplate.buildType, "apk");
  assert.equal(evidenceTemplate.profile, "development");
  assert.equal(evidenceTemplate.channel, "development");
  assert.equal(evidenceTemplate.applicationId, "space.aeternia.phantom");
  assert.equal(evidenceTemplate.handoffReady, true);
  assert.equal(evidenceTemplate.allowsEvidenceTemplateReview, true);
  assert.equal(evidenceTemplate.evidenceTemplateCommand, "npm run prepare:native-android-build-evidence-template");
  assert.equal(evidenceTemplate.evidenceTemplateGateCommand, "npm run check:native-android-build-evidence-template");
  assert.equal(evidenceTemplate.requiredChecks.includes("npm run check:native-android-build-evidence-template"), true);
  assert.equal(evidenceTemplate.requiredMetadataRefs.includes("android_artifact_metadata_hash_ref"), true);
  assert.equal(evidenceTemplate.forbiddenEvidenceFields.includes("downloadUrl"), true);
  assert.equal(evidenceTemplate.forbiddenEvidenceFields.includes("privateKey"), true);
  assert.equal(evidenceTemplate.externalCloudUploadApprovalRequired, true);
  assert.equal(evidenceTemplate.explicitOperatorApprovalRequired, true);
  assert.equal(evidenceTemplate.artifactImportEnabled, false);
  assert.equal(evidenceTemplate.artifactPathPersisted, false);
  assert.equal(evidenceTemplate.artifactDownloadUrlAllowed, false);
  assert.equal(evidenceTemplate.buildLogUploadEnabled, false);
  assert.deepEqual(evidenceTemplate.blockers, []);
  assert.match(nativeAndroidBuildEvidenceTemplateSummary(evidenceTemplate), /post-build metadata review only/);
});

test("native Android build evidence template fails closed if handoff gates open", () => {
  const unsafeHandoff = {
    ...readyHandoff,
    sourceUploadFromAppEnabled: true,
  } as unknown as NativeAndroidEasBuildHandoffState;
  const evidenceTemplate = deriveNativeAndroidBuildEvidenceTemplate(unsafeHandoff);

  assert.equal(evidenceTemplate.allowsEvidenceTemplateReview, false);
  assert.equal(evidenceTemplate.artifactImportEnabled, false);
  assert.equal(evidenceTemplate.networkEnabled, false);
  assert.equal(evidenceTemplate.blockers.includes("android_build_evidence_template_runtime_gate_open"), true);
});
