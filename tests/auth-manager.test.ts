import { test } from "node:test";
import assert from "node:assert/strict";

const { AuthManager } = await import("../src/shared/authManager.js");
const { nativeAuthSigningMessage, verifyNativeAuthSignature } = await import(
  "../src/services/nativeAuthSignature.js"
);

class MemoryStore {
  map = new Map<string, string>();
  async getItem(k: string) { return this.map.get(k) ?? null; }
  async setItem(k: string, v: string) { this.map.set(k, v); }
  async removeItem(k: string) { this.map.delete(k); }
}

const SAFE_ID = /^[A-Za-z0-9_-]{1,128}$/;
const RAW_P256 = /^[A-Za-z0-9_-]{87}$/;
const CHALLENGE = "challenge_nonce_0123456789abcdef";

function fakeApi() {
  const calls: { register?: any; login?: any } = {};
  let counter = 0;
  return {
    calls,
    async authChallenge() { return { challenge: CHALLENGE }; },
    async authRegister(body: any) {
      calls.register = body;
      counter += 1;
      return { token: `tok_register_${counter}_padding_padding_padding`, expires_at_ms: 1_000_000, account_id: body.account_id, device_id: body.device_id, display_name: body.display_name ?? null };
    },
    async authLogin(body: any) {
      calls.login = body;
      counter += 1;
      return { token: `tok_login_${counter}_padding_padding_padding`, expires_at_ms: 2_000_000, account_id: body.account_id, device_id: body.device_id, display_name: "Restored" };
    },
  };
}

test("registerNewIdentity generates a backend-acceptable signed registration and persists it", async () => {
  const api = fakeApi();
  const store = new MemoryStore();
  const auth = new AuthManager({ api, store });

  const session = await auth.registerNewIdentity({ displayName: "Alice" });

  // Session + token cached and persisted.
  assert.equal(session.token, "tok_register_1_padding_padding_padding");
  assert.equal(auth.currentToken(), session.token);
  assert.ok(await store.getItem("phantom.session.v1"));
  assert.ok(await store.getItem("phantom.identity.v1"));

  // Registration payload shape is valid.
  const body = api.calls.register;
  assert.match(body.account_id, SAFE_ID);
  assert.match(body.device_id, SAFE_ID);
  assert.match(body.identity_public_key, RAW_P256);
  assert.match(body.device_public_key, RAW_P256);
  assert.match(body.signing_public_key, RAW_P256);
  assert.equal(body.display_name, "Alice");

  // The signature it produced verifies under the SERVER's WebCrypto verifier
  // over the exact canonical message — i.e. the backend would accept it.
  const message = nativeAuthSigningMessage("register", body.account_id, body.device_id, body.challenge);
  assert.equal(await verifyNativeAuthSignature(body.signing_public_key, message, body.signature), true);

  // Private keys are persisted (only behind the store), never sent.
  const identity = JSON.parse((await store.getItem("phantom.identity.v1"))!);
  assert.ok(identity.signing_private_key && identity.device_private_key && identity.identity_private_key);
  assert.equal(body.identity_private_key, undefined);
});

test("login signs a fresh challenge with the stored signing key (backend-acceptable)", async () => {
  const api = fakeApi();
  const store = new MemoryStore();
  const auth = new AuthManager({ api, store });
  await auth.registerNewIdentity({ displayName: "Alice" });

  const session = await auth.login();
  assert.equal(session.token, "tok_login_2_padding_padding_padding");
  assert.equal(auth.currentToken(), session.token);

  const body = api.calls.login;
  const message = nativeAuthSigningMessage("login", body.account_id, body.device_id, body.challenge);
  // Verify against the persisted signing public key.
  const identity = JSON.parse((await store.getItem("phantom.identity.v1"))!);
  assert.equal(await verifyNativeAuthSignature(identity.signing_public_key, message, body.signature), true);
});

test("init restores a persisted token; clearSession keeps identity, clearAll removes it", async () => {
  const api = fakeApi();
  const store = new MemoryStore();
  const auth = new AuthManager({ api, store });
  await auth.registerNewIdentity();

  // Fresh manager over the same store restores the token via init().
  const auth2 = new AuthManager({ api, store });
  assert.equal(auth2.currentToken(), null);
  const restored = await auth2.init();
  assert.equal(restored?.token, "tok_register_1_padding_padding_padding");
  assert.equal(auth2.currentToken(), restored?.token);

  await auth2.clearSession();
  assert.equal(auth2.currentToken(), null);
  assert.equal(await store.getItem("phantom.session.v1"), null);
  assert.ok(await store.getItem("phantom.identity.v1")); // identity kept

  await auth2.clearAll();
  assert.equal(await store.getItem("phantom.identity.v1"), null);
});

test("login without a persisted identity throws", async () => {
  const auth = new AuthManager({ api: fakeApi(), store: new MemoryStore() });
  await assert.rejects(auth.login(), /no_identity/);
});
