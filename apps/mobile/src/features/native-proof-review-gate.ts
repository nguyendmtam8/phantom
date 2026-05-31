import type { NativeProofChecklistState } from "./native-proof-checklist";
import type { NativeProofPlatformMatrixState } from "./native-proof-platform-matrix";
import type { NativeProtocolVectorRunnerGateState } from "./native-protocol-vector-runner";
import type { NativeLocalAuthProofGateState } from "./native-local-auth-proof";
import type { NativeMediaPermissionProofGateState } from "./native-media-permission-proof";
import type { NativeSecureStorageProofGateState } from "./native-secure-storage-proof";

export type NativeProofReviewGateState = {
  localOnly: true;
  checklistLoaded: boolean;
  platformMatrixLoaded: boolean;
  checklistPlanned: number;
  checklistTotal: number;
  platformRequirementsPlanned: number;
  platformRequirementsTotal: number;
  platformEvidencePlanned: number;
  platformEvidenceTotal: number;
  secureStorageProofLoaded: boolean;
  secureStorageEvidencePlanned: number;
  secureStorageEvidenceTotal: number;
  allowsSecureStorageProofPlanning: boolean;
  localAuthProofLoaded: boolean;
  localAuthEvidencePlanned: number;
  localAuthEvidenceTotal: number;
  allowsLocalAuthProofPlanning: boolean;
  mediaPermissionProofLoaded: boolean;
  mediaPermissionEvidencePlanned: number;
  mediaPermissionEvidenceTotal: number;
  allowsMediaPermissionProofPlanning: boolean;
  protocolVectorRunnerLoaded: boolean;
  protocolVectorGroupsPlanned: number;
  protocolVectorGroupsTotal: number;
  allowsProtocolVectorProofPlanning: boolean;
  allowsDevelopmentClientProofPlanning: boolean;
  allowsDevelopmentClientBuildStart: false;
  devClientDependencyInstalled: false;
  easBuildScriptEnabled: false;
  devClientStartScriptEnabled: false;
  nativeBuildStarted: false;
  nativeCodeExecutionEnabled: false;
  nativeRegistrationEnabled: false;
  tokenIssuanceEnabled: false;
  privateKeyMaterialAccessible: false;
  persistentEvidenceEnabled: false;
  diagnosticsExportEnabled: false;
  nativePermissionPromptEnabled: false;
  secureStorageSecretWriteEnabled: false;
  localAuthPromptEnabled: false;
  networkEnabled: false;
  mediaCaptureEnabled: false;
  productionReady: false;
  blockers: readonly string[];
};

export function deriveNativeProofReviewGate(
  checklist: NativeProofChecklistState,
  platformMatrix: NativeProofPlatformMatrixState,
  protocolVectorRunnerGate?: NativeProtocolVectorRunnerGateState,
  secureStorageProofGate?: NativeSecureStorageProofGateState,
  localAuthProofGate?: NativeLocalAuthProofGateState,
  mediaPermissionProofGate?: NativeMediaPermissionProofGateState,
): NativeProofReviewGateState {
  const checklistPlanned = checklist.steps.filter((step) => step.status === "planned").length;
  const platformRequirements = platformMatrix.entries.flatMap((entry) => entry.requirements);
  const platformEvidence = platformRequirements.flatMap((requirement) => requirement.evidence);
  const platformRequirementsPlanned = platformRequirements.filter((requirement) => requirement.status === "planned").length;
  const platformEvidencePlanned = platformEvidence.filter((point) => point.status === "planned").length;

  const blockers = [
    !checklist.loaded ? "native_proof_checklist_not_loaded" : null,
    !platformMatrix.loaded ? "native_proof_platform_matrix_not_loaded" : null,
    checklist.steps.length === 0 || checklistPlanned !== checklist.steps.length
      ? "native_proof_checklist_incomplete"
      : null,
    platformRequirements.length === 0 || platformRequirementsPlanned !== platformRequirements.length
      ? "native_proof_platform_requirements_incomplete"
      : null,
    platformEvidence.length === 0 || platformEvidencePlanned !== platformEvidence.length
      ? "native_proof_platform_evidence_incomplete"
      : null,
    secureStorageProofGate && !secureStorageProofGate.loaded
      ? "native_secure_storage_proof_not_loaded"
      : null,
    secureStorageProofGate && !secureStorageProofGate.allowsSecureStorageProofPlanning
      ? "native_secure_storage_proof_incomplete"
      : null,
    localAuthProofGate && !localAuthProofGate.loaded
      ? "native_local_auth_proof_not_loaded"
      : null,
    localAuthProofGate && !localAuthProofGate.allowsLocalAuthProofPlanning
      ? "native_local_auth_proof_incomplete"
      : null,
    mediaPermissionProofGate && !mediaPermissionProofGate.loaded
      ? "native_media_permission_proof_not_loaded"
      : null,
    mediaPermissionProofGate && !mediaPermissionProofGate.allowsMediaPermissionProofPlanning
      ? "native_media_permission_proof_incomplete"
      : null,
    protocolVectorRunnerGate && !protocolVectorRunnerGate.loaded
      ? "native_protocol_vector_runner_not_loaded"
      : null,
    protocolVectorRunnerGate && !protocolVectorRunnerGate.allowsPlatformProtocolProofPlanning
      ? "native_protocol_vector_runner_incomplete"
      : null,
    !platformMatrix.devClientDependencyInstalled
      && !platformMatrix.easBuildScriptEnabled
      && !platformMatrix.devClientStartScriptEnabled
      && !platformMatrix.nativeBuildStarted
      && !platformMatrix.nativeCodeExecutionEnabled
      && !platformMatrix.nativeRegistrationEnabled
      && !platformMatrix.tokenIssuanceEnabled
      && !platformMatrix.privateKeyMaterialAccessible
      && !platformMatrix.persistentEvidenceEnabled
      && !platformMatrix.diagnosticsExportEnabled
      && !platformMatrix.nativePermissionPromptEnabled
      && !platformMatrix.secureStorageSecretWriteEnabled
      && !platformMatrix.localAuthPromptEnabled
      && !platformMatrix.networkEnabled
      && !platformMatrix.mediaCaptureEnabled
      && !platformMatrix.productionReady
      ? null
      : "native_runtime_gate_open",
  ].filter((blocker): blocker is string => blocker != null);

  return {
    localOnly: true,
    checklistLoaded: checklist.loaded,
    platformMatrixLoaded: platformMatrix.loaded,
    checklistPlanned,
    checklistTotal: checklist.steps.length,
    platformRequirementsPlanned,
    platformRequirementsTotal: platformRequirements.length,
    platformEvidencePlanned,
    platformEvidenceTotal: platformEvidence.length,
    secureStorageProofLoaded: secureStorageProofGate?.loaded ?? false,
    secureStorageEvidencePlanned: secureStorageProofGate?.evidencePlanned ?? 0,
    secureStorageEvidenceTotal: secureStorageProofGate?.evidenceTotal ?? 0,
    allowsSecureStorageProofPlanning: secureStorageProofGate?.allowsSecureStorageProofPlanning ?? false,
    localAuthProofLoaded: localAuthProofGate?.loaded ?? false,
    localAuthEvidencePlanned: localAuthProofGate?.evidencePlanned ?? 0,
    localAuthEvidenceTotal: localAuthProofGate?.evidenceTotal ?? 0,
    allowsLocalAuthProofPlanning: localAuthProofGate?.allowsLocalAuthProofPlanning ?? false,
    mediaPermissionProofLoaded: mediaPermissionProofGate?.loaded ?? false,
    mediaPermissionEvidencePlanned: mediaPermissionProofGate?.evidencePlanned ?? 0,
    mediaPermissionEvidenceTotal: mediaPermissionProofGate?.evidenceTotal ?? 0,
    allowsMediaPermissionProofPlanning: mediaPermissionProofGate?.allowsMediaPermissionProofPlanning ?? false,
    protocolVectorRunnerLoaded: protocolVectorRunnerGate?.loaded ?? false,
    protocolVectorGroupsPlanned: protocolVectorRunnerGate?.groupsPlanned ?? 0,
    protocolVectorGroupsTotal: protocolVectorRunnerGate?.groupsTotal ?? 0,
    allowsProtocolVectorProofPlanning: protocolVectorRunnerGate?.allowsPlatformProtocolProofPlanning ?? false,
    allowsDevelopmentClientProofPlanning: blockers.length === 0,
    allowsDevelopmentClientBuildStart: false,
    devClientDependencyInstalled: false,
    easBuildScriptEnabled: false,
    devClientStartScriptEnabled: false,
    nativeBuildStarted: false,
    nativeCodeExecutionEnabled: false,
    nativeRegistrationEnabled: false,
    tokenIssuanceEnabled: false,
    privateKeyMaterialAccessible: false,
    persistentEvidenceEnabled: false,
    diagnosticsExportEnabled: false,
    nativePermissionPromptEnabled: false,
    secureStorageSecretWriteEnabled: false,
    localAuthPromptEnabled: false,
    networkEnabled: false,
    mediaCaptureEnabled: false,
    productionReady: false,
    blockers: Object.freeze(blockers),
  };
}

export function nativeProofReviewGateSummary(gate: NativeProofReviewGateState): string {
  if (!gate.allowsDevelopmentClientProofPlanning) {
    return `Native proof review is blocked: ${gate.blockers.join(", ")}. Build start remains disabled.`;
  }

  return "Native proof review allows planning evidence only; development-client build start, native code, network, tokens, prompts, media capture, and production remain disabled.";
}
