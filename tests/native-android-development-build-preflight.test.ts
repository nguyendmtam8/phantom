import assert from "node:assert/strict";
import { test } from "node:test";

import {
  deriveNativeAndroidDevelopmentBuildPreflight,
  nativeAndroidDevelopmentBuildPreflightSummary,
} from "../apps/mobile/src/features/native-android-development-build-preflight.ts";
import type { NativeDevClientBuildGateState } from "../apps/mobile/src/features/native-dev-client-build-gate.ts";
import {
  deriveNativeDevClientEasBuildPlan,
} from "../apps/mobile/src/features/native-dev-client-eas-build-plan.ts";
import type { NativeDevClientEasBuildPlanState } from "../apps/mobile/src/features/native-dev-client-eas-build-plan.ts";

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

const readyEasPlan = deriveNativeDevClientEasBuildPlan(readyBuildGate);

test("native Android development build preflight blocks until EAS planning is ready", () => {
  const blockedPlan: NativeDevClientEasBuildPlanState = {
    ...readyEasPlan,
    allowsEasBuildPlanning: false,
    blockers: Object.freeze(["native_dev_client_build_gate_not_ready"]),
  };
  const preflight = deriveNativeAndroidDevelopmentBuildPreflight(blockedPlan);

  assert.equal(preflight.allowsAndroidDevelopmentBuildPreflight, false);
  assert.equal(preflight.expoDevClientDependencyAllowed, true);
  assert.equal(preflight.allowsEasBuildCommandExecution, false);
  assert.equal(preflight.nativeRuntimeEnabled, false);
  assert.equal(preflight.networkEnabled, false);
  assert.equal(preflight.tokenIssuanceEnabled, false);
  assert.equal(preflight.blockers.includes("android_development_eas_plan_not_ready"), true);
  assert.match(nativeAndroidDevelopmentBuildPreflightSummary(preflight), /build execution remains disabled/);
});

test("native Android development build preflight exposes dependency boundary without runtime enablement", () => {
  const preflight = deriveNativeAndroidDevelopmentBuildPreflight(readyEasPlan);

  assert.equal(preflight.localOnly, true);
  assert.equal(preflight.platform, "android");
  assert.equal(preflight.targetArtifact, "development-apk");
  assert.equal(preflight.easConfigPath, "apps/mobile/eas.json");
  assert.equal(preflight.easProfileName, "development");
  assert.equal(preflight.androidBuildType, "apk");
  assert.equal(preflight.dependencyName, "expo-dev-client");
  assert.equal(preflight.dependencyPolicy, "allowed_for_android_development_build_preflight_only");
  assert.equal(preflight.dependencyInstallCommand, "npx expo install expo-dev-client --npm");
  assert.equal(preflight.androidBuildCommand, "eas build -p android --profile development");
  assert.equal(preflight.allowsAndroidDevelopmentBuildPreflight, true);
  assert.equal(preflight.expoDevClientDependencyInstallReviewRequired, true);
  assert.equal(preflight.androidDevelopmentProfileRequired, true);
  assert.equal(preflight.androidApkArtifactRequired, true);
  assert.equal(preflight.easLoginRequired, true);
  assert.equal(preflight.manualOperatorRunRequired, true);
  assert.equal(preflight.noProductionTargetRequired, true);
  assert.equal(preflight.packageMutationFromAppEnabled, false);
  assert.equal(preflight.commandCopyEnabled, false);
  assert.equal(preflight.easBuildScriptEnabled, false);
  assert.equal(preflight.devClientStartScriptEnabled, false);
  assert.equal(preflight.localBuildExecutionEnabled, false);
  assert.equal(preflight.cloudBuildExecutionEnabled, false);
  assert.equal(preflight.submitEnabled, false);
  assert.equal(preflight.appInstallEnabled, false);
  assert.equal(preflight.devClientLaunchEnabled, false);
  assert.equal(preflight.nativeRuntimeEnabled, false);
  assert.equal(preflight.nativeRegistrationEnabled, false);
  assert.equal(preflight.privateKeyMaterialAccessible, false);
  assert.equal(preflight.mediaCaptureEnabled, false);
  assert.equal(preflight.productionReady, false);
  assert.deepEqual(preflight.blockers, []);
  assert.match(nativeAndroidDevelopmentBuildPreflightSummary(preflight), /dependency boundary only/);
});

test("native Android development build preflight fails closed if EAS execution opens", () => {
  const unsafePlan = {
    ...readyEasPlan,
    allowsEasBuildCommandExecution: true,
  } as unknown as NativeDevClientEasBuildPlanState;
  const preflight = deriveNativeAndroidDevelopmentBuildPreflight(unsafePlan);

  assert.equal(preflight.allowsAndroidDevelopmentBuildPreflight, false);
  assert.equal(preflight.allowsEasBuildCommandExecution, false);
  assert.equal(preflight.blockers.includes("android_development_build_runtime_gate_open"), true);
});
