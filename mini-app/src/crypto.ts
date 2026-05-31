// ============================================================
// Phantom — E2E Encryption Module
// ECDH P-256 key exchange + AES-256-GCM message encryption
// HKDF-SHA-256 key derivation
//
// Security guarantees:
// - Private keys NEVER leave the device
// - Server is zero-knowledge (sees only ciphertext + IV)
// - Perfect forward secrecy per session (ephemeral keypairs)
// - Each message has a unique 96-bit random IV (no nonce reuse)
// - AES-GCM provides authenticated encryption (integrity + confidentiality)
// ============================================================

const ECDH_ALGO: EcKeyGenParams = { name: "ECDH", namedCurve: "P-256" };
const AES_ALGO: AesKeyGenParams = { name: "AES-GCM", length: 256 };
const HKDF_INFO = new TextEncoder().encode("phantom-e2e-v1");
const HKDF_SALT = new Uint8Array(32); // Zero salt — acceptable when input is already high-entropy ECDH output
export type AesGcmAdditionalData = string | ArrayBuffer | Uint8Array;

// ── Key Generation ──────────────────────────────────────────

/**
 * Generate an ephemeral ECDH P-256 keypair.
 * Call this ONCE per session — never reuse across sessions.
 */
export async function generateKeyPair(): Promise<CryptoKeyPair> {
  return crypto.subtle.generateKey(ECDH_ALGO, true, ["deriveKey", "deriveBits"]);
}

// ── Key Export / Import ─────────────────────────────────────

/** Export public key to base64url for transmission over WS */
export async function exportPublicKey(key: CryptoKey): Promise<string> {
  const raw = await crypto.subtle.exportKey("raw", key);
  return bufferToBase64url(raw);
}

/** Import peer's public key from base64url */
export async function importPublicKey(b64url: string): Promise<CryptoKey> {
  const raw = base64urlToBuffer(b64url);
  return crypto.subtle.importKey("raw", raw, ECDH_ALGO, true, []);
}

// ── Shared Secret Derivation ────────────────────────────────

/**
 * Derive AES-256-GCM key from ECDH shared secret via HKDF.
 *
 * Flow: ECDH(myPrivate, theirPublic) → 256 bits → HKDF → AES-256-GCM key
 *
 * The derived key is non-extractable — cannot be exported or leaked.
 */
export async function deriveSharedKey(
  myPrivateKey: CryptoKey,
  theirPublicKey: CryptoKey
): Promise<CryptoKey> {
  // Step 1: ECDH → raw shared secret (256 bits)
  const sharedBits = await crypto.subtle.deriveBits(
    { name: "ECDH", public: theirPublicKey },
    myPrivateKey,
    256
  );

  // Step 2: Import shared secret as HKDF key material
  const hkdfKey = await crypto.subtle.importKey(
    "raw",
    sharedBits,
    "HKDF",
    false,
    ["deriveKey"]
  );

  // Step 3: HKDF-SHA-256 → AES-256-GCM key (non-extractable)
  return crypto.subtle.deriveKey(
    {
      name: "HKDF",
      hash: "SHA-256",
      salt: HKDF_SALT,
      info: HKDF_INFO,
    },
    hkdfKey,
    AES_ALGO,
    false, // Non-extractable — critical for security
    ["encrypt", "decrypt"]
  );
}

function normalizeAdditionalData(aad?: AesGcmAdditionalData): BufferSource | undefined {
  if (aad === undefined) return undefined;
  if (typeof aad === "string") {
    const encoded = new TextEncoder().encode(aad);
    return encoded.buffer.slice(
      encoded.byteOffset,
      encoded.byteOffset + encoded.byteLength,
    ) as ArrayBuffer;
  }
  if (aad instanceof ArrayBuffer) return aad;
  return aad.buffer.slice(
    aad.byteOffset,
    aad.byteOffset + aad.byteLength,
  ) as ArrayBuffer;
}

function aesGcmParams(
  iv: BufferSource,
  additionalData?: AesGcmAdditionalData,
): AesGcmParams {
  const params: AesGcmParams = { name: "AES-GCM", iv, tagLength: 128 };
  const normalized = normalizeAdditionalData(additionalData);
  if (normalized) params.additionalData = normalized;
  return params;
}

// ── Encryption / Decryption ─────────────────────────────────

/**
 * Encrypt plaintext with AES-256-GCM.
 * Each call generates a unique 96-bit random IV.
 *
 * Returns ciphertext + IV as base64url strings (safe for JSON transport).
 */
export async function encrypt(
  plaintext: string,
  key: CryptoKey,
  additionalData?: AesGcmAdditionalData,
): Promise<{ ciphertext: string; iv: string }> {
  // 96-bit (12 byte) random IV — standard for AES-GCM
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const encoded = new TextEncoder().encode(plaintext);

  const encrypted = await crypto.subtle.encrypt(
    aesGcmParams(iv, additionalData), // 128-bit auth tag
    key,
    encoded
  );

  return {
    ciphertext: bufferToBase64url(encrypted),
    iv: bufferToBase64url(iv.buffer as ArrayBuffer),
  };
}

/**
 * Decrypt AES-256-GCM ciphertext.
 * Throws on tampered data (GCM authentication failure).
 */
export async function decrypt(
  ciphertext: string,
  iv: string,
  key: CryptoKey,
  additionalData?: AesGcmAdditionalData,
): Promise<string> {
  const encryptedData = base64urlToBuffer(ciphertext);
  const ivData = base64urlToBuffer(iv);

  const decrypted = await crypto.subtle.decrypt(
    aesGcmParams(ivData, additionalData),
    key,
    encryptedData
  );

  return new TextDecoder().decode(decrypted);
}

// ── Key Fingerprint ─────────────────────────────────────────

/**
 * Compute a human-readable fingerprint from a public key.
 * Used for out-of-band verification (compare visually or via QR).
 *
 * Returns: "A1B2 C3D4 E5F6 G7H8" format (32 hex chars, grouped by 4)
 */
export async function computeFingerprint(publicKey: CryptoKey): Promise<string> {
  const raw = await crypto.subtle.exportKey("raw", publicKey);
  const hash = await crypto.subtle.digest("SHA-256", raw);
  const hex = Array.from(new Uint8Array(hash))
    .slice(0, 16) // First 16 bytes = 128 bits
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");

  // Format as "A1B2 C3D4 E5F6 G7H8" (8 groups of 4)
  return hex
    .toUpperCase()
    .match(/.{4}/g)!
    .join(" ");
}

// ── Padmé length-padding ─────────────────────────────────────
//
// Padmé (Nikitin et al. 2019) rounds a payload length up to a multiple of
// a power of two chosen so the resulting size leaks only O(log log N) bits
// about the original length. Concretely: voice/file/image attachments
// stored in our Redis no longer reveal "exactly 8.21 seconds of audio"
// to an observer who only sees ciphertext length.
//
// Format on the wire (then AES-GCM encrypted):
//   [4 bytes BE: original length] [raw plaintext] [zero padding]
// On decrypt we read the length prefix and slice back to the original.

const PAD_LEN_HEADER = 4;

export function padmeTargetLength(originalBytes: number): number {
  // Total length including header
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
  // Big-endian original length (cap at 2^32 - 1 → 4 GB, well above limit)
  view.setUint32(0, data.byteLength, false);
  out.set(data, PAD_LEN_HEADER);
  // Trailing bytes already zero from Uint8Array init
  return out;
}

export function stripPadding(padded: Uint8Array): Uint8Array {
  if (padded.byteLength < PAD_LEN_HEADER) {
    throw new Error("padded payload too short");
  }
  const view = new DataView(padded.buffer, padded.byteOffset, padded.byteLength);
  const origLen = view.getUint32(0, false);
  if (origLen + PAD_LEN_HEADER > padded.byteLength) {
    throw new Error("padding header claims length larger than payload");
  }
  return padded.subarray(PAD_LEN_HEADER, PAD_LEN_HEADER + origLen);
}

// ── Raw-bytes Encryption (for attachments) ──────────────────

/** Encrypt raw bytes with AES-256-GCM. Returns base64url ciphertext + iv. */
export async function encryptBytes(
  data: ArrayBuffer | Uint8Array,
  key: CryptoKey,
  additionalData?: AesGcmAdditionalData,
): Promise<{ ciphertext: string; iv: string }> {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  // crypto.subtle.encrypt accepts ArrayBuffer / typed array views.
  // Normalize to a fresh ArrayBuffer to satisfy strict BufferSource typing.
  const buf: ArrayBuffer = data instanceof ArrayBuffer
    ? data
    : data.buffer.slice(data.byteOffset, data.byteOffset + data.byteLength) as ArrayBuffer;
  const encrypted = await crypto.subtle.encrypt(
    aesGcmParams(iv, additionalData),
    key,
    buf,
  );
  return {
    ciphertext: bufferToBase64url(encrypted),
    iv: bufferToBase64url(iv.buffer.slice(0) as ArrayBuffer),
  };
}

/** Decrypt base64url AES-256-GCM ciphertext back to bytes. */
export async function decryptBytes(
  ciphertext: string,
  iv: string,
  key: CryptoKey,
  additionalData?: AesGcmAdditionalData,
): Promise<ArrayBuffer> {
  return crypto.subtle.decrypt(
    aesGcmParams(base64urlToBuffer(iv), additionalData),
    key,
    base64urlToBuffer(ciphertext),
  );
}

// ── Session Crypto Manager ──────────────────────────────────

/**
 * Manages the cryptographic state for a single session.
 *
 * Layer 1 — ECDH-derived "wrap keys" (one per peer):
 *   Used to securely transport our random Sender Key to each peer.
 *
 * Layer 2 — Sender Keys (group messaging):
 *   Every participant generates one symmetric AES-256 key. Each member
 *   distributes their own sender key to every other member, wrapped under
 *   the ECDH-derived wrap key. Messages are encrypted with the sender's
 *   own sender key and decrypted by everyone using the matching one.
 *
 *   This is correct for groups (>2) because every receiver lands on the
 *   same plaintext, unlike the previous design which used the sender's
 *   ECDH-shared key (which only the matching pair could decrypt).
 */
interface SenderKeyRecord {
  epoch: number;
  key: CryptoKey;
}

function isSenderKeyEpoch(value: unknown): value is number {
  return typeof value === "number" && Number.isSafeInteger(value) && value >= 0;
}

function randomSenderKeyEpoch(): number {
  return crypto.getRandomValues(new Uint32Array(1))[0];
}

function nextSenderKeyEpoch(epoch: number): number {
  return epoch >= Number.MAX_SAFE_INTEGER ? 0 : epoch + 1;
}

export class SessionCrypto {
  private keyPair: CryptoKeyPair | null = null;
  private wrapKeys = new Map<number, CryptoKey>(); // peerUserId → ECDH-derived AES key (for sender-key wrap only)
  private peerPublicKeys = new Map<number, CryptoKey>(); // userId → their public key

  // Sender Keys — current + previous keep history for forward secrecy
  // without losing the ability to decrypt our recent history.
  // Index 0 is the CURRENT key (used for encryption); 1+ are older epochs.
  private mySenderKey: CryptoKey | null = null;
  private mySenderKeyRaw: ArrayBuffer | null = null;
  private mySenderKeyEpoch = 0;
  private myPrevSenderKeys: SenderKeyRecord[] = [];   // most-recent-first
  private peerSenderKeys = new Map<number, CryptoKey[]>(); // peerUserId → key history
  private static readonly MAX_KEY_HISTORY = 5;
  private peerSenderKeyEpochs = new Map<number, number[]>(); // peerUserId key epoch history

  private _publicKeyB64: string = "";
  private _fingerprint: string = "";

  /** Initialize: generate ECDH keypair AND a fresh sender key for this session */
  async init(): Promise<string> {
    this.keyPair = await generateKeyPair();
    this._publicKeyB64 = await exportPublicKey(this.keyPair.publicKey);
    this._fingerprint = await computeFingerprint(this.keyPair.publicKey);

    // 32-byte (256-bit) random sender key
    this.mySenderKeyRaw = crypto.getRandomValues(new Uint8Array(32)).buffer as ArrayBuffer;
    this.mySenderKey = await crypto.subtle.importKey(
      "raw",
      this.mySenderKeyRaw,
      { name: "AES-GCM", length: 256 },
      false, // non-extractable AES handle; we keep the raw separately for wrapping
      ["encrypt", "decrypt"],
    );
    this.mySenderKeyEpoch = randomSenderKeyEpoch();
    return this._publicKeyB64;
  }

  /** Get our public key as base64url (for transmission) */
  get publicKeyB64(): string {
    return this._publicKeyB64;
  }

  /** Get our key fingerprint (for verification) */
  get fingerprint(): string {
    return this._fingerprint;
  }

  /** Register a peer's public key and derive shared wrap key */
  async addPeer(userId: number, publicKeyB64: string): Promise<void> {
    if (!this.keyPair) throw new Error("SessionCrypto not initialized");

    const peerPublicKey = await importPublicKey(publicKeyB64);
    this.peerPublicKeys.set(userId, peerPublicKey);

    // Derive AES-256-GCM "wrap" key for this peer (used to transport sender keys)
    const wrapKey = await deriveSharedKey(this.keyPair.privateKey, peerPublicKey);
    this.wrapKeys.set(userId, wrapKey);
  }

  /** Whether we've completed key exchange with a specific peer */
  hasPeerKey(userId: number): boolean {
    return this.wrapKeys.has(userId);
  }

  /** Whether we know enough to send (have at least one peer) */
  get isReady(): boolean {
    return this.mySenderKey !== null && this.wrapKeys.size > 0;
  }

  /** Number of peers with established E2E */
  get peerCount(): number {
    return this.wrapKeys.size;
  }

  /** All peer user IDs we have wrap keys for */
  get peerIds(): number[] {
    return Array.from(this.wrapKeys.keys());
  }

  /** Current sender-key epoch id, sent with new ciphertext metadata. */
  get currentSenderKeyEpoch(): number {
    return this.mySenderKeyEpoch;
  }

  /** Get peer's fingerprint for verification */
  async getPeerFingerprint(userId: number): Promise<string | null> {
    const pubKey = this.peerPublicKeys.get(userId);
    if (!pubKey) return null;
    return computeFingerprint(pubKey);
  }

  // ── Sender Keys: distribution ──────────────────────────

  /**
   * Wrap our sender key for a specific peer, ready to send over the wire.
   * The peer must have completed ECDH key exchange (addPeer) first.
   */
  async wrapSenderKeyFor(
    peerUserId: number
  ): Promise<{ wrapped_key: string; iv: string; sender_key_epoch: number }> {
    if (!this.mySenderKeyRaw) throw new Error("SessionCrypto not initialized");
    const wrap = this.wrapKeys.get(peerUserId);
    if (!wrap) throw new Error(`No wrap key for peer ${peerUserId}`);

    const iv = crypto.getRandomValues(new Uint8Array(12));
    const wrappedBuf = await crypto.subtle.encrypt(
      { name: "AES-GCM", iv, tagLength: 128 },
      wrap,
      this.mySenderKeyRaw,
    );

    return {
      wrapped_key: bufferToBase64url(wrappedBuf),
      iv: bufferToBase64url(iv.buffer as ArrayBuffer),
      sender_key_epoch: this.mySenderKeyEpoch,
    };
  }

  /**
   * Unwrap a peer's sender key (sent via wrapSenderKeyFor) and register it.
   * After this call, decryptFrom(peerUserId, …) can decrypt their messages.
   *
   * Successive calls represent epoch rotations: the new key becomes "current"
   * for that peer; the previous key is retained (up to MAX_KEY_HISTORY) so
   * messages sent under the old epoch remain decryptable.
   */
  async unwrapSenderKeyFrom(
    peerUserId: number,
    wrappedKeyB64: string,
    ivB64: string,
    senderKeyEpoch?: number,
  ): Promise<void> {
    const wrap = this.wrapKeys.get(peerUserId);
    if (!wrap) throw new Error(`No wrap key for peer ${peerUserId}`);
    const existing = this.peerSenderKeys.get(peerUserId) ?? [];
    const existingEpochs = this.peerSenderKeyEpochs.get(peerUserId) ?? [];
    if (senderKeyEpoch !== undefined && !isSenderKeyEpoch(senderKeyEpoch)) {
      throw new Error("Invalid sender key epoch");
    }
    const epoch = senderKeyEpoch ?? nextSenderKeyEpoch(existingEpochs[0] ?? -1);

    const wrappedBuf = base64urlToBuffer(wrappedKeyB64);
    const ivBuf = base64urlToBuffer(ivB64);
    const rawSenderKey = await crypto.subtle.decrypt(
      { name: "AES-GCM", iv: ivBuf, tagLength: 128 },
      wrap,
      wrappedBuf,
    );

    const senderKey = await crypto.subtle.importKey(
      "raw",
      rawSenderKey,
      { name: "AES-GCM", length: 256 },
      false,
      ["decrypt"],
    );

    // Push new key to front (current), trim history
    const next = [senderKey, ...existing].slice(0, SessionCrypto.MAX_KEY_HISTORY);
    const nextEpochs = [epoch, ...existingEpochs].slice(0, SessionCrypto.MAX_KEY_HISTORY);
    this.peerSenderKeys.set(peerUserId, next);
    this.peerSenderKeyEpochs.set(peerUserId, nextEpochs);
  }

  /** Have we received this peer's sender key yet? */
  hasPeerSenderKey(peerUserId: number, senderKeyEpoch?: number): boolean {
    const keys = this.peerSenderKeys.get(peerUserId) ?? [];
    if (senderKeyEpoch === undefined) return keys.length > 0;
    return (this.peerSenderKeyEpochs.get(peerUserId) ?? []).includes(senderKeyEpoch);
  }

  /**
   * Forward-secrecy rotation. Generates a fresh sender key, demotes the
   * previous one to history, and produces the wrap-payload for each peer.
   *
   * Returns a Map<peerUserId, wrapPayload>; caller is responsible for
   * sending each entry through the signaling layer.
   *
   * The previous sender key is kept (up to MAX_KEY_HISTORY) so we can still
   * decrypt our own recent messages in the timeline.
   */
  async rotateSenderKey(): Promise<Map<number, { wrapped_key: string; iv: string; sender_key_epoch: number }>> {
    if (!this.mySenderKey || !this.mySenderKeyRaw) {
      throw new Error("SessionCrypto not initialized");
    }
    // Demote current → previous
    this.myPrevSenderKeys = [{ epoch: this.mySenderKeyEpoch, key: this.mySenderKey }, ...this.myPrevSenderKeys]
      .slice(0, SessionCrypto.MAX_KEY_HISTORY);
    // Zeroize old raw bytes
    new Uint8Array(this.mySenderKeyRaw).fill(0);

    // Generate new key
    this.mySenderKeyEpoch = nextSenderKeyEpoch(this.mySenderKeyEpoch);
    this.mySenderKeyRaw = crypto.getRandomValues(new Uint8Array(32)).buffer as ArrayBuffer;
    this.mySenderKey = await crypto.subtle.importKey(
      "raw",
      this.mySenderKeyRaw,
      { name: "AES-GCM", length: 256 },
      false,
      ["encrypt", "decrypt"],
    );

    // Pre-wrap for every peer we know
    const wraps = new Map<number, { wrapped_key: string; iv: string; sender_key_epoch: number }>();
    for (const peerId of this.wrapKeys.keys()) {
      wraps.set(peerId, await this.wrapSenderKeyFor(peerId));
    }
    return wraps;
  }

  // ── Sender Keys: encrypt / decrypt ─────────────────────

  /**
   * Encrypt with our own sender key. The same ciphertext is broadcast
   * unchanged to all peers — they decrypt using their stored copy of our
   * sender key.
   */
  async encryptBroadcast(
    plaintext: string,
    additionalData?: AesGcmAdditionalData,
  ): Promise<{ ciphertext: string; iv: string; sender_key_epoch: number } | null> {
    if (!this.mySenderKey) return null;
    const encrypted = await encrypt(plaintext, this.mySenderKey, additionalData);
    return { ...encrypted, sender_key_epoch: this.mySenderKeyEpoch };
  }

  /** Decrypt a peer's broadcast — tries current epoch + history. */
  async decryptFrom(
    ciphertext: string,
    iv: string,
    fromUserId: number,
    additionalData?: AesGcmAdditionalData,
    senderKeyEpoch?: number,
  ): Promise<string> {
    const keys = this.peerSenderKeys.get(fromUserId) ?? [];
    const epochs = this.peerSenderKeyEpochs.get(fromUserId) ?? [];
    const candidates = senderKeyEpoch === undefined
      ? keys
      : keys.filter((_, index) => epochs[index] === senderKeyEpoch);
    if (candidates.length === 0) {
      throw new Error(`No sender key for user ${fromUserId}`);
    }
    let lastErr: unknown = null;
    for (const k of candidates) {
      try {
        return await decrypt(ciphertext, iv, k, additionalData);
      } catch (e) {
        lastErr = e;
      }
    }
    throw lastErr;
  }

  /** Decrypt one of our own messages — tries current + previous epochs. */
  async decryptOwn(
    ciphertext: string,
    iv: string,
    additionalData?: AesGcmAdditionalData,
    senderKeyEpoch?: number,
  ): Promise<string> {
    if (!this.mySenderKey) throw new Error("Self sender key missing");
    const keys: SenderKeyRecord[] = [
      { epoch: this.mySenderKeyEpoch, key: this.mySenderKey },
      ...this.myPrevSenderKeys,
    ];
    const candidates = senderKeyEpoch === undefined
      ? keys
      : keys.filter((entry) => entry.epoch === senderKeyEpoch);
    if (candidates.length === 0) throw new Error("Self sender key epoch missing");

    let lastErr: unknown = null;
    for (const k of candidates) {
      try {
        return await decrypt(ciphertext, iv, k.key, additionalData);
      } catch (e) {
        lastErr = e;
      }
    }
    throw lastErr;
  }

  // ── Binary attachments (voice/file/image) ──────────────
  // Attachments are length-padded via Padmé before encryption so the
  // ciphertext size only leaks O(log log N) bits about plaintext length.

  /** Encrypt raw bytes (Padmé-padded) with our sender key. */
  async encryptBytesBroadcast(
    data: ArrayBuffer | Uint8Array,
    additionalData?: AesGcmAdditionalData,
  ): Promise<{ ciphertext: string; iv: string; sender_key_epoch: number } | null> {
    if (!this.mySenderKey) return null;
    const raw = data instanceof Uint8Array ? data : new Uint8Array(data);
    const padded = applyPadding(raw);
    const encrypted = await encryptBytes(padded, this.mySenderKey, additionalData);
    return { ...encrypted, sender_key_epoch: this.mySenderKeyEpoch };
  }

  /** Decrypt a peer's binary attachment (strips Padmé padding). */
  async decryptBytesFrom(
    ciphertext: string,
    iv: string,
    fromUserId: number,
    additionalData?: AesGcmAdditionalData,
    senderKeyEpoch?: number,
  ): Promise<ArrayBuffer> {
    const keys = this.peerSenderKeys.get(fromUserId) ?? [];
    const epochs = this.peerSenderKeyEpochs.get(fromUserId) ?? [];
    const candidates = senderKeyEpoch === undefined
      ? keys
      : keys.filter((_, index) => epochs[index] === senderKeyEpoch);
    if (candidates.length === 0) {
      throw new Error(`No sender key for user ${fromUserId}`);
    }
    let lastErr: unknown = null;
    for (const k of candidates) {
      try {
        const padded = new Uint8Array(await decryptBytes(ciphertext, iv, k, additionalData));
        const unpadded = stripPadding(padded);
        // Return as ArrayBuffer (sliced copy — independent of padded buffer)
        return unpadded.slice().buffer as ArrayBuffer;
      } catch (e) { lastErr = e; }
    }
    throw lastErr;
  }

  /** Decrypt our own binary attachment (strips Padmé padding). */
  async decryptBytesOwn(
    ciphertext: string,
    iv: string,
    additionalData?: AesGcmAdditionalData,
    senderKeyEpoch?: number,
  ): Promise<ArrayBuffer> {
    if (!this.mySenderKey) throw new Error("Self sender key missing");
    const tryWith = async (k: SenderKeyRecord) => {
      const padded = new Uint8Array(await decryptBytes(ciphertext, iv, k.key, additionalData));
      return stripPadding(padded).slice().buffer as ArrayBuffer;
    };
    const keys: SenderKeyRecord[] = [
      { epoch: this.mySenderKeyEpoch, key: this.mySenderKey },
      ...this.myPrevSenderKeys,
    ];
    const candidates = senderKeyEpoch === undefined
      ? keys
      : keys.filter((entry) => entry.epoch === senderKeyEpoch);
    if (candidates.length === 0) throw new Error("Self sender key epoch missing");

    let lastErr: unknown = null;
    for (const k of candidates) {
      try {
        return await tryWith(k);
      } catch (e) {
        lastErr = e;
      }
    }
    throw lastErr;
  }

  /** Securely destroy all keys (call on session end) */
  destroy(): void {
    this.keyPair = null;
    this.wrapKeys.clear();
    this.peerPublicKeys.clear();
    this.mySenderKey = null;
    this.mySenderKeyEpoch = 0;
    this.myPrevSenderKeys = [];
    // Zeroize raw sender key bytes before dropping the reference
    if (this.mySenderKeyRaw) {
      new Uint8Array(this.mySenderKeyRaw).fill(0);
      this.mySenderKeyRaw = null;
    }
    this.peerSenderKeys.clear();
    this.peerSenderKeyEpochs.clear();
    this._publicKeyB64 = "";
    this._fingerprint = "";
  }
}

// ── Base64url Encoding ──────────────────────────────────────
// Standard base64url (RFC 4648 §5) — URL-safe, no padding

export function bufferToBase64url(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  let binary = "";
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

export function base64urlToBuffer(b64url: string): ArrayBuffer {
  const base64 = b64url.replace(/-/g, "+").replace(/_/g, "/");
  const padded = base64 + "=".repeat((4 - (base64.length % 4)) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes.buffer;
}
