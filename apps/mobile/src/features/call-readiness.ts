export type CallReadinessAction =
  | "prepare_call"
  | "prepare_microphone_placeholder"
  | "prepare_camera_placeholder"
  | "prepare_dtls_srtp_placeholder"
  | "prepare_sas_placeholder"
  | "reset";

export type CallReadinessState = {
  callReady: boolean;
  microphonePlaceholderReady: boolean;
  cameraPlaceholderReady: boolean;
  dtlsSrtpPlaceholderReady: boolean;
  sasVerificationPlaceholderReady: boolean;
  callBlockedReasons: readonly string[];
  turnFetchEnabled: false;
  sdpExchangeEnabled: false;
  iceExchangeEnabled: false;
  mediaCaptureEnabled: false;
  callTransportEnabled: false;
  networkEnabled: false;
};

export const initialCallReadinessState: CallReadinessState = Object.freeze({
  callReady: false,
  microphonePlaceholderReady: false,
  cameraPlaceholderReady: false,
  dtlsSrtpPlaceholderReady: false,
  sasVerificationPlaceholderReady: false,
  callBlockedReasons: Object.freeze([
    "native_media_permission_required",
    "call_verification_required",
    "turn_sdp_ice_disabled",
  ]),
  turnFetchEnabled: false,
  sdpExchangeEnabled: false,
  iceExchangeEnabled: false,
  mediaCaptureEnabled: false,
  callTransportEnabled: false,
  networkEnabled: false,
});

export function reduceCallReadinessState(
  state: CallReadinessState,
  action: CallReadinessAction,
): CallReadinessState {
  if (action === "reset") {
    return initialCallReadinessState;
  }

  if (action === "prepare_call") {
    return {
      ...state,
      callReady: true,
    };
  }

  if (!state.callReady) {
    return state;
  }

  if (action === "prepare_microphone_placeholder") {
    return {
      ...state,
      microphonePlaceholderReady: true,
    };
  }

  if (action === "prepare_camera_placeholder") {
    return {
      ...state,
      cameraPlaceholderReady: true,
    };
  }

  if (action === "prepare_dtls_srtp_placeholder") {
    return {
      ...state,
      dtlsSrtpPlaceholderReady: true,
    };
  }

  if (action === "prepare_sas_placeholder") {
    return {
      ...state,
      sasVerificationPlaceholderReady: true,
    };
  }

  return state;
}

export function callReadinessSummary(state: CallReadinessState): string {
  if (!state.callReady) {
    return "Call readiness preview is not prepared.";
  }

  const preparedPlaceholders = [
    state.microphonePlaceholderReady ? "microphone" : null,
    state.cameraPlaceholderReady ? "camera" : null,
    state.dtlsSrtpPlaceholderReady ? "DTLS-SRTP" : null,
    state.sasVerificationPlaceholderReady ? "SAS" : null,
  ].filter(Boolean);

  return `${preparedPlaceholders.length} local call placeholders prepared; media capture and call transport remain blocked.`;
}
