import { readFileSync } from "node:fs";
import { test } from "node:test";
import assert from "node:assert/strict";

import {
  parseMessagePlaintext,
  serializeAttachmentCiphertextAad,
  serializeMessageCiphertextAad,
  serializeMessagePlaintext,
} from "../mini-app/src/messageEnvelope.ts";
import {
  buildSharedAttachmentCiphertextAadV1,
  buildSharedMessageCiphertextAadV1,
  parseSharedAttachmentCiphertextAad,
  parseSharedMessageCiphertextAad,
  parseSharedMessagePlaintext,
  serializeSharedAttachmentCiphertextAad,
  serializeSharedMessageCiphertextAad,
  serializeSharedMessagePlaintext,
  SHARED_MESSAGE_ENVELOPE_PROTOCOL_CORE_VERSION,
} from "../src/shared/messageEnvelopeProtocolCore.js";

const vectors = JSON.parse(readFileSync("tests/fixtures/protocol-vectors.v1.json", "utf8"));

test("shared message envelope protocol core has an explicit version", () => {
  assert.equal(SHARED_MESSAGE_ENVELOPE_PROTOCOL_CORE_VERSION, 1);
});

test("shared message plaintext envelope matches Mini App and canonical vectors", () => {
  const fixture = vectors.messagePlaintextV1;

  const textPayload = { body: fixture.text.body };
  assert.equal(serializeSharedMessagePlaintext(textPayload), fixture.text.serialized);
  assert.equal(serializeSharedMessagePlaintext(textPayload), serializeMessagePlaintext(textPayload));
  assert.deepEqual(parseSharedMessagePlaintext(fixture.text.serialized), {
    body: fixture.text.body,
    version: 1,
  });
  assert.deepEqual(
    parseSharedMessagePlaintext(fixture.text.serialized),
    parseMessagePlaintext(fixture.text.serialized),
  );

  const attachmentPayload = {
    body: fixture.attachment.body,
    attachment: {
      id: fixture.attachment.id,
      iv: fixture.attachment.iv,
      meta: fixture.attachment.meta,
    },
  };
  assert.equal(serializeSharedMessagePlaintext(attachmentPayload), fixture.attachment.serialized);
  assert.equal(
    serializeSharedMessagePlaintext(attachmentPayload),
    serializeMessagePlaintext(attachmentPayload),
  );
  assert.deepEqual(
    parseSharedMessagePlaintext(fixture.attachment.serialized),
    parseMessagePlaintext(fixture.attachment.serialized),
  );

  const aadBoundAttachmentPayload = {
    body: fixture.attachment.body,
    attachment: {
      ...attachmentPayload.attachment,
      aad_v: 1 as const,
      sender_key_epoch: vectors.senderKeyWrap.senderKeyEpoch,
    },
  };
  assert.equal(
    serializeSharedMessagePlaintext(aadBoundAttachmentPayload),
    serializeMessagePlaintext(aadBoundAttachmentPayload),
  );

  assert.deepEqual(
    parseSharedMessagePlaintext(fixture.legacyJsonSerialized),
    parseMessagePlaintext(fixture.legacyJsonSerialized),
  );
  assert.deepEqual(
    parseSharedMessagePlaintext(fixture.legacyRawSerialized),
    parseMessagePlaintext(fixture.legacyRawSerialized),
  );
});

test("shared message ciphertext AAD matches Mini App and canonical vectors", () => {
  const fixture = vectors.messageCiphertextAadV1;
  const withEpochFixture = vectors.messageCiphertextAadWithEpochV1;

  const aadInput = {
    sessionId: fixture.sessionId,
    messageId: fixture.messageId,
    senderUserId: fixture.senderUserId,
  };
  assert.equal(serializeSharedMessageCiphertextAad(aadInput), fixture.aad);
  assert.equal(serializeSharedMessageCiphertextAad(aadInput), serializeMessageCiphertextAad(aadInput));
  assert.deepEqual(parseSharedMessageCiphertextAad(fixture.aad), {
    v: 1,
    kind: "message-aad",
    session_id: fixture.sessionId,
    message_id: fixture.messageId,
    sender_user_id: fixture.senderUserId,
    plaintext_v: 1,
  });

  const epochInput = {
    session_id: withEpochFixture.sessionId,
    message_id: withEpochFixture.messageId,
    sender_user_id: withEpochFixture.senderUserId,
    sender_key_epoch: withEpochFixture.senderKeyEpoch,
  };
  assert.equal(serializeSharedMessageCiphertextAad(epochInput), withEpochFixture.aad);
  assert.deepEqual(parseSharedMessageCiphertextAad(withEpochFixture.aad), {
    v: 1,
    kind: "message-aad",
    session_id: withEpochFixture.sessionId,
    message_id: withEpochFixture.messageId,
    sender_user_id: withEpochFixture.senderUserId,
    plaintext_v: 1,
    sender_key_epoch: withEpochFixture.senderKeyEpoch,
  });
});

test("shared attachment ciphertext AAD matches Mini App and canonical vectors", () => {
  const fixture = vectors.attachmentCiphertextAadV1;
  const withEpochFixture = vectors.attachmentCiphertextAadWithEpochV1;

  const aadInput = {
    sessionId: fixture.sessionId,
    attachmentId: fixture.attachmentId,
    senderUserId: fixture.senderUserId,
  };
  assert.equal(serializeSharedAttachmentCiphertextAad(aadInput), fixture.aad);
  assert.equal(
    serializeSharedAttachmentCiphertextAad(aadInput),
    serializeAttachmentCiphertextAad(aadInput),
  );
  assert.deepEqual(parseSharedAttachmentCiphertextAad(fixture.aad), {
    v: 1,
    kind: "attachment-aad",
    session_id: fixture.sessionId,
    attachment_id: fixture.attachmentId,
    sender_user_id: fixture.senderUserId,
    attachment_v: 1,
  });

  const epochInput = {
    session_id: withEpochFixture.sessionId,
    attachment_id: withEpochFixture.attachmentId,
    sender_user_id: withEpochFixture.senderUserId,
    sender_key_epoch: withEpochFixture.senderKeyEpoch,
  };
  assert.equal(serializeSharedAttachmentCiphertextAad(epochInput), withEpochFixture.aad);
  assert.deepEqual(parseSharedAttachmentCiphertextAad(withEpochFixture.aad), {
    v: 1,
    kind: "attachment-aad",
    session_id: withEpochFixture.sessionId,
    attachment_id: withEpochFixture.attachmentId,
    sender_user_id: withEpochFixture.senderUserId,
    attachment_v: 1,
    sender_key_epoch: withEpochFixture.senderKeyEpoch,
  });
});

test("shared message envelope parsers reject non-canonical or unsafe AAD", () => {
  const messageAad = vectors.messageCiphertextAadV1.aad;
  const messageAadObject = JSON.parse(messageAad);
  assert.equal(parseSharedMessageCiphertextAad(JSON.stringify({
    kind: "message-aad",
    v: 1,
    session_id: vectors.messageCiphertextAadV1.sessionId,
    message_id: vectors.messageCiphertextAadV1.messageId,
    sender_user_id: vectors.messageCiphertextAadV1.senderUserId,
    plaintext_v: 1,
  })), null);
  assert.equal(parseSharedMessageCiphertextAad(JSON.stringify({ ...messageAadObject, extra: true })), null);
  assert.equal(parseSharedMessageCiphertextAad(JSON.stringify({ ...messageAadObject, plaintext_v: 2 })), null);
  assert.equal(parseSharedMessageCiphertextAad(JSON.stringify({ ...messageAadObject, sender_key_epoch: -1 })), null);
  assert.throws(() => buildSharedMessageCiphertextAadV1({
    sessionId: vectors.messageCiphertextAadV1.sessionId,
    messageId: vectors.messageCiphertextAadV1.messageId,
    senderUserId: 0,
  }));

  const attachmentAadObject = JSON.parse(vectors.attachmentCiphertextAadV1.aad);
  assert.equal(
    parseSharedAttachmentCiphertextAad(JSON.stringify({ ...attachmentAadObject, extra: true })),
    null,
  );
  assert.equal(
    parseSharedAttachmentCiphertextAad(JSON.stringify({ ...attachmentAadObject, attachment_v: 2 })),
    null,
  );
  assert.throws(() => buildSharedAttachmentCiphertextAadV1({
    sessionId: vectors.attachmentCiphertextAadV1.sessionId,
    attachmentId: "",
    senderUserId: vectors.attachmentCiphertextAadV1.senderUserId,
  }));
});

test("shared message envelope protocol core remains public format only", () => {
  const source = readFileSync("src/shared/messageEnvelopeProtocolCore.ts", "utf8");

  assert.doesNotMatch(source, /private[_-]?key|secret|lifecycle[_-]?token|init_data|x-init-data|telegram/i);
  assert.doesNotMatch(source, /fetch|XMLHttpRequest|WebSocket|crypto\.subtle|localStorage|indexedDB/i);
  assert.doesNotMatch(source, /device_lifecycle_auth_tokens|issueLifecycleDeviceToken|createDeviceLifecycleTokenBootstrapRuntimeRouter/i);
});

test("shared message envelope protocol core gate is wired into release checks", () => {
  const packageJson = JSON.parse(readFileSync("package.json", "utf8"));
  assert.equal(
    packageJson.scripts?.["check:shared-message-envelope-protocol-core"],
    "node scripts/check-shared-message-envelope-protocol-core.js",
  );

  assert.match(readFileSync("scripts/verify.js", "utf8"), /check:shared-message-envelope-protocol-core/);
  assert.match(readFileSync(".github/workflows/verify.yml", "utf8"), /npm run check:shared-message-envelope-protocol-core/);
  assert.match(readFileSync("scripts/deploy.sh", "utf8"), /CHECK_SHARED_MESSAGE_ENVELOPE_PROTOCOL_CORE/);
  assert.match(
    readFileSync("docs/SHARED_MESSAGE_ENVELOPE_PROTOCOL_CORE.md", "utf8"),
    /shared_message_envelope_protocol_core_phase_1_gate/,
  );
});
