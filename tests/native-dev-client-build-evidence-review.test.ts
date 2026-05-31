import assert from "node:assert/strict";
import { test } from "node:test";

import {
  deriveNativeDevClientBuildEvidenceReview,
  nativeDevClientBuildEvidenceReviewSummary,
} from "../apps/mobile/src/features/native-dev-client-build-evidence-review.ts";
import type {
  NativeDevClientEasBuildPlanState,
} from "../apps/mobile/src/features/native-dev-client-eas-build-plan.ts";

const readyEasBuildPlan: NativeDevClientEasBuildPlanState = Object.freeze({
  localOnly: true,
  easConfigPath: "apps/mobile/eas.json",
  easProfileName: "development",
  appVersionSource: "remote",
  developmentClientProfileRequired: true,
  androidCommandPlan: Object.freeze({
    platform: "android",
    command: "eas build -p android --profile development",
    profile: "development",
    expectedArtifact: "development-apk",
    requiresManualSigningReview: false,
    commandExecutionEnabled: false,
    commandCopyEnabled: false,
    localBuildExecutionEnabled: false,
    cloudBuildExecutionEnabled: false,
    submitEnabled: false,
    installStepEnabled: false,
    nativeRuntimeEnabled: false,
  }),
  iosCommandPlan: Object.freeze({
    platform: "ios",
    command: "eas build -p ios --profile development",
    profile: "development",
    expectedArtifact: "development-ipa",
    requiresManualSigningReview: true,
    commandExecutionEnabled: false,
    commandCopyEnabled: false,
    localBuildExecutionEnabled: false,
    cloudBuildExecutionEnabled: false,
    submitEnabled: false,
    installStepEnabled: false,
    nativeRuntimeEnabled: false,
  }),
  prerequisites: Object.freeze(["native_dev_client_build_gate_ready"]),
  buildGateReady: true,
  allowsEasBuildPlanning: true,
  allowsEasBuildCommandExecution: false,
  commandCopyEnabled: false,
  packageMutationEnabled: false,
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

test("native dev-client build evidence review blocks until EAS build plan is ready", () => {
  const blockedPlan: NativeDevClientEasBuildPlanState = {
    ...readyEasBuildPlan,
    buildGateReady: false,
    allowsEasBuildPlanning: false,
    blockers: Object.freeze(["native_dev_client_build_gate_not_ready"]),
  };
  const review = deriveNativeDevClientBuildEvidenceReview(blockedPlan);

  assert.equal(review.allowsBuildEvidenceReview, false);
  assert.equal(review.allowsArtifactImport, false);
  assert.equal(review.allowsBuildLogImport, false);
  assert.equal(review.allowsBuildLogUpload, false);
  assert.equal(review.allowsDeviceInstall, false);
  assert.equal(review.allowsDevClientLaunch, false);
  assert.equal(review.allowsQrCodeLaunch, false);
  assert.equal(review.nativeRuntimeEnabled, false);
  assert.equal(review.nativeCodeExecutionEnabled, false);
  assert.equal(review.nativeRegistrationEnabled, false);
  assert.equal(review.tokenIssuanceEnabled, false);
  assert.equal(review.networkEnabled, false);
  assert.equal(review.mediaCaptureEnabled, false);
  assert.equal(review.productionReady, false);
  assert.equal(review.blockers.includes("native_dev_client_eas_build_plan_not_ready"), true);
  assert.match(nativeDevClientBuildEvidenceReviewSummary(review), /Artifact import and launch remain disabled/);
});

test("native dev-client build evidence review exposes local metadata rows only", () => {
  const review = deriveNativeDevClientBuildEvidenceReview(readyEasBuildPlan);

  assert.equal(review.evidenceReviewLoaded, true);
  assert.equal(review.easBuildPlanReady, true);
  assert.equal(review.allowsBuildEvidenceReview, true);
  assert.equal(review.androidEvidenceRow.expectedArtifact, "development-apk");
  assert.equal(review.iosEvidenceRow.expectedArtifact, "development-ipa");
  assert.equal(review.androidEvidenceRow.commandRef, "eas build -p android --profile development");
  assert.equal(review.iosEvidenceRow.commandRef, "eas build -p ios --profile development");
  assert.equal(review.androidEvidenceRow.requiredMetadataRefs.includes("android_build_metadata_hash_ref_required"), true);
  assert.equal(review.iosEvidenceRow.requiredMetadataRefs.includes("ios_build_metadata_hash_ref_required"), true);
  assert.equal(review.androidEvidenceRow.signedArtifactMetadataRequired, true);
  assert.equal(review.iosEvidenceRow.signedArtifactMetadataRequired, true);
  assert.equal(review.androidEvidenceRow.developmentProfileMatchRequired, true);
  assert.equal(review.iosEvidenceRow.developmentProfileMatchRequired, true);
  assert.equal(review.androidEvidenceRow.appIdentifierMatchRequired, true);
  assert.equal(review.iosEvidenceRow.appIdentifierMatchRequired, true);
  assert.equal(review.androidEvidenceRow.productionChannelRejected, true);
  assert.equal(review.iosEvidenceRow.productionChannelRejected, true);
  assert.equal(review.androidEvidenceRow.artifactImportEnabled, false);
  assert.equal(review.iosEvidenceRow.artifactImportEnabled, false);
  assert.equal(review.androidEvidenceRow.buildLogImportEnabled, false);
  assert.equal(review.iosEvidenceRow.buildLogImportEnabled, false);
  assert.equal(review.androidEvidenceRow.deviceInstallEnabled, false);
  assert.equal(review.iosEvidenceRow.deviceInstallEnabled, false);
  assert.equal(review.androidEvidenceRow.devClientLaunchEnabled, false);
  assert.equal(review.iosEvidenceRow.devClientLaunchEnabled, false);
  assert.equal(review.androidEvidenceRow.nativeRuntimeEnabled, false);
  assert.equal(review.iosEvidenceRow.nativeRuntimeEnabled, false);
  assert.equal(review.persistentEvidenceEnabled, false);
  assert.equal(review.diagnosticsExportEnabled, false);
  assert.deepEqual(review.blockers, []);
  assert.match(nativeDevClientBuildEvidenceReviewSummary(review), /local metadata review only/);
});
