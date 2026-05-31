import assert from "node:assert/strict";
import { test } from "node:test";

import {
  deriveNativeLocalAuthProofGate,
  initialNativeLocalAuthProofState,
  nativeLocalAuthProofGateSummary,
  nativeLocalAuthProofSummary,
  reduceNativeLocalAuthProofState,
} from "../apps/mobile/src/features/native-local-auth-proof.ts";

test("native local-auth proof starts unloaded and keeps runtime gates closed", () => {
  const gate = deriveNativeLocalAuthProofGate(initialNativeLocalAuthProofState);

  assert.equal(gate.loaded, false);
  assert.equal(gate.allowsLocalAuthProofPlanning, false);
  assert.equal(gate.allowsNativeLocalAuthPrompt, false);
  assert.equal(gate.nativeLocalAuthPromptEnabled, false);
  assert.equal(gate.nativeLocalAuthRuntimeInvoked, false);
  assert.equal(gate.nativeSourceExecutionEnabled, false);
  assert.equal(gate.signingEnabled, false);
  assert.equal(gate.linkedDeviceDecryptEnabled, false);
  assert.equal(gate.privateKeyMaterialAccessible, false);
  assert.equal(gate.localAuthResultPersisted, false);
  assert.equal(gate.persistentEvidenceEnabled, false);
  assert.equal(gate.diagnosticsExportEnabled, false);
  assert.equal(gate.networkEnabled, false);
  assert.equal(gate.tokenBootstrapEnabled, false);
  assert.equal(gate.tokenIssuanceEnabled, false);
  assert.equal(gate.backgroundAttemptAllowed, false);
  assert.equal(gate.remoteTriggerAllowed, false);
  assert.equal(gate.productionReady, false);
  assert.equal(gate.blockers.includes("native_local_auth_proof_not_loaded"), true);
  assert.match(nativeLocalAuthProofSummary(initialNativeLocalAuthProofState), /not loaded/);
  assert.match(nativeLocalAuthProofGateSummary(gate), /prompts remain disabled/);
});

test("native local-auth proof pins Android and iOS contracts, fixtures, and source refs", () => {
  const state = reduceNativeLocalAuthProofState(
    initialNativeLocalAuthProofState,
    "load_native_local_auth_proof",
  );

  assert.equal(state.loaded, true);
  assert.equal(state.platforms.length, 2);

  const android = state.platforms.find((platform) => platform.platform === "android");
  const ios = state.platforms.find((platform) => platform.platform === "ios");

  assert.ok(android);
  assert.equal(android.localAuthContractRef, "docs/ANDROID_LOCAL_AUTH_SIGNING_CONTRACT.md");
  assert.equal(android.fixtureRef, "tests/fixtures/android-local-auth-signing-adapter.v1.json");
  assert.equal(android.nativeSourceRef, "native/android/token-bootstrap/TokenBootstrapLocalConfirmationModule.kt");
  assert.equal(android.provider, "BiometricPrompt");
  assert.equal(android.confirmationKind, "native-local-auth");
  assert.equal(android.nativeLocalAuthPromptEnabled, false);
  assert.equal(android.signingEnabled, false);
  assert.equal(android.linkedDeviceDecryptEnabled, false);

  assert.ok(ios);
  assert.equal(ios.localAuthContractRef, "docs/IOS_SECURE_STORAGE_LOCAL_AUTH_CONTRACT.md");
  assert.equal(ios.fixtureRef, "tests/fixtures/ios-secure-storage-local-auth-adapter.v1.json");
  assert.equal(ios.nativeSourceRef, "native/ios/token-bootstrap/TokenBootstrapLocalConfirmationModule.swift");
  assert.equal(ios.provider, "LocalAuthentication");
  assert.equal(ios.confirmationKind, "native-local-auth");
  assert.equal(ios.nativeLocalAuthPromptEnabled, false);
  assert.equal(ios.signingEnabled, false);
  assert.equal(ios.linkedDeviceDecryptEnabled, false);
});

test("native local-auth proof requires both platforms before planning is allowed", () => {
  let state = reduceNativeLocalAuthProofState(
    initialNativeLocalAuthProofState,
    "load_native_local_auth_proof",
  );

  state = reduceNativeLocalAuthProofState(state, {
    type: "mark_platform_evidence_planned",
    platform: "android",
  });
  let gate = deriveNativeLocalAuthProofGate(state);

  assert.equal(gate.platformsPlanned, 1);
  assert.equal(gate.allowsLocalAuthProofPlanning, false);
  assert.equal(gate.blockers.includes("native_local_auth_evidence_incomplete"), true);

  state = reduceNativeLocalAuthProofState(state, {
    type: "mark_platform_evidence_planned",
    platform: "ios",
  });
  gate = deriveNativeLocalAuthProofGate(state);

  assert.equal(gate.platformsPlanned, 2);
  assert.equal(gate.evidencePlanned, gate.evidenceTotal);
  assert.equal(gate.allowsLocalAuthProofPlanning, true);
  assert.equal(gate.allowsNativeLocalAuthPrompt, false);
  assert.equal(gate.nativeLocalAuthRuntimeInvoked, false);
  assert.equal(gate.signingEnabled, false);
  assert.equal(gate.linkedDeviceDecryptEnabled, false);
  assert.equal(gate.privateKeyMaterialAccessible, false);
  assert.equal(gate.localAuthResultPersisted, false);
  assert.equal(gate.networkEnabled, false);
  assert.equal(gate.tokenBootstrapEnabled, false);
  assert.equal(gate.tokenIssuanceEnabled, false);
  assert.equal(gate.backgroundAttemptAllowed, false);
  assert.equal(gate.remoteTriggerAllowed, false);
  assert.equal(gate.productionReady, false);
  assert.deepEqual(gate.blockers, []);
  assert.match(nativeLocalAuthProofSummary(state), /local-auth evidence rows planned/);
  assert.match(nativeLocalAuthProofGateSummary(gate), /planning evidence only/);
});
