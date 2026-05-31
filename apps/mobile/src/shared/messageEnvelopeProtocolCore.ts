export const SHARED_MESSAGE_ENVELOPE_PROTOCOL_CORE_VERSION = 1;

export const SHARED_MESSAGE_PLAINTEXT_VERSION = 1;
export const SHARED_MESSAGE_PLAINTEXT_KIND = "message";
export const SHARED_MESSAGE_CIPHERTEXT_AAD_KIND = "message-aad";
export const SHARED_ATTACHMENT_CIPHERTEXT_VERSION = 1;
export const SHARED_ATTACHMENT_CIPHERTEXT_AAD_KIND = "attachment-aad";

export type SharedMessageAttachmentKind = "voice" | "file" | "image";

export interface SharedAttachmentMeta {
  kind: SharedMessageAttachmentKind;
  name?: string;
  mime?: string;
  size?: number;
  duration_ms?: number;
}

export interface SharedMessageAttachment {
  id: string;
  iv: string;
  meta: SharedAttachmentMeta;
  aad_v?: typeof SHARED_ATTACHMENT_CIPHERTEXT_VERSION;
  sender_key_epoch?: number;
}

export interface SharedMessageBody {
  body: string;
  attachment?: SharedMessageAttachment;
}

export interface SharedMessagePlaintextV1 {
  v: typeof SHARED_MESSAGE_PLAINTEXT_VERSION;
  kind: typeof SHARED_MESSAGE_PLAINTEXT_KIND;
  body: string;
  attachment?: SharedMessageAttachment;
}

export interface SharedMessageCiphertextAadInput {
  sessionId?: string;
  session_id?: string;
  messageId?: string;
  message_id?: string;
  senderUserId?: number;
  sender_user_id?: number;
  senderKeyEpoch?: number;
  sender_key_epoch?: number;
}

export interface SharedMessageCiphertextAadV1 {
  v: typeof SHARED_MESSAGE_PLAINTEXT_VERSION;
  kind: typeof SHARED_MESSAGE_CIPHERTEXT_AAD_KIND;
  session_id: string;
  message_id: string;
  sender_user_id: number;
  plaintext_v: typeof SHARED_MESSAGE_PLAINTEXT_VERSION;
  sender_key_epoch?: number;
}

export interface SharedAttachmentCiphertextAadInput {
  sessionId?: string;
  session_id?: string;
  attachmentId?: string;
  attachment_id?: string;
  senderUserId?: number;
  sender_user_id?: number;
  senderKeyEpoch?: number;
  sender_key_epoch?: number;
}

export interface SharedAttachmentCiphertextAadV1 {
  v: typeof SHARED_ATTACHMENT_CIPHERTEXT_VERSION;
  kind: typeof SHARED_ATTACHMENT_CIPHERTEXT_AAD_KIND;
  session_id: string;
  attachment_id: string;
  sender_user_id: number;
  attachment_v: typeof SHARED_ATTACHMENT_CIPHERTEXT_VERSION;
  sender_key_epoch?: number;
}

export type SharedParsedMessagePlaintext = {
  body: string;
  attachment?: SharedMessageAttachment;
  version: typeof SHARED_MESSAGE_PLAINTEXT_VERSION | "legacy-json" | "legacy-raw";
};

const MESSAGE_AAD_FIELDS = new Set([
  "v",
  "kind",
  "session_id",
  "message_id",
  "sender_user_id",
  "plaintext_v",
  "sender_key_epoch",
]);

const ATTACHMENT_AAD_FIELDS = new Set([
  "v",
  "kind",
  "session_id",
  "attachment_id",
  "sender_user_id",
  "attachment_v",
  "sender_key_epoch",
]);

function isRecord(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === "object" && !Array.isArray(value);
}

function isAttachmentKind(value: unknown): value is SharedMessageAttachmentKind {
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

function requireNonEmptyString(value: unknown, label: string): string {
  if (typeof value !== "string" || value.length === 0) {
    throw new Error(`${label} is required`);
  }
  return value;
}

function requirePositiveSafeInteger(value: unknown, label: string): number {
  if (!Number.isSafeInteger(value) || typeof value !== "number" || value <= 0) {
    throw new Error(`${label} must be a positive safe integer`);
  }
  return value;
}

function validateOptionalSenderKeyEpoch(value: unknown): number | undefined {
  if (value === undefined) return undefined;
  if (typeof value === "number" && Number.isSafeInteger(value) && value >= 0) return value;
  throw new Error("sender key epoch must be a non-negative safe integer");
}

function canonicalizeAttachmentMeta(value: unknown): SharedAttachmentMeta | null {
  if (!isRecord(value) || !isAttachmentKind(value.kind)) return null;

  const meta: SharedAttachmentMeta = { kind: value.kind };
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

function canonicalizeAttachment(value: unknown): SharedMessageAttachment | null {
  if (!isRecord(value)) return null;
  if (typeof value.id !== "string" || typeof value.iv !== "string") return null;

  const meta = canonicalizeAttachmentMeta(value.meta);
  if (!meta) return null;

  const aadVersion = value.aad_v === SHARED_ATTACHMENT_CIPHERTEXT_VERSION
    ? SHARED_ATTACHMENT_CIPHERTEXT_VERSION
    : undefined;
  const senderKeyEpoch = value.sender_key_epoch === undefined
    ? undefined
    : optionalNonNegativeInteger(value.sender_key_epoch);

  const attachment: SharedMessageAttachment = {
    id: value.id,
    iv: value.iv,
    meta,
  };
  if (aadVersion !== undefined) attachment.aad_v = aadVersion;
  if (senderKeyEpoch !== undefined) attachment.sender_key_epoch = senderKeyEpoch;
  return attachment;
}

export function buildSharedMessagePlaintextV1(input: SharedMessageBody): SharedMessagePlaintextV1 {
  if (typeof input.body !== "string") {
    throw new Error("message body must be a string");
  }

  const envelope: SharedMessagePlaintextV1 = {
    v: SHARED_MESSAGE_PLAINTEXT_VERSION,
    kind: SHARED_MESSAGE_PLAINTEXT_KIND,
    body: input.body,
  };

  if (input.attachment) {
    const attachment = canonicalizeAttachment(input.attachment);
    if (!attachment) {
      throw new Error("invalid message attachment envelope");
    }
    envelope.attachment = attachment;
  }

  return envelope;
}

export function serializeSharedMessagePlaintext(input: SharedMessageBody): string {
  return JSON.stringify(buildSharedMessagePlaintextV1(input));
}

export function parseSharedMessagePlaintext(plaintext: string): SharedParsedMessagePlaintext {
  try {
    const parsed = JSON.parse(plaintext);
    if (isRecord(parsed) && typeof parsed.body === "string") {
      const attachment = canonicalizeAttachment(parsed.attachment);
      const body = parsed.body;

      if (
        parsed.v === SHARED_MESSAGE_PLAINTEXT_VERSION
        && parsed.kind === SHARED_MESSAGE_PLAINTEXT_KIND
      ) {
        return attachment
          ? { body, attachment, version: SHARED_MESSAGE_PLAINTEXT_VERSION }
          : { body, version: SHARED_MESSAGE_PLAINTEXT_VERSION };
      }

      return attachment
        ? { body, attachment, version: "legacy-json" }
        : { body, version: "legacy-json" };
    }
  } catch {
    // Preserve the current one-version fallback for older raw-text messages.
  }

  return { body: plaintext, version: "legacy-raw" };
}

export function buildSharedMessageCiphertextAadV1(
  input: SharedMessageCiphertextAadInput,
): SharedMessageCiphertextAadV1 {
  const sessionId = requireNonEmptyString(input.sessionId ?? input.session_id, "AAD session id");
  const messageId = requireNonEmptyString(input.messageId ?? input.message_id, "AAD message id");
  const senderUserId = requirePositiveSafeInteger(
    input.senderUserId ?? input.sender_user_id,
    "AAD sender user id",
  );
  const senderKeyEpoch = validateOptionalSenderKeyEpoch(
    input.senderKeyEpoch ?? input.sender_key_epoch,
  );

  const aad: SharedMessageCiphertextAadV1 = {
    v: SHARED_MESSAGE_PLAINTEXT_VERSION,
    kind: SHARED_MESSAGE_CIPHERTEXT_AAD_KIND,
    session_id: sessionId,
    message_id: messageId,
    sender_user_id: senderUserId,
    plaintext_v: SHARED_MESSAGE_PLAINTEXT_VERSION,
  };
  if (senderKeyEpoch !== undefined) aad.sender_key_epoch = senderKeyEpoch;
  return aad;
}

export function serializeSharedMessageCiphertextAad(input: SharedMessageCiphertextAadInput): string {
  return JSON.stringify(buildSharedMessageCiphertextAadV1(input));
}

export function parseSharedMessageCiphertextAad(raw: string): SharedMessageCiphertextAadV1 | null {
  try {
    const parsed = JSON.parse(raw);
    if (!isRecord(parsed)) return null;
    if (Object.keys(parsed).some((key) => !MESSAGE_AAD_FIELDS.has(key))) return null;
    if (
      parsed.v !== SHARED_MESSAGE_PLAINTEXT_VERSION
      || parsed.kind !== SHARED_MESSAGE_CIPHERTEXT_AAD_KIND
      || parsed.plaintext_v !== SHARED_MESSAGE_PLAINTEXT_VERSION
    ) {
      return null;
    }
    if (
      typeof parsed.session_id !== "string"
      || typeof parsed.message_id !== "string"
      || typeof parsed.sender_user_id !== "number"
      || (
        parsed.sender_key_epoch !== undefined
        && typeof parsed.sender_key_epoch !== "number"
      )
    ) {
      return null;
    }
    const aad = buildSharedMessageCiphertextAadV1({
      session_id: parsed.session_id,
      message_id: parsed.message_id,
      sender_user_id: parsed.sender_user_id,
      sender_key_epoch: parsed.sender_key_epoch as number | undefined,
    });
    return JSON.stringify(aad) === raw ? aad : null;
  } catch {
    return null;
  }
}

export function buildSharedAttachmentCiphertextAadV1(
  input: SharedAttachmentCiphertextAadInput,
): SharedAttachmentCiphertextAadV1 {
  const sessionId = requireNonEmptyString(input.sessionId ?? input.session_id, "AAD session id");
  const attachmentId = requireNonEmptyString(
    input.attachmentId ?? input.attachment_id,
    "AAD attachment id",
  );
  const senderUserId = requirePositiveSafeInteger(
    input.senderUserId ?? input.sender_user_id,
    "AAD sender user id",
  );
  const senderKeyEpoch = validateOptionalSenderKeyEpoch(
    input.senderKeyEpoch ?? input.sender_key_epoch,
  );

  const aad: SharedAttachmentCiphertextAadV1 = {
    v: SHARED_ATTACHMENT_CIPHERTEXT_VERSION,
    kind: SHARED_ATTACHMENT_CIPHERTEXT_AAD_KIND,
    session_id: sessionId,
    attachment_id: attachmentId,
    sender_user_id: senderUserId,
    attachment_v: SHARED_ATTACHMENT_CIPHERTEXT_VERSION,
  };
  if (senderKeyEpoch !== undefined) aad.sender_key_epoch = senderKeyEpoch;
  return aad;
}

export function serializeSharedAttachmentCiphertextAad(
  input: SharedAttachmentCiphertextAadInput,
): string {
  return JSON.stringify(buildSharedAttachmentCiphertextAadV1(input));
}

export function parseSharedAttachmentCiphertextAad(
  raw: string,
): SharedAttachmentCiphertextAadV1 | null {
  try {
    const parsed = JSON.parse(raw);
    if (!isRecord(parsed)) return null;
    if (Object.keys(parsed).some((key) => !ATTACHMENT_AAD_FIELDS.has(key))) return null;
    if (
      parsed.v !== SHARED_ATTACHMENT_CIPHERTEXT_VERSION
      || parsed.kind !== SHARED_ATTACHMENT_CIPHERTEXT_AAD_KIND
      || parsed.attachment_v !== SHARED_ATTACHMENT_CIPHERTEXT_VERSION
    ) {
      return null;
    }
    if (
      typeof parsed.session_id !== "string"
      || typeof parsed.attachment_id !== "string"
      || typeof parsed.sender_user_id !== "number"
      || (
        parsed.sender_key_epoch !== undefined
        && typeof parsed.sender_key_epoch !== "number"
      )
    ) {
      return null;
    }
    const aad = buildSharedAttachmentCiphertextAadV1({
      session_id: parsed.session_id,
      attachment_id: parsed.attachment_id,
      sender_user_id: parsed.sender_user_id,
      sender_key_epoch: parsed.sender_key_epoch as number | undefined,
    });
    return JSON.stringify(aad) === raw ? aad : null;
  } catch {
    return null;
  }
}
