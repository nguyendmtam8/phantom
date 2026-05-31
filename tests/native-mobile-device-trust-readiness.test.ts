import assert from "node:assert/strict";
import { test } from "node:test";

import {
  deviceTrustReadinessSummary,
  initialDeviceTrustReadinessState,
  reduceDeviceTrustReadinessState,
} from "../apps/mobile/src/features/device-trust-readiness.js";

test("native mobile device trust readiness starts blocked and local-only", () => {
  assert.equal(initialDeviceTrustReadinessState.trustPlanReady, false);
  assert.equal(initialDeviceTrustReadinessState.silentTrustUpdateEnabled, false);
  assert.equal(initialDeviceTrustReadinessState.trustStoreWriteEnabled, false);
  assert.equal(initialDeviceTrustReadinessState.warningResolutionEnabled, false);
  assert.equal(initialDeviceTrustReadinessState.serverMutationEnabled, false);
  assert.equal(initialDeviceTrustReadinessState.rawIdentifierVisible, false);
  assert.equal(initialDeviceTrustReadinessState.networkEnabled, false);
  assert.equal(initialDeviceTrustReadinessState.productionReady, false);
  assert.deepEqual(
    initialDeviceTrustReadinessState.blockers,
    [
      "safety_number_match_required",
      "explicit_user_verification_required",
      "contact_warning_resolution_gate_required",
    ],
  );
});

test("native mobile device trust readiness prepares local plan only", () => {
  const prepared = reduceDeviceTrustReadinessState(
    initialDeviceTrustReadinessState,
    "prepare_trust_plan",
  );

  assert.equal(prepared.trustPlanReady, true);
  assert.equal(prepared.silentTrustUpdateEnabled, false);
  assert.equal(prepared.trustStoreWriteEnabled, false);
  assert.equal(prepared.networkEnabled, false);
  assert.match(deviceTrustReadinessSummary(prepared), /remain blocked/);
});

test("native mobile device trust readiness ignores checks before plan", () => {
  const safety = reduceDeviceTrustReadinessState(
    initialDeviceTrustReadinessState,
    "mark_safety_number_match",
  );
  const qr = reduceDeviceTrustReadinessState(
    initialDeviceTrustReadinessState,
    "mark_qr_scan_placeholder",
  );

  assert.equal(safety, initialDeviceTrustReadinessState);
  assert.equal(qr, initialDeviceTrustReadinessState);
});

test("native mobile device trust readiness marks checks without enabling trust writes", () => {
  const prepared = reduceDeviceTrustReadinessState(
    initialDeviceTrustReadinessState,
    "prepare_trust_plan",
  );
  const safety = reduceDeviceTrustReadinessState(prepared, "mark_safety_number_match");
  const qr = reduceDeviceTrustReadinessState(safety, "mark_qr_scan_placeholder");
  const write = reduceDeviceTrustReadinessState(qr, "mark_explicit_trust_write");
  const warning = reduceDeviceTrustReadinessState(write, "mark_warning_resolution_gate");

  assert.equal(warning.safetyNumberMatchReady, true);
  assert.equal(warning.qrScanPlaceholderReady, true);
  assert.equal(warning.explicitTrustWriteReady, true);
  assert.equal(warning.warningResolutionGateReady, true);
  assert.equal(warning.silentTrustUpdateEnabled, false);
  assert.equal(warning.trustStoreWriteEnabled, false);
  assert.equal(warning.warningResolutionEnabled, false);
  assert.equal(warning.serverMutationEnabled, false);
  assert.equal(warning.rawIdentifierVisible, false);
  assert.equal(warning.networkEnabled, false);
});
