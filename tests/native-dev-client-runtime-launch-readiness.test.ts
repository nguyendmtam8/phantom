import assert from "node:assert/strict";
import { test } from "node:test";

import type {
  NativeDevClientBuildEvidenceReviewState,
} from "../apps/mobile/src/features/native-dev-client-build-evidence-review.ts";
import {
  deriveNativeDevClientRuntimeLaunchReadiness,
  nativeDevClientRuntimeLaunchReadinessSummary,
} from "../apps/mobile/src/features/native-dev-client-runtime-launch-readiness.ts";

const readyBuildEvidenceReview: NativeDevClientBuildEvidenceReviewState = Object.freeze({
  localOnly: true,
  evidenceReviewLoaded: true,
  easBuildPlanReady: true,
  androidEvidenceRow: Object.freeze({
    platform: "android",
    expectedArtifact: "development-apk",
    commandRef: "eas build -p android --profile development",
    requiredMetadataRefs: Object.freeze(["android_build_metadata_hash_ref_required"]),
    buildMetadataHashRefRequired: true,
    signedArtifactMetadataRequired: true,
    developmentProfileMatchRequired: true,
    appIdentifierMatchRequired: true,
    productionChannelRejected: true,
    artifactImportEnabled: false,
    artifactPathPersisted: false,
    buildLogImportEnabled: false,
    buildLogUploadEnabled: false,
    deviceInstallEnabled: false,
    devClientLaunchEnabled: false,
    qrCodeLaunchEnabled: false,
    nativeRuntimeEnabled: false,
  }),
  iosEvidenceRow: Object.freeze({
    platform: "ios",
    expectedArtifact: "development-ipa",
    commandRef: "eas build -p ios --profile development",
    requiredMetadataRefs: Object.freeze(["ios_build_metadata_hash_ref_required"]),
    buildMetadataHashRefRequired: true,
    signedArtifactMetadataRequired: true,
    developmentProfileMatchRequired: true,
    appIdentifierMatchRequired: true,
    productionChannelRejected: true,
    artifactImportEnabled: false,
    artifactPathPersisted: false,
    buildLogImportEnabled: false,
    buildLogUploadEnabled: false,
    deviceInstallEnabled: false,
    devClientLaunchEnabled: false,
    qrCodeLaunchEnabled: false,
    nativeRuntimeEnabled: false,
  }),
  allowsBuildEvidenceReview: true,
  allowsArtifactImport: false,
  allowsBuildLogImport: false,
  allowsBuildLogUpload: false,
  allowsDeviceInstall: false,
  allowsDevClientLaunch: false,
  allowsQrCodeLaunch: false,
  allowsEasBuildCommandExecution: false,
  commandCopyEnabled: false,
  packageMutationEnabled: false,
  expoDevClientDependencyInstalled: false,
  easBuildScriptEnabled: false,
  devClientStartScriptEnabled: false,
  nativeBuildStarted: false,
  nativeRuntimeEnabled: false,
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

test("native dev-client runtime launch readiness blocks until build evidence review is ready", () => {
  const blockedReview: NativeDevClientBuildEvidenceReviewState = {
    ...readyBuildEvidenceReview,
    allowsBuildEvidenceReview: false,
    blockers: Object.freeze(["native_dev_client_eas_build_plan_not_ready"]),
  };
  const readiness = deriveNativeDevClientRuntimeLaunchReadiness(blockedReview);

  assert.equal(readiness.allowsRuntimeLaunchReadinessReview, false);
  assert.equal(readiness.allowsAppInstall, false);
  assert.equal(readiness.allowsMetroDevServerStart, false);
  assert.equal(readiness.allowsDevClientLaunch, false);
  assert.equal(readiness.allowsQrCodeLaunch, false);
  assert.equal(readiness.allowsManualUrlLaunch, false);
  assert.equal(readiness.allowsNativeRuntime, false);
  assert.equal(readiness.allowsNetworkAccess, false);
  assert.equal(readiness.allowsMessageTransport, false);
  assert.equal(readiness.allowsCallTransport, false);
  assert.equal(readiness.allowsTokenIssuance, false);
  assert.equal(readiness.allowsMediaCapture, false);
  assert.equal(readiness.blockers.includes("native_dev_client_build_evidence_review_not_ready"), true);
  assert.match(nativeDevClientRuntimeLaunchReadinessSummary(readiness), /Install and launch remain disabled/);
});

test("native dev-client runtime launch readiness exposes local launch refs only", () => {
  const readiness = deriveNativeDevClientRuntimeLaunchReadiness(readyBuildEvidenceReview);

  assert.equal(readiness.localOnly, true);
  assert.equal(readiness.buildEvidenceReviewReady, true);
  assert.equal(readiness.allowsRuntimeLaunchReadinessReview, true);
  assert.equal(readiness.androidLaunchReadiness.launchSurface, "android_dev_client_launcher");
  assert.equal(readiness.iosLaunchReadiness.launchSurface, "ios_dev_client_launcher");
  assert.equal(readiness.androidLaunchReadiness.requiredReviewRefs.includes("android_metro_dev_server_url_review_required"), true);
  assert.equal(readiness.iosLaunchReadiness.requiredReviewRefs.includes("ios_metro_dev_server_url_review_required"), true);
  assert.equal(readiness.androidLaunchReadiness.installedDevelopmentBuildRequired, true);
  assert.equal(readiness.iosLaunchReadiness.installedDevelopmentBuildRequired, true);
  assert.equal(readiness.androidLaunchReadiness.metroDevServerUrlReviewRequired, true);
  assert.equal(readiness.iosLaunchReadiness.metroDevServerUrlReviewRequired, true);
  assert.equal(readiness.androidLaunchReadiness.launchBlockedUntilRuntimeEnablement, true);
  assert.equal(readiness.iosLaunchReadiness.launchBlockedUntilRuntimeEnablement, true);
  assert.equal(readiness.androidLaunchReadiness.appInstallEnabled, false);
  assert.equal(readiness.iosLaunchReadiness.appInstallEnabled, false);
  assert.equal(readiness.androidLaunchReadiness.metroDevServerStartEnabled, false);
  assert.equal(readiness.iosLaunchReadiness.metroDevServerStartEnabled, false);
  assert.equal(readiness.androidLaunchReadiness.devClientLaunchEnabled, false);
  assert.equal(readiness.iosLaunchReadiness.devClientLaunchEnabled, false);
  assert.equal(readiness.androidLaunchReadiness.qrCodeLaunchEnabled, false);
  assert.equal(readiness.iosLaunchReadiness.qrCodeLaunchEnabled, false);
  assert.equal(readiness.androidLaunchReadiness.manualUrlLaunchEnabled, false);
  assert.equal(readiness.iosLaunchReadiness.manualUrlLaunchEnabled, false);
  assert.equal(readiness.androidLaunchReadiness.nativeRuntimeEnabled, false);
  assert.equal(readiness.iosLaunchReadiness.nativeRuntimeEnabled, false);
  assert.equal(readiness.persistentEvidenceEnabled, false);
  assert.equal(readiness.diagnosticsExportEnabled, false);
  assert.equal(readiness.productionReady, false);
  assert.deepEqual(readiness.blockers, []);
  assert.match(nativeDevClientRuntimeLaunchReadinessSummary(readiness), /local review only/);
});
