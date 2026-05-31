export type SessionIntentKind =
  | "create_session"
  | "join_session"
  | "leave_session"
  | "end_session"
  | "create_invite_ref"
  | "cleanup_session";

export type NativeSessionType = "chat" | "call" | "group";
export type NativeSessionSecurityMode = "standard" | "verified_required";

export type NativeSessionCreateDraft = {
  type: NativeSessionType;
  durationMinutes: number;
  maxParticipants: number;
  highSecurity: boolean;
};

export type NativeSessionCreateRequest = {
  type: NativeSessionType;
  ttl_sec: number;
  max_participants: number;
  security_mode: NativeSessionSecurityMode;
};

export type NativeSessionJoinRequest = {
  invite_code_ref: "local_invite_ref_pending";
};

export type SessionIntentContractAction =
  | "prepare_contract"
  | "build_create_intent"
  | "build_join_intent"
  | "build_leave_intent"
  | "build_end_intent"
  | "build_invite_ref"
  | "build_cleanup_intent"
  | "reset"
  | {
    type: "build_create_intent";
    draft: NativeSessionCreateDraft;
  }
  | {
    type: "build_join_intent";
  };

export type SessionIntentPreview = {
  kind: SessionIntentKind;
  version: "native-session-intent-v1";
  localSessionRef: "local_session_ref_pending";
  localAccountRef: "local_account_ref_pending";
  localDeviceRef: "local_device_ref_pending";
  localContactRef?: "local_contact_ref_pending";
  localInviteRef?: "local_invite_ref_pending";
  createRequest?: NativeSessionCreateRequest;
  joinRequest?: NativeSessionJoinRequest;
  requiresVerifiedContact: boolean;
  requiresLocalConfirmation: boolean;
  localOnlyDispatchBlockedReason: "session_intent_dispatch_disabled";
  dispatchEnabled: false;
  serverMutationEnabled: false;
  restTransportEnabled: false;
  webSocketTransportEnabled: false;
  networkEnabled: false;
};

export type SessionIntentContractState = {
  contractPrepared: boolean;
  lastIntent: SessionIntentPreview | null;
  preparedIntents: readonly SessionIntentKind[];
  blockers: readonly string[];
  inviteTransportEnabled: false;
  intentDispatchEnabled: false;
  serverSessionMutationEnabled: false;
  restSessionTransportEnabled: false;
  webSocketSessionTransportEnabled: false;
  networkEnabled: false;
  productionReady: false;
};

export const initialSessionIntentContractState: SessionIntentContractState = Object.freeze({
  contractPrepared: false,
  lastIntent: null,
  preparedIntents: Object.freeze([]),
  blockers: Object.freeze([
    "native_registration_required",
    "verified_contact_required",
    "local_confirmation_required",
    "session_intent_dispatch_disabled",
  ]),
  inviteTransportEnabled: false,
  intentDispatchEnabled: false,
  serverSessionMutationEnabled: false,
  restSessionTransportEnabled: false,
  webSocketSessionTransportEnabled: false,
  networkEnabled: false,
  productionReady: false,
});

export function reduceSessionIntentContractState(
  state: SessionIntentContractState,
  action: SessionIntentContractAction,
): SessionIntentContractState {
  if (action === "reset") {
    return initialSessionIntentContractState;
  }

  if (action === "prepare_contract") {
    return {
      ...state,
      contractPrepared: true,
    };
  }

  if (!state.contractPrepared) {
    return state;
  }

  switch (action) {
    case "build_create_intent":
      return appendIntent(state, createSessionIntentPreview("create_session"));
    case "build_join_intent":
      return appendIntent(state, createSessionIntentPreview("join_session"));
    case "build_leave_intent":
      return appendIntent(state, createSessionIntentPreview("leave_session"));
    case "build_end_intent":
      return appendIntent(state, createSessionIntentPreview("end_session"));
    case "build_invite_ref":
      return appendIntent(state, createSessionIntentPreview("create_invite_ref"));
    case "build_cleanup_intent":
      return appendIntent(state, createSessionIntentPreview("cleanup_session"));
    default:
      if (typeof action === "object" && action.type === "build_create_intent") {
        return appendIntent(
          state,
          createSessionIntentPreview("create_session", {
            createRequest: buildNativeSessionCreateRequest(action.draft),
          }),
        );
      }
      if (typeof action === "object" && action.type === "build_join_intent") {
        return appendIntent(
          state,
          createSessionIntentPreview("join_session", {
            joinRequest: buildNativeSessionJoinRequest(),
          }),
        );
      }
      return state;
  }
}

export function sessionIntentContractSummary(state: SessionIntentContractState): string {
  if (!state.contractPrepared) {
    return "Session intent contract is not prepared; create, join, invite, leave, end, and cleanup payloads stay absent.";
  }

  return `${state.preparedIntents.length}/6 local intent previews built; dispatch, REST/WS, server mutation, invite transport, and network remain disabled.`;
}

function appendIntent(
  state: SessionIntentContractState,
  intent: SessionIntentPreview,
): SessionIntentContractState {
  const preparedIntents = state.preparedIntents.includes(intent.kind)
    ? state.preparedIntents
    : Object.freeze([...state.preparedIntents, intent.kind]);

  return {
    ...state,
    lastIntent: intent,
    preparedIntents,
  };
}

export function buildNativeSessionCreateRequest(input: NativeSessionCreateDraft): NativeSessionCreateRequest {
  return Object.freeze({
    type: input.type,
    ttl_sec: clampInteger(input.durationMinutes, 15, 240) * 60,
    max_participants: clampInteger(input.maxParticipants, 2, 16),
    security_mode: input.highSecurity ? "verified_required" : "standard",
  });
}

export function buildNativeSessionJoinRequest(): NativeSessionJoinRequest {
  return Object.freeze({
    invite_code_ref: "local_invite_ref_pending",
  });
}

function createSessionIntentPreview(
  kind: SessionIntentKind,
  payload: {
    createRequest?: NativeSessionCreateRequest;
    joinRequest?: NativeSessionJoinRequest;
  } = {},
): SessionIntentPreview {
  const needsContact = kind === "create_session" || kind === "join_session" || kind === "create_invite_ref";
  const needsInvite = kind === "join_session" || kind === "create_invite_ref";

  return Object.freeze({
    kind,
    version: "native-session-intent-v1",
    localSessionRef: "local_session_ref_pending",
    localAccountRef: "local_account_ref_pending",
    localDeviceRef: "local_device_ref_pending",
    localContactRef: needsContact ? "local_contact_ref_pending" : undefined,
    localInviteRef: needsInvite ? "local_invite_ref_pending" : undefined,
    createRequest: payload.createRequest,
    joinRequest: payload.joinRequest,
    requiresVerifiedContact: needsContact,
    requiresLocalConfirmation: true,
    localOnlyDispatchBlockedReason: "session_intent_dispatch_disabled",
    dispatchEnabled: false,
    serverMutationEnabled: false,
    restTransportEnabled: false,
    webSocketTransportEnabled: false,
    networkEnabled: false,
  });
}

function clampInteger(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, Math.round(value)));
}
