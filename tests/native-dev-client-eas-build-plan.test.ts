import assert from "node:assert/strict";
import { test } from "node:test";

import {
  deriveNativeDevClientEasBuildPlan,
  nativeDevClientEasBuildPlanSummary,
} from "../apps/mobile/src/features/native-dev-client-eas-build-plan.ts";
import type {
  NativeDevClientBuildGateState,
} from "../apps/mobile/src/features/native-dev-client-build-gate.ts";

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

test("native dev-client EAS build plan blocks command execution before build gate readiness", () => {
  const blockedGate: NativeDevClientBuildGateState = {
    ...readyBuildGate,
    devClientPlanReady: false,
    allowsDevelopmentClientBuildPlanning: false,
    blockers: Object.freeze(["dev_client_plan_not_prepared"]),
  };
  const plan = deriveNativeDevClientEasBuildPlan(blockedGate);

  assert.equal(plan.allowsEasBuildPlanning, false);
  assert.equal(plan.allowsEasBuildCommandExecution, false);
  assert.equal(plan.commandCopyEnabled, false);
  assert.equal(plan.packageMutationEnabled, false);
  assert.equal(plan.expoDevClientDependencyInstalled, false);
  assert.equal(plan.easBuildScriptEnabled, false);
  assert.equal(plan.devClientStartScriptEnabled, false);
  assert.equal(plan.nativeBuildStarted, false);
  assert.equal(plan.nativeCodeExecutionEnabled, false);
  assert.equal(plan.nativeRegistrationEnabled, false);
  assert.equal(plan.tokenIssuanceEnabled, false);
  assert.equal(plan.privateKeyMaterialAccessible, false);
  assert.equal(plan.nativePermissionPromptEnabled, false);
  assert.equal(plan.localAuthPromptEnabled, false);
  assert.equal(plan.networkEnabled, false);
  assert.equal(plan.mediaCaptureEnabled, false);
  assert.equal(plan.productionReady, false);
  assert.equal(plan.blockers.includes("native_dev_client_build_gate_not_ready"), true);
  assert.match(nativeDevClientEasBuildPlanSummary(plan), /Command execution remains disabled/);
});

test("native dev-client EAS build plan exposes inert platform commands only", () => {
  const plan = deriveNativeDevClientEasBuildPlan(readyBuildGate);

  assert.equal(plan.localOnly, true);
  assert.equal(plan.easConfigPath, "apps/mobile/eas.json");
  assert.equal(plan.easProfileName, "development");
  assert.equal(plan.appVersionSource, "remote");
  assert.equal(plan.developmentClientProfileRequired, true);
  assert.equal(plan.buildGateReady, true);
  assert.equal(plan.allowsEasBuildPlanning, true);
  assert.equal(plan.androidCommandPlan.command, "eas build -p android --profile development");
  assert.equal(plan.androidCommandPlan.expectedArtifact, "development-apk");
  assert.equal(plan.androidCommandPlan.requiresManualSigningReview, false);
  assert.equal(plan.iosCommandPlan.command, "eas build -p ios --profile development");
  assert.equal(plan.iosCommandPlan.expectedArtifact, "development-ipa");
  assert.equal(plan.iosCommandPlan.requiresManualSigningReview, true);
  assert.equal(plan.androidCommandPlan.commandExecutionEnabled, false);
  assert.equal(plan.iosCommandPlan.commandExecutionEnabled, false);
  assert.equal(plan.androidCommandPlan.commandCopyEnabled, false);
  assert.equal(plan.iosCommandPlan.commandCopyEnabled, false);
  assert.equal(plan.androidCommandPlan.localBuildExecutionEnabled, false);
  assert.equal(plan.iosCommandPlan.localBuildExecutionEnabled, false);
  assert.equal(plan.androidCommandPlan.cloudBuildExecutionEnabled, false);
  assert.equal(plan.iosCommandPlan.cloudBuildExecutionEnabled, false);
  assert.equal(plan.androidCommandPlan.submitEnabled, false);
  assert.equal(plan.iosCommandPlan.submitEnabled, false);
  assert.equal(plan.androidCommandPlan.installStepEnabled, false);
  assert.equal(plan.iosCommandPlan.installStepEnabled, false);
  assert.equal(plan.prerequisites.includes("native_dev_client_build_gate_ready"), true);
  assert.deepEqual(plan.blockers, []);
  assert.match(nativeDevClientEasBuildPlanSummary(plan), /ready for review only/);
});
