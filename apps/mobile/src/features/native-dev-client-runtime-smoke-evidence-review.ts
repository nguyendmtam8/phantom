import type { NativeDevClientEasBuildPlatform } from "./native-dev-client-eas-build-plan";
import type { NativeDevClientRuntimeSmokeReadinessState } from "./native-dev-client-runtime-smoke-readiness";

export type NativeDevClientRuntimeSmokeEvidenceReviewRow = {
  platform: NativeDevClientEasBuildPlatform;
  evidenceSurface: "android_dev_client_runtime_smoke_evidence" | "ios_dev_client_runtime_smoke_evidence";
  requiredEvidenceRefs: readonly string[];
  redactionRefs: readonly string[];
  routeOutcomeReviewRequired: true;
  blockerOutcomeReviewRequired: true;
  protocolBoundaryOutcomeReviewRequired: true;
  redactionReviewRequired: true;
  metadataOnlyEvidenceRequired: true;
  rawIdentifierRejected: true;
  telegramAuthArtifactRejected: true;
  privateKeyMaterialRejected: true;
  evidenceCollectionBlockedUntilRuntimeEnablement: true;
  evidenceCollectionEnabled: false;
  evidencePersistenceEnabled: false;
  screenshotCaptureEnabled: false;
  deviceLogReadEnabled: false;
  crashReportReadEnabled: false;
  routeOutcomeImportEnabled: false;
  blockerOutcomeImportEnabled: false;
  protocolVectorOutcomeImportEnabled: false;
  nativeRuntimeEnabled: false;
  networkEnabled: false;
};

export type NativeDevClientRuntimeSmokeEvidenceReviewState = {
  localOnly: true;
  runtimeSmokeReadinessReady: boolean;
  androidEvidenceReview: NativeDevClientRuntimeSmokeEvidenceReviewRow;
  iosEvidenceReview: NativeDevClientRuntimeSmokeEvidenceReviewRow;
  allowsRuntimeSmokeEvidenceReview: boolean;
  allowsRuntimeSmokeEvidenceCollection: false;
  allowsSmokeEvidencePersistence: false;
  allowsScreenshotCapture: false;
  allowsDeviceLogRead: false;
  allowsCrashReportRead: false;
  allowsRouteOutcomeImport: false;
  allowsBlockerOutcomeImport: false;
  allowsProtocolVectorOutcomeImport: false;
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

const redactionRefs = Object.freeze([
  "metadata_only_smoke_evidence_required",
  "raw_identifier_redaction_required",
  "telegram_auth_artifact_rejected",
  "private_key_material_rejected",
  "failure_payload_export_rejected",
] as const);

const androidEvidenceReview: NativeDevClientRuntimeSmokeEvidenceReviewRow = Object.freeze({
  platform: "android",
  evidenceSurface: "android_dev_client_runtime_smoke_evidence",
  requiredEvidenceRefs: Object.freeze([
    "android_root_route_smoke_evidence_ref_required",
    "android_security_gate_smoke_evidence_ref_required",
    "android_blocker_state_evidence_ref_required",
    "android_protocol_boundary_evidence_ref_required",
    "android_no_runtime_network_evidence_ref_required",
  ]),
  redactionRefs,
  routeOutcomeReviewRequired: true,
  blockerOutcomeReviewRequired: true,
  protocolBoundaryOutcomeReviewRequired: true,
  redactionReviewRequired: true,
  metadataOnlyEvidenceRequired: true,
  rawIdentifierRejected: true,
  telegramAuthArtifactRejected: true,
  privateKeyMaterialRejected: true,
  evidenceCollectionBlockedUntilRuntimeEnablement: true,
  evidenceCollectionEnabled: false,
  evidencePersistenceEnabled: false,
  screenshotCaptureEnabled: false,
  deviceLogReadEnabled: false,
  crashReportReadEnabled: false,
  routeOutcomeImportEnabled: false,
  blockerOutcomeImportEnabled: false,
  protocolVectorOutcomeImportEnabled: false,
  nativeRuntimeEnabled: false,
  networkEnabled: false,
});

const iosEvidenceReview: NativeDevClientRuntimeSmokeEvidenceReviewRow = Object.freeze({
  platform: "ios",
  evidenceSurface: "ios_dev_client_runtime_smoke_evidence",
  requiredEvidenceRefs: Object.freeze([
    "ios_root_route_smoke_evidence_ref_required",
    "ios_security_gate_smoke_evidence_ref_required",
    "ios_blocker_state_evidence_ref_required",
    "ios_protocol_boundary_evidence_ref_required",
    "ios_no_runtime_network_evidence_ref_required",
  ]),
  redactionRefs,
  routeOutcomeReviewRequired: true,
  blockerOutcomeReviewRequired: true,
  protocolBoundaryOutcomeReviewRequired: true,
  redactionReviewRequired: true,
  metadataOnlyEvidenceRequired: true,
  rawIdentifierRejected: true,
  telegramAuthArtifactRejected: true,
  privateKeyMaterialRejected: true,
  evidenceCollectionBlockedUntilRuntimeEnablement: true,
  evidenceCollectionEnabled: false,
  evidencePersistenceEnabled: false,
  screenshotCaptureEnabled: false,
  deviceLogReadEnabled: false,
  crashReportReadEnabled: false,
  routeOutcomeImportEnabled: false,
  blockerOutcomeImportEnabled: false,
  protocolVectorOutcomeImportEnabled: false,
  nativeRuntimeEnabled: false,
  networkEnabled: false,
});

export function deriveNativeDevClientRuntimeSmokeEvidenceReview(
  smokeReadiness: NativeDevClientRuntimeSmokeReadinessState,
): NativeDevClientRuntimeSmokeEvidenceReviewState {
  const runtimeGatesClosed =
    !smokeReadiness.allowsRuntimeSmokeExecution
    && !smokeReadiness.allowsSmokeEvidencePersistence
    && !smokeReadiness.allowsScreenshotCapture
    && !smokeReadiness.allowsDeviceLogRead
    && !smokeReadiness.allowsAppInstall
    && !smokeReadiness.allowsMetroDevServerStart
    && !smokeReadiness.allowsDevClientLaunch
    && !smokeReadiness.allowsQrCodeLaunch
    && !smokeReadiness.allowsManualUrlLaunch
    && !smokeReadiness.allowsNativeRuntime
    && !smokeReadiness.allowsNetworkAccess
    && !smokeReadiness.allowsMessageTransport
    && !smokeReadiness.allowsCallTransport
    && !smokeReadiness.allowsTokenIssuance
    && !smokeReadiness.allowsPrivateKeyMaterialAccess
    && !smokeReadiness.allowsMediaCapture
    && !smokeReadiness.commandCopyEnabled
    && !smokeReadiness.packageMutationEnabled
    && !smokeReadiness.expoDevClientDependencyInstalled
    && !smokeReadiness.easBuildScriptEnabled
    && !smokeReadiness.devClientStartScriptEnabled
    && !smokeReadiness.nativeBuildStarted
    && !smokeReadiness.nativeRegistrationEnabled
    && !smokeReadiness.nativePermissionPromptEnabled
    && !smokeReadiness.localAuthPromptEnabled
    && !smokeReadiness.secureStorageSecretWriteEnabled
    && !smokeReadiness.diagnosticsExportEnabled
    && !smokeReadiness.productionReady;
  const blockers = [
    !smokeReadiness.allowsRuntimeSmokeReadinessReview ? "native_dev_client_runtime_smoke_readiness_not_ready" : null,
    runtimeGatesClosed ? null : "native_dev_client_runtime_smoke_evidence_gate_open",
  ].filter((blocker): blocker is string => blocker != null);

  return Object.freeze({
    localOnly: true,
    runtimeSmokeReadinessReady: smokeReadiness.allowsRuntimeSmokeReadinessReview,
    androidEvidenceReview,
    iosEvidenceReview,
    allowsRuntimeSmokeEvidenceReview: blockers.length === 0,
    allowsRuntimeSmokeEvidenceCollection: false,
    allowsSmokeEvidencePersistence: false,
    allowsScreenshotCapture: false,
    allowsDeviceLogRead: false,
    allowsCrashReportRead: false,
    allowsRouteOutcomeImport: false,
    allowsBlockerOutcomeImport: false,
    allowsProtocolVectorOutcomeImport: false,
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

export function nativeDevClientRuntimeSmokeEvidenceReviewSummary(
  review: NativeDevClientRuntimeSmokeEvidenceReviewState,
): string {
  if (!review.allowsRuntimeSmokeEvidenceReview) {
    return `Development-client runtime smoke evidence review is blocked: ${review.blockers.join(", ")}. Evidence collection remains disabled.`;
  }

  return "Development-client runtime smoke evidence review is ready for local schema review only; evidence collection, persistence, screenshots, device logs, crash reports, imports, app install, Metro start, dev-client launch, native runtime, network, message/call transport, tokens, key material, media capture, diagnostics export, and production remain disabled.";
}
