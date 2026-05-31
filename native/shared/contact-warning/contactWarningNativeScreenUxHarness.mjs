import {
  CONTACT_WARNING_NATIVE_SCENARIO_TRACES,
  runContactWarningNativeScenarioTrace,
} from "./contactWarningNativeScenarioReducer.mjs";

export const CONTACT_WARNING_NATIVE_SCREEN_UX_STATES = [
  "warning_inbox_surface",
  "warning_detail_surface",
  "verification_surface",
  "destructive_confirmation_surface",
  "local_trust_removal_progress_surface",
  "blocked_storage_error_surface",
  "resolved_notice_surface",
  "unchanged_notice_surface",
];

export const CONTACT_WARNING_NATIVE_SCREEN_UX_SEMANTICS = [
  "warning is visible before any action",
  "send is blocked while warning is unresolved",
  "verification opens verification surface and remains seen-only",
  "destructive review requires explicit confirmation",
  "local trust removal progress is visible before resolution",
  "storage failure keeps warning blocked",
  "no server lifecycle mutation",
  "no silent trust update",
];

function flow(
  scenario,
  action,
  reducerTerminalState,
  reducerStatus,
  surfaces,
  options = {},
) {
  return {
    scenario,
    action,
    reducerTerminalState,
    reducerStatus,
    surfaces,
    primaryControl: "review_warning",
    requiresVisibleWarning: true,
    blocksSendWhileUnresolved: true,
    opensVerificationSurface: false,
    verificationSeenOnly: false,
    requiresExplicitConfirmation: false,
    showsLocalTrustRemovalProgress: false,
    resolvesOnlyAfterLocalTrustRemovedOrMissing: false,
    showsBlockedStorageFailure: false,
    warningResolved: false,
    serverLifecycleMutation: "forbidden",
    silentTrustUpdate: "forbidden",
    ...options,
  };
}

export const CONTACT_WARNING_NATIVE_SCREEN_UX_FLOWS = [
  flow(
    "verify_new_device_seen_only",
    "verify_new_device",
    "verification_surface_open",
    "verification_required",
    ["warning_inbox_surface", "warning_detail_surface", "verification_surface"],
    {
      primaryControl: "open_verification",
      opensVerificationSurface: true,
      verificationSeenOnly: true,
    },
  ),
  flow(
    "reverify_account_seen_only",
    "reverify_account",
    "verification_surface_open",
    "verification_required",
    ["warning_inbox_surface", "warning_detail_surface", "verification_surface"],
    {
      primaryControl: "open_account_verification",
      opensVerificationSurface: true,
      verificationSeenOnly: true,
    },
  ),
  flow(
    "revoked_device_requires_confirmation",
    "stop_using_revoked_device",
    "confirmation_prompt_visible",
    "confirmation_required",
    ["warning_inbox_surface", "warning_detail_surface", "destructive_confirmation_surface"],
    {
      primaryControl: "request_revoked_device_confirmation",
      requiresExplicitConfirmation: true,
    },
  ),
  flow(
    "revoked_device_confirmed_removes_trust",
    "stop_using_revoked_device",
    "warning_resolved",
    "resolved",
    [
      "warning_inbox_surface",
      "warning_detail_surface",
      "destructive_confirmation_surface",
      "local_trust_removal_progress_surface",
      "resolved_notice_surface",
    ],
    {
      primaryControl: "confirm_revoked_device_review",
      requiresExplicitConfirmation: true,
      showsLocalTrustRemovalProgress: true,
      resolvesOnlyAfterLocalTrustRemovedOrMissing: true,
      warningResolved: true,
      blocksSendWhileUnresolved: false,
    },
  ),
  flow(
    "lost_device_confirmed_missing_trust_resolves",
    "review_lost_device",
    "warning_resolved",
    "resolved",
    [
      "warning_inbox_surface",
      "warning_detail_surface",
      "destructive_confirmation_surface",
      "local_trust_removal_progress_surface",
      "resolved_notice_surface",
    ],
    {
      primaryControl: "confirm_lost_device_review",
      requiresExplicitConfirmation: true,
      showsLocalTrustRemovalProgress: true,
      resolvesOnlyAfterLocalTrustRemovedOrMissing: true,
      warningResolved: true,
      blocksSendWhileUnresolved: false,
    },
  ),
  flow(
    "revoked_device_storage_failure_blocks",
    "stop_using_revoked_device",
    "blocked_error_visible",
    "blocked",
    [
      "warning_inbox_surface",
      "warning_detail_surface",
      "destructive_confirmation_surface",
      "local_trust_removal_progress_surface",
      "blocked_storage_error_surface",
    ],
    {
      primaryControl: "confirm_revoked_device_review",
      requiresExplicitConfirmation: true,
      showsLocalTrustRemovalProgress: true,
      showsBlockedStorageFailure: true,
    },
  ),
];

export function createContactWarningNativeScreenUxReducerBindings() {
  const reducerResults = CONTACT_WARNING_NATIVE_SCENARIO_TRACES.map(runContactWarningNativeScenarioTrace);
  return CONTACT_WARNING_NATIVE_SCREEN_UX_FLOWS.map((expectedFlow) => {
    const reducerResult = reducerResults.find((result) => result.scenario === expectedFlow.scenario);
    return {
      scenario: expectedFlow.scenario,
      action: expectedFlow.action,
      reducerResult,
      expectedFlow,
    };
  });
}

export function createContactWarningNativeScreenUxHarness(platform, platformSurfaces) {
  return {
    v: 1,
    kind: "device-lifecycle-contact-warning-native-screen-ux-harness",
    platform,
    dependsOnScenarioReducer: "device-lifecycle-contact-warning-native-scenario-reducer",
    actionFixtureRef: "tests/fixtures/device-lifecycle-contact-warning-actions.v1.json",
    networkAccess: "forbidden",
    productionMutation: "forbidden",
    telegramInitData: "forbidden",
    privateKeyMaterial: "forbidden",
    screens: CONTACT_WARNING_NATIVE_SCREEN_UX_STATES,
    flows: CONTACT_WARNING_NATIVE_SCREEN_UX_FLOWS,
    reducerBindings: createContactWarningNativeScreenUxReducerBindings(),
    uxSemantics: CONTACT_WARNING_NATIVE_SCREEN_UX_SEMANTICS,
    platformSurfaces,
  };
}

export function contactWarningNativeScreenUxHarnessMarkers() {
  return [
    "device-lifecycle-contact-warning-native-screen-ux-harness",
    "device-lifecycle-contact-warning-native-scenario-reducer",
    "warning is visible before any action",
    "send is blocked while warning is unresolved",
    "verification opens verification surface and remains seen-only",
    "destructive review requires explicit confirmation",
    "storage failure keeps warning blocked",
    "no network access",
    "no production mutation",
    "no Telegram init data",
    "no private key material",
  ];
}
