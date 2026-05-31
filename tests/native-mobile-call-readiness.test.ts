import assert from "node:assert/strict";
import { test } from "node:test";

import {
  callReadinessSummary,
  initialCallReadinessState,
  reduceCallReadinessState,
} from "../apps/mobile/src/features/call-readiness.js";

test("native mobile call readiness starts blocked and local-only", () => {
  assert.equal(initialCallReadinessState.callReady, false);
  assert.equal(initialCallReadinessState.mediaCaptureEnabled, false);
  assert.equal(initialCallReadinessState.turnFetchEnabled, false);
  assert.equal(initialCallReadinessState.sdpExchangeEnabled, false);
  assert.equal(initialCallReadinessState.iceExchangeEnabled, false);
  assert.equal(initialCallReadinessState.callTransportEnabled, false);
  assert.equal(initialCallReadinessState.networkEnabled, false);
  assert.deepEqual(
    initialCallReadinessState.callBlockedReasons,
    ["native_media_permission_required", "call_verification_required", "turn_sdp_ice_disabled"],
  );
});

test("native mobile call readiness prepares local call shell only", () => {
  const prepared = reduceCallReadinessState(initialCallReadinessState, "prepare_call");

  assert.equal(prepared.callReady, true);
  assert.equal(prepared.mediaCaptureEnabled, false);
  assert.equal(prepared.callTransportEnabled, false);
  assert.equal(prepared.networkEnabled, false);
  assert.match(callReadinessSummary(prepared), /media capture and call transport remain blocked/);
});

test("native mobile call readiness ignores placeholders before prepare", () => {
  const microphone = reduceCallReadinessState(initialCallReadinessState, "prepare_microphone_placeholder");
  const camera = reduceCallReadinessState(initialCallReadinessState, "prepare_camera_placeholder");

  assert.equal(microphone, initialCallReadinessState);
  assert.equal(camera, initialCallReadinessState);
});

test("native mobile call readiness placeholders do not enable media capture", () => {
  const prepared = reduceCallReadinessState(initialCallReadinessState, "prepare_call");
  const microphone = reduceCallReadinessState(prepared, "prepare_microphone_placeholder");
  const camera = reduceCallReadinessState(microphone, "prepare_camera_placeholder");

  assert.equal(camera.microphonePlaceholderReady, true);
  assert.equal(camera.cameraPlaceholderReady, true);
  assert.equal(camera.mediaCaptureEnabled, false);
  assert.equal(camera.networkEnabled, false);
});

test("native mobile call readiness verification placeholders do not enable transport", () => {
  const prepared = reduceCallReadinessState(initialCallReadinessState, "prepare_call");
  const dtls = reduceCallReadinessState(prepared, "prepare_dtls_srtp_placeholder");
  const sas = reduceCallReadinessState(dtls, "prepare_sas_placeholder");

  assert.equal(sas.dtlsSrtpPlaceholderReady, true);
  assert.equal(sas.sasVerificationPlaceholderReady, true);
  assert.equal(sas.turnFetchEnabled, false);
  assert.equal(sas.sdpExchangeEnabled, false);
  assert.equal(sas.iceExchangeEnabled, false);
  assert.equal(sas.callTransportEnabled, false);
});
