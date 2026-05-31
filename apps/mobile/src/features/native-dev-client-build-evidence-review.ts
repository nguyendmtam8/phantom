import type {
  NativeDevClientEasBuildPlanState,
  NativeDevClientEasBuildPlatform,
} from "./native-dev-client-eas-build-plan";

export type NativeDevClientBuildEvidenceRow = {
  platform: NativeDevClientEasBuildPlatform;
  expectedArtifact: "development-apk" | "development-ipa";
  commandRef: string;
  requiredMetadataRefs: readonly string[];
  buildMetadataHashRefRequired: true;
  signedArtifactMetadataRequired: true;
  developmentProfileMatchRequired: true;
  appIdentifierMatchRequired: true;
  productionChannelRejected: true;
  artifactImportEnabled: false;
  artifactPathPersisted: false;
  buildLogImportEnabled: false;
  buildLogUploadEnabled: false;
  deviceInstallEnabled: false;
  devClientLaunchEnabled: false;
  qrCodeLaunchEnabled: false;
  nativeRuntimeEnabled: false;
};

export type NativeDevClientBuildEvidenceReviewState = {
  localOnly: true;
  evidenceReviewLoaded: true;
  easBuildPlanReady: boolean;
  androidEvidenceRow: NativeDevClientBuildEvidenceRow;
  iosEvidenceRow: NativeDevClientBuildEvidenceRow;
  allowsBuildEvidenceReview: boolean;
  allowsArtifactImport: false;
  allowsBuildLogImport: false;
  allowsBuildLogUpload: false;
  allowsDeviceInstall: false;
  allowsDevClientLaunch: false;
  allowsQrCodeLaunch: false;
  allowsEasBuildCommandExecution: false;
  commandCopyEnabled: false;
  packageMutationEnabled: false;
  expoDevClientDependencyInstalled: false;
  easBuildScriptEnabled: false;
  devClientStartScriptEnabled: false;
  nativeBuildStarted: false;
  nativeRuntimeEnabled: false;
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

const androidEvidenceRow: NativeDevClientBuildEvidenceRow = Object.freeze({
  platform: "android",
  expectedArtifact: "development-apk",
  commandRef: "eas build -p android --profile development",
  requiredMetadataRefs: Object.freeze([
    "android_build_metadata_hash_ref_required",
    "android_signed_artifact_metadata_ref_required",
    "android_development_profile_match_required",
    "android_application_id_match_required",
    "android_no_production_channel_required",
  ]),
  buildMetadataHashRefRequired: true,
  signedArtifactMetadataRequired: true,
  developmentProfileMatchRequired: true,
  appIdentifierMatchRequired: true,
  productionChannelRejected: true,
  artifactImportEnabled: false,
  artifactPathPersisted: false,
  buildLogImportEnabled: false,
  buildLogUploadEnabled: false,
  deviceInstallEnabled: false,
  devClientLaunchEnabled: false,
  qrCodeLaunchEnabled: false,
  nativeRuntimeEnabled: false,
});

const iosEvidenceRow: NativeDevClientBuildEvidenceRow = Object.freeze({
  platform: "ios",
  expectedArtifact: "development-ipa",
  commandRef: "eas build -p ios --profile development",
  requiredMetadataRefs: Object.freeze([
    "ios_build_metadata_hash_ref_required",
    "ios_signed_artifact_metadata_ref_required",
    "ios_development_profile_match_required",
    "ios_bundle_id_match_required",
    "ios_no_production_channel_required",
  ]),
  buildMetadataHashRefRequired: true,
  signedArtifactMetadataRequired: true,
  developmentProfileMatchRequired: true,
  appIdentifierMatchRequired: true,
  productionChannelRejected: true,
  artifactImportEnabled: false,
  artifactPathPersisted: false,
  buildLogImportEnabled: false,
  buildLogUploadEnabled: false,
  deviceInstallEnabled: false,
  devClientLaunchEnabled: false,
  qrCodeLaunchEnabled: false,
  nativeRuntimeEnabled: false,
});

export function deriveNativeDevClientBuildEvidenceReview(
  easBuildPlan: NativeDevClientEasBuildPlanState,
): NativeDevClientBuildEvidenceReviewState {
  const runtimeGatesClosed =
    !easBuildPlan.allowsEasBuildCommandExecution
    && !easBuildPlan.commandCopyEnabled
    && !easBuildPlan.packageMutationEnabled
    && !easBuildPlan.expoDevClientDependencyInstalled
    && !easBuildPlan.easBuildScriptEnabled
    && !easBuildPlan.devClientStartScriptEnabled
    && !easBuildPlan.nativeBuildStarted
    && !easBuildPlan.nativeCodeExecutionEnabled
    && !easBuildPlan.nativeRegistrationEnabled
    && !easBuildPlan.tokenIssuanceEnabled
    && !easBuildPlan.privateKeyMaterialAccessible
    && !easBuildPlan.nativePermissionPromptEnabled
    && !easBuildPlan.localAuthPromptEnabled
    && !easBuildPlan.secureStorageSecretWriteEnabled
    && !easBuildPlan.persistentEvidenceEnabled
    && !easBuildPlan.diagnosticsExportEnabled
    && !easBuildPlan.networkEnabled
    && !easBuildPlan.mediaCaptureEnabled
    && !easBuildPlan.productionReady;
  const blockers = [
    !easBuildPlan.allowsEasBuildPlanning ? "native_dev_client_eas_build_plan_not_ready" : null,
    runtimeGatesClosed ? null : "native_dev_client_build_evidence_runtime_gate_open",
  ].filter((blocker): blocker is string => blocker != null);

  return Object.freeze({
    localOnly: true,
    evidenceReviewLoaded: true,
    easBuildPlanReady: easBuildPlan.allowsEasBuildPlanning,
    androidEvidenceRow,
    iosEvidenceRow,
    allowsBuildEvidenceReview: blockers.length === 0,
    allowsArtifactImport: false,
    allowsBuildLogImport: false,
    allowsBuildLogUpload: false,
    allowsDeviceInstall: false,
    allowsDevClientLaunch: false,
    allowsQrCodeLaunch: false,
    allowsEasBuildCommandExecution: false,
    commandCopyEnabled: false,
    packageMutationEnabled: false,
    expoDevClientDependencyInstalled: false,
    easBuildScriptEnabled: false,
    devClientStartScriptEnabled: false,
    nativeBuildStarted: false,
    nativeRuntimeEnabled: false,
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

export function nativeDevClientBuildEvidenceReviewSummary(
  review: NativeDevClientBuildEvidenceReviewState,
): string {
  if (!review.allowsBuildEvidenceReview) {
    return `Development-client build evidence review is blocked: ${review.blockers.join(", ")}. Artifact import and launch remain disabled.`;
  }

  return "Development-client build evidence review is ready for local metadata review only; artifact import, build-log import/upload, device install, dev-client launch, QR launch, native runtime, network, tokens, media capture, and production remain disabled.";
}
