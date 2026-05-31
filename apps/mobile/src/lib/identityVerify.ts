// Phase 5: native-clean identity verification. Reimplements the relevant parts
// of src/shared/identityProtocolCore.ts on noble + phantomCrypto (that core uses
// node:crypto/Buffer/webcrypto). Formats are byte-identical to the shared core:
//   - QR: "phantom-idv1:" + base64url(utf8(canonical JSON))
//   - fingerprint: sha256(rawPubKey).hex[0..32].toUpperCase() in 4-char groups
//   - safety number: sha256(canonical material) → BigInt mod 10^60 → 5-char groups
import { p256 } from "@noble/curves/p256";
import { sha256 } from "@noble/hashes/sha256";
import { bytesToHex } from "@noble/hashes/utils";

import { base64urlToBytes, bytesToBase64url, bytesToUtf8, utf8ToBytes } from "@shared/phantomCrypto";

export const IDV_QR_PREFIX = "phantom-idv1:";
const IDV_QR_VERSION = 1;
const IDV_QR_KIND = "identity-device-verification";
const SAFETY_DIGITS = 60;
const ID_RE = /^[A-Za-z0-9_-]{1,128}$/;
const RAW_PK_RE = /^[A-Za-z0-9_-]{87}$/; // 65 raw bytes, unpadded base64url

export interface IdentityParty {
  accountId: string;
  deviceId: string;
  identityPublicKey: string;
  devicePublicKey: string;
}

export interface IdvQrPayload {
  v: 1;
  kind: string;
  account_id: string;
  device_id: string;
  identity_public_key: string;
  device_public_key: string;
  identity_fingerprint: string;
  device_fingerprint: string;
  identity_public_key_sha256: string;
  device_public_key_sha256: string;
}

type PartyRecord = {
  account_id: string;
  device_id: string;
  identity_public_key: string;
  device_public_key: string;
};

function validId(value: string, label: string): string {
  const n = value.trim();
  if (!ID_RE.test(n)) throw new Error(`${label} must be 1-128 URL-safe characters`);
  return n;
}

// Raw uncompressed P-256 keys are already canonical; validate the point + shape.
function validPublicKey(value: string, label: string): string {
  const n = value.trim();
  if (!RAW_PK_RE.test(n)) throw new Error(`${label} must be a base64url P-256 key`);
  const raw = base64urlToBytes(n);
  if (raw.length !== 65 || raw[0] !== 0x04) throw new Error(`${label} must be raw uncompressed P-256`);
  try {
    p256.ProjectivePoint.fromHex(raw);
  } catch {
    throw new Error(`${label} is not a valid P-256 point`);
  }
  return n;
}

function pkSha256Hex(pkBase64url: string): string {
  return bytesToHex(sha256(base64urlToBytes(pkBase64url)));
}

function fingerprintOf(pkBase64url: string): string {
  return pkSha256Hex(pkBase64url).slice(0, 32).toUpperCase().match(/.{4}/g)!.join(" ");
}

export function identityFingerprint(pkBase64url: string): string {
  return fingerprintOf(validPublicKey(pkBase64url, "publicKey"));
}

function normalizeParty(p: IdentityParty): PartyRecord {
  return {
    account_id: validId(p.accountId, "accountId"),
    device_id: validId(p.deviceId, "deviceId"),
    identity_public_key: validPublicKey(p.identityPublicKey, "identityPublicKey"),
    device_public_key: validPublicKey(p.devicePublicKey, "devicePublicKey"),
  };
}

function buildQrPayload(p: IdentityParty): IdvQrPayload {
  const n = normalizeParty(p);
  return {
    v: IDV_QR_VERSION,
    kind: IDV_QR_KIND,
    account_id: n.account_id,
    device_id: n.device_id,
    identity_public_key: n.identity_public_key,
    device_public_key: n.device_public_key,
    identity_fingerprint: fingerprintOf(n.identity_public_key),
    device_fingerprint: fingerprintOf(n.device_public_key),
    identity_public_key_sha256: pkSha256Hex(n.identity_public_key),
    device_public_key_sha256: pkSha256Hex(n.device_public_key),
  };
}

function serializeQrPayload(pl: IdvQrPayload): string {
  return JSON.stringify({
    v: pl.v,
    kind: pl.kind,
    account_id: pl.account_id,
    device_id: pl.device_id,
    identity_public_key: pl.identity_public_key,
    device_public_key: pl.device_public_key,
    identity_fingerprint: pl.identity_fingerprint,
    device_fingerprint: pl.device_fingerprint,
    identity_public_key_sha256: pl.identity_public_key_sha256,
    device_public_key_sha256: pl.device_public_key_sha256,
  });
}

export function encodeIdentityQr(p: IdentityParty): string {
  return IDV_QR_PREFIX + bytesToBase64url(utf8ToBytes(serializeQrPayload(buildQrPayload(p))));
}

export function parseIdentityQr(raw: string): IdvQrPayload | null {
  const t = raw.trim();
  if (!t.startsWith(IDV_QR_PREFIX)) return null;
  let json: string;
  try {
    json = bytesToUtf8(base64urlToBytes(t.slice(IDV_QR_PREFIX.length)));
  } catch {
    return null;
  }
  let parsed: Record<string, unknown>;
  try {
    parsed = JSON.parse(json) as Record<string, unknown>;
  } catch {
    return null;
  }
  try {
    const expected = buildQrPayload({
      accountId: String(parsed.account_id),
      deviceId: String(parsed.device_id),
      identityPublicKey: String(parsed.identity_public_key),
      devicePublicKey: String(parsed.device_public_key),
    });
    // Strict canonical round-trip: reject anything not byte-identical.
    return json === serializeQrPayload(expected) ? expected : null;
  } catch {
    return null;
  }
}

function partyKey(p: PartyRecord): string {
  return `${p.account_id}\0${p.device_id}\0${p.identity_public_key}\0${p.device_public_key}`;
}

export function partyFromQr(payload: IdvQrPayload): IdentityParty {
  return {
    accountId: payload.account_id,
    deviceId: payload.device_id,
    identityPublicKey: payload.identity_public_key,
    devicePublicKey: payload.device_public_key,
  };
}

// Mutual safety number — both sides compute the same 60-digit value to compare.
export function computeSafetyNumber(a: IdentityParty, b: IdentityParty): string {
  const parties = [normalizeParty(a), normalizeParty(b)].sort((x, y) =>
    partyKey(x) < partyKey(y) ? -1 : partyKey(x) > partyKey(y) ? 1 : 0,
  );
  if (partyKey(parties[0]) === partyKey(parties[1])) {
    throw new Error("safety number requires two distinct parties");
  }
  const material = JSON.stringify({ v: 1, kind: "identity-device-safety-number", parties });
  const hashHex = bytesToHex(sha256(utf8ToBytes(material)));
  const number = BigInt(`0x${hashHex}`) % 10n ** BigInt(SAFETY_DIGITS);
  return number.toString().padStart(SAFETY_DIGITS, "0").match(/.{1,5}/g)!.join(" ");
}
