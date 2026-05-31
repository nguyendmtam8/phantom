import crypto from "crypto";

export const ATTACHMENT_ID_PATTERN = /^att_[a-z0-9_]{8,96}$/i;

export function isValidAttachmentId(value: unknown): value is string {
  return typeof value === "string" && ATTACHMENT_ID_PATTERN.test(value);
}

export function generateAttachmentId(nowMs = Date.now()): string {
  return `att_${nowMs.toString(36)}_${crypto.randomBytes(8).toString("hex")}`;
}
