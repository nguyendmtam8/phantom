import { base64urlToBuffer, computeFingerprint, exportPublicKey, importPublicKey } from "./crypto";

export const IDENTITY_SAFETY_NUMBER_VERSION = 1;
export const SAFETY_NUMBER_DIGITS = 60;
export const SAFETY_NUMBER_GROUP_SIZE = 5;

const SAFE_ID_RE = /^[A-Za-z0-9_-]{1,128}$/;

export interface IdentityDeviceParty {
  accountId: string;
  deviceId: string;
  identityPublicKey: string;
  devicePublicKey: string;
}

export interface NormalizedIdentityDeviceParty {
  account_id: string;
  device_id: string;
  identity_public_key: string;
  device_public_key: string;
}

export interface IdentitySafetyNumberResult {
  material: string;
  hash_hex: string;
  digits: string;
  display: string;
}

function normalizeProtocolId(value: unknown, label: string): string {
  if (typeof value !== "string") {
    throw new Error(`${label} must be a string`);
  }
  const normalized = value.trim();
  if (!SAFE_ID_RE.test(normalized)) {
    throw new Error(`${label} must be 1-128 URL-safe characters`);
  }
  return normalized;
}

async function normalizeP256PublicKey(publicKey: unknown, label: string): Promise<string> {
  if (typeof publicKey !== "string") {
    throw new Error(`${label} must be a base64url P-256 public key`);
  }
  const imported = await importPublicKey(publicKey.trim());
  return exportPublicKey(imported);
}

function compareParties(
  a: NormalizedIdentityDeviceParty,
  b: NormalizedIdentityDeviceParty,
): number {
  const left = `${a.account_id}\0${a.device_id}\0${a.identity_public_key}\0${a.device_public_key}`;
  const right = `${b.account_id}\0${b.device_id}\0${b.identity_public_key}\0${b.device_public_key}`;
  return left < right ? -1 : left > right ? 1 : 0;
}

function hexFromBuffer(buffer: ArrayBuffer): string {
  return Array.from(new Uint8Array(buffer))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

function formatSafetyDigits(digits: string): string {
  return digits.match(new RegExp(`.{1,${SAFETY_NUMBER_GROUP_SIZE}}`, "g"))!.join(" ");
}

export async function normalizeIdentityDeviceParty(
  party: IdentityDeviceParty,
): Promise<NormalizedIdentityDeviceParty> {
  return {
    account_id: normalizeProtocolId(party.accountId, "accountId"),
    device_id: normalizeProtocolId(party.deviceId, "deviceId"),
    identity_public_key: await normalizeP256PublicKey(party.identityPublicKey, "identityPublicKey"),
    device_public_key: await normalizeP256PublicKey(party.devicePublicKey, "devicePublicKey"),
  };
}

export async function computeIdentityPublicKeyFingerprint(publicKey: string): Promise<string> {
  return computeFingerprint(await importPublicKey(publicKey));
}

export async function computeIdentityPublicKeyHash(publicKey: string): Promise<string> {
  const canonical = await normalizeP256PublicKey(publicKey, "publicKey");
  const hash = await crypto.subtle.digest("SHA-256", base64urlToBuffer(canonical));
  return hexFromBuffer(hash);
}

export async function serializeIdentitySafetyNumberMaterial(
  a: IdentityDeviceParty,
  b: IdentityDeviceParty,
): Promise<string> {
  const parties = [
    await normalizeIdentityDeviceParty(a),
    await normalizeIdentityDeviceParty(b),
  ].sort(compareParties);

  if (compareParties(parties[0], parties[1]) === 0) {
    throw new Error("safety number requires two distinct account/device parties");
  }

  return JSON.stringify({
    v: IDENTITY_SAFETY_NUMBER_VERSION,
    kind: "identity-device-safety-number",
    parties,
  });
}

export async function computeIdentitySafetyNumber(
  a: IdentityDeviceParty,
  b: IdentityDeviceParty,
): Promise<IdentitySafetyNumberResult> {
  const material = await serializeIdentitySafetyNumberMaterial(a, b);
  const hash = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(material));
  const hashHex = hexFromBuffer(hash);
  const modulus = 10n ** BigInt(SAFETY_NUMBER_DIGITS);
  const number = BigInt(`0x${hashHex}`) % modulus;
  const digits = number.toString().padStart(SAFETY_NUMBER_DIGITS, "0");

  return {
    material,
    hash_hex: hashHex,
    digits,
    display: formatSafetyDigits(digits),
  };
}
