import { strict as assert } from "node:assert";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { webcrypto } from "node:crypto";

import {
  decryptDeviceLifecycleTokenDeliveryEnvelope,
  deviceLifecycleTokenDeliveryContextFromBootstrapPayload,
  encryptDeviceLifecycleTokenDeliveryEnvelope,
  importRawP256PublicKeyForDeviceLifecycleTokenDelivery,
  parseDeviceLifecycleTokenDeliveryEnvelope,
  serializeDeviceLifecycleTokenDeliveryAad,
  serializeDeviceLifecycleTokenDeliveryEnvelope,
  serializeDeviceLifecycleTokenDeliveryPlaintext,
  type DeviceLifecycleTokenDeliveryContext,
  type DeviceLifecycleTokenDeliveryEnvelope,
  type DeviceLifecycleTokenDeliveryPlaintext,
} from "../src/services/deviceLifecycleTokenDeliveryEnvelope.js";
import type { DeviceLifecycleTokenBootstrapPayload } from "../src/services/deviceLifecycleTokenBootstrapPolicy.js";

const vectors = JSON.parse(
  readFileSync(new URL("./fixtures/protocol-vectors.v1.json", import.meta.url), "utf8"),
);

const fixture = vectors.deviceLifecycleTokenDelivery;

async function importP256Private(jwk: JsonWebKey): Promise<CryptoKey> {
  return webcrypto.subtle.importKey(
    "jwk",
    jwk,
    { name: "ECDH", namedCurve: "P-256" },
    false,
    ["deriveBits"],
  );
}

async function deterministicServerEphemeralKeyPair(): Promise<CryptoKeyPair> {
  return {
    privateKey: await importP256Private(vectors.ecdh.alicePrivateJwk),
    publicKey: await importRawP256PublicKeyForDeviceLifecycleTokenDelivery(vectors.ecdh.alicePublicRaw),
  };
}

function context(): DeviceLifecycleTokenDeliveryContext {
  return structuredClone(fixture.context);
}

function plaintextInput(): {
  token: string;
  account_id: string;
  device_id: string;
  issuedAtMs: number;
  expiresAtMs: number;
} {
  return {
    token: fixture.plaintext.token,
    account_id: fixture.plaintext.account_id,
    device_id: fixture.plaintext.device_id,
    issuedAtMs: Date.parse(fixture.plaintext.issued_at),
    expiresAtMs: Date.parse(fixture.plaintext.expires_at),
  };
}

function envelope(): DeviceLifecycleTokenDeliveryEnvelope {
  return structuredClone(fixture.envelope);
}

test("device lifecycle token delivery encrypts and decrypts linked-device tokens with bound AAD", async () => {
  const encrypted = await encryptDeviceLifecycleTokenDeliveryEnvelope(
    plaintextInput(),
    context(),
    {
      ephemeralKeyPair: await deterministicServerEphemeralKeyPair(),
      iv: fixture.iv,
    },
  );

  assert.deepEqual(encrypted, fixture.envelope);
  assert.equal(serializeDeviceLifecycleTokenDeliveryAad(context()), fixture.aad);
  assert.equal(serializeDeviceLifecycleTokenDeliveryPlaintext(plaintextInput()), fixture.plaintextJson);
  assert.equal(serializeDeviceLifecycleTokenDeliveryEnvelope(encrypted), fixture.envelopeJson);
  assert.deepEqual(parseDeviceLifecycleTokenDeliveryEnvelope(fixture.envelopeJson), fixture.envelope);
  assert.equal(JSON.stringify(encrypted).includes(fixture.plaintext.token), false);

  const targetPrivateKey = await importP256Private(vectors.ecdh.bobPrivateJwk);
  const decrypted = await decryptDeviceLifecycleTokenDeliveryEnvelope(encrypted, targetPrivateKey);
  assert.deepEqual(decrypted, fixture.plaintext);
});

test("device lifecycle token delivery rejects tampered AAD context and wrong target keys", async () => {
  const targetPrivateKey = await importP256Private(vectors.ecdh.bobPrivateJwk);
  const wrongPrivateKey = await importP256Private(vectors.ecdh.alicePrivateJwk);

  const tamperedChallenge = envelope();
  tamperedChallenge.challenge = {
    ...tamperedChallenge.challenge,
    nonce: "challenge_nonce_999",
  };
  assert.equal(await decryptDeviceLifecycleTokenDeliveryEnvelope(tamperedChallenge, targetPrivateKey), null);

  const tamperedTarget = envelope();
  tamperedTarget.target_device_id = "dev_bob_other";
  assert.equal(await decryptDeviceLifecycleTokenDeliveryEnvelope(tamperedTarget, targetPrivateKey), null);

  assert.equal(await decryptDeviceLifecycleTokenDeliveryEnvelope(envelope(), wrongPrivateKey), null);
});

test("device lifecycle token delivery parser rejects malformed or non-canonical envelopes", () => {
  const withExtraField = {
    ...envelope(),
    debug_token: fixture.plaintext.token,
  };
  assert.equal(parseDeviceLifecycleTokenDeliveryEnvelope(JSON.stringify(withExtraField)), null);

  const badEncryption = {
    ...envelope(),
    encryption: "ECDH-P256-AES-GCM",
  };
  assert.equal(parseDeviceLifecycleTokenDeliveryEnvelope(JSON.stringify(badEncryption)), null);

  const badIv = {
    ...envelope(),
    iv: "too_short",
  };
  assert.equal(parseDeviceLifecycleTokenDeliveryEnvelope(JSON.stringify(badIv)), null);
});

test("device lifecycle token delivery context comes only from encrypted linked-device bootstrap payloads", () => {
  const payload: DeviceLifecycleTokenBootstrapPayload = {
    v: 1,
    kind: "device-lifecycle-token-bootstrap",
    action: "linked-device-token-issue",
    account_id: fixture.context.account_id,
    requester_device_id: fixture.context.requester_device_id,
    target_device_id: fixture.context.target_device_id,
    challenge: fixture.context.challenge,
    delivery: {
      kind: "target-device-encrypted",
      target_device_id: fixture.context.target_device_id,
      device_public_key: fixture.context.target_device_public_key,
      encryption: "ECDH-P256-AES-GCM-SHA256",
    },
    user_confirmation: {
      kind: "native-local-auth",
      confirmed_at: "2026-05-22T00:02:00.000Z",
      nonce: "confirm_nonce_001",
    },
  };

  assert.deepEqual(deviceLifecycleTokenDeliveryContextFromBootstrapPayload(payload), fixture.context);

  assert.throws(
    () => deviceLifecycleTokenDeliveryContextFromBootstrapPayload({
      ...payload,
      action: "self-token-issue",
      target_device_id: fixture.context.requester_device_id,
      delivery: {
        kind: "same-device-tls",
        target_device_id: fixture.context.requester_device_id,
      },
    }),
    /token_delivery_requires_encrypted_target_delivery/,
  );
});

test("device lifecycle token delivery rejects plaintext/context mismatches before encryption", async () => {
  await assert.rejects(
    () => encryptDeviceLifecycleTokenDeliveryEnvelope(
      {
        ...plaintextInput(),
        token: "short",
      },
      context(),
    ),
    /bad_lifecycle_token/,
  );

  await assert.rejects(
    async () => encryptDeviceLifecycleTokenDeliveryEnvelope(
      {
        ...plaintextInput(),
        device_id: "dev_other",
      },
      context(),
      {
        ephemeralKeyPair: await deterministicServerEphemeralKeyPair(),
        iv: fixture.iv,
      },
    ),
    /token_delivery_plaintext_context_mismatch/,
  );
});
