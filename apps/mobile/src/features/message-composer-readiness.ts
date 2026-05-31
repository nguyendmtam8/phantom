export type MessageComposerReadinessAction =
  | "prepare_composer"
  | "stage_encrypted_draft"
  | "stage_peer_message"
  | "show_peer_typing"
  | "clear_peer_typing"
  | "prepare_attachment_placeholder"
  | "reset"
  | {
    type: "update_draft";
    value: string;
  }
  | {
    type: "prepare_attachment_placeholder";
    kind?: NativeMessageAttachmentKind;
    name?: string;
    mime?: string;
    size?: number;
    durationMs?: number;
    body?: string;
  }
  | {
    type: "stage_peer_message";
    body?: string;
    displayName?: string;
    senderUserId?: number;
  };

export type NativeMessageAttachmentKind = "voice" | "file" | "image";

export type NativeAttachmentMetaPreview = {
  kind: NativeMessageAttachmentKind;
  name?: string;
  mime?: string;
  size?: number;
  duration_ms?: number;
};

export type NativeMessageAttachmentPreview = {
  id: string;
  iv: string;
  meta: NativeAttachmentMetaPreview;
  aad_v: 1;
  sender_key_epoch?: number;
};

export type NativeMessageDraftPreviewInput = {
  body: string;
  sessionId?: string;
  messageId?: string;
  senderUserId?: number;
  senderKeyEpoch?: number;
  attachment?: NativeMessageAttachmentPreview;
};

export type NativeMessagePlaintextEnvelopePreview = {
  v: 1;
  kind: "message";
  body: string;
  attachment?: NativeMessageAttachmentPreview;
};

export type NativeMessageCiphertextAadPreview = {
  v: 1;
  kind: "message-aad";
  session_id: string;
  message_id: string;
  sender_user_id: number;
  plaintext_v: 1;
  sender_key_epoch?: number;
};

export type NativeAttachmentCiphertextAadPreview = {
  v: 1;
  kind: "attachment-aad";
  session_id: string;
  attachment_id: string;
  sender_user_id: number;
  attachment_v: 1;
  sender_key_epoch?: number;
};

export type NativeMessageDraftPreview = {
  version: "native-message-draft-v1";
  messagePlaintextEnvelope: NativeMessagePlaintextEnvelopePreview;
  serializedPlaintextEnvelope: string;
  messageCiphertextAad: NativeMessageCiphertextAadPreview;
  serializedCiphertextAad: string;
  localOnlyDispatchBlockedReason: "message_transport_disabled";
  messageTransportEnabled: false;
  networkEnabled: false;
  plaintextPersisted: false;
};

export type NativeLocalChatMessagePreview = {
  version: "native-local-chat-message-v1";
  id: string;
  session_id: string;
  from_user_id: number;
  from_display_name: string;
  ciphertext: "local_ciphertext_ref_pending";
  nonce: string;
  sender_key_epoch?: number;
  timestamp: number;
  _decrypted: string;
  _attachment?: NativeMessageAttachmentPreview;
  _decryptFailed: false;
  serializedMessagePlaintext: string;
  serializedMessageCiphertextAad: string;
  localOnlyDispatchBlockedReason: "message_transport_disabled";
  deliveryState: "blocked_until_transport";
  messageTransportEnabled: false;
  networkEnabled: false;
  plaintextPersisted: false;
};

export type NativeAttachmentPlaceholderPreviewInput = {
  kind?: NativeMessageAttachmentKind;
  name?: string;
  mime?: string;
  size?: number;
  durationMs?: number;
  body?: string;
  sessionId?: string;
  messageId?: string;
  attachmentId?: string;
  attachmentIv?: string;
  senderUserId?: number;
  senderKeyEpoch?: number;
};

export type NativeAttachmentUploadPayloadPreview = {
  id: string;
  ciphertext: "local_ciphertext_ref_pending";
  iv: string;
};

export type NativeAttachmentPlaceholderPreview = {
  version: "native-attachment-placeholder-v1";
  attachment: NativeMessageAttachmentPreview;
  messageDraftPreview: NativeMessageDraftPreview;
  attachmentCiphertextAad: NativeAttachmentCiphertextAadPreview;
  serializedAttachmentCiphertextAad: string;
  uploadPath: string;
  uploadPayloadPreview: NativeAttachmentUploadPayloadPreview;
  localOnlyUploadBlockedReason: "attachment_upload_disabled";
  attachmentUploadEnabled: false;
  networkEnabled: false;
  plaintextPersisted: false;
};

export type NativeLocalChatMessagePreviewInput = {
  draftPreview: NativeMessageDraftPreview;
  sequence?: number;
  displayName?: string;
  timestamp?: number;
};

export type NativeSendBlockerPreviewInput = {
  highSecurity?: boolean;
  recipientName?: string;
  peerDeviceRef?: string;
};

export type NativeSendBlockerPreviewRow = {
  code: string;
  title: string;
  detail: string;
  peer: string;
  deviceRef: string;
};

export type NativeSendBlockerPreview = {
  version: "native-send-blocker-preview-v1";
  title: "SEND BLOCKED BY IDENTITY CHECK";
  actionLabel: "OPEN VERIFICATION PREVIEW";
  rows: readonly NativeSendBlockerPreviewRow[];
  canSend: false;
  trustWriteEnabled: false;
  warningResolutionEnabled: false;
  messageTransportEnabled: false;
  networkEnabled: false;
};

export type MessageComposerReadinessState = {
  composerReady: boolean;
  encryptedDraftPreview: string;
  stagedEncryptedDrafts: number;
  lastDraftPreview: NativeMessageDraftPreview | null;
  localMessages: readonly NativeLocalChatMessagePreview[];
  peerTypingName: string | null;
  attachmentPlaceholderReady: boolean;
  lastAttachmentPreview: NativeAttachmentPlaceholderPreview | null;
  sendBlockedReasons: readonly string[];
  messageTransportEnabled: false;
  attachmentUploadEnabled: false;
  networkEnabled: false;
  plaintextPersisted: false;
};

export const initialMessageComposerReadinessState: MessageComposerReadinessState = Object.freeze({
  composerReady: false,
  encryptedDraftPreview: "",
  stagedEncryptedDrafts: 0,
  lastDraftPreview: null,
  localMessages: Object.freeze([]),
  peerTypingName: null,
  attachmentPlaceholderReady: false,
  lastAttachmentPreview: null,
  sendBlockedReasons: Object.freeze([
    "native_registration_required",
    "recipient_trust_required",
    "message_transport_disabled",
  ]),
  messageTransportEnabled: false,
  attachmentUploadEnabled: false,
  networkEnabled: false,
  plaintextPersisted: false,
});

export function reduceMessageComposerReadinessState(
  state: MessageComposerReadinessState,
  action: MessageComposerReadinessAction,
): MessageComposerReadinessState {
  if (action === "reset") {
    return initialMessageComposerReadinessState;
  }

  if (action === "prepare_composer") {
    return {
      ...state,
      composerReady: true,
    };
  }

  if (typeof action === "object" && action.type === "update_draft" && state.composerReady) {
    return {
      ...state,
      encryptedDraftPreview: action.value.slice(0, 512),
    };
  }

  if (action === "show_peer_typing" && state.composerReady) {
    return {
      ...state,
      peerTypingName: "Liza",
    };
  }

  if (action === "clear_peer_typing") {
    return {
      ...state,
      peerTypingName: null,
    };
  }

  if (
    (action === "stage_peer_message"
      || (typeof action === "object" && action.type === "stage_peer_message"))
    && state.composerReady
  ) {
    const input: {
      body?: string;
      displayName?: string;
      senderUserId?: number;
    } = typeof action === "object" ? action : {};
    const nextSequence = state.localMessages.length + 1;
    const draftPreview = buildNativeMessageDraftPreview({
      body: typeof input.body === "string" && input.body.trim().length > 0
        ? input.body
        : "I see the local encrypted preview. Verification is still required.",
      messageId: `local_peer_message_ref_${nextSequence}`,
      senderUserId: Number.isSafeInteger(input.senderUserId) && input.senderUserId && input.senderUserId > 1
        ? input.senderUserId
        : 2,
    });
    const localMessage = buildNativeLocalChatMessagePreview({
      draftPreview,
      sequence: nextSequence,
      displayName: input.displayName || "Liza",
    });

    return {
      ...state,
      lastDraftPreview: draftPreview,
      localMessages: Object.freeze([...state.localMessages, localMessage]),
      peerTypingName: null,
    };
  }

  if (action === "stage_encrypted_draft" && state.composerReady && state.encryptedDraftPreview.trim().length > 0) {
    const nextSequence = state.localMessages.length + 1;
    const draftPreview = buildNativeMessageDraftPreview({
      body: state.encryptedDraftPreview,
      messageId: `local_message_ref_${nextSequence}`,
    });
    const localMessage = buildNativeLocalChatMessagePreview({
      draftPreview,
      sequence: nextSequence,
    });

    return {
      ...state,
      encryptedDraftPreview: "",
      stagedEncryptedDrafts: state.stagedEncryptedDrafts + 1,
      lastDraftPreview: draftPreview,
      localMessages: Object.freeze([...state.localMessages, localMessage]),
    };
  }

  if (
    (action === "prepare_attachment_placeholder"
      || (typeof action === "object" && action.type === "prepare_attachment_placeholder"))
    && state.composerReady
  ) {
    const input = typeof action === "object" ? action : {};
    const nextSequence = state.localMessages.length + 1;
    const attachmentPreview = buildNativeAttachmentPlaceholderPreview({
      ...input,
      messageId: `local_message_ref_${nextSequence}`,
      attachmentId: `local_attachment_ref_${nextSequence}`,
      attachmentIv: `local_attachment_iv_${nextSequence}`,
    });
    const localMessage = buildNativeLocalChatMessagePreview({
      draftPreview: attachmentPreview.messageDraftPreview,
      sequence: nextSequence,
    });

    return {
      ...state,
      attachmentPlaceholderReady: true,
      lastAttachmentPreview: attachmentPreview,
      lastDraftPreview: attachmentPreview.messageDraftPreview,
      localMessages: Object.freeze([...state.localMessages, localMessage]),
    };
  }

  return state;
}

export function messageComposerReadinessSummary(state: MessageComposerReadinessState): string {
  if (!state.composerReady) {
    return "Composer readiness preview is not prepared.";
  }

  return `${state.stagedEncryptedDrafts} local encrypted drafts staged; message and attachment envelopes, send, and attachment upload remain blocked.`;
}

export function buildNativeSendBlockerPreview(
  state: MessageComposerReadinessState,
  input: NativeSendBlockerPreviewInput = {},
): NativeSendBlockerPreview {
  const codes = new Set<string>(state.sendBlockedReasons);
  if (input.highSecurity) {
    codes.add("verified_required");
  }

  const peer = input.recipientName || "Liza";
  const deviceRef = input.peerDeviceRef || "local_peer_device_ref_pending";
  const rows = Array.from(codes).map((code) => Object.freeze({
    code,
    title: sendBlockerTitle(code),
    detail: sendBlockerDetail(code),
    peer,
    deviceRef,
  }));

  return Object.freeze({
    version: "native-send-blocker-preview-v1",
    title: "SEND BLOCKED BY IDENTITY CHECK",
    actionLabel: "OPEN VERIFICATION PREVIEW",
    rows: Object.freeze(rows),
    canSend: false,
    trustWriteEnabled: false,
    warningResolutionEnabled: false,
    messageTransportEnabled: false,
    networkEnabled: false,
  });
}

export function buildNativeMessageDraftPreview(
  input: NativeMessageDraftPreviewInput,
): NativeMessageDraftPreview {
  const body = typeof input.body === "string" ? input.body.slice(0, 512) : "";
  const sessionId = input.sessionId || "local_session_ref_pending";
  const messageId = input.messageId || "local_message_ref_pending";
  const senderUserId = Number.isSafeInteger(input.senderUserId) && input.senderUserId > 0
    ? input.senderUserId
    : 1;
  const senderKeyEpoch = Number.isSafeInteger(input.senderKeyEpoch) && input.senderKeyEpoch >= 0
    ? input.senderKeyEpoch
    : undefined;

  const messagePlaintextEnvelope: NativeMessagePlaintextEnvelopePreview = {
    v: 1,
    kind: "message",
    body,
  };
  if (input.attachment) {
    messagePlaintextEnvelope.attachment = input.attachment;
  }

  const messageCiphertextAad: NativeMessageCiphertextAadPreview = {
    v: 1,
    kind: "message-aad",
    session_id: sessionId,
    message_id: messageId,
    sender_user_id: senderUserId,
    plaintext_v: 1,
  };
  if (senderKeyEpoch !== undefined) {
    messageCiphertextAad.sender_key_epoch = senderKeyEpoch;
  }

  return Object.freeze({
    version: "native-message-draft-v1",
    messagePlaintextEnvelope: Object.freeze(messagePlaintextEnvelope),
    serializedPlaintextEnvelope: JSON.stringify(messagePlaintextEnvelope),
    messageCiphertextAad: Object.freeze(messageCiphertextAad),
    serializedCiphertextAad: JSON.stringify(messageCiphertextAad),
    localOnlyDispatchBlockedReason: "message_transport_disabled",
    messageTransportEnabled: false,
    networkEnabled: false,
    plaintextPersisted: false,
  });
}

export function buildNativeLocalChatMessagePreview(
  input: NativeLocalChatMessagePreviewInput,
): NativeLocalChatMessagePreview {
  const sequence = Number.isSafeInteger(input.sequence) && input.sequence && input.sequence > 0
    ? input.sequence
    : 1;
  const aad = input.draftPreview.messageCiphertextAad;
  const timestamp = Number.isSafeInteger(input.timestamp) && input.timestamp && input.timestamp > 0
    ? input.timestamp
    : 1_800_000_000 + sequence;

  const message: NativeLocalChatMessagePreview = {
    version: "native-local-chat-message-v1",
    id: aad.message_id,
    session_id: aad.session_id,
    from_user_id: aad.sender_user_id,
    from_display_name: input.displayName || "You",
    ciphertext: "local_ciphertext_ref_pending",
    nonce: `local_message_nonce_ref_${sequence}`,
    timestamp,
    _decrypted: input.draftPreview.messagePlaintextEnvelope.body,
    _decryptFailed: false,
    serializedMessagePlaintext: input.draftPreview.serializedPlaintextEnvelope,
    serializedMessageCiphertextAad: input.draftPreview.serializedCiphertextAad,
    localOnlyDispatchBlockedReason: "message_transport_disabled",
    deliveryState: "blocked_until_transport",
    messageTransportEnabled: false,
    networkEnabled: false,
    plaintextPersisted: false,
  };

  if (aad.sender_key_epoch !== undefined) {
    message.sender_key_epoch = aad.sender_key_epoch;
  }
  if (input.draftPreview.messagePlaintextEnvelope.attachment) {
    message._attachment = input.draftPreview.messagePlaintextEnvelope.attachment;
  }

  return Object.freeze(message);
}

export function buildNativeAttachmentPlaceholderPreview(
  input: NativeAttachmentPlaceholderPreviewInput = {},
): NativeAttachmentPlaceholderPreview {
  const kind = isNativeMessageAttachmentKind(input.kind) ? input.kind : "file";
  const sessionId = input.sessionId || "local_session_ref_pending";
  const messageId = input.messageId || "local_message_ref_pending";
  const attachmentId = input.attachmentId || "local_attachment_ref_pending";
  const attachmentIv = input.attachmentIv || "local_attachment_iv_pending";
  const senderUserId = Number.isSafeInteger(input.senderUserId) && input.senderUserId > 0
    ? input.senderUserId
    : 1;
  const senderKeyEpoch = Number.isSafeInteger(input.senderKeyEpoch) && input.senderKeyEpoch >= 0
    ? input.senderKeyEpoch
    : undefined;

  const attachment: NativeMessageAttachmentPreview = {
    id: attachmentId,
    iv: attachmentIv,
    meta: buildNativeAttachmentMetaPreview({
      kind,
      name: input.name,
      mime: input.mime,
      size: input.size,
      durationMs: input.durationMs,
    }),
    aad_v: 1,
  };
  if (senderKeyEpoch !== undefined) {
    attachment.sender_key_epoch = senderKeyEpoch;
  }

  const messageDraftPreview = buildNativeMessageDraftPreview({
    body: typeof input.body === "string" ? input.body : "",
    sessionId,
    messageId,
    senderUserId,
    senderKeyEpoch,
    attachment,
  });

  const attachmentCiphertextAad: NativeAttachmentCiphertextAadPreview = {
    v: 1,
    kind: "attachment-aad",
    session_id: sessionId,
    attachment_id: attachmentId,
    sender_user_id: senderUserId,
    attachment_v: 1,
  };
  if (senderKeyEpoch !== undefined) {
    attachmentCiphertextAad.sender_key_epoch = senderKeyEpoch;
  }

  return Object.freeze({
    version: "native-attachment-placeholder-v1",
    attachment: Object.freeze(attachment),
    messageDraftPreview,
    attachmentCiphertextAad: Object.freeze(attachmentCiphertextAad),
    serializedAttachmentCiphertextAad: JSON.stringify(attachmentCiphertextAad),
    uploadPath: `POST /api/sessions/${sessionId}/attachments`,
    uploadPayloadPreview: Object.freeze({
      id: attachmentId,
      ciphertext: "local_ciphertext_ref_pending",
      iv: attachmentIv,
    }),
    localOnlyUploadBlockedReason: "attachment_upload_disabled",
    attachmentUploadEnabled: false,
    networkEnabled: false,
    plaintextPersisted: false,
  });
}

function sendBlockerTitle(code: string): string {
  if (code === "native_registration_required") return "Native registration required";
  if (code === "recipient_trust_required") return "Recipient device verification required";
  if (code === "message_transport_disabled") return "Message transport disabled";
  if (code === "verified_required") return "Verified-required session";
  return code;
}

function sendBlockerDetail(code: string): string {
  if (code === "native_registration_required") {
    return "App-owned native identity must be registered before real sends are allowed.";
  }
  if (code === "recipient_trust_required") {
    return "Open verification and compare the recipient safety number before trust can be stored.";
  }
  if (code === "message_transport_disabled") {
    return "REST/WebSocket message transport stays closed until native auth gates pass.";
  }
  if (code === "verified_required") {
    return "This session blocks sending until every peer device is explicitly verified.";
  }
  return "Send remains blocked by a local safety gate.";
}

function isNativeMessageAttachmentKind(value: unknown): value is NativeMessageAttachmentKind {
  return value === "voice" || value === "file" || value === "image";
}

function buildNativeAttachmentMetaPreview(input: {
  kind: NativeMessageAttachmentKind;
  name?: string;
  mime?: string;
  size?: number;
  durationMs?: number;
}): NativeAttachmentMetaPreview {
  const meta: NativeAttachmentMetaPreview = {
    kind: input.kind,
  };

  const fallback = defaultAttachmentMeta(input.kind);
  meta.name = typeof input.name === "string" && input.name.length > 0 ? input.name : fallback.name;
  meta.mime = typeof input.mime === "string" && input.mime.length > 0 ? input.mime : fallback.mime;

  if (Number.isSafeInteger(input.size) && input.size >= 0) {
    meta.size = input.size;
  } else if (fallback.size !== undefined) {
    meta.size = fallback.size;
  }

  if (Number.isSafeInteger(input.durationMs) && input.durationMs >= 0) {
    meta.duration_ms = input.durationMs;
  } else if (fallback.duration_ms !== undefined) {
    meta.duration_ms = fallback.duration_ms;
  }

  return Object.freeze(meta);
}

function defaultAttachmentMeta(kind: NativeMessageAttachmentKind): {
  name: string;
  mime: string;
  size?: number;
  duration_ms?: number;
} {
  if (kind === "image") {
    return {
      name: "local-image-placeholder.jpg",
      mime: "image/jpeg",
      size: 0,
    };
  }

  if (kind === "voice") {
    return {
      name: "local-voice-placeholder.webm",
      mime: "audio/webm",
      size: 0,
      duration_ms: 0,
    };
  }

  return {
    name: "local-file-placeholder.bin",
    mime: "application/octet-stream",
    size: 0,
  };
}
