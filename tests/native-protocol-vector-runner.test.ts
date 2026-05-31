import assert from "node:assert/strict";
import { test } from "node:test";

import {
  deriveNativeProtocolVectorRunnerGate,
  initialNativeProtocolVectorRunnerState,
  nativeProtocolVectorGroups,
  nativeProtocolVectorRunnerGateSummary,
  nativeProtocolVectorRunnerSummary,
  reduceNativeProtocolVectorRunnerState,
} from "../apps/mobile/src/features/native-protocol-vector-runner.ts";

test("native protocol vector runner blocks unloaded local evidence", () => {
  const gate = deriveNativeProtocolVectorRunnerGate(initialNativeProtocolVectorRunnerState);

  assert.equal(gate.allowsPlatformProtocolProofPlanning, false);
  assert.equal(gate.allowsNativeHarnessExecution, false);
  assert.equal(gate.nativeHarnessInvoked, false);
  assert.equal(gate.nativeSourceExecutionEnabled, false);
  assert.equal(gate.vectorFixtureReadEnabled, false);
  assert.equal(gate.networkEnabled, false);
  assert.equal(gate.authRefreshEnabled, false);
  assert.equal(gate.tokenIssuanceEnabled, false);
  assert.equal(gate.privateKeyMaterialAccessible, false);
  assert.equal(gate.plaintextMessageSendEnabled, false);
  assert.equal(gate.plaintextAttachmentSendEnabled, false);
  assert.equal(gate.productionMutationEnabled, false);
  assert.equal(gate.blockers.includes("native_protocol_vector_runner_not_loaded"), true);
  assert.match(nativeProtocolVectorRunnerSummary(initialNativeProtocolVectorRunnerState), /not loaded/);
  assert.match(nativeProtocolVectorRunnerGateSummary(gate), /Native harness execution remains disabled/);
});

test("native protocol vector runner pins every Android and iOS vector group", () => {
  const state = reduceNativeProtocolVectorRunnerState(
    initialNativeProtocolVectorRunnerState,
    "load_native_protocol_vector_runner",
  );

  assert.equal(state.loaded, true);
  assert.equal(state.fixtureRef, "tests/fixtures/protocol-vectors.v1.json");
  assert.equal(state.canonicalGate, "npm run check:protocol-vectors");
  assert.equal(state.platformRunners.length, 2);
  assert.equal(state.platformRunners.some((runner) => runner.nativeSourceRef === "native/android/app-shell/PhantomProtocolVectorRunner.kt"), true);
  assert.equal(state.platformRunners.some((runner) => runner.nativeSourceRef === "native/ios/app-shell/PhantomProtocolVectorRunner.swift"), true);

  for (const runner of state.platformRunners) {
    assert.deepEqual(runner.groups.map((group) => group.id), [...nativeProtocolVectorGroups]);
    assert.equal(runner.executionMode, "local_deterministic_harness");
    assert.equal(runner.nativeHarnessInvoked, false);
    assert.equal(runner.networkEnabled, false);
    assert.equal(runner.authRefreshEnabled, false);
    assert.equal(runner.tokenIssuanceEnabled, false);
    assert.equal(runner.privateKeyMaterialAccessible, false);
    assert.equal(runner.plaintextMessageSendEnabled, false);
    assert.equal(runner.plaintextAttachmentSendEnabled, false);
    assert.equal(runner.productionMutationEnabled, false);
  }
});

test("native protocol vector runner allows planning only after both platforms are planned", () => {
  let state = reduceNativeProtocolVectorRunnerState(
    initialNativeProtocolVectorRunnerState,
    "load_native_protocol_vector_runner",
  );

  state = reduceNativeProtocolVectorRunnerState(state, {
    type: "mark_platform_groups_planned",
    platform: "android",
  });

  let gate = deriveNativeProtocolVectorRunnerGate(state);
  assert.equal(gate.allowsPlatformProtocolProofPlanning, false);
  assert.equal(gate.platformsPlanned, 1);
  assert.equal(gate.blockers.includes("native_protocol_vector_groups_incomplete"), true);

  state = reduceNativeProtocolVectorRunnerState(state, {
    type: "mark_platform_groups_planned",
    platform: "ios",
  });
  gate = deriveNativeProtocolVectorRunnerGate(state);

  assert.equal(gate.allowsPlatformProtocolProofPlanning, true);
  assert.equal(gate.allowsNativeHarnessExecution, false);
  assert.equal(gate.platformsPlanned, gate.platformsTotal);
  assert.equal(gate.groupsPlanned, gate.groupsTotal);
  assert.equal(gate.vectorFixtureReadEnabled, false);
  assert.equal(gate.persistentEvidenceEnabled, false);
  assert.equal(gate.diagnosticsExportEnabled, false);
  assert.equal(gate.networkEnabled, false);
  assert.equal(gate.authRefreshEnabled, false);
  assert.equal(gate.privateKeyMaterialAccessible, false);
  assert.equal(gate.plaintextMessageSendEnabled, false);
  assert.equal(gate.plaintextAttachmentSendEnabled, false);
  assert.equal(gate.productionMutationEnabled, false);
  assert.deepEqual(gate.blockers, []);
  assert.match(nativeProtocolVectorRunnerGateSummary(gate), /planning evidence only/);
});
