import {
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtureSet,
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReferenceFixtures,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtureDeclaration,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtureEvaluation,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTraceStep,
} from "./deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtures.js";
import {
  DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS,
  type DeviceLifecycleTokenBootstrapNativePlatform,
} from "./deviceLifecycleTokenBootstrapNativeClientContract.js";

export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_REPLAY_IDEMPOTENCY_HARNESS_VERSION = 1;
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_REPLAY_IDEMPOTENCY_HARNESS_KIND =
  "device-lifecycle-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-replay-idempotency-harness";
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_REPLAY_IDEMPOTENCY_HARNESS_FIXTURE_SET_KIND =
  "device-lifecycle-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-replay-idempotency-harness-fixture-set";

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyCase {
  caseName: string;
  index: number;
  sourcePayloadTraceIndex: number;
  adapterEventName: string;
  scenarioEventName: string;
  requestPayloadKind: string;
  responsePayloadKind: string;
  firstResult: string;
  replayResult: string;
  expectedIdempotencyKey: string;
  replayPolicy: string;
  idempotent: boolean;
  localOnly: boolean;
  dropWithoutExport: boolean;
  replaySafe: boolean;
  noExportOnReplay: boolean;
  noOsTelemetryOnReplay: boolean;
  noMutationOnReplay: boolean;
  noIssuanceOnReplay: boolean;
  noIdentifierFieldsOnReplay: boolean;
  noOsHandleFieldsOnReplay: boolean;
  sensitiveFieldsAbsent: readonly string[];
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarnessBindings {
  payloadFixtureSourceFile: string;
  replayHarnessSourceFile: string;
  sharedReplayHarnessRef: string;
  payloadFixtureRef: string;
  payloadReplayInterface: string;
  idempotencyContractRef: string;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarnessGuards {
  payloadFixturesRequired: boolean;
  replayCasesMirrorPayloadTrace: boolean;
  idempotencyKeysPinned: boolean;
  localInProcessOnly: boolean;
  dropWithoutExportOnly: boolean;
  noExportOnReplay: boolean;
  noOsTelemetryOnReplay: boolean;
  noNetworkRequests: boolean;
  noProductionMutation: boolean;
  noPersistentStorageWrites: boolean;
  noTokenIssuance: boolean;
  noIdentifiers: boolean;
  noOsTelemetryHandles: boolean;
  noBackgroundUpload: boolean;
  noPublicTokenIssuance: boolean;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarnessDeclaration {
  v: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_REPLAY_IDEMPOTENCY_HARNESS_VERSION;
  kind: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_REPLAY_IDEMPOTENCY_HARNESS_KIND | string;
  platform: DeviceLifecycleTokenBootstrapNativePlatform | string;
  harnessName: string;
  harnessMarker: "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_replay_idempotency_harness" | string;
  currentServerState: "challenge_submit_public/disabled" | string;
  publicTokenIssuance: "disabled" | "enabled";
  networkAccess: "forbidden" | "allowed";
  productionMutation: "forbidden" | "allowed";
  persistentStorageWrites: "forbidden" | "allowed";
  bridgeTransport: "local_in_process_native_bridge" | string;
  payloadFixtures: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtureDeclaration;
  replayCases: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyCase[];
  forbiddenReplayActions: readonly string[];
  sourceFiles: readonly string[];
  bindings: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarnessBindings;
  guards: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarnessGuards;
}

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarnessIssueStatus =
  | "replay_harness_version_mismatch"
  | "replay_harness_kind_mismatch"
  | "replay_harness_name_mismatch"
  | "invalid_current_state"
  | "public_issuance_enabled"
  | "network_or_mutation_allowed"
  | "persistent_storage_write_allowed"
  | "invalid_bridge_transport"
  | "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_fixtures_missing"
  | "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_fixtures_not_ready"
  | "payload_fixtures_mismatch"
  | "platform_missing"
  | "unsupported_platform"
  | "duplicate_platform"
  | "replay_case_missing"
  | "replay_case_order_mismatch"
  | "replay_case_policy_mismatch"
  | "idempotency_key_mismatch"
  | "replay_export_present"
  | "replay_os_telemetry_present"
  | "replay_mutation_present"
  | "replay_issuance_present"
  | "replay_identifier_present"
  | "replay_os_handle_present"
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

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarnessComponent =
  | "bridge-api-diagnostic-sink-platform-adapter-payload-replay-idempotency-harness"
  | "native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-fixtures"
  | "platform-diagnostic-sink-adapter-payload-replay-harness"
  | "replay-harness-source"
  | "current-public-server"
  | "contract-document"
  | "operations-runbook"
  | "verify-script"
  | "ci-workflow"
  | "deploy-script";

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarnessIssue {
  component: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarnessComponent;
  status: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarnessIssueStatus;
  detail: string;
  platform?: DeviceLifecycleTokenBootstrapNativePlatform | string;
  ref?: string;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarnessSourceSnapshot {
  current_public_server_source?: string;
  replay_harness_sources?: string;
  contract_document_source?: string;
  operations_runbook_source?: string;
  verify_script_source?: string;
  ci_workflow_source?: string;
  deploy_script_source?: string;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarnessInput {
  replayHarnesses: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarnessDeclaration[];
  sources: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarnessSourceSnapshot;
  native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_fixtures_evaluation?:
    DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtureEvaluation;
}

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarnessEvaluation =
  | {
      status: "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_replay_idempotency_harness_ready";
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
      issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarnessIssue[];
    };

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarnessNegativeCase {
  name: string;
  expected_issue_statuses: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarnessIssueStatus[];
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarnessFixtureSet {
  v: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_REPLAY_IDEMPOTENCY_HARNESS_VERSION;
  kind: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_REPLAY_IDEMPOTENCY_HARNESS_FIXTURE_SET_KIND;
  required_native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_fixtures_status:
    "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_fixtures_ready";
  required_platforms: readonly DeviceLifecycleTokenBootstrapNativePlatform[];
  required_payload_trace: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTraceStep[];
  required_replay_cases: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyCase[];
  forbidden_replay_actions: readonly string[];
  required_source_files: readonly string[];
  required_replay_source_markers: readonly string[];
  forbidden_replay_source_markers: readonly string[];
  forbidden_current_public_markers: readonly string[];
  required_contract_markers: readonly string[];
  required_operations_markers: readonly string[];
  negative_fixture_cases: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarnessNegativeCase[];
}

const ABSENT_SENSITIVE_FIELDS = [
  "challenge_secret",
  "challenge_nonce",
  "challenge_ref",
  "signed_envelope",
  "plaintext_lifecycle_token",
  "lifecycle_auth_token",
  "token_hash",
  "signing_private_key",
  "device_private_key",
  "private_key_ref",
  "telegram_init_data",
  "telegram_user_id",
  "bot_token",
  "account_id",
  "user_id",
  "device_id",
  "session_id",
  "ip_address",
  "user_agent",
  "os_telemetry_handle",
  "crash_report_handle",
  "console_handle",
  "file_handle",
  "clipboard_handle",
  "debug_handle",
  "network_request",
  "mutation_request",
  "issuance_request",
  "public_token_issuance",
] as const;

const REQUIRED_PAYLOAD_TRACE = createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtureSet()
  .required_payload_trace;

function replayCaseFromPayloadTrace(
  step: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTraceStep,
): DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyCase {
  return {
    caseName: `duplicate_${step.caseName}`,
    index: step.index,
    sourcePayloadTraceIndex: step.index,
    adapterEventName: step.adapterEventName,
    scenarioEventName: step.scenarioEventName,
    requestPayloadKind: step.request.kind,
    responsePayloadKind: step.response.kind,
    firstResult: "redacted_payload_dropped_without_export",
    replayResult: "same_redacted_drop_result_returned",
    expectedIdempotencyKey: `tb-diagnostic-sink-payload-idem:${step.index}:${step.adapterEventName}:${step.request.kind}`,
    replayPolicy: "same_payload_hash_drop_without_export",
    idempotent: true,
    localOnly: true,
    dropWithoutExport: true,
    replaySafe: true,
    noExportOnReplay: true,
    noOsTelemetryOnReplay: true,
    noMutationOnReplay: true,
    noIssuanceOnReplay: true,
    noIdentifierFieldsOnReplay: true,
    noOsHandleFieldsOnReplay: true,
    sensitiveFieldsAbsent: ABSENT_SENSITIVE_FIELDS,
  };
}

const REQUIRED_REPLAY_CASES = REQUIRED_PAYLOAD_TRACE.map(replayCaseFromPayloadTrace) as
  readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyCase[];

const FORBIDDEN_REPLAY_ACTIONS = [
  "os_network_telemetry_call",
  "os_crash_reporting_call",
  "os_console_dump_call",
  "os_file_write_call",
  "os_clipboard_export_call",
  "os_debug_export_call",
  "background_upload_call",
  "network_request",
  "production_mutation",
  "persistent_storage_write",
  "mutation_request",
  "issuance_request",
  "public_token_issuance",
  "identifier_export",
  "os_handle_export",
] as const;

const REQUIRED_SOURCE_FILES = [
  "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness.mjs",
  "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness.mjs",
  "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness.mjs",
  "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness.mjs",
  "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtures.mjs",
  "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtures.mjs",
  "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtures.mjs",
  "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtures.mjs",
] as const;

const REQUIRED_REPLAY_SOURCE_MARKERS = [
  "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_replay_idempotency_harness",
  "TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_REPLAY_IDEMPOTENCY_HARNESS",
  "typed_bridge_api_diagnostic_sink_platform_adapter_payload_replay_idempotency_harness",
  "diagnostic_sink_platform_adapter_payload_replay_cases",
  "payload_fixtures_required",
  "idempotency_key",
  "replay_safe",
  "drop_without_export",
  "no_export_on_replay",
  "no_os_telemetry_on_replay",
  "no_identifier_fields",
  "no_os_handle_fields",
  "no_mutation_on_replay",
  "no_issuance_on_replay",
  "challenge_submit_public/disabled",
  "no_public_token_issuance",
] as const;

const FORBIDDEN_REPLAY_SOURCE_MARKERS = [
  "fetch(",
  "XMLHttpRequest",
  "WebSocket(",
  "axios.",
  "analytics.",
  "Sentry.",
  "Crashlytics.",
  "captureException(",
  "recordException(",
  "console.log(",
  "console.error(",
  "writeFileSync",
  "appendFileSync",
  "localStorage",
  "sessionStorage",
  "IndexedDB",
  "AsyncStorage",
  "SharedPreferences",
  "UserDefaults",
  "UIPasteboard",
  "ClipboardManager",
  "challengeSecret:",
  "lifecycleAuthToken:",
  "signingPrivateKey:",
  "telegramInitData:",
  "deviceId:",
  "accountId:",
  "userId:",
  "sessionId:",
  "ipAddress:",
  "userAgent:",
  "osTelemetryHandle:",
  "crashReportHandle:",
  "fileHandle:",
  "clipboardHandle:",
  "debugHandle:",
  "mutationRequest:",
  "issuanceRequest:",
  "public_token_issuance:",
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
  "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_replay_idempotency_harness",
  "typed native bridge API diagnostic sink platform adapter payload replay/idempotency harness",
  "checked diagnostic sink platform adapter payload fixtures",
  "challenge_submit_public/disabled",
  "idempotency key",
  "replay safe",
  "drop-without-export",
  "no export on replay",
  "no OS telemetry on replay",
  "no identifier fields",
  "no OS telemetry handles",
  "no mutation on replay",
  "no issuance on replay",
  "no public token issuance",
] as const;

const REQUIRED_OPERATIONS_MARKERS = [
  "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_replay_idempotency_harness",
  "npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-replay-idempotency-harness",
  "CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_REPLAY_IDEMPOTENCY_HARNESS=0",
  "typed native bridge API diagnostic sink platform adapter payload replay/idempotency harness",
  "challenge_submit_public/disabled",
] as const;

const PLATFORM_PAYLOAD_FIXTURE_SOURCE_FILES: Record<DeviceLifecycleTokenBootstrapNativePlatform, string> = {
  android: "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtures.mjs",
  ios: "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtures.mjs",
  desktop: "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtures.mjs",
};

const PLATFORM_REPLAY_HARNESS_SOURCE_FILES: Record<DeviceLifecycleTokenBootstrapNativePlatform, string> = {
  android: "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness.mjs",
  ios: "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness.mjs",
  desktop: "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness.mjs",
};

const PLATFORM_PAYLOAD_REPLAY_INTERFACES: Record<DeviceLifecycleTokenBootstrapNativePlatform, string> = {
  android: "AndroidNativeLocalConfirmationDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness",
  ios: "IosNativeLocalConfirmationDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness",
  desktop: "DesktopNativeLocalConfirmationDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness",
};

const PLATFORM_BINDINGS: Record<DeviceLifecycleTokenBootstrapNativePlatform, DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarnessBindings> = {
  android: {
    payloadFixtureSourceFile: PLATFORM_PAYLOAD_FIXTURE_SOURCE_FILES.android,
    replayHarnessSourceFile: PLATFORM_REPLAY_HARNESS_SOURCE_FILES.android,
    sharedReplayHarnessRef: "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness.mjs",
    payloadFixtureRef: PLATFORM_PAYLOAD_FIXTURE_SOURCE_FILES.android,
    payloadReplayInterface: PLATFORM_PAYLOAD_REPLAY_INTERFACES.android,
    idempotencyContractRef: "docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_REPLAY_IDEMPOTENCY_HARNESS.md#replay-cases",
  },
  ios: {
    payloadFixtureSourceFile: PLATFORM_PAYLOAD_FIXTURE_SOURCE_FILES.ios,
    replayHarnessSourceFile: PLATFORM_REPLAY_HARNESS_SOURCE_FILES.ios,
    sharedReplayHarnessRef: "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness.mjs",
    payloadFixtureRef: PLATFORM_PAYLOAD_FIXTURE_SOURCE_FILES.ios,
    payloadReplayInterface: PLATFORM_PAYLOAD_REPLAY_INTERFACES.ios,
    idempotencyContractRef: "docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_REPLAY_IDEMPOTENCY_HARNESS.md#replay-cases",
  },
  desktop: {
    payloadFixtureSourceFile: PLATFORM_PAYLOAD_FIXTURE_SOURCE_FILES.desktop,
    replayHarnessSourceFile: PLATFORM_REPLAY_HARNESS_SOURCE_FILES.desktop,
    sharedReplayHarnessRef: "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness.mjs",
    payloadFixtureRef: PLATFORM_PAYLOAD_FIXTURE_SOURCE_FILES.desktop,
    payloadReplayInterface: PLATFORM_PAYLOAD_REPLAY_INTERFACES.desktop,
    idempotencyContractRef: "docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_REPLAY_IDEMPOTENCY_HARNESS.md#replay-cases",
  },
};

function issue(
  component: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarnessComponent,
  status: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarnessIssueStatus,
  detail: string,
  extras: Partial<Omit<DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarnessIssue, "component" | "status" | "detail">> = {},
): DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarnessIssue {
  return { component, status, detail, ...extras };
}

function isNativePlatform(value: string): value is DeviceLifecycleTokenBootstrapNativePlatform {
  return DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS.includes(value as DeviceLifecycleTokenBootstrapNativePlatform);
}

function requireSource(
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarnessIssue[],
  component: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarnessComponent,
  source: string | undefined,
): string | null {
  if (!source) {
    issues.push(issue(component, "source_missing", `${component} source is required for diagnostic sink platform adapter payload replay/idempotency checks`));
    return null;
  }
  return source;
}

function expectedPayloadFixtures(platform: DeviceLifecycleTokenBootstrapNativePlatform):
  DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtureDeclaration {
  return createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReferenceFixtures()
    .find((declaration) => declaration.platform === platform)!;
}

function replayCaseShape(cases: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyCase[]) {
  return cases.map((caseItem) => ({
    caseName: caseItem.caseName,
    index: caseItem.index,
    sourcePayloadTraceIndex: caseItem.sourcePayloadTraceIndex,
    adapterEventName: caseItem.adapterEventName,
    scenarioEventName: caseItem.scenarioEventName,
    requestPayloadKind: caseItem.requestPayloadKind,
    responsePayloadKind: caseItem.responsePayloadKind,
  }));
}

function evaluateDependency(
  input: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarnessInput,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarnessIssue[],
) {
  if (!input.native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_fixtures_evaluation) {
    issues.push(issue(
      "native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-fixtures",
      "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_fixtures_missing",
      "diagnostic sink platform adapter payload replay/idempotency harness must depend on payload fixture readiness",
    ));
    return;
  }

  if (
    input.native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_fixtures_evaluation.status !==
    "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_fixtures_ready"
  ) {
    issues.push(issue(
      "native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-fixtures",
      "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_fixtures_not_ready",
      "diagnostic sink platform adapter payload fixtures must be ready before replay/idempotency harness declarations are accepted",
    ));
  }
}

function evaluateReplayCases(
  declaration: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarnessDeclaration,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarnessIssue[],
) {
  if (!declaration.replayCases || declaration.replayCases.length === 0) {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-replay-harness", "replay_case_missing", "diagnostic sink platform adapter payload replay harness must include replay cases", {
      platform: declaration.platform,
    }));
    return;
  }

  if (JSON.stringify(replayCaseShape(declaration.replayCases)) !== JSON.stringify(replayCaseShape(REQUIRED_REPLAY_CASES))) {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-replay-harness", "replay_case_order_mismatch", "diagnostic sink platform adapter payload replay cases must mirror the payload trace", {
      platform: declaration.platform,
    }));
  }

  const expectedByIndex = new Map<number, DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyCase>(
    REQUIRED_REPLAY_CASES.map((caseItem) => [caseItem.index, caseItem]),
  );
  for (const caseItem of declaration.replayCases) {
    const expected = expectedByIndex.get(caseItem.index);
    if (!expected) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-replay-harness", "replay_case_order_mismatch", "diagnostic sink platform adapter payload replay case index is not canonical", {
        platform: declaration.platform,
        ref: String(caseItem.index),
      }));
      continue;
    }

    if (caseItem.localOnly !== true || caseItem.idempotent !== true || caseItem.replaySafe !== true || caseItem.dropWithoutExport !== true) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-replay-harness", "replay_case_policy_mismatch", "diagnostic sink platform adapter payload replay cases must stay local, idempotent, replay-safe, and drop without export", {
        platform: declaration.platform,
        ref: `${caseItem.index}:${caseItem.caseName}`,
      }));
    }
    if (caseItem.expectedIdempotencyKey !== expected.expectedIdempotencyKey) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-replay-harness", "idempotency_key_mismatch", "diagnostic sink platform adapter payload replay cases must preserve pinned idempotency keys", {
        platform: declaration.platform,
        ref: `${caseItem.index}:${caseItem.caseName}`,
      }));
    }
    if (
      caseItem.replayPolicy !== expected.replayPolicy ||
      caseItem.firstResult !== expected.firstResult ||
      caseItem.replayResult !== expected.replayResult
    ) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-replay-harness", "replay_case_policy_mismatch", "diagnostic sink platform adapter payload replay cases must preserve canonical replay policy", {
        platform: declaration.platform,
        ref: `${caseItem.index}:${caseItem.caseName}`,
      }));
    }
    if (caseItem.noExportOnReplay !== true) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-replay-harness", "replay_export_present", "diagnostic sink platform adapter payload replay must not export on replay", {
        platform: declaration.platform,
        ref: `${caseItem.index}:${caseItem.caseName}`,
      }));
    }
    if (caseItem.noOsTelemetryOnReplay !== true) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-replay-harness", "replay_os_telemetry_present", "diagnostic sink platform adapter payload replay must not call OS telemetry", {
        platform: declaration.platform,
        ref: `${caseItem.index}:${caseItem.caseName}`,
      }));
    }
    if (caseItem.noMutationOnReplay !== true) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-replay-harness", "replay_mutation_present", "diagnostic sink platform adapter payload replay must not mutate production state", {
        platform: declaration.platform,
        ref: `${caseItem.index}:${caseItem.caseName}`,
      }));
    }
    if (caseItem.noIssuanceOnReplay !== true) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-replay-harness", "replay_issuance_present", "diagnostic sink platform adapter payload replay must not issue tokens", {
        platform: declaration.platform,
        ref: `${caseItem.index}:${caseItem.caseName}`,
      }));
    }
    if (caseItem.noIdentifierFieldsOnReplay !== true) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-replay-harness", "replay_identifier_present", "diagnostic sink platform adapter payload replay must not expose identifiers", {
        platform: declaration.platform,
        ref: `${caseItem.index}:${caseItem.caseName}`,
      }));
    }
    if (caseItem.noOsHandleFieldsOnReplay !== true) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-replay-harness", "replay_os_handle_present", "diagnostic sink platform adapter payload replay must not expose OS telemetry handles", {
        platform: declaration.platform,
        ref: `${caseItem.index}:${caseItem.caseName}`,
      }));
    }
    for (const field of ABSENT_SENSITIVE_FIELDS) {
      if (!caseItem.sensitiveFieldsAbsent.includes(field)) {
        issues.push(issue("platform-diagnostic-sink-adapter-payload-replay-harness", "replay_identifier_present", "diagnostic sink platform adapter payload replay cases must preserve sensitive-field exclusions", {
          platform: declaration.platform,
          ref: `${caseItem.index}:${caseItem.caseName}:${field}`,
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
      issues.push(issue("platform-diagnostic-sink-adapter-payload-replay-harness", "replay_harness_guard_missing", `diagnostic sink platform adapter payload replay harness must forbid ${forbidden}`, {
        platform: declaration.platform,
        ref: forbidden,
      }));
    }
    if (serializedReplay.includes(`"allowed_${forbidden}"`)) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-replay-harness", "replay_export_present", `diagnostic sink platform adapter payload replay harness must not allow ${forbidden}`, {
        platform: declaration.platform,
        ref: forbidden,
      }));
    }
  }
}

function evaluatePlatformDeclaration(
  declaration: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarnessDeclaration,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarnessIssue[],
) {
  const platform = declaration.platform;
  const nativePlatform = isNativePlatform(String(platform))
    ? (String(platform) as DeviceLifecycleTokenBootstrapNativePlatform)
    : null;
  if (declaration.v !== DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_REPLAY_IDEMPOTENCY_HARNESS_VERSION) {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-replay-harness", "replay_harness_version_mismatch", "diagnostic sink platform adapter payload replay harness version mismatch", { platform }));
  }
  if (declaration.kind !== DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_REPLAY_IDEMPOTENCY_HARNESS_KIND) {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-replay-harness", "replay_harness_kind_mismatch", "diagnostic sink platform adapter payload replay harness kind mismatch", { platform }));
  }
  if (declaration.harnessName !== `phantom-${platform}-token-bootstrap-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-replay-idempotency-harness`) {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-replay-harness", "replay_harness_name_mismatch", "diagnostic sink platform adapter payload replay harness name mismatch", { platform }));
  }
  if (declaration.currentServerState !== "challenge_submit_public/disabled") {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-replay-harness", "invalid_current_state", "diagnostic sink platform adapter payload replay harness must describe disabled public bootstrap state", { platform }));
  }
  if (declaration.publicTokenIssuance !== "disabled") {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-replay-harness", "public_issuance_enabled", "diagnostic sink platform adapter payload replay harness must not enable public token issuance", { platform }));
  }
  if (declaration.networkAccess !== "forbidden" || declaration.productionMutation !== "forbidden") {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-replay-harness", "network_or_mutation_allowed", "diagnostic sink platform adapter payload replay harness must not allow network access or production mutation", { platform }));
  }
  if (declaration.persistentStorageWrites !== "forbidden") {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-replay-harness", "persistent_storage_write_allowed", "diagnostic sink platform adapter payload replay harness must not write persistent storage", { platform }));
  }
  if (declaration.bridgeTransport !== "local_in_process_native_bridge") {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-replay-harness", "invalid_bridge_transport", "diagnostic sink platform adapter payload replay harness must stay local in-process", { platform }));
  }
  if (nativePlatform && JSON.stringify(declaration.payloadFixtures) !== JSON.stringify(expectedPayloadFixtures(nativePlatform))) {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-replay-harness", "payload_fixtures_mismatch", "diagnostic sink platform adapter payload replay harness must consume the checked payload fixture declaration", { platform }));
  }
  if (nativePlatform && JSON.stringify(declaration.bindings) !== JSON.stringify(PLATFORM_BINDINGS[nativePlatform])) {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-replay-harness", "binding_missing", `${nativePlatform} diagnostic sink platform adapter payload replay bindings must remain canonical`, { platform }));
  }

  evaluateReplayCases(declaration, issues);

  for (const sourceFile of REQUIRED_SOURCE_FILES) {
    if (!declaration.sourceFiles.includes(sourceFile)) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-replay-harness", "source_file_missing", `diagnostic sink platform adapter payload replay harness must reference ${sourceFile}`, {
        platform,
        ref: sourceFile,
      }));
    }
  }

  const guards = declaration.guards;
  if (
    !guards?.payloadFixturesRequired ||
    !guards.replayCasesMirrorPayloadTrace ||
    !guards.idempotencyKeysPinned ||
    !guards.localInProcessOnly ||
    !guards.dropWithoutExportOnly ||
    !guards.noExportOnReplay ||
    !guards.noOsTelemetryOnReplay ||
    !guards.noNetworkRequests ||
    !guards.noProductionMutation ||
    !guards.noPersistentStorageWrites ||
    !guards.noTokenIssuance ||
    !guards.noIdentifiers ||
    !guards.noOsTelemetryHandles ||
    !guards.noBackgroundUpload ||
    !guards.noPublicTokenIssuance
  ) {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-replay-harness", "replay_harness_guard_missing", "diagnostic sink platform adapter payload replay guards must all be true", { platform }));
  }
}

function evaluatePlatforms(
  declarations: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarnessDeclaration[],
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarnessIssue[],
) {
  const seen = new Set<string>();
  for (const declaration of declarations) {
    if (!isNativePlatform(String(declaration.platform))) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-replay-harness", "unsupported_platform", `unsupported diagnostic sink platform adapter payload replay platform ${declaration.platform}`, { platform: declaration.platform }));
      continue;
    }
    if (seen.has(declaration.platform)) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-replay-harness", "duplicate_platform", `duplicate diagnostic sink platform adapter payload replay platform ${declaration.platform}`, { platform: declaration.platform }));
    }
    seen.add(declaration.platform);
    evaluatePlatformDeclaration(declaration, issues);
  }

  for (const platform of DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS) {
    if (!seen.has(platform)) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-replay-harness", "platform_missing", `diagnostic sink platform adapter payload replay harness must include ${platform}`, { platform }));
    }
  }
}

function evaluateSources(
  sources: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarnessSourceSnapshot,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarnessIssue[],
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
  if (verifySource && !verifySource.includes('["run", "check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-replay-idempotency-harness"]')) {
    issues.push(issue("verify-script", "verify_preflight_missing", "full verify must run diagnostic sink platform adapter payload replay/idempotency preflight"));
  }

  const ciSource = requireSource(issues, "ci-workflow", sources.ci_workflow_source);
  if (ciSource) {
    if (!ciSource.includes("Run token bootstrap native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-replay-idempotency-harness preflight")) {
      issues.push(issue("ci-workflow", "ci_preflight_missing", "CI must expose diagnostic sink platform adapter payload replay/idempotency harness as a named preflight"));
    }
    if (!ciSource.includes("npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-replay-idempotency-harness")) {
      issues.push(issue("ci-workflow", "ci_preflight_missing", "CI must run diagnostic sink platform adapter payload replay/idempotency harness preflight"));
    }
  }

  const deploySource = requireSource(issues, "deploy-script", sources.deploy_script_source);
  if (deploySource) {
    if (!deploySource.includes("CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_REPLAY_IDEMPOTENCY_HARNESS")) {
      issues.push(issue("deploy-script", "deploy_preflight_missing", "deploy script must expose diagnostic sink platform adapter payload replay/idempotency emergency override"));
    }
    if (!deploySource.includes("npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-replay-idempotency-harness")) {
      issues.push(issue("deploy-script", "deploy_preflight_missing", "deploy script must run diagnostic sink platform adapter payload replay/idempotency preflight"));
    }
  }
}

export function createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarnessReferenceDeclarations():
  readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarnessDeclaration[] {
  return DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS.map((platform) => ({
    v: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_REPLAY_IDEMPOTENCY_HARNESS_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_REPLAY_IDEMPOTENCY_HARNESS_KIND,
    platform,
    harnessName: `phantom-${platform}-token-bootstrap-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-replay-idempotency-harness`,
    harnessMarker: "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_replay_idempotency_harness",
    currentServerState: "challenge_submit_public/disabled",
    publicTokenIssuance: "disabled",
    networkAccess: "forbidden",
    productionMutation: "forbidden",
    persistentStorageWrites: "forbidden",
    bridgeTransport: "local_in_process_native_bridge",
    payloadFixtures: expectedPayloadFixtures(platform),
    replayCases: REQUIRED_REPLAY_CASES,
    forbiddenReplayActions: FORBIDDEN_REPLAY_ACTIONS,
    sourceFiles: REQUIRED_SOURCE_FILES,
    bindings: PLATFORM_BINDINGS[platform],
    guards: {
      payloadFixturesRequired: true,
      replayCasesMirrorPayloadTrace: true,
      idempotencyKeysPinned: true,
      localInProcessOnly: true,
      dropWithoutExportOnly: true,
      noExportOnReplay: true,
      noOsTelemetryOnReplay: true,
      noNetworkRequests: true,
      noProductionMutation: true,
      noPersistentStorageWrites: true,
      noTokenIssuance: true,
      noIdentifiers: true,
      noOsTelemetryHandles: true,
      noBackgroundUpload: true,
      noPublicTokenIssuance: true,
    },
  }));
}

export function createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarnessFixtureSet():
  DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarnessFixtureSet {
  return {
    v: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_REPLAY_IDEMPOTENCY_HARNESS_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_REPLAY_IDEMPOTENCY_HARNESS_FIXTURE_SET_KIND,
    required_native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_fixtures_status:
      "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_fixtures_ready",
    required_platforms: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS,
    required_payload_trace: REQUIRED_PAYLOAD_TRACE,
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
        name: "payload-fixtures-not-ready",
        expected_issue_statuses: ["native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_fixtures_not_ready"],
      },
      {
        name: "missing-desktop-replay-harness",
        expected_issue_statuses: ["platform_missing"],
      },
      {
        name: "android-replay-order-drift",
        expected_issue_statuses: ["replay_case_order_mismatch"],
      },
      {
        name: "ios-idempotency-key-drift",
        expected_issue_statuses: ["idempotency_key_mismatch"],
      },
      {
        name: "desktop-export-on-replay",
        expected_issue_statuses: ["replay_export_present"],
      },
      {
        name: "android-os-telemetry-on-replay",
        expected_issue_statuses: ["replay_os_telemetry_present"],
      },
      {
        name: "ios-identifier-on-replay",
        expected_issue_statuses: ["replay_identifier_present"],
      },
      {
        name: "missing-replay-source-marker",
        expected_issue_statuses: ["replay_source_marker_missing"],
      },
      {
        name: "forbidden-replay-source-os-handle",
        expected_issue_statuses: ["replay_source_forbidden_marker"],
      },
      {
        name: "current-public-runtime-marker",
        expected_issue_statuses: ["current_public_issuance_marker_forbidden"],
      },
    ],
  };
}

export function evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness(
  input: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarnessInput,
): DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarnessEvaluation {
  const issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarnessIssue[] = [];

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
    status: "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_replay_idempotency_harness_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  };
}
