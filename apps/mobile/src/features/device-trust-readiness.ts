export type DeviceTrustReadinessAction =
  | "prepare_trust_plan"
  | "mark_safety_number_match"
  | "mark_qr_scan_placeholder"
  | "mark_explicit_trust_write"
  | "mark_warning_resolution_gate"
  | "reset";

export type DeviceTrustReadinessState = {
  trustPlanReady: boolean;
  safetyNumberMatchReady: boolean;
  qrScanPlaceholderReady: boolean;
  explicitTrustWriteReady: boolean;
  warningResolutionGateReady: boolean;
  blockers: readonly string[];
  silentTrustUpdateEnabled: false;
  trustStoreWriteEnabled: false;
  warningResolutionEnabled: false;
  serverMutationEnabled: false;
  rawIdentifierVisible: false;
  networkEnabled: false;
  productionReady: false;
};

export const initialDeviceTrustReadinessState: DeviceTrustReadinessState = Object.freeze({
  trustPlanReady: false,
  safetyNumberMatchReady: false,
  qrScanPlaceholderReady: false,
  explicitTrustWriteReady: false,
  warningResolutionGateReady: false,
  blockers: Object.freeze([
    "safety_number_match_required",
    "explicit_user_verification_required",
    "contact_warning_resolution_gate_required",
  ]),
  silentTrustUpdateEnabled: false,
  trustStoreWriteEnabled: false,
  warningResolutionEnabled: false,
  serverMutationEnabled: false,
  rawIdentifierVisible: false,
  networkEnabled: false,
  productionReady: false,
});

export function reduceDeviceTrustReadinessState(
  state: DeviceTrustReadinessState,
  action: DeviceTrustReadinessAction,
): DeviceTrustReadinessState {
  if (action === "reset") {
    return initialDeviceTrustReadinessState;
  }

  if (action === "prepare_trust_plan") {
    return {
      ...state,
      trustPlanReady: true,
    };
  }

  if (!state.trustPlanReady) {
    return state;
  }

  if (action === "mark_safety_number_match") {
    return {
      ...state,
      safetyNumberMatchReady: true,
    };
  }

  if (action === "mark_qr_scan_placeholder") {
    return {
      ...state,
      qrScanPlaceholderReady: true,
    };
  }

  if (action === "mark_explicit_trust_write") {
    return {
      ...state,
      explicitTrustWriteReady: true,
    };
  }

  if (action === "mark_warning_resolution_gate") {
    return {
      ...state,
      warningResolutionGateReady: true,
    };
  }

  return state;
}

export function deviceTrustReadinessSummary(state: DeviceTrustReadinessState): string {
  if (!state.trustPlanReady) {
    return "Device trust readiness plan is not prepared.";
  }

  const readyCount = [
    state.safetyNumberMatchReady,
    state.qrScanPlaceholderReady,
    state.explicitTrustWriteReady,
    state.warningResolutionGateReady,
  ].filter(Boolean).length;

  return `${readyCount} local trust checks prepared; silent trust, writes, warning resolution, mutation, and network remain blocked.`;
}
