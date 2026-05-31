import {
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarnessFixtureSet,
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarnessReferenceDeclarations,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFailureRollbackCase,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarnessDeclaration,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarnessEvaluation,
} from "./deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness.js";
import {
  DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS,
  type DeviceLifecycleTokenBootstrapNativePlatform,
} from "./deviceLifecycleTokenBootstrapNativeClientContract.js";

export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_TELEMETRY_REDACTION_HARNESS_VERSION = 1;
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_TELEMETRY_REDACTION_HARNESS_KIND =
  "device-lifecycle-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-telemetry-redaction-harness";
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_TELEMETRY_REDACTION_HARNESS_FIXTURE_SET_KIND =
  "device-lifecycle-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-telemetry-redaction-harness-fixture-set";

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionCase {
  caseName: string;
  index: number;
  sourceFailureCaseIndex: number;
  sourceReplayCaseIndex: number;
  sourcePayloadTraceIndex: number;
  adapterEventName: string;
  scenarioEventName: string;
  requestPayloadKind: string;
  responsePayloadKind: string;
  diagnosticPayloadKind: "redacted_local_diagnostic_payload" | string;
  diagnosticEventName: string;
  severity: "info" | "warn";
  safeFields: readonly string[];
  redactedFields: readonly string[];
  idempotencyKeyHandling: "redacted_local_hash_only" | string;
  payloadHashHandling: "local_stable_hash_only" | string;
  diagnosticEnvelopeHandling: "metadata_only_no_payload_export" | string;
  rollbackTargetState: "challenge_submit_public/disabled" | string;
  localOnly: boolean;
  deterministicEvent: boolean;
  boundedPayload: boolean;
  redactionRequired: boolean;
  noExport: boolean;
  noOsTelemetry: boolean;
  noNetworkRequests: boolean;
  noPersistentStorageWrites: boolean;
  noProductionMutation: boolean;
  noTokenIssuance: boolean;
  noPublicTokenIssuance: boolean;
  noIdentifierFields: boolean;
  noOsHandleFields: boolean;
  noTokenMaterial: boolean;
  noPrivateKeyReference: boolean;
  noTelegramAuthArtifact: boolean;
  sensitiveFieldsAbsent: readonly string[];
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarnessBindings {
  failureRollbackHarnessSourceFile: string;
  telemetryRedactionHarnessSourceFile: string;
  sharedTelemetryRedactionHarnessRef: string;
  failureRollbackHarnessRef: string;
  payloadTelemetryInterface: string;
  telemetryContractRef: string;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarnessGuards {
  failureRollbackHarnessRequired: boolean;
  telemetryCasesMirrorFailureCases: boolean;
  idempotencyKeysRedacted: boolean;
  payloadHashesLocalOnly: boolean;
  deterministicEventsOnly: boolean;
  boundedPayloads: boolean;
  localInProcessOnly: boolean;
  redactionRequired: boolean;
  noExport: boolean;
  noOsTelemetry: boolean;
  noNetworkRequests: boolean;
  noProductionMutation: boolean;
  noPersistentStorageWrites: boolean;
  noTokenIssuance: boolean;
  noIdentifiers: boolean;
  noOsTelemetryHandles: boolean;
  noTokenMaterial: boolean;
  noPrivateKeyReferences: boolean;
  noTelegramAuthArtifacts: boolean;
  noBackgroundUpload: boolean;
  noPublicTokenIssuance: boolean;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarnessDeclaration {
  v: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_TELEMETRY_REDACTION_HARNESS_VERSION;
  kind: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_TELEMETRY_REDACTION_HARNESS_KIND | string;
  platform: DeviceLifecycleTokenBootstrapNativePlatform | string;
  harnessName: string;
  harnessMarker: "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_telemetry_redaction_harness" | string;
  currentServerState: "challenge_submit_public/disabled" | string;
  publicTokenIssuance: "disabled" | "enabled";
  networkAccess: "forbidden" | "allowed";
  productionMutation: "forbidden" | "allowed";
  persistentStorageWrites: "forbidden" | "allowed";
  bridgeTransport: "local_in_process_native_bridge" | string;
  failureRollbackHarness: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarnessDeclaration;
  telemetryCases: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionCase[];
  forbiddenTelemetryActions: readonly string[];
  forbiddenTelemetryFields: readonly string[];
  sourceFiles: readonly string[];
  bindings: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarnessBindings;
  guards: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarnessGuards;
}

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarnessIssueStatus =
  | "telemetry_redaction_harness_version_mismatch"
  | "telemetry_redaction_harness_kind_mismatch"
  | "telemetry_redaction_harness_name_mismatch"
  | "invalid_current_state"
  | "public_issuance_enabled"
  | "network_or_mutation_allowed"
  | "persistent_storage_write_allowed"
  | "invalid_bridge_transport"
  | "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_failure_rollback_harness_missing"
  | "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_failure_rollback_harness_not_ready"
  | "payload_failure_rollback_harness_mismatch"
  | "platform_missing"
  | "unsupported_platform"
  | "duplicate_platform"
  | "telemetry_case_missing"
  | "telemetry_case_order_mismatch"
  | "telemetry_case_policy_mismatch"
  | "telemetry_redaction_missing"
  | "telemetry_sensitive_field_present"
  | "telemetry_export_present"
  | "telemetry_os_telemetry_present"
  | "telemetry_mutation_present"
  | "telemetry_issuance_present"
  | "telemetry_identifier_present"
  | "telemetry_os_handle_present"
  | "source_file_missing"
  | "binding_missing"
  | "telemetry_redaction_guard_missing"
  | "source_missing"
  | "telemetry_source_marker_missing"
  | "telemetry_source_forbidden_marker"
  | "current_public_issuance_marker_forbidden"
  | "contract_marker_missing"
  | "operations_marker_missing"
  | "verify_preflight_missing"
  | "ci_preflight_missing"
  | "deploy_preflight_missing";

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarnessComponent =
  | "bridge-api-diagnostic-sink-platform-adapter-payload-telemetry-redaction-harness"
  | "native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-failure-rollback-harness"
  | "platform-diagnostic-sink-adapter-payload-telemetry-redaction-harness"
  | "telemetry-redaction-source"
  | "current-public-server"
  | "contract-document"
  | "operations-runbook"
  | "verify-script"
  | "ci-workflow"
  | "deploy-script";

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarnessIssue {
  component: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarnessComponent;
  status: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarnessIssueStatus;
  detail: string;
  platform?: DeviceLifecycleTokenBootstrapNativePlatform | string;
  ref?: string;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarnessSourceSnapshot {
  current_public_server_source?: string;
  telemetry_redaction_sources?: string;
  contract_document_source?: string;
  operations_runbook_source?: string;
  verify_script_source?: string;
  ci_workflow_source?: string;
  deploy_script_source?: string;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarnessInput {
  telemetryRedactionHarnesses: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarnessDeclaration[];
  sources: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarnessSourceSnapshot;
  native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_failure_rollback_harness_evaluation?:
    DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarnessEvaluation;
}

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarnessEvaluation =
  | {
      status: "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_telemetry_redaction_harness_ready";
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
      issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarnessIssue[];
    };

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarnessNegativeCase {
  name: string;
  expected_issue_statuses: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarnessIssueStatus[];
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarnessFixtureSet {
  v: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_TELEMETRY_REDACTION_HARNESS_VERSION;
  kind: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_TELEMETRY_REDACTION_HARNESS_FIXTURE_SET_KIND;
  required_native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_failure_rollback_harness_status:
    "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_failure_rollback_harness_ready";
  required_platforms: readonly DeviceLifecycleTokenBootstrapNativePlatform[];
  required_failure_cases: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFailureRollbackCase[];
  required_telemetry_cases: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionCase[];
  forbidden_telemetry_actions: readonly string[];
  forbidden_telemetry_fields: readonly string[];
  required_source_files: readonly string[];
  required_telemetry_source_markers: readonly string[];
  forbidden_telemetry_source_markers: readonly string[];
  forbidden_current_public_markers: readonly string[];
  required_contract_markers: readonly string[];
  required_operations_markers: readonly string[];
  negative_fixture_cases: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarnessNegativeCase[];
}

const SAFE_TELEMETRY_FIELDS = [
  "event",
  "platform",
  "case_name",
  "adapter_event",
  "scenario_event",
  "request_kind",
  "response_kind",
  "status",
  "severity",
  "retry_policy",
  "rollback_target",
  "redaction_version",
  "idempotency_key_scope",
  "payload_hash_scope",
  "correlation_scope",
] as const;

const REDACTED_TELEMETRY_FIELDS = [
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

const REQUIRED_FAILURE_CASES =
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarnessFixtureSet()
    .required_failure_cases;

function telemetryCaseFromFailureCase(
  source: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFailureRollbackCase,
): DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionCase {
  return {
    caseName: `redacted_diagnostic_${source.caseName}`,
    index: source.index,
    sourceFailureCaseIndex: source.index,
    sourceReplayCaseIndex: source.sourceReplayCaseIndex,
    sourcePayloadTraceIndex: source.sourcePayloadTraceIndex,
    adapterEventName: source.adapterEventName,
    scenarioEventName: source.scenarioEventName,
    requestPayloadKind: source.requestPayloadKind,
    responsePayloadKind: source.responsePayloadKind,
    diagnosticPayloadKind: "redacted_local_diagnostic_payload",
    diagnosticEventName: `token_bootstrap.diagnostic_sink_adapter_payload.${source.adapterEventName}.redacted_failure`,
    severity: source.noOsTelemetryOnFailure ? "info" : "warn",
    safeFields: SAFE_TELEMETRY_FIELDS,
    redactedFields: REDACTED_TELEMETRY_FIELDS,
    idempotencyKeyHandling: "redacted_local_hash_only",
    payloadHashHandling: "local_stable_hash_only",
    diagnosticEnvelopeHandling: "metadata_only_no_payload_export",
    rollbackTargetState: "challenge_submit_public/disabled",
    localOnly: true,
    deterministicEvent: true,
    boundedPayload: true,
    redactionRequired: true,
    noExport: true,
    noOsTelemetry: true,
    noNetworkRequests: true,
    noPersistentStorageWrites: true,
    noProductionMutation: true,
    noTokenIssuance: true,
    noPublicTokenIssuance: true,
    noIdentifierFields: true,
    noOsHandleFields: true,
    noTokenMaterial: true,
    noPrivateKeyReference: true,
    noTelegramAuthArtifact: true,
    sensitiveFieldsAbsent: REDACTED_TELEMETRY_FIELDS,
  };
}

const REQUIRED_TELEMETRY_CASES = REQUIRED_FAILURE_CASES.map(telemetryCaseFromFailureCase) as
  readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionCase[];

const FORBIDDEN_TELEMETRY_ACTIONS = [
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
  "payload_export",
  "diagnostic_export",
  "raw_idempotency_key_export",
  "raw_payload_export",
] as const;

const REQUIRED_SOURCE_FILES = [
  "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness.mjs",
  "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness.mjs",
  "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness.mjs",
  "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness.mjs",
  "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness.mjs",
  "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness.mjs",
  "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness.mjs",
  "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness.mjs",
] as const;

const REQUIRED_TELEMETRY_SOURCE_MARKERS = [
  "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_telemetry_redaction_harness",
  "TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_TELEMETRY_REDACTION_HARNESS",
  "typed_bridge_api_diagnostic_sink_platform_adapter_payload_telemetry_redaction_harness",
  "diagnostic_sink_platform_adapter_payload_telemetry_redaction_cases",
  "payload_failure_rollback_harness_required",
  "redacted_local_diagnostic_payload",
  "redacted_local_hash_only",
  "local_stable_hash_only",
  "metadata_only_no_payload_export",
  "deterministic_diagnostic_event",
  "bounded_diagnostic_payload",
  "redaction_required",
  "no_export",
  "no_os_telemetry",
  "no_identifier_fields",
  "no_os_handle_fields",
  "no_token_material",
  "no_private_key_reference",
  "no_telegram_auth_artifact",
  "challenge_submit_public/disabled",
  "no_public_token_issuance",
] as const;

const FORBIDDEN_TELEMETRY_SOURCE_MARKERS = [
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
  "challengeNonce:",
  "challengeRef:",
  "signedEnvelope:",
  "plaintextLifecycleToken:",
  "lifecycleAuthToken:",
  "tokenHash:",
  "signingPrivateKey:",
  "devicePrivateKey:",
  "privateKeyRef:",
  "telegramInitData:",
  "telegramUserId:",
  "botToken:",
  "accountId:",
  "userId:",
  "deviceId:",
  "sessionId:",
  "ipAddress:",
  "userAgent:",
  "osTelemetryHandle:",
  "crashReportHandle:",
  "consoleHandle:",
  "fileHandle:",
  "clipboardHandle:",
  "debugHandle:",
  "rawIdempotencyKey:",
  "rawPayload:",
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
  "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_telemetry_redaction_harness",
  "typed native bridge API diagnostic sink platform adapter payload telemetry/redaction harness",
  "checked diagnostic sink platform adapter payload failure/rollback harness",
  "challenge_submit_public/disabled",
  "redacted local diagnostic payload",
  "redacted local hash only",
  "local stable hash only",
  "metadata-only no payload export",
  "deterministic diagnostic event",
  "bounded diagnostic payload",
  "redaction required",
  "no export",
  "no OS telemetry",
  "no identifier fields",
  "no OS telemetry handles",
  "no token material",
  "no private-key reference",
  "no Telegram auth artifact",
  "no public token issuance",
] as const;

const REQUIRED_OPERATIONS_MARKERS = [
  "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_telemetry_redaction_harness",
  "npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-telemetry-redaction-harness",
  "CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_TELEMETRY_REDACTION_HARNESS=0",
  "typed native bridge API diagnostic sink platform adapter payload telemetry/redaction harness",
  "challenge_submit_public/disabled",
] as const;

const PLATFORM_FAILURE_ROLLBACK_HARNESS_SOURCE_FILES: Record<DeviceLifecycleTokenBootstrapNativePlatform, string> = {
  android: "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness.mjs",
  ios: "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness.mjs",
  desktop: "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness.mjs",
};

const PLATFORM_TELEMETRY_REDACTION_HARNESS_SOURCE_FILES: Record<DeviceLifecycleTokenBootstrapNativePlatform, string> = {
  android: "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness.mjs",
  ios: "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness.mjs",
  desktop: "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness.mjs",
};

const PLATFORM_PAYLOAD_TELEMETRY_INTERFACES: Record<DeviceLifecycleTokenBootstrapNativePlatform, string> = {
  android: "AndroidNativeLocalConfirmationDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness",
  ios: "IosNativeLocalConfirmationDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness",
  desktop: "DesktopNativeLocalConfirmationDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness",
};

const PLATFORM_BINDINGS: Record<DeviceLifecycleTokenBootstrapNativePlatform, DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarnessBindings> = {
  android: {
    failureRollbackHarnessSourceFile: PLATFORM_FAILURE_ROLLBACK_HARNESS_SOURCE_FILES.android,
    telemetryRedactionHarnessSourceFile: PLATFORM_TELEMETRY_REDACTION_HARNESS_SOURCE_FILES.android,
    sharedTelemetryRedactionHarnessRef: "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness.mjs",
    failureRollbackHarnessRef: PLATFORM_FAILURE_ROLLBACK_HARNESS_SOURCE_FILES.android,
    payloadTelemetryInterface: PLATFORM_PAYLOAD_TELEMETRY_INTERFACES.android,
    telemetryContractRef:
      "docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_TELEMETRY_REDACTION_HARNESS.md#telemetry-redaction-cases",
  },
  ios: {
    failureRollbackHarnessSourceFile: PLATFORM_FAILURE_ROLLBACK_HARNESS_SOURCE_FILES.ios,
    telemetryRedactionHarnessSourceFile: PLATFORM_TELEMETRY_REDACTION_HARNESS_SOURCE_FILES.ios,
    sharedTelemetryRedactionHarnessRef: "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness.mjs",
    failureRollbackHarnessRef: PLATFORM_FAILURE_ROLLBACK_HARNESS_SOURCE_FILES.ios,
    payloadTelemetryInterface: PLATFORM_PAYLOAD_TELEMETRY_INTERFACES.ios,
    telemetryContractRef:
      "docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_TELEMETRY_REDACTION_HARNESS.md#telemetry-redaction-cases",
  },
  desktop: {
    failureRollbackHarnessSourceFile: PLATFORM_FAILURE_ROLLBACK_HARNESS_SOURCE_FILES.desktop,
    telemetryRedactionHarnessSourceFile: PLATFORM_TELEMETRY_REDACTION_HARNESS_SOURCE_FILES.desktop,
    sharedTelemetryRedactionHarnessRef: "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness.mjs",
    failureRollbackHarnessRef: PLATFORM_FAILURE_ROLLBACK_HARNESS_SOURCE_FILES.desktop,
    payloadTelemetryInterface: PLATFORM_PAYLOAD_TELEMETRY_INTERFACES.desktop,
    telemetryContractRef:
      "docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_TELEMETRY_REDACTION_HARNESS.md#telemetry-redaction-cases",
  },
};

function isNativePlatform(value: string): value is DeviceLifecycleTokenBootstrapNativePlatform {
  return (DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS as readonly string[]).includes(value);
}

function expectedFailureRollbackHarness(
  platform: DeviceLifecycleTokenBootstrapNativePlatform,
): DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarnessDeclaration {
  const declaration = createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarnessReferenceDeclarations()
    .find((item) => item.platform === platform);
  if (!declaration) {
    throw new Error(`missing diagnostic sink platform adapter payload failure/rollback harness for ${platform}`);
  }
  return declaration;
}

function issue(
  component: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarnessComponent,
  status: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarnessIssueStatus,
  detail: string,
  options: { platform?: DeviceLifecycleTokenBootstrapNativePlatform | string; ref?: string } = {},
): DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarnessIssue {
  return { component, status, detail, ...options };
}

function requireSource(
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarnessIssue[],
  component: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarnessComponent,
  source: string | undefined,
): string | null {
  if (source && source.length > 0) {
    return source;
  }
  issues.push(issue(component, "source_missing", `${component} source is required`));
  return null;
}

function evaluateDependency(
  input: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarnessInput,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarnessIssue[],
) {
  const dependency = input.native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_failure_rollback_harness_evaluation;
  if (!dependency) {
    issues.push(issue(
      "native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-failure-rollback-harness",
      "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_failure_rollback_harness_missing",
      "diagnostic sink platform adapter payload telemetry/redaction harness requires payload failure/rollback readiness",
    ));
    return;
  }
  if (dependency.status !== "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_failure_rollback_harness_ready") {
    issues.push(issue(
      "native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-failure-rollback-harness",
      "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_failure_rollback_harness_not_ready",
      "diagnostic sink platform adapter payload telemetry/redaction harness requires ready payload failure/rollback harness",
    ));
  }
}

function evaluateTelemetryCases(
  declaration: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarnessDeclaration,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarnessIssue[],
) {
  if (declaration.telemetryCases.length !== REQUIRED_TELEMETRY_CASES.length) {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-telemetry-redaction-harness", "telemetry_case_missing", "diagnostic sink platform adapter payload telemetry/redaction harness must preserve all telemetry cases", {
      platform: declaration.platform,
    }));
  }

  for (let index = 0; index < REQUIRED_TELEMETRY_CASES.length; index += 1) {
    const actual = declaration.telemetryCases[index];
    const expected = REQUIRED_TELEMETRY_CASES[index];
    if (!actual) {
      continue;
    }
    if (
      actual.index !== expected.index ||
      actual.caseName !== expected.caseName ||
      actual.sourceFailureCaseIndex !== expected.sourceFailureCaseIndex ||
      actual.sourceReplayCaseIndex !== expected.sourceReplayCaseIndex ||
      actual.sourcePayloadTraceIndex !== expected.sourcePayloadTraceIndex ||
      actual.adapterEventName !== expected.adapterEventName ||
      actual.scenarioEventName !== expected.scenarioEventName ||
      actual.requestPayloadKind !== expected.requestPayloadKind ||
      actual.responsePayloadKind !== expected.responsePayloadKind ||
      actual.diagnosticEventName !== expected.diagnosticEventName
    ) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-telemetry-redaction-harness", "telemetry_case_order_mismatch", "diagnostic sink platform adapter payload telemetry/redaction cases must mirror payload failure/rollback cases", {
        platform: declaration.platform,
        ref: `${actual.index}:${actual.caseName}`,
      }));
    }
    if (
      actual.localOnly !== true ||
      actual.deterministicEvent !== true ||
      actual.boundedPayload !== true ||
      actual.redactionRequired !== true ||
      actual.rollbackTargetState !== "challenge_submit_public/disabled" ||
      actual.idempotencyKeyHandling !== "redacted_local_hash_only" ||
      actual.payloadHashHandling !== "local_stable_hash_only" ||
      actual.diagnosticEnvelopeHandling !== "metadata_only_no_payload_export"
    ) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-telemetry-redaction-harness", "telemetry_case_policy_mismatch", "diagnostic sink platform adapter payload telemetry/redaction cases must stay deterministic, bounded, and redacted", {
        platform: declaration.platform,
        ref: `${actual.index}:${actual.caseName}`,
      }));
    }
    if (!actual.noExport) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-telemetry-redaction-harness", "telemetry_export_present", "diagnostic sink platform adapter payload telemetry must not export payloads", {
        platform: declaration.platform,
        ref: `${actual.index}:${actual.caseName}`,
      }));
    }
    if (!actual.noOsTelemetry) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-telemetry-redaction-harness", "telemetry_os_telemetry_present", "diagnostic sink platform adapter payload telemetry must not call OS telemetry", {
        platform: declaration.platform,
        ref: `${actual.index}:${actual.caseName}`,
      }));
    }
    if (!actual.noProductionMutation) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-telemetry-redaction-harness", "telemetry_mutation_present", "diagnostic sink platform adapter payload telemetry must not mutate production state", {
        platform: declaration.platform,
        ref: `${actual.index}:${actual.caseName}`,
      }));
    }
    if (!actual.noTokenIssuance || !actual.noPublicTokenIssuance) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-telemetry-redaction-harness", "telemetry_issuance_present", "diagnostic sink platform adapter payload telemetry must not issue tokens", {
        platform: declaration.platform,
        ref: `${actual.index}:${actual.caseName}`,
      }));
    }
    if (!actual.noIdentifierFields) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-telemetry-redaction-harness", "telemetry_identifier_present", "diagnostic sink platform adapter payload telemetry must not expose identifiers", {
        platform: declaration.platform,
        ref: `${actual.index}:${actual.caseName}`,
      }));
    }
    if (!actual.noOsHandleFields) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-telemetry-redaction-harness", "telemetry_os_handle_present", "diagnostic sink platform adapter payload telemetry must not expose OS handles", {
        platform: declaration.platform,
        ref: `${actual.index}:${actual.caseName}`,
      }));
    }
    if (!actual.noTokenMaterial || !actual.noPrivateKeyReference || !actual.noTelegramAuthArtifact) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-telemetry-redaction-harness", "telemetry_redaction_missing", "diagnostic sink platform adapter payload telemetry must redact token material, private key refs, and Telegram auth", {
        platform: declaration.platform,
        ref: `${actual.index}:${actual.caseName}`,
      }));
    }

    for (const field of REDACTED_TELEMETRY_FIELDS) {
      if (!actual.redactedFields.includes(field) || !actual.sensitiveFieldsAbsent.includes(field)) {
        issues.push(issue("platform-diagnostic-sink-adapter-payload-telemetry-redaction-harness", "telemetry_redaction_missing", "diagnostic sink platform adapter payload telemetry must preserve redacted field exclusions", {
          platform: declaration.platform,
          ref: `${actual.index}:${actual.caseName}:${field}`,
        }));
      }
      if (actual.safeFields.includes(field)) {
        issues.push(issue("platform-diagnostic-sink-adapter-payload-telemetry-redaction-harness", "telemetry_sensitive_field_present", "diagnostic sink platform adapter payload telemetry must not allow sensitive fields", {
          platform: declaration.platform,
          ref: `${actual.index}:${actual.caseName}:${field}`,
        }));
      }
    }
  }

  for (const field of REDACTED_TELEMETRY_FIELDS) {
    if (!declaration.forbiddenTelemetryFields.includes(field)) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-telemetry-redaction-harness", "telemetry_redaction_missing", `diagnostic sink platform adapter payload telemetry must forbid ${field}`, {
        platform: declaration.platform,
        ref: field,
      }));
    }
  }

  const serializedTelemetry = JSON.stringify({
    telemetryCases: declaration.telemetryCases,
    forbiddenTelemetryActions: declaration.forbiddenTelemetryActions,
  });
  for (const forbidden of FORBIDDEN_TELEMETRY_ACTIONS) {
    if (!declaration.forbiddenTelemetryActions.includes(forbidden)) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-telemetry-redaction-harness", "telemetry_redaction_guard_missing", `diagnostic sink platform adapter payload telemetry must forbid ${forbidden}`, {
        platform: declaration.platform,
        ref: forbidden,
      }));
    }
    if (serializedTelemetry.includes(`"allowed_${forbidden}"`)) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-telemetry-redaction-harness", "telemetry_export_present", `diagnostic sink platform adapter payload telemetry must not allow ${forbidden}`, {
        platform: declaration.platform,
        ref: forbidden,
      }));
    }
  }
}

function evaluatePlatformDeclaration(
  declaration: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarnessDeclaration,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarnessIssue[],
) {
  const platform = declaration.platform;
  const nativePlatform = isNativePlatform(String(platform))
    ? (String(platform) as DeviceLifecycleTokenBootstrapNativePlatform)
    : null;
  if (declaration.v !== DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_TELEMETRY_REDACTION_HARNESS_VERSION) {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-telemetry-redaction-harness", "telemetry_redaction_harness_version_mismatch", "diagnostic sink platform adapter payload telemetry/redaction harness version mismatch", { platform }));
  }
  if (declaration.kind !== DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_TELEMETRY_REDACTION_HARNESS_KIND) {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-telemetry-redaction-harness", "telemetry_redaction_harness_kind_mismatch", "diagnostic sink platform adapter payload telemetry/redaction harness kind mismatch", { platform }));
  }
  if (declaration.harnessName !== `phantom-${platform}-token-bootstrap-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-telemetry-redaction-harness`) {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-telemetry-redaction-harness", "telemetry_redaction_harness_name_mismatch", "diagnostic sink platform adapter payload telemetry/redaction harness name mismatch", { platform }));
  }
  if (declaration.currentServerState !== "challenge_submit_public/disabled") {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-telemetry-redaction-harness", "invalid_current_state", "diagnostic sink platform adapter payload telemetry/redaction harness must describe disabled public bootstrap state", { platform }));
  }
  if (declaration.publicTokenIssuance !== "disabled") {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-telemetry-redaction-harness", "public_issuance_enabled", "diagnostic sink platform adapter payload telemetry/redaction harness must not enable public token issuance", { platform }));
  }
  if (declaration.networkAccess !== "forbidden" || declaration.productionMutation !== "forbidden") {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-telemetry-redaction-harness", "network_or_mutation_allowed", "diagnostic sink platform adapter payload telemetry/redaction harness must not allow network access or production mutation", { platform }));
  }
  if (declaration.persistentStorageWrites !== "forbidden") {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-telemetry-redaction-harness", "persistent_storage_write_allowed", "diagnostic sink platform adapter payload telemetry/redaction harness must not write persistent storage", { platform }));
  }
  if (declaration.bridgeTransport !== "local_in_process_native_bridge") {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-telemetry-redaction-harness", "invalid_bridge_transport", "diagnostic sink platform adapter payload telemetry/redaction harness must stay local in-process", { platform }));
  }
  if (nativePlatform && JSON.stringify(declaration.failureRollbackHarness) !== JSON.stringify(expectedFailureRollbackHarness(nativePlatform))) {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-telemetry-redaction-harness", "payload_failure_rollback_harness_mismatch", "diagnostic sink platform adapter payload telemetry/redaction harness must consume checked failure/rollback declaration", { platform }));
  }
  if (nativePlatform && JSON.stringify(declaration.bindings) !== JSON.stringify(PLATFORM_BINDINGS[nativePlatform])) {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-telemetry-redaction-harness", "binding_missing", `${nativePlatform} diagnostic sink platform adapter payload telemetry/redaction bindings must remain canonical`, { platform }));
  }

  evaluateTelemetryCases(declaration, issues);

  for (const sourceFile of REQUIRED_SOURCE_FILES) {
    if (!declaration.sourceFiles.includes(sourceFile)) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-telemetry-redaction-harness", "source_file_missing", `diagnostic sink platform adapter payload telemetry/redaction harness must reference ${sourceFile}`, {
        platform,
        ref: sourceFile,
      }));
    }
  }

  const guards = declaration.guards;
  if (
    !guards?.failureRollbackHarnessRequired ||
    !guards.telemetryCasesMirrorFailureCases ||
    !guards.idempotencyKeysRedacted ||
    !guards.payloadHashesLocalOnly ||
    !guards.deterministicEventsOnly ||
    !guards.boundedPayloads ||
    !guards.localInProcessOnly ||
    !guards.redactionRequired ||
    !guards.noExport ||
    !guards.noOsTelemetry ||
    !guards.noNetworkRequests ||
    !guards.noProductionMutation ||
    !guards.noPersistentStorageWrites ||
    !guards.noTokenIssuance ||
    !guards.noIdentifiers ||
    !guards.noOsTelemetryHandles ||
    !guards.noTokenMaterial ||
    !guards.noPrivateKeyReferences ||
    !guards.noTelegramAuthArtifacts ||
    !guards.noBackgroundUpload ||
    !guards.noPublicTokenIssuance
  ) {
    issues.push(issue("platform-diagnostic-sink-adapter-payload-telemetry-redaction-harness", "telemetry_redaction_guard_missing", "diagnostic sink platform adapter payload telemetry/redaction guards must all be true", { platform }));
  }
}

function evaluatePlatforms(
  declarations: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarnessDeclaration[],
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarnessIssue[],
) {
  const seen = new Set<string>();
  for (const declaration of declarations) {
    if (!isNativePlatform(String(declaration.platform))) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-telemetry-redaction-harness", "unsupported_platform", `unsupported diagnostic sink platform adapter payload telemetry/redaction platform ${declaration.platform}`, {
        platform: declaration.platform,
      }));
      continue;
    }
    if (seen.has(declaration.platform)) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-telemetry-redaction-harness", "duplicate_platform", `duplicate diagnostic sink platform adapter payload telemetry/redaction platform ${declaration.platform}`, {
        platform: declaration.platform,
      }));
    }
    seen.add(declaration.platform);
    evaluatePlatformDeclaration(declaration, issues);
  }

  for (const platform of DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS) {
    if (!seen.has(platform)) {
      issues.push(issue("platform-diagnostic-sink-adapter-payload-telemetry-redaction-harness", "platform_missing", `diagnostic sink platform adapter payload telemetry/redaction harness must include ${platform}`, { platform }));
    }
  }
}

function evaluateSources(
  sources: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarnessSourceSnapshot,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarnessIssue[],
) {
  const telemetryRedactionSources = requireSource(issues, "telemetry-redaction-source", sources.telemetry_redaction_sources);
  if (telemetryRedactionSources) {
    for (const marker of REQUIRED_TELEMETRY_SOURCE_MARKERS) {
      if (!telemetryRedactionSources.includes(marker)) {
        issues.push(issue("telemetry-redaction-source", "telemetry_source_marker_missing", `telemetry/redaction source must include ${marker}`, { ref: marker }));
      }
    }
    for (const marker of FORBIDDEN_TELEMETRY_SOURCE_MARKERS) {
      if (telemetryRedactionSources.includes(marker)) {
        issues.push(issue("telemetry-redaction-source", "telemetry_source_forbidden_marker", `telemetry/redaction source must not include ${marker}`, { ref: marker }));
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
  if (verifySource && !verifySource.includes('["run", "check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-telemetry-redaction-harness"]')) {
    issues.push(issue("verify-script", "verify_preflight_missing", "full verify must run diagnostic sink platform adapter payload telemetry/redaction preflight"));
  }

  const ciSource = requireSource(issues, "ci-workflow", sources.ci_workflow_source);
  if (ciSource) {
    if (!ciSource.includes("Run token bootstrap native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-telemetry-redaction-harness preflight")) {
      issues.push(issue("ci-workflow", "ci_preflight_missing", "CI must expose diagnostic sink platform adapter payload telemetry/redaction harness as a named preflight"));
    }
    if (!ciSource.includes("npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-telemetry-redaction-harness")) {
      issues.push(issue("ci-workflow", "ci_preflight_missing", "CI must run diagnostic sink platform adapter payload telemetry/redaction harness preflight"));
    }
  }

  const deploySource = requireSource(issues, "deploy-script", sources.deploy_script_source);
  if (deploySource) {
    if (!deploySource.includes("CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_TELEMETRY_REDACTION_HARNESS")) {
      issues.push(issue("deploy-script", "deploy_preflight_missing", "deploy script must expose diagnostic sink platform adapter payload telemetry/redaction emergency override"));
    }
    if (!deploySource.includes("npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-telemetry-redaction-harness")) {
      issues.push(issue("deploy-script", "deploy_preflight_missing", "deploy script must run diagnostic sink platform adapter payload telemetry/redaction preflight"));
    }
  }
}

export function createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarnessReferenceDeclarations():
  readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarnessDeclaration[] {
  return DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS.map((platform) => ({
    v: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_TELEMETRY_REDACTION_HARNESS_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_TELEMETRY_REDACTION_HARNESS_KIND,
    platform,
    harnessName: `phantom-${platform}-token-bootstrap-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-telemetry-redaction-harness`,
    harnessMarker: "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_telemetry_redaction_harness",
    currentServerState: "challenge_submit_public/disabled",
    publicTokenIssuance: "disabled",
    networkAccess: "forbidden",
    productionMutation: "forbidden",
    persistentStorageWrites: "forbidden",
    bridgeTransport: "local_in_process_native_bridge",
    failureRollbackHarness: expectedFailureRollbackHarness(platform),
    telemetryCases: REQUIRED_TELEMETRY_CASES,
    forbiddenTelemetryActions: FORBIDDEN_TELEMETRY_ACTIONS,
    forbiddenTelemetryFields: REDACTED_TELEMETRY_FIELDS,
    sourceFiles: REQUIRED_SOURCE_FILES,
    bindings: PLATFORM_BINDINGS[platform],
    guards: {
      failureRollbackHarnessRequired: true,
      telemetryCasesMirrorFailureCases: true,
      idempotencyKeysRedacted: true,
      payloadHashesLocalOnly: true,
      deterministicEventsOnly: true,
      boundedPayloads: true,
      localInProcessOnly: true,
      redactionRequired: true,
      noExport: true,
      noOsTelemetry: true,
      noNetworkRequests: true,
      noProductionMutation: true,
      noPersistentStorageWrites: true,
      noTokenIssuance: true,
      noIdentifiers: true,
      noOsTelemetryHandles: true,
      noTokenMaterial: true,
      noPrivateKeyReferences: true,
      noTelegramAuthArtifacts: true,
      noBackgroundUpload: true,
      noPublicTokenIssuance: true,
    },
  }));
}

export function createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarnessFixtureSet():
  DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarnessFixtureSet {
  return {
    v: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_TELEMETRY_REDACTION_HARNESS_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_TELEMETRY_REDACTION_HARNESS_FIXTURE_SET_KIND,
    required_native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_failure_rollback_harness_status:
      "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_failure_rollback_harness_ready",
    required_platforms: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS,
    required_failure_cases: REQUIRED_FAILURE_CASES,
    required_telemetry_cases: REQUIRED_TELEMETRY_CASES,
    forbidden_telemetry_actions: FORBIDDEN_TELEMETRY_ACTIONS,
    forbidden_telemetry_fields: REDACTED_TELEMETRY_FIELDS,
    required_source_files: REQUIRED_SOURCE_FILES,
    required_telemetry_source_markers: REQUIRED_TELEMETRY_SOURCE_MARKERS,
    forbidden_telemetry_source_markers: FORBIDDEN_TELEMETRY_SOURCE_MARKERS,
    forbidden_current_public_markers: FORBIDDEN_CURRENT_PUBLIC_MARKERS,
    required_contract_markers: REQUIRED_CONTRACT_MARKERS,
    required_operations_markers: REQUIRED_OPERATIONS_MARKERS,
    negative_fixture_cases: [
      {
        name: "payload-failure-rollback-harness-not-ready",
        expected_issue_statuses: ["native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_failure_rollback_harness_not_ready"],
      },
      {
        name: "missing-desktop-telemetry-redaction-harness",
        expected_issue_statuses: ["platform_missing"],
      },
      {
        name: "android-telemetry-order-drift",
        expected_issue_statuses: ["telemetry_case_order_mismatch"],
      },
      {
        name: "ios-sensitive-field-allowed",
        expected_issue_statuses: ["telemetry_sensitive_field_present"],
      },
      {
        name: "desktop-export-on-telemetry",
        expected_issue_statuses: ["telemetry_export_present"],
      },
      {
        name: "android-os-telemetry-on-telemetry",
        expected_issue_statuses: ["telemetry_os_telemetry_present"],
      },
      {
        name: "ios-token-material-redaction-missing",
        expected_issue_statuses: ["telemetry_redaction_missing"],
      },
      {
        name: "missing-telemetry-source-marker",
        expected_issue_statuses: ["telemetry_source_marker_missing"],
      },
      {
        name: "forbidden-telemetry-source-os-handle",
        expected_issue_statuses: ["telemetry_source_forbidden_marker"],
      },
      {
        name: "current-public-runtime-marker",
        expected_issue_statuses: ["current_public_issuance_marker_forbidden"],
      },
    ],
  };
}

export function evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness(
  input: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarnessInput,
): DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarnessEvaluation {
  const issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarnessIssue[] = [];

  evaluateDependency(input, issues);
  evaluatePlatforms(input.telemetryRedactionHarnesses, issues);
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
    status: "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_telemetry_redaction_harness_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  };
}
