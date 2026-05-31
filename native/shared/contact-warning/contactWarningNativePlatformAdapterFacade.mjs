import {
  CONTACT_WARNING_NATIVE_SCREEN_UX_FLOWS,
} from "./contactWarningNativeScreenUxHarness.mjs";

export const CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_OPERATIONS = [
  "read_warning_inbox",
  "render_warning_detail",
  "refresh_send_blockers",
  "open_verification_surface",
  "request_destructive_confirmation",
  "show_local_trust_removal_progress",
  "remove_local_trust",
  "resolve_after_local_trust_removed_or_missing",
  "show_blocked_storage_error",
  "render_resolved_notice",
];

export const CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_SEMANTICS = [
  "platform adapter facade is local-only",
  "reads public contact-warning inbox metadata",
  "refreshes send blockers before action",
  "verification adapters are seen-only",
  "destructive adapters require explicit confirmation",
  "local trust removal precedes warning resolution",
  "storage failures remain blocked",
  "no server lifecycle mutation",
  "no silent trust update",
  "no Telegram init data",
  "no private key material",
];

function operation(
  operationName,
  operationKind,
  localStorageScope,
  writesLocalStorage,
  requiresExplicitConfirmation,
  requiresLocalTrustRemovedOrMissing,
  mutatesLocalTrust,
  resolvesWarning,
) {
  return {
    operation: operationName,
    operationKind,
    localStorageScope,
    writesLocalStorage,
    requiresExplicitConfirmation,
    requiresLocalTrustRemovedOrMissing,
    mutatesLocalTrust,
    resolvesWarning,
    networkAccess: "forbidden",
    productionMutation: "forbidden",
    telegramInitData: "forbidden",
    privateKeyMaterial: "forbidden",
  };
}

export const CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_OPERATION_CONTRACTS = [
  operation("read_warning_inbox", "read", "warning_inbox", "forbidden", false, false, false, false),
  operation("render_warning_detail", "render", "none", "forbidden", false, false, false, false),
  operation("refresh_send_blockers", "guard", "warning_inbox", "forbidden", false, false, false, false),
  operation("open_verification_surface", "verification", "warning_inbox", "seen_only", false, false, false, false),
  operation("request_destructive_confirmation", "confirmation", "none", "forbidden", true, false, false, false),
  operation("show_local_trust_removal_progress", "render", "none", "forbidden", true, false, false, false),
  operation("remove_local_trust", "storage", "identity_trust", "remove_trust", true, false, true, false),
  operation("resolve_after_local_trust_removed_or_missing", "resolve", "warning_inbox", "resolve_warning", true, true, false, true),
  operation("show_blocked_storage_error", "render", "none", "forbidden", true, false, false, false),
  operation("render_resolved_notice", "render", "none", "forbidden", false, false, false, false),
];

function screenFlow(scenario) {
  const flow = CONTACT_WARNING_NATIVE_SCREEN_UX_FLOWS.find((candidate) => candidate.scenario === scenario);
  if (!flow) {
    throw new Error(`missing contact-warning screen UX flow for platform adapter facade: ${scenario}`);
  }
  return {
    ...flow,
    surfaces: [...flow.surfaces],
  };
}

function flowBinding(scenario, operations, options) {
  const uxFlow = screenFlow(scenario);
  return {
    scenario,
    action: uxFlow.action,
    reducerTerminalState: uxFlow.reducerTerminalState,
    reducerStatus: uxFlow.reducerStatus,
    screenUxFlow: uxFlow,
    operations,
    primaryOperation: operations[operations.length - 1],
    blocksSendWhileUnresolved: uxFlow.blocksSendWhileUnresolved,
    verificationSeenOnly: uxFlow.verificationSeenOnly,
    requiresExplicitConfirmation: uxFlow.requiresExplicitConfirmation,
    serverLifecycleMutation: "forbidden",
    silentTrustUpdate: "forbidden",
    ...options,
  };
}

export const CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_FLOW_BINDINGS = [
  flowBinding(
    "verify_new_device_seen_only",
    ["read_warning_inbox", "render_warning_detail", "refresh_send_blockers", "open_verification_surface"],
    {
      localTrustProof: "not_required",
      storageFailureBlocked: false,
      warningResolved: false,
    },
  ),
  flowBinding(
    "reverify_account_seen_only",
    ["read_warning_inbox", "render_warning_detail", "refresh_send_blockers", "open_verification_surface"],
    {
      localTrustProof: "not_required",
      storageFailureBlocked: false,
      warningResolved: false,
    },
  ),
  flowBinding(
    "revoked_device_requires_confirmation",
    ["read_warning_inbox", "render_warning_detail", "refresh_send_blockers", "request_destructive_confirmation"],
    {
      localTrustProof: "not_required",
      storageFailureBlocked: false,
      warningResolved: false,
    },
  ),
  flowBinding(
    "revoked_device_confirmed_removes_trust",
    [
      "read_warning_inbox",
      "render_warning_detail",
      "refresh_send_blockers",
      "request_destructive_confirmation",
      "show_local_trust_removal_progress",
      "remove_local_trust",
      "resolve_after_local_trust_removed_or_missing",
      "render_resolved_notice",
    ],
    {
      localTrustProof: "removed",
      storageFailureBlocked: false,
      warningResolved: true,
    },
  ),
  flowBinding(
    "lost_device_confirmed_missing_trust_resolves",
    [
      "read_warning_inbox",
      "render_warning_detail",
      "refresh_send_blockers",
      "request_destructive_confirmation",
      "show_local_trust_removal_progress",
      "remove_local_trust",
      "resolve_after_local_trust_removed_or_missing",
      "render_resolved_notice",
    ],
    {
      localTrustProof: "removed_or_missing",
      storageFailureBlocked: false,
      warningResolved: true,
    },
  ),
  flowBinding(
    "revoked_device_storage_failure_blocks",
    [
      "read_warning_inbox",
      "render_warning_detail",
      "refresh_send_blockers",
      "request_destructive_confirmation",
      "show_local_trust_removal_progress",
      "remove_local_trust",
      "show_blocked_storage_error",
    ],
    {
      localTrustProof: "removal_failed",
      storageFailureBlocked: true,
      warningResolved: false,
    },
  ),
];

export function createContactWarningNativePlatformAdapterFacade(platform, platformAdapters) {
  return {
    v: 1,
    kind: "device-lifecycle-contact-warning-native-platform-adapter-facade",
    platform,
    dependsOnScreenUxHarness: "device-lifecycle-contact-warning-native-screen-ux-harness",
    actionFixtureRef: "tests/fixtures/device-lifecycle-contact-warning-actions.v1.json",
    networkAccess: "forbidden",
    productionMutation: "forbidden",
    telegramInitData: "forbidden",
    privateKeyMaterial: "forbidden",
    operationContracts: CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_OPERATION_CONTRACTS,
    flowBindings: CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_FLOW_BINDINGS,
    facadeSemantics: CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_SEMANTICS,
    platformAdapters,
  };
}

export function contactWarningNativePlatformAdapterFacadeMarkers() {
  return [
    "device-lifecycle-contact-warning-native-platform-adapter-facade",
    "device-lifecycle-contact-warning-native-screen-ux-harness",
    "platform adapter facade is local-only",
    "verification adapters are seen-only",
    "destructive adapters require explicit confirmation",
    "local trust removal precedes warning resolution",
    "storage failures remain blocked",
    "no server lifecycle mutation",
    "no silent trust update",
    "no network access",
    "no production mutation",
    "no Telegram init data",
    "no private key material",
  ];
}
