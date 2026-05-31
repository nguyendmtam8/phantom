// ============================================================
// Phantom SessionCrypto — portable group sender-key manager
// ============================================================
//
// Port of the Mini App's SessionCrypto (mini-app/src/crypto.ts) onto the
// dependency-light noble primitives in phantomCrypto.ts, so the native client
// produces identical wire output. Raw key bytes replace WebCrypto CryptoKey
// handles; everything else (sender-key distribution, epoch history, AAD, Padmé)
// behaves identically.
//
// Two-layer scheme (unchanged):
//   Layer 1 — ECDH-derived per-peer "wrap keys" transport our sender key.
//   Layer 2 — a random per-member "sender key" encrypts broadcasts everyone
//             decrypts with their stored copy.

import {
  applyPadding,
  base64urlToBytes,
  bytesToBase64url,
  deriveWrapKey,
  decryptString,
  encryptString,
  aesGcmDecrypt,
  aesGcmEncrypt,
  generateEcdhKeyPair,
  publicKeyFingerprint,
  randomBytes,
  stripPadding,
  utf8ToBytes,
  type EcdhKeyPair,
} from "./phantomCrypto.js";

const MAX_KEY_HISTORY = 5;
const MAX_SAFE_INTEGER = Number.MAX_SAFE_INTEGER;

export interface WrappedSenderKey {
  wrapped_key: string;
  iv: string;
  sender_key_epoch: number;
}

interface SenderKeyRecord {
  epoch: number;
  key: Uint8Array;
}

function isSenderKeyEpoch(value: unknown): value is number {
  return typeof value === "number" && Number.isSafeInteger(value) && value >= 0;
}

function randomSenderKeyEpoch(): number {
  const b = randomBytes(4);
  return ((b[0] << 24) | (b[1] << 16) | (b[2] << 8) | b[3]) >>> 0;
}

function nextSenderKeyEpoch(epoch: number): number {
  return epoch >= MAX_SAFE_INTEGER ? 0 : epoch + 1;
}

function toAadBytes(aad?: string | Uint8Array): Uint8Array | undefined {
  if (aad === undefined) return undefined;
  return typeof aad === "string" ? utf8ToBytes(aad) : aad;
}

export class SessionCrypto {
  private keyPair: EcdhKeyPair | null = null;
  private wrapKeys = new Map<number, Uint8Array>();
  private peerPublicKeys = new Map<number, Uint8Array>();

  private mySenderKey: Uint8Array | null = null;
  private mySenderKeyEpoch = 0;
  private myPrevSenderKeys: SenderKeyRecord[] = [];
  private peerSenderKeys = new Map<number, Uint8Array[]>();
  private peerSenderKeyEpochs = new Map<number, number[]>();

  private _publicKeyB64 = "";
  private _fingerprint = "";

  init(): string {
    this.keyPair = generateEcdhKeyPair();
    this._publicKeyB64 = bytesToBase64url(this.keyPair.publicKey);
    this._fingerprint = publicKeyFingerprint(this.keyPair.publicKey);
    this.mySenderKey = randomBytes(32);
    this.mySenderKeyEpoch = randomSenderKeyEpoch();
    return this._publicKeyB64;
  }

  get publicKeyB64(): string { return this._publicKeyB64; }
  get fingerprint(): string { return this._fingerprint; }
  get isReady(): boolean { return this.mySenderKey !== null && this.wrapKeys.size > 0; }
  get peerCount(): number { return this.wrapKeys.size; }
  get peerIds(): number[] { return Array.from(this.wrapKeys.keys()); }
  get currentSenderKeyEpoch(): number { return this.mySenderKeyEpoch; }

  addPeer(userId: number, publicKeyB64: string): void {
    if (!this.keyPair) throw new Error("SessionCrypto not initialized");
    const peerPublicKey = base64urlToBytes(publicKeyB64);
    this.peerPublicKeys.set(userId, peerPublicKey);
    this.wrapKeys.set(userId, deriveWrapKey(this.keyPair.privateKey, peerPublicKey));
  }

  hasPeerKey(userId: number): boolean { return this.wrapKeys.has(userId); }

  getPeerFingerprint(userId: number): string | null {
    const pub = this.peerPublicKeys.get(userId);
    return pub ? publicKeyFingerprint(pub) : null;
  }

  // ── Sender-key distribution ────────────────────────────

  wrapSenderKeyFor(peerUserId: number): WrappedSenderKey {
    if (!this.mySenderKey) throw new Error("SessionCrypto not initialized");
    const wrap = this.wrapKeys.get(peerUserId);
    if (!wrap) throw new Error(`No wrap key for peer ${peerUserId}`);
    const iv = randomBytes(12);
    const wrapped = aesGcmEncrypt(wrap, iv, this.mySenderKey);
    return {
      wrapped_key: bytesToBase64url(wrapped),
      iv: bytesToBase64url(iv),
      sender_key_epoch: this.mySenderKeyEpoch,
    };
  }

  unwrapSenderKeyFrom(
    peerUserId: number,
    wrappedKeyB64: string,
    ivB64: string,
    senderKeyEpoch?: number,
  ): void {
    const wrap = this.wrapKeys.get(peerUserId);
    if (!wrap) throw new Error(`No wrap key for peer ${peerUserId}`);
    if (senderKeyEpoch !== undefined && !isSenderKeyEpoch(senderKeyEpoch)) {
      throw new Error("Invalid sender key epoch");
    }
    const existing = this.peerSenderKeys.get(peerUserId) ?? [];
    const existingEpochs = this.peerSenderKeyEpochs.get(peerUserId) ?? [];
    const epoch = senderKeyEpoch ?? nextSenderKeyEpoch(existingEpochs[0] ?? -1);

    const rawSenderKey = aesGcmDecrypt(wrap, base64urlToBytes(ivB64), base64urlToBytes(wrappedKeyB64));

    this.peerSenderKeys.set(peerUserId, [rawSenderKey, ...existing].slice(0, MAX_KEY_HISTORY));
    this.peerSenderKeyEpochs.set(peerUserId, [epoch, ...existingEpochs].slice(0, MAX_KEY_HISTORY));
  }

  hasPeerSenderKey(peerUserId: number, senderKeyEpoch?: number): boolean {
    const keys = this.peerSenderKeys.get(peerUserId) ?? [];
    if (senderKeyEpoch === undefined) return keys.length > 0;
    return (this.peerSenderKeyEpochs.get(peerUserId) ?? []).includes(senderKeyEpoch);
  }

  rotateSenderKey(): Map<number, WrappedSenderKey> {
    if (!this.mySenderKey) throw new Error("SessionCrypto not initialized");
    this.myPrevSenderKeys = [{ epoch: this.mySenderKeyEpoch, key: this.mySenderKey }, ...this.myPrevSenderKeys]
      .slice(0, MAX_KEY_HISTORY);
    this.mySenderKeyEpoch = nextSenderKeyEpoch(this.mySenderKeyEpoch);
    this.mySenderKey = randomBytes(32);
    const wraps = new Map<number, WrappedSenderKey>();
    for (const peerId of this.wrapKeys.keys()) wraps.set(peerId, this.wrapSenderKeyFor(peerId));
    return wraps;
  }

  // ── Encrypt / decrypt ──────────────────────────────────

  encryptBroadcast(
    plaintext: string,
    aad?: string | Uint8Array,
  ): { ciphertext: string; iv: string; sender_key_epoch: number } | null {
    if (!this.mySenderKey) return null;
    const { ciphertext, iv } = encryptString(this.mySenderKey, plaintext, toAadBytes(aad));
    return { ciphertext, iv, sender_key_epoch: this.mySenderKeyEpoch };
  }

  decryptFrom(
    ciphertext: string,
    iv: string,
    fromUserId: number,
    aad?: string | Uint8Array,
    senderKeyEpoch?: number,
  ): string {
    const candidates = this.candidateKeys(this.peerSenderKeys.get(fromUserId), this.peerSenderKeyEpochs.get(fromUserId), senderKeyEpoch);
    if (candidates.length === 0) throw new Error(`No sender key for user ${fromUserId}`);
    return this.tryDecryptString(candidates, ciphertext, iv, toAadBytes(aad));
  }

  decryptOwn(
    ciphertext: string,
    iv: string,
    aad?: string | Uint8Array,
    senderKeyEpoch?: number,
  ): string {
    const candidates = this.ownCandidateKeys(senderKeyEpoch);
    return this.tryDecryptString(candidates, ciphertext, iv, toAadBytes(aad));
  }

  encryptBytesBroadcast(
    data: Uint8Array,
    aad?: string | Uint8Array,
  ): { ciphertext: string; iv: string; sender_key_epoch: number } | null {
    if (!this.mySenderKey) return null;
    const padded = applyPadding(data);
    const iv = randomBytes(12);
    const ct = aesGcmEncrypt(this.mySenderKey, iv, padded, toAadBytes(aad));
    return { ciphertext: bytesToBase64url(ct), iv: bytesToBase64url(iv), sender_key_epoch: this.mySenderKeyEpoch };
  }

  decryptBytesFrom(
    ciphertext: string,
    iv: string,
    fromUserId: number,
    aad?: string | Uint8Array,
    senderKeyEpoch?: number,
  ): Uint8Array {
    const candidates = this.candidateKeys(this.peerSenderKeys.get(fromUserId), this.peerSenderKeyEpochs.get(fromUserId), senderKeyEpoch);
    if (candidates.length === 0) throw new Error(`No sender key for user ${fromUserId}`);
    return this.tryDecryptBytes(candidates, ciphertext, iv, toAadBytes(aad));
  }

  destroy(): void {
    if (this.mySenderKey) this.mySenderKey.fill(0);
    for (const keys of this.peerSenderKeys.values()) keys.forEach((k) => k.fill(0));
    this.keyPair = null;
    this.wrapKeys.clear();
    this.peerPublicKeys.clear();
    this.mySenderKey = null;
    this.mySenderKeyEpoch = 0;
    this.myPrevSenderKeys = [];
    this.peerSenderKeys.clear();
    this.peerSenderKeyEpochs.clear();
    this._publicKeyB64 = "";
    this._fingerprint = "";
  }

  // ── internals ──────────────────────────────────────────

  private candidateKeys(keys: Uint8Array[] | undefined, epochs: number[] | undefined, senderKeyEpoch?: number): Uint8Array[] {
    const list = keys ?? [];
    if (senderKeyEpoch === undefined) return list;
    const ep = epochs ?? [];
    return list.filter((_, index) => ep[index] === senderKeyEpoch);
  }

  private ownCandidateKeys(senderKeyEpoch?: number): Uint8Array[] {
    if (!this.mySenderKey) throw new Error("Self sender key missing");
    const records: SenderKeyRecord[] = [{ epoch: this.mySenderKeyEpoch, key: this.mySenderKey }, ...this.myPrevSenderKeys];
    const filtered = senderKeyEpoch === undefined ? records : records.filter((r) => r.epoch === senderKeyEpoch);
    if (filtered.length === 0) throw new Error("Self sender key epoch missing");
    return filtered.map((r) => r.key);
  }

  private tryDecryptString(keys: Uint8Array[], ciphertext: string, iv: string, aad?: Uint8Array): string {
    let lastErr: unknown = null;
    for (const k of keys) {
      try { return decryptString(k, ciphertext, iv, aad); } catch (e) { lastErr = e; }
    }
    throw lastErr ?? new Error("decrypt failed");
  }

  private tryDecryptBytes(keys: Uint8Array[], ciphertext: string, iv: string, aad?: Uint8Array): Uint8Array {
    let lastErr: unknown = null;
    for (const k of keys) {
      try {
        const padded = aesGcmDecrypt(k, base64urlToBytes(iv), base64urlToBytes(ciphertext), aad);
        return stripPadding(padded);
      } catch (e) { lastErr = e; }
    }
    throw lastErr ?? new Error("decrypt failed");
  }
}
