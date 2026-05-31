import type { IdentityDeviceTrustAssessment } from "./identityTrust";

export type IdentitySendPolicyMode = "standard" | "verified_required";

export type IdentitySendPeerState =
  | "verified"
  | "known_unverified"
  | "untrusted"
  | "changed"
  | "missing"
  | "invalid";

export type IdentitySendPolicyReason =
  | "changed_identity"
  | "invalid_identity"
  | "missing_identity"
  | "unverified_identity"
  | "no_peer_identity";

export type IdentitySendPolicyAssurance = "verified" | "opportunistic";

export interface IdentitySendPeer {
  accountId: string;
  deviceId: string;
  state: IdentitySendPeerState;
  displayName?: string;
}

export interface IdentitySendPolicyIssue {
  reason: IdentitySendPolicyReason;
  peer?: IdentitySendPeer;
}

export interface IdentitySendPolicyDecision {
  allowed: boolean;
  mode: IdentitySendPolicyMode;
  assurance: IdentitySendPolicyAssurance;
  blockingIssues: IdentitySendPolicyIssue[];
  warnings: IdentitySendPolicyIssue[];
}

export interface EvaluateIdentitySendPolicyParams {
  mode?: IdentitySendPolicyMode;
  peers: IdentitySendPeer[];
}

const SAFE_ID_RE = /^[A-Za-z0-9_-]{1,128}$/;
const VALID_STATES = new Set<IdentitySendPeerState>([
  "verified",
  "known_unverified",
  "untrusted",
  "changed",
  "missing",
  "invalid",
]);

function normalizeSafeId(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const normalized = value.trim();
  return SAFE_ID_RE.test(normalized) ? normalized : null;
}

function normalizePeer(peer: IdentitySendPeer): IdentitySendPeer {
  const accountId = normalizeSafeId(peer.accountId);
  const deviceId = normalizeSafeId(peer.deviceId);
  const state = VALID_STATES.has(peer.state) ? peer.state : "invalid";
  const displayName = typeof peer.displayName === "string" && peer.displayName.trim()
    ? peer.displayName.trim().slice(0, 80)
    : undefined;

  return {
    accountId: accountId ?? "",
    deviceId: deviceId ?? "",
    state: accountId && deviceId ? state : "invalid",
    ...(displayName ? { displayName } : {}),
  };
}

function issue(reason: IdentitySendPolicyReason, peer?: IdentitySendPeer): IdentitySendPolicyIssue {
  return peer ? { reason, peer } : { reason };
}

export function identitySendPeerStateFromTrustAssessment(
  assessment: IdentityDeviceTrustAssessment,
): IdentitySendPeerState {
  if (assessment.status === "changed") return "changed";
  if (assessment.status === "invalid") return "invalid";
  if (assessment.status === "untrusted") return "untrusted";
  return assessment.record.verified_at ? "verified" : "known_unverified";
}

export function evaluateIdentitySendPolicy(
  params: EvaluateIdentitySendPolicyParams,
): IdentitySendPolicyDecision {
  const mode = params.mode ?? "standard";
  const peers = params.peers.map(normalizePeer);
  const blockingIssues: IdentitySendPolicyIssue[] = [];
  const warnings: IdentitySendPolicyIssue[] = [];

  if (peers.length === 0) {
    const noPeerIssue = issue("no_peer_identity");
    if (mode === "verified_required") {
      blockingIssues.push(noPeerIssue);
    } else {
      warnings.push(noPeerIssue);
    }
  }

  for (const peer of peers) {
    if (peer.state === "changed") {
      blockingIssues.push(issue("changed_identity", peer));
      continue;
    }
    if (peer.state === "invalid") {
      blockingIssues.push(issue("invalid_identity", peer));
      continue;
    }
    if (peer.state === "missing") {
      const missing = issue("missing_identity", peer);
      if (mode === "verified_required") {
        blockingIssues.push(missing);
      } else {
        warnings.push(missing);
      }
      continue;
    }
    if (peer.state === "untrusted" || peer.state === "known_unverified") {
      const unverified = issue("unverified_identity", peer);
      if (mode === "verified_required") {
        blockingIssues.push(unverified);
      } else {
        warnings.push(unverified);
      }
    }
  }

  const allowed = blockingIssues.length === 0;
  return {
    allowed,
    mode,
    assurance: allowed && mode === "verified_required" ? "verified" : "opportunistic",
    blockingIssues,
    warnings,
  };
}
