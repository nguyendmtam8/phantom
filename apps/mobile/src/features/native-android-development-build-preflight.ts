import type { NativeDevClientEasBuildPlanState } from "./native-dev-client-eas-build-plan";

export type NativeAndroidDevelopmentBuildPreflightState = {
  localOnly: true;
  platform: "android";
  targetArtifact: "development-apk";
  easConfigPath: "apps/mobile/eas.json";
  easProfileName: "development";
  androidBuildType: "apk";
  dependencyName: "expo-dev-client";
  dependencyPolicy: "allowed_for_android_development_build_preflight_only";
  dependencyInstallCommand: "npx expo install expo-dev-client --npm";
  androidBuildCommand: "eas build -p android --profile development";
  buildGateReady: boolean;
  allowsAndroidDevelopmentBuildPreflight: boolean;
  expoDevClientDependencyAllowed: true;
  expoDevClientDependencyInstallReviewRequired: true;
  androidDevelopmentProfileRequired: true;
  androidApkArtifactRequired: true;
  easLoginRequired: true;
  manualOperatorRunRequired: true;
  noProductionTargetRequired: true;
  packageMutationFromAppEnabled: false;
  allowsEasBuildCommandExecution: false;
  commandCopyEnabled: false;
  easBuildScriptEnabled: false;
  devClientStartScriptEnabled: false;
  localBuildExecutionEnabled: false;
  cloudBuildExecutionEnabled: false;
  submitEnabled: false;
  appInstallEnabled: false;
  devClientLaunchEnabled: false;
  nativeRuntimeEnabled: false;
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

export function deriveNativeAndroidDevelopmentBuildPreflight(
  easPlan: NativeDevClientEasBuildPlanState,
): NativeAndroidDevelopmentBuildPreflightState {
  const androidProfileReady =
    easPlan.allowsEasBuildPlanning
    && easPlan.androidCommandPlan.profile === "development"
    && easPlan.androidCommandPlan.expectedArtifact === "development-apk";
  const executionGatesClosed =
    !easPlan.allowsEasBuildCommandExecution
    && !easPlan.commandCopyEnabled
    && !easPlan.packageMutationEnabled
    && !easPlan.easBuildScriptEnabled
    && !easPlan.devClientStartScriptEnabled
    && !easPlan.nativeBuildStarted
    && !easPlan.nativeCodeExecutionEnabled
    && !easPlan.nativeRegistrationEnabled
    && !easPlan.tokenIssuanceEnabled
    && !easPlan.privateKeyMaterialAccessible
    && !easPlan.nativePermissionPromptEnabled
    && !easPlan.localAuthPromptEnabled
    && !easPlan.secureStorageSecretWriteEnabled
    && !easPlan.persistentEvidenceEnabled
    && !easPlan.diagnosticsExportEnabled
    && !easPlan.networkEnabled
    && !easPlan.mediaCaptureEnabled
    && !easPlan.productionReady;
  const blockers = [
    !androidProfileReady ? "android_development_eas_plan_not_ready" : null,
    executionGatesClosed ? null : "android_development_build_runtime_gate_open",
  ].filter((blocker): blocker is string => blocker != null);

  return Object.freeze({
    localOnly: true,
    platform: "android",
    targetArtifact: "development-apk",
    easConfigPath: "apps/mobile/eas.json",
    easProfileName: "development",
    androidBuildType: "apk",
    dependencyName: "expo-dev-client",
    dependencyPolicy: "allowed_for_android_development_build_preflight_only",
    dependencyInstallCommand: "npx expo install expo-dev-client --npm",
    androidBuildCommand: "eas build -p android --profile development",
    buildGateReady: easPlan.allowsEasBuildPlanning,
    allowsAndroidDevelopmentBuildPreflight: blockers.length === 0,
    expoDevClientDependencyAllowed: true,
    expoDevClientDependencyInstallReviewRequired: true,
    androidDevelopmentProfileRequired: true,
    androidApkArtifactRequired: true,
    easLoginRequired: true,
    manualOperatorRunRequired: true,
    noProductionTargetRequired: true,
    packageMutationFromAppEnabled: false,
    allowsEasBuildCommandExecution: false,
    commandCopyEnabled: false,
    easBuildScriptEnabled: false,
    devClientStartScriptEnabled: false,
    localBuildExecutionEnabled: false,
    cloudBuildExecutionEnabled: false,
    submitEnabled: false,
    appInstallEnabled: false,
    devClientLaunchEnabled: false,
    nativeRuntimeEnabled: false,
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

export function nativeAndroidDevelopmentBuildPreflightSummary(
  preflight: NativeAndroidDevelopmentBuildPreflightState,
): string {
  if (!preflight.allowsAndroidDevelopmentBuildPreflight) {
    return `Android development build preflight is blocked: ${preflight.blockers.join(", ")}. Android APK build execution remains disabled.`;
  }

  return "Android development build preflight allows the reviewed expo-dev-client dependency boundary only; EAS command execution, app-side package mutation, build scripts, install, launch, native runtime, network, tokens, media capture, and production remain disabled.";
}
