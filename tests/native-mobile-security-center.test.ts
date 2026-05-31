import assert from "node:assert/strict";
import { test } from "node:test";

import {
  describeSecurityCenterMode,
  initialSecurityCenterState,
  reduceSecurityCenterState,
} from "../apps/mobile/src/features/security-center.js";

test("native mobile security center starts with production blockers and disabled runtime", () => {
  assert.equal(initialSecurityCenterState.mode, "overview");
  assert.equal(initialSecurityCenterState.registrationRuntime, "disabled");
  assert.equal(initialSecurityCenterState.tokenBootstrapState, "disabled_public_preflight_only");
  assert.equal(initialSecurityCenterState.lifecycleTokenPresent, false);
  assert.equal(initialSecurityCenterState.productionReady, false);
  assert.ok(initialSecurityCenterState.blockers.includes("native_registration_enablement_gate_required"));
});

test("native mobile security center device state exposes no token or private key material", () => {
  const state = reduceSecurityCenterState(initialSecurityCenterState, "open_device_state");

  assert.equal(state.mode, "device_state_open");
  assert.equal(state.lifecycleTokenPresent, false);
  assert.equal(state.privateKeyMaterialAccessible, false);
  assert.equal(state.rawIdentifierVisible, false);
  assert.match(describeSecurityCenterMode("device_state_open"), /no lifecycle token or private key material/);
});

test("native mobile security center bootstrap state remains issuance-disabled", () => {
  const state = reduceSecurityCenterState(initialSecurityCenterState, "open_bootstrap_state");

  assert.equal(state.mode, "bootstrap_state_open");
  assert.equal(state.tokenBootstrapState, "disabled_public_preflight_only");
  assert.equal(state.networkEnabled, false);
  assert.match(describeSecurityCenterMode("bootstrap_state_open"), /cannot issue native lifecycle tokens/);
});

test("native mobile security center diagnostics preview is redacted and not exported", () => {
  const state = reduceSecurityCenterState(initialSecurityCenterState, "run_redaction_preview");

  assert.equal(state.mode, "diagnostics_preview_open");
  assert.equal(state.diagnosticsExportEnabled, false);
  assert.equal(state.redactedDiagnosticPreview?.status, "redacted");
  assert.deepEqual(
    state.redactedDiagnosticPreview?.fields,
    ["mode", "deviceState", "tokenBootstrapState", "blockerCount"],
  );
  assert.match(describeSecurityCenterMode("diagnostics_preview_open"), /not exported/);
});

test("native mobile security center production blockers stay visible", () => {
  const state = reduceSecurityCenterState(initialSecurityCenterState, "open_production_blockers");

  assert.equal(state.mode, "production_blockers_open");
  assert.equal(state.productionReady, false);
  assert.equal(state.networkEnabled, false);
  assert.match(describeSecurityCenterMode("production_blockers_open"), /Production release remains blocked/);
});
