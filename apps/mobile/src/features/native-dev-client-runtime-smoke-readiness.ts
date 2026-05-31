import type { NativeDevClientRuntimeLaunchReadinessState } from "./native-dev-client-runtime-launch-readiness";
import type { NativeDevClientEasBuildPlatform } from "./native-dev-client-eas-build-plan";

export type NativeDevClientRuntimeSmokeReadinessRow = {
  platform: NativeDevClientEasBuildPlatform;
  smokeSurface: "android_dev_client_runtime_smoke" | "ios_dev_client_runtime_smoke";
  requiredSmokeRefs: readonly string[];
  routeRefs: readonly string[];
  blockerRefs: readonly string[];
  protocolBoundaryRefs: readonly string[];
  launchReadinessReviewRequired: true;
  routeSmokeReviewRequired: true;
  blockerReviewRequired: true;
  protocolBoundaryReviewRequired: true;
  smokeExecutionBlockedUntilRuntimeEnablement: true;
  smokeExecutionEnabled: false;
  appInstallEnabled: false;
  metroDevServerStartEnabled: false;
  devClientLaunchEnabled: false;
  qrCodeLaunchEnabled: false;
  manualUrlLaunchEnabled: false;
  nativeRuntimeEnabled: false;
  networkEnabled: false;
  messageTransportEnabled: false;
  callTransportEnabled: false;
  mediaCaptureEnabled: false;
};

export type NativeDevClientRuntimeSmokeReadinessState = {
  localOnly: true;
  runtimeLaunchReadinessReady: boolean;
  androidSmokeReadiness: NativeDevClientRuntimeSmokeReadinessRow;
  iosSmokeReadiness: NativeDevClientRuntimeSmokeReadinessRow;
  allowsRuntimeSmokeReadinessReview: boolean;
  allowsRuntimeSmokeExecution: false;
  allowsSmokeEvidencePersistence: false;
  allowsScreenshotCapture: false;
  allowsDeviceLogRead: false;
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
  diagnosticsExportEnabled: false;
  productionReady: false;
  blockers: readonly string[];
};

const routeRefs = Object.freeze([
  "root_product_home_route_smoke_ref",
  "diagnostics_blocker_route_smoke_ref",
  "contacts_local_only_route_smoke_ref",
  "session_local_shell_route_smoke_ref",
  "security_gate_route_smoke_ref",
] as const);

const blockerRefs = Object.freeze([
  "native_registration_disabled_blocker_ref",
  "token_issuance_disabled_blocker_ref",
  "network_access_disabled_blocker_ref",
  "message_transport_disabled_blocker_ref",
  "call_transport_disabled_blocker_ref",
  "media_capture_disabled_blocker_ref",
] as const);

const protocolBoundaryRefs = Object.freeze([
  "shared_protocol_vectors_review_ref",
  "native_security_boundary_review_ref",
  "no_plaintext_message_review_ref",
  "no_plaintext_attachment_review_ref",
] as const);

const androidSmokeReadiness: NativeDevClientRuntimeSmokeReadinessRow = Object.freeze({
  platform: "android",
  smokeSurface: "android_dev_client_runtime_smoke",
  requiredSmokeRefs: Object.freeze([
    "android_installed_build_ref_review_required",
    "android_metro_dev_server_url_review_required",
    "android_route_smoke_review_required",
    "android_runtime_blocker_review_required",
    "android_protocol_boundary_review_required",
  ]),
  routeRefs,
  blockerRefs,
  protocolBoundaryRefs,
  launchReadinessReviewRequired: true,
  routeSmokeReviewRequired: true,
  blockerReviewRequired: true,
  protocolBoundaryReviewRequired: true,
  smokeExecutionBlockedUntilRuntimeEnablement: true,
  smokeExecutionEnabled: false,
  appInstallEnabled: false,
  metroDevServerStartEnabled: false,
  devClientLaunchEnabled: false,
  qrCodeLaunchEnabled: false,
  manualUrlLaunchEnabled: false,
  nativeRuntimeEnabled: false,
  networkEnabled: false,
  messageTransportEnabled: false,
  callTransportEnabled: false,
  mediaCaptureEnabled: false,
});

const iosSmokeReadiness: NativeDevClientRuntimeSmokeReadinessRow = Object.freeze({
  platform: "ios",
  smokeSurface: "ios_dev_client_runtime_smoke",
  requiredSmokeRefs: Object.freeze([
    "ios_installed_build_ref_review_required",
    "ios_metro_dev_server_url_review_required",
    "ios_route_smoke_review_required",
    "ios_runtime_blocker_review_required",
    "ios_protocol_boundary_review_required",
  ]),
  routeRefs,
  blockerRefs,
  protocolBoundaryRefs,
  launchReadinessReviewRequired: true,
  routeSmokeReviewRequired: true,
  blockerReviewRequired: true,
  protocolBoundaryReviewRequired: true,
  smokeExecutionBlockedUntilRuntimeEnablement: true,
  smokeExecutionEnabled: false,
  appInstallEnabled: false,
  metroDevServerStartEnabled: false,
  devClientLaunchEnabled: false,
  qrCodeLaunchEnabled: false,
  manualUrlLaunchEnabled: false,
  nativeRuntimeEnabled: false,
  networkEnabled: false,
  messageTransportEnabled: false,
  callTransportEnabled: false,
  mediaCaptureEnabled: false,
});

export function deriveNativeDevClientRuntimeSmokeReadiness(
  launchReadiness: NativeDevClientRuntimeLaunchReadinessState,
): NativeDevClientRuntimeSmokeReadinessState {
  const runtimeGatesClosed =
    !launchReadiness.allowsAppInstall
    && !launchReadiness.allowsMetroDevServerStart
    && !launchReadiness.allowsDevClientLaunch
    && !launchReadiness.allowsQrCodeLaunch
    && !launchReadiness.allowsManualUrlLaunch
    && !launchReadiness.allowsNativeRuntime
    && !launchReadiness.allowsNetworkAccess
    && !launchReadiness.allowsMessageTransport
    && !launchReadiness.allowsCallTransport
    && !launchReadiness.allowsTokenIssuance
    && !launchReadiness.allowsPrivateKeyMaterialAccess
    && !launchReadiness.allowsMediaCapture
    && !launchReadiness.commandCopyEnabled
    && !launchReadiness.packageMutationEnabled
    && !launchReadiness.expoDevClientDependencyInstalled
    && !launchReadiness.easBuildScriptEnabled
    && !launchReadiness.devClientStartScriptEnabled
    && !launchReadiness.nativeBuildStarted
    && !launchReadiness.nativeRegistrationEnabled
    && !launchReadiness.nativePermissionPromptEnabled
    && !launchReadiness.localAuthPromptEnabled
    && !launchReadiness.secureStorageSecretWriteEnabled
    && !launchReadiness.persistentEvidenceEnabled
    && !launchReadiness.diagnosticsExportEnabled
    && !launchReadiness.productionReady;
  const blockers = [
    !launchReadiness.allowsRuntimeLaunchReadinessReview ? "native_dev_client_runtime_launch_readiness_not_ready" : null,
    runtimeGatesClosed ? null : "native_dev_client_runtime_smoke_gate_open",
  ].filter((blocker): blocker is string => blocker != null);

  return Object.freeze({
    localOnly: true,
    runtimeLaunchReadinessReady: launchReadiness.allowsRuntimeLaunchReadinessReview,
    androidSmokeReadiness,
    iosSmokeReadiness,
    allowsRuntimeSmokeReadinessReview: blockers.length === 0,
    allowsRuntimeSmokeExecution: false,
    allowsSmokeEvidencePersistence: false,
    allowsScreenshotCapture: false,
    allowsDeviceLogRead: false,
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
    diagnosticsExportEnabled: false,
    productionReady: false,
    blockers: Object.freeze(blockers),
  });
}

export function nativeDevClientRuntimeSmokeReadinessSummary(
  readiness: NativeDevClientRuntimeSmokeReadinessState,
): string {
  if (!readiness.allowsRuntimeSmokeReadinessReview) {
    return `Development-client runtime smoke readiness is blocked: ${readiness.blockers.join(", ")}. Smoke execution remains disabled.`;
  }

  return "Development-client runtime smoke readiness is ready for local review only; smoke execution, evidence persistence, screenshots, device logs, app install, Metro start, dev-client launch, native runtime, network, message/call transport, tokens, media capture, and production remain disabled.";
}
