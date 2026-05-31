export type ExpoGoSmokeChecklistSection = {
  id: string;
  title: string;
  route: string;
  expectedFlow: string;
  requiredBlockedGates: readonly string[];
};

export type ExpoGoSmokeChecklistState = {
  localOnly: true;
  networkEnabled: false;
  tokenIssuanceEnabled: false;
  messageTransportEnabled: false;
  callTransportEnabled: false;
  productionReady: false;
  sections: readonly ExpoGoSmokeChecklistSection[];
};

export type ExpoGoSmokeEvidenceStatus = "pending" | "opened" | "blocked_confirmed" | "visual_passed";

export type ExpoGoSmokeEvidenceAction =
  | "load_phone_smoke_evidence"
  | "reset_phone_smoke_evidence"
  | {
    type: "mark_route_opened";
    sectionId: string;
  }
  | {
    type: "confirm_blocked_gates";
    sectionId: string;
  }
  | {
    type: "mark_visual_pass";
    sectionId: string;
  };

export type ExpoGoSmokeEvidenceEntry = {
  id: string;
  title: string;
  route: string;
  status: ExpoGoSmokeEvidenceStatus;
  blockedGatesConfirmed: boolean;
  visualPassConfirmed: boolean;
  evidenceNote: string;
};

export type ExpoGoSmokeEvidenceState = {
  loaded: boolean;
  localEvidenceOnly: true;
  storagePersisted: false;
  diagnosticsExportEnabled: false;
  screenshotCaptureEnabled: false;
  rawIdentifierVisible: false;
  privateKeyMaterialAccessible: false;
  nativeRegistrationEnabled: false;
  networkEnabled: false;
  tokenIssuanceEnabled: false;
  messageTransportEnabled: false;
  callTransportEnabled: false;
  productionReady: false;
  routeEvidence: readonly ExpoGoSmokeEvidenceEntry[];
};

export const expoGoSmokeChecklistState: ExpoGoSmokeChecklistState = Object.freeze({
  localOnly: true,
  networkEnabled: false,
  tokenIssuanceEnabled: false,
  messageTransportEnabled: false,
  callTransportEnabled: false,
  productionReady: false,
  sections: Object.freeze([
    Object.freeze({
      id: "root",
      title: "Root",
      route: "/",
      expectedFlow: "Mini App styled product home appears first with Active Sessions, Primary Flow, and Diagnostics separated.",
      requiredBlockedGates: Object.freeze(["native registration", "network", "tokens", "production"]),
    }),
    Object.freeze({
      id: "diagnostics",
      title: "Diagnostics",
      route: "/diagnostics",
      expectedFlow: "Runtime Gates, First-Run Path, First-Run Review, App Areas, and Smoke Checklist stay on the diagnostics surface.",
      requiredBlockedGates: Object.freeze(["native registration", "network", "tokens", "production"]),
    }),
    Object.freeze({
      id: "identity",
      title: "Identity",
      route: "/identity",
      expectedFlow: "Local device profile card appears first with compact first-run controls and no private material.",
      requiredBlockedGates: Object.freeze(["key generation", "private key material", "registration", "network"]),
    }),
    Object.freeze({
      id: "contacts",
      title: "Contacts",
      route: "/contacts",
      expectedFlow: "Mini App style contact rows appear first, then Contacts Flow and Safety Gates below.",
      requiredBlockedGates: Object.freeze(["server ids", "trust mutation", "session dispatch", "REST/WebSocket"]),
    }),
    Object.freeze({
      id: "contact-detail",
      title: "Contact Detail",
      route: "/contact-detail",
      expectedFlow: "Contact verification card and compact safety actions appear before detailed trust readiness.",
      requiredBlockedGates: Object.freeze(["warning resolution", "trust mutation", "server lifecycle", "raw ids"]),
    }),
    Object.freeze({
      id: "session",
      title: "Session",
      route: "/session",
      expectedFlow: "Session intent, chat bubbles, and call tile surfaces appear before detailed lifecycle and intent gates.",
      requiredBlockedGates: Object.freeze(["send", "attachments", "media", "TURN/SDP/ICE", "call transport"]),
    }),
    Object.freeze({
      id: "security",
      title: "Security",
      route: "/security",
      expectedFlow: "Security center card and compact actions appear before protocol boundary and storage readiness.",
      requiredBlockedGates: Object.freeze(["lifecycle token", "token-bootstrap", "diagnostics export", "production"]),
    }),
    Object.freeze({
      id: "onboarding",
      title: "Onboarding",
      route: "/onboarding",
      expectedFlow: "Current setup-step card appears first, then Onboarding Flow and detailed readiness gates.",
      requiredBlockedGates: Object.freeze(["system prompt", "signing", "request dispatch", "server mutation"]),
    }),
  ]),
});

export const initialExpoGoSmokeEvidenceState: ExpoGoSmokeEvidenceState = Object.freeze({
  loaded: false,
  localEvidenceOnly: true,
  storagePersisted: false,
  diagnosticsExportEnabled: false,
  screenshotCaptureEnabled: false,
  rawIdentifierVisible: false,
  privateKeyMaterialAccessible: false,
  nativeRegistrationEnabled: false,
  networkEnabled: false,
  tokenIssuanceEnabled: false,
  messageTransportEnabled: false,
  callTransportEnabled: false,
  productionReady: false,
  routeEvidence: Object.freeze([]),
});

function createInitialRouteEvidence(): readonly ExpoGoSmokeEvidenceEntry[] {
  return Object.freeze(
    expoGoSmokeChecklistState.sections.map((section) => Object.freeze({
      id: section.id,
      title: section.title,
      route: section.route,
      status: "pending" as const,
      blockedGatesConfirmed: false,
      visualPassConfirmed: false,
      evidenceNote: "local_manual_phone_smoke_pending",
    })),
  );
}

function updateEvidenceEntry(
  state: ExpoGoSmokeEvidenceState,
  sectionId: string,
  update: (entry: ExpoGoSmokeEvidenceEntry) => ExpoGoSmokeEvidenceEntry,
): ExpoGoSmokeEvidenceState {
  if (!state.loaded) {
    return state;
  }

  return {
    ...state,
    routeEvidence: Object.freeze(
      state.routeEvidence.map((entry) => (entry.id === sectionId ? Object.freeze(update(entry)) : entry)),
    ),
  };
}

export function reduceExpoGoSmokeEvidenceState(
  state: ExpoGoSmokeEvidenceState,
  action: ExpoGoSmokeEvidenceAction,
): ExpoGoSmokeEvidenceState {
  if (action === "reset_phone_smoke_evidence") {
    return initialExpoGoSmokeEvidenceState;
  }

  if (action === "load_phone_smoke_evidence" && !state.loaded) {
    return {
      ...state,
      loaded: true,
      routeEvidence: createInitialRouteEvidence(),
    };
  }

  if (typeof action === "object" && action.type === "mark_route_opened") {
    return updateEvidenceEntry(state, action.sectionId, (entry) => ({
      ...entry,
      status: entry.status === "pending" ? "opened" : entry.status,
      evidenceNote: "route_opened_in_expo_go_phone_smoke",
    }));
  }

  if (typeof action === "object" && action.type === "confirm_blocked_gates") {
    return updateEvidenceEntry(state, action.sectionId, (entry) => ({
      ...entry,
      status: entry.visualPassConfirmed ? "visual_passed" : "blocked_confirmed",
      blockedGatesConfirmed: true,
      evidenceNote: "blocked_runtime_gates_confirmed",
    }));
  }

  if (typeof action === "object" && action.type === "mark_visual_pass") {
    return updateEvidenceEntry(state, action.sectionId, (entry) => {
      if (!entry.blockedGatesConfirmed) {
        return entry;
      }

      return {
        ...entry,
        status: "visual_passed",
        visualPassConfirmed: true,
        evidenceNote: "visual_layout_passed_after_gate_confirmation",
      };
    });
  }

  return state;
}

export function expoGoSmokeChecklistSummary(state: ExpoGoSmokeChecklistState): string {
  return `${state.sections.length} local route checks; network, tokens, message/call transport, and production remain disabled.`;
}

export function expoGoSmokeEvidenceSummary(state: ExpoGoSmokeEvidenceState): string {
  if (!state.loaded) {
    return "Phone smoke evidence is not loaded; no route evidence is stored or exported.";
  }

  const passed = state.routeEvidence.filter((entry) => entry.status === "visual_passed").length;
  return `${passed}/${state.routeEvidence.length} local route checks visually passed; evidence remains volatile, local-only, and non-exported.`;
}
