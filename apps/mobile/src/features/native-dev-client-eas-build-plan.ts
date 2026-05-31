import type { NativeDevClientBuildGateState } from "./native-dev-client-build-gate";

export type NativeDevClientEasBuildPlatform = "android" | "ios";

export type NativeDevClientEasBuildCommandPlan = {
  platform: NativeDevClientEasBuildPlatform;
  command: string;
  profile: "development";
  expectedArtifact: "development-apk" | "development-ipa";
  requiresManualSigningReview: boolean;
  commandExecutionEnabled: false;
  commandCopyEnabled: false;
  localBuildExecutionEnabled: false;
  cloudBuildExecutionEnabled: false;
  submitEnabled: false;
  installStepEnabled: false;
  nativeRuntimeEnabled: false;
};

export type NativeDevClientEasBuildPlanState = {
  localOnly: true;
  easConfigPath: "apps/mobile/eas.json";
  easProfileName: "development";
  appVersionSource: "remote";
  developmentClientProfileRequired: true;
  androidCommandPlan: NativeDevClientEasBuildCommandPlan;
  iosCommandPlan: NativeDevClientEasBuildCommandPlan;
  prerequisites: readonly string[];
  buildGateReady: boolean;
  allowsEasBuildPlanning: boolean;
  allowsEasBuildCommandExecution: false;
  commandCopyEnabled: false;
  packageMutationEnabled: false;
  expoDevClientDependencyInstalled: false;
  easBuildScriptEnabled: false;
  devClientStartScriptEnabled: false;
  nativeBuildStarted: false;
  nativeCodeExecutionEnabled: false;
  nativeRegistrationEnabled: false;
  tokenIssuanceEnabled: false;
  privateKeyMaterialAccessible: false;
  nativePermissionPromptEnabled: false;
  localAuthPromptEnabled: false;
  secureStorageSecretWriteEnabled: false;
  persistentEvidenceEnabled: false;
  diagnosticsExportEnabled: false;
  networkEnabled: false;
  mediaCaptureEnabled: false;
  productionReady: false;
  blockers: readonly string[];
};

const androidCommandPlan: NativeDevClientEasBuildCommandPlan = Object.freeze({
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
});

const iosCommandPlan: NativeDevClientEasBuildCommandPlan = Object.freeze({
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
});

const prerequisites = Object.freeze([
  "expo_go_smoke_evidence_passed",
  "native_dev_client_build_gate_ready",
  "android_development_profile_reviewed",
  "ios_development_profile_reviewed",
  "secure_storage_proof_planned",
  "local_auth_proof_planned",
  "media_permission_proof_planned",
  "protocol_vector_runner_planned",
] as const);

export function deriveNativeDevClientEasBuildPlan(
  buildGate: NativeDevClientBuildGateState,
): NativeDevClientEasBuildPlanState {
  const executionGatesClosed =
    !buildGate.allowsDevelopmentClientBuildStart
    && !buildGate.expoDevClientDependencyInstalled
    && !buildGate.easBuildScriptEnabled
    && !buildGate.devClientStartScriptEnabled
    && !buildGate.nativeBuildStarted
    && !buildGate.nativeCodeExecutionEnabled
    && !buildGate.nativeRegistrationEnabled
    && !buildGate.tokenIssuanceEnabled
    && !buildGate.privateKeyMaterialAccessible
    && !buildGate.nativePermissionPromptEnabled
    && !buildGate.localAuthPromptEnabled
    && !buildGate.secureStorageSecretWriteEnabled
    && !buildGate.persistentEvidenceEnabled
    && !buildGate.diagnosticsExportEnabled
    && !buildGate.networkEnabled
    && !buildGate.mediaCaptureEnabled
    && !buildGate.productionReady;
  const blockers = [
    !buildGate.allowsDevelopmentClientBuildPlanning ? "native_dev_client_build_gate_not_ready" : null,
    executionGatesClosed ? null : "native_dev_client_eas_runtime_gate_open",
  ].filter((blocker): blocker is string => blocker != null);

  return Object.freeze({
    localOnly: true,
    easConfigPath: "apps/mobile/eas.json",
    easProfileName: "development",
    appVersionSource: "remote",
    developmentClientProfileRequired: true,
    androidCommandPlan,
    iosCommandPlan,
    prerequisites,
    buildGateReady: buildGate.allowsDevelopmentClientBuildPlanning,
    allowsEasBuildPlanning: blockers.length === 0,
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
    blockers: Object.freeze(blockers),
  });
}

export function nativeDevClientEasBuildPlanSummary(plan: NativeDevClientEasBuildPlanState): string {
  if (!plan.allowsEasBuildPlanning) {
    return `EAS development build plan is blocked: ${plan.blockers.join(", ")}. Command execution remains disabled.`;
  }

  return "EAS development build plan is ready for review only; command execution, command copy, package mutation, build scripts, native builds, native runtime, network, tokens, media capture, and production remain disabled.";
}
