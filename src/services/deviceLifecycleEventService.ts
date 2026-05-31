import { createHash } from "crypto";

import {
  DEVICE_LINK_APPROVAL_KIND,
  DEVICE_REVOKE_KIND,
  parseDeviceLifecycleSignatureEnvelope,
  serializeDeviceLifecyclePayload,
  serializeDeviceLifecycleSignatureEnvelope,
  type DeviceLifecycleSignatureEnvelope,
} from "./deviceLifecycleEventValidation.js";

export interface DeviceLifecycleEventStorageRecord {
  event_hash: string;
  account_id: string;
  event_kind: typeof DEVICE_LINK_APPROVAL_KIND | typeof DEVICE_REVOKE_KIND;
  target_device_id: string;
  signer_account_id: string;
  signer_device_id: string;
  signing_public_key: string;
  payload_json: string;
  envelope_json: string;
  signature: string;
}

export interface DeviceLifecycleEventRecord extends DeviceLifecycleEventStorageRecord {
  id: number;
  created_at: string;
}

export interface DeviceLifecycleEventQueryClient {
  query(sql: string, params: unknown[]): Promise<{ rows: any[] }>;
}

function sha256Hex(value: string): string {
  return createHash("sha256").update(value, "utf8").digest("hex");
}

function timestampToString(value: unknown): string {
  return value instanceof Date ? value.toISOString() : String(value);
}

function rowToDeviceLifecycleEventRecord(row: any): DeviceLifecycleEventRecord {
  return {
    id: Number(row.id),
    event_hash: row.event_hash,
    account_id: row.account_id,
    event_kind: row.event_kind,
    target_device_id: row.target_device_id,
    signer_account_id: row.signer_account_id,
    signer_device_id: row.signer_device_id,
    signing_public_key: row.signing_public_key,
    payload_json: row.payload_json,
    envelope_json: row.envelope_json,
    signature: row.signature,
    created_at: timestampToString(row.created_at),
  };
}

function lifecycleTargetDeviceId(envelope: DeviceLifecycleSignatureEnvelope): string {
  if (envelope.payload.kind === DEVICE_LINK_APPROVAL_KIND) return envelope.payload.new_device.device_id;
  if (envelope.payload.kind === DEVICE_REVOKE_KIND) return envelope.payload.device_id;
  throw new Error("unsupported lifecycle payload kind");
}

export function normalizeDeviceLifecycleEventForStorage(
  envelope: DeviceLifecycleSignatureEnvelope,
): DeviceLifecycleEventStorageRecord {
  const envelopeJson = serializeDeviceLifecycleSignatureEnvelope(envelope);
  const payloadJson = serializeDeviceLifecyclePayload(envelope.payload);
  return {
    event_hash: sha256Hex(envelopeJson),
    account_id: envelope.payload.account_id,
    event_kind: envelope.payload.kind,
    target_device_id: lifecycleTargetDeviceId(envelope),
    signer_account_id: envelope.signer.account_id,
    signer_device_id: envelope.signer.device_id,
    signing_public_key: envelope.signer.signing_public_key,
    payload_json: payloadJson,
    envelope_json: envelopeJson,
    signature: envelope.signature,
  };
}

export async function parseDeviceLifecycleEventForStorage(
  rawEnvelope: string,
): Promise<DeviceLifecycleEventStorageRecord | null> {
  const envelope = await parseDeviceLifecycleSignatureEnvelope(rawEnvelope);
  return envelope ? normalizeDeviceLifecycleEventForStorage(envelope) : null;
}

export async function storeDeviceLifecycleEvent(
  rawEnvelope: string,
): Promise<DeviceLifecycleEventRecord | null> {
  const event = await parseDeviceLifecycleEventForStorage(rawEnvelope);
  if (!event) return null;
  return storeDeviceLifecycleEventRecord(event);
}

export async function storeDeviceLifecycleEnvelope(
  envelope: DeviceLifecycleSignatureEnvelope,
): Promise<DeviceLifecycleEventRecord> {
  return storeDeviceLifecycleEventRecord(normalizeDeviceLifecycleEventForStorage(envelope));
}

export async function storeDeviceLifecycleEnvelopeWithClient(
  client: DeviceLifecycleEventQueryClient,
  envelope: DeviceLifecycleSignatureEnvelope,
): Promise<DeviceLifecycleEventRecord> {
  return storeDeviceLifecycleEventRecord(normalizeDeviceLifecycleEventForStorage(envelope), client);
}

async function storeDeviceLifecycleEventRecord(
  event: DeviceLifecycleEventStorageRecord,
  client?: DeviceLifecycleEventQueryClient,
): Promise<DeviceLifecycleEventRecord> {
  const queryable = client ?? (await import("../models/db.js")).pool;

  const res = await queryable.query(
    `INSERT INTO device_lifecycle_events
       (event_hash, account_id, event_kind, target_device_id, signer_account_id,
        signer_device_id, signing_public_key, payload_json, envelope_json, signature)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
     ON CONFLICT (event_hash) DO UPDATE
       SET event_hash = device_lifecycle_events.event_hash
     RETURNING *`,
    [
      event.event_hash,
      event.account_id,
      event.event_kind,
      event.target_device_id,
      event.signer_account_id,
      event.signer_device_id,
      event.signing_public_key,
      event.payload_json,
      event.envelope_json,
      event.signature,
    ],
  );

  return rowToDeviceLifecycleEventRecord(res.rows[0]);
}
