import {
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacadeFixtureSet,
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacadeReferenceDeclarations,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacadeCallbackBinding,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacadeDeclaration,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacadeEvaluation,
} from "./deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacade.js";
import {
  DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS,
  type DeviceLifecycleTokenBootstrapNativePlatform,
} from "./deviceLifecycleTokenBootstrapNativeClientContract.js";

export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_REPLAY_IDEMPOTENCY_HARNESS_VERSION = 1;
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_REPLAY_IDEMPOTENCY_HARNESS_KIND =
  "device-lifecycle-token-bootstrap-native-local-confirmation-bridge-api-replay-idempotency-harness";
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_REPLAY_IDEMPOTENCY_HARNESS_FIXTURE_SET_KIND =
  "device-lifecycle-token-bootstrap-native-local-confirmation-bridge-api-replay-idempotency-harness-fixtures";

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyCase {
  caseName: string;
  index: number;
  callback: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacadeCallbackBinding["callback"] | string;
  phase: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacadeCallbackBinding["phase"] | string;
  facadeMethod: string;
  requestPayloadKind: string;
  responsePayloadKind: string;
  firstResult: string;
  replayResult: string;
  expectedIdempotencyKey: string;
  replayPolicy: string;
  idempotent: boolean;
  localOnly: boolean;
  replaySafe: boolean;
  noSubmitOnReplay: boolean;
  noMutationOnReplay: boolean;
  noTokenMaterialOnReplay: boolean;
  requiresFreshPlatformResult: boolean;
  sensitiveFieldsAbsent: readonly string[];
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarnessBindings {
  adapterFacadeSourceFile: string;
  replayHarnessSourceFile: string;
  sharedReplayHarnessRef: string;
  adapterFacadeRef: string;
  callbackInterface: string;
  idempotencyContractRef: string;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarnessGuards {
  adapterFacadeRequired: boolean;
  replayCasesMirrorFacadeCallbacks: boolean;
  idempotencyKeysPinned: boolean;
  localInProcessOnly: boolean;
  noSubmitOnReplay: boolean;
  noNetworkRequests: boolean;
  noProductionMutation: boolean;
  noPersistentStorageWrites: boolean;
  noTokenIssuance: boolean;
  noPlaintextLifecycleToken: boolean;
  noPrivateKeyMaterial: boolean;
  noTelegramBridgeAuth: boolean;
  noBackgroundSigning: boolean;
  noAutoApproval: boolean;
  telemetryRedacted: boolean;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarnessDeclaration {
  v: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_REPLAY_IDEMPOTENCY_HARNESS_VERSION;
  kind: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_REPLAY_IDEMPOTENCY_HARNESS_KIND | string;
  platform: DeviceLifecycleTokenBootstrapNativePlatform | string;
  harnessName: string;
  harnessMarker: "native_local_confirmation_bridge_api_replay_idempotency_harness" | string;
  currentServerState: "challenge_submit_public/disabled" | string;
  publicTokenIssuance: "disabled" | "enabled";
  networkAccess: "forbidden" | "allowed";
  productionMutation: "forbidden" | "allowed";
  persistentStorageWrites: "forbidden" | "allowed";
  bridgeTransport: "local_in_process_native_bridge" | string;
  adapterFacade: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacadeDeclaration;
  replayCases: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyCase[];
  forbiddenReplayActions: readonly string[];
  sourceFiles: readonly string[];
  bindings: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarnessBindings;
  guards: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarnessGuards;
}

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarnessIssueStatus =
  | "replay_harness_version_mismatch"
  | "replay_harness_kind_mismatch"
  | "replay_harness_name_mismatch"
  | "invalid_current_state"
  | "public_issuance_enabled"
  | "network_or_mutation_allowed"
  | "persistent_storage_write_allowed"
  | "invalid_bridge_transport"
  | "native_local_confirmation_bridge_api_adapter_facade_missing"
  | "native_local_confirmation_bridge_api_adapter_facade_not_ready"
  | "adapter_facade_mismatch"
  | "platform_missing"
  | "unsupported_platform"
  | "duplicate_platform"
  | "replay_case_missing"
  | "replay_case_order_mismatch"
  | "replay_case_local_only_missing"
  | "idempotency_key_mismatch"
  | "replay_policy_mismatch"
  | "replay_submit_present"
  | "replay_mutation_present"
  | "replay_token_material_present"
  | "source_file_missing"
  | "binding_missing"
  | "replay_harness_guard_missing"
  | "source_missing"
  | "replay_source_marker_missing"
  | "replay_source_forbidden_marker"
  | "current_public_issuance_marker_forbidden"
  | "contract_marker_missing"
  | "operations_marker_missing"
  | "verify_preflight_missing"
  | "ci_preflight_missing"
  | "deploy_preflight_missing";

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarnessComponent =
  | "bridge-api-replay-idempotency-harness"
  | "native-local-confirmation-bridge-api-adapter-facade"
  | "platform-replay-harness"
  | "replay-harness-source"
  | "current-public-server"
  | "contract-document"
  | "operations-runbook"
  | "verify-script"
  | "ci-workflow"
  | "deploy-script";

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarnessIssue {
  component: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarnessComponent;
  status: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarnessIssueStatus;
  detail: string;
  platform?: DeviceLifecycleTokenBootstrapNativePlatform | string;
  ref?: string;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarnessSourceSnapshot {
  current_public_server_source?: string;
  replay_harness_sources?: string;
  contract_document_source?: string;
  operations_runbook_source?: string;
  verify_script_source?: string;
  ci_workflow_source?: string;
  deploy_script_source?: string;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarnessInput {
  replayHarnesses: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarnessDeclaration[];
  sources: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarnessSourceSnapshot;
  native_local_confirmation_bridge_api_adapter_facade_evaluation?:
    DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacadeEvaluation;
}

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarnessEvaluation =
  | {
      status: "native_local_confirmation_bridge_api_replay_idempotency_harness_ready";
      current_public_mount_state: "challenge_submit_public";
      current_issuance_mode: "disabled";
      target_future_issuance_mode: "enabled";
      issues: [];
    }
  | {
      status: "not_ready";
      current_public_mount_state: "challenge_submit_public";
      current_issuance_mode: "disabled";
      target_future_issuance_mode: "enabled";
      issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarnessIssue[];
    };

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarnessNegativeCase {
  name: string;
  expected_issue_statuses: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarnessIssueStatus[];
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarnessFixtureSet {
  v: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_REPLAY_IDEMPOTENCY_HARNESS_VERSION;
  kind: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_REPLAY_IDEMPOTENCY_HARNESS_FIXTURE_SET_KIND;
  required_native_local_confirmation_bridge_api_adapter_facade_status:
    "native_local_confirmation_bridge_api_adapter_facade_ready";
  required_platforms: readonly DeviceLifecycleTokenBootstrapNativePlatform[];
  required_adapter_facade_callback_bindings: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacadeCallbackBinding[];
  required_replay_cases: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyCase[];
  forbidden_replay_actions: readonly string[];
  required_source_files: readonly string[];
  required_replay_source_markers: readonly string[];
  forbidden_replay_source_markers: readonly string[];
  forbidden_current_public_markers: readonly string[];
  required_contract_markers: readonly string[];
  required_operations_markers: readonly string[];
  negative_fixture_cases: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarnessNegativeCase[];
}

const ABSENT_SENSITIVE_FIELDS = [
  "plaintext_lifecycle_token",
  "lifecycle_auth_token",
  "signing_private_key",
  "device_private_key",
  "telegram_init_data",
  "bot_token",
] as const;

const REQUIRED_ADAPTER_FACADE_CALLBACK_BINDINGS =
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacadeFixtureSet()
    .required_callback_bindings;

const REPLAY_CASE_NAMES_BY_INDEX: Record<number, string> = {
  1: "duplicate_load_challenge_readonly",
  2: "duplicate_screen_review_challenge",
  3: "duplicate_sdk_load_challenge",
  4: "duplicate_platform_local_auth_start",
  5: "duplicate_screen_local_auth_success",
  6: "duplicate_sdk_local_auth_success",
  7: "duplicate_explicit_approval",
  8: "duplicate_local_only_signing_preview",
  9: "duplicate_encrypted_delivery_preview",
  10: "duplicate_rollback_to_disabled",
};

const REPLAY_POLICIES_BY_INDEX: Record<number, string> = {
  1: "readonly_cache_replay",
  2: "screen_reducer_same_state",
  3: "sdk_reducer_same_state",
  4: "prompt_dedup_without_approval_bypass",
  5: "screen_reducer_same_state",
  6: "sdk_reducer_same_state",
  7: "same_local_state_no_submit",
  8: "local_only_preview_same_hash",
  9: "encrypted_delivery_preview_same_hash",
  10: "rollback_replay_same_disabled_state",
};

const FIRST_RESULTS_BY_INDEX: Record<number, string> = {
  1: "readonly_snapshot_returned",
  2: "screen_state_reviewed",
  3: "sdk_state_challenge_loaded",
  4: "platform_prompt_started",
  5: "screen_state_local_auth_recorded",
  6: "sdk_state_local_auth_recorded",
  7: "approval_state_marked_local_only",
  8: "signed_envelope_preview_built_local_only",
  9: "encrypted_delivery_preview_built_local_only",
  10: "disabled_state_restored",
};

const REPLAY_RESULTS_BY_INDEX: Record<number, string> = {
  1: "same_readonly_snapshot_returned",
  2: "same_screen_state_returned",
  3: "same_sdk_state_returned",
  4: "same_prompt_ref_returned_without_approval",
  5: "same_screen_state_returned",
  6: "same_sdk_state_returned",
  7: "same_local_state_returned_without_submit",
  8: "same_signed_envelope_preview_hash_returned",
  9: "same_encrypted_delivery_preview_hash_returned",
  10: "same_disabled_state_returned",
};

const REQUIRED_REPLAY_CASES = REQUIRED_ADAPTER_FACADE_CALLBACK_BINDINGS.map((binding) => ({
  caseName: REPLAY_CASE_NAMES_BY_INDEX[binding.index] ?? `duplicate_callback_${binding.index}`,
  index: binding.index,
  callback: binding.callback,
  phase: binding.phase,
  facadeMethod: binding.facadeMethod,
  requestPayloadKind: binding.requestPayloadKind,
  responsePayloadKind: binding.responsePayloadKind,
  firstResult: FIRST_RESULTS_BY_INDEX[binding.index] ?? "first_result",
  replayResult: REPLAY_RESULTS_BY_INDEX[binding.index] ?? "same_result",
  expectedIdempotencyKey: `tb-idem:${binding.callback}:${binding.phase}:${binding.requestPayloadKind}`,
  replayPolicy: REPLAY_POLICIES_BY_INDEX[binding.index] ?? "same_local_state_no_submit",
  idempotent: true,
  localOnly: true,
  replaySafe: true,
  noSubmitOnReplay: true,
  noMutationOnReplay: true,
  noTokenMaterialOnReplay: true,
  requiresFreshPlatformResult: binding.index === 4,
  sensitiveFieldsAbsent: ABSENT_SENSITIVE_FIELDS,
})) as readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyCase[];

const FORBIDDEN_REPLAY_ACTIONS = [
  "submit_signed_envelope",
  "issue_lifecycle_token",
  "rotate_lifecycle_token",
  "persist_lifecycle_token",
  "issue_challenge",
  "network_request",
  "production_mutation",
  "persistent_storage_write",
  "background_signing",
  "auto_approve",
] as const;

const REQUIRED_SOURCE_FILES = [
  "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiReplayIdempotencyHarness.mjs",
  "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiReplayIdempotencyHarness.mjs",
  "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiReplayIdempotencyHarness.mjs",
  "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiReplayIdempotencyHarness.mjs",
  "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiAdapterFacade.mjs",
  "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiAdapterFacade.mjs",
  "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiAdapterFacade.mjs",
  "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiAdapterFacade.mjs",
] as const;

const REQUIRED_REPLAY_SOURCE_MARKERS = [
  "native_local_confirmation_bridge_api_replay_idempotency_harness",
  "TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_REPLAY_IDEMPOTENCY_HARNESS",
  "typed_bridge_api_replay_idempotency_harness",
  "replay_idempotency_cases",
  "adapter_facade_callback_bindings",
  "idempotency_key",
  "replay_safe",
  "no_submit_on_replay",
  "no_mutation_on_replay",
  "no_token_material_on_replay",
  "challenge_submit_public/disabled",
  "load_challenge_readonly_bridge",
  "start_platform_local_auth_bridge",
  "reduce_screen_event_bridge",
  "reduce_sdk_event_bridge",
  "build_signed_envelope_local_only_bridge",
  "prepare_encrypted_delivery_preview_bridge",
  "rollback_to_disabled_bridge",
  "no_plaintext_lifecycle_token",
  "no_private_key_material",
  "no_telegram_bridge_auth",
  "no_network_access",
  "no_production_mutation",
  "no_public_token_issuance",
] as const;

const FORBIDDEN_REPLAY_SOURCE_MARKERS = [
  "submitSignedEnvelope",
  "issueLifecycleToken",
  "rotateLifecycleToken",
  "persistLifecycleToken",
  "issueChallenge",
  "plaintextLifecycleToken",
  "lifecycleAuthToken",
  "signingPrivateKey",
  "devicePrivateKey",
  "telegramInitData",
  "X-Init-Data",
  "fetch(",
  "XMLHttpRequest",
  "WebSocket(",
  "axios.",
  "localStorage",
  "sessionStorage",
  "IndexedDB",
  "writeFileSync",
  "AsyncStorage",
  "SharedPreferences",
  "UserDefaults",
] as const;

const FORBIDDEN_CURRENT_PUBLIC_MARKERS = [
  "deviceLifecycleTokenBootstrapRuntimeWiring",
  "createDeviceLifecycleTokenBootstrapRuntimeRouter",
  "createDeviceLifecycleTokenBootstrapRuntimeRouteDependencies",
  "executeDeviceLifecycleTokenBootstrapChallengeApiRequestWithRuntimeServices",
  "executeDeviceLifecycleTokenBootstrapSubmitApiRequestWithRuntimeServices",
  "executeDeviceLifecycleTokenBootstrapTransactionForUser",
  "issueRuntimeDeviceLifecycleTokenBootstrapChallenge",
  "issueDeviceLifecycleAppAuthToken",
] as const;

const REQUIRED_CONTRACT_MARKERS = [
  "native_local_confirmation_bridge_api_replay_idempotency_harness",
  "typed native bridge API replay/idempotency harness",
  "replay idempotency cases",
  "checked adapter facade",
  "challenge_submit_public/disabled",
  "no submit on replay",
  "no mutation on replay",
  "no token material on replay",
  "no plaintext lifecycle token",
  "no private key material",
  "no Telegram bridge auth",
  "no network access",
  "no public token issuance",
] as const;

const REQUIRED_OPERATIONS_MARKERS = [
  "native_local_confirmation_bridge_api_replay_idempotency_harness",
  "npm run check:token-bootstrap-native-local-confirmation-bridge-api-replay-idempotency-harness",
  "CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_REPLAY_IDEMPOTENCY_HARNESS=0",
  "typed native bridge API replay/idempotency harness",
  "challenge_submit_public/disabled",
] as const;

const PLATFORM_BINDINGS: Record<DeviceLifecycleTokenBootstrapNativePlatform, DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarnessBindings> = {
  android: {
    adapterFacadeSourceFile: "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiAdapterFacade.mjs",
    replayHarnessSourceFile: "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiReplayIdempotencyHarness.mjs",
    sharedReplayHarnessRef: "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiReplayIdempotencyHarness.mjs",
    adapterFacadeRef: "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiAdapterFacade.mjs",
    callbackInterface: "AndroidNativeLocalConfirmationBridgeAdapterCallbacks",
    idempotencyContractRef: "docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_REPLAY_IDEMPOTENCY_HARNESS.md#replay-cases",
  },
  ios: {
    adapterFacadeSourceFile: "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiAdapterFacade.mjs",
    replayHarnessSourceFile: "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiReplayIdempotencyHarness.mjs",
    sharedReplayHarnessRef: "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiReplayIdempotencyHarness.mjs",
    adapterFacadeRef: "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiAdapterFacade.mjs",
    callbackInterface: "IosNativeLocalConfirmationBridgeAdapterCallbacks",
    idempotencyContractRef: "docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_REPLAY_IDEMPOTENCY_HARNESS.md#replay-cases",
  },
  desktop: {
    adapterFacadeSourceFile: "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiAdapterFacade.mjs",
    replayHarnessSourceFile: "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiReplayIdempotencyHarness.mjs",
    sharedReplayHarnessRef: "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiReplayIdempotencyHarness.mjs",
    adapterFacadeRef: "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiAdapterFacade.mjs",
    callbackInterface: "DesktopNativeLocalConfirmationBridgeAdapterCallbacks",
    idempotencyContractRef: "docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_REPLAY_IDEMPOTENCY_HARNESS.md#replay-cases",
  },
};

function isNativePlatform(platform: string): platform is DeviceLifecycleTokenBootstrapNativePlatform {
  return (DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS as readonly string[]).includes(platform);
}

function issue(
  component: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarnessComponent,
  status: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarnessIssueStatus,
  detail: string,
  extras: Pick<DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarnessIssue, "platform" | "ref"> = {},
): DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarnessIssue {
  return { component, status, detail, ...extras };
}

function requireSource(
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarnessIssue[],
  component: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarnessComponent,
  source: string | undefined,
): string | null {
  if (!source) {
    issues.push(issue(component, "source_missing", `${component} source is required for native bridge API replay/idempotency checks`));
    return null;
  }
  return source;
}

function expectedAdapterFacade(platform: DeviceLifecycleTokenBootstrapNativePlatform): DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacadeDeclaration {
  return createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacadeReferenceDeclarations()
    .find((facade) => facade.platform === platform)!;
}

function replayCaseShape(cases: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyCase[]) {
  return cases.map((caseItem) => ({
    caseName: caseItem.caseName,
    index: caseItem.index,
    callback: caseItem.callback,
    phase: caseItem.phase,
    facadeMethod: caseItem.facadeMethod,
    requestPayloadKind: caseItem.requestPayloadKind,
    responsePayloadKind: caseItem.responsePayloadKind,
  }));
}

function evaluateDependency(
  input: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarnessInput,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarnessIssue[],
) {
  if (!input.native_local_confirmation_bridge_api_adapter_facade_evaluation) {
    issues.push(issue(
      "native-local-confirmation-bridge-api-adapter-facade",
      "native_local_confirmation_bridge_api_adapter_facade_missing",
      "native bridge API replay/idempotency harness must depend on adapter facade readiness",
    ));
    return;
  }

  if (input.native_local_confirmation_bridge_api_adapter_facade_evaluation.status !== "native_local_confirmation_bridge_api_adapter_facade_ready") {
    issues.push(issue(
      "native-local-confirmation-bridge-api-adapter-facade",
      "native_local_confirmation_bridge_api_adapter_facade_not_ready",
      "typed adapter facade must be ready before replay/idempotency harness declarations are accepted",
    ));
  }
}

function evaluateReplayCases(
  declaration: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarnessDeclaration,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarnessIssue[],
) {
  if (!declaration.replayCases || declaration.replayCases.length === 0) {
    issues.push(issue("platform-replay-harness", "replay_case_missing", "native bridge API replay/idempotency harness must include replay cases", {
      platform: declaration.platform,
    }));
    return;
  }

  if (JSON.stringify(replayCaseShape(declaration.replayCases)) !== JSON.stringify(replayCaseShape(REQUIRED_REPLAY_CASES))) {
    issues.push(issue("platform-replay-harness", "replay_case_order_mismatch", "native bridge API replay cases must mirror adapter facade callbacks", {
      platform: declaration.platform,
    }));
  }

  const expectedByIndex = new Map<number, DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyCase>(
    REQUIRED_REPLAY_CASES.map((caseItem) => [caseItem.index, caseItem]),
  );
  for (const caseItem of declaration.replayCases) {
    const expected = expectedByIndex.get(caseItem.index);
    if (!expected) {
      issues.push(issue("platform-replay-harness", "replay_case_order_mismatch", "native bridge API replay case index is not canonical", {
        platform: declaration.platform,
        ref: String(caseItem.index),
      }));
      continue;
    }
    if (caseItem.localOnly !== true || caseItem.idempotent !== true || caseItem.replaySafe !== true) {
      issues.push(issue("platform-replay-harness", "replay_case_local_only_missing", "native bridge API replay cases must stay local, idempotent, and replay-safe", {
        platform: declaration.platform,
        ref: `${caseItem.index}:${caseItem.callback}`,
      }));
    }
    if (caseItem.expectedIdempotencyKey !== expected.expectedIdempotencyKey) {
      issues.push(issue("platform-replay-harness", "idempotency_key_mismatch", "native bridge API replay cases must preserve pinned idempotency keys", {
        platform: declaration.platform,
        ref: `${caseItem.index}:${caseItem.callback}`,
      }));
    }
    if (
      caseItem.replayPolicy !== expected.replayPolicy ||
      caseItem.firstResult !== expected.firstResult ||
      caseItem.replayResult !== expected.replayResult ||
      caseItem.requiresFreshPlatformResult !== expected.requiresFreshPlatformResult
    ) {
      issues.push(issue("platform-replay-harness", "replay_policy_mismatch", "native bridge API replay cases must preserve callback-specific replay policy", {
        platform: declaration.platform,
        ref: `${caseItem.index}:${caseItem.callback}`,
      }));
    }
    if (caseItem.noSubmitOnReplay !== true) {
      issues.push(issue("platform-replay-harness", "replay_submit_present", "native bridge API replay cases must not submit on replay", {
        platform: declaration.platform,
        ref: `${caseItem.index}:${caseItem.callback}`,
      }));
    }
    if (caseItem.noMutationOnReplay !== true) {
      issues.push(issue("platform-replay-harness", "replay_mutation_present", "native bridge API replay cases must not mutate production state on replay", {
        platform: declaration.platform,
        ref: `${caseItem.index}:${caseItem.callback}`,
      }));
    }
    if (caseItem.noTokenMaterialOnReplay !== true) {
      issues.push(issue("platform-replay-harness", "replay_token_material_present", "native bridge API replay cases must not expose token material on replay", {
        platform: declaration.platform,
        ref: `${caseItem.index}:${caseItem.callback}`,
      }));
    }
    for (const field of ABSENT_SENSITIVE_FIELDS) {
      if (!caseItem.sensitiveFieldsAbsent.includes(field)) {
        issues.push(issue("platform-replay-harness", "replay_token_material_present", "native bridge API replay cases must preserve sensitive-field exclusions", {
          platform: declaration.platform,
          ref: `${caseItem.index}:${caseItem.callback}:${field}`,
        }));
      }
    }
  }

  const serializedReplay = JSON.stringify({
    replayCases: declaration.replayCases,
    forbiddenReplayActions: declaration.forbiddenReplayActions,
  });
  for (const forbidden of FORBIDDEN_REPLAY_ACTIONS) {
    if (!declaration.forbiddenReplayActions.includes(forbidden)) {
      issues.push(issue("platform-replay-harness", "replay_harness_guard_missing", `native bridge API replay harness must forbid ${forbidden}`, {
        platform: declaration.platform,
        ref: forbidden,
      }));
    }
    if (serializedReplay.includes(`"allowed_${forbidden}"`)) {
      issues.push(issue("platform-replay-harness", "replay_submit_present", `native bridge API replay harness must not allow ${forbidden}`, {
        platform: declaration.platform,
        ref: forbidden,
      }));
    }
  }
}

function evaluatePlatformDeclaration(
  declaration: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarnessDeclaration,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarnessIssue[],
) {
  const platform = declaration.platform;
  const nativePlatform = isNativePlatform(String(platform))
    ? (String(platform) as DeviceLifecycleTokenBootstrapNativePlatform)
    : null;
  if (declaration.v !== DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_REPLAY_IDEMPOTENCY_HARNESS_VERSION) {
    issues.push(issue("platform-replay-harness", "replay_harness_version_mismatch", "native bridge API replay/idempotency harness version must stay canonical", { platform }));
  }
  if (declaration.kind !== DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_REPLAY_IDEMPOTENCY_HARNESS_KIND) {
    issues.push(issue("platform-replay-harness", "replay_harness_kind_mismatch", "native bridge API replay/idempotency harness kind must stay canonical", { platform }));
  }
  if (declaration.harnessName !== `phantom-${platform}-token-bootstrap-local-confirmation-bridge-api-replay-idempotency-harness`) {
    issues.push(issue("platform-replay-harness", "replay_harness_name_mismatch", "native bridge API replay/idempotency harness name must stay canonical", { platform }));
  }
  if (declaration.currentServerState !== "challenge_submit_public/disabled") {
    issues.push(issue("platform-replay-harness", "invalid_current_state", "native bridge API replay/idempotency harness must target disabled public token bootstrap state", { platform }));
  }
  if (declaration.publicTokenIssuance !== "disabled") {
    issues.push(issue("platform-replay-harness", "public_issuance_enabled", "native bridge API replay/idempotency harness must not enable token issuance", { platform }));
  }
  if (declaration.networkAccess !== "forbidden" || declaration.productionMutation !== "forbidden") {
    issues.push(issue("platform-replay-harness", "network_or_mutation_allowed", "native bridge API replay/idempotency harness must not allow network access or production mutation", { platform }));
  }
  if (declaration.persistentStorageWrites !== "forbidden") {
    issues.push(issue("platform-replay-harness", "persistent_storage_write_allowed", "native bridge API replay/idempotency harness must not allow persistent storage writes", { platform }));
  }
  if (declaration.bridgeTransport !== "local_in_process_native_bridge") {
    issues.push(issue("platform-replay-harness", "invalid_bridge_transport", "native bridge API replay/idempotency harness must stay local in-process", { platform }));
  }
  if (nativePlatform && JSON.stringify(declaration.adapterFacade) !== JSON.stringify(expectedAdapterFacade(nativePlatform))) {
    issues.push(issue("platform-replay-harness", "adapter_facade_mismatch", "native bridge API replay/idempotency harness must consume canonical adapter facade", { platform }));
  }

  evaluateReplayCases(declaration, issues);

  for (const sourceFile of REQUIRED_SOURCE_FILES) {
    if (!declaration.sourceFiles.includes(sourceFile)) {
      issues.push(issue("platform-replay-harness", "source_file_missing", `native bridge API replay/idempotency harness source files must include ${sourceFile}`, {
        platform,
        ref: sourceFile,
      }));
    }
  }

  const expectedBindings = nativePlatform ? PLATFORM_BINDINGS[nativePlatform] : null;
  for (const key of [
    "adapterFacadeSourceFile",
    "replayHarnessSourceFile",
    "sharedReplayHarnessRef",
    "adapterFacadeRef",
    "callbackInterface",
    "idempotencyContractRef",
  ] as const) {
    if (!declaration.bindings?.[key] || (expectedBindings && declaration.bindings[key] !== expectedBindings[key])) {
      issues.push(issue("platform-replay-harness", "binding_missing", `native bridge API replay/idempotency harness binding ${key} must stay canonical`, {
        platform,
        ref: key,
      }));
    }
  }

  for (const [guard, enabled] of Object.entries(declaration.guards ?? {}) as [string, boolean][]) {
    if (enabled !== true) {
      issues.push(issue("platform-replay-harness", "replay_harness_guard_missing", `native bridge API replay/idempotency harness guard ${guard} must be enabled`, {
        platform,
        ref: guard,
      }));
    }
  }
  for (const guard of [
    "adapterFacadeRequired",
    "replayCasesMirrorFacadeCallbacks",
    "idempotencyKeysPinned",
    "localInProcessOnly",
    "noSubmitOnReplay",
    "noNetworkRequests",
    "noProductionMutation",
    "noPersistentStorageWrites",
    "noTokenIssuance",
    "noPlaintextLifecycleToken",
    "noPrivateKeyMaterial",
    "noTelegramBridgeAuth",
    "noBackgroundSigning",
    "noAutoApproval",
    "telemetryRedacted",
  ] as const) {
    if (declaration.guards?.[guard] !== true) {
      issues.push(issue("platform-replay-harness", "replay_harness_guard_missing", `native bridge API replay/idempotency harness guard ${guard} must be enabled`, {
        platform,
        ref: guard,
      }));
    }
  }
}

function evaluatePlatforms(
  declarations: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarnessDeclaration[],
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarnessIssue[],
) {
  const seen = new Set<string>();
  for (const declaration of declarations) {
    if (!isNativePlatform(String(declaration.platform))) {
      issues.push(issue("platform-replay-harness", "unsupported_platform", `unsupported native bridge API replay/idempotency harness platform ${declaration.platform}`, {
        platform: declaration.platform,
      }));
      continue;
    }
    if (seen.has(declaration.platform)) {
      issues.push(issue("platform-replay-harness", "duplicate_platform", `duplicate native bridge API replay/idempotency harness platform ${declaration.platform}`, {
        platform: declaration.platform,
      }));
    }
    seen.add(declaration.platform);
    evaluatePlatformDeclaration(declaration, issues);
  }

  for (const platform of DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS) {
    if (!seen.has(platform)) {
      issues.push(issue("platform-replay-harness", "platform_missing", `native bridge API replay/idempotency harness must include ${platform}`, { platform }));
    }
  }
}

function evaluateSources(
  sources: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarnessSourceSnapshot,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarnessIssue[],
) {
  const replayHarnessSources = requireSource(issues, "replay-harness-source", sources.replay_harness_sources);
  if (replayHarnessSources) {
    for (const marker of REQUIRED_REPLAY_SOURCE_MARKERS) {
      if (!replayHarnessSources.includes(marker)) {
        issues.push(issue("replay-harness-source", "replay_source_marker_missing", `replay harness source must include ${marker}`, { ref: marker }));
      }
    }
    for (const marker of FORBIDDEN_REPLAY_SOURCE_MARKERS) {
      if (replayHarnessSources.includes(marker)) {
        issues.push(issue("replay-harness-source", "replay_source_forbidden_marker", `replay harness source must not include ${marker}`, { ref: marker }));
      }
    }
  }

  const currentPublicSource = requireSource(issues, "current-public-server", sources.current_public_server_source);
  if (currentPublicSource) {
    for (const marker of FORBIDDEN_CURRENT_PUBLIC_MARKERS) {
      if (currentPublicSource.includes(marker)) {
        issues.push(issue("current-public-server", "current_public_issuance_marker_forbidden", `current public server source must not include runtime issuance marker ${marker}`, { ref: marker }));
      }
    }
  }

  const contractSource = requireSource(issues, "contract-document", sources.contract_document_source);
  if (contractSource) {
    for (const marker of REQUIRED_CONTRACT_MARKERS) {
      if (!contractSource.includes(marker)) {
        issues.push(issue("contract-document", "contract_marker_missing", `contract document must include ${marker}`, { ref: marker }));
      }
    }
  }

  const operationsSource = requireSource(issues, "operations-runbook", sources.operations_runbook_source);
  if (operationsSource) {
    for (const marker of REQUIRED_OPERATIONS_MARKERS) {
      if (!operationsSource.includes(marker)) {
        issues.push(issue("operations-runbook", "operations_marker_missing", `operations runbook must include ${marker}`, { ref: marker }));
      }
    }
  }

  const verifySource = requireSource(issues, "verify-script", sources.verify_script_source);
  if (verifySource && !verifySource.includes('["run", "check:token-bootstrap-native-local-confirmation-bridge-api-replay-idempotency-harness"]')) {
    issues.push(issue("verify-script", "verify_preflight_missing", "full verify must run native bridge API replay/idempotency harness preflight"));
  }

  const ciSource = requireSource(issues, "ci-workflow", sources.ci_workflow_source);
  if (ciSource) {
    if (!ciSource.includes("Run token bootstrap native-local-confirmation-bridge-api-replay-idempotency-harness preflight")) {
      issues.push(issue("ci-workflow", "ci_preflight_missing", "CI must expose native bridge API replay/idempotency harness as a named preflight"));
    }
    if (!ciSource.includes("npm run check:token-bootstrap-native-local-confirmation-bridge-api-replay-idempotency-harness")) {
      issues.push(issue("ci-workflow", "ci_preflight_missing", "CI must run native bridge API replay/idempotency harness preflight"));
    }
  }

  const deploySource = requireSource(issues, "deploy-script", sources.deploy_script_source);
  if (deploySource) {
    if (!deploySource.includes("CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_REPLAY_IDEMPOTENCY_HARNESS")) {
      issues.push(issue("deploy-script", "deploy_preflight_missing", "deploy script must expose native bridge API replay/idempotency harness emergency override"));
    }
    if (!deploySource.includes("npm run check:token-bootstrap-native-local-confirmation-bridge-api-replay-idempotency-harness")) {
      issues.push(issue("deploy-script", "deploy_preflight_missing", "deploy script must run native bridge API replay/idempotency harness preflight"));
    }
  }
}

export function createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarnessReferenceDeclarations():
  readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarnessDeclaration[] {
  return DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS.map((platform) => ({
    v: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_REPLAY_IDEMPOTENCY_HARNESS_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_REPLAY_IDEMPOTENCY_HARNESS_KIND,
    platform,
    harnessName: `phantom-${platform}-token-bootstrap-local-confirmation-bridge-api-replay-idempotency-harness`,
    harnessMarker: "native_local_confirmation_bridge_api_replay_idempotency_harness",
    currentServerState: "challenge_submit_public/disabled",
    publicTokenIssuance: "disabled",
    networkAccess: "forbidden",
    productionMutation: "forbidden",
    persistentStorageWrites: "forbidden",
    bridgeTransport: "local_in_process_native_bridge",
    adapterFacade: expectedAdapterFacade(platform),
    replayCases: REQUIRED_REPLAY_CASES,
    forbiddenReplayActions: FORBIDDEN_REPLAY_ACTIONS,
    sourceFiles: REQUIRED_SOURCE_FILES,
    bindings: PLATFORM_BINDINGS[platform],
    guards: {
      adapterFacadeRequired: true,
      replayCasesMirrorFacadeCallbacks: true,
      idempotencyKeysPinned: true,
      localInProcessOnly: true,
      noSubmitOnReplay: true,
      noNetworkRequests: true,
      noProductionMutation: true,
      noPersistentStorageWrites: true,
      noTokenIssuance: true,
      noPlaintextLifecycleToken: true,
      noPrivateKeyMaterial: true,
      noTelegramBridgeAuth: true,
      noBackgroundSigning: true,
      noAutoApproval: true,
      telemetryRedacted: true,
    },
  }));
}

export function createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarnessFixtureSet():
  DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarnessFixtureSet {
  return {
    v: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_REPLAY_IDEMPOTENCY_HARNESS_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_REPLAY_IDEMPOTENCY_HARNESS_FIXTURE_SET_KIND,
    required_native_local_confirmation_bridge_api_adapter_facade_status: "native_local_confirmation_bridge_api_adapter_facade_ready",
    required_platforms: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS,
    required_adapter_facade_callback_bindings: REQUIRED_ADAPTER_FACADE_CALLBACK_BINDINGS,
    required_replay_cases: REQUIRED_REPLAY_CASES,
    forbidden_replay_actions: FORBIDDEN_REPLAY_ACTIONS,
    required_source_files: REQUIRED_SOURCE_FILES,
    required_replay_source_markers: REQUIRED_REPLAY_SOURCE_MARKERS,
    forbidden_replay_source_markers: FORBIDDEN_REPLAY_SOURCE_MARKERS,
    forbidden_current_public_markers: FORBIDDEN_CURRENT_PUBLIC_MARKERS,
    required_contract_markers: REQUIRED_CONTRACT_MARKERS,
    required_operations_markers: REQUIRED_OPERATIONS_MARKERS,
    negative_fixture_cases: [
      {
        name: "adapter-facade-not-ready",
        expected_issue_statuses: ["native_local_confirmation_bridge_api_adapter_facade_not_ready"],
      },
      {
        name: "missing-desktop-replay-harness",
        expected_issue_statuses: ["platform_missing"],
      },
      {
        name: "android-case-order-drift",
        expected_issue_statuses: ["replay_case_order_mismatch"],
      },
      {
        name: "ios-idempotency-key-drift",
        expected_issue_statuses: ["idempotency_key_mismatch"],
      },
      {
        name: "desktop-submit-on-replay",
        expected_issue_statuses: ["replay_submit_present"],
      },
      {
        name: "missing-replay-source-marker",
        expected_issue_statuses: ["replay_source_marker_missing"],
      },
      {
        name: "forbidden-replay-source-network",
        expected_issue_statuses: ["replay_source_forbidden_marker"],
      },
      {
        name: "current-public-runtime-marker",
        expected_issue_statuses: ["current_public_issuance_marker_forbidden"],
      },
    ],
  };
}

export function evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarness(
  input: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarnessInput,
): DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarnessEvaluation {
  const issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarnessIssue[] = [];

  evaluateDependency(input, issues);
  evaluatePlatforms(input.replayHarnesses, issues);
  evaluateSources(input.sources, issues);

  if (issues.length > 0) {
    return {
      status: "not_ready",
      current_public_mount_state: "challenge_submit_public",
      current_issuance_mode: "disabled",
      target_future_issuance_mode: "enabled",
      issues,
    };
  }

  return {
    status: "native_local_confirmation_bridge_api_replay_idempotency_harness_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  };
}
