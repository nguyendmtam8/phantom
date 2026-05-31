import type { AttachmentMeta, MessageBody } from "./api";

export const MESSAGE_PLAINTEXT_VERSION = 1;
export const MESSAGE_PLAINTEXT_KIND = "message";
export const MESSAGE_CIPHERTEXT_AAD_KIND = "message-aad";
export const ATTACHMENT_CIPHERTEXT_AAD_KIND = "attachment-aad";
export const ATTACHMENT_CIPHERTEXT_VERSION = 1;

export interface MessageAttachment {
  id: string;
  iv: string;
  meta: AttachmentMeta;
  aad_v?: typeof ATTACHMENT_CIPHERTEXT_VERSION;
  sender_key_epoch?: number;
}

export interface MessagePlaintextV1 {
  v: typeof MESSAGE_PLAINTEXT_VERSION;
  kind: typeof MESSAGE_PLAINTEXT_KIND;
  body: string;
  attachment?: MessageAttachment;
}

export interface MessageCiphertextAadInput {
  sessionId: string;
  messageId: string;
  senderUserId: number;
  senderKeyEpoch?: number;
}

export interface MessageCiphertextAadV1 {
  v: typeof MESSAGE_PLAINTEXT_VERSION;
  kind: typeof MESSAGE_CIPHERTEXT_AAD_KIND;
  session_id: string;
  message_id: string;
  sender_user_id: number;
  sender_key_epoch?: number;
  plaintext_v: typeof MESSAGE_PLAINTEXT_VERSION;
}

export interface AttachmentCiphertextAadInput {
  sessionId: string;
  attachmentId: string;
  senderUserId: number;
  senderKeyEpoch?: number;
}

export interface AttachmentCiphertextAadV1 {
  v: typeof ATTACHMENT_CIPHERTEXT_VERSION;
  kind: typeof ATTACHMENT_CIPHERTEXT_AAD_KIND;
  session_id: string;
  attachment_id: string;
  sender_user_id: number;
  sender_key_epoch?: number;
  attachment_v: typeof ATTACHMENT_CIPHERTEXT_VERSION;
}

export type ParsedMessagePlaintext = {
  body: string;
  attachment?: MessageAttachment;
  version: typeof MESSAGE_PLAINTEXT_VERSION | "legacy-json" | "legacy-raw";
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === "object" && !Array.isArray(value);
}

function isAttachmentKind(value: unknown): value is AttachmentMeta["kind"] {
  return value === "voice" || value === "file" || value === "image";
}

function optionalString(value: unknown): string | undefined {
  return typeof value === "string" ? value : undefined;
}

function optionalNonNegativeInteger(value: unknown): number | undefined {
  return typeof value === "number" && Number.isSafeInteger(value) && value >= 0
    ? value
    : undefined;
}

function validateOptionalSenderKeyEpoch(value: unknown): number | undefined {
  if (value === undefined) return undefined;
  if (typeof value === "number" && Number.isSafeInteger(value) && value >= 0) return value;
  throw new Error("sender key epoch must be a non-negative safe integer");
}

function normalizeMeta(value: unknown): AttachmentMeta | null {
  if (!isRecord(value) || !isAttachmentKind(value.kind)) return null;

  const meta: AttachmentMeta = { kind: value.kind };
  const name = optionalString(value.name);
  const mime = optionalString(value.mime);
  const size = optionalNonNegativeInteger(value.size);
  const durationMs = optionalNonNegativeInteger(value.duration_ms);

  if (name !== undefined) meta.name = name;
  if (mime !== undefined) meta.mime = mime;
  if (size !== undefined) meta.size = size;
  if (durationMs !== undefined) meta.duration_ms = durationMs;

  return meta;
}

function normalizeAttachment(value: unknown): MessageAttachment | null {
  if (!isRecord(value)) return null;
  if (typeof value.id !== "string" || typeof value.iv !== "string") return null;

  const meta = normalizeMeta(value.meta);
  if (!meta) return null;

  const aadVersion = value.aad_v === ATTACHMENT_CIPHERTEXT_VERSION
    ? ATTACHMENT_CIPHERTEXT_VERSION
    : undefined;
  const senderKeyEpoch = value.sender_key_epoch === undefined
    ? undefined
    : optionalNonNegativeInteger(value.sender_key_epoch);

  const attachment: MessageAttachment = {
    id: value.id,
    iv: value.iv,
    meta,
  };
  if (aadVersion !== undefined) attachment.aad_v = aadVersion;
  if (senderKeyEpoch !== undefined) attachment.sender_key_epoch = senderKeyEpoch;
  return attachment;
}

export function buildMessagePlaintextV1(input: MessageBody): MessagePlaintextV1 {
  if (typeof input.body !== "string") {
    throw new Error("message body must be a string");
  }

  const envelope: MessagePlaintextV1 = {
    v: MESSAGE_PLAINTEXT_VERSION,
    kind: MESSAGE_PLAINTEXT_KIND,
    body: input.body,
  };

  if (input.attachment) {
    const attachment = normalizeAttachment(input.attachment);
    if (!attachment) {
      throw new Error("invalid message attachment envelope");
    }
    envelope.attachment = attachment;
  }

  return envelope;
}

export function serializeMessagePlaintext(input: MessageBody): string {
  return JSON.stringify(buildMessagePlaintextV1(input));
}

export function buildMessageCiphertextAadV1(
  input: MessageCiphertextAadInput,
): MessageCiphertextAadV1 {
  if (!input.sessionId) throw new Error("AAD session id is required");
  if (!input.messageId) throw new Error("AAD message id is required");
  if (!Number.isSafeInteger(input.senderUserId) || input.senderUserId <= 0) {
    throw new Error("AAD sender user id must be a positive safe integer");
  }
  const senderKeyEpoch = validateOptionalSenderKeyEpoch(input.senderKeyEpoch);

  const aad: MessageCiphertextAadV1 = {
    v: MESSAGE_PLAINTEXT_VERSION,
    kind: MESSAGE_CIPHERTEXT_AAD_KIND,
    session_id: input.sessionId,
    message_id: input.messageId,
    sender_user_id: input.senderUserId,
    plaintext_v: MESSAGE_PLAINTEXT_VERSION,
  };
  if (senderKeyEpoch !== undefined) aad.sender_key_epoch = senderKeyEpoch;
  return aad;
}

export function serializeMessageCiphertextAad(input: MessageCiphertextAadInput): string {
  return JSON.stringify(buildMessageCiphertextAadV1(input));
}

export function buildAttachmentCiphertextAadV1(
  input: AttachmentCiphertextAadInput,
): AttachmentCiphertextAadV1 {
  if (!input.sessionId) throw new Error("AAD session id is required");
  if (!input.attachmentId) throw new Error("AAD attachment id is required");
  if (!Number.isSafeInteger(input.senderUserId) || input.senderUserId <= 0) {
    throw new Error("AAD sender user id must be a positive safe integer");
  }
  const senderKeyEpoch = validateOptionalSenderKeyEpoch(input.senderKeyEpoch);

  const aad: AttachmentCiphertextAadV1 = {
    v: ATTACHMENT_CIPHERTEXT_VERSION,
    kind: ATTACHMENT_CIPHERTEXT_AAD_KIND,
    session_id: input.sessionId,
    attachment_id: input.attachmentId,
    sender_user_id: input.senderUserId,
    attachment_v: ATTACHMENT_CIPHERTEXT_VERSION,
  };
  if (senderKeyEpoch !== undefined) aad.sender_key_epoch = senderKeyEpoch;
  return aad;
}

export function serializeAttachmentCiphertextAad(input: AttachmentCiphertextAadInput): string {
  return JSON.stringify(buildAttachmentCiphertextAadV1(input));
}

export function generateAttachmentId(): string {
  const random = new Uint8Array(8);
  crypto.getRandomValues(random);
  const hex = Array.from(random, (b) => b.toString(16).padStart(2, "0")).join("");
  return `att_${Date.now().toString(36)}_${hex}`;
}

export function parseMessagePlaintext(plaintext: string): ParsedMessagePlaintext {
  try {
    const parsed = JSON.parse(plaintext);
    if (isRecord(parsed) && typeof parsed.body === "string") {
      const attachment = normalizeAttachment(parsed.attachment);
      const body = parsed.body;

      if (
        parsed.v === MESSAGE_PLAINTEXT_VERSION
        && parsed.kind === MESSAGE_PLAINTEXT_KIND
      ) {
        return attachment
          ? { body, attachment, version: MESSAGE_PLAINTEXT_VERSION }
          : { body, version: MESSAGE_PLAINTEXT_VERSION };
      }

      return attachment
        ? { body, attachment, version: "legacy-json" }
        : { body, version: "legacy-json" };
    }
  } catch {
    // Legacy raw-text message. Keep the one-version fallback.
  }

  return { body: plaintext, version: "legacy-raw" };
}
