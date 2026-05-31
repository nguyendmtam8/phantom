import {
  deviceLifecycleContactWarningUiModel,
  evaluateDeviceLifecycleApiContactWarningConsumption,
  normalizeDeviceLifecycleContactWarning,
  type DeviceLifecycleApiAcceptedStatus,
  type DeviceLifecycleContactWarning,
  type DeviceLifecycleContactWarningKind,
  type DeviceLifecycleContactWarningUiModel,
} from "./deviceLifecycleContactWarning";

export const DEVICE_LIFECYCLE_CONTACT_WARNING_INBOX_STORAGE_PREFIX =
  "phantom_lifecycle_contact_warnings_v1";
export const DEVICE_LIFECYCLE_CONTACT_WARNING_INBOX_VERSION = 1;
export const DEVICE_LIFECYCLE_CONTACT_WARNING_INBOX_MAX_ITEMS = 50;

export type DeviceLifecycleContactWarningResolution =
  | "verified_new_device"
  | "removed_revoked_device"
  | "reviewed_lost_device"
  | "reverified_account";

export interface KeyValueStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

export interface DeviceLifecycleContactWarningInboxItem {
  v: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_INBOX_VERSION;
  account_id: string;
  event_hash: string;
  target_device_id: string;
  api_status: Exclude<DeviceLifecycleApiAcceptedStatus, "replay">;
  warning: DeviceLifecycleContactWarning;
  ui: DeviceLifecycleContactWarningUiModel;
  first_seen_at: number;
  last_seen_at: number;
  seen_at?: number;
  resolved_at?: number;
  resolution?: DeviceLifecycleContactWarningResolution;
}

export interface DeviceLifecycleContactWarningInbox {
  v: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_INBOX_VERSION;
  account_id: string;
  items: DeviceLifecycleContactWarningInboxItem[];
}

export interface DeviceLifecycleContactWarningSelector {
  event_hash: string;
  target_device_id: string;
  warning: DeviceLifecycleContactWarningKind;
}

export interface DeviceLifecycleContactWarningInboxSummary {
  unresolved_count: number;
  unseen_count: number;
  highest_severity: DeviceLifecycleContactWarningUiModel["severity"] | null;
  blocks_new_device: boolean;
  blocks_revoked_device: boolean;
  blocks_account: boolean;
  requires_contact_reverification: boolean;
  requires_key_rotation_fanout: boolean;
}

export interface DeviceLifecycleContactWarningPeer {
  account_id: string;
  device_id: string;
}

export type DeviceLifecycleContactWarningPeerBlockReason =
  | "new_device_unverified"
  | "device_revoked"
  | "account_reverification_required";

export type DeviceLifecycleContactWarningPeerBlock =
  | {
      blocked: true;
      reason: DeviceLifecycleContactWarningPeerBlockReason;
      item: DeviceLifecycleContactWarningInboxItem;
    }
  | { blocked: false };

export type DeviceLifecycleContactWarningRecordResult =
  | {
      status: "recorded" | "updated";
      item: DeviceLifecycleContactWarningInboxItem;
      inbox: DeviceLifecycleContactWarningInbox;
    }
  | { status: "ignored"; reason: "no_warning_required" }
  | {
      status: "blocked";
      reason:
        | "invalid_response"
        | "missing_contact_warning"
        | "invalid_contact_warning"
        | "unexpected_contact_warning"
        | "contact_warning_status_mismatch"
        | "account_mismatch"
        | "storage_unavailable";
    };

export type DeviceLifecycleContactWarningUpdateResult =
  | {
      status: "updated";
      item: DeviceLifecycleContactWarningInboxItem;
      inbox: DeviceLifecycleContactWarningInbox;
    }
  | { status: "missing" | "invalid_selector" | "invalid_resolution" | "storage_unavailable" };

export type DeviceLifecycleContactWarningResolutionSweepResult =
  | {
      status: "resolved" | "unchanged";
      resolved_count: number;
      inbox: DeviceLifecycleContactWarningInbox;
    }
  | { status: "invalid_selector" | "storage_unavailable"; resolved_count: 0 };

const SAFE_ID_RE = /^[A-Za-z0-9_-]{1,128}$/;
const EVENT_HASH_RE = /^[0-9a-f]{64}$/;
const MAX_INBOX_JSON_BYTES = 64 * 1024;

const RESOLUTION_BY_ACTION: Record<
  DeviceLifecycleContactWarningUiModel["action"],
  DeviceLifecycleContactWarningResolution
> = {
  verify_new_device: "verified_new_device",
  stop_using_revoked_device: "removed_revoked_device",
  review_lost_device: "reviewed_lost_device",
  reverify_account: "reverified_account",
};

function isObject(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === "object" && !Array.isArray(value);
}

function safeId(value: unknown): string | null {
  return typeof value === "string" && SAFE_ID_RE.test(value) ? value : null;
}

function eventHash(value: unknown): string | null {
  return typeof value === "string" && EVENT_HASH_RE.test(value) ? value : null;
}

function safeTimestamp(value: unknown): number | null {
  return Number.isSafeInteger(value) && Number(value) > 0 ? Number(value) : null;
}

function nowTimestamp(now?: number): number {
  return safeTimestamp(now) ?? Date.now();
}

function isApiAppliedStatus(value: unknown): value is Exclude<DeviceLifecycleApiAcceptedStatus, "replay"> {
  return value === "device_activated" || value === "device_revoked";
}

function isWarningKind(value: unknown): value is DeviceLifecycleContactWarningKind {
  return (
    value === "new_device_linked"
    || value === "device_revoked"
    || value === "device_lost"
    || value === "account_reset"
    || value === "account_reset_required"
  );
}

function isResolution(value: unknown): value is DeviceLifecycleContactWarningResolution {
  return (
    value === "verified_new_device"
    || value === "removed_revoked_device"
    || value === "reviewed_lost_device"
    || value === "reverified_account"
  );
}

function resolutionMatchesUi(
  ui: DeviceLifecycleContactWarningUiModel,
  resolution: DeviceLifecycleContactWarningResolution,
): boolean {
  return RESOLUTION_BY_ACTION[ui.action] === resolution;
}

function severityRank(severity: DeviceLifecycleContactWarningUiModel["severity"]): number {
  if (severity === "critical") return 3;
  if (severity === "warning") return 2;
  return 1;
}

function emptyInbox(accountId: string): DeviceLifecycleContactWarningInbox {
  return {
    v: DEVICE_LIFECYCLE_CONTACT_WARNING_INBOX_VERSION,
    account_id: accountId,
    items: [],
  };
}

function normalizeSelector(selector: DeviceLifecycleContactWarningSelector): DeviceLifecycleContactWarningSelector | null {
  const hash = eventHash(selector.event_hash);
  const targetDeviceId = safeId(selector.target_device_id);
  if (!hash || !targetDeviceId || !isWarningKind(selector.warning)) return null;
  return {
    event_hash: hash,
    target_device_id: targetDeviceId,
    warning: selector.warning,
  };
}

function itemKeyFromParts(
  eventHashValue: string,
  targetDeviceId: string,
  warning: DeviceLifecycleContactWarningKind,
): string {
  return `${eventHashValue}:${targetDeviceId}:${warning}`;
}

function normalizeInboxItem(
  value: unknown,
  expectedAccountId: string,
): DeviceLifecycleContactWarningInboxItem | null {
  if (!isObject(value)) return null;
  if (value.v !== DEVICE_LIFECYCLE_CONTACT_WARNING_INBOX_VERSION) return null;

  const accountId = safeId(value.account_id);
  const hash = eventHash(value.event_hash);
  const targetDeviceId = safeId(value.target_device_id);
  if (!accountId || accountId !== expectedAccountId || !hash || !targetDeviceId) return null;
  if (!isApiAppliedStatus(value.api_status)) return null;

  const warning = normalizeDeviceLifecycleContactWarning(value.warning);
  if (!warning || warning.account_id !== accountId) return null;
  if (warning.device_id !== undefined && warning.device_id !== targetDeviceId) return null;
  if (warning.device_id === undefined && warning.warning !== "account_reset") return null;
  const expectedStatus = value.api_status === "device_activated"
    ? warning.warning === "new_device_linked"
    : (
      warning.warning === "device_revoked"
      || warning.warning === "device_lost"
      || warning.warning === "account_reset"
      || warning.warning === "account_reset_required"
    );
  if (!expectedStatus) return null;

  const firstSeen = safeTimestamp(value.first_seen_at);
  const lastSeen = safeTimestamp(value.last_seen_at);
  if (!firstSeen || !lastSeen || lastSeen < firstSeen) return null;

  const seenAt = value.seen_at === undefined ? undefined : safeTimestamp(value.seen_at);
  if (value.seen_at !== undefined && !seenAt) return null;

  const resolvedAt = value.resolved_at === undefined ? undefined : safeTimestamp(value.resolved_at);
  if (value.resolved_at !== undefined && !resolvedAt) return null;

  const resolution = value.resolution === undefined ? undefined : value.resolution;
  if (resolution !== undefined && !isResolution(resolution)) return null;
  const ui = deviceLifecycleContactWarningUiModel(warning);
  if ((resolvedAt !== undefined || resolution !== undefined) && (!resolvedAt || !resolution)) return null;
  if (resolution && !resolutionMatchesUi(ui, resolution)) return null;

  return {
    v: DEVICE_LIFECYCLE_CONTACT_WARNING_INBOX_VERSION,
    account_id: accountId,
    event_hash: hash,
    target_device_id: targetDeviceId,
    api_status: value.api_status,
    warning,
    ui,
    first_seen_at: firstSeen,
    last_seen_at: lastSeen,
    ...(seenAt ? { seen_at: seenAt } : {}),
    ...(resolvedAt && resolution ? { resolved_at: resolvedAt, resolution } : {}),
  };
}

function sortAndPruneItems(
  items: DeviceLifecycleContactWarningInboxItem[],
): DeviceLifecycleContactWarningInboxItem[] {
  return [...items]
    .sort((a, b) => {
      if (a.resolved_at && !b.resolved_at) return 1;
      if (!a.resolved_at && b.resolved_at) return -1;
      const severityDelta = severityRank(b.ui.severity) - severityRank(a.ui.severity);
      if (severityDelta !== 0) return severityDelta;
      return b.last_seen_at - a.last_seen_at;
    })
    .slice(0, DEVICE_LIFECYCLE_CONTACT_WARNING_INBOX_MAX_ITEMS);
}

function persistInbox(
  storage: KeyValueStorage,
  inbox: DeviceLifecycleContactWarningInbox,
): boolean {
  const key = contactWarningInboxStorageKey(inbox.account_id);
  if (!key) return false;
  try {
    storage.setItem(key, JSON.stringify({
      v: inbox.v,
      account_id: inbox.account_id,
      items: sortAndPruneItems(inbox.items),
    }));
    return true;
  } catch {
    return false;
  }
}

export function contactWarningInboxStorageKey(accountId: string): string | null {
  const safeAccountId = safeId(accountId);
  return safeAccountId ? `${DEVICE_LIFECYCLE_CONTACT_WARNING_INBOX_STORAGE_PREFIX}:${safeAccountId}` : null;
}

export function parseDeviceLifecycleContactWarningInbox(
  raw: string | null,
  accountId: string,
): DeviceLifecycleContactWarningInbox {
  const safeAccountId = safeId(accountId);
  if (!safeAccountId) return emptyInbox("");
  if (!raw || raw.length > MAX_INBOX_JSON_BYTES) return emptyInbox(safeAccountId);

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return emptyInbox(safeAccountId);
  }

  if (!isObject(parsed) || parsed.v !== DEVICE_LIFECYCLE_CONTACT_WARNING_INBOX_VERSION) {
    return emptyInbox(safeAccountId);
  }
  if (parsed.account_id !== safeAccountId || !Array.isArray(parsed.items)) {
    return emptyInbox(safeAccountId);
  }

  const byKey = new Map<string, DeviceLifecycleContactWarningInboxItem>();
  for (const rawItem of parsed.items) {
    const item = normalizeInboxItem(rawItem, safeAccountId);
    if (!item) continue;
    byKey.set(deviceLifecycleContactWarningInboxItemKey(item), item);
  }

  return {
    v: DEVICE_LIFECYCLE_CONTACT_WARNING_INBOX_VERSION,
    account_id: safeAccountId,
    items: sortAndPruneItems([...byKey.values()]),
  };
}

export function loadDeviceLifecycleContactWarningInbox(
  storage: KeyValueStorage,
  accountId: string,
): DeviceLifecycleContactWarningInbox {
  const key = contactWarningInboxStorageKey(accountId);
  if (!key) return emptyInbox("");
  try {
    return parseDeviceLifecycleContactWarningInbox(storage.getItem(key), accountId);
  } catch {
    return emptyInbox(accountId);
  }
}

export function deviceLifecycleContactWarningInboxItemKey(
  item: DeviceLifecycleContactWarningInboxItem,
): string {
  return itemKeyFromParts(item.event_hash, item.target_device_id, item.warning.warning);
}

export function recordDeviceLifecycleContactWarningResponse(
  storage: KeyValueStorage,
  accountId: string,
  response: unknown,
  now?: number,
): DeviceLifecycleContactWarningRecordResult {
  const safeAccountId = safeId(accountId);
  if (!safeAccountId) return { status: "blocked", reason: "account_mismatch" };

  const consumption = evaluateDeviceLifecycleApiContactWarningConsumption(response);
  if (consumption.status === "no_warning_required") {
    return { status: "ignored", reason: "no_warning_required" };
  }
  if (consumption.status === "blocked") {
    return { status: "blocked", reason: consumption.reason };
  }
  if (consumption.warning.account_id !== safeAccountId) {
    return { status: "blocked", reason: "account_mismatch" };
  }

  const eventHashValue = eventHash((response as Record<string, unknown>).event_hash);
  const targetDeviceId = safeId((response as Record<string, unknown>).target_device_id);
  if (!eventHashValue || !targetDeviceId) return { status: "blocked", reason: "invalid_response" };

  const inbox = loadDeviceLifecycleContactWarningInbox(storage, safeAccountId);
  const timestamp = nowTimestamp(now);
  const key = itemKeyFromParts(eventHashValue, targetDeviceId, consumption.warning.warning);
  const existing = inbox.items.find(item => deviceLifecycleContactWarningInboxItemKey(item) === key);
  const item: DeviceLifecycleContactWarningInboxItem = {
    v: DEVICE_LIFECYCLE_CONTACT_WARNING_INBOX_VERSION,
    account_id: safeAccountId,
    event_hash: eventHashValue,
    target_device_id: targetDeviceId,
    api_status: consumption.api_status,
    warning: consumption.warning,
    ui: consumption.ui,
    first_seen_at: existing?.first_seen_at ?? timestamp,
    last_seen_at: timestamp,
    ...(existing?.seen_at ? { seen_at: existing.seen_at } : {}),
    ...(existing?.resolved_at && existing.resolution
      ? { resolved_at: existing.resolved_at, resolution: existing.resolution }
      : {}),
  };

  const nextInbox: DeviceLifecycleContactWarningInbox = {
    ...inbox,
    items: sortAndPruneItems([
      item,
      ...inbox.items.filter(existingItem => deviceLifecycleContactWarningInboxItemKey(existingItem) !== key),
    ]),
  };

  if (!persistInbox(storage, nextInbox)) {
    return { status: "blocked", reason: "storage_unavailable" };
  }

  return {
    status: existing ? "updated" : "recorded",
    item,
    inbox: nextInbox,
  };
}

export function activeDeviceLifecycleContactWarnings(
  inbox: DeviceLifecycleContactWarningInbox,
): DeviceLifecycleContactWarningInboxItem[] {
  return sortAndPruneItems(inbox.items.filter(item => item.resolved_at === undefined));
}

export function summarizeDeviceLifecycleContactWarningInbox(
  inbox: DeviceLifecycleContactWarningInbox,
): DeviceLifecycleContactWarningInboxSummary {
  const activeItems = activeDeviceLifecycleContactWarnings(inbox);
  const highest = activeItems[0]?.ui.severity ?? null;
  return {
    unresolved_count: activeItems.length,
    unseen_count: activeItems.filter(item => item.seen_at === undefined).length,
    highest_severity: highest,
    blocks_new_device: activeItems.some(item => item.ui.blocks_new_device),
    blocks_revoked_device: activeItems.some(item => item.ui.blocks_revoked_device),
    blocks_account: activeItems.some(item => item.ui.blocks_account),
    requires_contact_reverification: activeItems.some(item => item.ui.requires_contact_reverification),
    requires_key_rotation_fanout: activeItems.some(item => item.ui.requires_key_rotation_fanout),
  };
}

export function evaluateDeviceLifecycleContactWarningPeerBlock(
  items: DeviceLifecycleContactWarningInboxItem[],
  peer: DeviceLifecycleContactWarningPeer,
): DeviceLifecycleContactWarningPeerBlock {
  const accountId = safeId(peer.account_id);
  const deviceId = safeId(peer.device_id);
  if (!accountId || !deviceId) return { blocked: false };

  for (const item of activeDeviceLifecycleContactWarnings({ v: 1, account_id: accountId, items })) {
    if (item.account_id !== accountId) continue;
    if (item.ui.blocks_account) {
      return { blocked: true, reason: "account_reverification_required", item };
    }
    if (item.target_device_id !== deviceId) continue;
    if (item.ui.blocks_revoked_device) {
      return { blocked: true, reason: "device_revoked", item };
    }
    if (item.ui.blocks_new_device) {
      return { blocked: true, reason: "new_device_unverified", item };
    }
  }

  return { blocked: false };
}

export function markDeviceLifecycleContactWarningSeen(
  storage: KeyValueStorage,
  accountId: string,
  selector: DeviceLifecycleContactWarningSelector,
  now?: number,
): DeviceLifecycleContactWarningUpdateResult {
  const safeAccountId = safeId(accountId);
  const normalizedSelector = normalizeSelector(selector);
  if (!safeAccountId || !normalizedSelector) return { status: "invalid_selector" };

  const inbox = loadDeviceLifecycleContactWarningInbox(storage, safeAccountId);
  const key = itemKeyFromParts(
    normalizedSelector.event_hash,
    normalizedSelector.target_device_id,
    normalizedSelector.warning,
  );
  const item = inbox.items.find(existing => deviceLifecycleContactWarningInboxItemKey(existing) === key);
  if (!item) return { status: "missing" };

  const updatedItem: DeviceLifecycleContactWarningInboxItem = {
    ...item,
    seen_at: item.seen_at ?? nowTimestamp(now),
  };
  const nextInbox: DeviceLifecycleContactWarningInbox = {
    ...inbox,
    items: sortAndPruneItems(inbox.items.map(existing => (
      deviceLifecycleContactWarningInboxItemKey(existing) === key ? updatedItem : existing
    ))),
  };
  if (!persistInbox(storage, nextInbox)) return { status: "storage_unavailable" };
  return { status: "updated", item: updatedItem, inbox: nextInbox };
}

export function resolveDeviceLifecycleContactWarning(
  storage: KeyValueStorage,
  accountId: string,
  selector: DeviceLifecycleContactWarningSelector,
  resolution: DeviceLifecycleContactWarningResolution,
  now?: number,
): DeviceLifecycleContactWarningUpdateResult {
  const safeAccountId = safeId(accountId);
  const normalizedSelector = normalizeSelector(selector);
  if (!safeAccountId || !normalizedSelector) return { status: "invalid_selector" };

  const inbox = loadDeviceLifecycleContactWarningInbox(storage, safeAccountId);
  const key = itemKeyFromParts(
    normalizedSelector.event_hash,
    normalizedSelector.target_device_id,
    normalizedSelector.warning,
  );
  const item = inbox.items.find(existing => deviceLifecycleContactWarningInboxItemKey(existing) === key);
  if (!item) return { status: "missing" };
  if (!resolutionMatchesUi(item.ui, resolution)) return { status: "invalid_resolution" };

  const timestamp = nowTimestamp(now);
  const updatedItem: DeviceLifecycleContactWarningInboxItem = {
    ...item,
    seen_at: item.seen_at ?? timestamp,
    resolved_at: item.resolved_at ?? timestamp,
    resolution: item.resolution ?? resolution,
  };
  const nextInbox: DeviceLifecycleContactWarningInbox = {
    ...inbox,
    items: sortAndPruneItems(inbox.items.map(existing => (
      deviceLifecycleContactWarningInboxItemKey(existing) === key ? updatedItem : existing
    ))),
  };
  if (!persistInbox(storage, nextInbox)) return { status: "storage_unavailable" };
  return { status: "updated", item: updatedItem, inbox: nextInbox };
}

function resolveMatchingDeviceLifecycleContactWarnings(
  storage: KeyValueStorage,
  accountId: string,
  resolution: DeviceLifecycleContactWarningResolution,
  matches: (item: DeviceLifecycleContactWarningInboxItem) => boolean,
  now?: number,
): DeviceLifecycleContactWarningResolutionSweepResult {
  const safeAccountId = safeId(accountId);
  if (!safeAccountId) return { status: "invalid_selector", resolved_count: 0 };

  const inbox = loadDeviceLifecycleContactWarningInbox(storage, safeAccountId);
  const timestamp = nowTimestamp(now);
  let resolvedCount = 0;

  const items = inbox.items.map((item) => {
    if (item.resolved_at !== undefined || !matches(item) || !resolutionMatchesUi(item.ui, resolution)) {
      return item;
    }
    resolvedCount += 1;
    return {
      ...item,
      seen_at: item.seen_at ?? timestamp,
      resolved_at: timestamp,
      resolution,
    };
  });

  if (resolvedCount === 0) {
    return { status: "unchanged", resolved_count: 0, inbox };
  }

  const nextInbox = {
    ...inbox,
    items: sortAndPruneItems(items),
  };
  if (!persistInbox(storage, nextInbox)) return { status: "storage_unavailable", resolved_count: 0 };

  return { status: "resolved", resolved_count: resolvedCount, inbox: nextInbox };
}

export function resolveDeviceLifecycleContactWarningsForVerifiedPeer(
  storage: KeyValueStorage,
  ownerAccountId: string,
  peer: DeviceLifecycleContactWarningPeer,
  now?: number,
): DeviceLifecycleContactWarningResolutionSweepResult {
  const accountId = safeId(peer.account_id);
  const deviceId = safeId(peer.device_id);
  if (!accountId || !deviceId) return { status: "invalid_selector", resolved_count: 0 };

  return resolveMatchingDeviceLifecycleContactWarnings(
    storage,
    ownerAccountId,
    "verified_new_device",
    (item) => (
      item.account_id === accountId
      && item.target_device_id === deviceId
      && item.ui.action === "verify_new_device"
    ),
    now,
  );
}

export function resolveDeviceLifecycleContactWarningsForRemovedPeerDevice(
  storage: KeyValueStorage,
  ownerAccountId: string,
  peer: DeviceLifecycleContactWarningPeer,
  now?: number,
): DeviceLifecycleContactWarningResolutionSweepResult {
  const accountId = safeId(peer.account_id);
  const deviceId = safeId(peer.device_id);
  if (!accountId || !deviceId) return { status: "invalid_selector", resolved_count: 0 };

  return resolveMatchingDeviceLifecycleContactWarnings(
    storage,
    ownerAccountId,
    "removed_revoked_device",
    (item) => (
      item.account_id === accountId
      && item.target_device_id === deviceId
      && item.ui.action === "stop_using_revoked_device"
    ),
    now,
  );
}

export function resolveDeviceLifecycleContactWarningsForReviewedLostDevice(
  storage: KeyValueStorage,
  ownerAccountId: string,
  peer: DeviceLifecycleContactWarningPeer,
  now?: number,
): DeviceLifecycleContactWarningResolutionSweepResult {
  const accountId = safeId(peer.account_id);
  const deviceId = safeId(peer.device_id);
  if (!accountId || !deviceId) return { status: "invalid_selector", resolved_count: 0 };

  return resolveMatchingDeviceLifecycleContactWarnings(
    storage,
    ownerAccountId,
    "reviewed_lost_device",
    (item) => (
      item.account_id === accountId
      && item.target_device_id === deviceId
      && item.ui.action === "review_lost_device"
    ),
    now,
  );
}

export function resolveDeviceLifecycleContactWarningsForReverifiedAccount(
  storage: KeyValueStorage,
  ownerAccountId: string,
  accountId: string,
  now?: number,
): DeviceLifecycleContactWarningResolutionSweepResult {
  const safeAccountId = safeId(accountId);
  if (!safeAccountId) return { status: "invalid_selector", resolved_count: 0 };

  return resolveMatchingDeviceLifecycleContactWarnings(
    storage,
    ownerAccountId,
    "reverified_account",
    (item) => item.account_id === safeAccountId && item.ui.action === "reverify_account",
    now,
  );
}
