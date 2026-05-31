import type { NativeDevClientBuildEvidenceReviewState } from "./native-dev-client-build-evidence-review";
import type { NativeDevClientEasBuildPlatform } from "./native-dev-client-eas-build-plan";

export type NativeDevClientRuntimeLaunchReadinessRow = {
  platform: NativeDevClientEasBuildPlatform;
  launchSurface: "android_dev_client_launcher" | "ios_dev_client_launcher";
  requiredReviewRefs: readonly string[];
  installedDevelopmentBuildRequired: true;
  metroDevServerUrlReviewRequired: true;
  qrLaunchReviewRequired: true;
  manualUrlLaunchReviewRequired: true;
  launchBlockedUntilRuntimeEnablement: true;
  appInstallEnabled: false;
  metroDevServerStartEnabled: false;
  devClientLaunchEnabled: false;
  qrCodeLaunchEnabled: false;
  manualUrlLaunchEnabled: false;
  nativeRuntimeEnabled: false;
  networkEnabled: false;
};

export type NativeDevClientRuntimeLaunchReadinessState = {
  localOnly: true;
  buildEvidenceReviewReady: boolean;
  androidLaunchReadiness: NativeDevClientRuntimeLaunchReadinessRow;
  iosLaunchReadiness: NativeDevClientRuntimeLaunchReadinessRow;
  allowsRuntimeLaunchReadinessReview: boolean;
  allowsAppInstall: false;
  allowsMetroDevServerStart: false;
  allowsDevClientLaunch: false;
  allowsQrCodeLaunch: false;
  allowsManualUrlLaunch: false;
  allowsNativeRuntime: false;
  allowsNetworkAccess: false;
  allowsMessageTransport: false;
  allowsCallTransport: false;
  allowsTokenIssuance: false;
  allowsPrivateKeyMaterialAccess: false;
  allowsMediaCapture: false;
  commandCopyEnabled: false;
  packageMutationEnabled: false;
  expoDevClientDependencyInstalled: false;
  easBuildScriptEnabled: false;
  devClientStartScriptEnabled: false;
  nativeBuildStarted: false;
  nativeRegistrationEnabled: false;
  nativePermissionPromptEnabled: false;
  localAuthPromptEnabled: false;
  secureStorageSecretWriteEnabled: false;
  persistentEvidenceEnabled: false;
  diagnosticsExportEnabled: false;
  productionReady: false;
  blockers: readonly string[];
};

const androidLaunchReadiness: NativeDevClientRuntimeLaunchReadinessRow = Object.freeze({
  platform: "android",
  launchSurface: "android_dev_client_launcher",
  requiredReviewRefs: Object.freeze([
    "android_development_apk_metadata_review_required",
    "android_installed_build_ref_review_required",
    "android_metro_dev_server_url_review_required",
    "android_qr_launch_review_required",
    "android_manual_url_launch_review_required",
  ]),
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
});

const iosLaunchReadiness: NativeDevClientRuntimeLaunchReadinessRow = Object.freeze({
  platform: "ios",
  launchSurface: "ios_dev_client_launcher",
  requiredReviewRefs: Object.freeze([
    "ios_development_ipa_metadata_review_required",
    "ios_installed_build_ref_review_required",
    "ios_metro_dev_server_url_review_required",
    "ios_qr_launch_review_required",
    "ios_manual_url_launch_review_required",
  ]),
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
});

export function deriveNativeDevClientRuntimeLaunchReadiness(
  buildEvidenceReview: NativeDevClientBuildEvidenceReviewState,
): NativeDevClientRuntimeLaunchReadinessState {
  const runtimeGatesClosed =
    !buildEvidenceReview.allowsArtifactImport
    && !buildEvidenceReview.allowsBuildLogImport
    && !buildEvidenceReview.allowsBuildLogUpload
    && !buildEvidenceReview.allowsDeviceInstall
    && !buildEvidenceReview.allowsDevClientLaunch
    && !buildEvidenceReview.allowsQrCodeLaunch
    && !buildEvidenceReview.allowsEasBuildCommandExecution
    && !buildEvidenceReview.commandCopyEnabled
    && !buildEvidenceReview.packageMutationEnabled
    && !buildEvidenceReview.expoDevClientDependencyInstalled
    && !buildEvidenceReview.easBuildScriptEnabled
    && !buildEvidenceReview.devClientStartScriptEnabled
    && !buildEvidenceReview.nativeBuildStarted
    && !buildEvidenceReview.nativeRuntimeEnabled
    && !buildEvidenceReview.nativeCodeExecutionEnabled
    && !buildEvidenceReview.nativeRegistrationEnabled
    && !buildEvidenceReview.tokenIssuanceEnabled
    && !buildEvidenceReview.privateKeyMaterialAccessible
    && !buildEvidenceReview.nativePermissionPromptEnabled
    && !buildEvidenceReview.localAuthPromptEnabled
    && !buildEvidenceReview.secureStorageSecretWriteEnabled
    && !buildEvidenceReview.persistentEvidenceEnabled
    && !buildEvidenceReview.diagnosticsExportEnabled
    && !buildEvidenceReview.networkEnabled
    && !buildEvidenceReview.mediaCaptureEnabled
    && !buildEvidenceReview.productionReady;
  const blockers = [
    !buildEvidenceReview.allowsBuildEvidenceReview ? "native_dev_client_build_evidence_review_not_ready" : null,
    runtimeGatesClosed ? null : "native_dev_client_runtime_launch_gate_open",
  ].filter((blocker): blocker is string => blocker != null);

  return Object.freeze({
    localOnly: true,
    buildEvidenceReviewReady: buildEvidenceReview.allowsBuildEvidenceReview,
    androidLaunchReadiness,
    iosLaunchReadiness,
    allowsRuntimeLaunchReadinessReview: blockers.length === 0,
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
    blockers: Object.freeze(blockers),
  });
}

export function nativeDevClientRuntimeLaunchReadinessSummary(
  readiness: NativeDevClientRuntimeLaunchReadinessState,
): string {
  if (!readiness.allowsRuntimeLaunchReadinessReview) {
    return `Development-client runtime launch readiness is blocked: ${readiness.blockers.join(", ")}. Install and launch remain disabled.`;
  }

  return "Development-client runtime launch readiness is ready for local review only; app install, Metro dev-server start, dev-client launch, QR/manual URL launch, native runtime, network, message/call transport, tokens, media capture, and production remain disabled.";
}
