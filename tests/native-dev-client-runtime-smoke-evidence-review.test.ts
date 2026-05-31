import assert from "node:assert/strict";
import { test } from "node:test";

import type {
  NativeDevClientRuntimeLaunchReadinessState,
} from "../apps/mobile/src/features/native-dev-client-runtime-launch-readiness.ts";
import {
  deriveNativeDevClientRuntimeSmokeReadiness,
} from "../apps/mobile/src/features/native-dev-client-runtime-smoke-readiness.ts";
import type {
  NativeDevClientRuntimeSmokeReadinessState,
} from "../apps/mobile/src/features/native-dev-client-runtime-smoke-readiness.ts";
import {
  deriveNativeDevClientRuntimeSmokeEvidenceReview,
  nativeDevClientRuntimeSmokeEvidenceReviewSummary,
} from "../apps/mobile/src/features/native-dev-client-runtime-smoke-evidence-review.ts";

const readyLaunchReadiness: NativeDevClientRuntimeLaunchReadinessState = Object.freeze({
  localOnly: true,
  buildEvidenceReviewReady: true,
  androidLaunchReadiness: Object.freeze({
    platform: "android",
    launchSurface: "android_dev_client_launcher",
    requiredReviewRefs: Object.freeze(["android_metro_dev_server_url_review_required"]),
    installedDevelopmentBuildRequired: true,
    metroDevServerUrlReviewRequired: true,
    qrLaunchReviewRequired: true,
    manualUrlLaunchReviewRequired: true,
    launchBlockedUntilRuntimeEnablement: true,
    appInstallEnabled: false,
    metroDevServerStartEnabled: false,
    devClientLaunchEnabled: false,
    qrCodeLaunchEnabled: false,
    manualUrlLaunchEnabled: false,
    nativeRuntimeEnabled: false,
    networkEnabled: false,
  }),
  iosLaunchReadiness: Object.freeze({
    platform: "ios",
    launchSurface: "ios_dev_client_launcher",
    requiredReviewRefs: Object.freeze(["ios_metro_dev_server_url_review_required"]),
    installedDevelopmentBuildRequired: true,
    metroDevServerUrlReviewRequired: true,
    qrLaunchReviewRequired: true,
    manualUrlLaunchReviewRequired: true,
    launchBlockedUntilRuntimeEnablement: true,
    appInstallEnabled: false,
    metroDevServerStartEnabled: false,
    devClientLaunchEnabled: false,
    qrCodeLaunchEnabled: false,
    manualUrlLaunchEnabled: false,
    nativeRuntimeEnabled: false,
    networkEnabled: false,
  }),
  allowsRuntimeLaunchReadinessReview: true,
  allowsAppInstall: false,
  allowsMetroDevServerStart: false,
  allowsDevClientLaunch: false,
  allowsQrCodeLaunch: false,
  allowsManualUrlLaunch: false,
  allowsNativeRuntime: false,
  allowsNetworkAccess: false,
  allowsMessageTransport: false,
  allowsCallTransport: false,
  allowsTokenIssuance: false,
  allowsPrivateKeyMaterialAccess: false,
  allowsMediaCapture: false,
  commandCopyEnabled: false,
  packageMutationEnabled: false,
  expoDevClientDependencyInstalled: false,
  easBuildScriptEnabled: false,
  devClientStartScriptEnabled: false,
  nativeBuildStarted: false,
  nativeRegistrationEnabled: false,
  nativePermissionPromptEnabled: false,
  localAuthPromptEnabled: false,
  secureStorageSecretWriteEnabled: false,
  persistentEvidenceEnabled: false,
  diagnosticsExportEnabled: false,
  productionReady: false,
  blockers: Object.freeze([]),
});

const readySmokeReadiness = deriveNativeDevClientRuntimeSmokeReadiness(readyLaunchReadiness);

test("native dev-client runtime smoke evidence review blocks until smoke readiness is ready", () => {
  const blockedSmokeReadiness: NativeDevClientRuntimeSmokeReadinessState = {
    ...readySmokeReadiness,
    allowsRuntimeSmokeReadinessReview: false,
    blockers: Object.freeze(["native_dev_client_runtime_launch_readiness_not_ready"]),
  };
  const review = deriveNativeDevClientRuntimeSmokeEvidenceReview(blockedSmokeReadiness);

  assert.equal(review.allowsRuntimeSmokeEvidenceReview, false);
  assert.equal(review.allowsRuntimeSmokeEvidenceCollection, false);
  assert.equal(review.allowsSmokeEvidencePersistence, false);
  assert.equal(review.allowsScreenshotCapture, false);
  assert.equal(review.allowsDeviceLogRead, false);
  assert.equal(review.allowsCrashReportRead, false);
  assert.equal(review.allowsRouteOutcomeImport, false);
  assert.equal(review.allowsBlockerOutcomeImport, false);
  assert.equal(review.allowsProtocolVectorOutcomeImport, false);
  assert.equal(review.allowsAppInstall, false);
  assert.equal(review.allowsDevClientLaunch, false);
  assert.equal(review.allowsNativeRuntime, false);
  assert.equal(review.allowsNetworkAccess, false);
  assert.equal(review.allowsTokenIssuance, false);
  assert.equal(review.blockers.includes("native_dev_client_runtime_smoke_readiness_not_ready"), true);
  assert.match(nativeDevClientRuntimeSmokeEvidenceReviewSummary(review), /Evidence collection remains disabled/);
});

test("native dev-client runtime smoke evidence review exposes local evidence schema only", () => {
  const review = deriveNativeDevClientRuntimeSmokeEvidenceReview(readySmokeReadiness);

  assert.equal(review.localOnly, true);
  assert.equal(review.runtimeSmokeReadinessReady, true);
  assert.equal(review.allowsRuntimeSmokeEvidenceReview, true);
  assert.equal(review.androidEvidenceReview.evidenceSurface, "android_dev_client_runtime_smoke_evidence");
  assert.equal(review.iosEvidenceReview.evidenceSurface, "ios_dev_client_runtime_smoke_evidence");
  assert.equal(review.androidEvidenceReview.requiredEvidenceRefs.includes("android_root_route_smoke_evidence_ref_required"), true);
  assert.equal(review.iosEvidenceReview.requiredEvidenceRefs.includes("ios_security_gate_smoke_evidence_ref_required"), true);
  assert.equal(review.androidEvidenceReview.redactionRefs.includes("metadata_only_smoke_evidence_required"), true);
  assert.equal(review.androidEvidenceReview.redactionRefs.includes("telegram_auth_artifact_rejected"), true);
  assert.equal(review.androidEvidenceReview.routeOutcomeReviewRequired, true);
  assert.equal(review.iosEvidenceReview.blockerOutcomeReviewRequired, true);
  assert.equal(review.androidEvidenceReview.protocolBoundaryOutcomeReviewRequired, true);
  assert.equal(review.iosEvidenceReview.redactionReviewRequired, true);
  assert.equal(review.androidEvidenceReview.metadataOnlyEvidenceRequired, true);
  assert.equal(review.androidEvidenceReview.rawIdentifierRejected, true);
  assert.equal(review.androidEvidenceReview.telegramAuthArtifactRejected, true);
  assert.equal(review.androidEvidenceReview.privateKeyMaterialRejected, true);
  assert.equal(review.androidEvidenceReview.evidenceCollectionEnabled, false);
  assert.equal(review.iosEvidenceReview.evidencePersistenceEnabled, false);
  assert.equal(review.androidEvidenceReview.screenshotCaptureEnabled, false);
  assert.equal(review.iosEvidenceReview.deviceLogReadEnabled, false);
  assert.equal(review.androidEvidenceReview.crashReportReadEnabled, false);
  assert.equal(review.androidEvidenceReview.routeOutcomeImportEnabled, false);
  assert.equal(review.iosEvidenceReview.protocolVectorOutcomeImportEnabled, false);
  assert.deepEqual(review.blockers, []);
  assert.match(nativeDevClientRuntimeSmokeEvidenceReviewSummary(review), /local schema review only/);
});

test("native dev-client runtime smoke evidence review fails closed if smoke execution opens", () => {
  const unsafeSmokeReadiness = {
    ...readySmokeReadiness,
    allowsRuntimeSmokeExecution: true,
  } as unknown as NativeDevClientRuntimeSmokeReadinessState;
  const review = deriveNativeDevClientRuntimeSmokeEvidenceReview(unsafeSmokeReadiness);

  assert.equal(review.allowsRuntimeSmokeEvidenceReview, false);
  assert.equal(review.allowsRuntimeSmokeEvidenceCollection, false);
  assert.equal(review.blockers.includes("native_dev_client_runtime_smoke_evidence_gate_open"), true);
});
