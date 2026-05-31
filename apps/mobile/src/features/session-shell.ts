export type SessionShellMode =
  | "empty"
  | "create_pending"
  | "join_pending"
  | "local_session_ready";

export type SessionShellSurface = "overview" | "chat" | "call";

export type SessionShellAction =
  | "prepare_create"
  | "prepare_join"
  | "confirm_local_session"
  | "stage_encrypted_draft"
  | "prepare_call_preview"
  | "reset"
  | {
    type: "switch_surface";
    surface: SessionShellSurface;
  }
  | {
    type: "update_draft";
    value: string;
  };

export type SessionShellState = {
  mode: SessionShellMode;
  activeSurface: SessionShellSurface;
  localIntentPrepared: boolean;
  encryptedComposerReady: boolean;
  localDraft: string;
  stagedDraftCount: number;
  localTimeline: readonly string[];
  callPreviewReady: boolean;
  attachmentsReady: false;
  callsReady: false;
  mediaCaptureReady: false;
  messageTransportReady: false;
  networkEnabled: false;
};

export const initialSessionShellState: SessionShellState = Object.freeze({
  mode: "empty",
  activeSurface: "overview",
  localIntentPrepared: false,
  encryptedComposerReady: false,
  localDraft: "",
  stagedDraftCount: 0,
  localTimeline: Object.freeze([]),
  callPreviewReady: false,
  attachmentsReady: false,
  callsReady: false,
  mediaCaptureReady: false,
  messageTransportReady: false,
  networkEnabled: false,
});

export function reduceSessionShellState(state: SessionShellState, action: SessionShellAction): SessionShellState {
  if (action === "reset") {
    return initialSessionShellState;
  }

  if (action === "prepare_create" && state.mode === "empty") {
    return {
      ...state,
      mode: "create_pending",
      localIntentPrepared: true,
      localTimeline: appendLocalTimeline(state.localTimeline, "create_intent_prepared_locally"),
    };
  }

  if (action === "prepare_join" && state.mode === "empty") {
    return {
      ...state,
      mode: "join_pending",
      localIntentPrepared: true,
      localTimeline: appendLocalTimeline(state.localTimeline, "join_intent_prepared_locally"),
    };
  }

  if (
    action === "confirm_local_session"
    && state.localIntentPrepared
    && (state.mode === "create_pending" || state.mode === "join_pending")
  ) {
    return {
      ...state,
      mode: "local_session_ready",
      activeSurface: "chat",
      encryptedComposerReady: true,
      localTimeline: appendLocalTimeline(state.localTimeline, "local_session_ui_confirmed"),
    };
  }

  if (typeof action === "object" && action.type === "switch_surface" && state.mode === "local_session_ready") {
    return {
      ...state,
      activeSurface: action.surface,
      localTimeline: appendLocalTimeline(state.localTimeline, `surface_${action.surface}_selected`),
    };
  }

  if (typeof action === "object" && action.type === "update_draft" && state.encryptedComposerReady) {
    return {
      ...state,
      localDraft: action.value.slice(0, 512),
    };
  }

  if (action === "stage_encrypted_draft" && state.encryptedComposerReady && state.localDraft.trim().length > 0) {
    return {
      ...state,
      localDraft: "",
      stagedDraftCount: state.stagedDraftCount + 1,
      localTimeline: appendLocalTimeline(state.localTimeline, "encrypted_draft_staged_locally"),
    };
  }

  if (action === "prepare_call_preview" && state.mode === "local_session_ready") {
    return {
      ...state,
      activeSurface: "call",
      callPreviewReady: true,
      localTimeline: appendLocalTimeline(state.localTimeline, "call_preview_prepared_without_media_capture"),
    };
  }

  return state;
}

function appendLocalTimeline(timeline: readonly string[], event: string): readonly string[] {
  return Object.freeze([...timeline.slice(-5), event]);
}

export function describeSessionShellMode(mode: SessionShellMode): string {
  switch (mode) {
    case "empty":
      return "Prepare a local create or join intent without touching the server.";
    case "create_pending":
      return "A create-session intent exists locally; network mutation is still disabled.";
    case "join_pending":
      return "A join-session intent exists locally; invite transport is still disabled.";
    case "local_session_ready":
      return "Local encrypted-session UI is ready, with message, attachment, and call transport still blocked.";
  }
}

export function describeSessionSurface(surface: SessionShellSurface): string {
  switch (surface) {
    case "overview":
      return "Gate overview is visible while network, message, attachment, and call transport remain disabled.";
    case "chat":
      return "Chat shell can stage local encrypted-message drafts only; send transport is disabled.";
    case "call":
      return "Call shell can prepare controls and preview state only; media capture and SDP/ICE are disabled.";
  }
}
