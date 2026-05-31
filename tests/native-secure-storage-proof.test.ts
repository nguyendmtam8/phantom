import assert from "node:assert/strict";
import { test } from "node:test";

import {
  deriveNativeSecureStorageProofGate,
  initialNativeSecureStorageProofState,
  nativeSecureStorageProofGateSummary,
  nativeSecureStorageProofSummary,
  reduceNativeSecureStorageProofState,
} from "../apps/mobile/src/features/native-secure-storage-proof.ts";

test("native secure-storage proof blocks unloaded evidence", () => {
  const gate = deriveNativeSecureStorageProofGate(initialNativeSecureStorageProofState);

  assert.equal(gate.allowsSecureStorageProofPlanning, false);
  assert.equal(gate.allowsNativeSecureStorageProbe, false);
  assert.equal(gate.nativeStorageAdapterInvoked, false);
  assert.equal(gate.nativeSourceExecutionEnabled, false);
  assert.equal(gate.secureStorageSecretWriteEnabled, false);
  assert.equal(gate.nonSecretCanaryWriteEnabled, false);
  assert.equal(gate.lifecycleTokenStorageEnabled, false);
  assert.equal(gate.privateKeyGenerationEnabled, false);
  assert.equal(gate.privateKeyMaterialAccessible, false);
  assert.equal(gate.localAuthPromptEnabled, false);
  assert.equal(gate.platformSecureStorageAccessEnabled, false);
  assert.equal(gate.networkEnabled, false);
  assert.equal(gate.tokenIssuanceEnabled, false);
  assert.equal(gate.productionReady, false);
  assert.equal(gate.blockers.includes("native_secure_storage_proof_not_loaded"), true);
  assert.match(nativeSecureStorageProofSummary(initialNativeSecureStorageProofState), /not loaded/);
  assert.match(nativeSecureStorageProofGateSummary(gate), /Native secure-storage probes remain disabled/);
});

test("native secure-storage proof pins Android and iOS storage contracts", () => {
  const state = reduceNativeSecureStorageProofState(
    initialNativeSecureStorageProofState,
    "load_native_secure_storage_proof",
  );

  assert.equal(state.loaded, true);
  assert.equal(state.platforms.length, 2);
  assert.equal(state.platforms.some((platform) => platform.fixtureRef === "tests/fixtures/android-secure-storage-adapter.v1.json"), true);
  assert.equal(state.platforms.some((platform) => platform.fixtureRef === "tests/fixtures/ios-secure-storage-local-auth-adapter.v1.json"), true);
  assert.equal(state.platforms.some((platform) => platform.nativeSourceRef === "native/android/app-shell/PhantomSecureStorageBoundary.kt"), true);
  assert.equal(state.platforms.some((platform) => platform.nativeSourceRef === "native/ios/app-shell/PhantomSecureStorageBoundary.swift"), true);

  for (const platform of state.platforms) {
    assert.equal(platform.nativeStorageAdapterInvoked, false);
    assert.equal(platform.nativeSourceExecutionEnabled, false);
    assert.equal(platform.secureStorageSecretWriteEnabled, false);
    assert.equal(platform.nonSecretCanaryWriteEnabled, false);
    assert.equal(platform.lifecycleTokenStorageEnabled, false);
    assert.equal(platform.privateKeyGenerationEnabled, false);
    assert.equal(platform.privateKeyMaterialAccessible, false);
    assert.equal(platform.localAuthPromptEnabled, false);
    assert.equal(platform.platformSecureStorageAccessEnabled, false);
    assert.equal(platform.plaintextAtRestAllowed, false);
    assert.equal(platform.cloudBackupAllowed, false);
    assert.equal(platform.tokenIssuanceEnabled, false);
    assert.equal(platform.productionReady, false);
  }
});

test("native secure-storage proof allows planning only after both platforms are planned", () => {
  let state = reduceNativeSecureStorageProofState(
    initialNativeSecureStorageProofState,
    "load_native_secure_storage_proof",
  );

  state = reduceNativeSecureStorageProofState(state, {
    type: "mark_platform_evidence_planned",
    platform: "android",
  });

  let gate = deriveNativeSecureStorageProofGate(state);
  assert.equal(gate.allowsSecureStorageProofPlanning, false);
  assert.equal(gate.platformsPlanned, 1);
  assert.equal(gate.blockers.includes("native_secure_storage_evidence_incomplete"), true);

  state = reduceNativeSecureStorageProofState(state, {
    type: "mark_platform_evidence_planned",
    platform: "ios",
  });
  gate = deriveNativeSecureStorageProofGate(state);

  assert.equal(gate.allowsSecureStorageProofPlanning, true);
  assert.equal(gate.allowsNativeSecureStorageProbe, false);
  assert.equal(gate.platformsPlanned, gate.platformsTotal);
  assert.equal(gate.evidencePlanned, gate.evidenceTotal);
  assert.equal(gate.nativeStorageAdapterInvoked, false);
  assert.equal(gate.nativeSourceExecutionEnabled, false);
  assert.equal(gate.secureStorageSecretWriteEnabled, false);
  assert.equal(gate.nonSecretCanaryWriteEnabled, false);
  assert.equal(gate.lifecycleTokenStorageEnabled, false);
  assert.equal(gate.privateKeyGenerationEnabled, false);
  assert.equal(gate.privateKeyMaterialAccessible, false);
  assert.equal(gate.localAuthPromptEnabled, false);
  assert.equal(gate.platformSecureStorageAccessEnabled, false);
  assert.equal(gate.persistentEvidenceEnabled, false);
  assert.equal(gate.diagnosticsExportEnabled, false);
  assert.deepEqual(gate.blockers, []);
  assert.match(nativeSecureStorageProofGateSummary(gate), /planning evidence only/);
});
