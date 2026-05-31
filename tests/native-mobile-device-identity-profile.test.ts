import assert from "node:assert/strict";
import { test } from "node:test";

import {
  deviceIdentityProfileSummary,
  initialDeviceIdentityProfileState,
  reduceDeviceIdentityProfileState,
} from "../apps/mobile/src/features/device-identity-profile.js";

test("native mobile device identity profile starts local-only and blocked", () => {
  assert.equal(initialDeviceIdentityProfileState.localOnly, true);
  assert.equal(initialDeviceIdentityProfileState.keyGenerationEnabled, false);
  assert.equal(initialDeviceIdentityProfileState.privateKeyMaterialAccessible, false);
  assert.equal(initialDeviceIdentityProfileState.tokenIssuanceEnabled, false);
  assert.equal(initialDeviceIdentityProfileState.registrationEnabled, false);
  assert.equal(initialDeviceIdentityProfileState.networkEnabled, false);
  assert.equal(initialDeviceIdentityProfileState.productionReady, false);
  assert.match(deviceIdentityProfileSummary(initialDeviceIdentityProfileState), /not prepared/);
});

test("native mobile device identity profile prepares local plan only", () => {
  const prepared = reduceDeviceIdentityProfileState(
    initialDeviceIdentityProfileState,
    "prepare_device_profile",
  );

  assert.equal(prepared.profilePlanReady, true);
  assert.equal(prepared.keyGenerationEnabled, false);
  assert.equal(prepared.registrationEnabled, false);
  assert.equal(prepared.networkEnabled, false);
});

test("native mobile device identity profile ignores marks before plan", () => {
  const label = reduceDeviceIdentityProfileState(
    initialDeviceIdentityProfileState,
    "mark_device_label",
  );
  const localRef = reduceDeviceIdentityProfileState(
    initialDeviceIdentityProfileState,
    "mark_local_device_ref",
  );

  assert.equal(label, initialDeviceIdentityProfileState);
  assert.equal(localRef, initialDeviceIdentityProfileState);
});

test("native mobile device identity profile marks preview refs without enabling secrets", () => {
  const prepared = reduceDeviceIdentityProfileState(
    initialDeviceIdentityProfileState,
    "prepare_device_profile",
  );
  const label = reduceDeviceIdentityProfileState(prepared, "mark_device_label");
  const localRef = reduceDeviceIdentityProfileState(label, "mark_local_device_ref");
  const publicPreview = reduceDeviceIdentityProfileState(localRef, "mark_public_identity_preview");
  const verification = reduceDeviceIdentityProfileState(publicPreview, "mark_verification_preview");

  assert.equal(verification.deviceLabelReady, true);
  assert.equal(verification.localDeviceRefReady, true);
  assert.equal(verification.publicIdentityPreviewReady, true);
  assert.equal(verification.verificationPreviewReady, true);
  assert.equal(verification.privateKeyMaterialAccessible, false);
  assert.equal(verification.keyGenerationEnabled, false);
  assert.equal(verification.tokenIssuanceEnabled, false);
  assert.equal(verification.registrationEnabled, false);
  assert.match(deviceIdentityProfileSummary(verification), /4 device identity profile checks/);
});
