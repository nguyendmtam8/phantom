export type NativeMediaPermissionProofPlatformId = "android" | "ios";

export type NativeMediaPermissionProofEvidenceStatus = "blocked" | "planned";

export type NativeMediaPermissionProofEvidenceId =
  | "android_call_verification_surface_ref"
  | "android_camera_permission_prompt_plan"
  | "android_microphone_permission_prompt_plan"
  | "android_media_capture_blocker_plan"
  | "android_turn_sdp_ice_disabled_plan"
  | "android_relay_only_call_mode_plan"
  | "ios_call_verification_surface_ref"
  | "ios_camera_permission_prompt_plan"
  | "ios_microphone_permission_prompt_plan"
  | "ios_media_capture_blocker_plan"
  | "ios_turn_sdp_ice_disabled_plan"
  | "ios_relay_only_call_mode_plan";

export type NativeMediaPermissionProofEvidence = {
  id: NativeMediaPermissionProofEvidenceId;
  title: string;
  status: NativeMediaPermissionProofEvidenceStatus;
  blocker: string;
  localOnly: true;
  metadataOnly: true;
  nativePermissionPromptEnabled: false;
  cameraPermissionPromptEnabled: false;
  microphonePermissionPromptEnabled: false;
  mediaCaptureEnabled: false;
  cameraCaptureEnabled: false;
  microphoneCaptureEnabled: false;
  localMediaStreamEnabled: false;
  webrtcPeerConnectionEnabled: false;
  callTransportEnabled: false;
  turnFetchEnabled: false;
  sdpExchangeEnabled: false;
  iceExchangeEnabled: false;
  nativeSourceExecutionEnabled: false;
  persistentEvidenceEnabled: false;
  diagnosticsExportEnabled: false;
  networkEnabled: false;
  authRefreshEnabled: false;
  tokenIssuanceEnabled: false;
  privateKeyMaterialAccessible: false;
  plaintextMessageSendEnabled: false;
  plaintextAttachmentSendEnabled: false;
  productionReady: false;
};

export type NativeMediaPermissionProofPlatform = {
  platform: NativeMediaPermissionProofPlatformId;
  title: string;
  permissionProvider: "AndroidRuntimePermissions" | "AVFoundationPermissions";
  sharedSurfaceRef: "native/shared/app-shell/nativeCallVerificationSurface.mjs";
  nativeManifestRef:
    | "native/android/app-shell/phantomAndroidCallVerificationSurface.mjs"
    | "native/ios/app-shell/phantomIosCallVerificationSurface.mjs";
  nativeSourceRef:
    | "native/android/app-shell/PhantomCallVerificationSurface.kt"
    | "native/ios/app-shell/PhantomCallVerificationSurface.swift";
  callCoreRef: "src/shared/callVerificationProtocolCore.ts";
  fixtureRef: "tests/fixtures/protocol-vectors.v1.json";
  relayOnlyPolicy: "user_visible_required";
  evidence: readonly NativeMediaPermissionProofEvidence[];
  localOnly: true;
  metadataOnly: true;
  nativePermissionPromptEnabled: false;
  cameraPermissionPromptEnabled: false;
  microphonePermissionPromptEnabled: false;
  mediaCaptureEnabled: false;
  cameraCaptureEnabled: false;
  microphoneCaptureEnabled: false;
  localMediaStreamEnabled: false;
  webrtcPeerConnectionEnabled: false;
  callTransportEnabled: false;
  turnFetchEnabled: false;
  sdpExchangeEnabled: false;
  iceExchangeEnabled: false;
  nativeSourceExecutionEnabled: false;
  persistentEvidenceEnabled: false;
  diagnosticsExportEnabled: false;
  networkEnabled: false;
  authRefreshEnabled: false;
  tokenIssuanceEnabled: false;
  privateKeyMaterialAccessible: false;
  plaintextMessageSendEnabled: false;
  plaintextAttachmentSendEnabled: false;
  productionReady: false;
};

export type NativeMediaPermissionProofState = {
  loaded: boolean;
  localOnly: true;
  platforms: readonly NativeMediaPermissionProofPlatform[];
  nativePermissionPromptEnabled: false;
  cameraPermissionPromptEnabled: false;
  microphonePermissionPromptEnabled: false;
  mediaCaptureEnabled: false;
  cameraCaptureEnabled: false;
  microphoneCaptureEnabled: false;
  localMediaStreamEnabled: false;
  webrtcPeerConnectionEnabled: false;
  callTransportEnabled: false;
  turnFetchEnabled: false;
  sdpExchangeEnabled: false;
  iceExchangeEnabled: false;
  nativeSourceExecutionEnabled: false;
  persistentEvidenceEnabled: false;
  diagnosticsExportEnabled: false;
  networkEnabled: false;
  authRefreshEnabled: false;
  tokenIssuanceEnabled: false;
  privateKeyMaterialAccessible: false;
  plaintextMessageSendEnabled: false;
  plaintextAttachmentSendEnabled: false;
  productionReady: false;
};

export type NativeMediaPermissionProofGateState = {
  localOnly: true;
  loaded: boolean;
  platformsPlanned: number;
  platformsTotal: number;
  evidencePlanned: number;
  evidenceTotal: number;
  allowsMediaPermissionProofPlanning: boolean;
  allowsNativePermissionPrompt: false;
  allowsMediaCapture: false;
  nativePermissionPromptEnabled: false;
  cameraPermissionPromptEnabled: false;
  microphonePermissionPromptEnabled: false;
  mediaCaptureEnabled: false;
  cameraCaptureEnabled: false;
  microphoneCaptureEnabled: false;
  localMediaStreamEnabled: false;
  webrtcPeerConnectionEnabled: false;
  callTransportEnabled: false;
  turnFetchEnabled: false;
  sdpExchangeEnabled: false;
  iceExchangeEnabled: false;
  nativeSourceExecutionEnabled: false;
  persistentEvidenceEnabled: false;
  diagnosticsExportEnabled: false;
  networkEnabled: false;
  authRefreshEnabled: false;
  tokenIssuanceEnabled: false;
  privateKeyMaterialAccessible: false;
  plaintextMessageSendEnabled: false;
  plaintextAttachmentSendEnabled: false;
  productionReady: false;
  blockers: readonly string[];
};

export type NativeMediaPermissionProofAction =
  | "load_native_media_permission_proof"
  | "reset"
  | {
    type: "mark_evidence_planned";
    platform: NativeMediaPermissionProofPlatformId;
    evidence: NativeMediaPermissionProofEvidenceId;
  }
  | {
    type: "mark_platform_evidence_planned";
    platform: NativeMediaPermissionProofPlatformId;
  };

export const initialNativeMediaPermissionProofState: NativeMediaPermissionProofState = Object.freeze({
  loaded: false,
  localOnly: true,
  platforms: Object.freeze([]),
  nativePermissionPromptEnabled: false,
  cameraPermissionPromptEnabled: false,
  microphonePermissionPromptEnabled: false,
  mediaCaptureEnabled: false,
  cameraCaptureEnabled: false,
  microphoneCaptureEnabled: false,
  localMediaStreamEnabled: false,
  webrtcPeerConnectionEnabled: false,
  callTransportEnabled: false,
  turnFetchEnabled: false,
  sdpExchangeEnabled: false,
  iceExchangeEnabled: false,
  nativeSourceExecutionEnabled: false,
  persistentEvidenceEnabled: false,
  diagnosticsExportEnabled: false,
  networkEnabled: false,
  authRefreshEnabled: false,
  tokenIssuanceEnabled: false,
  privateKeyMaterialAccessible: false,
  plaintextMessageSendEnabled: false,
  plaintextAttachmentSendEnabled: false,
  productionReady: false,
});

const closedEvidenceGates = Object.freeze({
  localOnly: true,
  metadataOnly: true,
  nativePermissionPromptEnabled: false,
  cameraPermissionPromptEnabled: false,
  microphonePermissionPromptEnabled: false,
  mediaCaptureEnabled: false,
  cameraCaptureEnabled: false,
  microphoneCaptureEnabled: false,
  localMediaStreamEnabled: false,
  webrtcPeerConnectionEnabled: false,
  callTransportEnabled: false,
  turnFetchEnabled: false,
  sdpExchangeEnabled: false,
  iceExchangeEnabled: false,
  nativeSourceExecutionEnabled: false,
  persistentEvidenceEnabled: false,
  diagnosticsExportEnabled: false,
  networkEnabled: false,
  authRefreshEnabled: false,
  tokenIssuanceEnabled: false,
  privateKeyMaterialAccessible: false,
  plaintextMessageSendEnabled: false,
  plaintextAttachmentSendEnabled: false,
  productionReady: false,
} satisfies Omit<NativeMediaPermissionProofEvidence, "id" | "title" | "status" | "blocker">);

const closedPlatformGates = Object.freeze({
  localOnly: true,
  metadataOnly: true,
  nativePermissionPromptEnabled: false,
  cameraPermissionPromptEnabled: false,
  microphonePermissionPromptEnabled: false,
  mediaCaptureEnabled: false,
  cameraCaptureEnabled: false,
  microphoneCaptureEnabled: false,
  localMediaStreamEnabled: false,
  webrtcPeerConnectionEnabled: false,
  callTransportEnabled: false,
  turnFetchEnabled: false,
  sdpExchangeEnabled: false,
  iceExchangeEnabled: false,
  nativeSourceExecutionEnabled: false,
  persistentEvidenceEnabled: false,
  diagnosticsExportEnabled: false,
  networkEnabled: false,
  authRefreshEnabled: false,
  tokenIssuanceEnabled: false,
  privateKeyMaterialAccessible: false,
  plaintextMessageSendEnabled: false,
  plaintextAttachmentSendEnabled: false,
  productionReady: false,
} satisfies Omit<
  NativeMediaPermissionProofPlatform,
  | "platform"
  | "title"
  | "permissionProvider"
  | "sharedSurfaceRef"
  | "nativeManifestRef"
  | "nativeSourceRef"
  | "callCoreRef"
  | "fixtureRef"
  | "relayOnlyPolicy"
  | "evidence"
>);

const nativeMediaPermissionProofPlatforms: readonly NativeMediaPermissionProofPlatform[] = Object.freeze([
  Object.freeze({
    platform: "android",
    title: "Android Media Permission Proof",
    permissionProvider: "AndroidRuntimePermissions",
    sharedSurfaceRef: "native/shared/app-shell/nativeCallVerificationSurface.mjs",
    nativeManifestRef: "native/android/app-shell/phantomAndroidCallVerificationSurface.mjs",
    nativeSourceRef: "native/android/app-shell/PhantomCallVerificationSurface.kt",
    callCoreRef: "src/shared/callVerificationProtocolCore.ts",
    fixtureRef: "tests/fixtures/protocol-vectors.v1.json",
    relayOnlyPolicy: "user_visible_required",
    evidence: Object.freeze([
      Object.freeze({
        id: "android_call_verification_surface_ref",
        title: "Android call verification surface reference",
        status: "blocked",
        blocker: "android_call_verification_surface_review_required",
        ...closedEvidenceGates,
      }),
      Object.freeze({
        id: "android_camera_permission_prompt_plan",
        title: "Android camera permission prompt plan",
        status: "blocked",
        blocker: "android_camera_permission_prompt_plan_required",
        ...closedEvidenceGates,
      }),
      Object.freeze({
        id: "android_microphone_permission_prompt_plan",
        title: "Android microphone permission prompt plan",
        status: "blocked",
        blocker: "android_microphone_permission_prompt_plan_required",
        ...closedEvidenceGates,
      }),
      Object.freeze({
        id: "android_media_capture_blocker_plan",
        title: "Android media capture blocker plan",
        status: "blocked",
        blocker: "android_media_capture_blocker_plan_required",
        ...closedEvidenceGates,
      }),
      Object.freeze({
        id: "android_turn_sdp_ice_disabled_plan",
        title: "Android TURN/SDP/ICE disabled plan",
        status: "blocked",
        blocker: "android_turn_sdp_ice_disabled_plan_required",
        ...closedEvidenceGates,
      }),
      Object.freeze({
        id: "android_relay_only_call_mode_plan",
        title: "Android relay-only call mode plan",
        status: "blocked",
        blocker: "android_relay_only_call_mode_plan_required",
        ...closedEvidenceGates,
      }),
    ]),
    ...closedPlatformGates,
  }),
  Object.freeze({
    platform: "ios",
    title: "iOS Media Permission Proof",
    permissionProvider: "AVFoundationPermissions",
    sharedSurfaceRef: "native/shared/app-shell/nativeCallVerificationSurface.mjs",
    nativeManifestRef: "native/ios/app-shell/phantomIosCallVerificationSurface.mjs",
    nativeSourceRef: "native/ios/app-shell/PhantomCallVerificationSurface.swift",
    callCoreRef: "src/shared/callVerificationProtocolCore.ts",
    fixtureRef: "tests/fixtures/protocol-vectors.v1.json",
    relayOnlyPolicy: "user_visible_required",
    evidence: Object.freeze([
      Object.freeze({
        id: "ios_call_verification_surface_ref",
        title: "iOS call verification surface reference",
        status: "blocked",
        blocker: "ios_call_verification_surface_review_required",
        ...closedEvidenceGates,
      }),
      Object.freeze({
        id: "ios_camera_permission_prompt_plan",
        title: "iOS camera permission prompt plan",
        status: "blocked",
        blocker: "ios_camera_permission_prompt_plan_required",
        ...closedEvidenceGates,
      }),
      Object.freeze({
        id: "ios_microphone_permission_prompt_plan",
        title: "iOS microphone permission prompt plan",
        status: "blocked",
        blocker: "ios_microphone_permission_prompt_plan_required",
        ...closedEvidenceGates,
      }),
      Object.freeze({
        id: "ios_media_capture_blocker_plan",
        title: "iOS media capture blocker plan",
        status: "blocked",
        blocker: "ios_media_capture_blocker_plan_required",
        ...closedEvidenceGates,
      }),
      Object.freeze({
        id: "ios_turn_sdp_ice_disabled_plan",
        title: "iOS TURN/SDP/ICE disabled plan",
        status: "blocked",
        blocker: "ios_turn_sdp_ice_disabled_plan_required",
        ...closedEvidenceGates,
      }),
      Object.freeze({
        id: "ios_relay_only_call_mode_plan",
        title: "iOS relay-only call mode plan",
        status: "blocked",
        blocker: "ios_relay_only_call_mode_plan_required",
        ...closedEvidenceGates,
      }),
    ]),
    ...closedPlatformGates,
  }),
]);

export function reduceNativeMediaPermissionProofState(
  state: NativeMediaPermissionProofState,
  action: NativeMediaPermissionProofAction,
): NativeMediaPermissionProofState {
  if (action === "reset") {
    return initialNativeMediaPermissionProofState;
  }

  if (action === "load_native_media_permission_proof" && !state.loaded) {
    return {
      ...state,
      loaded: true,
      platforms: nativeMediaPermissionProofPlatforms,
    };
  }

  if (typeof action === "object") {
    if (!state.loaded) {
      return state;
    }

    return {
      ...state,
      platforms: Object.freeze(
        state.platforms.map((platform) => {
          if (platform.platform !== action.platform) {
            return platform;
          }

          return Object.freeze({
            ...platform,
            evidence: Object.freeze(
              platform.evidence.map((evidence) => {
                const shouldPlan = action.type === "mark_platform_evidence_planned" || evidence.id === action.evidence;
                if (!shouldPlan) {
                  return evidence;
                }

                return Object.freeze({
                  ...evidence,
                  status: "planned" as const,
                  blocker: "planned_only_no_native_media_runtime_enabled",
                });
              }),
            ),
          });
        }),
      ),
    };
  }

  return state;
}

export function deriveNativeMediaPermissionProofGate(
  state: NativeMediaPermissionProofState,
): NativeMediaPermissionProofGateState {
  const evidence = state.platforms.flatMap((platform) => platform.evidence);
  const evidencePlanned = evidence.filter((row) => row.status === "planned").length;
  const platformsPlanned = state.platforms.filter((platform) =>
    platform.evidence.length > 0 && platform.evidence.every((row) => row.status === "planned")
  ).length;

  const runtimeGatesClosed =
    !state.nativePermissionPromptEnabled
    && !state.cameraPermissionPromptEnabled
    && !state.microphonePermissionPromptEnabled
    && !state.mediaCaptureEnabled
    && !state.cameraCaptureEnabled
    && !state.microphoneCaptureEnabled
    && !state.localMediaStreamEnabled
    && !state.webrtcPeerConnectionEnabled
    && !state.callTransportEnabled
    && !state.turnFetchEnabled
    && !state.sdpExchangeEnabled
    && !state.iceExchangeEnabled
    && !state.nativeSourceExecutionEnabled
    && !state.persistentEvidenceEnabled
    && !state.diagnosticsExportEnabled
    && !state.networkEnabled
    && !state.authRefreshEnabled
    && !state.tokenIssuanceEnabled
    && !state.privateKeyMaterialAccessible
    && !state.plaintextMessageSendEnabled
    && !state.plaintextAttachmentSendEnabled
    && !state.productionReady;

  const blockers = [
    !state.loaded ? "native_media_permission_proof_not_loaded" : null,
    state.platforms.length !== 2 ? "native_media_permission_platforms_missing" : null,
    evidence.length === 0 || evidencePlanned !== evidence.length ? "native_media_permission_evidence_incomplete" : null,
    runtimeGatesClosed ? null : "native_media_permission_runtime_gate_open",
  ].filter((blocker): blocker is string => blocker != null);

  return {
    localOnly: true,
    loaded: state.loaded,
    platformsPlanned,
    platformsTotal: state.platforms.length,
    evidencePlanned,
    evidenceTotal: evidence.length,
    allowsMediaPermissionProofPlanning: blockers.length === 0,
    allowsNativePermissionPrompt: false,
    allowsMediaCapture: false,
    nativePermissionPromptEnabled: false,
    cameraPermissionPromptEnabled: false,
    microphonePermissionPromptEnabled: false,
    mediaCaptureEnabled: false,
    cameraCaptureEnabled: false,
    microphoneCaptureEnabled: false,
    localMediaStreamEnabled: false,
    webrtcPeerConnectionEnabled: false,
    callTransportEnabled: false,
    turnFetchEnabled: false,
    sdpExchangeEnabled: false,
    iceExchangeEnabled: false,
    nativeSourceExecutionEnabled: false,
    persistentEvidenceEnabled: false,
    diagnosticsExportEnabled: false,
    networkEnabled: false,
    authRefreshEnabled: false,
    tokenIssuanceEnabled: false,
    privateKeyMaterialAccessible: false,
    plaintextMessageSendEnabled: false,
    plaintextAttachmentSendEnabled: false,
    productionReady: false,
    blockers: Object.freeze(blockers),
  };
}

export function nativeMediaPermissionProofSummary(state: NativeMediaPermissionProofState): string {
  if (!state.loaded) {
    return "Native media permission proof is not loaded.";
  }

  const gate = deriveNativeMediaPermissionProofGate(state);
  return `${gate.evidencePlanned}/${gate.evidenceTotal} Android/iOS media permission evidence rows planned; permission prompts, camera capture, microphone capture, local media streams, WebRTC peer connections, call transport, TURN, SDP, ICE, native source execution, evidence persistence, diagnostics export, network, auth refresh, tokens, plaintext sends, and production remain disabled.`;
}

export function nativeMediaPermissionProofGateSummary(gate: NativeMediaPermissionProofGateState): string {
  if (!gate.allowsMediaPermissionProofPlanning) {
    return `Native media permission proof is blocked: ${gate.blockers.join(", ")}. Native permission prompts and media capture remain disabled.`;
  }

  return "Native media permission proof allows planning evidence only; Android/iOS permission prompts, camera/microphone capture, local media streams, WebRTC peer connections, TURN, SDP, ICE, network, auth refresh, tokens, plaintext sends, and production remain disabled.";
}
