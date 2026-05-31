import assert from "node:assert/strict";
import { test } from "node:test";

import {
  deriveNativeAndroidDevelopmentBuildPreflight,
} from "../apps/mobile/src/features/native-android-development-build-preflight.ts";
import {
  deriveNativeAndroidEasBuildHandoff,
  nativeAndroidEasBuildHandoffSummary,
} from "../apps/mobile/src/features/native-android-eas-build-handoff.ts";
import type { NativeDevClientBuildGateState } from "../apps/mobile/src/features/native-dev-client-build-gate.ts";
import {
  deriveNativeDevClientEasBuildPlan,
} from "../apps/mobile/src/features/native-dev-client-eas-build-plan.ts";
import type { NativeAndroidDevelopmentBuildPreflightState } from "../apps/mobile/src/features/native-android-development-build-preflight.ts";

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

const readyPreflight = deriveNativeAndroidDevelopmentBuildPreflight(
  deriveNativeDevClientEasBuildPlan(readyBuildGate),
);

test("native Android EAS build handoff blocks until Android preflight is ready", () => {
  const blockedPreflight: NativeAndroidDevelopmentBuildPreflightState = {
    ...readyPreflight,
    allowsAndroidDevelopmentBuildPreflight: false,
    blockers: Object.freeze(["android_development_eas_plan_not_ready"]),
  };
  const handoff = deriveNativeAndroidEasBuildHandoff(blockedPreflight);

  assert.equal(handoff.allowsHandoffReview, false);
  assert.equal(handoff.allowsEasCommandExecution, false);
  assert.equal(handoff.sourceUploadFromAppEnabled, false);
  assert.equal(handoff.nativeRuntimeEnabled, false);
  assert.equal(handoff.networkEnabled, false);
  assert.equal(handoff.tokenIssuanceEnabled, false);
  assert.equal(handoff.blockers.includes("android_development_build_preflight_not_ready"), true);
  assert.match(nativeAndroidEasBuildHandoffSummary(handoff), /source upload remain outside the app/);
});

test("native Android EAS build handoff exposes operator approval steps without runtime enablement", () => {
  const handoff = deriveNativeAndroidEasBuildHandoff(readyPreflight);

  assert.equal(handoff.localOnly, true);
  assert.equal(handoff.platform, "android");
  assert.equal(handoff.targetArtifact, "development-apk");
  assert.equal(handoff.preflightReady, true);
  assert.equal(handoff.allowsHandoffReview, true);
  assert.equal(handoff.readinessCommand, "npm run check:native-android-development-build-readiness");
  assert.equal(handoff.uploadHygieneCommand, "npm run check:native-android-eas-upload-hygiene");
  assert.equal(handoff.handoffCommand, "npm run prepare:native-android-eas-build-handoff");
  assert.equal(handoff.mobileAuditCommand, "npm --prefix apps/mobile audit --omit=dev");
  assert.equal(handoff.easWhoamiCommand, "npx eas-cli@latest whoami");
  assert.equal(handoff.easProjectInitCommand, "npx eas-cli@latest init");
  assert.equal(handoff.easBuildCommand, "npx eas-cli@latest build -p android --profile development --non-interactive --no-wait");
  assert.equal(handoff.externalCloudUploadApprovalRequired, true);
  assert.equal(handoff.explicitOperatorApprovalRequired, true);
  assert.equal(handoff.projectBindingReviewRequired, true);
  assert.equal(handoff.noProductionTargetRequired, true);
  assert.equal(handoff.allowsEasCommandExecution, false);
  assert.equal(handoff.commandCopyEnabled, false);
  assert.equal(handoff.packageScriptEnabled, false);
  assert.equal(handoff.sourceUploadFromAppEnabled, false);
  assert.equal(handoff.projectBindingFromAppEnabled, false);
  assert.equal(handoff.cloudBuildFromAppEnabled, false);
  assert.equal(handoff.appInstallEnabled, false);
  assert.equal(handoff.devClientLaunchEnabled, false);
  assert.equal(handoff.nativeRegistrationEnabled, false);
  assert.equal(handoff.privateKeyMaterialAccessible, false);
  assert.equal(handoff.mediaCaptureEnabled, false);
  assert.equal(handoff.productionReady, false);
  assert.deepEqual(handoff.blockers, []);
  assert.match(nativeAndroidEasBuildHandoffSummary(handoff), /operator review only/);
});

test("native Android EAS build handoff fails closed if preflight execution gates open", () => {
  const unsafePreflight = {
    ...readyPreflight,
    allowsEasBuildCommandExecution: true,
  } as unknown as NativeAndroidDevelopmentBuildPreflightState;
  const handoff = deriveNativeAndroidEasBuildHandoff(unsafePreflight);

  assert.equal(handoff.allowsHandoffReview, false);
  assert.equal(handoff.allowsEasCommandExecution, false);
  assert.equal(handoff.sourceUploadFromAppEnabled, false);
  assert.equal(handoff.blockers.includes("android_eas_handoff_runtime_gate_open"), true);
});
