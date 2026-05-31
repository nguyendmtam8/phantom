// ============================================================
// Phantom portable crypto adapter (noble) — shared client primitive
// ============================================================
//
// A dependency-light, RN-safe implementation of Phantom's wire crypto, byte-
// compatible with the Mini App's WebCrypto implementation (mini-app/src/crypto.ts)
// and the backend. Validated against tests/fixtures/protocol-vectors.v1.json by
// tests/native-crypto-vectors.test.ts.
//
// Why this exists: React Native has no full WebCrypto SubtleCrypto. These
// primitives use @noble/* (pure JS, audited, deterministic) so the native
// client produces identical ciphertext/keys/signatures as the web client.
//
// Contract (must not drift — it is the E2E wire format):
//   - ECDH P-256 shared secret = raw X coordinate (like WebCrypto deriveBits)
//   - HKDF-SHA256, salt = 32 zero bytes, info = "phantom-e2e-v1", 32-byte key
//   - AES-256-GCM, 12-byte IV, 128-bit tag appended to ciphertext
//   - base64url, no padding (RFC 4648 §5)
//   - ECDSA P-256 over SHA-256(message), raw r||s (64 bytes) signature
//   - Padmé length padding: [4B BE original length][plaintext][zero pad]

import { p256 } from "@noble/curves/p256";
import { hkdf } from "@noble/hashes/hkdf";
import { sha256 } from "@noble/hashes/sha256";
import { gcm } from "@noble/ciphers/aes";
import { bytesToHex } from "@noble/hashes/utils";

// ── Encoding helpers (no Buffer / atob — RN-safe) ───────────

const B64URL_ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
const B64URL_LOOKUP: Record<string, number> = (() => {
  const map: Record<string, number> = {};
  for (let i = 0; i < B64URL_ALPHABET.length; i += 1) map[B64URL_ALPHABET[i]] = i;
  return map;
})();

export function bytesToBase64url(bytes: Uint8Array): string {
  let out = "";
  for (let i = 0; i < bytes.length; i += 3) {
    const b0 = bytes[i];
    const b1 = i + 1 < bytes.length ? bytes[i + 1] : 0;
    const b2 = i + 2 < bytes.length ? bytes[i + 2] : 0;
    out += B64URL_ALPHABET[b0 >> 2];
    out += B64URL_ALPHABET[((b0 & 0x03) << 4) | (b1 >> 4)];
    if (i + 1 < bytes.length) out += B64URL_ALPHABET[((b1 & 0x0f) << 2) | (b2 >> 6)];
    if (i + 2 < bytes.length) out += B64URL_ALPHABET[b2 & 0x3f];
  }
  return out;
}

export function base64urlToBytes(value: string): Uint8Array {
  const out: number[] = [];
  for (let i = 0; i < value.length; i += 4) {
    const c0 = B64URL_LOOKUP[value[i]];
    const c1 = B64URL_LOOKUP[value[i + 1]];
    const c2 = value[i + 2] === undefined ? undefined : B64URL_LOOKUP[value[i + 2]];
    const c3 = value[i + 3] === undefined ? undefined : B64URL_LOOKUP[value[i + 3]];
    if (c0 === undefined || c1 === undefined) throw new Error("invalid base64url");
    out.push((c0 << 2) | (c1 >> 4));
    if (c2 !== undefined) out.push(((c1 & 0x0f) << 4) | (c2 >> 2));
    if (c3 !== undefined && c2 !== undefined) out.push(((c2 & 0x03) << 6) | c3);
  }
  return new Uint8Array(out);
}

const textEncoder = new TextEncoder();
const textDecoder = new TextDecoder();

export function utf8ToBytes(value: string): Uint8Array {
  return textEncoder.encode(value);
}

export function bytesToUtf8(bytes: Uint8Array): string {
  return textDecoder.decode(bytes);
}

export function hexToBytesLocal(hex: string): Uint8Array {
  const clean = hex.length % 2 === 0 ? hex : `0${hex}`;
  const out = new Uint8Array(clean.length / 2);
  for (let i = 0; i < out.length; i += 1) out[i] = parseInt(clean.slice(i * 2, i * 2 + 2), 16);
  return out;
}

// ── Randomness ──────────────────────────────────────────────
// Uses the platform CSPRNG via globalThis.crypto.getRandomValues. On React
// Native this requires the `react-native-get-random-values` polyfill imported
// once at app startup; Node and browsers provide it natively.

export function randomBytes(length: number): Uint8Array {
  const out = new Uint8Array(length);
  const g = globalThis as unknown as { crypto?: { getRandomValues?: (a: Uint8Array) => Uint8Array } };
  if (!g.crypto?.getRandomValues) {
    throw new Error("secure RNG unavailable (import react-native-get-random-values on RN)");
  }
  g.crypto.getRandomValues(out);
  return out;
}

// ── ECDH + HKDF key agreement ───────────────────────────────

const HKDF_SALT = new Uint8Array(32);
const HKDF_INFO = utf8ToBytes("phantom-e2e-v1");

export interface EcdhKeyPair {
  /** 32-byte private scalar. */
  privateKey: Uint8Array;
  /** 65-byte uncompressed point (0x04 || X || Y) — matches WebCrypto "raw". */
  publicKey: Uint8Array;
}

export function generateEcdhKeyPair(): EcdhKeyPair {
  const privateKey = p256.utils.randomPrivateKey();
  const publicKey = p256.getPublicKey(privateKey, false);
  return { privateKey, publicKey };
}

/**
 * Derive the AES-256-GCM wrap key from an ECDH exchange, identical to the Mini
 * App's `deriveSharedKey`: ECDH → raw X coordinate → HKDF-SHA256.
 */
export function deriveWrapKey(privateKey: Uint8Array, peerPublicKey: Uint8Array): Uint8Array {
  const shared = p256.getSharedSecret(privateKey, peerPublicKey); // prefix(1) || X(32) [|| Y]
  const x = shared.subarray(1, 33);
  return hkdf(sha256, x, HKDF_SALT, HKDF_INFO, 32);
}

// ── AES-256-GCM ─────────────────────────────────────────────

export function aesGcmEncrypt(
  key: Uint8Array,
  iv: Uint8Array,
  plaintext: Uint8Array,
  aad?: Uint8Array,
): Uint8Array {
  return gcm(key, iv, aad).encrypt(plaintext);
}

export function aesGcmDecrypt(
  key: Uint8Array,
  iv: Uint8Array,
  ciphertext: Uint8Array,
  aad?: Uint8Array,
): Uint8Array {
  return gcm(key, iv, aad).decrypt(ciphertext);
}

/** Encrypt a UTF-8 string, returning base64url ciphertext + iv (random 12-byte IV). */
export function encryptString(
  key: Uint8Array,
  plaintext: string,
  aad?: Uint8Array,
): { ciphertext: string; iv: string } {
  const iv = randomBytes(12);
  const ct = aesGcmEncrypt(key, iv, utf8ToBytes(plaintext), aad);
  return { ciphertext: bytesToBase64url(ct), iv: bytesToBase64url(iv) };
}

/** Decrypt base64url ciphertext + iv back to a UTF-8 string. Throws on tamper. */
export function decryptString(
  key: Uint8Array,
  ciphertext: string,
  iv: string,
  aad?: Uint8Array,
): string {
  const pt = aesGcmDecrypt(key, base64urlToBytes(iv), base64urlToBytes(ciphertext), aad);
  return bytesToUtf8(pt);
}

// ── Key fingerprint ─────────────────────────────────────────

/** "XXXX XXXX XXXX XXXX XXXX XXXX XXXX XXXX" from SHA-256(rawPublicKey)[0:16]. */
export function publicKeyFingerprint(publicKeyRaw: Uint8Array): string {
  const hex = bytesToHex(sha256(publicKeyRaw).subarray(0, 16)).toUpperCase();
  return hex.match(/.{4}/g)!.join(" ");
}

// ── ECDSA P-256 (native auth + device lifecycle signing) ────

export function generateSigningKeyPair(): EcdhKeyPair {
  const privateKey = p256.utils.randomPrivateKey();
  const publicKey = p256.getPublicKey(privateKey, false);
  return { privateKey, publicKey };
}

/** Sign SHA-256(message) → raw 64-byte r||s. Interops with WebCrypto verify. */
export function ecdsaSign(privateKey: Uint8Array, message: Uint8Array): Uint8Array {
  return p256.sign(sha256(message), privateKey).toCompactRawBytes();
}

/**
 * Verify a raw 64-byte r||s signature over SHA-256(message). `lowS: false` so
 * signatures produced by WebCrypto (which does not enforce low-S) are accepted.
 */
export function ecdsaVerify(publicKey: Uint8Array, message: Uint8Array, signature: Uint8Array): boolean {
  try {
    return p256.verify(signature, sha256(message), publicKey, { lowS: false });
  } catch {
    return false;
  }
}

// ── Padmé length padding (attachments) ──────────────────────

const PAD_LEN_HEADER = 4;

export function padmeTargetLength(originalBytes: number): number {
  const n = originalBytes + PAD_LEN_HEADER;
  if (n < 2) return 2;
  const L = Math.floor(Math.log2(n));
  const E = Math.floor(Math.log2(L));
  const mask = (1 << (L - E)) - 1;
  return (n + mask) & ~mask;
}

export function applyPadding(data: Uint8Array): Uint8Array {
  const target = padmeTargetLength(data.byteLength);
  const out = new Uint8Array(target);
  const view = new DataView(out.buffer);
  view.setUint32(0, data.byteLength, false);
  out.set(data, PAD_LEN_HEADER);
  return out;
}

export function stripPadding(padded: Uint8Array): Uint8Array {
  if (padded.byteLength < PAD_LEN_HEADER) throw new Error("padded payload too short");
  const view = new DataView(padded.buffer, padded.byteOffset, padded.byteLength);
  const origLen = view.getUint32(0, false);
  if (origLen + PAD_LEN_HEADER > padded.byteLength) {
    throw new Error("padding header claims length larger than payload");
  }
  return padded.subarray(PAD_LEN_HEADER, PAD_LEN_HEADER + origLen);
}
