// Phase 4: encrypted attachments. Matches the Mini App wire format exactly —
// attachment BYTES are encrypted with the session sender key (Padmé-padded via
// SessionCrypto.encryptBytesBroadcast) and uploaded as ciphertext+iv only; all
// metadata (kind/mime/size/name) travels INSIDE the E2E-encrypted message
// envelope. The server never sees plaintext or metadata.

import * as ImagePicker from "expo-image-picker";
import * as DocumentPicker from "expo-document-picker";
import { ImageManipulator, SaveFormat } from "expo-image-manipulator";
import * as FileSystem from "expo-file-system/legacy";

import { api } from "@/state/phantom";
import type { SessionCrypto } from "@shared/sessionCrypto";
import {
  serializeSharedAttachmentCiphertextAad,
  type SharedAttachmentMeta,
  type SharedMessageAttachment,
} from "@shared/messageEnvelopeProtocolCore";
import { base64urlToBytes, bytesToBase64url, randomBytes } from "@shared/phantomCrypto";

export const MAX_ATTACHMENT_BYTES = 8 * 1024 * 1024; // 8 MB

export type PickedMedia = { bytes: Uint8Array; meta: SharedAttachmentMeta };

// expo-file-system / ImageManipulator hand us standard base64; the shared core
// speaks base64url. Convert at the boundary.
function stdBase64ToBytes(b64: string): Uint8Array {
  return base64urlToBytes(b64.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""));
}

export function bytesToDataUri(bytes: Uint8Array, mime: string): string {
  const url = bytesToBase64url(bytes).replace(/-/g, "+").replace(/_/g, "/");
  const pad = url.length % 4;
  const std = pad ? url + "=".repeat(4 - pad) : url;
  return `data:${mime};base64,${std}`;
}

function newAttachmentId(): string {
  // Server requires /^att_[a-z0-9_]{8,96}$/i — use hex (base64url's "-" is rejected).
  const hex = Array.from(randomBytes(12))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
  return `att_${hex}`;
}

/** Pick an image, then re-encode it to strip EXIF/GPS metadata before sending. */
export async function pickImage(): Promise<PickedMedia | null> {
  const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
  if (!perm.granted) throw new Error("photos_permission_denied");
  const res = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ["images"], quality: 1 });
  if (res.canceled || !res.assets?.[0]) return null;

  // Re-encode (strips EXIF/GPS/timestamps — the peer gets raw pixels only).
  const context = ImageManipulator.manipulate(res.assets[0].uri);
  const image = await context.renderAsync();
  const saved = await image.saveAsync({ format: SaveFormat.JPEG, compress: 0.85, base64: true });
  const bytes = stdBase64ToBytes(saved.base64 ?? "");
  if (bytes.byteLength > MAX_ATTACHMENT_BYTES) throw new Error("attachment_too_large");
  return { bytes, meta: { kind: "image", mime: "image/jpeg", size: bytes.byteLength, name: "image.jpg" } };
}

/** Pick an arbitrary file and read its bytes. */
export async function pickFile(): Promise<PickedMedia | null> {
  const res = await DocumentPicker.getDocumentAsync({ copyToCacheDirectory: true });
  if (res.canceled || !res.assets?.[0]) return null;
  const asset = res.assets[0];
  if (typeof asset.size === "number" && asset.size > MAX_ATTACHMENT_BYTES) throw new Error("attachment_too_large");
  const b64 = await FileSystem.readAsStringAsync(asset.uri, { encoding: FileSystem.EncodingType.Base64 });
  const bytes = stdBase64ToBytes(b64);
  if (bytes.byteLength > MAX_ATTACHMENT_BYTES) throw new Error("attachment_too_large");
  return {
    bytes,
    meta: {
      kind: "file",
      mime: asset.mimeType ?? "application/octet-stream",
      size: bytes.byteLength,
      name: asset.name ?? "file",
    },
  };
}

/** Read a local file URI (e.g. a recording) into bytes. */
export async function readBytesFromUri(uri: string): Promise<Uint8Array> {
  const b64 = await FileSystem.readAsStringAsync(uri, { encoding: FileSystem.EncodingType.Base64 });
  return stdBase64ToBytes(b64);
}

/** Write bytes to a cache file (e.g. a decrypted voice clip) and return its URI. */
export async function writeBytesToCacheFile(bytes: Uint8Array, filename: string): Promise<string> {
  const url = bytesToBase64url(bytes).replace(/-/g, "+").replace(/_/g, "/");
  const pad = url.length % 4;
  const std = pad ? url + "=".repeat(4 - pad) : url;
  const uri = `${FileSystem.cacheDirectory ?? ""}${filename}`;
  await FileSystem.writeAsStringAsync(uri, std, { encoding: FileSystem.EncodingType.Base64 });
  return uri;
}

/** Encrypt + upload attachment bytes; returns the envelope attachment descriptor. */
export async function uploadEncryptedAttachment(
  crypto: SessionCrypto,
  sessionId: string,
  senderUserId: number,
  picked: PickedMedia,
): Promise<SharedMessageAttachment> {
  const id = newAttachmentId();
  const epoch = crypto.currentSenderKeyEpoch;
  const aad = serializeSharedAttachmentCiphertextAad({
    sessionId,
    attachmentId: id,
    senderUserId,
    senderKeyEpoch: epoch,
  });
  const enc = crypto.encryptBytesBroadcast(picked.bytes, aad);
  if (!enc) throw new Error("encrypt_failed");
  const up = await api.uploadAttachment(sessionId, { id, ciphertext: enc.ciphertext, iv: enc.iv });
  if (up.id !== id) throw new Error("attachment_id_mismatch");
  return { id, iv: enc.iv, meta: picked.meta, aad_v: 1, sender_key_epoch: epoch };
}

/** Download + decrypt an attachment's bytes. */
export async function loadEncryptedAttachment(
  crypto: SessionCrypto,
  sessionId: string,
  fromUserId: number,
  att: SharedMessageAttachment,
): Promise<Uint8Array> {
  const res = await api.getAttachment(sessionId, att.id);
  const aad = serializeSharedAttachmentCiphertextAad({
    sessionId,
    attachmentId: att.id,
    senderUserId: fromUserId,
    senderKeyEpoch: att.sender_key_epoch,
  });
  return crypto.decryptBytesFrom(res.attachment.ciphertext, res.attachment.iv, fromUserId, aad, att.sender_key_epoch);
}
