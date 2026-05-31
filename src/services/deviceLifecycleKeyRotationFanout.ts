import type {
  DeviceLifecycleMutationAppliedResult,
  DeviceLifecycleMutationResult,
} from "./deviceLifecycleMutationService.js";
import type { Session, SessionSecurityMode } from "../types.js";

export const DEVICE_LIFECYCLE_KEY_ROTATION_EVENT_TYPE = "device_key_rotation_required";
export const DEVICE_LIFECYCLE_KEY_ROTATION_EVENT_VERSION = 1;

export type DeviceLifecycleKeyRotationFanoutStatus =
  | "not_required"
  | "ready"
  | "unavailable";

export type DeviceLifecycleKeyRotationFanoutReason =
  | "device_linked"
  | "device_revoked";

export interface DeviceLifecycleKeyRotationFanoutEvent {
  type: typeof DEVICE_LIFECYCLE_KEY_ROTATION_EVENT_TYPE;
  v: typeof DEVICE_LIFECYCLE_KEY_ROTATION_EVENT_VERSION;
  session_id: string;
  event_hash: string;
  account_id: string;
  device_id: string;
  reason: DeviceLifecycleKeyRotationFanoutReason;
  issued_at: string;
}

export interface DeviceLifecycleKeyRotationFanoutSessionPlan {
  session_id: string;
  security_mode: SessionSecurityMode;
  expires_at: number;
  event: DeviceLifecycleKeyRotationFanoutEvent;
}

export interface DeviceLifecycleKeyRotationFanoutReadyResult {
  status: "ready";
  event_hash: string;
  account_id: string;
  device_id: string;
  reason: DeviceLifecycleKeyRotationFanoutReason;
  sessions: DeviceLifecycleKeyRotationFanoutSessionPlan[];
}

export interface DeviceLifecycleKeyRotationFanoutNotRequiredResult {
  status: "not_required";
}

export interface DeviceLifecycleKeyRotationFanoutUnavailableResult {
  status: "unavailable";
  reason: "session_lookup_failed" | "delivery_failed" | "not_configured";
}

export type DeviceLifecycleKeyRotationFanoutResult =
  | DeviceLifecycleKeyRotationFanoutReadyResult
  | DeviceLifecycleKeyRotationFanoutNotRequiredResult
  | DeviceLifecycleKeyRotationFanoutUnavailableResult;

export interface DeviceLifecycleKeyRotationFanoutDeliveredResult {
  status: "delivered";
  delivered_sessions: number;
}

export type DeviceLifecycleKeyRotationFanoutDeliveryResult =
  | DeviceLifecycleKeyRotationFanoutDeliveredResult
  | DeviceLifecycleKeyRotationFanoutNotRequiredResult
  | DeviceLifecycleKeyRotationFanoutUnavailableResult;

export type DeviceLifecycleKeyRotationFanoutSessionLookup = (
  userId: number,
) => Promise<Session[]>;

export type DeviceLifecycleKeyRotationFanoutBroadcast = (
  sessionId: string,
  event: DeviceLifecycleKeyRotationFanoutEvent,
) => void | Promise<void>;

export interface DeviceLifecycleKeyRotationFanoutLookupOptions {
  lookupUserSessions: DeviceLifecycleKeyRotationFanoutSessionLookup;
  issuedAt?: string;
}

export interface DeviceLifecycleKeyRotationFanoutOrchestrationOptions
  extends DeviceLifecycleKeyRotationFanoutLookupOptions {
  broadcast: DeviceLifecycleKeyRotationFanoutBroadcast;
}

export type DeviceLifecycleKeyRotationFanoutOrchestrationResult =
  | {
      status: "not_required";
      fanout: DeviceLifecycleKeyRotationFanoutNotRequiredResult;
      delivery: DeviceLifecycleKeyRotationFanoutNotRequiredResult;
    }
  | {
      status: "delivered";
      fanout: DeviceLifecycleKeyRotationFanoutReadyResult;
      delivery: DeviceLifecycleKeyRotationFanoutDeliveredResult;
    }
  | {
      status: "unavailable";
      reason: DeviceLifecycleKeyRotationFanoutUnavailableResult["reason"];
      fanout: DeviceLifecycleKeyRotationFanoutReadyResult | DeviceLifecycleKeyRotationFanoutUnavailableResult;
      delivery: DeviceLifecycleKeyRotationFanoutUnavailableResult;
    };

function isAppliedLifecycleMutation(
  result: DeviceLifecycleMutationResult,
): result is DeviceLifecycleMutationAppliedResult {
  return result.status === "device_activated" || result.status === "device_revoked";
}

function sessionSecurityMode(session: Session): SessionSecurityMode {
  return session.security_mode === "verified_required" ? "verified_required" : "standard";
}

function shouldFanoutToSession(session: Session, userId: number): boolean {
  return (
    session.status === "active"
    && session.participants.some((participant) => participant.user_id === userId)
  );
}

function uniqueActiveSessionsForUser(sessions: Session[], userId: number): Session[] {
  const seen = new Set<string>();
  const out: Session[] = [];

  for (const session of sessions) {
    if (seen.has(session.id) || !shouldFanoutToSession(session, userId)) {
      continue;
    }
    seen.add(session.id);
    out.push(session);
  }

  return out.sort((a, b) => a.id.localeCompare(b.id));
}

function keyRotationDetails(result: DeviceLifecycleMutationAppliedResult): {
  account_id: string;
  device_id: string;
  reason: DeviceLifecycleKeyRotationFanoutReason;
} {
  const { keyRotation } = result.decision;
  return {
    account_id: keyRotation.account_id,
    device_id: keyRotation.device_id,
    reason: keyRotation.reason,
  };
}

export function buildDeviceLifecycleKeyRotationFanoutPlan(
  result: DeviceLifecycleMutationResult,
  candidateSessions: Session[],
  issuedAt: string,
): DeviceLifecycleKeyRotationFanoutResult {
  if (!isAppliedLifecycleMutation(result) || !result.decision.keyRotation.required) {
    return { status: "not_required" };
  }

  const { account_id, device_id, reason } = keyRotationDetails(result);
  const sessions = uniqueActiveSessionsForUser(candidateSessions, result.device.user_id);
  const event_hash = result.intake.event.event_hash;

  return {
    status: "ready",
    event_hash,
    account_id,
    device_id,
    reason,
    sessions: sessions.map((session) => ({
      session_id: session.id,
      security_mode: sessionSecurityMode(session),
      expires_at: session.expires_at,
      event: {
        type: DEVICE_LIFECYCLE_KEY_ROTATION_EVENT_TYPE,
        v: DEVICE_LIFECYCLE_KEY_ROTATION_EVENT_VERSION,
        session_id: session.id,
        event_hash,
        account_id,
        device_id,
        reason,
        issued_at: issuedAt,
      },
    })),
  };
}

export async function buildDeviceLifecycleKeyRotationFanoutPlanFromLookup(
  result: DeviceLifecycleMutationResult,
  lookupUserSessions: DeviceLifecycleKeyRotationFanoutSessionLookup,
  issuedAt = new Date().toISOString(),
): Promise<DeviceLifecycleKeyRotationFanoutResult> {
  if (!isAppliedLifecycleMutation(result) || !result.decision.keyRotation.required) {
    return { status: "not_required" };
  }

  try {
    const sessions = await lookupUserSessions(result.device.user_id);
    return buildDeviceLifecycleKeyRotationFanoutPlan(result, sessions, issuedAt);
  } catch {
    return deviceLifecycleKeyRotationFanoutUnavailable("session_lookup_failed");
  }
}

export function deviceLifecycleKeyRotationFanoutUnavailable(
  reason: DeviceLifecycleKeyRotationFanoutUnavailableResult["reason"],
): DeviceLifecycleKeyRotationFanoutUnavailableResult {
  return { status: "unavailable", reason };
}

export function deviceLifecycleKeyRotationFanoutMatchesMutation(
  result: DeviceLifecycleMutationResult,
  fanout: DeviceLifecycleKeyRotationFanoutResult,
): boolean {
  if (!isAppliedLifecycleMutation(result) || !result.decision.keyRotation.required) {
    return fanout.status === "not_required";
  }

  if (fanout.status !== "ready") {
    return false;
  }

  const { account_id, device_id, reason } = keyRotationDetails(result);
  return (
    fanout.event_hash === result.intake.event.event_hash
    && fanout.account_id === account_id
    && fanout.device_id === device_id
    && fanout.reason === reason
  );
}

export async function deliverDeviceLifecycleKeyRotationFanout(
  fanout: DeviceLifecycleKeyRotationFanoutResult,
  broadcast: DeviceLifecycleKeyRotationFanoutBroadcast,
): Promise<DeviceLifecycleKeyRotationFanoutDeliveryResult> {
  if (fanout.status === "not_required") {
    return { status: "not_required" };
  }

  if (fanout.status === "unavailable") {
    return fanout;
  }

  try {
    for (const session of fanout.sessions) {
      await broadcast(session.session_id, session.event);
    }
    return {
      status: "delivered",
      delivered_sessions: fanout.sessions.length,
    };
  } catch {
    return deviceLifecycleKeyRotationFanoutUnavailable("delivery_failed");
  }
}

export async function orchestrateDeviceLifecycleKeyRotationFanout(
  result: DeviceLifecycleMutationResult,
  options: DeviceLifecycleKeyRotationFanoutOrchestrationOptions,
): Promise<DeviceLifecycleKeyRotationFanoutOrchestrationResult> {
  const fanout = await buildDeviceLifecycleKeyRotationFanoutPlanFromLookup(
    result,
    options.lookupUserSessions,
    options.issuedAt,
  );
  const delivery = await deliverDeviceLifecycleKeyRotationFanout(fanout, options.broadcast);

  if (delivery.status === "not_required") {
    return {
      status: "not_required",
      fanout: { status: "not_required" },
      delivery,
    };
  }

  if (delivery.status === "delivered" && fanout.status === "ready") {
    return {
      status: "delivered",
      fanout,
      delivery,
    };
  }

  return {
    status: "unavailable",
    reason: delivery.status === "unavailable" ? delivery.reason : "delivery_failed",
    fanout: fanout.status === "not_required"
      ? deviceLifecycleKeyRotationFanoutUnavailable("delivery_failed")
      : fanout,
    delivery: delivery.status === "unavailable"
      ? delivery
      : deviceLifecycleKeyRotationFanoutUnavailable("delivery_failed"),
  };
}

export function deviceLifecycleKeyRotationFanoutForApi(
  orchestration: DeviceLifecycleKeyRotationFanoutOrchestrationResult,
): DeviceLifecycleKeyRotationFanoutResult {
  if (orchestration.status === "unavailable") {
    return deviceLifecycleKeyRotationFanoutUnavailable(orchestration.reason);
  }

  return orchestration.fanout;
}
