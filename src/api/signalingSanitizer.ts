import net from "node:net";

export const MAX_SDP_CHARS = 64_000;
export const MAX_ICE_CANDIDATE_CHARS = 4_096;

function ipv4Bytes(address: string): number[] | null {
  const parts = address.split(".");
  if (parts.length !== 4) return null;

  const bytes = parts.map((part) => {
    if (!/^\d{1,3}$/.test(part)) return Number.NaN;
    const value = Number(part);
    return value >= 0 && value <= 255 ? value : Number.NaN;
  });

  return bytes.every(Number.isInteger) ? bytes : null;
}

export function isPrivateNetworkAddress(address: string): boolean {
  const withoutZone = address.trim().toLowerCase().split("%", 1)[0];
  if (!withoutZone) return false;

  if (withoutZone.startsWith("::ffff:")) {
    return isPrivateNetworkAddress(withoutZone.slice("::ffff:".length));
  }

  const family = net.isIP(withoutZone);
  if (family === 4) {
    const bytes = ipv4Bytes(withoutZone);
    if (!bytes) return false;
    const [a, b] = bytes;
    return (
      a === 0
      || a === 10
      || a === 127
      || (a === 100 && b >= 64 && b <= 127)
      || (a === 169 && b === 254)
      || (a === 172 && b >= 16 && b <= 31)
      || (a === 192 && b === 168)
    );
  }

  if (family === 6) {
    return (
      withoutZone === "::"
      || withoutZone === "::1"
      || withoutZone === "0:0:0:0:0:0:0:0"
      || withoutZone === "0:0:0:0:0:0:0:1"
      || withoutZone.startsWith("fc")
      || withoutZone.startsWith("fd")
      || withoutZone.startsWith("fe80:")
    );
  }

  return false;
}

export function getIceCandidateAddress(candidateLine: string): string | null {
  const trimmed = candidateLine.trim();
  if (!trimmed) return null;

  const normalized = trimmed.startsWith("a=") ? trimmed.slice(2) : trimmed;
  if (!normalized.toLowerCase().startsWith("candidate:")) return null;

  const parts = normalized.split(/\s+/);
  return parts[4] || null;
}

function isHostCandidateLine(candidateLine: string): boolean {
  return /\btyp\s+host\b/i.test(candidateLine);
}

export function shouldDropIceCandidateLine(candidateLine: string): boolean {
  if (!isHostCandidateLine(candidateLine)) return false;

  const address = getIceCandidateAddress(candidateLine);
  return !!address && isPrivateNetworkAddress(address);
}

export function sanitizeSdp(sdp: string): string {
  return sdp
    .split(/\r?\n/)
    .filter((line) => {
      const trimmed = line.trim();
      if (!trimmed.toLowerCase().startsWith("a=candidate:")) return true;
      return !shouldDropIceCandidateLine(trimmed);
    })
    .join("\n");
}

export function sanitizeCandidate(candidate: unknown): Record<string, unknown> | null {
  if (!candidate || typeof candidate !== "object") return null;

  const input = candidate as Record<string, unknown>;
  const candidateLine = input.candidate;
  if (
    typeof candidateLine !== "string"
    || candidateLine.length > MAX_ICE_CANDIDATE_CHARS
    || /[\r\n\0]/.test(candidateLine)
  ) {
    return null;
  }

  const trimmed = candidateLine.trimStart().toLowerCase();
  if (candidateLine !== "" && !trimmed.startsWith("candidate:") && !trimmed.startsWith("a=candidate:")) {
    return null;
  }

  if (candidateLine !== "" && shouldDropIceCandidateLine(candidateLine)) {
    return null;
  }

  const out: Record<string, unknown> = { candidate: candidateLine };
  if (typeof input.sdpMid === "string" && input.sdpMid.length <= 64) {
    out.sdpMid = input.sdpMid;
  }
  if (
    typeof input.sdpMLineIndex === "number"
    && Number.isInteger(input.sdpMLineIndex)
    && input.sdpMLineIndex >= 0
    && input.sdpMLineIndex <= 16
  ) {
    out.sdpMLineIndex = input.sdpMLineIndex;
  }
  if (typeof input.usernameFragment === "string" && input.usernameFragment.length <= 256) {
    out.usernameFragment = input.usernameFragment;
  }
  return out;
}

export function isValidRtcTargetUserId(value: unknown): value is number {
  return typeof value === "number" && Number.isSafeInteger(value) && value > 0;
}

export function isValidRtcMediaFlag(value: unknown): value is boolean {
  return typeof value === "boolean";
}
