import assert from "node:assert/strict";
import { test } from "node:test";

import {
  initialNativeProofChecklistState,
  reduceNativeProofChecklistState,
} from "../apps/mobile/src/features/native-proof-checklist.ts";
import {
  initialNativeProofPlatformMatrixState,
  reduceNativeProofPlatformMatrixState,
} from "../apps/mobile/src/features/native-proof-platform-matrix.ts";
import {
  deriveNativeProofReviewGate,
  nativeProofReviewGateSummary,
} from "../apps/mobile/src/features/native-proof-review-gate.ts";
import {
  deriveNativeLocalAuthProofGate,
  initialNativeLocalAuthProofState,
  reduceNativeLocalAuthProofState,
} from "../apps/mobile/src/features/native-local-auth-proof.ts";
import {
  deriveNativeMediaPermissionProofGate,
  initialNativeMediaPermissionProofState,
  reduceNativeMediaPermissionProofState,
} from "../apps/mobile/src/features/native-media-permission-proof.ts";
import {
  deriveNativeProtocolVectorRunnerGate,
  initialNativeProtocolVectorRunnerState,
  reduceNativeProtocolVectorRunnerState,
} from "../apps/mobile/src/features/native-protocol-vector-runner.ts";
import {
  deriveNativeSecureStorageProofGate,
  initialNativeSecureStorageProofState,
  reduceNativeSecureStorageProofState,
} from "../apps/mobile/src/features/native-secure-storage-proof.ts";

test("native proof review gate blocks unloaded evidence", () => {
  const gate = deriveNativeProofReviewGate(
    initialNativeProofChecklistState,
    initialNativeProofPlatformMatrixState,
  );

  assert.equal(gate.allowsDevelopmentClientProofPlanning, false);
  assert.equal(gate.allowsDevelopmentClientBuildStart, false);
  assert.equal(gate.nativeBuildStarted, false);
  assert.equal(gate.nativeCodeExecutionEnabled, false);
  assert.equal(gate.nativeRegistrationEnabled, false);
  assert.equal(gate.networkEnabled, false);
  assert.equal(gate.tokenIssuanceEnabled, false);
  assert.equal(gate.mediaCaptureEnabled, false);
  assert.equal(gate.productionReady, false);
  assert.equal(gate.blockers.includes("native_proof_checklist_not_loaded"), true);
  assert.equal(gate.blockers.includes("native_proof_platform_matrix_not_loaded"), true);
  assert.match(nativeProofReviewGateSummary(gate), /Build start remains disabled/);
});

test("native proof review gate blocks an incomplete protocol vector runner when provided", () => {
  const protocolVectorRunnerGate = deriveNativeProtocolVectorRunnerGate(initialNativeProtocolVectorRunnerState);
  const secureStorageProofGate = deriveNativeSecureStorageProofGate(initialNativeSecureStorageProofState);
  const localAuthProofGate = deriveNativeLocalAuthProofGate(initialNativeLocalAuthProofState);
  const mediaPermissionProofGate = deriveNativeMediaPermissionProofGate(initialNativeMediaPermissionProofState);
  const gate = deriveNativeProofReviewGate(
    initialNativeProofChecklistState,
    initialNativeProofPlatformMatrixState,
    protocolVectorRunnerGate,
    secureStorageProofGate,
    localAuthProofGate,
    mediaPermissionProofGate,
  );

  assert.equal(gate.allowsDevelopmentClientProofPlanning, false);
  assert.equal(gate.secureStorageProofLoaded, false);
  assert.equal(gate.allowsSecureStorageProofPlanning, false);
  assert.equal(gate.localAuthProofLoaded, false);
  assert.equal(gate.allowsLocalAuthProofPlanning, false);
  assert.equal(gate.mediaPermissionProofLoaded, false);
  assert.equal(gate.allowsMediaPermissionProofPlanning, false);
  assert.equal(gate.protocolVectorRunnerLoaded, false);
  assert.equal(gate.allowsProtocolVectorProofPlanning, false);
  assert.equal(gate.blockers.includes("native_secure_storage_proof_not_loaded"), true);
  assert.equal(gate.blockers.includes("native_secure_storage_proof_incomplete"), true);
  assert.equal(gate.blockers.includes("native_local_auth_proof_not_loaded"), true);
  assert.equal(gate.blockers.includes("native_local_auth_proof_incomplete"), true);
  assert.equal(gate.blockers.includes("native_media_permission_proof_not_loaded"), true);
  assert.equal(gate.blockers.includes("native_media_permission_proof_incomplete"), true);
  assert.equal(gate.blockers.includes("native_protocol_vector_runner_not_loaded"), true);
  assert.equal(gate.blockers.includes("native_protocol_vector_runner_incomplete"), true);
  assert.equal(gate.allowsDevelopmentClientBuildStart, false);
});

test("native proof review gate allows planning only after all local rows, storage proof, local-auth proof, media proof, and vector groups are planned", () => {
  let checklist = reduceNativeProofChecklistState(initialNativeProofChecklistState, "load_native_proof_checklist");
  for (const step of checklist.steps) {
    checklist = reduceNativeProofChecklistState(checklist, { type: "mark_planned", step: step.id });
  }

  let platformMatrix = reduceNativeProofPlatformMatrixState(
    initialNativeProofPlatformMatrixState,
    "load_native_proof_platform_matrix",
  );
  for (const entry of platformMatrix.entries) {
    for (const requirement of entry.requirements) {
      platformMatrix = reduceNativeProofPlatformMatrixState(platformMatrix, {
        type: "mark_requirement_evidence_planned",
        platform: entry.platform,
        requirement: requirement.id,
      });
    }
  }

  let protocolVectorRunner = reduceNativeProtocolVectorRunnerState(
    initialNativeProtocolVectorRunnerState,
    "load_native_protocol_vector_runner",
  );
  protocolVectorRunner = reduceNativeProtocolVectorRunnerState(protocolVectorRunner, {
    type: "mark_platform_groups_planned",
    platform: "android",
  });
  protocolVectorRunner = reduceNativeProtocolVectorRunnerState(protocolVectorRunner, {
    type: "mark_platform_groups_planned",
    platform: "ios",
  });
  const protocolVectorRunnerGate = deriveNativeProtocolVectorRunnerGate(protocolVectorRunner);

  let secureStorageProof = reduceNativeSecureStorageProofState(
    initialNativeSecureStorageProofState,
    "load_native_secure_storage_proof",
  );
  secureStorageProof = reduceNativeSecureStorageProofState(secureStorageProof, {
    type: "mark_platform_evidence_planned",
    platform: "android",
  });
  secureStorageProof = reduceNativeSecureStorageProofState(secureStorageProof, {
    type: "mark_platform_evidence_planned",
    platform: "ios",
  });
  const secureStorageProofGate = deriveNativeSecureStorageProofGate(secureStorageProof);

  let localAuthProof = reduceNativeLocalAuthProofState(
    initialNativeLocalAuthProofState,
    "load_native_local_auth_proof",
  );
  localAuthProof = reduceNativeLocalAuthProofState(localAuthProof, {
    type: "mark_platform_evidence_planned",
    platform: "android",
  });
  localAuthProof = reduceNativeLocalAuthProofState(localAuthProof, {
    type: "mark_platform_evidence_planned",
    platform: "ios",
  });
  const localAuthProofGate = deriveNativeLocalAuthProofGate(localAuthProof);

  let mediaPermissionProof = reduceNativeMediaPermissionProofState(
    initialNativeMediaPermissionProofState,
    "load_native_media_permission_proof",
  );
  mediaPermissionProof = reduceNativeMediaPermissionProofState(mediaPermissionProof, {
    type: "mark_platform_evidence_planned",
    platform: "android",
  });
  mediaPermissionProof = reduceNativeMediaPermissionProofState(mediaPermissionProof, {
    type: "mark_platform_evidence_planned",
    platform: "ios",
  });
  const mediaPermissionProofGate = deriveNativeMediaPermissionProofGate(mediaPermissionProof);

  const gate = deriveNativeProofReviewGate(
    checklist,
    platformMatrix,
    protocolVectorRunnerGate,
    secureStorageProofGate,
    localAuthProofGate,
    mediaPermissionProofGate,
  );

  assert.equal(gate.allowsDevelopmentClientProofPlanning, true);
  assert.equal(gate.allowsDevelopmentClientBuildStart, false);
  assert.equal(gate.checklistPlanned, gate.checklistTotal);
  assert.equal(gate.platformRequirementsPlanned, gate.platformRequirementsTotal);
  assert.equal(gate.platformEvidencePlanned, gate.platformEvidenceTotal);
  assert.equal(gate.secureStorageProofLoaded, true);
  assert.equal(gate.allowsSecureStorageProofPlanning, true);
  assert.equal(gate.secureStorageEvidencePlanned, gate.secureStorageEvidenceTotal);
  assert.equal(gate.localAuthProofLoaded, true);
  assert.equal(gate.allowsLocalAuthProofPlanning, true);
  assert.equal(gate.localAuthEvidencePlanned, gate.localAuthEvidenceTotal);
  assert.equal(gate.mediaPermissionProofLoaded, true);
  assert.equal(gate.allowsMediaPermissionProofPlanning, true);
  assert.equal(gate.mediaPermissionEvidencePlanned, gate.mediaPermissionEvidenceTotal);
  assert.equal(gate.protocolVectorRunnerLoaded, true);
  assert.equal(gate.allowsProtocolVectorProofPlanning, true);
  assert.equal(gate.protocolVectorGroupsPlanned, gate.protocolVectorGroupsTotal);
  assert.equal(gate.persistentEvidenceEnabled, false);
  assert.equal(gate.diagnosticsExportEnabled, false);
  assert.equal(gate.nativePermissionPromptEnabled, false);
  assert.equal(gate.secureStorageSecretWriteEnabled, false);
  assert.equal(gate.localAuthPromptEnabled, false);
  assert.equal(gate.networkEnabled, false);
  assert.equal(gate.mediaCaptureEnabled, false);
  assert.deepEqual(gate.blockers, []);
  assert.match(nativeProofReviewGateSummary(gate), /planning evidence only/);
});
