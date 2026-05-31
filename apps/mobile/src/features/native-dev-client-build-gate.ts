import type { DevClientReadinessState } from "./dev-client-readiness";
import type { NativeProofReviewGateState } from "./native-proof-review-gate";

export type NativeDevClientBuildGateState = {
  localOnly: true;
  devClientPlanReady: boolean;
  androidDevelopmentProfileReady: boolean;
  iosDevelopmentProfileReady: boolean;
  secureStorageProofReady: boolean;
  localAuthProofReady: boolean;
  mediaPermissionProofReady: boolean;
  protocolVectorProofReady: boolean;
  nativeProofReviewReady: boolean;
  allowsDevelopmentClientBuildPlanning: boolean;
  allowsDevelopmentClientBuildStart: false;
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

export function deriveNativeDevClientBuildGate(
  readiness: DevClientReadinessState,
  proofReviewGate: NativeProofReviewGateState,
): NativeDevClientBuildGateState {
  const developmentProfilesReady =
    readiness.androidDevelopmentProfileReady
    && readiness.iosDevelopmentProfileReady;
  const nativeProbePlansReady =
    readiness.secureStorageNativeProbePlanned
    && readiness.localAuthNativeProbePlanned
    && readiness.mediaNativeProbePlanned;
  const nativeProofReviewReady =
    proofReviewGate.allowsDevelopmentClientProofPlanning
    && proofReviewGate.allowsSecureStorageProofPlanning
    && proofReviewGate.allowsLocalAuthProofPlanning
    && proofReviewGate.allowsMediaPermissionProofPlanning
    && proofReviewGate.allowsProtocolVectorProofPlanning;
  const runtimeGatesClosed =
    !readiness.developmentClientBuildStarted
    && !readiness.nativeCodeExecutionEnabled
    && !readiness.nativeRegistrationEnabled
    && !readiness.tokenIssuanceEnabled
    && !readiness.privateKeyMaterialAccessible
    && !readiness.networkEnabled
    && !readiness.mediaCaptureEnabled
    && !readiness.productionRelease
    && !proofReviewGate.allowsDevelopmentClientBuildStart
    && !proofReviewGate.devClientDependencyInstalled
    && !proofReviewGate.easBuildScriptEnabled
    && !proofReviewGate.devClientStartScriptEnabled
    && !proofReviewGate.nativeBuildStarted
    && !proofReviewGate.nativeCodeExecutionEnabled
    && !proofReviewGate.nativeRegistrationEnabled
    && !proofReviewGate.tokenIssuanceEnabled
    && !proofReviewGate.privateKeyMaterialAccessible
    && !proofReviewGate.nativePermissionPromptEnabled
    && !proofReviewGate.localAuthPromptEnabled
    && !proofReviewGate.secureStorageSecretWriteEnabled
    && !proofReviewGate.persistentEvidenceEnabled
    && !proofReviewGate.diagnosticsExportEnabled
    && !proofReviewGate.networkEnabled
    && !proofReviewGate.mediaCaptureEnabled
    && !proofReviewGate.productionReady;

  const blockers = [
    !readiness.planReady ? "dev_client_plan_not_prepared" : null,
    !developmentProfilesReady ? "development_profiles_incomplete" : null,
    !nativeProbePlansReady ? "native_probe_plans_incomplete" : null,
    !nativeProofReviewReady ? "native_proof_review_gate_incomplete" : null,
    runtimeGatesClosed ? null : "dev_client_runtime_gate_open",
  ].filter((blocker): blocker is string => blocker != null);

  return Object.freeze({
    localOnly: true,
    devClientPlanReady: readiness.planReady,
    androidDevelopmentProfileReady: readiness.androidDevelopmentProfileReady,
    iosDevelopmentProfileReady: readiness.iosDevelopmentProfileReady,
    secureStorageProofReady: proofReviewGate.allowsSecureStorageProofPlanning,
    localAuthProofReady: proofReviewGate.allowsLocalAuthProofPlanning,
    mediaPermissionProofReady: proofReviewGate.allowsMediaPermissionProofPlanning,
    protocolVectorProofReady: proofReviewGate.allowsProtocolVectorProofPlanning,
    nativeProofReviewReady,
    allowsDevelopmentClientBuildPlanning: blockers.length === 0,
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
    blockers: Object.freeze(blockers),
  });
}

export function nativeDevClientBuildGateSummary(gate: NativeDevClientBuildGateState): string {
  if (!gate.allowsDevelopmentClientBuildPlanning) {
    return `Development-client build gate is blocked: ${gate.blockers.join(", ")}. Build start remains disabled.`;
  }

  return "Development-client build gate allows planning only; expo-dev-client dependency, EAS build scripts, dev-client start scripts, native builds, native code, prompts, network, tokens, media capture, and production remain disabled.";
}
