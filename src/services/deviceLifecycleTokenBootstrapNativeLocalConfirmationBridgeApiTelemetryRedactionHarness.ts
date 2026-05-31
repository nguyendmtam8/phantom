import {
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarnessFixtureSet,
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarnessReferenceDeclarations,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackCase,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarnessDeclaration,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarnessEvaluation,
} from "./deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarness.js";
import {
  DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS,
  type DeviceLifecycleTokenBootstrapNativePlatform,
} from "./deviceLifecycleTokenBootstrapNativeClientContract.js";

export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_TELEMETRY_REDACTION_HARNESS_VERSION = 1;
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_TELEMETRY_REDACTION_HARNESS_KIND =
  "device-lifecycle-token-bootstrap-native-local-confirmation-bridge-api-telemetry-redaction-harness";
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_TELEMETRY_REDACTION_HARNESS_FIXTURE_SET_KIND =
  "device-lifecycle-token-bootstrap-native-local-confirmation-bridge-api-telemetry-redaction-harness-fixtures";

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionCase {
  caseIndex: number;
  caseName: string;
  sourceFailureCaseIndex: number;
  callback: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackCase["callback"] | string;
  phase: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackCase["phase"] | string;
  facadeMethod: string;
  telemetryEventName: string;
  severity: "info" | "warn";
  allowedFields: readonly string[];
  redactedFields: readonly string[];
  localOnly: boolean;
  deterministicEvent: boolean;
  noNetworkTelemetry: boolean;
  noPersistentTelemetry: boolean;
  noChallengeSecret: boolean;
  noTokenMaterial: boolean;
  noPrivateKeyReference: boolean;
  noTelegramAuthArtifact: boolean;
  noDeviceIdentifyingMetadata: boolean;
  boundedValueLengths: boolean;
  rollbackTargetState: "challenge_submit_public/disabled" | string;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarnessBindings {
  failureRollbackHarnessSourceFile: string;
  telemetryRedactionHarnessSourceFile: string;
  sharedTelemetryRedactionHarnessRef: string;
  failureRollbackHarnessRef: string;
  callbackInterface: string;
  telemetryContractRef: string;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarnessGuards {
  failureRollbackHarnessRequired: boolean;
  telemetryCasesMirrorFailureCallbacks: boolean;
  localInProcessOnly: boolean;
  deterministicEventsOnly: boolean;
  noNetworkTelemetry: boolean;
  noPersistentTelemetry: boolean;
  challengeSecretRedacted: boolean;
  tokenMaterialRedacted: boolean;
  privateKeyReferenceRedacted: boolean;
  telegramAuthRedacted: boolean;
  deviceIdentifyingMetadataRedacted: boolean;
  boundedValueLengths: boolean;
  noProductionMutation: boolean;
  noPublicTokenIssuance: boolean;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarnessDeclaration {
  v: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_TELEMETRY_REDACTION_HARNESS_VERSION;
  kind: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_TELEMETRY_REDACTION_HARNESS_KIND | string;
  platform: DeviceLifecycleTokenBootstrapNativePlatform | string;
  harnessName: string;
  harnessMarker: "native_local_confirmation_bridge_api_telemetry_redaction_harness" | string;
  currentServerState: "challenge_submit_public/disabled" | string;
  publicTokenIssuance: "disabled" | "enabled";
  networkAccess: "forbidden" | "allowed";
  productionMutation: "forbidden" | "allowed";
  persistentStorageWrites: "forbidden" | "allowed";
  bridgeTransport: "local_in_process_native_bridge" | string;
  failureRollbackHarness: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarnessDeclaration;
  telemetryCases: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionCase[];
  forbiddenTelemetryFields: readonly string[];
  sourceFiles: readonly string[];
  bindings: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarnessBindings;
  guards: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarnessGuards;
}

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarnessIssueStatus =
  | "telemetry_redaction_harness_version_mismatch"
  | "telemetry_redaction_harness_kind_mismatch"
  | "telemetry_redaction_harness_name_mismatch"
  | "invalid_current_state"
  | "public_issuance_enabled"
  | "network_or_mutation_allowed"
  | "persistent_storage_write_allowed"
  | "invalid_bridge_transport"
  | "native_local_confirmation_bridge_api_failure_rollback_harness_missing"
  | "native_local_confirmation_bridge_api_failure_rollback_harness_not_ready"
  | "failure_rollback_harness_mismatch"
  | "platform_missing"
  | "unsupported_platform"
  | "duplicate_platform"
  | "telemetry_case_missing"
  | "telemetry_case_order_mismatch"
  | "telemetry_case_policy_mismatch"
  | "telemetry_sensitive_field_present"
  | "telemetry_redaction_missing"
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

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarnessComponent =
  | "bridge-api-telemetry-redaction-harness"
  | "native-local-confirmation-bridge-api-failure-rollback-harness"
  | "platform-telemetry-redaction-harness"
  | "telemetry-redaction-source"
  | "current-public-server"
  | "contract-document"
  | "operations-runbook"
  | "verify-script"
  | "ci-workflow"
  | "deploy-script";

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarnessIssue {
  component: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarnessComponent;
  status: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarnessIssueStatus;
  detail: string;
  platform?: DeviceLifecycleTokenBootstrapNativePlatform | string;
  ref?: string;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarnessSourceSnapshot {
  current_public_server_source?: string;
  telemetry_redaction_sources?: string;
  contract_document_source?: string;
  operations_runbook_source?: string;
  verify_script_source?: string;
  ci_workflow_source?: string;
  deploy_script_source?: string;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarnessInput {
  telemetryRedactionHarnesses: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarnessDeclaration[];
  sources: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarnessSourceSnapshot;
  native_local_confirmation_bridge_api_failure_rollback_harness_evaluation?:
    DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarnessEvaluation;
}

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarnessEvaluation =
  | {
      status: "native_local_confirmation_bridge_api_telemetry_redaction_harness_ready";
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
      issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarnessIssue[];
    };

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarnessNegativeCase {
  name: string;
  expected_issue_statuses: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarnessIssueStatus[];
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarnessFixtureSet {
  v: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_TELEMETRY_REDACTION_HARNESS_VERSION;
  kind: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_TELEMETRY_REDACTION_HARNESS_FIXTURE_SET_KIND;
  required_native_local_confirmation_bridge_api_failure_rollback_harness_status:
    "native_local_confirmation_bridge_api_failure_rollback_harness_ready";
  required_platforms: readonly DeviceLifecycleTokenBootstrapNativePlatform[];
  required_failure_cases: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackCase[];
  required_telemetry_cases: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionCase[];
  forbidden_telemetry_fields: readonly string[];
  required_source_files: readonly string[];
  required_telemetry_source_markers: readonly string[];
  forbidden_telemetry_source_markers: readonly string[];
  forbidden_current_public_markers: readonly string[];
  required_contract_markers: readonly string[];
  required_operations_markers: readonly string[];
  negative_fixture_cases: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarnessNegativeCase[];
}

const ALLOWED_TELEMETRY_FIELDS = [
  "event",
  "platform",
  "phase",
  "callback",
  "case_name",
  "status",
  "severity",
  "retry_policy",
  "rollback_target",
  "redaction_version",
  "correlation_scope",
] as const;

const FORBIDDEN_TELEMETRY_FIELDS = [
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
] as const;

const REQUIRED_FAILURE_CASES =
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarnessFixtureSet()
    .required_failure_cases;

function failureCase(sourceFailureCaseIndex: number): DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackCase {
  return REQUIRED_FAILURE_CASES.find((caseItem) => caseItem.caseIndex === sourceFailureCaseIndex)!;
}

function telemetryCase(
  caseIndex: number,
  sourceFailureCaseIndex: number,
  caseName: string,
  telemetryEventName: string,
  severity: "info" | "warn",
): DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionCase {
  const source = failureCase(sourceFailureCaseIndex);
  return {
    caseIndex,
    caseName,
    sourceFailureCaseIndex,
    callback: source.callback,
    phase: source.phase,
    facadeMethod: source.facadeMethod,
    telemetryEventName,
    severity,
    allowedFields: ALLOWED_TELEMETRY_FIELDS,
    redactedFields: FORBIDDEN_TELEMETRY_FIELDS,
    localOnly: true,
    deterministicEvent: true,
    noNetworkTelemetry: true,
    noPersistentTelemetry: true,
    noChallengeSecret: true,
    noTokenMaterial: true,
    noPrivateKeyReference: true,
    noTelegramAuthArtifact: true,
    noDeviceIdentifyingMetadata: true,
    boundedValueLengths: true,
    rollbackTargetState: "challenge_submit_public/disabled",
  };
}

const REQUIRED_TELEMETRY_CASES = [
  telemetryCase(1, 1, "challenge_read_failure_diagnostic", "token_bootstrap.challenge_read_failure", "warn"),
  telemetryCase(2, 2, "screen_review_cancel_diagnostic", "token_bootstrap.screen_review_cancel", "info"),
  telemetryCase(3, 3, "sdk_challenge_load_failure_diagnostic", "token_bootstrap.sdk_challenge_load_failure", "warn"),
  telemetryCase(4, 4, "platform_local_auth_cancel_diagnostic", "token_bootstrap.platform_local_auth_cancel", "info"),
  telemetryCase(5, 5, "platform_local_auth_timeout_diagnostic", "token_bootstrap.platform_local_auth_timeout", "warn"),
  telemetryCase(6, 6, "screen_local_auth_rejected_diagnostic", "token_bootstrap.screen_local_auth_rejected", "warn"),
  telemetryCase(7, 7, "sdk_local_auth_rejected_diagnostic", "token_bootstrap.sdk_local_auth_rejected", "warn"),
  telemetryCase(8, 8, "explicit_approval_cancel_diagnostic", "token_bootstrap.explicit_approval_cancel", "info"),
  telemetryCase(9, 9, "signing_preview_failure_diagnostic", "token_bootstrap.signing_preview_failure", "warn"),
  telemetryCase(10, 10, "encrypted_delivery_preview_failure_diagnostic", "token_bootstrap.encrypted_delivery_preview_failure", "warn"),
  telemetryCase(11, 11, "rollback_after_failure_diagnostic", "token_bootstrap.rollback_after_failure", "info"),
] as const satisfies readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionCase[];

const REQUIRED_SOURCE_FILES = [
  "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiTelemetryRedactionHarness.mjs",
  "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiTelemetryRedactionHarness.mjs",
  "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiTelemetryRedactionHarness.mjs",
  "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiTelemetryRedactionHarness.mjs",
  "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiFailureRollbackHarness.mjs",
  "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiFailureRollbackHarness.mjs",
  "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiFailureRollbackHarness.mjs",
  "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiFailureRollbackHarness.mjs",
] as const;

const REQUIRED_TELEMETRY_SOURCE_MARKERS = [
  "native_local_confirmation_bridge_api_telemetry_redaction_harness",
  "TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_TELEMETRY_REDACTION_HARNESS",
  "typed_bridge_api_telemetry_redaction_harness",
  "telemetry_redaction_cases",
  "failure_rollback_harness_required",
  "diagnostic_event_local_only",
  "deterministic_diagnostic_event",
  "challenge_secret_redacted",
  "token_material_redacted",
  "private_key_reference_redacted",
  "telegram_auth_redacted",
  "device_identifying_metadata_redacted",
  "no_network_telemetry",
  "no_persistent_telemetry",
  "bounded_telemetry_values",
  "challenge_submit_public/disabled",
  "load_challenge_readonly_bridge",
  "start_platform_local_auth_bridge",
  "reduce_screen_event_bridge",
  "reduce_sdk_event_bridge",
  "build_signed_envelope_local_only_bridge",
  "prepare_encrypted_delivery_preview_bridge",
  "rollback_to_disabled_bridge",
  "no_public_token_issuance",
] as const;

const FORBIDDEN_TELEMETRY_SOURCE_MARKERS = [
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
  "fetch(",
  "XMLHttpRequest",
  "WebSocket(",
  "axios.",
  "analytics.",
  "Sentry.",
  "Crashlytics",
  "console.log(",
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
  "native_local_confirmation_bridge_api_telemetry_redaction_harness",
  "typed native bridge API telemetry/redaction evidence harness",
  "checked failure/rollback harness",
  "challenge_submit_public/disabled",
  "diagnostic event local-only",
  "deterministic diagnostic event",
  "challenge secret redacted",
  "token material redacted",
  "private key reference redacted",
  "Telegram auth redacted",
  "device-identifying metadata redacted",
  "no network telemetry",
  "no persistent telemetry",
  "no public token issuance",
] as const;

const REQUIRED_OPERATIONS_MARKERS = [
  "native_local_confirmation_bridge_api_telemetry_redaction_harness",
  "npm run check:token-bootstrap-native-local-confirmation-bridge-api-telemetry-redaction-harness",
  "CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_TELEMETRY_REDACTION_HARNESS=0",
  "typed native bridge API telemetry/redaction evidence harness",
  "challenge_submit_public/disabled",
] as const;

const PLATFORM_BINDINGS: Record<DeviceLifecycleTokenBootstrapNativePlatform, DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarnessBindings> = {
  android: {
    failureRollbackHarnessSourceFile: "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiFailureRollbackHarness.mjs",
    telemetryRedactionHarnessSourceFile: "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiTelemetryRedactionHarness.mjs",
    sharedTelemetryRedactionHarnessRef: "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiTelemetryRedactionHarness.mjs",
    failureRollbackHarnessRef: "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiFailureRollbackHarness.mjs",
    callbackInterface: "AndroidNativeLocalConfirmationBridgeAdapterCallbacks",
    telemetryContractRef: "docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_TELEMETRY_REDACTION_HARNESS.md#telemetry-redaction-cases",
  },
  ios: {
    failureRollbackHarnessSourceFile: "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiFailureRollbackHarness.mjs",
    telemetryRedactionHarnessSourceFile: "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiTelemetryRedactionHarness.mjs",
    sharedTelemetryRedactionHarnessRef: "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiTelemetryRedactionHarness.mjs",
    failureRollbackHarnessRef: "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiFailureRollbackHarness.mjs",
    callbackInterface: "IosNativeLocalConfirmationBridgeAdapterCallbacks",
    telemetryContractRef: "docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_TELEMETRY_REDACTION_HARNESS.md#telemetry-redaction-cases",
  },
  desktop: {
    failureRollbackHarnessSourceFile: "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiFailureRollbackHarness.mjs",
    telemetryRedactionHarnessSourceFile: "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiTelemetryRedactionHarness.mjs",
    sharedTelemetryRedactionHarnessRef: "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiTelemetryRedactionHarness.mjs",
    failureRollbackHarnessRef: "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiFailureRollbackHarness.mjs",
    callbackInterface: "DesktopNativeLocalConfirmationBridgeAdapterCallbacks",
    telemetryContractRef: "docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_TELEMETRY_REDACTION_HARNESS.md#telemetry-redaction-cases",
  },
};

function expectedFailureRollbackHarness(platform: DeviceLifecycleTokenBootstrapNativePlatform) {
  return createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarnessReferenceDeclarations()
    .find((declaration) => declaration.platform === platform)!;
}

function isNativePlatform(platform: string): platform is DeviceLifecycleTokenBootstrapNativePlatform {
  return (DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS as readonly string[]).includes(platform);
}

function issue(
  component: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarnessComponent,
  status: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarnessIssueStatus,
  detail: string,
  extra: Pick<DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarnessIssue, "platform" | "ref"> = {},
): DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarnessIssue {
  return { component, status, detail, ...extra };
}

function requireSource(
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarnessIssue[],
  component: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarnessComponent,
  source: string | undefined,
): string | null {
  if (!source) {
    issues.push(issue(component, "source_missing", `${component} source snapshot is required`));
    return null;
  }
  return source;
}

function evaluateDependency(
  input: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarnessInput,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarnessIssue[],
) {
  const dependency = input.native_local_confirmation_bridge_api_failure_rollback_harness_evaluation;
  if (!dependency) {
    issues.push(issue(
      "native-local-confirmation-bridge-api-failure-rollback-harness",
      "native_local_confirmation_bridge_api_failure_rollback_harness_missing",
      "native bridge API telemetry/redaction harness requires failure/rollback harness evaluation",
    ));
    return;
  }
  if (dependency.status !== "native_local_confirmation_bridge_api_failure_rollback_harness_ready") {
    issues.push(issue(
      "native-local-confirmation-bridge-api-failure-rollback-harness",
      "native_local_confirmation_bridge_api_failure_rollback_harness_not_ready",
      "native bridge API telemetry/redaction harness requires ready failure/rollback harness",
    ));
  }
}

function evaluateTelemetryCases(
  declaration: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarnessDeclaration,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarnessIssue[],
) {
  if (declaration.telemetryCases.length !== REQUIRED_TELEMETRY_CASES.length) {
    issues.push(issue("platform-telemetry-redaction-harness", "telemetry_case_missing", "native bridge API telemetry/redaction harness must preserve all telemetry cases", {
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
      actual.caseIndex !== expected.caseIndex ||
      actual.caseName !== expected.caseName ||
      actual.sourceFailureCaseIndex !== expected.sourceFailureCaseIndex ||
      actual.callback !== expected.callback ||
      actual.phase !== expected.phase ||
      actual.facadeMethod !== expected.facadeMethod ||
      actual.telemetryEventName !== expected.telemetryEventName
    ) {
      issues.push(issue("platform-telemetry-redaction-harness", "telemetry_case_order_mismatch", "native bridge API telemetry/redaction cases must preserve callback order and event names", {
        platform: declaration.platform,
        ref: `${actual.caseIndex}:${actual.caseName}`,
      }));
    }
    if (
      actual.localOnly !== true ||
      actual.deterministicEvent !== true ||
      actual.noNetworkTelemetry !== true ||
      actual.noPersistentTelemetry !== true ||
      actual.boundedValueLengths !== true ||
      actual.rollbackTargetState !== "challenge_submit_public/disabled"
    ) {
      issues.push(issue("platform-telemetry-redaction-harness", "telemetry_case_policy_mismatch", "native bridge API telemetry/redaction cases must stay local, deterministic, bounded, and disabled-state scoped", {
        platform: declaration.platform,
        ref: `${actual.caseIndex}:${actual.caseName}`,
      }));
    }
    if (
      actual.noChallengeSecret !== true ||
      actual.noTokenMaterial !== true ||
      actual.noPrivateKeyReference !== true ||
      actual.noTelegramAuthArtifact !== true ||
      actual.noDeviceIdentifyingMetadata !== true
    ) {
      issues.push(issue("platform-telemetry-redaction-harness", "telemetry_redaction_missing", "native bridge API telemetry/redaction cases must keep every sensitive category redacted", {
        platform: declaration.platform,
        ref: `${actual.caseIndex}:${actual.caseName}`,
      }));
    }
    for (const field of FORBIDDEN_TELEMETRY_FIELDS) {
      if (!actual.redactedFields.includes(field)) {
        issues.push(issue("platform-telemetry-redaction-harness", "telemetry_redaction_missing", "native bridge API telemetry/redaction cases must preserve forbidden-field redaction", {
          platform: declaration.platform,
          ref: `${actual.caseIndex}:${actual.caseName}:${field}`,
        }));
      }
      if (actual.allowedFields.includes(field)) {
        issues.push(issue("platform-telemetry-redaction-harness", "telemetry_sensitive_field_present", "native bridge API telemetry/redaction cases must not allow sensitive fields", {
          platform: declaration.platform,
          ref: `${actual.caseIndex}:${actual.caseName}:${field}`,
        }));
      }
    }
  }

  for (const field of FORBIDDEN_TELEMETRY_FIELDS) {
    if (!declaration.forbiddenTelemetryFields.includes(field)) {
      issues.push(issue("platform-telemetry-redaction-harness", "telemetry_redaction_missing", `native bridge API telemetry/redaction harness must forbid ${field}`, {
        platform: declaration.platform,
        ref: field,
      }));
    }
  }
}

function evaluatePlatformDeclaration(
  declaration: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarnessDeclaration,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarnessIssue[],
) {
  const platform = declaration.platform;
  const nativePlatform = isNativePlatform(String(platform))
    ? (String(platform) as DeviceLifecycleTokenBootstrapNativePlatform)
    : null;
  if (declaration.v !== DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_TELEMETRY_REDACTION_HARNESS_VERSION) {
    issues.push(issue("platform-telemetry-redaction-harness", "telemetry_redaction_harness_version_mismatch", "native bridge API telemetry/redaction harness version must stay canonical", { platform }));
  }
  if (declaration.kind !== DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_TELEMETRY_REDACTION_HARNESS_KIND) {
    issues.push(issue("platform-telemetry-redaction-harness", "telemetry_redaction_harness_kind_mismatch", "native bridge API telemetry/redaction harness kind must stay canonical", { platform }));
  }
  if (declaration.harnessName !== `phantom-${platform}-token-bootstrap-local-confirmation-bridge-api-telemetry-redaction-harness`) {
    issues.push(issue("platform-telemetry-redaction-harness", "telemetry_redaction_harness_name_mismatch", "native bridge API telemetry/redaction harness name must stay canonical", { platform }));
  }
  if (declaration.currentServerState !== "challenge_submit_public/disabled") {
    issues.push(issue("platform-telemetry-redaction-harness", "invalid_current_state", "native bridge API telemetry/redaction harness must target disabled public token bootstrap state", { platform }));
  }
  if (declaration.publicTokenIssuance !== "disabled") {
    issues.push(issue("platform-telemetry-redaction-harness", "public_issuance_enabled", "native bridge API telemetry/redaction harness must not enable token issuance", { platform }));
  }
  if (declaration.networkAccess !== "forbidden" || declaration.productionMutation !== "forbidden") {
    issues.push(issue("platform-telemetry-redaction-harness", "network_or_mutation_allowed", "native bridge API telemetry/redaction harness must not allow network access or production mutation", { platform }));
  }
  if (declaration.persistentStorageWrites !== "forbidden") {
    issues.push(issue("platform-telemetry-redaction-harness", "persistent_storage_write_allowed", "native bridge API telemetry/redaction harness must not allow persistent telemetry writes", { platform }));
  }
  if (declaration.bridgeTransport !== "local_in_process_native_bridge") {
    issues.push(issue("platform-telemetry-redaction-harness", "invalid_bridge_transport", "native bridge API telemetry/redaction harness must stay local in-process", { platform }));
  }
  if (nativePlatform && JSON.stringify(declaration.failureRollbackHarness) !== JSON.stringify(expectedFailureRollbackHarness(nativePlatform))) {
    issues.push(issue("platform-telemetry-redaction-harness", "failure_rollback_harness_mismatch", "native bridge API telemetry/redaction harness must consume canonical failure/rollback harness", { platform }));
  }

  evaluateTelemetryCases(declaration, issues);

  for (const sourceFile of REQUIRED_SOURCE_FILES) {
    if (!declaration.sourceFiles.includes(sourceFile)) {
      issues.push(issue("platform-telemetry-redaction-harness", "source_file_missing", `native bridge API telemetry/redaction harness source files must include ${sourceFile}`, {
        platform,
        ref: sourceFile,
      }));
    }
  }

  const expectedBindings = nativePlatform ? PLATFORM_BINDINGS[nativePlatform] : null;
  for (const key of [
    "failureRollbackHarnessSourceFile",
    "telemetryRedactionHarnessSourceFile",
    "sharedTelemetryRedactionHarnessRef",
    "failureRollbackHarnessRef",
    "callbackInterface",
    "telemetryContractRef",
  ] as const) {
    if (!declaration.bindings?.[key] || (expectedBindings && declaration.bindings[key] !== expectedBindings[key])) {
      issues.push(issue("platform-telemetry-redaction-harness", "binding_missing", `native bridge API telemetry/redaction harness binding ${key} must stay canonical`, {
        platform,
        ref: key,
      }));
    }
  }

  for (const guard of [
    "failureRollbackHarnessRequired",
    "telemetryCasesMirrorFailureCallbacks",
    "localInProcessOnly",
    "deterministicEventsOnly",
    "noNetworkTelemetry",
    "noPersistentTelemetry",
    "challengeSecretRedacted",
    "tokenMaterialRedacted",
    "privateKeyReferenceRedacted",
    "telegramAuthRedacted",
    "deviceIdentifyingMetadataRedacted",
    "boundedValueLengths",
    "noProductionMutation",
    "noPublicTokenIssuance",
  ] as const) {
    if (declaration.guards?.[guard] !== true) {
      issues.push(issue("platform-telemetry-redaction-harness", "telemetry_redaction_guard_missing", `native bridge API telemetry/redaction harness guard ${guard} must be enabled`, {
        platform,
        ref: guard,
      }));
    }
  }
}

function evaluatePlatforms(
  declarations: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarnessDeclaration[],
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarnessIssue[],
) {
  const seen = new Set<string>();
  for (const declaration of declarations) {
    if (!isNativePlatform(String(declaration.platform))) {
      issues.push(issue("platform-telemetry-redaction-harness", "unsupported_platform", `unsupported native bridge API telemetry/redaction harness platform ${declaration.platform}`, {
        platform: declaration.platform,
      }));
      continue;
    }
    if (seen.has(declaration.platform)) {
      issues.push(issue("platform-telemetry-redaction-harness", "duplicate_platform", `duplicate native bridge API telemetry/redaction harness platform ${declaration.platform}`, {
        platform: declaration.platform,
      }));
    }
    seen.add(declaration.platform);
    evaluatePlatformDeclaration(declaration, issues);
  }

  for (const platform of DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS) {
    if (!seen.has(platform)) {
      issues.push(issue("platform-telemetry-redaction-harness", "platform_missing", `native bridge API telemetry/redaction harness must include ${platform}`, { platform }));
    }
  }
}

function evaluateSources(
  sources: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarnessSourceSnapshot,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarnessIssue[],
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
  if (verifySource && !verifySource.includes('["run", "check:token-bootstrap-native-local-confirmation-bridge-api-telemetry-redaction-harness"]')) {
    issues.push(issue("verify-script", "verify_preflight_missing", "full verify must run native bridge API telemetry/redaction harness preflight"));
  }

  const ciSource = requireSource(issues, "ci-workflow", sources.ci_workflow_source);
  if (ciSource) {
    if (!ciSource.includes("Run token bootstrap native-local-confirmation-bridge-api-telemetry-redaction-harness preflight")) {
      issues.push(issue("ci-workflow", "ci_preflight_missing", "CI must expose native bridge API telemetry/redaction harness as a named preflight"));
    }
    if (!ciSource.includes("npm run check:token-bootstrap-native-local-confirmation-bridge-api-telemetry-redaction-harness")) {
      issues.push(issue("ci-workflow", "ci_preflight_missing", "CI must run native bridge API telemetry/redaction harness preflight"));
    }
  }

  const deploySource = requireSource(issues, "deploy-script", sources.deploy_script_source);
  if (deploySource) {
    if (!deploySource.includes("CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_TELEMETRY_REDACTION_HARNESS")) {
      issues.push(issue("deploy-script", "deploy_preflight_missing", "deploy script must expose native bridge API telemetry/redaction harness emergency override"));
    }
    if (!deploySource.includes("npm run check:token-bootstrap-native-local-confirmation-bridge-api-telemetry-redaction-harness")) {
      issues.push(issue("deploy-script", "deploy_preflight_missing", "deploy script must run native bridge API telemetry/redaction harness preflight"));
    }
  }
}

export function createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarnessReferenceDeclarations():
  readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarnessDeclaration[] {
  return DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS.map((platform) => ({
    v: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_TELEMETRY_REDACTION_HARNESS_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_TELEMETRY_REDACTION_HARNESS_KIND,
    platform,
    harnessName: `phantom-${platform}-token-bootstrap-local-confirmation-bridge-api-telemetry-redaction-harness`,
    harnessMarker: "native_local_confirmation_bridge_api_telemetry_redaction_harness",
    currentServerState: "challenge_submit_public/disabled",
    publicTokenIssuance: "disabled",
    networkAccess: "forbidden",
    productionMutation: "forbidden",
    persistentStorageWrites: "forbidden",
    bridgeTransport: "local_in_process_native_bridge",
    failureRollbackHarness: expectedFailureRollbackHarness(platform),
    telemetryCases: REQUIRED_TELEMETRY_CASES,
    forbiddenTelemetryFields: FORBIDDEN_TELEMETRY_FIELDS,
    sourceFiles: REQUIRED_SOURCE_FILES,
    bindings: PLATFORM_BINDINGS[platform],
    guards: {
      failureRollbackHarnessRequired: true,
      telemetryCasesMirrorFailureCallbacks: true,
      localInProcessOnly: true,
      deterministicEventsOnly: true,
      noNetworkTelemetry: true,
      noPersistentTelemetry: true,
      challengeSecretRedacted: true,
      tokenMaterialRedacted: true,
      privateKeyReferenceRedacted: true,
      telegramAuthRedacted: true,
      deviceIdentifyingMetadataRedacted: true,
      boundedValueLengths: true,
      noProductionMutation: true,
      noPublicTokenIssuance: true,
    },
  }));
}

export function createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarnessFixtureSet():
  DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarnessFixtureSet {
  return {
    v: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_TELEMETRY_REDACTION_HARNESS_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_TELEMETRY_REDACTION_HARNESS_FIXTURE_SET_KIND,
    required_native_local_confirmation_bridge_api_failure_rollback_harness_status: "native_local_confirmation_bridge_api_failure_rollback_harness_ready",
    required_platforms: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS,
    required_failure_cases: REQUIRED_FAILURE_CASES,
    required_telemetry_cases: REQUIRED_TELEMETRY_CASES,
    forbidden_telemetry_fields: FORBIDDEN_TELEMETRY_FIELDS,
    required_source_files: REQUIRED_SOURCE_FILES,
    required_telemetry_source_markers: REQUIRED_TELEMETRY_SOURCE_MARKERS,
    forbidden_telemetry_source_markers: FORBIDDEN_TELEMETRY_SOURCE_MARKERS,
    forbidden_current_public_markers: FORBIDDEN_CURRENT_PUBLIC_MARKERS,
    required_contract_markers: REQUIRED_CONTRACT_MARKERS,
    required_operations_markers: REQUIRED_OPERATIONS_MARKERS,
    negative_fixture_cases: [
      {
        name: "failure-harness-not-ready",
        expected_issue_statuses: ["native_local_confirmation_bridge_api_failure_rollback_harness_not_ready"],
      },
      {
        name: "missing-desktop-telemetry-redaction-harness",
        expected_issue_statuses: ["platform_missing"],
      },
      {
        name: "android-telemetry-case-order-drift",
        expected_issue_statuses: ["telemetry_case_order_mismatch"],
      },
      {
        name: "ios-sensitive-field-allowed",
        expected_issue_statuses: ["telemetry_sensitive_field_present"],
      },
      {
        name: "desktop-token-material-redaction-missing",
        expected_issue_statuses: ["telemetry_redaction_missing"],
      },
      {
        name: "missing-telemetry-source-marker",
        expected_issue_statuses: ["telemetry_source_marker_missing"],
      },
      {
        name: "forbidden-telemetry-source-network",
        expected_issue_statuses: ["telemetry_source_forbidden_marker"],
      },
      {
        name: "current-public-runtime-marker",
        expected_issue_statuses: ["current_public_issuance_marker_forbidden"],
      },
    ],
  };
}

export function evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarness(
  input: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarnessInput,
): DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarnessEvaluation {
  const issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarnessIssue[] = [];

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
    status: "native_local_confirmation_bridge_api_telemetry_redaction_harness_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  };
}
