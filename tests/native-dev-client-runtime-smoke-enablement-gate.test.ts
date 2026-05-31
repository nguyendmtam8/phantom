import assert from "node:assert/strict";
import { test } from "node:test";

import type {
  NativeDevClientRuntimeLaunchReadinessState,
} from "../apps/mobile/src/features/native-dev-client-runtime-launch-readiness.ts";
import {
  deriveNativeDevClientRuntimeSmokeReadiness,
} from "../apps/mobile/src/features/native-dev-client-runtime-smoke-readiness.ts";
import {
  deriveNativeDevClientRuntimeSmokeEvidenceReview,
} from "../apps/mobile/src/features/native-dev-client-runtime-smoke-evidence-review.ts";
import type {
  NativeDevClientRuntimeSmokeEvidenceReviewState,
} from "../apps/mobile/src/features/native-dev-client-runtime-smoke-evidence-review.ts";
import {
  deriveNativeDevClientRuntimeSmokeEnablementGate,
  nativeDevClientRuntimeSmokeEnablementGateSummary,
} from "../apps/mobile/src/features/native-dev-client-runtime-smoke-enablement-gate.ts";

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
const readyEvidenceReview = deriveNativeDevClientRuntimeSmokeEvidenceReview(readySmokeReadiness);

test("native dev-client runtime smoke enablement gate blocks until evidence review is ready", () => {
  const blockedEvidenceReview: NativeDevClientRuntimeSmokeEvidenceReviewState = {
    ...readyEvidenceReview,
    allowsRuntimeSmokeEvidenceReview: false,
    blockers: Object.freeze(["native_dev_client_runtime_smoke_readiness_not_ready"]),
  };
  const gate = deriveNativeDevClientRuntimeSmokeEnablementGate(blockedEvidenceReview);

  assert.equal(gate.allowsRuntimeSmokeEnablementReview, false);
  assert.equal(gate.allowsRuntimeSmokeEnablement, false);
  assert.equal(gate.allowsRuntimeSmokeExecution, false);
  assert.equal(gate.allowsRuntimeSmokeEvidenceCollection, false);
  assert.equal(gate.allowsSmokeEvidencePersistence, false);
  assert.equal(gate.allowsScreenshotCapture, false);
  assert.equal(gate.allowsDeviceLogRead, false);
  assert.equal(gate.allowsCrashReportRead, false);
  assert.equal(gate.allowsAppInstall, false);
  assert.equal(gate.allowsDevClientLaunch, false);
  assert.equal(gate.allowsNativeRuntime, false);
  assert.equal(gate.allowsNetworkAccess, false);
  assert.equal(gate.allowsTokenIssuance, false);
  assert.equal(gate.blockers.includes("native_dev_client_runtime_smoke_evidence_review_not_ready"), true);
  assert.match(nativeDevClientRuntimeSmokeEnablementGateSummary(gate), /Runtime smoke remains disabled/);
});

test("native dev-client runtime smoke enablement gate exposes manual review refs only", () => {
  const gate = deriveNativeDevClientRuntimeSmokeEnablementGate(readyEvidenceReview);

  assert.equal(gate.localOnly, true);
  assert.equal(gate.smokeEvidenceReviewReady, true);
  assert.equal(gate.allowsRuntimeSmokeEnablementReview, true);
  assert.equal(gate.allowsRuntimeSmokeEnablement, false);
  assert.equal(gate.androidEnablementGate.gateSurface, "android_dev_client_runtime_smoke_enablement_gate");
  assert.equal(gate.iosEnablementGate.gateSurface, "ios_dev_client_runtime_smoke_enablement_gate");
  assert.equal(gate.androidEnablementGate.requiredGateRefs.includes("manual_runtime_smoke_enablement_approval_required"), true);
  assert.equal(gate.iosEnablementGate.requiredGateRefs.includes("fresh_npm_run_verify_required"), true);
  assert.equal(gate.androidEnablementGate.requiredGateRefs.includes("fresh_npm_audit_omit_dev_required"), true);
  assert.equal(gate.iosEnablementGate.requiredGateRefs.includes("rollback_plan_review_required"), true);
  assert.equal(gate.androidEnablementGate.manualOperatorApprovalRequired, true);
  assert.equal(gate.androidEnablementGate.freshRuntimeSmokeEvidenceReviewRequired, true);
  assert.equal(gate.iosEnablementGate.freshFullVerifyRequired, true);
  assert.equal(gate.androidEnablementGate.freshNpmAuditRequired, true);
  assert.equal(gate.iosEnablementGate.deployArtifactCheckRequired, true);
  assert.equal(gate.androidEnablementGate.rollbackPlanReviewRequired, true);
  assert.equal(gate.iosEnablementGate.noProductionTargetRequired, true);
  assert.equal(gate.androidEnablementGate.runtimeEnablementBlockedUntilManualApproval, true);
  assert.equal(gate.androidEnablementGate.devClientRuntimeSmokeExecutionEnabled, false);
  assert.equal(gate.iosEnablementGate.evidenceCollectionEnabled, false);
  assert.equal(gate.androidEnablementGate.appInstallEnabled, false);
  assert.equal(gate.iosEnablementGate.devClientLaunchEnabled, false);
  assert.equal(gate.androidEnablementGate.nativeRuntimeEnabled, false);
  assert.equal(gate.iosEnablementGate.networkEnabled, false);
  assert.deepEqual(gate.blockers, []);
  assert.match(nativeDevClientRuntimeSmokeEnablementGateSummary(gate), /local review only/);
});

test("native dev-client runtime smoke enablement gate fails closed if evidence collection opens", () => {
  const unsafeEvidenceReview = {
    ...readyEvidenceReview,
    allowsRuntimeSmokeEvidenceCollection: true,
  } as unknown as NativeDevClientRuntimeSmokeEvidenceReviewState;
  const gate = deriveNativeDevClientRuntimeSmokeEnablementGate(unsafeEvidenceReview);

  assert.equal(gate.allowsRuntimeSmokeEnablementReview, false);
  assert.equal(gate.allowsRuntimeSmokeEnablement, false);
  assert.equal(gate.blockers.includes("native_dev_client_runtime_smoke_enablement_gate_open"), true);
});
