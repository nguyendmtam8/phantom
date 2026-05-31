export type NativeContactWarningSeverity = "notice" | "warning" | "critical";

export type NativeContactWarningKind =
  | "new_device_linked"
  | "device_revoked"
  | "device_lost"
  | "account_reset_required";

export type NativeContactWarningAction =
  | "verify_new_device"
  | "stop_using_revoked_device"
  | "review_lost_device"
  | "reverify_account";

export type NativeContactWarningPreviewItem = {
  id: string;
  accountRef: string;
  targetDeviceRef: string;
  warning: NativeContactWarningKind;
  severity: NativeContactWarningSeverity;
  title: string;
  detail: string;
  action: NativeContactWarningAction;
  actionLabel: string;
  seen: boolean;
  localReviewConfirmed: boolean;
  resolved: false;
  blocksNewDevice: boolean;
  blocksRevokedDevice: boolean;
  blocksAccount: boolean;
  requiresContactReverification: boolean;
  requiresKeyRotationFanout: boolean;
  maySilentlyUpdateTrust: false;
  localOnly: true;
};

export type NativeContactWarningPreviewState = {
  version: "native-contact-warning-preview-v1";
  items: readonly NativeContactWarningPreviewItem[];
  activeItemId: string | null;
  localOnly: true;
  trustWriteEnabled: false;
  warningResolutionEnabled: false;
  serverLifecycleMutationEnabled: false;
  networkEnabled: false;
  rawIdentifierVisible: false;
};

export type NativeContactWarningPreviewAction =
  | "reset"
  | {
    type: "open_action";
    itemId: string;
  }
  | {
    type: "confirm_local_review";
    itemId: string;
  };

const previewItems: readonly NativeContactWarningPreviewItem[] = Object.freeze([
  Object.freeze({
    id: "local-warning-new-device",
    accountRef: "local_account_liza",
    targetDeviceRef: "local_liza_new_phone",
    warning: "new_device_linked",
    severity: "notice",
    title: "NEW DEVICE LINKED",
    detail: "Device local_liza_new_phone must be verified before high-security sends.",
    action: "verify_new_device",
    actionLabel: "OPEN VERIFICATION",
    seen: false,
    localReviewConfirmed: false,
    resolved: false,
    blocksNewDevice: true,
    blocksRevokedDevice: false,
    blocksAccount: false,
    requiresContactReverification: false,
    requiresKeyRotationFanout: true,
    maySilentlyUpdateTrust: false,
    localOnly: true,
  }),
  Object.freeze({
    id: "local-warning-revoked-device",
    accountRef: "local_account_liza",
    targetDeviceRef: "local_liza_old_phone",
    warning: "device_revoked",
    severity: "warning",
    title: "DEVICE REVOKED",
    detail: "Device local_liza_old_phone was revoked. Do not send to it until trust is repaired.",
    action: "stop_using_revoked_device",
    actionLabel: "REVIEW DEVICE",
    seen: false,
    localReviewConfirmed: false,
    resolved: false,
    blocksNewDevice: false,
    blocksRevokedDevice: true,
    blocksAccount: false,
    requiresContactReverification: false,
    requiresKeyRotationFanout: true,
    maySilentlyUpdateTrust: false,
    localOnly: true,
  }),
  Object.freeze({
    id: "local-warning-account-reset",
    accountRef: "local_account_liza",
    targetDeviceRef: "local_liza_account",
    warning: "account_reset_required",
    severity: "critical",
    title: "ACCOUNT RE-VERIFICATION REQUIRED",
    detail: "Account trust must be re-verified before sending.",
    action: "reverify_account",
    actionLabel: "RE-VERIFY ACCOUNT",
    seen: false,
    localReviewConfirmed: false,
    resolved: false,
    blocksNewDevice: false,
    blocksRevokedDevice: false,
    blocksAccount: true,
    requiresContactReverification: true,
    requiresKeyRotationFanout: false,
    maySilentlyUpdateTrust: false,
    localOnly: true,
  }),
]);

export const initialNativeContactWarningPreviewState: NativeContactWarningPreviewState = Object.freeze({
  version: "native-contact-warning-preview-v1",
  items: previewItems,
  activeItemId: null,
  localOnly: true,
  trustWriteEnabled: false,
  warningResolutionEnabled: false,
  serverLifecycleMutationEnabled: false,
  networkEnabled: false,
  rawIdentifierVisible: false,
});

export function reduceNativeContactWarningPreviewState(
  state: NativeContactWarningPreviewState,
  action: NativeContactWarningPreviewAction,
): NativeContactWarningPreviewState {
  if (action === "reset") {
    return initialNativeContactWarningPreviewState;
  }

  if (typeof action === "object" && action.type === "open_action") {
    if (!state.items.some((item) => item.id === action.itemId)) {
      return state;
    }

    return {
      ...state,
      activeItemId: action.itemId,
      items: updateWarningItem(state.items, action.itemId, (item) => ({
        ...item,
        seen: true,
        resolved: false,
      })),
    };
  }

  if (typeof action === "object" && action.type === "confirm_local_review") {
    const target = state.items.find((item) => item.id === action.itemId);
    if (!target || !target.seen || target.action === "verify_new_device" || target.action === "reverify_account") {
      return state;
    }

    return {
      ...state,
      activeItemId: action.itemId,
      items: updateWarningItem(state.items, action.itemId, (item) => ({
        ...item,
        localReviewConfirmed: true,
        resolved: false,
      })),
    };
  }

  return state;
}

function updateWarningItem(
  items: readonly NativeContactWarningPreviewItem[],
  itemId: string,
  update: (item: NativeContactWarningPreviewItem) => NativeContactWarningPreviewItem,
): readonly NativeContactWarningPreviewItem[] {
  return Object.freeze(items.map((item) => (
    item.id === itemId ? Object.freeze(update(item)) : item
  )));
}

export function activeNativeContactWarningItem(
  state: NativeContactWarningPreviewState,
): NativeContactWarningPreviewItem | null {
  return state.items.find((item) => item.id === state.activeItemId) ?? null;
}

export function nativeContactWarningPreviewSummary(
  state: NativeContactWarningPreviewState,
): string {
  const unresolved = state.items.filter((item) => !item.resolved).length;
  const unseen = state.items.filter((item) => !item.seen).length;
  const highestSeverity = nativeContactWarningHighestSeverity(state);
  if (unresolved === 0) {
    return "No active local warning previews.";
  }

  return `${unresolved} ACTIVE / ${unseen} NEW / ${highestSeverity.toUpperCase()}`;
}

export function nativeContactWarningHighestSeverity(
  state: NativeContactWarningPreviewState,
): NativeContactWarningSeverity {
  if (state.items.some((item) => !item.resolved && item.severity === "critical")) {
    return "critical";
  }

  if (state.items.some((item) => !item.resolved && item.severity === "warning")) {
    return "warning";
  }

  return "notice";
}

export function nativeContactWarningNeedsLocalConfirmation(
  item: NativeContactWarningPreviewItem,
): boolean {
  return item.action === "stop_using_revoked_device" || item.action === "review_lost_device";
}
