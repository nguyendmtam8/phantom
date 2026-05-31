export type ContactToSessionTrustState = "verified" | "verification_required" | "warning_unresolved";

export type ContactToSessionNavigationAction =
  | "prepare_navigation_flow"
  | "open_detail_ref"
  | "open_session_ref"
  | "reset"
  | {
    type: "bind_contact_ref";
    localContactRef: string;
    trustState: ContactToSessionTrustState;
  };

export type ContactToSessionNavigationState = {
  navigationPrepared: boolean;
  localContactRef: string | null;
  localDetailRef: string | null;
  localSessionRef: string | null;
  selectedTrustState: ContactToSessionTrustState | null;
  blockers: readonly string[];
  detailRouteReady: boolean;
  sessionRouteReady: boolean;
  selectedContactBound: boolean;
  localRefsOnly: true;
  serverIdsVisible: false;
  trustMutationEnabled: false;
  sessionIntentDispatchEnabled: false;
  restTransportEnabled: false;
  webSocketTransportEnabled: false;
  networkEnabled: false;
  productionReady: false;
};

export const initialContactToSessionNavigationState: ContactToSessionNavigationState = Object.freeze({
  navigationPrepared: false,
  localContactRef: null,
  localDetailRef: null,
  localSessionRef: null,
  selectedTrustState: null,
  blockers: Object.freeze([
    "local_contact_selection_required",
    "verified_contact_required",
    "contact_warning_clearance_required",
    "session_intent_dispatch_disabled",
  ]),
  detailRouteReady: false,
  sessionRouteReady: false,
  selectedContactBound: false,
  localRefsOnly: true,
  serverIdsVisible: false,
  trustMutationEnabled: false,
  sessionIntentDispatchEnabled: false,
  restTransportEnabled: false,
  webSocketTransportEnabled: false,
  networkEnabled: false,
  productionReady: false,
});

export function reduceContactToSessionNavigationState(
  state: ContactToSessionNavigationState,
  action: ContactToSessionNavigationAction,
): ContactToSessionNavigationState {
  if (action === "reset") {
    return initialContactToSessionNavigationState;
  }

  if (action === "prepare_navigation_flow") {
    return {
      ...state,
      navigationPrepared: true,
    };
  }

  if (!state.navigationPrepared) {
    return state;
  }

  if (typeof action === "object" && action.type === "bind_contact_ref") {
    return {
      ...state,
      localContactRef: action.localContactRef,
      localDetailRef: `${action.localContactRef}:detail-preview`,
      localSessionRef: `${action.localContactRef}:session-preview`,
      selectedTrustState: action.trustState,
      selectedContactBound: true,
      blockers: blockersForTrustState(action.trustState),
    };
  }

  if (action === "open_detail_ref" && state.selectedContactBound) {
    return {
      ...state,
      detailRouteReady: true,
    };
  }

  if (action === "open_session_ref" && state.selectedContactBound) {
    return {
      ...state,
      sessionRouteReady: true,
    };
  }

  return state;
}

export function contactToSessionNavigationSummary(state: ContactToSessionNavigationState): string {
  if (!state.navigationPrepared) {
    return "Navigation flow is not prepared; contact, detail, and session refs are absent.";
  }

  if (!state.selectedContactBound) {
    return "Navigation flow is prepared; select a local contact ref before opening detail or session.";
  }

  return `Local refs bound for ${state.localContactRef}; detail and session routes are preview-only with transport blocked.`;
}

function blockersForTrustState(trustState: ContactToSessionTrustState): readonly string[] {
  if (trustState === "verified") {
    return Object.freeze(["session_intent_dispatch_disabled"]);
  }

  if (trustState === "warning_unresolved") {
    return Object.freeze([
      "contact_warning_clearance_required",
      "session_intent_dispatch_disabled",
    ]);
  }

  return Object.freeze([
    "verified_contact_required",
    "session_intent_dispatch_disabled",
  ]);
}
