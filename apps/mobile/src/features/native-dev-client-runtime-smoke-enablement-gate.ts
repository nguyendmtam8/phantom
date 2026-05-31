import type { NativeDevClientEasBuildPlatform } from "./native-dev-client-eas-build-plan";
import type { NativeDevClientRuntimeSmokeEvidenceReviewState } from "./native-dev-client-runtime-smoke-evidence-review";

export type NativeDevClientRuntimeSmokeEnablementGateRow = {
  platform: NativeDevClientEasBuildPlatform;
  gateSurface: "android_dev_client_runtime_smoke_enablement_gate" | "ios_dev_client_runtime_smoke_enablement_gate";
  requiredGateRefs: readonly string[];
  manualOperatorApprovalRequired: true;
  freshRuntimeSmokeEvidenceReviewRequired: true;
  freshFullVerifyRequired: true;
  freshNpmAuditRequired: true;
  deployArtifactCheckRequired: true;
  rollbackPlanReviewRequired: true;
  noProductionTargetRequired: true;
  runtimeEnablementBlockedUntilManualApproval: true;
  devClientRuntimeSmokeExecutionEnabled: false;
  evidenceCollectionEnabled: false;
  appInstallEnabled: false;
  metroDevServerStartEnabled: false;
  devClientLaunchEnabled: false;
  nativeRuntimeEnabled: false;
  networkEnabled: false;
  messageTransportEnabled: false;
  callTransportEnabled: false;
  mediaCaptureEnabled: false;
};

export type NativeDevClientRuntimeSmokeEnablementGateState = {
  localOnly: true;
  smokeEvidenceReviewReady: boolean;
  androidEnablementGate: NativeDevClientRuntimeSmokeEnablementGateRow;
  iosEnablementGate: NativeDevClientRuntimeSmokeEnablementGateRow;
  allowsRuntimeSmokeEnablementReview: boolean;
  allowsRuntimeSmokeEnablement: false;
  allowsRuntimeSmokeExecution: false;
  allowsRuntimeSmokeEvidenceCollection: false;
  allowsSmokeEvidencePersistence: false;
  allowsScreenshotCapture: false;
  allowsDeviceLogRead: false;
  allowsCrashReportRead: false;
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

const sharedGateRefs = Object.freeze([
  "manual_runtime_smoke_enablement_approval_required",
  "fresh_runtime_smoke_evidence_review_required",
  "fresh_npm_run_verify_required",
  "fresh_npm_audit_omit_dev_required",
  "fresh_deploy_artifact_check_required",
  "rollback_plan_review_required",
  "no_production_target_required",
] as const);

const androidEnablementGate: NativeDevClientRuntimeSmokeEnablementGateRow = Object.freeze({
  platform: "android",
  gateSurface: "android_dev_client_runtime_smoke_enablement_gate",
  requiredGateRefs: Object.freeze([
    "android_dev_client_build_installed_ref_required",
    "android_runtime_smoke_evidence_schema_review_required",
    ...sharedGateRefs,
  ]),
  manualOperatorApprovalRequired: true,
  freshRuntimeSmokeEvidenceReviewRequired: true,
  freshFullVerifyRequired: true,
  freshNpmAuditRequired: true,
  deployArtifactCheckRequired: true,
  rollbackPlanReviewRequired: true,
  noProductionTargetRequired: true,
  runtimeEnablementBlockedUntilManualApproval: true,
  devClientRuntimeSmokeExecutionEnabled: false,
  evidenceCollectionEnabled: false,
  appInstallEnabled: false,
  metroDevServerStartEnabled: false,
  devClientLaunchEnabled: false,
  nativeRuntimeEnabled: false,
  networkEnabled: false,
  messageTransportEnabled: false,
  callTransportEnabled: false,
  mediaCaptureEnabled: false,
});

const iosEnablementGate: NativeDevClientRuntimeSmokeEnablementGateRow = Object.freeze({
  platform: "ios",
  gateSurface: "ios_dev_client_runtime_smoke_enablement_gate",
  requiredGateRefs: Object.freeze([
    "ios_dev_client_build_installed_ref_required",
    "ios_runtime_smoke_evidence_schema_review_required",
    ...sharedGateRefs,
  ]),
  manualOperatorApprovalRequired: true,
  freshRuntimeSmokeEvidenceReviewRequired: true,
  freshFullVerifyRequired: true,
  freshNpmAuditRequired: true,
  deployArtifactCheckRequired: true,
  rollbackPlanReviewRequired: true,
  noProductionTargetRequired: true,
  runtimeEnablementBlockedUntilManualApproval: true,
  devClientRuntimeSmokeExecutionEnabled: false,
  evidenceCollectionEnabled: false,
  appInstallEnabled: false,
  metroDevServerStartEnabled: false,
  devClientLaunchEnabled: false,
  nativeRuntimeEnabled: false,
  networkEnabled: false,
  messageTransportEnabled: false,
  callTransportEnabled: false,
  mediaCaptureEnabled: false,
});

export function deriveNativeDevClientRuntimeSmokeEnablementGate(
  evidenceReview: NativeDevClientRuntimeSmokeEvidenceReviewState,
): NativeDevClientRuntimeSmokeEnablementGateState {
  const runtimeGatesClosed =
    !evidenceReview.allowsRuntimeSmokeEvidenceCollection
    && !evidenceReview.allowsSmokeEvidencePersistence
    && !evidenceReview.allowsScreenshotCapture
    && !evidenceReview.allowsDeviceLogRead
    && !evidenceReview.allowsCrashReportRead
    && !evidenceReview.allowsRouteOutcomeImport
    && !evidenceReview.allowsBlockerOutcomeImport
    && !evidenceReview.allowsProtocolVectorOutcomeImport
    && !evidenceReview.allowsAppInstall
    && !evidenceReview.allowsMetroDevServerStart
    && !evidenceReview.allowsDevClientLaunch
    && !evidenceReview.allowsQrCodeLaunch
    && !evidenceReview.allowsManualUrlLaunch
    && !evidenceReview.allowsNativeRuntime
    && !evidenceReview.allowsNetworkAccess
    && !evidenceReview.allowsMessageTransport
    && !evidenceReview.allowsCallTransport
    && !evidenceReview.allowsTokenIssuance
    && !evidenceReview.allowsPrivateKeyMaterialAccess
    && !evidenceReview.allowsMediaCapture
    && !evidenceReview.commandCopyEnabled
    && !evidenceReview.packageMutationEnabled
    && !evidenceReview.expoDevClientDependencyInstalled
    && !evidenceReview.easBuildScriptEnabled
    && !evidenceReview.devClientStartScriptEnabled
    && !evidenceReview.nativeBuildStarted
    && !evidenceReview.nativeRegistrationEnabled
    && !evidenceReview.nativePermissionPromptEnabled
    && !evidenceReview.localAuthPromptEnabled
    && !evidenceReview.secureStorageSecretWriteEnabled
    && !evidenceReview.diagnosticsExportEnabled
    && !evidenceReview.productionReady;
  const blockers = [
    !evidenceReview.allowsRuntimeSmokeEvidenceReview ? "native_dev_client_runtime_smoke_evidence_review_not_ready" : null,
    runtimeGatesClosed ? null : "native_dev_client_runtime_smoke_enablement_gate_open",
  ].filter((blocker): blocker is string => blocker != null);

  return Object.freeze({
    localOnly: true,
    smokeEvidenceReviewReady: evidenceReview.allowsRuntimeSmokeEvidenceReview,
    androidEnablementGate,
    iosEnablementGate,
    allowsRuntimeSmokeEnablementReview: blockers.length === 0,
    allowsRuntimeSmokeEnablement: false,
    allowsRuntimeSmokeExecution: false,
    allowsRuntimeSmokeEvidenceCollection: false,
    allowsSmokeEvidencePersistence: false,
    allowsScreenshotCapture: false,
    allowsDeviceLogRead: false,
    allowsCrashReportRead: false,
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

export function nativeDevClientRuntimeSmokeEnablementGateSummary(
  gate: NativeDevClientRuntimeSmokeEnablementGateState,
): string {
  if (!gate.allowsRuntimeSmokeEnablementReview) {
    return `Development-client runtime smoke enablement gate is blocked: ${gate.blockers.join(", ")}. Runtime smoke remains disabled.`;
  }

  return "Development-client runtime smoke enablement gate is ready for local review only; manual approval, fresh verify, fresh audit, deploy-artifact check, and rollback review are still required, while runtime smoke enablement, execution, evidence collection, installs, launches, native runtime, network, transports, tokens, media capture, diagnostics export, and production remain disabled.";
}
