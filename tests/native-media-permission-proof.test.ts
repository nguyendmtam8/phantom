import assert from "node:assert/strict";
import { test } from "node:test";

import {
  deriveNativeMediaPermissionProofGate,
  initialNativeMediaPermissionProofState,
  nativeMediaPermissionProofGateSummary,
  nativeMediaPermissionProofSummary,
  reduceNativeMediaPermissionProofState,
} from "../apps/mobile/src/features/native-media-permission-proof.ts";

test("native media permission proof starts unloaded and keeps runtime gates closed", () => {
  const gate = deriveNativeMediaPermissionProofGate(initialNativeMediaPermissionProofState);

  assert.equal(gate.loaded, false);
  assert.equal(gate.allowsMediaPermissionProofPlanning, false);
  assert.equal(gate.allowsNativePermissionPrompt, false);
  assert.equal(gate.allowsMediaCapture, false);
  assert.equal(gate.nativePermissionPromptEnabled, false);
  assert.equal(gate.cameraPermissionPromptEnabled, false);
  assert.equal(gate.microphonePermissionPromptEnabled, false);
  assert.equal(gate.mediaCaptureEnabled, false);
  assert.equal(gate.cameraCaptureEnabled, false);
  assert.equal(gate.microphoneCaptureEnabled, false);
  assert.equal(gate.localMediaStreamEnabled, false);
  assert.equal(gate.webrtcPeerConnectionEnabled, false);
  assert.equal(gate.callTransportEnabled, false);
  assert.equal(gate.turnFetchEnabled, false);
  assert.equal(gate.sdpExchangeEnabled, false);
  assert.equal(gate.iceExchangeEnabled, false);
  assert.equal(gate.networkEnabled, false);
  assert.equal(gate.tokenIssuanceEnabled, false);
  assert.equal(gate.productionReady, false);
  assert.equal(gate.blockers.includes("native_media_permission_proof_not_loaded"), true);
  assert.match(nativeMediaPermissionProofSummary(initialNativeMediaPermissionProofState), /not loaded/);
  assert.match(nativeMediaPermissionProofGateSummary(gate), /media capture remain disabled/);
});

test("native media permission proof pins Android and iOS call verification refs", () => {
  const state = reduceNativeMediaPermissionProofState(
    initialNativeMediaPermissionProofState,
    "load_native_media_permission_proof",
  );

  assert.equal(state.loaded, true);
  assert.equal(state.platforms.length, 2);

  const android = state.platforms.find((platform) => platform.platform === "android");
  const ios = state.platforms.find((platform) => platform.platform === "ios");

  assert.ok(android);
  assert.equal(android.permissionProvider, "AndroidRuntimePermissions");
  assert.equal(android.sharedSurfaceRef, "native/shared/app-shell/nativeCallVerificationSurface.mjs");
  assert.equal(android.nativeManifestRef, "native/android/app-shell/phantomAndroidCallVerificationSurface.mjs");
  assert.equal(android.nativeSourceRef, "native/android/app-shell/PhantomCallVerificationSurface.kt");
  assert.equal(android.callCoreRef, "src/shared/callVerificationProtocolCore.ts");
  assert.equal(android.fixtureRef, "tests/fixtures/protocol-vectors.v1.json");
  assert.equal(android.relayOnlyPolicy, "user_visible_required");
  assert.equal(android.nativePermissionPromptEnabled, false);
  assert.equal(android.mediaCaptureEnabled, false);
  assert.equal(android.turnFetchEnabled, false);

  assert.ok(ios);
  assert.equal(ios.permissionProvider, "AVFoundationPermissions");
  assert.equal(ios.sharedSurfaceRef, "native/shared/app-shell/nativeCallVerificationSurface.mjs");
  assert.equal(ios.nativeManifestRef, "native/ios/app-shell/phantomIosCallVerificationSurface.mjs");
  assert.equal(ios.nativeSourceRef, "native/ios/app-shell/PhantomCallVerificationSurface.swift");
  assert.equal(ios.callCoreRef, "src/shared/callVerificationProtocolCore.ts");
  assert.equal(ios.fixtureRef, "tests/fixtures/protocol-vectors.v1.json");
  assert.equal(ios.relayOnlyPolicy, "user_visible_required");
  assert.equal(ios.nativePermissionPromptEnabled, false);
  assert.equal(ios.mediaCaptureEnabled, false);
  assert.equal(ios.turnFetchEnabled, false);
});

test("native media permission proof requires both platforms before planning is allowed", () => {
  let state = reduceNativeMediaPermissionProofState(
    initialNativeMediaPermissionProofState,
    "load_native_media_permission_proof",
  );

  state = reduceNativeMediaPermissionProofState(state, {
    type: "mark_platform_evidence_planned",
    platform: "android",
  });
  let gate = deriveNativeMediaPermissionProofGate(state);

  assert.equal(gate.platformsPlanned, 1);
  assert.equal(gate.allowsMediaPermissionProofPlanning, false);
  assert.equal(gate.blockers.includes("native_media_permission_evidence_incomplete"), true);

  state = reduceNativeMediaPermissionProofState(state, {
    type: "mark_platform_evidence_planned",
    platform: "ios",
  });
  gate = deriveNativeMediaPermissionProofGate(state);

  assert.equal(gate.platformsPlanned, 2);
  assert.equal(gate.evidencePlanned, gate.evidenceTotal);
  assert.equal(gate.allowsMediaPermissionProofPlanning, true);
  assert.equal(gate.allowsNativePermissionPrompt, false);
  assert.equal(gate.allowsMediaCapture, false);
  assert.equal(gate.mediaCaptureEnabled, false);
  assert.equal(gate.cameraCaptureEnabled, false);
  assert.equal(gate.microphoneCaptureEnabled, false);
  assert.equal(gate.localMediaStreamEnabled, false);
  assert.equal(gate.webrtcPeerConnectionEnabled, false);
  assert.equal(gate.callTransportEnabled, false);
  assert.equal(gate.turnFetchEnabled, false);
  assert.equal(gate.sdpExchangeEnabled, false);
  assert.equal(gate.iceExchangeEnabled, false);
  assert.equal(gate.networkEnabled, false);
  assert.equal(gate.authRefreshEnabled, false);
  assert.equal(gate.tokenIssuanceEnabled, false);
  assert.equal(gate.plaintextMessageSendEnabled, false);
  assert.equal(gate.plaintextAttachmentSendEnabled, false);
  assert.equal(gate.productionReady, false);
  assert.deepEqual(gate.blockers, []);
  assert.match(nativeMediaPermissionProofSummary(state), /media permission evidence rows planned/);
  assert.match(nativeMediaPermissionProofGateSummary(gate), /planning evidence only/);
});
