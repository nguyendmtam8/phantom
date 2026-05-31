// ============================================================
// Phantom app-owned auth manager (client orchestration)
// ============================================================
//
// Ties together crypto (phantomCrypto), the REST client (apiClient), and a
// platform secure-storage interface to implement the full app-owned auth flow
// with no Telegram dependency:
//
//   registerNewIdentity → generate account/device/signing keypairs, get a
//     server challenge, sign it (ECDSA), POST /register, persist identity+token.
//   login → load the persisted identity, sign a fresh challenge with the stored
//     signing key, POST /login, persist the new token.
//
// Private keys live only behind the injected SecureKvStore (Keychain/Keystore
// on device via expo-secure-store). This module is platform-agnostic and
// unit-tested with an in-memory store + fake API in tests/auth-manager.test.ts.

import {
  base64urlToBytes,
  bytesToBase64url,
  ecdsaSign,
  generateEcdhKeyPair,
  generateSigningKeyPair,
  randomBytes,
  utf8ToBytes,
} from "./phantomCrypto.js";
import { nativeAuthSigningMessage } from "./nativeAuthMessage.js";

/** Minimal async key/value store (matches expo-secure-store / AsyncStorage). */
export interface SecureKvStore {
  getItem(key: string): Promise<string | null>;
  setItem(key: string, value: string): Promise<void>;
  removeItem(key: string): Promise<void>;
}

/** API surface the auth manager depends on (subset of PhantomApiClient). */
export interface AuthApi {
  authChallenge(): Promise<{ challenge: string }>;
  authRegister(body: {
    account_id: string; device_id: string;
    identity_public_key: string; device_public_key: string; signing_public_key: string;
    display_name?: string; challenge: string; signature: string;
  }): Promise<{ token: string; expires_at_ms: number; account_id: string; device_id: string; display_name: string | null }>;
  authLogin(body: { account_id: string; device_id: string; challenge: string; signature: string }):
    Promise<{ token: string; expires_at_ms: number; account_id: string; device_id: string; display_name: string | null }>;
}

/** Persisted identity. Private keys are base64url 32-byte scalars. */
export interface PersistedIdentity {
  account_id: string;
  device_id: string;
  identity_public_key: string;
  identity_private_key: string;
  device_public_key: string;
  device_private_key: string;
  signing_public_key: string;
  signing_private_key: string;
  display_name: string | null;
}

export interface AuthSession {
  token: string;
  expires_at_ms: number;
  account_id: string;
  device_id: string;
  display_name: string | null;
}

const IDENTITY_KEY = "phantom.identity.v1";
const SESSION_KEY = "phantom.session.v1";

export interface AuthManagerConfig {
  api: AuthApi;
  store: SecureKvStore;
}

export class AuthManager {
  private token: string | null = null;

  constructor(private readonly config: AuthManagerConfig) {}

  /** Load any persisted token into memory. Call once at startup. */
  async init(): Promise<AuthSession | null> {
    const session = await this.loadSession();
    this.token = session?.token ?? null;
    return session;
  }

  /** Sync token accessor for wiring `createApiClient({ getAuthToken })`. */
  currentToken(): string | null {
    return this.token;
  }

  async loadIdentity(): Promise<PersistedIdentity | null> {
    const raw = await this.config.store.getItem(IDENTITY_KEY);
    return raw ? (JSON.parse(raw) as PersistedIdentity) : null;
  }

  async loadSession(): Promise<AuthSession | null> {
    const raw = await this.config.store.getItem(SESSION_KEY);
    return raw ? (JSON.parse(raw) as AuthSession) : null;
  }

  /** True when there is a token that is not past its expiry. */
  async hasValidSession(nowMs: number = nowMillis()): Promise<boolean> {
    const session = await this.loadSession();
    return !!session && session.expires_at_ms > nowMs;
  }

  /**
   * First-time registration: generate fresh keypairs + ids, prove control of
   * the signing key over a server challenge, register, and persist.
   */
  async registerNewIdentity(opts: { displayName?: string } = {}): Promise<AuthSession> {
    const identity = generateEcdhKeyPair();
    const device = generateEcdhKeyPair();
    const signing = generateSigningKeyPair();
    const accountId = bytesToBase64url(randomBytes(16));
    const deviceId = bytesToBase64url(randomBytes(16));

    const persisted: PersistedIdentity = {
      account_id: accountId,
      device_id: deviceId,
      identity_public_key: bytesToBase64url(identity.publicKey),
      identity_private_key: bytesToBase64url(identity.privateKey),
      device_public_key: bytesToBase64url(device.publicKey),
      device_private_key: bytesToBase64url(device.privateKey),
      signing_public_key: bytesToBase64url(signing.publicKey),
      signing_private_key: bytesToBase64url(signing.privateKey),
      display_name: opts.displayName ?? null,
    };

    const { challenge } = await this.config.api.authChallenge();
    const message = nativeAuthSigningMessage("register", accountId, deviceId, challenge);
    const signature = bytesToBase64url(ecdsaSign(signing.privateKey, utf8ToBytes(message)));

    const resp = await this.config.api.authRegister({
      account_id: accountId,
      device_id: deviceId,
      identity_public_key: persisted.identity_public_key,
      device_public_key: persisted.device_public_key,
      signing_public_key: persisted.signing_public_key,
      ...(opts.displayName ? { display_name: opts.displayName } : {}),
      challenge,
      signature,
    });

    await this.config.store.setItem(IDENTITY_KEY, JSON.stringify(persisted));
    return this.persistSession(resp);
  }

  /** Re-authenticate an existing device, minting a fresh token. */
  async login(): Promise<AuthSession> {
    const identity = await this.loadIdentity();
    if (!identity) throw new Error("no_identity");

    const { challenge } = await this.config.api.authChallenge();
    const message = nativeAuthSigningMessage("login", identity.account_id, identity.device_id, challenge);
    const signature = bytesToBase64url(
      ecdsaSign(base64urlToBytes(identity.signing_private_key), utf8ToBytes(message)),
    );

    const resp = await this.config.api.authLogin({
      account_id: identity.account_id,
      device_id: identity.device_id,
      challenge,
      signature,
    });
    return this.persistSession(resp);
  }

  /** Forget the token but keep the identity (so login() can renew). */
  async clearSession(): Promise<void> {
    this.token = null;
    await this.config.store.removeItem(SESSION_KEY);
  }

  /** Forget identity + token entirely. */
  async clearAll(): Promise<void> {
    this.token = null;
    await this.config.store.removeItem(SESSION_KEY);
    await this.config.store.removeItem(IDENTITY_KEY);
  }

  private async persistSession(resp: {
    token: string; expires_at_ms: number; account_id: string; device_id: string; display_name: string | null;
  }): Promise<AuthSession> {
    const session: AuthSession = {
      token: resp.token,
      expires_at_ms: resp.expires_at_ms,
      account_id: resp.account_id,
      device_id: resp.device_id,
      display_name: resp.display_name,
    };
    await this.config.store.setItem(SESSION_KEY, JSON.stringify(session));
    this.token = session.token;
    return session;
  }
}

function nowMillis(): number {
  return Date.now();
}
