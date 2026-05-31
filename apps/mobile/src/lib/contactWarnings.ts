// Phase 6: contact-warning inbox. Contacts receive a `device_key_rotation_required`
// WS fanout when a peer links/revokes a device; we reconstruct the canonical
// contact-warning (validated by the vendored shared core), persist it to a local
// inbox, and surface acknowledge/resolve actions (all local — the server gets no ACK).
import { secureStore } from "../platform/secureStore";
import {
  normalizeSharedDeviceLifecycleContactWarning,
  sharedDeviceLifecycleContactWarningUiModel,
  type SharedDeviceLifecycleContactWarning,
  type SharedDeviceLifecycleContactWarningUiModel,
} from "@shared/contactWarningProtocolCore";

const STORE_KEY = "phantom.warnings.v1";
const VERIFIED_KEY = "phantom.verified.v1";

export interface ContactWarningItem {
  v: 1;
  account_id: string;
  event_hash: string;
  target_device_id: string;
  api_status: "device_activated" | "device_revoked";
  warning: SharedDeviceLifecycleContactWarning;
  ui: SharedDeviceLifecycleContactWarningUiModel;
  first_seen_at: number;
  last_seen_at: number;
  seen_at?: number;
  resolved_at?: number;
  resolution?: string;
}
type Store = Record<string, ContactWarningItem>;
type RotationFrame = { account_id?: unknown; device_id?: unknown; reason?: unknown; event_hash?: unknown };

async function load(): Promise<Store> {
  const raw = await secureStore.getItem(STORE_KEY);
  return raw ? (JSON.parse(raw) as Store) : {};
}
async function persist(s: Store): Promise<void> {
  await secureStore.setItem(STORE_KEY, JSON.stringify(s));
}

export async function loadContactWarnings(): Promise<ContactWarningItem[]> {
  const s = await load();
  return Object.values(s).sort((a, b) => b.last_seen_at - a.last_seen_at);
}

// Reconstruct the canonical warning the server-side core would emit for this reason.
function buildWarning(reason: string, accountId: string, deviceId: string): SharedDeviceLifecycleContactWarning | null {
  if (reason === "device_linked") {
    return {
      status: "visible_warning",
      warning: "new_device_linked",
      severity: "notice",
      account_id: accountId,
      device_id: deviceId,
      trust_action: "require_new_device_verification",
      send_action: "block_new_device_until_verified",
      requires_contact_notice: true,
      requires_contact_reverification: false,
      requires_key_rotation_fanout: true,
      accepted_lifecycle_mutation: true,
      may_silently_update_trust: false,
    };
  }
  if (reason === "device_revoked") {
    return {
      status: "visible_warning",
      warning: "device_revoked",
      severity: "warning",
      account_id: accountId,
      device_id: deviceId,
      revoke_reason: "user_removed",
      trust_action: "remove_device_trust",
      send_action: "block_revoked_device",
      requires_contact_notice: true,
      requires_contact_reverification: false,
      requires_key_rotation_fanout: true,
      accepted_lifecycle_mutation: true,
      may_silently_update_trust: false,
    };
  }
  return null;
}

export async function ingestRotation(frame: RotationFrame): Promise<void> {
  const accountId = typeof frame.account_id === "string" ? frame.account_id : "";
  const deviceId = typeof frame.device_id === "string" ? frame.device_id : "";
  const reason = typeof frame.reason === "string" ? frame.reason : "";
  const eventHash = typeof frame.event_hash === "string" ? frame.event_hash : "";
  if (!accountId || !deviceId || !eventHash) return;

  const built = buildWarning(reason, accountId, deviceId);
  if (!built) return;
  const warning = normalizeSharedDeviceLifecycleContactWarning(built);
  if (!warning) return;
  const ui = sharedDeviceLifecycleContactWarningUiModel(warning);

  const now = Date.now();
  const store = await load();
  const existing = store[eventHash];
  store[eventHash] = existing
    ? { ...existing, last_seen_at: now, warning, ui }
    : {
        v: 1,
        account_id: accountId,
        event_hash: eventHash,
        target_device_id: deviceId,
        api_status: reason === "device_linked" ? "device_activated" : "device_revoked",
        warning,
        ui,
        first_seen_at: now,
        last_seen_at: now,
      };
  await persist(store);
}

export async function acknowledgeWarning(eventHash: string): Promise<void> {
  const s = await load();
  if (s[eventHash]) {
    s[eventHash].seen_at = Date.now();
    await persist(s);
  }
}

export async function resolveWarning(eventHash: string, resolution: string): Promise<void> {
  const s = await load();
  const item = s[eventHash];
  if (!item) return;
  item.seen_at = item.seen_at ?? Date.now();
  item.resolved_at = Date.now();
  item.resolution = resolution;
  await persist(s);

  // Revoked/lost devices: drop any local verification trust for that device.
  if (item.warning.warning === "device_revoked" || item.warning.warning === "device_lost") {
    const raw = await secureStore.getItem(VERIFIED_KEY);
    if (raw) {
      const verified = JSON.parse(raw) as Record<string, unknown>;
      const key = `${item.account_id}:${item.target_device_id}`;
      if (key in verified) {
        delete verified[key];
        await secureStore.setItem(VERIFIED_KEY, JSON.stringify(verified));
      }
    }
  }
}

type WsLike = { on(type: string, handler: (msg: RotationFrame) => void): () => void };

/** Always-on ingestion of device-lifecycle fanout into the local inbox. */
export function subscribeContactWarnings(ws: WsLike): () => void {
  return ws.on("device_key_rotation_required", (m) => {
    void ingestRotation(m).catch(() => {});
  });
}
