import assert from "node:assert/strict";
import { test } from "node:test";

import type {
  NativeDevClientRuntimeLaunchReadinessState,
} from "../apps/mobile/src/features/native-dev-client-runtime-launch-readiness.ts";
import {
  deriveNativeDevClientRuntimeSmokeReadiness,
  nativeDevClientRuntimeSmokeReadinessSummary,
} from "../apps/mobile/src/features/native-dev-client-runtime-smoke-readiness.ts";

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

test("native dev-client runtime smoke readiness blocks until runtime launch readiness is ready", () => {
  const blockedLaunchReadiness: NativeDevClientRuntimeLaunchReadinessState = {
    ...readyLaunchReadiness,
    allowsRuntimeLaunchReadinessReview: false,
    blockers: Object.freeze(["native_dev_client_build_evidence_review_not_ready"]),
  };
  const readiness = deriveNativeDevClientRuntimeSmokeReadiness(blockedLaunchReadiness);

  assert.equal(readiness.allowsRuntimeSmokeReadinessReview, false);
  assert.equal(readiness.allowsRuntimeSmokeExecution, false);
  assert.equal(readiness.allowsSmokeEvidencePersistence, false);
  assert.equal(readiness.allowsScreenshotCapture, false);
  assert.equal(readiness.allowsDeviceLogRead, false);
  assert.equal(readiness.allowsAppInstall, false);
  assert.equal(readiness.allowsMetroDevServerStart, false);
  assert.equal(readiness.allowsDevClientLaunch, false);
  assert.equal(readiness.allowsNativeRuntime, false);
  assert.equal(readiness.allowsNetworkAccess, false);
  assert.equal(readiness.allowsMessageTransport, false);
  assert.equal(readiness.allowsCallTransport, false);
  assert.equal(readiness.allowsTokenIssuance, false);
  assert.equal(readiness.allowsMediaCapture, false);
  assert.equal(readiness.blockers.includes("native_dev_client_runtime_launch_readiness_not_ready"), true);
  assert.match(nativeDevClientRuntimeSmokeReadinessSummary(readiness), /Smoke execution remains disabled/);
});

test("native dev-client runtime smoke readiness exposes local smoke refs only", () => {
  const readiness = deriveNativeDevClientRuntimeSmokeReadiness(readyLaunchReadiness);

  assert.equal(readiness.localOnly, true);
  assert.equal(readiness.runtimeLaunchReadinessReady, true);
  assert.equal(readiness.allowsRuntimeSmokeReadinessReview, true);
  assert.equal(readiness.androidSmokeReadiness.smokeSurface, "android_dev_client_runtime_smoke");
  assert.equal(readiness.iosSmokeReadiness.smokeSurface, "ios_dev_client_runtime_smoke");
  assert.equal(readiness.androidSmokeReadiness.requiredSmokeRefs.includes("android_route_smoke_review_required"), true);
  assert.equal(readiness.iosSmokeReadiness.requiredSmokeRefs.includes("ios_route_smoke_review_required"), true);
  assert.equal(readiness.androidSmokeReadiness.routeRefs.includes("root_product_home_route_smoke_ref"), true);
  assert.equal(readiness.androidSmokeReadiness.blockerRefs.includes("native_registration_disabled_blocker_ref"), true);
  assert.equal(readiness.androidSmokeReadiness.protocolBoundaryRefs.includes("shared_protocol_vectors_review_ref"), true);
  assert.equal(readiness.androidSmokeReadiness.routeSmokeReviewRequired, true);
  assert.equal(readiness.iosSmokeReadiness.blockerReviewRequired, true);
  assert.equal(readiness.androidSmokeReadiness.protocolBoundaryReviewRequired, true);
  assert.equal(readiness.iosSmokeReadiness.smokeExecutionBlockedUntilRuntimeEnablement, true);
  assert.equal(readiness.androidSmokeReadiness.smokeExecutionEnabled, false);
  assert.equal(readiness.iosSmokeReadiness.smokeExecutionEnabled, false);
  assert.equal(readiness.androidSmokeReadiness.appInstallEnabled, false);
  assert.equal(readiness.iosSmokeReadiness.appInstallEnabled, false);
  assert.equal(readiness.androidSmokeReadiness.metroDevServerStartEnabled, false);
  assert.equal(readiness.iosSmokeReadiness.metroDevServerStartEnabled, false);
  assert.equal(readiness.androidSmokeReadiness.devClientLaunchEnabled, false);
  assert.equal(readiness.iosSmokeReadiness.devClientLaunchEnabled, false);
  assert.equal(readiness.androidSmokeReadiness.nativeRuntimeEnabled, false);
  assert.equal(readiness.iosSmokeReadiness.nativeRuntimeEnabled, false);
  assert.equal(readiness.androidSmokeReadiness.networkEnabled, false);
  assert.equal(readiness.iosSmokeReadiness.networkEnabled, false);
  assert.deepEqual(readiness.blockers, []);
  assert.match(nativeDevClientRuntimeSmokeReadinessSummary(readiness), /local review only/);
});
