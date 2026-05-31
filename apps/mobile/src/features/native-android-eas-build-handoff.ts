import type { NativeAndroidDevelopmentBuildPreflightState } from "./native-android-development-build-preflight";

export type NativeAndroidEasBuildHandoffState = {
  localOnly: true;
  platform: "android";
  targetArtifact: "development-apk";
  preflightReady: boolean;
  allowsHandoffReview: boolean;
  readinessCommand: "npm run check:native-android-development-build-readiness";
  uploadHygieneCommand: "npm run check:native-android-eas-upload-hygiene";
  handoffCommand: "npm run prepare:native-android-eas-build-handoff";
  mobileAuditCommand: "npm --prefix apps/mobile audit --omit=dev";
  easWhoamiCommand: "npx eas-cli@latest whoami";
  easProjectInitCommand: "npx eas-cli@latest init";
  easBuildCommand: "npx eas-cli@latest build -p android --profile development --non-interactive --no-wait";
  externalCloudUploadApprovalRequired: true;
  explicitOperatorApprovalRequired: true;
  projectBindingReviewRequired: true;
  noProductionTargetRequired: true;
  allowsEasCommandExecution: false;
  commandCopyEnabled: false;
  packageScriptEnabled: false;
  sourceUploadFromAppEnabled: false;
  projectBindingFromAppEnabled: false;
  cloudBuildFromAppEnabled: false;
  localBuildExecutionEnabled: false;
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

export function deriveNativeAndroidEasBuildHandoff(
  preflight: NativeAndroidDevelopmentBuildPreflightState,
): NativeAndroidEasBuildHandoffState {
  const executionGatesClosed =
    !preflight.allowsEasBuildCommandExecution
    && !preflight.commandCopyEnabled
    && !preflight.easBuildScriptEnabled
    && !preflight.devClientStartScriptEnabled
    && !preflight.localBuildExecutionEnabled
    && !preflight.cloudBuildExecutionEnabled
    && !preflight.submitEnabled
    && !preflight.appInstallEnabled
    && !preflight.devClientLaunchEnabled
    && !preflight.nativeRuntimeEnabled
    && !preflight.nativeRegistrationEnabled
    && !preflight.tokenIssuanceEnabled
    && !preflight.privateKeyMaterialAccessible
    && !preflight.nativePermissionPromptEnabled
    && !preflight.localAuthPromptEnabled
    && !preflight.secureStorageSecretWriteEnabled
    && !preflight.persistentEvidenceEnabled
    && !preflight.diagnosticsExportEnabled
    && !preflight.networkEnabled
    && !preflight.mediaCaptureEnabled
    && !preflight.productionReady;
  const blockers = [
    !preflight.allowsAndroidDevelopmentBuildPreflight ? "android_development_build_preflight_not_ready" : null,
    executionGatesClosed ? null : "android_eas_handoff_runtime_gate_open",
  ].filter((blocker): blocker is string => blocker != null);

  return Object.freeze({
    localOnly: true,
    platform: "android",
    targetArtifact: "development-apk",
    preflightReady: preflight.allowsAndroidDevelopmentBuildPreflight,
    allowsHandoffReview: blockers.length === 0,
    readinessCommand: "npm run check:native-android-development-build-readiness",
    uploadHygieneCommand: "npm run check:native-android-eas-upload-hygiene",
    handoffCommand: "npm run prepare:native-android-eas-build-handoff",
    mobileAuditCommand: "npm --prefix apps/mobile audit --omit=dev",
    easWhoamiCommand: "npx eas-cli@latest whoami",
    easProjectInitCommand: "npx eas-cli@latest init",
    easBuildCommand: "npx eas-cli@latest build -p android --profile development --non-interactive --no-wait",
    externalCloudUploadApprovalRequired: true,
    explicitOperatorApprovalRequired: true,
    projectBindingReviewRequired: true,
    noProductionTargetRequired: true,
    allowsEasCommandExecution: false,
    commandCopyEnabled: false,
    packageScriptEnabled: false,
    sourceUploadFromAppEnabled: false,
    projectBindingFromAppEnabled: false,
    cloudBuildFromAppEnabled: false,
    localBuildExecutionEnabled: false,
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

export function nativeAndroidEasBuildHandoffSummary(handoff: NativeAndroidEasBuildHandoffState): string {
  if (!handoff.allowsHandoffReview) {
    return `Android EAS build handoff review is blocked: ${handoff.blockers.join(", ")}. EAS execution and source upload remain outside the app.`;
  }

  return "Android EAS build handoff is ready for operator review only; EAS execution, source upload, project binding, app install, dev-client launch, native runtime, network, tokens, media capture, and production remain disabled in the app.";
}
