export type SessionLifecycleReadinessAction =
  | "prepare_lifecycle_plan"
  | "mark_create_flow"
  | "mark_join_flow"
  | "mark_leave_flow"
  | "mark_end_flow"
  | "mark_invite_ref"
  | "mark_cleanup_gate"
  | "reset";

export type SessionLifecycleReadinessState = {
  lifecyclePlanReady: boolean;
  createFlowReady: boolean;
  joinFlowReady: boolean;
  leaveFlowReady: boolean;
  endFlowReady: boolean;
  inviteRefReady: boolean;
  cleanupGateReady: boolean;
  blockers: readonly string[];
  serverSessionMutationEnabled: false;
  restSessionTransportEnabled: false;
  webSocketSessionTransportEnabled: false;
  messageTransportEnabled: false;
  callTransportEnabled: false;
  networkEnabled: false;
  productionReady: false;
};

export const initialSessionLifecycleReadinessState: SessionLifecycleReadinessState = Object.freeze({
  lifecyclePlanReady: false,
  createFlowReady: false,
  joinFlowReady: false,
  leaveFlowReady: false,
  endFlowReady: false,
  inviteRefReady: false,
  cleanupGateReady: false,
  blockers: Object.freeze([
    "native_registration_required",
    "verified_contact_required",
    "session_transport_enablement_required",
  ]),
  serverSessionMutationEnabled: false,
  restSessionTransportEnabled: false,
  webSocketSessionTransportEnabled: false,
  messageTransportEnabled: false,
  callTransportEnabled: false,
  networkEnabled: false,
  productionReady: false,
});

export function reduceSessionLifecycleReadinessState(
  state: SessionLifecycleReadinessState,
  action: SessionLifecycleReadinessAction,
): SessionLifecycleReadinessState {
  if (action === "reset") {
    return initialSessionLifecycleReadinessState;
  }

  if (action === "prepare_lifecycle_plan") {
    return {
      ...state,
      lifecyclePlanReady: true,
    };
  }

  if (!state.lifecyclePlanReady) {
    return state;
  }

  switch (action) {
    case "mark_create_flow":
      return {
        ...state,
        createFlowReady: true,
      };
    case "mark_join_flow":
      return {
        ...state,
        joinFlowReady: true,
      };
    case "mark_leave_flow":
      return {
        ...state,
        leaveFlowReady: true,
      };
    case "mark_end_flow":
      return {
        ...state,
        endFlowReady: true,
      };
    case "mark_invite_ref":
      return {
        ...state,
        inviteRefReady: true,
      };
    case "mark_cleanup_gate":
      return {
        ...state,
        cleanupGateReady: true,
      };
    default:
      return state;
  }
}

export function sessionLifecycleReadinessSummary(state: SessionLifecycleReadinessState): string {
  if (!state.lifecyclePlanReady) {
    return "Not prepared; create, join, leave, end, invite, and cleanup flows remain local planning only.";
  }

  const readyCount = [
    state.createFlowReady,
    state.joinFlowReady,
    state.leaveFlowReady,
    state.endFlowReady,
    state.inviteRefReady,
    state.cleanupGateReady,
  ].filter(Boolean).length;

  return `${readyCount}/6 lifecycle pieces ready; server mutation, REST/WS, message, call, and network transport remain blocked.`;
}
