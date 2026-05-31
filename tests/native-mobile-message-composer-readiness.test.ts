import assert from "node:assert/strict";
import { test } from "node:test";

import {
  buildNativeAttachmentPlaceholderPreview,
  buildNativeLocalChatMessagePreview,
  buildNativeMessageDraftPreview,
  buildNativeSendBlockerPreview,
  initialMessageComposerReadinessState,
  messageComposerReadinessSummary,
  reduceMessageComposerReadinessState,
} from "../apps/mobile/src/features/message-composer-readiness.js";
import {
  serializeSharedAttachmentCiphertextAad,
  serializeSharedMessageCiphertextAad,
  serializeSharedMessagePlaintext,
} from "../src/shared/messageEnvelopeProtocolCore.js";

test("native mobile message composer readiness starts blocked and local-only", () => {
  assert.equal(initialMessageComposerReadinessState.composerReady, false);
  assert.equal(initialMessageComposerReadinessState.messageTransportEnabled, false);
  assert.equal(initialMessageComposerReadinessState.attachmentUploadEnabled, false);
  assert.equal(initialMessageComposerReadinessState.networkEnabled, false);
  assert.equal(initialMessageComposerReadinessState.plaintextPersisted, false);
  assert.equal(initialMessageComposerReadinessState.peerTypingName, null);
  assert.deepEqual(
    initialMessageComposerReadinessState.sendBlockedReasons,
    ["native_registration_required", "recipient_trust_required", "message_transport_disabled"],
  );
});

test("native mobile message composer readiness prepares local composer only", () => {
  const prepared = reduceMessageComposerReadinessState(initialMessageComposerReadinessState, "prepare_composer");

  assert.equal(prepared.composerReady, true);
  assert.equal(prepared.messageTransportEnabled, false);
  assert.equal(prepared.networkEnabled, false);
  assert.match(messageComposerReadinessSummary(prepared), /message and attachment envelopes, send, and attachment upload remain blocked/);
});

test("native mobile send blocker preview mirrors identity blocker shape without enabling trust", () => {
  const preview = buildNativeSendBlockerPreview(initialMessageComposerReadinessState, {
    highSecurity: true,
    recipientName: "Liza",
    peerDeviceRef: "dev_liza_local",
  });

  assert.equal(preview.title, "SEND BLOCKED BY IDENTITY CHECK");
  assert.equal(preview.actionLabel, "OPEN VERIFICATION PREVIEW");
  assert.equal(preview.canSend, false);
  assert.equal(preview.trustWriteEnabled, false);
  assert.equal(preview.warningResolutionEnabled, false);
  assert.equal(preview.messageTransportEnabled, false);
  assert.equal(preview.networkEnabled, false);
  assert.deepEqual(
    preview.rows.map((row) => row.code),
    [
      "native_registration_required",
      "recipient_trust_required",
      "message_transport_disabled",
      "verified_required",
    ],
  );
  assert.equal(preview.rows[0]?.peer, "Liza");
  assert.equal(preview.rows[0]?.deviceRef, "dev_liza_local");
});

test("native mobile message composer readiness ignores draft updates before prepare", () => {
  const updated = reduceMessageComposerReadinessState(initialMessageComposerReadinessState, {
    type: "update_draft",
    value: "not ready",
  });

  assert.equal(updated, initialMessageComposerReadinessState);
});

test("native mobile message composer readiness stages encrypted draft locally", () => {
  const prepared = reduceMessageComposerReadinessState(initialMessageComposerReadinessState, "prepare_composer");
  const drafted = reduceMessageComposerReadinessState(prepared, {
    type: "update_draft",
    value: "local draft preview",
  });
  const staged = reduceMessageComposerReadinessState(drafted, "stage_encrypted_draft");

  assert.equal(staged.stagedEncryptedDrafts, 1);
  assert.equal(staged.encryptedDraftPreview, "");
  assert.equal(staged.lastDraftPreview?.messagePlaintextEnvelope.kind, "message");
  assert.equal(staged.lastDraftPreview?.messageCiphertextAad.kind, "message-aad");
  assert.equal(staged.lastDraftPreview?.localOnlyDispatchBlockedReason, "message_transport_disabled");
  assert.equal(staged.localMessages.length, 1);
  assert.equal(staged.localMessages[0]?.id, "local_message_ref_1");
  assert.equal(staged.localMessages[0]?._decrypted, "local draft preview");
  assert.equal(staged.localMessages[0]?.deliveryState, "blocked_until_transport");
  assert.equal(staged.messageTransportEnabled, false);
  assert.equal(staged.plaintextPersisted, false);
});

test("native mobile message composer readiness prepares attachment placeholder without upload", () => {
  const prepared = reduceMessageComposerReadinessState(initialMessageComposerReadinessState, "prepare_composer");
  const attachment = reduceMessageComposerReadinessState(prepared, "prepare_attachment_placeholder");

  assert.equal(attachment.attachmentPlaceholderReady, true);
  assert.equal(attachment.lastAttachmentPreview?.attachment.meta.kind, "file");
  assert.equal(attachment.lastAttachmentPreview?.attachmentUploadEnabled, false);
  assert.equal(attachment.lastAttachmentPreview?.uploadPath, "POST /api/sessions/local_session_ref_pending/attachments");
  assert.equal(attachment.lastDraftPreview?.messagePlaintextEnvelope.attachment?.id, "local_attachment_ref_1");
  assert.equal(attachment.localMessages.length, 1);
  assert.equal(attachment.localMessages[0]?._attachment?.id, "local_attachment_ref_1");
  assert.equal(attachment.localMessages[0]?.deliveryState, "blocked_until_transport");
  assert.equal(attachment.attachmentUploadEnabled, false);
  assert.equal(attachment.networkEnabled, false);
});

test("native mobile message composer stages peer typing and incoming preview locally", () => {
  const prepared = reduceMessageComposerReadinessState(initialMessageComposerReadinessState, "prepare_composer");
  const typing = reduceMessageComposerReadinessState(prepared, "show_peer_typing");
  const received = reduceMessageComposerReadinessState(typing, {
    type: "stage_peer_message",
    body: "peer local preview",
    displayName: "Liza",
    senderUserId: 2,
  });

  assert.equal(typing.peerTypingName, "Liza");
  assert.equal(received.peerTypingName, null);
  assert.equal(received.localMessages.length, 1);
  assert.equal(received.localMessages[0]?.id, "local_peer_message_ref_1");
  assert.equal(received.localMessages[0]?.from_user_id, 2);
  assert.equal(received.localMessages[0]?.from_display_name, "Liza");
  assert.equal(received.localMessages[0]?._decrypted, "peer local preview");
  assert.equal(received.localMessages[0]?.deliveryState, "blocked_until_transport");
  assert.equal(received.localMessages[0]?.messageTransportEnabled, false);
  assert.equal(received.localMessages[0]?.networkEnabled, false);
  assert.equal(received.localMessages[0]?.plaintextPersisted, false);
  assert.equal(received.messageTransportEnabled, false);
  assert.equal(received.networkEnabled, false);
});

test("native mobile message composer builds shared message envelope and AAD preview without transport", () => {
  const preview = buildNativeMessageDraftPreview({
    body: "hello from native preview",
    sessionId: "sess_local",
    messageId: "msg_local",
    senderUserId: 42,
    senderKeyEpoch: 3,
  });

  assert.equal(
    preview.serializedPlaintextEnvelope,
    serializeSharedMessagePlaintext({ body: "hello from native preview" }),
  );
  assert.equal(
    preview.serializedCiphertextAad,
    serializeSharedMessageCiphertextAad({
      sessionId: "sess_local",
      messageId: "msg_local",
      senderUserId: 42,
      senderKeyEpoch: 3,
    }),
  );
  assert.equal(preview.messageTransportEnabled, false);
  assert.equal(preview.networkEnabled, false);
  assert.equal(preview.plaintextPersisted, false);
});

test("native mobile local chat row mirrors Mini App decrypted message shape without transport", () => {
  const draftPreview = buildNativeMessageDraftPreview({
    body: "local row body",
    sessionId: "sess_local",
    messageId: "msg_local",
    senderUserId: 42,
    senderKeyEpoch: 3,
  });
  const row = buildNativeLocalChatMessagePreview({
    draftPreview,
    sequence: 7,
    displayName: "Alice",
    timestamp: 1_800_000_123,
  });

  assert.equal(row.id, "msg_local");
  assert.equal(row.session_id, "sess_local");
  assert.equal(row.from_user_id, 42);
  assert.equal(row.from_display_name, "Alice");
  assert.equal(row.sender_key_epoch, 3);
  assert.equal(row.timestamp, 1_800_000_123);
  assert.equal(row._decrypted, "local row body");
  assert.equal(row._decryptFailed, false);
  assert.equal(row.ciphertext, "local_ciphertext_ref_pending");
  assert.equal(row.nonce, "local_message_nonce_ref_7");
  assert.equal(row.serializedMessagePlaintext, draftPreview.serializedPlaintextEnvelope);
  assert.equal(row.serializedMessageCiphertextAad, draftPreview.serializedCiphertextAad);
  assert.equal(row.deliveryState, "blocked_until_transport");
  assert.equal(row.messageTransportEnabled, false);
  assert.equal(row.networkEnabled, false);
  assert.equal(row.plaintextPersisted, false);
});

test("native mobile attachment placeholder builds shared attachment AAD and message envelope", () => {
  const preview = buildNativeAttachmentPlaceholderPreview({
    kind: "image",
    name: "receipt.jpg",
    mime: "image/jpeg",
    size: 2048,
    body: "image note",
    sessionId: "sess_local",
    messageId: "msg_local",
    attachmentId: "att_local",
    attachmentIv: "iv_local",
    senderUserId: 42,
    senderKeyEpoch: 3,
  });

  assert.equal(
    preview.messageDraftPreview.serializedPlaintextEnvelope,
    serializeSharedMessagePlaintext({
      body: "image note",
      attachment: preview.attachment,
    }),
  );
  assert.equal(
    preview.messageDraftPreview.serializedCiphertextAad,
    serializeSharedMessageCiphertextAad({
      sessionId: "sess_local",
      messageId: "msg_local",
      senderUserId: 42,
      senderKeyEpoch: 3,
    }),
  );
  assert.equal(
    preview.serializedAttachmentCiphertextAad,
    serializeSharedAttachmentCiphertextAad({
      sessionId: "sess_local",
      attachmentId: "att_local",
      senderUserId: 42,
      senderKeyEpoch: 3,
    }),
  );
  assert.deepEqual(preview.uploadPayloadPreview, {
    id: "att_local",
    ciphertext: "local_ciphertext_ref_pending",
    iv: "iv_local",
  });
  assert.equal(preview.attachmentUploadEnabled, false);
  assert.equal(preview.networkEnabled, false);
  assert.equal(preview.plaintextPersisted, false);
});
