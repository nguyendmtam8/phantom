import {
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReferenceStubs,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiStubDeclaration,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiStubsEvaluation,
} from "./deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiStubs.js";
import {
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeCallback,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationForbiddenBridgeCallback,
} from "./deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdapters.js";
import {
  DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS,
  type DeviceLifecycleTokenBootstrapNativePlatform,
} from "./deviceLifecycleTokenBootstrapNativeClientContract.js";

export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_SCENARIO_HARNESS_VERSION = 1;
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_SCENARIO_HARNESS_KIND =
  "device-lifecycle-token-bootstrap-native-local-confirmation-bridge-api-scenario-harness";
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_SCENARIO_HARNESS_FIXTURE_KIND =
  "device-lifecycle-token-bootstrap-native-local-confirmation-bridge-api-scenario-harness-fixtures";

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarnessBindings {
  bridgeApiStubSourceFile: string;
  bridgeAdapterRef: string;
  harnessSourceFile: string;
  platformSourceFile: string;
  sharedHarnessRef: string;
  callbackInterface: string;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioTraceStep {
  index: number;
  callback: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeCallback | string;
  phase:
    | "challenge_read"
    | "screen_review_challenge"
    | "sdk_load_challenge"
    | "platform_local_auth"
    | "screen_local_auth_success"
    | "sdk_local_auth_success"
    | "screen_explicit_approval"
    | "local_only_signing_preview"
    | "encrypted_delivery_preview"
    | "rollback_to_disabled"
    | string;
  outcome: string;
  localOnly: boolean;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarnessGuards {
  deterministicCallbackTrace: boolean;
  bridgeApiStubContractRequired: boolean;
  localInProcessOnly: boolean;
  challengeReadonlyFirst: boolean;
  localConfirmationBeforeSigning: boolean;
  signingPreviewLocalOnly: boolean;
  encryptedDeliveryPreviewBeforeRollback: boolean;
  rollbackAlwaysLast: boolean;
  noSubmitAction: boolean;
  noNetworkRequests: boolean;
  noProductionMutation: boolean;
  noPersistentStorageWrites: boolean;
  noTokenIssuance: boolean;
  noBackgroundSigning: boolean;
  noPlaintextRequesterToken: boolean;
  telemetryRedacted: boolean;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarnessDeclaration {
  v: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_SCENARIO_HARNESS_VERSION;
  kind: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_SCENARIO_HARNESS_KIND | string;
  platform: DeviceLifecycleTokenBootstrapNativePlatform | string;
  harnessName: string;
  harnessMarker: "native_local_confirmation_bridge_api_scenario_harness" | string;
  currentServerState: "challenge_submit_public/disabled" | string;
  publicTokenIssuance: "disabled" | "enabled";
  networkAccess: "forbidden" | "allowed";
  productionMutation: "forbidden" | "allowed";
  persistentStorageWrites: "forbidden" | "allowed";
  bridgeTransport: "local_in_process_native_bridge" | string;
  bridgeApiStub: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiStubDeclaration;
  callbackTrace: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioTraceStep[];
  forbiddenBridgeCallbacks: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationForbiddenBridgeCallback[];
  sourceFiles: readonly string[];
  bindings: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarnessBindings;
  guards: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarnessGuards;
}

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarnessIssueStatus =
  | "scenario_harness_version_mismatch"
  | "scenario_harness_kind_mismatch"
  | "scenario_harness_name_mismatch"
  | "invalid_current_state"
  | "public_issuance_enabled"
  | "network_or_mutation_allowed"
  | "persistent_storage_write_allowed"
  | "invalid_bridge_transport"
  | "native_local_confirmation_bridge_api_stubs_missing"
  | "native_local_confirmation_bridge_api_stubs_not_ready"
  | "bridge_api_stub_mismatch"
  | "platform_missing"
  | "unsupported_platform"
  | "duplicate_platform"
  | "callback_trace_missing"
  | "callback_trace_order_mismatch"
  | "callback_trace_local_only_missing"
  | "forbidden_bridge_callback_present"
  | "source_file_missing"
  | "binding_missing"
  | "scenario_guard_missing"
  | "source_missing"
  | "scenario_source_marker_missing"
  | "scenario_source_forbidden_marker"
  | "current_public_issuance_marker_forbidden"
  | "contract_marker_missing"
  | "operations_marker_missing"
  | "verify_preflight_missing"
  | "ci_preflight_missing"
  | "deploy_preflight_missing";

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarnessComponent =
  | "bridge-api-scenario-harness"
  | "native-local-confirmation-bridge-api-stubs"
  | "platform-scenario-harness"
  | "scenario-harness-source"
  | "current-public-server"
  | "contract-document"
  | "operations-runbook"
  | "verify-script"
  | "ci-workflow"
  | "deploy-script";

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarnessIssue {
  component: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarnessComponent;
  status: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarnessIssueStatus;
  detail: string;
  platform?: DeviceLifecycleTokenBootstrapNativePlatform | string;
  ref?: string;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarnessSourceSnapshot {
  current_public_server_source?: string;
  scenario_harness_sources?: string;
  contract_document_source?: string;
  operations_runbook_source?: string;
  verify_script_source?: string;
  ci_workflow_source?: string;
  deploy_script_source?: string;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarnessInput {
  harnesses: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarnessDeclaration[];
  sources: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarnessSourceSnapshot;
  native_local_confirmation_bridge_api_stubs_evaluation?: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiStubsEvaluation;
}

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarnessEvaluation =
  | {
      status: "native_local_confirmation_bridge_api_scenario_harness_ready";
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
      issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarnessIssue[];
    };

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarnessNegativeFixtureCase {
  name: string;
  expected_issue_statuses: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarnessIssueStatus[];
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarnessFixtureSet {
  v: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_SCENARIO_HARNESS_VERSION;
  kind: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_SCENARIO_HARNESS_FIXTURE_KIND;
  required_native_local_confirmation_bridge_api_stubs_status: "native_local_confirmation_bridge_api_stubs_ready";
  required_platforms: readonly DeviceLifecycleTokenBootstrapNativePlatform[];
  required_callback_trace: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioTraceStep[];
  forbidden_bridge_callbacks: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationForbiddenBridgeCallback[];
  required_source_files: readonly string[];
  required_scenario_source_markers: readonly string[];
  forbidden_scenario_source_markers: readonly string[];
  forbidden_current_public_markers: readonly string[];
  required_contract_markers: readonly string[];
  required_operations_markers: readonly string[];
  negative_fixture_cases: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarnessNegativeFixtureCase[];
}

const REQUIRED_CALLBACK_TRACE = [
  {
    index: 1,
    callback: "load_challenge_readonly_bridge",
    phase: "challenge_read",
    outcome: "challenge_loaded_readonly",
    localOnly: true,
  },
  {
    index: 2,
    callback: "reduce_screen_event_bridge",
    phase: "screen_review_challenge",
    outcome: "platform_local_auth_prompt",
    localOnly: true,
  },
  {
    index: 3,
    callback: "reduce_sdk_event_bridge",
    phase: "sdk_load_challenge",
    outcome: "challenge_loaded_readonly",
    localOnly: true,
  },
  {
    index: 4,
    callback: "start_platform_local_auth_bridge",
    phase: "platform_local_auth",
    outcome: "awaiting_local_confirmation",
    localOnly: true,
  },
  {
    index: 5,
    callback: "reduce_screen_event_bridge",
    phase: "screen_local_auth_success",
    outcome: "explicit_approve_or_cancel",
    localOnly: true,
  },
  {
    index: 6,
    callback: "reduce_sdk_event_bridge",
    phase: "sdk_local_auth_success",
    outcome: "local_confirmation_approved",
    localOnly: true,
  },
  {
    index: 7,
    callback: "reduce_screen_event_bridge",
    phase: "screen_explicit_approval",
    outcome: "signed_envelope_ready_local_only",
    localOnly: true,
  },
  {
    index: 8,
    callback: "build_signed_envelope_local_only_bridge",
    phase: "local_only_signing_preview",
    outcome: "signing_envelope_local_only",
    localOnly: true,
  },
  {
    index: 9,
    callback: "prepare_encrypted_delivery_preview_bridge",
    phase: "encrypted_delivery_preview",
    outcome: "awaiting_encrypted_delivery",
    localOnly: true,
  },
  {
    index: 10,
    callback: "rollback_to_disabled_bridge",
    phase: "rollback_to_disabled",
    outcome: "rollback_to_disabled",
    localOnly: true,
  },
] as const satisfies readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioTraceStep[];

const FORBIDDEN_BRIDGE_CALLBACKS = [
  "issue_challenge_bridge",
  "submit_signed_envelope_bridge",
  "issue_lifecycle_token_bridge",
  "rotate_lifecycle_token_bridge",
  "persist_lifecycle_token_bridge",
  "network_request_bridge",
  "background_signing_bridge",
  "auto_approve_bridge",
] as const satisfies readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationForbiddenBridgeCallback[];

const REQUIRED_SOURCE_FILES = [
  "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiScenarioHarness.mjs",
  "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiScenarioHarness.mjs",
  "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiScenarioHarness.mjs",
  "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiScenarioHarness.mjs",
  "native/android/token-bootstrap/NativeLocalConfirmationBridgeAdapter.kt",
  "native/ios/token-bootstrap/NativeLocalConfirmationBridgeAdapter.swift",
  "native/desktop/token-bootstrap/NativeLocalConfirmationBridgeAdapter.ts",
  "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeAdapter.mjs",
  "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeAdapter.mjs",
  "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeAdapter.mjs",
] as const;

const REQUIRED_SCENARIO_SOURCE_MARKERS = [
  "native_local_confirmation_bridge_api_scenario_harness",
  "TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_SCENARIO_HARNESS",
  "deterministic_callback_trace",
  "local_in_process_native_bridge",
  "challenge_submit_public/disabled",
  "load_challenge_readonly_bridge",
  "start_platform_local_auth_bridge",
  "reduce_screen_event_bridge",
  "reduce_sdk_event_bridge",
  "build_signed_envelope_local_only_bridge",
  "prepare_encrypted_delivery_preview_bridge",
  "rollback_to_disabled_bridge",
  "no_network_access",
  "no_production_mutation",
  "no_public_token_issuance",
  "no_submit_action",
] as const;

const FORBIDDEN_SCENARIO_SOURCE_MARKERS = [
  "submitSignedEnvelope",
  "issueLifecycleToken",
  "rotateLifecycleToken",
  "persistLifecycleToken",
  "issueChallenge",
  "networkRequestBridge",
  "backgroundSigningBridge",
  "autoApproveBridge",
  "fetch(",
  "XMLHttpRequest",
  "WebSocket",
  "axios",
  "net.request",
  "URLSession",
  "HttpURLConnection",
  "OkHttpClient",
  "Retrofit",
  "SharedPreferences",
  "UserDefaults",
  "localStorage",
  "sessionStorage",
  "indexedDB",
  "writeFile",
  "writeFileSync",
  "mkdirSync",
  "keytar.setPassword",
  "safeStorage.encryptString",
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
  "rotateDeviceLifecycleAppAuthToken",
] as const;

const REQUIRED_CONTRACT_MARKERS = [
  "native_local_confirmation_bridge_api_scenario_harness",
  "deterministic native bridge API scenario harness",
  "callback trace",
  "checked bridge API stubs",
  "challenge_submit_public/disabled",
  "no network access",
  "no production mutation",
  "no public token issuance",
  "no submit action",
] as const;

const REQUIRED_OPERATIONS_MARKERS = [
  "native_local_confirmation_bridge_api_scenario_harness",
  "npm run check:token-bootstrap-native-local-confirmation-bridge-api-scenario-harness",
  "CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_SCENARIO_HARNESS=0",
  "deterministic native bridge API scenario harness",
  "challenge_submit_public/disabled",
] as const;

const PLATFORM_HARNESS_SOURCE_FILES: Record<DeviceLifecycleTokenBootstrapNativePlatform, string> = {
  android: "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiScenarioHarness.mjs",
  ios: "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiScenarioHarness.mjs",
  desktop: "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiScenarioHarness.mjs",
};

const PLATFORM_BRIDGE_API_STUB_SOURCE_FILES: Record<DeviceLifecycleTokenBootstrapNativePlatform, string> = {
  android: "native/android/token-bootstrap/NativeLocalConfirmationBridgeAdapter.kt",
  ios: "native/ios/token-bootstrap/NativeLocalConfirmationBridgeAdapter.swift",
  desktop: "native/desktop/token-bootstrap/NativeLocalConfirmationBridgeAdapter.ts",
};

const PLATFORM_BRIDGE_ADAPTER_REFS: Record<DeviceLifecycleTokenBootstrapNativePlatform, string> = {
  android: "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeAdapter.mjs",
  ios: "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeAdapter.mjs",
  desktop: "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeAdapter.mjs",
};

const PLATFORM_BINDINGS: Record<DeviceLifecycleTokenBootstrapNativePlatform, DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarnessBindings> = {
  android: {
    bridgeApiStubSourceFile: PLATFORM_BRIDGE_API_STUB_SOURCE_FILES.android,
    bridgeAdapterRef: PLATFORM_BRIDGE_ADAPTER_REFS.android,
    harnessSourceFile: PLATFORM_HARNESS_SOURCE_FILES.android,
    platformSourceFile: PLATFORM_BRIDGE_API_STUB_SOURCE_FILES.android,
    sharedHarnessRef: "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiScenarioHarness.mjs",
    callbackInterface: "NativeLocalConfirmationBridgeAdapterCallbacks",
  },
  ios: {
    bridgeApiStubSourceFile: PLATFORM_BRIDGE_API_STUB_SOURCE_FILES.ios,
    bridgeAdapterRef: PLATFORM_BRIDGE_ADAPTER_REFS.ios,
    harnessSourceFile: PLATFORM_HARNESS_SOURCE_FILES.ios,
    platformSourceFile: PLATFORM_BRIDGE_API_STUB_SOURCE_FILES.ios,
    sharedHarnessRef: "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiScenarioHarness.mjs",
    callbackInterface: "NativeLocalConfirmationBridgeAdapterCallbacks",
  },
  desktop: {
    bridgeApiStubSourceFile: PLATFORM_BRIDGE_API_STUB_SOURCE_FILES.desktop,
    bridgeAdapterRef: PLATFORM_BRIDGE_ADAPTER_REFS.desktop,
    harnessSourceFile: PLATFORM_HARNESS_SOURCE_FILES.desktop,
    platformSourceFile: PLATFORM_BRIDGE_API_STUB_SOURCE_FILES.desktop,
    sharedHarnessRef: "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiScenarioHarness.mjs",
    callbackInterface: "NativeLocalConfirmationBridgeAdapterCallbacks",
  },
};

function issue(
  component: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarnessComponent,
  status: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarnessIssueStatus,
  detail: string,
  extras: Partial<Omit<DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarnessIssue, "component" | "status" | "detail">> = {},
): DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarnessIssue {
  return { component, status, detail, ...extras };
}

function isNativePlatform(value: string): value is DeviceLifecycleTokenBootstrapNativePlatform {
  return DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS.includes(value as DeviceLifecycleTokenBootstrapNativePlatform);
}

function requireSource(
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarnessIssue[],
  component: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarnessComponent,
  source: string | undefined,
): string | null {
  if (!source) {
    issues.push(issue(component, "source_missing", `${component} source is required for native local-confirmation bridge API scenario harness checks`));
    return null;
  }
  return source;
}

function expectedBridgeApiStub(platform: DeviceLifecycleTokenBootstrapNativePlatform): DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiStubDeclaration {
  return createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReferenceStubs().find((stub) => stub.platform === platform)!;
}

function traceIdentity(trace: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioTraceStep[]) {
  return trace.map((step) => ({
    index: step.index,
    callback: step.callback,
    phase: step.phase,
    outcome: step.outcome,
    localOnly: step.localOnly,
  }));
}

function evaluateDependency(
  input: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarnessInput,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarnessIssue[],
) {
  if (!input.native_local_confirmation_bridge_api_stubs_evaluation) {
    issues.push(issue(
      "native-local-confirmation-bridge-api-stubs",
      "native_local_confirmation_bridge_api_stubs_missing",
      "native local-confirmation bridge API scenario harness must depend on bridge API stub readiness",
    ));
    return;
  }

  if (input.native_local_confirmation_bridge_api_stubs_evaluation.status !== "native_local_confirmation_bridge_api_stubs_ready") {
    issues.push(issue(
      "native-local-confirmation-bridge-api-stubs",
      "native_local_confirmation_bridge_api_stubs_not_ready",
      "checked bridge API stubs must be ready before scenario harnesses are accepted",
    ));
  }
}

function evaluatePlatformHarness(
  harness: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarnessDeclaration,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarnessIssue[],
) {
  if (harness.v !== DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_SCENARIO_HARNESS_VERSION) {
    issues.push(issue("platform-scenario-harness", "scenario_harness_version_mismatch", "native local-confirmation bridge API scenario harness version mismatch", { platform: harness.platform }));
  }
  if (harness.kind !== DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_SCENARIO_HARNESS_KIND) {
    issues.push(issue("platform-scenario-harness", "scenario_harness_kind_mismatch", "native local-confirmation bridge API scenario harness kind mismatch", { platform: harness.platform }));
  }
  if (harness.harnessName !== `phantom-${harness.platform}-token-bootstrap-local-confirmation-bridge-api-scenario-harness`) {
    issues.push(issue("platform-scenario-harness", "scenario_harness_name_mismatch", "native local-confirmation bridge API scenario harness name mismatch", { platform: harness.platform }));
  }
  if (harness.currentServerState !== "challenge_submit_public/disabled") {
    issues.push(issue("platform-scenario-harness", "invalid_current_state", "native local-confirmation bridge API scenario harness must describe disabled public bootstrap state", { platform: harness.platform }));
  }
  if (harness.publicTokenIssuance !== "disabled") {
    issues.push(issue("platform-scenario-harness", "public_issuance_enabled", "native local-confirmation bridge API scenario harness must not enable public token issuance", { platform: harness.platform }));
  }
  if (harness.networkAccess !== "forbidden" || harness.productionMutation !== "forbidden") {
    issues.push(issue("platform-scenario-harness", "network_or_mutation_allowed", "native local-confirmation bridge API scenario harness must not allow network access or production mutation", { platform: harness.platform }));
  }
  if (harness.persistentStorageWrites !== "forbidden") {
    issues.push(issue("platform-scenario-harness", "persistent_storage_write_allowed", "native local-confirmation bridge API scenario harness must not write persistent storage", { platform: harness.platform }));
  }
  if (harness.bridgeTransport !== "local_in_process_native_bridge") {
    issues.push(issue("platform-scenario-harness", "invalid_bridge_transport", "native local-confirmation bridge API scenario harness must use local in-process transport", { platform: harness.platform }));
  }

  if (isNativePlatform(harness.platform)) {
    if (JSON.stringify(harness.bridgeApiStub) !== JSON.stringify(expectedBridgeApiStub(harness.platform))) {
      issues.push(issue("platform-scenario-harness", "bridge_api_stub_mismatch", "native local-confirmation bridge API scenario harness must consume the checked bridge API stub declaration", { platform: harness.platform }));
    }
    if (JSON.stringify(harness.bindings) !== JSON.stringify(PLATFORM_BINDINGS[harness.platform])) {
      issues.push(issue("platform-scenario-harness", "binding_missing", `${harness.platform} bridge API scenario harness bindings must remain canonical`, { platform: harness.platform }));
    }
    if (!harness.sourceFiles.includes(PLATFORM_HARNESS_SOURCE_FILES[harness.platform])) {
      issues.push(issue("platform-scenario-harness", "source_file_missing", `${harness.platform} bridge API scenario harness must reference its source file`, {
        platform: harness.platform,
        ref: PLATFORM_HARNESS_SOURCE_FILES[harness.platform],
      }));
    }
  }

  if (!harness.callbackTrace || harness.callbackTrace.length === 0) {
    issues.push(issue("platform-scenario-harness", "callback_trace_missing", "native local-confirmation bridge API scenario harness must include a callback trace", { platform: harness.platform }));
  } else if (JSON.stringify(traceIdentity(harness.callbackTrace)) !== JSON.stringify(traceIdentity(REQUIRED_CALLBACK_TRACE))) {
    issues.push(issue("platform-scenario-harness", "callback_trace_order_mismatch", "native local-confirmation bridge API scenario harness callback trace must stay canonical", { platform: harness.platform }));
  }

  for (const step of harness.callbackTrace ?? []) {
    if (step.localOnly !== true) {
      issues.push(issue("platform-scenario-harness", "callback_trace_local_only_missing", "native local-confirmation bridge API scenario harness callback trace must be local-only", {
        platform: harness.platform,
        ref: `${step.index}:${step.callback}`,
      }));
    }
  }

  for (const forbidden of FORBIDDEN_BRIDGE_CALLBACKS) {
    if ((harness.callbackTrace ?? []).some((step) => step.callback === forbidden) || !harness.forbiddenBridgeCallbacks.includes(forbidden)) {
      issues.push(issue("platform-scenario-harness", "forbidden_bridge_callback_present", `native local-confirmation bridge API scenario harness must forbid ${forbidden}`, {
        platform: harness.platform,
        ref: forbidden,
      }));
    }
  }

  for (const sourceFile of REQUIRED_SOURCE_FILES) {
    if (!harness.sourceFiles.includes(sourceFile)) {
      issues.push(issue("platform-scenario-harness", "source_file_missing", `native local-confirmation bridge API scenario harness must reference ${sourceFile}`, {
        platform: harness.platform,
        ref: sourceFile,
      }));
    }
  }

  const guards = harness.guards;
  if (
    !guards?.deterministicCallbackTrace ||
    !guards.bridgeApiStubContractRequired ||
    !guards.localInProcessOnly ||
    !guards.challengeReadonlyFirst ||
    !guards.localConfirmationBeforeSigning ||
    !guards.signingPreviewLocalOnly ||
    !guards.encryptedDeliveryPreviewBeforeRollback ||
    !guards.rollbackAlwaysLast ||
    !guards.noSubmitAction ||
    !guards.noNetworkRequests ||
    !guards.noProductionMutation ||
    !guards.noPersistentStorageWrites ||
    !guards.noTokenIssuance ||
    !guards.noBackgroundSigning ||
    !guards.noPlaintextRequesterToken ||
    !guards.telemetryRedacted
  ) {
    issues.push(issue("platform-scenario-harness", "scenario_guard_missing", "native local-confirmation bridge API scenario harness guards must all be true", { platform: harness.platform }));
  }
}

function evaluatePlatformHarnesses(
  harnesses: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarnessDeclaration[],
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarnessIssue[],
) {
  const seen = new Set<DeviceLifecycleTokenBootstrapNativePlatform>();

  for (const harness of harnesses) {
    if (!isNativePlatform(harness.platform)) {
      issues.push(issue("platform-scenario-harness", "unsupported_platform", `unsupported native local-confirmation bridge API scenario harness platform ${harness.platform}`, { platform: harness.platform }));
      continue;
    }
    if (seen.has(harness.platform)) {
      issues.push(issue("platform-scenario-harness", "duplicate_platform", `duplicate native local-confirmation bridge API scenario harness platform ${harness.platform}`, { platform: harness.platform }));
    }
    seen.add(harness.platform);
    evaluatePlatformHarness(harness, issues);
  }

  for (const platform of DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS) {
    if (!seen.has(platform)) {
      issues.push(issue("platform-scenario-harness", "platform_missing", `native local-confirmation bridge API scenario harnesses must include ${platform}`, { platform }));
    }
  }
}

function evaluateSources(
  sources: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarnessSourceSnapshot,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarnessIssue[],
) {
  const scenarioHarnessSources = requireSource(issues, "scenario-harness-source", sources.scenario_harness_sources);
  if (scenarioHarnessSources) {
    for (const marker of REQUIRED_SCENARIO_SOURCE_MARKERS) {
      if (!scenarioHarnessSources.includes(marker)) {
        issues.push(issue("scenario-harness-source", "scenario_source_marker_missing", `scenario harness source must include ${marker}`, { ref: marker }));
      }
    }
    for (const marker of FORBIDDEN_SCENARIO_SOURCE_MARKERS) {
      if (scenarioHarnessSources.includes(marker)) {
        issues.push(issue("scenario-harness-source", "scenario_source_forbidden_marker", `scenario harness source must not include ${marker}`, { ref: marker }));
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
  if (verifySource && !verifySource.includes('["run", "check:token-bootstrap-native-local-confirmation-bridge-api-scenario-harness"]')) {
    issues.push(issue("verify-script", "verify_preflight_missing", "full verify must run token-bootstrap native local-confirmation bridge API scenario harness preflight"));
  }

  const ciSource = requireSource(issues, "ci-workflow", sources.ci_workflow_source);
  if (ciSource) {
    if (!ciSource.includes("Run token bootstrap native-local-confirmation-bridge-api-scenario-harness preflight")) {
      issues.push(issue("ci-workflow", "ci_preflight_missing", "CI must expose token-bootstrap native-local-confirmation-bridge-api-scenario-harness as a named preflight"));
    }
    if (!ciSource.includes("npm run check:token-bootstrap-native-local-confirmation-bridge-api-scenario-harness")) {
      issues.push(issue("ci-workflow", "ci_preflight_missing", "CI must run token-bootstrap native local-confirmation bridge API scenario harness preflight"));
    }
  }

  const deploySource = requireSource(issues, "deploy-script", sources.deploy_script_source);
  if (deploySource) {
    if (!deploySource.includes("CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_SCENARIO_HARNESS")) {
      issues.push(issue("deploy-script", "deploy_preflight_missing", "deploy script must expose native local-confirmation bridge API scenario harness emergency override"));
    }
    if (!deploySource.includes("npm run check:token-bootstrap-native-local-confirmation-bridge-api-scenario-harness")) {
      issues.push(issue("deploy-script", "deploy_preflight_missing", "deploy script must run token-bootstrap native local-confirmation bridge API scenario harness preflight"));
    }
  }
}

export function createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioReferenceHarnesses():
  readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarnessDeclaration[] {
  return DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS.map((platform) => ({
    v: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_SCENARIO_HARNESS_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_SCENARIO_HARNESS_KIND,
    platform,
    harnessName: `phantom-${platform}-token-bootstrap-local-confirmation-bridge-api-scenario-harness`,
    harnessMarker: "native_local_confirmation_bridge_api_scenario_harness",
    currentServerState: "challenge_submit_public/disabled",
    publicTokenIssuance: "disabled",
    networkAccess: "forbidden",
    productionMutation: "forbidden",
    persistentStorageWrites: "forbidden",
    bridgeTransport: "local_in_process_native_bridge",
    bridgeApiStub: expectedBridgeApiStub(platform),
    callbackTrace: REQUIRED_CALLBACK_TRACE,
    forbiddenBridgeCallbacks: FORBIDDEN_BRIDGE_CALLBACKS,
    sourceFiles: REQUIRED_SOURCE_FILES,
    bindings: PLATFORM_BINDINGS[platform],
    guards: {
      deterministicCallbackTrace: true,
      bridgeApiStubContractRequired: true,
      localInProcessOnly: true,
      challengeReadonlyFirst: true,
      localConfirmationBeforeSigning: true,
      signingPreviewLocalOnly: true,
      encryptedDeliveryPreviewBeforeRollback: true,
      rollbackAlwaysLast: true,
      noSubmitAction: true,
      noNetworkRequests: true,
      noProductionMutation: true,
      noPersistentStorageWrites: true,
      noTokenIssuance: true,
      noBackgroundSigning: true,
      noPlaintextRequesterToken: true,
      telemetryRedacted: true,
    },
  }));
}

export function createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarnessFixtureSet():
  DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarnessFixtureSet {
  return {
    v: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_SCENARIO_HARNESS_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_SCENARIO_HARNESS_FIXTURE_KIND,
    required_native_local_confirmation_bridge_api_stubs_status: "native_local_confirmation_bridge_api_stubs_ready",
    required_platforms: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS,
    required_callback_trace: REQUIRED_CALLBACK_TRACE,
    forbidden_bridge_callbacks: FORBIDDEN_BRIDGE_CALLBACKS,
    required_source_files: REQUIRED_SOURCE_FILES,
    required_scenario_source_markers: REQUIRED_SCENARIO_SOURCE_MARKERS,
    forbidden_scenario_source_markers: FORBIDDEN_SCENARIO_SOURCE_MARKERS,
    forbidden_current_public_markers: FORBIDDEN_CURRENT_PUBLIC_MARKERS,
    required_contract_markers: REQUIRED_CONTRACT_MARKERS,
    required_operations_markers: REQUIRED_OPERATIONS_MARKERS,
    negative_fixture_cases: [
      {
        name: "bridge-api-stubs-not-ready",
        expected_issue_statuses: ["native_local_confirmation_bridge_api_stubs_not_ready"],
      },
      {
        name: "missing-ios-scenario-harness",
        expected_issue_statuses: ["platform_missing"],
      },
      {
        name: "android-bridge-api-stub-drift",
        expected_issue_statuses: ["bridge_api_stub_mismatch"],
      },
      {
        name: "ios-callback-trace-order-drift",
        expected_issue_statuses: ["callback_trace_order_mismatch"],
      },
      {
        name: "desktop-public-issuance-enabled",
        expected_issue_statuses: ["public_issuance_enabled"],
      },
      {
        name: "forbidden-submit-callback",
        expected_issue_statuses: ["forbidden_bridge_callback_present"],
      },
      {
        name: "missing-rollback-callback",
        expected_issue_statuses: ["callback_trace_order_mismatch"],
      },
      {
        name: "missing-scenario-source-marker",
        expected_issue_statuses: ["scenario_source_marker_missing"],
      },
      {
        name: "forbidden-scenario-network-client",
        expected_issue_statuses: ["scenario_source_forbidden_marker"],
      },
      {
        name: "current-public-runtime-marker",
        expected_issue_statuses: ["current_public_issuance_marker_forbidden"],
      },
    ],
  };
}

export function evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarness(
  input: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarnessInput,
): DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarnessEvaluation {
  const issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarnessIssue[] = [];

  evaluateDependency(input, issues);
  evaluatePlatformHarnesses(input.harnesses, issues);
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
    status: "native_local_confirmation_bridge_api_scenario_harness_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  };
}
