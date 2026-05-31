import { readFileSync } from "node:fs";
import { test } from "node:test";
import { strict as assert } from "node:assert";
import {
  applyPadding,
  base64urlToBuffer,
  bufferToBase64url,
  computeFingerprint,
  decrypt,
  decryptBytes,
  deriveSharedKey,
  exportPublicKey,
  importPublicKey,
  padmeTargetLength,
  stripPadding,
} from "../mini-app/src/crypto.ts";
import {
  computeSas,
  extractDtlsFingerprint,
} from "../mini-app/src/webrtc.ts";
import {
  parseMessagePlaintext,
  serializeAttachmentCiphertextAad,
  serializeMessageCiphertextAad,
  serializeMessagePlaintext,
} from "../mini-app/src/messageEnvelope.ts";
import {
  decryptDeviceLifecycleTokenDeliveryEnvelope,
  parseDeviceLifecycleTokenDeliveryEnvelope,
  serializeDeviceLifecycleTokenDeliveryAad,
  serializeDeviceLifecycleTokenDeliveryEnvelope,
  serializeDeviceLifecycleTokenDeliveryPlaintext,
} from "../src/services/deviceLifecycleTokenDeliveryEnvelope.js";
import {
  computeIdentityPublicKeyFingerprint,
  computeIdentitySafetyNumber,
  serializeIdentitySafetyNumberMaterial,
} from "../mini-app/src/identity.ts";
import {
  computeIdentitySafetyNumberFromQrPayload,
  encodeIdentityVerificationQrPayload,
  parseIdentityVerificationQrPayload,
  serializeIdentityVerificationQrPayload,
} from "../mini-app/src/identityQr.ts";
import {
  deviceLifecycleContactWarningUiModel,
  evaluateDeviceLifecycleApiContactWarningConsumption,
  normalizeDeviceLifecycleContactWarning,
} from "../mini-app/src/deviceLifecycleContactWarning.ts";
import { restOk } from "../src/api/protocolEnvelopes.js";
import { evaluateDeviceLifecycleContactWarning } from "../src/services/deviceLifecycleContactWarningPolicy.js";
import {
  computeSharedIdentityPublicKeyFingerprint,
  computeSharedIdentitySafetyNumber,
  computeSharedIdentitySafetyNumberFromQrPayload,
  encodeSharedIdentityVerificationQrPayload,
  parseSharedIdentityVerificationQrPayload,
  serializeSharedIdentitySafetyNumberMaterial,
  serializeSharedIdentityVerificationQrPayload,
} from "../src/shared/identityProtocolCore.js";
import {
  evaluateSharedDeviceLifecycleApiContactWarningConsumption,
  normalizeSharedDeviceLifecycleContactWarning,
  sharedDeviceLifecycleContactWarningUiModel,
} from "../src/shared/contactWarningProtocolCore.js";
import {
  createSharedDeviceLifecycleSignatureEnvelope,
  createSharedDeviceLinkApprovalPayload,
  createSharedDeviceRevokeEventPayload,
  parseSharedDeviceLifecycleSignatureEnvelope,
  parseSharedDeviceLinkApprovalPayload,
  parseSharedDeviceRevokeEventPayload,
  serializeSharedDeviceLifecycleSignatureEnvelope,
  serializeSharedDeviceLifecycleSigningMaterial,
  serializeSharedDeviceLinkApprovalPayload,
  serializeSharedDeviceRevokeEventPayload,
} from "../src/shared/deviceLifecycleProtocolCore.js";
import {
  parseSharedAttachmentCiphertextAad,
  parseSharedMessageCiphertextAad,
  parseSharedMessagePlaintext,
  serializeSharedAttachmentCiphertextAad,
  serializeSharedMessageCiphertextAad,
  serializeSharedMessagePlaintext,
} from "../src/shared/messageEnvelopeProtocolCore.js";
import {
  computeSharedCallSas,
  extractSharedDtlsFingerprint,
  serializeSharedCallSasMaterial,
} from "../src/shared/callVerificationProtocolCore.js";

const vectors = JSON.parse(
  readFileSync(new URL("./fixtures/protocol-vectors.v1.json", import.meta.url), "utf8"),
);

type JsonRecord = Record<string, unknown>;

function bytesFromHex(hex: string): Uint8Array {
  if (hex.length === 0) return new Uint8Array();
  const bytes = hex.match(/../g)?.map((pair) => Number.parseInt(pair, 16)) ?? [];
  return new Uint8Array(bytes);
}

function hexFromBuffer(buffer: ArrayBuffer | Uint8Array): string {
  const bytes = buffer instanceof Uint8Array ? buffer : new Uint8Array(buffer);
  return Array.from(bytes).map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

function arrayBuffer(bytes: Uint8Array): ArrayBuffer {
  return bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength) as ArrayBuffer;
}

async function importP256Private(jwk: JsonWebKey): Promise<CryptoKey> {
  return crypto.subtle.importKey(
    "jwk",
    jwk,
    { name: "ECDH", namedCurve: "P-256" },
    false,
    ["deriveBits"],
  );
}

async function importAesDecryptKey(hex: string): Promise<CryptoKey> {
  return crypto.subtle.importKey(
    "raw",
    bytesFromHex(hex),
    { name: "AES-GCM", length: 256 },
    false,
    ["decrypt"],
  );
}

function isRecord(value: unknown): value is JsonRecord {
  return !!value && typeof value === "object" && !Array.isArray(value);
}

function requireRecord(value: unknown, label: string): JsonRecord {
  assert.equal(isRecord(value), true, `${label} must be an object`);
  return value as JsonRecord;
}

function requireString(value: unknown, label: string): string {
  assert.equal(typeof value, "string", `${label} must be a string`);
  return value as string;
}

function requireNumber(value: unknown, label: string): number {
  assert.equal(typeof value, "number", `${label} must be a number`);
  return value as number;
}

function identityPartyFromFixture(value: unknown): {
  accountId: string;
  deviceId: string;
  identityPublicKey: string;
  devicePublicKey: string;
} {
  const party = requireRecord(value, "identity party");
  return {
    accountId: requireString(party.accountId, "accountId"),
    deviceId: requireString(party.deviceId, "deviceId"),
    identityPublicKey: requireString(party.identityPublicKey, "identityPublicKey"),
    devicePublicKey: requireString(party.devicePublicKey, "devicePublicKey"),
  };
}

function assertJsonRoundTrip(value: unknown): void {
  assert.deepEqual(JSON.parse(JSON.stringify(value)), value);
}

function assertNoAuthCredentialLeak(value: unknown): void {
  const serialized = JSON.stringify(value);
  assert.doesNotMatch(serialized, /init_data/i);
  assert.doesNotMatch(serialized, /x-init-data/i);
  assert.doesNotMatch(serialized, /telegram-webapp-init-data/i);
}

function assertSessionShape(value: unknown): void {
  const session = requireRecord(value, "session");
  assert.equal(requireString(session.id, "session.id"), "sess_vector_001");
  assert.equal(Number.isSafeInteger(requireNumber(session.creator_id, "session.creator_id")), true);
  assert.equal(Number.isSafeInteger(requireNumber(session.creator_tg_id, "session.creator_tg_id")), true);
  assert.equal(requireString(session.invite_code, "session.invite_code"), "invite_vector_001");
  assert.equal(Array.isArray(session.participants), true);
  assert.equal(requireString(session.type, "session.type"), "chat");
  assert.equal(requireString(session.status, "session.status"), "active");
  assert.equal(requireString(session.security_mode, "session.security_mode"), "verified_required");
}

function assertEncryptedMessageShape(value: unknown): void {
  const message = requireRecord(value, "message");
  assert.equal(requireString(message.id, "message.id"), "msg_vector_001");
  assert.equal(requireString(message.session_id, "message.session_id"), "sess_vector_001");
  assert.equal(Number.isSafeInteger(requireNumber(message.from_user_id, "message.from_user_id")), true);
  assert.equal(requireString(message.from_display_name, "message.from_display_name"), "Alice");
  assert.equal(requireString(message.ciphertext, "message.ciphertext"), vectors.message.ciphertext);
  assert.equal(requireString(message.nonce, "message.nonce"), vectors.message.iv);
  assert.equal(requireNumber(message.sender_key_epoch, "message.sender_key_epoch"), vectors.senderKeyWrap.senderKeyEpoch);
  assert.equal(Number.isSafeInteger(requireNumber(message.timestamp, "message.timestamp")), true);
}

function assertIdentityDevicePublicShape(
  value: unknown,
  expected: typeof vectors.identityDevice.alice = vectors.identityDevice.alice,
): void {
  const device = requireRecord(value, "identity device");
  assert.equal(requireString(device.account_id, "identityDevice.account_id"), expected.accountId);
  assert.equal(requireString(device.device_id, "identityDevice.device_id"), expected.deviceId);
  assert.equal(
    requireString(device.identity_public_key, "identityDevice.identity_public_key"),
    expected.identityPublicKey,
  );
  assert.equal(
    requireString(device.device_public_key, "identityDevice.device_public_key"),
    expected.devicePublicKey,
  );
  if (expected.signingPublicKey) {
    assert.equal(
      requireString(device.signing_public_key, "identityDevice.signing_public_key"),
      expected.signingPublicKey,
    );
  } else {
    assert.equal("signing_public_key" in device, false);
  }
  assert.match(requireString(device.created_at, "identityDevice.created_at"), /^\d{4}-\d{2}-\d{2}T/);
  assert.match(requireString(device.last_seen_at, "identityDevice.last_seen_at"), /^\d{4}-\d{2}-\d{2}T/);
  assert.equal("id" in device, false);
  assert.equal("user_id" in device, false);
  assert.equal("tg_id" in device, false);
}

test("protocol vector: base64url encoding is unpadded RFC 4648 URL-safe", () => {
  const sample = bytesFromHex(vectors.base64url.sampleHex);
  assert.equal(bufferToBase64url(arrayBuffer(sample)), vectors.base64url.encoded);
  assert.equal(hexFromBuffer(base64urlToBuffer(vectors.base64url.encoded)), vectors.base64url.sampleHex);
});

test("protocol vector: P-256 public key import/export and fingerprint are stable", async () => {
  const alicePublic = await importPublicKey(vectors.ecdh.alicePublicRaw);
  assert.equal(await exportPublicKey(alicePublic), vectors.ecdh.alicePublicRaw);
  assert.equal(await computeFingerprint(alicePublic), vectors.ecdh.aliceFingerprint);
});

test("protocol vector: identity/device fingerprints are stable", async () => {
  const fixture = requireRecord(vectors.identityDevice, "identityDevice");
  const alice = requireRecord(fixture.alice, "identityDevice.alice");
  const bob = requireRecord(fixture.bob, "identityDevice.bob");

  assert.equal(await computeIdentityPublicKeyFingerprint(
    requireString(alice.identityPublicKey, "alice.identityPublicKey"),
  ), alice.identityFingerprint);
  assert.equal(await computeSharedIdentityPublicKeyFingerprint(
    requireString(alice.identityPublicKey, "alice.identityPublicKey"),
  ), alice.identityFingerprint);
  assert.equal(await computeIdentityPublicKeyFingerprint(
    requireString(alice.devicePublicKey, "alice.devicePublicKey"),
  ), alice.deviceFingerprint);
  assert.equal(await computeSharedIdentityPublicKeyFingerprint(
    requireString(alice.devicePublicKey, "alice.devicePublicKey"),
  ), alice.deviceFingerprint);
  assert.equal(await computeIdentityPublicKeyFingerprint(
    requireString(bob.identityPublicKey, "bob.identityPublicKey"),
  ), bob.identityFingerprint);
  assert.equal(await computeSharedIdentityPublicKeyFingerprint(
    requireString(bob.identityPublicKey, "bob.identityPublicKey"),
  ), bob.identityFingerprint);
  assert.equal(await computeIdentityPublicKeyFingerprint(
    requireString(bob.devicePublicKey, "bob.devicePublicKey"),
  ), bob.deviceFingerprint);
  assert.equal(await computeSharedIdentityPublicKeyFingerprint(
    requireString(bob.devicePublicKey, "bob.devicePublicKey"),
  ), bob.deviceFingerprint);
});

test("protocol vector: identity/device safety number is order-independent", async () => {
  const fixture = requireRecord(vectors.identityDevice, "identityDevice");
  const alice = identityPartyFromFixture(fixture.alice);
  const bob = identityPartyFromFixture(fixture.bob);

  assert.equal(await serializeIdentitySafetyNumberMaterial(alice, bob), fixture.safetyMaterial);
  assert.equal(await serializeIdentitySafetyNumberMaterial(bob, alice), fixture.safetyMaterial);
  assert.equal(await serializeSharedIdentitySafetyNumberMaterial(alice, bob), fixture.safetyMaterial);
  assert.equal(await serializeSharedIdentitySafetyNumberMaterial(bob, alice), fixture.safetyMaterial);

  const forward = await computeIdentitySafetyNumber(alice, bob);
  const reverse = await computeIdentitySafetyNumber(bob, alice);
  const sharedForward = await computeSharedIdentitySafetyNumber(alice, bob);
  const sharedReverse = await computeSharedIdentitySafetyNumber(bob, alice);
  assert.deepEqual(forward, reverse);
  assert.deepEqual(sharedForward, forward);
  assert.deepEqual(sharedReverse, reverse);
  assert.equal(forward.material, fixture.safetyMaterial);
  assert.equal(forward.hash_hex, fixture.safetyHashHex);
  assert.equal(forward.digits, fixture.safetyDigits);
  assert.equal(forward.display, fixture.safetyDisplay);
  assert.equal(forward.digits.length, fixture.safetyNumberDigits);
});

test("protocol vector: identity/device QR verification payload is deterministic", async () => {
  const fixture = requireRecord(vectors.identityDevice, "identityDevice");
  const alice = identityPartyFromFixture(fixture.alice);
  const bob = identityPartyFromFixture(fixture.bob);

  const encoded = await encodeIdentityVerificationQrPayload(alice);
  const sharedEncoded = await encodeSharedIdentityVerificationQrPayload(alice);
  assert.equal(encoded, fixture.aliceVerificationQr);
  assert.equal(sharedEncoded, encoded);
  assert.equal(encoded.startsWith(requireString(fixture.verificationQrPrefix, "verificationQrPrefix")), true);

  const parsed = await parseIdentityVerificationQrPayload(encoded);
  const sharedParsed = await parseSharedIdentityVerificationQrPayload(encoded);
  assert.notEqual(parsed, null);
  assert.deepEqual(sharedParsed, parsed);
  assert.equal(
    serializeIdentityVerificationQrPayload(parsed!),
    requireString(fixture.aliceVerificationPayloadJson, "aliceVerificationPayloadJson"),
  );
  assert.equal(
    serializeSharedIdentityVerificationQrPayload(sharedParsed!),
    requireString(fixture.aliceVerificationPayloadJson, "aliceVerificationPayloadJson"),
  );

  const safety = await computeIdentitySafetyNumberFromQrPayload(bob, encoded);
  const sharedSafety = await computeSharedIdentitySafetyNumberFromQrPayload(bob, encoded);
  assert.deepEqual(sharedSafety, safety);
  assert.equal(safety?.digits, fixture.safetyDigits);
  assert.equal(safety?.display, fixture.safetyDisplay);
});

test("protocol vector: shared device lifecycle signed event primitives are canonical", async () => {
  const fixture = requireRecord(vectors.identityDevice, "identityDevice");
  const alice = requireRecord(fixture.alice, "identityDevice.alice");
  const bob = requireRecord(fixture.bob, "identityDevice.bob");
  const signerRecord = requireRecord(fixture.deviceLifecycleSigner, "identityDevice.deviceLifecycleSigner");
  const signer = {
    account_id: requireString(signerRecord.accountId, "deviceLifecycleSigner.accountId"),
    device_id: requireString(signerRecord.deviceId, "deviceLifecycleSigner.deviceId"),
    signing_public_key: requireString(signerRecord.signingPublicKey, "deviceLifecycleSigner.signingPublicKey"),
  };

  const link = await createSharedDeviceLinkApprovalPayload({
    accountId: requireString(alice.accountId, "alice.accountId"),
    approvingDeviceId: requireString(alice.deviceId, "alice.deviceId"),
    newDeviceId: requireString(bob.deviceId, "bob.deviceId"),
    newIdentityPublicKey: requireString(alice.identityPublicKey, "alice.identityPublicKey"),
    newDevicePublicKey: requireString(bob.devicePublicKey, "bob.devicePublicKey"),
    newSigningPublicKey: requireString(bob.signingPublicKey, "bob.signingPublicKey"),
    nonce: "link_nonce_vector_01",
    issuedAt: "2026-05-22T00:00:00.000Z",
  });
  assert.equal(
    serializeSharedDeviceLinkApprovalPayload(link),
    requireString(fixture.deviceLinkApprovalJson, "deviceLinkApprovalJson"),
  );
  assert.deepEqual(
    await parseSharedDeviceLinkApprovalPayload(requireString(fixture.deviceLinkApprovalJson, "deviceLinkApprovalJson")),
    link,
  );
  assert.equal(
    serializeSharedDeviceLifecycleSigningMaterial(link, signer),
    requireString(fixture.deviceLinkApprovalSigningMaterial, "deviceLinkApprovalSigningMaterial"),
  );

  const linkEnvelope = await createSharedDeviceLifecycleSignatureEnvelope(
    link,
    signer,
    requireString(fixture.deviceLinkApprovalSignature, "deviceLinkApprovalSignature"),
  );
  assert.equal(
    serializeSharedDeviceLifecycleSignatureEnvelope(linkEnvelope),
    requireString(fixture.deviceLinkApprovalEnvelopeJson, "deviceLinkApprovalEnvelopeJson"),
  );
  assert.deepEqual(
    await parseSharedDeviceLifecycleSignatureEnvelope(
      requireString(fixture.deviceLinkApprovalEnvelopeJson, "deviceLinkApprovalEnvelopeJson"),
    ),
    linkEnvelope,
  );

  const revoke = createSharedDeviceRevokeEventPayload({
    accountId: requireString(alice.accountId, "alice.accountId"),
    deviceId: requireString(bob.deviceId, "bob.deviceId"),
    revokedAt: "2026-05-22T00:05:00.000Z",
    reason: "user_removed",
  });
  assert.equal(
    serializeSharedDeviceRevokeEventPayload(revoke),
    requireString(fixture.deviceRevokeEventJson, "deviceRevokeEventJson"),
  );
  assert.deepEqual(
    parseSharedDeviceRevokeEventPayload(requireString(fixture.deviceRevokeEventJson, "deviceRevokeEventJson")),
    revoke,
  );
  assert.equal(
    serializeSharedDeviceLifecycleSigningMaterial(revoke, signer),
    requireString(fixture.deviceRevokeEventSigningMaterial, "deviceRevokeEventSigningMaterial"),
  );

  const revokeEnvelope = await createSharedDeviceLifecycleSignatureEnvelope(
    revoke,
    signer,
    requireString(fixture.deviceRevokeEventSignature, "deviceRevokeEventSignature"),
  );
  assert.equal(
    serializeSharedDeviceLifecycleSignatureEnvelope(revokeEnvelope),
    requireString(fixture.deviceRevokeEventEnvelopeJson, "deviceRevokeEventEnvelopeJson"),
  );
  assert.deepEqual(
    await parseSharedDeviceLifecycleSignatureEnvelope(
      requireString(fixture.deviceRevokeEventEnvelopeJson, "deviceRevokeEventEnvelopeJson"),
    ),
    revokeEnvelope,
  );
});

test("protocol vector: ECDH/HKDF wrap key decrypts sender-key fixture from either side", async () => {
  const alicePrivate = await importP256Private(vectors.ecdh.alicePrivateJwk);
  const bobPrivate = await importP256Private(vectors.ecdh.bobPrivateJwk);
  const alicePublic = await importPublicKey(vectors.ecdh.alicePublicRaw);
  const bobPublic = await importPublicKey(vectors.ecdh.bobPublicRaw);

  const aliceWrapKey = await deriveSharedKey(alicePrivate, bobPublic);
  const bobWrapKey = await deriveSharedKey(bobPrivate, alicePublic);

  const aliceUnwrapped = await decryptBytes(
    vectors.senderKeyWrap.wrappedKey,
    vectors.senderKeyWrap.iv,
    aliceWrapKey,
  );
  const bobUnwrapped = await decryptBytes(
    vectors.senderKeyWrap.wrappedKey,
    vectors.senderKeyWrap.iv,
    bobWrapKey,
  );

  assert.equal(hexFromBuffer(aliceUnwrapped), vectors.senderKeyWrap.senderKeyHex);
  assert.equal(hexFromBuffer(bobUnwrapped), vectors.senderKeyWrap.senderKeyHex);
  assert.equal(Number.isSafeInteger(vectors.senderKeyWrap.senderKeyEpoch), true);
});

test("protocol vector: AES-GCM message ciphertext decrypts to canonical plaintext JSON", async () => {
  const key = await importAesDecryptKey(vectors.message.senderKeyHex);
  const plaintext = await decrypt(vectors.message.ciphertext, vectors.message.iv, key);
  assert.equal(plaintext, vectors.message.plaintext);
  const parsed = JSON.parse(plaintext);
  assert.equal(parsed.body, "hello phantom");
  assert.equal(parsed.attachment.meta.kind, "file");
});

test("protocol vector: message plaintext v1 envelope is canonical and legacy-compatible", () => {
  const fixture = vectors.messagePlaintextV1;

  const textSerialized = serializeMessagePlaintext({
    body: fixture.text.body,
  });
  assert.equal(textSerialized, fixture.text.serialized);
  assert.equal(serializeSharedMessagePlaintext({
    body: fixture.text.body,
  }), textSerialized);
  assert.deepEqual(parseMessagePlaintext(textSerialized), {
    body: fixture.text.body,
    version: 1,
  });
  assert.deepEqual(parseSharedMessagePlaintext(textSerialized), parseMessagePlaintext(textSerialized));

  const attachmentPayload = {
    body: fixture.attachment.body,
    attachment: {
      id: fixture.attachment.id,
      iv: fixture.attachment.iv,
      meta: fixture.attachment.meta,
    },
  };
  const attachmentSerialized = serializeMessagePlaintext(attachmentPayload);
  assert.equal(attachmentSerialized, fixture.attachment.serialized);
  assert.equal(serializeSharedMessagePlaintext(attachmentPayload), attachmentSerialized);
  assert.deepEqual(parseMessagePlaintext(attachmentSerialized), {
    body: fixture.attachment.body,
    attachment: attachmentPayload.attachment,
    version: 1,
  });
  assert.deepEqual(parseSharedMessagePlaintext(attachmentSerialized), parseMessagePlaintext(attachmentSerialized));

  const aadBoundAttachmentPayload = {
    body: fixture.attachment.body,
    attachment: {
      ...attachmentPayload.attachment,
      aad_v: 1 as const,
      sender_key_epoch: vectors.senderKeyWrap.senderKeyEpoch,
    },
  };
  const aadBoundSerialized = serializeMessagePlaintext(aadBoundAttachmentPayload);
  const sharedAadBoundSerialized = serializeSharedMessagePlaintext(aadBoundAttachmentPayload);
  assert.equal(aadBoundSerialized, JSON.stringify({
    v: 1,
    kind: "message",
    body: fixture.attachment.body,
    attachment: aadBoundAttachmentPayload.attachment,
  }));
  assert.equal(sharedAadBoundSerialized, aadBoundSerialized);
  assert.deepEqual(parseMessagePlaintext(aadBoundSerialized), {
    body: fixture.attachment.body,
    attachment: aadBoundAttachmentPayload.attachment,
    version: 1,
  });
  assert.deepEqual(parseSharedMessagePlaintext(aadBoundSerialized), parseMessagePlaintext(aadBoundSerialized));

  assert.deepEqual(parseMessagePlaintext(fixture.legacyJsonSerialized), {
    body: fixture.attachment.body,
    attachment: attachmentPayload.attachment,
    version: "legacy-json",
  });
  assert.deepEqual(parseSharedMessagePlaintext(fixture.legacyJsonSerialized), parseMessagePlaintext(fixture.legacyJsonSerialized));
  assert.deepEqual(parseMessagePlaintext(fixture.legacyRawSerialized), {
    body: fixture.legacyRawSerialized,
    version: "legacy-raw",
  });
  assert.deepEqual(parseSharedMessagePlaintext(fixture.legacyRawSerialized), parseMessagePlaintext(fixture.legacyRawSerialized));
});

test("protocol vector: message ciphertext AAD v1 binds session, message, sender, and version", async () => {
  const fixture = vectors.messageCiphertextAadV1;
  const aad = serializeMessageCiphertextAad({
    sessionId: fixture.sessionId,
    messageId: fixture.messageId,
    senderUserId: fixture.senderUserId,
  });
  assert.equal(aad, fixture.aad);
  assert.equal(serializeSharedMessageCiphertextAad({
    sessionId: fixture.sessionId,
    messageId: fixture.messageId,
    senderUserId: fixture.senderUserId,
  }), aad);
  assert.deepEqual(parseSharedMessageCiphertextAad(aad), JSON.parse(aad));

  const key = await importAesDecryptKey(fixture.senderKeyHex);
  const plaintext = await decrypt(fixture.ciphertext, fixture.iv, key, aad);
  assert.equal(plaintext, fixture.plaintext);
  await assert.rejects(() => decrypt(fixture.ciphertext, fixture.iv, key));
  await assert.rejects(() => decrypt(
    fixture.ciphertext,
    fixture.iv,
    key,
    serializeMessageCiphertextAad({
      sessionId: fixture.sessionId,
      messageId: "msg_vector_other",
      senderUserId: fixture.senderUserId,
    }),
  ));
});

test("protocol vector: message ciphertext AAD v1 can bind sender-key epoch", async () => {
  const fixture = vectors.messageCiphertextAadWithEpochV1;
  const aad = serializeMessageCiphertextAad({
    sessionId: fixture.sessionId,
    messageId: fixture.messageId,
    senderUserId: fixture.senderUserId,
    senderKeyEpoch: fixture.senderKeyEpoch,
  });
  assert.equal(aad, fixture.aad);
  assert.equal(serializeSharedMessageCiphertextAad({
    sessionId: fixture.sessionId,
    messageId: fixture.messageId,
    senderUserId: fixture.senderUserId,
    senderKeyEpoch: fixture.senderKeyEpoch,
  }), aad);
  assert.deepEqual(parseSharedMessageCiphertextAad(aad), JSON.parse(aad));

  const key = await importAesDecryptKey(fixture.senderKeyHex);
  const plaintext = await decrypt(fixture.ciphertext, fixture.iv, key, aad);
  assert.equal(plaintext, fixture.plaintext);
  await assert.rejects(() => decrypt(
    fixture.ciphertext,
    fixture.iv,
    key,
    serializeMessageCiphertextAad({
      sessionId: fixture.sessionId,
      messageId: fixture.messageId,
      senderUserId: fixture.senderUserId,
      senderKeyEpoch: fixture.senderKeyEpoch + 1,
    }),
  ));
});

test("protocol vector: attachment padding and AES-GCM ciphertext are stable", async () => {
  const plaintext = bytesFromHex(vectors.attachment.plaintextHex);
  const padded = applyPadding(plaintext);
  assert.equal(padmeTargetLength(plaintext.byteLength), vectors.attachment.paddedLength);
  assert.equal(hexFromBuffer(padded), vectors.attachment.paddedHex);
  assert.equal(hexFromBuffer(stripPadding(padded)), vectors.attachment.plaintextHex);

  const key = await importAesDecryptKey(vectors.message.senderKeyHex);
  const decrypted = await decryptBytes(vectors.attachment.ciphertext, vectors.attachment.iv, key);
  assert.equal(hexFromBuffer(decrypted), vectors.attachment.paddedHex);
  assert.equal(hexFromBuffer(stripPadding(new Uint8Array(decrypted))), vectors.attachment.plaintextHex);
});

test("protocol vector: attachment ciphertext AAD v1 binds session, attachment, and sender", async () => {
  const fixture = vectors.attachmentCiphertextAadV1;
  const aad = serializeAttachmentCiphertextAad({
    sessionId: fixture.sessionId,
    attachmentId: fixture.attachmentId,
    senderUserId: fixture.senderUserId,
  });
  assert.equal(aad, fixture.aad);
  assert.equal(serializeSharedAttachmentCiphertextAad({
    sessionId: fixture.sessionId,
    attachmentId: fixture.attachmentId,
    senderUserId: fixture.senderUserId,
  }), aad);
  assert.deepEqual(parseSharedAttachmentCiphertextAad(aad), JSON.parse(aad));

  const key = await importAesDecryptKey(fixture.senderKeyHex);
  const decrypted = await decryptBytes(fixture.ciphertext, fixture.iv, key, aad);
  assert.equal(hexFromBuffer(decrypted), fixture.paddedHex);
  await assert.rejects(() => decryptBytes(fixture.ciphertext, fixture.iv, key));
  await assert.rejects(() => decryptBytes(
    fixture.ciphertext,
    fixture.iv,
    key,
    serializeAttachmentCiphertextAad({
      sessionId: fixture.sessionId,
      attachmentId: "att_vector_002",
      senderUserId: fixture.senderUserId,
    }),
  ));
});

test("protocol vector: attachment ciphertext AAD v1 can bind sender-key epoch", async () => {
  const fixture = vectors.attachmentCiphertextAadWithEpochV1;
  const aad = serializeAttachmentCiphertextAad({
    sessionId: fixture.sessionId,
    attachmentId: fixture.attachmentId,
    senderUserId: fixture.senderUserId,
    senderKeyEpoch: fixture.senderKeyEpoch,
  });
  assert.equal(aad, fixture.aad);
  assert.equal(serializeSharedAttachmentCiphertextAad({
    sessionId: fixture.sessionId,
    attachmentId: fixture.attachmentId,
    senderUserId: fixture.senderUserId,
    senderKeyEpoch: fixture.senderKeyEpoch,
  }), aad);
  assert.deepEqual(parseSharedAttachmentCiphertextAad(aad), JSON.parse(aad));

  const key = await importAesDecryptKey(fixture.senderKeyHex);
  const decrypted = await decryptBytes(fixture.ciphertext, fixture.iv, key, aad);
  assert.equal(hexFromBuffer(decrypted), fixture.paddedHex);
  await assert.rejects(() => decryptBytes(
    fixture.ciphertext,
    fixture.iv,
    key,
    serializeAttachmentCiphertextAad({
      sessionId: fixture.sessionId,
      attachmentId: fixture.attachmentId,
      senderUserId: fixture.senderUserId,
      senderKeyEpoch: fixture.senderKeyEpoch + 1,
    }),
  ));
});

test("protocol vector: device lifecycle token delivery decrypts only with bound AAD", async () => {
  const fixture = vectors.deviceLifecycleTokenDelivery;
  assert.equal(serializeDeviceLifecycleTokenDeliveryAad(fixture.context), fixture.aad);
  assert.equal(serializeDeviceLifecycleTokenDeliveryPlaintext(fixture.plaintext), fixture.plaintextJson);
  assert.equal(serializeDeviceLifecycleTokenDeliveryEnvelope(fixture.envelope), fixture.envelopeJson);
  assert.deepEqual(parseDeviceLifecycleTokenDeliveryEnvelope(fixture.envelopeJson), fixture.envelope);

  const targetPrivateKey = await importP256Private(vectors.ecdh.bobPrivateJwk);
  const decrypted = await decryptDeviceLifecycleTokenDeliveryEnvelope(fixture.envelope, targetPrivateKey);
  assert.deepEqual(decrypted, fixture.plaintext);

  const tamperedChallenge = structuredClone(fixture.envelope);
  tamperedChallenge.challenge.nonce = "challenge_nonce_999";
  assert.equal(await decryptDeviceLifecycleTokenDeliveryEnvelope(tamperedChallenge, targetPrivateKey), null);

  const tamperedTarget = structuredClone(fixture.envelope);
  tamperedTarget.target_device_id = "dev_bob_other";
  assert.equal(await decryptDeviceLifecycleTokenDeliveryEnvelope(tamperedTarget, targetPrivateKey), null);
});

test("protocol vector: lifecycle contact-warning API metadata is deterministic and client-safe", () => {
  const fixture = requireRecord(vectors.deviceLifecycleContactWarning, "deviceLifecycleContactWarning");
  assert.equal(requireNumber(fixture.version, "contactWarning.version"), 1);
  assert.match(requireString(fixture.activationEventHash, "contactWarning.activationEventHash"), /^[0-9a-f]{64}$/);
  assert.match(requireString(fixture.revocationEventHash, "contactWarning.revocationEventHash"), /^[0-9a-f]{64}$/);
  assertJsonRoundTrip(fixture);
  assertNoAuthCredentialLeak(fixture);

  const activationWarning = requireRecord(fixture.activationWarning, "contactWarning.activationWarning");
  const revocationWarning = requireRecord(fixture.revocationWarning, "contactWarning.revocationWarning");
  const lostWarning = requireRecord(fixture.lostDeviceWarning, "contactWarning.lostDeviceWarning");
  const accountResetWarning = requireRecord(fixture.accountResetWarning, "contactWarning.accountResetWarning");
  const accountResetRequiredWarning = requireRecord(
    fixture.accountResetRequiredWarning,
    "contactWarning.accountResetRequiredWarning",
  );

  assert.deepEqual(evaluateDeviceLifecycleContactWarning({
    kind: "device_linked",
    account_id: vectors.identityDevice.alice.accountId,
    device_id: vectors.identityDevice.bob.deviceId,
  }), activationWarning);
  assert.deepEqual(evaluateDeviceLifecycleContactWarning({
    kind: "device_revoked",
    account_id: vectors.identityDevice.alice.accountId,
    device_id: vectors.identityDevice.bob.deviceId,
    revoke_reason: "user_removed",
  }), revocationWarning);
  assert.deepEqual(evaluateDeviceLifecycleContactWarning({
    kind: "device_revoked",
    account_id: vectors.identityDevice.alice.accountId,
    device_id: vectors.identityDevice.bob.deviceId,
    revoke_reason: "lost",
  }), lostWarning);
  assert.deepEqual(evaluateDeviceLifecycleContactWarning({
    kind: "account_reset",
    account_id: vectors.identityDevice.alice.accountId,
  }), accountResetWarning);
  assert.deepEqual(evaluateDeviceLifecycleContactWarning({
    kind: "account_reset_required",
    account_id: vectors.identityDevice.alice.accountId,
    device_id: vectors.identityDevice.bob.deviceId,
  }), accountResetRequiredWarning);

  const normalizedActivation = normalizeDeviceLifecycleContactWarning(activationWarning);
  const normalizedRevocation = normalizeDeviceLifecycleContactWarning(revocationWarning);
  const normalizedLost = normalizeDeviceLifecycleContactWarning(lostWarning);
  const normalizedReset = normalizeDeviceLifecycleContactWarning(accountResetWarning);
  const normalizedResetRequired = normalizeDeviceLifecycleContactWarning(accountResetRequiredWarning);
  const sharedNormalizedActivation = normalizeSharedDeviceLifecycleContactWarning(activationWarning);
  const sharedNormalizedRevocation = normalizeSharedDeviceLifecycleContactWarning(revocationWarning);
  const sharedNormalizedLost = normalizeSharedDeviceLifecycleContactWarning(lostWarning);
  const sharedNormalizedReset = normalizeSharedDeviceLifecycleContactWarning(accountResetWarning);
  const sharedNormalizedResetRequired = normalizeSharedDeviceLifecycleContactWarning(accountResetRequiredWarning);
  assert.notEqual(normalizedActivation, null);
  assert.notEqual(normalizedRevocation, null);
  assert.notEqual(normalizedLost, null);
  assert.notEqual(normalizedReset, null);
  assert.notEqual(normalizedResetRequired, null);
  assert.deepEqual(sharedNormalizedActivation, normalizedActivation);
  assert.deepEqual(sharedNormalizedRevocation, normalizedRevocation);
  assert.deepEqual(sharedNormalizedLost, normalizedLost);
  assert.deepEqual(sharedNormalizedReset, normalizedReset);
  assert.deepEqual(sharedNormalizedResetRequired, normalizedResetRequired);
  if (!normalizedActivation || !normalizedRevocation || !normalizedLost || !normalizedReset || !normalizedResetRequired) {
    return;
  }

  assert.deepEqual(deviceLifecycleContactWarningUiModel(normalizedActivation), fixture.activationUiModel);
  assert.deepEqual(deviceLifecycleContactWarningUiModel(normalizedRevocation), fixture.revocationUiModel);
  assert.deepEqual(deviceLifecycleContactWarningUiModel(normalizedLost), fixture.lostDeviceUiModel);
  assert.deepEqual(deviceLifecycleContactWarningUiModel(normalizedReset), fixture.accountResetUiModel);
  assert.deepEqual(deviceLifecycleContactWarningUiModel(normalizedResetRequired), fixture.accountResetRequiredUiModel);
  assert.deepEqual(sharedDeviceLifecycleContactWarningUiModel(sharedNormalizedActivation!), fixture.activationUiModel);
  assert.deepEqual(sharedDeviceLifecycleContactWarningUiModel(sharedNormalizedRevocation!), fixture.revocationUiModel);
  assert.deepEqual(sharedDeviceLifecycleContactWarningUiModel(sharedNormalizedLost!), fixture.lostDeviceUiModel);
  assert.deepEqual(sharedDeviceLifecycleContactWarningUiModel(sharedNormalizedReset!), fixture.accountResetUiModel);
  assert.deepEqual(
    sharedDeviceLifecycleContactWarningUiModel(sharedNormalizedResetRequired!),
    fixture.accountResetRequiredUiModel,
  );

  assert.deepEqual(evaluateDeviceLifecycleApiContactWarningConsumption(fixture.activationSuccessResponse), {
    status: "must_surface",
    api_status: "device_activated",
    warning: activationWarning,
    ui: fixture.activationUiModel,
  });
  assert.deepEqual(
    evaluateSharedDeviceLifecycleApiContactWarningConsumption(fixture.activationSuccessResponse),
    evaluateDeviceLifecycleApiContactWarningConsumption(fixture.activationSuccessResponse),
  );
  assert.deepEqual(evaluateDeviceLifecycleApiContactWarningConsumption(fixture.revocationSuccessResponse), {
    status: "must_surface",
    api_status: "device_revoked",
    warning: revocationWarning,
    ui: fixture.revocationUiModel,
  });
  assert.deepEqual(
    evaluateSharedDeviceLifecycleApiContactWarningConsumption(fixture.revocationSuccessResponse),
    evaluateDeviceLifecycleApiContactWarningConsumption(fixture.revocationSuccessResponse),
  );
  assert.deepEqual(evaluateDeviceLifecycleApiContactWarningConsumption(fixture.replaySuccessResponse), {
    status: "no_warning_required",
    api_status: "replay",
  });
  assert.deepEqual(
    evaluateSharedDeviceLifecycleApiContactWarningConsumption(fixture.replaySuccessResponse),
    evaluateDeviceLifecycleApiContactWarningConsumption(fixture.replaySuccessResponse),
  );
  assert.deepEqual(evaluateDeviceLifecycleApiContactWarningConsumption(fixture.activationMissingWarningResponse), {
    status: "blocked",
    reason: "missing_contact_warning",
  });
  assert.deepEqual(
    evaluateSharedDeviceLifecycleApiContactWarningConsumption(fixture.activationMissingWarningResponse),
    evaluateDeviceLifecycleApiContactWarningConsumption(fixture.activationMissingWarningResponse),
  );
  assert.deepEqual(evaluateDeviceLifecycleApiContactWarningConsumption(fixture.activationMismatchedWarningResponse), {
    status: "blocked",
    reason: "contact_warning_status_mismatch",
  });
  assert.deepEqual(
    evaluateSharedDeviceLifecycleApiContactWarningConsumption(fixture.activationMismatchedWarningResponse),
    evaluateDeviceLifecycleApiContactWarningConsumption(fixture.activationMismatchedWarningResponse),
  );
});

test("protocol vector: call SAS is order-independent and extracts DTLS fingerprint", async () => {
  assert.equal(extractDtlsFingerprint(vectors.callSas.sdp), vectors.callSas.fingerprintA);
  assert.equal(extractSharedDtlsFingerprint(vectors.callSas.sdp), vectors.callSas.fingerprintA);
  assert.equal(
    serializeSharedCallSasMaterial({
      localFingerprint: vectors.callSas.fingerprintA,
      remoteFingerprint: vectors.callSas.fingerprintB,
      sessionId: vectors.callSas.sessionId,
    }),
    `phantom-sas-v1|${vectors.callSas.fingerprintA}|${vectors.callSas.fingerprintB}|${vectors.callSas.sessionId}`,
  );

  const forward = await computeSas(
    vectors.callSas.fingerprintA,
    vectors.callSas.fingerprintB,
    vectors.callSas.sessionId,
  );
  const reverse = await computeSas(
    vectors.callSas.fingerprintB,
    vectors.callSas.fingerprintA,
    vectors.callSas.sessionId,
  );

  assert.equal(forward, vectors.callSas.sas);
  assert.equal(reverse, vectors.callSas.sas);
  assert.equal(await computeSharedCallSas({
    localFingerprint: vectors.callSas.fingerprintA,
    remoteFingerprint: vectors.callSas.fingerprintB,
    sessionId: vectors.callSas.sessionId,
  }), forward);
  assert.equal(await computeSharedCallSas({
    localFingerprint: vectors.callSas.fingerprintB,
    remoteFingerprint: vectors.callSas.fingerprintA,
    sessionId: vectors.callSas.sessionId,
  }), reverse);
});

test("protocol vector gate is wired into release checks", () => {
  const commandName = "check:protocol-vectors";
  const packageJson = JSON.parse(readFileSync("package.json", "utf8"));
  assert.equal(packageJson.scripts?.[commandName], "node scripts/check-protocol-vectors.js");

  const verify = readFileSync("scripts/verify.js", "utf8");
  const ci = readFileSync(".github/workflows/verify.yml", "utf8");
  const deploy = readFileSync("scripts/deploy.sh", "utf8");

  assert.match(verify, /check:protocol-vectors/);
  assert.match(ci, /npm run check:protocol-vectors/);
  assert.match(deploy, /CHECK_PROTOCOL_VECTORS/);
  assert.match(deploy, /npm run check:protocol-vectors/);
  assert.ok(
    verify.indexOf("check:shared-protocol-conformance") < verify.indexOf(commandName),
    "protocol vectors gate should run after shared protocol conformance in verify",
  );
  assert.ok(
    deploy.indexOf("CHECK_SHARED_PROTOCOL_CONFORMANCE") < deploy.indexOf("CHECK_PROTOCOL_VECTORS"),
    "protocol vectors gate should run after shared protocol conformance in deploy",
  );

  assert.match(readFileSync("docs/IMPLEMENTATION_STATUS.md", "utf8"), /check:protocol-vectors/);
  assert.match(readFileSync("docs/WORK_LOG_2026-05-26.md", "utf8"), /check:protocol-vectors/);
});

test("protocol vector: successful REST envelope fixtures are stable happy-path examples", () => {
  const rest = requireRecord(vectors.restEnvelopes, "restEnvelopes");
  assert.deepEqual(Object.keys(rest).sort(), [
    "attachmentDownloaded",
    "attachmentUploaded",
    "identityDeviceRegistered",
    "identityDevicesList",
    "keysListed",
    "okOnly",
    "sessionCreated",
    "sessionMessages",
    "sessionsList",
    "turnCredentials",
  ]);

  for (const [name, envelope] of Object.entries(rest)) {
    const value = requireRecord(envelope, `restEnvelopes.${name}`);
    assert.equal(value.ok, true, name);
    assertJsonRoundTrip(value);
    assertNoAuthCredentialLeak(value);
  }

  assert.deepEqual(rest.okOnly, restOk());
  assert.deepEqual(rest.attachmentUploaded, restOk({ id: "att_vector_001" }));
  assertSessionShape(requireRecord(rest.sessionCreated, "sessionCreated").session);

  const messages = requireRecord(rest.sessionMessages, "sessionMessages").messages;
  assert.equal(Array.isArray(messages), true);
  assertEncryptedMessageShape((messages as unknown[])[0]);

  const attachment = requireRecord(requireRecord(rest.attachmentDownloaded, "attachmentDownloaded").attachment, "attachment");
  assert.equal(attachment.ciphertext, vectors.attachment.ciphertext);
  assert.equal(attachment.iv, vectors.attachment.iv);

  assertIdentityDevicePublicShape(requireRecord(rest.identityDeviceRegistered, "identityDeviceRegistered").device);
  const identityDevices = requireRecord(rest.identityDevicesList, "identityDevicesList").devices;
  assert.equal(Array.isArray(identityDevices), true);
  assertIdentityDevicePublicShape((identityDevices as unknown[])[0]);
});

test("protocol vector: successful WebSocket server envelope fixtures cover current events", () => {
  const ws = requireRecord(vectors.webSocketServerEnvelopes, "webSocketServerEnvelopes");
  const expectedTypes = [
    "auth_ok",
    "key_exchanged",
    "message",
    "participant_joined",
    "participant_left",
    "pong",
    "presence",
    "rtc_answer",
    "rtc_ice",
    "rtc_media_state",
    "rtc_offer",
    "sender_key",
    "session_destroyed",
    "session_joined",
    "speaking_state",
    "typing",
    "voice_joined",
    "voice_peer_joined",
    "voice_peer_left",
  ];

  const actualTypes = Object.values(ws).map((envelope) => {
    const value = requireRecord(envelope, "webSocket envelope");
    assertJsonRoundTrip(value);
    assertNoAuthCredentialLeak(value);
    assert.notEqual(value.type, "auth_error");
    assert.notEqual(value.type, "session_error");
    return requireString(value.type, "webSocket envelope.type");
  }).sort();

  assert.deepEqual(actualTypes, expectedTypes);
  assertSessionShape(requireRecord(ws.sessionJoined, "sessionJoined").session);
  assertEncryptedMessageShape(requireRecord(ws.message, "message").message);
  assert.equal(requireRecord(ws.senderKey, "senderKey").sender_key_epoch, vectors.senderKeyWrap.senderKeyEpoch);
  assertIdentityDevicePublicShape(
    requireRecord(ws.keyExchanged, "keyExchanged").identity_device,
    vectors.identityDevice.bob,
  );

  const rtcIce = requireRecord(ws.rtcIce, "rtcIce");
  const candidate = requireRecord(rtcIce.candidate, "rtcIce.candidate");
  assert.equal(requireString(candidate.candidate, "candidate.candidate").includes(" typ srflx "), true);
  assert.equal(candidate.sdpMLineIndex, 0);
});
