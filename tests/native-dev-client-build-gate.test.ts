import assert from "node:assert/strict";
import { test } from "node:test";

import {
  initialDevClientReadinessState,
  reduceDevClientReadinessState,
} from "../apps/mobile/src/features/dev-client-readiness.ts";
import {
  deriveNativeDevClientBuildGate,
  nativeDevClientBuildGateSummary,
} from "../apps/mobile/src/features/native-dev-client-build-gate.ts";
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

function createReadyNativeProofReviewGate() {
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

  return deriveNativeProofReviewGate(
    checklist,
    platformMatrix,
    deriveNativeProtocolVectorRunnerGate(protocolVectorRunner),
    deriveNativeSecureStorageProofGate(secureStorageProof),
    deriveNativeLocalAuthProofGate(localAuthProof),
    deriveNativeMediaPermissionProofGate(mediaPermissionProof),
  );
}

function createReadyDevClientReadiness() {
  let readiness = reduceDevClientReadinessState(initialDevClientReadinessState, "prepare_dev_client_plan");
  readiness = reduceDevClientReadinessState(readiness, "mark_android_profile");
  readiness = reduceDevClientReadinessState(readiness, "mark_ios_profile");
  readiness = reduceDevClientReadinessState(readiness, "mark_secure_storage_native_probe");
  readiness = reduceDevClientReadinessState(readiness, "mark_local_auth_native_probe");
  return reduceDevClientReadinessState(readiness, "mark_media_native_probe");
}

test("native dev-client build gate blocks unprepared plans and proof review", () => {
  const reviewGate = deriveNativeProofReviewGate(
    initialNativeProofChecklistState,
    initialNativeProofPlatformMatrixState,
  );
  const gate = deriveNativeDevClientBuildGate(initialDevClientReadinessState, reviewGate);

  assert.equal(gate.allowsDevelopmentClientBuildPlanning, false);
  assert.equal(gate.allowsDevelopmentClientBuildStart, false);
  assert.equal(gate.expoDevClientDependencyInstalled, false);
  assert.equal(gate.easBuildScriptEnabled, false);
  assert.equal(gate.devClientStartScriptEnabled, false);
  assert.equal(gate.nativeBuildStarted, false);
  assert.equal(gate.nativeCodeExecutionEnabled, false);
  assert.equal(gate.nativeRegistrationEnabled, false);
  assert.equal(gate.tokenIssuanceEnabled, false);
  assert.equal(gate.privateKeyMaterialAccessible, false);
  assert.equal(gate.nativePermissionPromptEnabled, false);
  assert.equal(gate.localAuthPromptEnabled, false);
  assert.equal(gate.networkEnabled, false);
  assert.equal(gate.mediaCaptureEnabled, false);
  assert.equal(gate.productionReady, false);
  assert.equal(gate.blockers.includes("dev_client_plan_not_prepared"), true);
  assert.equal(gate.blockers.includes("development_profiles_incomplete"), true);
  assert.equal(gate.blockers.includes("native_probe_plans_incomplete"), true);
  assert.equal(gate.blockers.includes("native_proof_review_gate_incomplete"), true);
  assert.match(nativeDevClientBuildGateSummary(gate), /Build start remains disabled/);
});

test("native dev-client build gate allows planning only after readiness and proof review are complete", () => {
  const gate = deriveNativeDevClientBuildGate(
    createReadyDevClientReadiness(),
    createReadyNativeProofReviewGate(),
  );

  assert.equal(gate.allowsDevelopmentClientBuildPlanning, true);
  assert.equal(gate.nativeProofReviewReady, true);
  assert.equal(gate.androidDevelopmentProfileReady, true);
  assert.equal(gate.iosDevelopmentProfileReady, true);
  assert.equal(gate.secureStorageProofReady, true);
  assert.equal(gate.localAuthProofReady, true);
  assert.equal(gate.mediaPermissionProofReady, true);
  assert.equal(gate.protocolVectorProofReady, true);
  assert.equal(gate.allowsDevelopmentClientBuildStart, false);
  assert.equal(gate.expoDevClientDependencyInstalled, false);
  assert.equal(gate.easBuildScriptEnabled, false);
  assert.equal(gate.devClientStartScriptEnabled, false);
  assert.equal(gate.nativeBuildStarted, false);
  assert.equal(gate.nativeCodeExecutionEnabled, false);
  assert.equal(gate.nativeRegistrationEnabled, false);
  assert.equal(gate.tokenIssuanceEnabled, false);
  assert.equal(gate.privateKeyMaterialAccessible, false);
  assert.equal(gate.persistentEvidenceEnabled, false);
  assert.equal(gate.diagnosticsExportEnabled, false);
  assert.equal(gate.networkEnabled, false);
  assert.equal(gate.mediaCaptureEnabled, false);
  assert.deepEqual(gate.blockers, []);
  assert.match(nativeDevClientBuildGateSummary(gate), /planning only/);
});
