import {
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioReferenceHarnesses,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarnessDeclaration,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarnessEvaluation,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioTraceStep,
} from "./deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarness.js";
import {
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationForbiddenBridgeCallback,
} from "./deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdapters.js";
import {
  DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS,
  type DeviceLifecycleTokenBootstrapNativePlatform,
} from "./deviceLifecycleTokenBootstrapNativeClientContract.js";

export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_PAYLOAD_FIXTURES_VERSION = 1;
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_PAYLOAD_FIXTURES_KIND =
  "device-lifecycle-token-bootstrap-native-local-confirmation-bridge-api-payload-fixtures";
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_PAYLOAD_FIXTURE_SET_KIND =
  "device-lifecycle-token-bootstrap-native-local-confirmation-bridge-api-payload-fixture-set";

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadSchemaExample {
  kind: string;
  requiredFields: readonly string[];
  forbiddenFields: readonly string[];
  canonical: Record<string, unknown>;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadTraceStep {
  index: number;
  callback: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioTraceStep["callback"] | string;
  phase: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioTraceStep["phase"] | string;
  request: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadSchemaExample;
  response: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadSchemaExample;
  localOnly: boolean;
  sensitiveFieldsAbsent: readonly string[];
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtureBindings {
  scenarioHarnessSourceFile: string;
  bridgeApiStubSourceFile: string;
  payloadFixtureSourceFile: string;
  sharedPayloadFixtureRef: string;
  callbackInterface: string;
  payloadSchemaRef: string;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtureGuards {
  scenarioHarnessRequired: boolean;
  typedCallbackPayloads: boolean;
  deterministicPayloadTrace: boolean;
  callbackOrderBoundToScenarioTrace: boolean;
  payloadKindsStable: boolean;
  localInProcessOnly: boolean;
  noSubmitAction: boolean;
  noNetworkRequests: boolean;
  noProductionMutation: boolean;
  noPersistentStorageWrites: boolean;
  noTokenIssuance: boolean;
  noPlaintextLifecycleToken: boolean;
  noPrivateKeyMaterial: boolean;
  noTelegramBridgeAuth: boolean;
  telemetryRedacted: boolean;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtureDeclaration {
  v: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_PAYLOAD_FIXTURES_VERSION;
  kind: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_PAYLOAD_FIXTURES_KIND | string;
  platform: DeviceLifecycleTokenBootstrapNativePlatform | string;
  fixtureName: string;
  fixtureMarker: "native_local_confirmation_bridge_api_payload_fixtures" | string;
  currentServerState: "challenge_submit_public/disabled" | string;
  publicTokenIssuance: "disabled" | "enabled";
  networkAccess: "forbidden" | "allowed";
  productionMutation: "forbidden" | "allowed";
  persistentStorageWrites: "forbidden" | "allowed";
  bridgeTransport: "local_in_process_native_bridge" | string;
  scenarioHarness: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarnessDeclaration;
  payloadTrace: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadTraceStep[];
  forbiddenPayloadActions: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationForbiddenBridgeCallback[];
  sourceFiles: readonly string[];
  bindings: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtureBindings;
  guards: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtureGuards;
}

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtureIssueStatus =
  | "payload_fixtures_version_mismatch"
  | "payload_fixtures_kind_mismatch"
  | "payload_fixtures_name_mismatch"
  | "invalid_current_state"
  | "public_issuance_enabled"
  | "network_or_mutation_allowed"
  | "persistent_storage_write_allowed"
  | "invalid_bridge_transport"
  | "native_local_confirmation_bridge_api_scenario_harness_missing"
  | "native_local_confirmation_bridge_api_scenario_harness_not_ready"
  | "scenario_harness_mismatch"
  | "platform_missing"
  | "unsupported_platform"
  | "duplicate_platform"
  | "payload_trace_missing"
  | "payload_trace_order_mismatch"
  | "payload_trace_local_only_missing"
  | "callback_payload_kind_mismatch"
  | "callback_payload_required_field_missing"
  | "sensitive_payload_field_present"
  | "forbidden_payload_action_present"
  | "source_file_missing"
  | "binding_missing"
  | "payload_guard_missing"
  | "source_missing"
  | "payload_source_marker_missing"
  | "payload_source_forbidden_marker"
  | "current_public_issuance_marker_forbidden"
  | "contract_marker_missing"
  | "operations_marker_missing"
  | "verify_preflight_missing"
  | "ci_preflight_missing"
  | "deploy_preflight_missing";

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtureComponent =
  | "bridge-api-payload-fixtures"
  | "native-local-confirmation-bridge-api-scenario-harness"
  | "platform-payload-fixtures"
  | "payload-fixture-source"
  | "current-public-server"
  | "contract-document"
  | "operations-runbook"
  | "verify-script"
  | "ci-workflow"
  | "deploy-script";

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtureIssue {
  component: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtureComponent;
  status: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtureIssueStatus;
  detail: string;
  platform?: DeviceLifecycleTokenBootstrapNativePlatform | string;
  ref?: string;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtureSourceSnapshot {
  current_public_server_source?: string;
  payload_fixture_sources?: string;
  contract_document_source?: string;
  operations_runbook_source?: string;
  verify_script_source?: string;
  ci_workflow_source?: string;
  deploy_script_source?: string;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtureInput {
  payloadFixtures: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtureDeclaration[];
  sources: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtureSourceSnapshot;
  native_local_confirmation_bridge_api_scenario_harness_evaluation?:
    DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarnessEvaluation;
}

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtureEvaluation =
  | {
      status: "native_local_confirmation_bridge_api_payload_fixtures_ready";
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
      issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtureIssue[];
    };

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtureNegativeCase {
  name: string;
  expected_issue_statuses: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtureIssueStatus[];
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtureSet {
  v: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_PAYLOAD_FIXTURES_VERSION;
  kind: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_PAYLOAD_FIXTURE_SET_KIND;
  required_native_local_confirmation_bridge_api_scenario_harness_status: "native_local_confirmation_bridge_api_scenario_harness_ready";
  required_platforms: readonly DeviceLifecycleTokenBootstrapNativePlatform[];
  required_payload_trace: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadTraceStep[];
  forbidden_payload_actions: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationForbiddenBridgeCallback[];
  required_source_files: readonly string[];
  required_payload_source_markers: readonly string[];
  forbidden_payload_source_markers: readonly string[];
  forbidden_current_public_markers: readonly string[];
  required_contract_markers: readonly string[];
  required_operations_markers: readonly string[];
  negative_fixture_cases: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtureNegativeCase[];
}

const ABSENT_SENSITIVE_FIELDS = [
  "plaintext_lifecycle_token",
  "lifecycle_auth_token",
  "signing_private_key",
  "device_private_key",
  "telegram_init_data",
  "bot_token",
] as const;

function payloadExample(
  kind: string,
  requiredFields: readonly string[],
  canonical: Record<string, unknown>,
): DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadSchemaExample {
  return {
    kind,
    requiredFields,
    forbiddenFields: ABSENT_SENSITIVE_FIELDS,
    canonical: {
      payload_kind: kind,
      ...canonical,
    },
  };
}

const REQUIRED_PAYLOAD_TRACE = [
  {
    index: 1,
    callback: "load_challenge_readonly_bridge",
    phase: "challenge_read",
    request: payloadExample(
      "load_challenge_readonly_request",
      ["payload_kind", "request_id", "challenge_id", "account_id", "requester_device_id", "target_device_id"],
      {
        request_id: "req_native_payload_trace_001",
        challenge_id: "tb_challenge_payload_fixture_001",
        account_id: "acct_payload_fixture",
        requester_device_id: "dev_requester_payload_fixture",
        target_device_id: "dev_target_payload_fixture",
      },
    ),
    response: payloadExample(
      "challenge_readonly_response",
      ["payload_kind", "request_id", "challenge", "mutable"],
      {
        request_id: "req_native_payload_trace_001",
        mutable: false,
        challenge: {
          id: "tb_challenge_payload_fixture_001",
          action: "linked-device-token-issue",
          account_id: "acct_payload_fixture",
          requester_device_id: "dev_requester_payload_fixture",
          target_device_id: "dev_target_payload_fixture",
          nonce_b64u: "nonce_payload_fixture_001",
          expires_at_ms: 1_800_000,
        },
      },
    ),
    localOnly: true,
    sensitiveFieldsAbsent: ABSENT_SENSITIVE_FIELDS,
  },
  {
    index: 2,
    callback: "reduce_screen_event_bridge",
    phase: "screen_review_challenge",
    request: payloadExample(
      "screen_event_request",
      ["payload_kind", "event_type", "challenge_id", "visible_context_fields"],
      {
        event_type: "screen_review_challenge",
        challenge_id: "tb_challenge_payload_fixture_001",
        visible_context_fields: ["action", "account_id", "requester_device_id", "target_device_id", "nonce_b64u"],
      },
    ),
    response: payloadExample(
      "screen_state_response",
      ["payload_kind", "state", "allowed_next_callbacks"],
      {
        state: "platform_local_auth_prompt",
        allowed_next_callbacks: ["start_platform_local_auth_bridge", "rollback_to_disabled_bridge"],
      },
    ),
    localOnly: true,
    sensitiveFieldsAbsent: ABSENT_SENSITIVE_FIELDS,
  },
  {
    index: 3,
    callback: "reduce_sdk_event_bridge",
    phase: "sdk_load_challenge",
    request: payloadExample(
      "sdk_event_request",
      ["payload_kind", "event_type", "challenge_id", "readonly_challenge_ref"],
      {
        event_type: "sdk_load_challenge",
        challenge_id: "tb_challenge_payload_fixture_001",
        readonly_challenge_ref: "readonly_challenge_payload_fixture_001",
      },
    ),
    response: payloadExample(
      "sdk_state_response",
      ["payload_kind", "state", "challenge_loaded"],
      {
        state: "challenge_loaded_readonly",
        challenge_loaded: true,
      },
    ),
    localOnly: true,
    sensitiveFieldsAbsent: ABSENT_SENSITIVE_FIELDS,
  },
  {
    index: 4,
    callback: "start_platform_local_auth_bridge",
    phase: "platform_local_auth",
    request: payloadExample(
      "platform_local_auth_request",
      ["payload_kind", "reason", "fresh_per_use", "challenge_id"],
      {
        reason: "approve_token_bootstrap_local_confirmation",
        fresh_per_use: true,
        challenge_id: "tb_challenge_payload_fixture_001",
      },
    ),
    response: payloadExample(
      "platform_local_auth_response",
      ["payload_kind", "state", "prompt_owner", "reusable"],
      {
        state: "awaiting_local_confirmation",
        prompt_owner: "platform",
        reusable: false,
      },
    ),
    localOnly: true,
    sensitiveFieldsAbsent: ABSENT_SENSITIVE_FIELDS,
  },
  {
    index: 5,
    callback: "reduce_screen_event_bridge",
    phase: "screen_local_auth_success",
    request: payloadExample(
      "screen_event_request",
      ["payload_kind", "event_type", "local_auth_result_ref", "confirmation_nonce_hash"],
      {
        event_type: "screen_local_auth_success",
        local_auth_result_ref: "local_auth_result_payload_fixture_001",
        confirmation_nonce_hash: "sha256:confirmation_nonce_payload_fixture_001",
      },
    ),
    response: payloadExample(
      "screen_state_response",
      ["payload_kind", "state", "allowed_next_callbacks"],
      {
        state: "explicit_approve_or_cancel",
        allowed_next_callbacks: ["reduce_screen_event_bridge", "rollback_to_disabled_bridge"],
      },
    ),
    localOnly: true,
    sensitiveFieldsAbsent: ABSENT_SENSITIVE_FIELDS,
  },
  {
    index: 6,
    callback: "reduce_sdk_event_bridge",
    phase: "sdk_local_auth_success",
    request: payloadExample(
      "sdk_event_request",
      ["payload_kind", "event_type", "local_auth_result_ref", "challenge_id"],
      {
        event_type: "sdk_local_auth_success",
        local_auth_result_ref: "local_auth_result_payload_fixture_001",
        challenge_id: "tb_challenge_payload_fixture_001",
      },
    ),
    response: payloadExample(
      "sdk_state_response",
      ["payload_kind", "state", "local_confirmation_approved"],
      {
        state: "local_confirmation_approved",
        local_confirmation_approved: true,
      },
    ),
    localOnly: true,
    sensitiveFieldsAbsent: ABSENT_SENSITIVE_FIELDS,
  },
  {
    index: 7,
    callback: "reduce_screen_event_bridge",
    phase: "screen_explicit_approval",
    request: payloadExample(
      "screen_event_request",
      ["payload_kind", "event_type", "approved", "confirmation_nonce_hash"],
      {
        event_type: "screen_explicit_approval",
        approved: true,
        confirmation_nonce_hash: "sha256:confirmation_nonce_payload_fixture_001",
      },
    ),
    response: payloadExample(
      "screen_state_response",
      ["payload_kind", "state", "allowed_next_callbacks"],
      {
        state: "signed_envelope_ready_local_only",
        allowed_next_callbacks: ["build_signed_envelope_local_only_bridge", "rollback_to_disabled_bridge"],
      },
    ),
    localOnly: true,
    sensitiveFieldsAbsent: ABSENT_SENSITIVE_FIELDS,
  },
  {
    index: 8,
    callback: "build_signed_envelope_local_only_bridge",
    phase: "local_only_signing_preview",
    request: payloadExample(
      "local_only_signing_preview_request",
      ["payload_kind", "challenge_id", "signing_key_ref", "signing_material_hash"],
      {
        challenge_id: "tb_challenge_payload_fixture_001",
        signing_key_ref: "platform_secure_signing_key_ref",
        signing_material_hash: "sha256:signing_material_payload_fixture_001",
      },
    ),
    response: payloadExample(
      "local_only_signed_envelope_preview_response",
      ["payload_kind", "envelope_preview", "signature_algorithm"],
      {
        signature_algorithm: "ECDSA-P256-SHA256",
        envelope_preview: {
          payload_hash: "sha256:bootstrap_payload_fixture_001",
          signature_b64u: "sig_payload_fixture_001",
          local_only: true,
        },
      },
    ),
    localOnly: true,
    sensitiveFieldsAbsent: ABSENT_SENSITIVE_FIELDS,
  },
  {
    index: 9,
    callback: "prepare_encrypted_delivery_preview_bridge",
    phase: "encrypted_delivery_preview",
    request: payloadExample(
      "encrypted_delivery_preview_request",
      ["payload_kind", "target_device_public_key_fingerprint", "delivery_aad_hash"],
      {
        target_device_public_key_fingerprint: "fp_target_device_payload_fixture_001",
        delivery_aad_hash: "sha256:token_delivery_aad_payload_fixture_001",
      },
    ),
    response: payloadExample(
      "encrypted_delivery_preview_response",
      ["payload_kind", "delivery_preview", "plaintext_token_visible"],
      {
        plaintext_token_visible: false,
        delivery_preview: {
          aad_hash: "sha256:token_delivery_aad_payload_fixture_001",
          ciphertext_hash: "sha256:encrypted_delivery_payload_fixture_001",
          target_device_public_key_fingerprint: "fp_target_device_payload_fixture_001",
        },
      },
    ),
    localOnly: true,
    sensitiveFieldsAbsent: ABSENT_SENSITIVE_FIELDS,
  },
  {
    index: 10,
    callback: "rollback_to_disabled_bridge",
    phase: "rollback_to_disabled",
    request: payloadExample(
      "rollback_to_disabled_request",
      ["payload_kind", "reason", "clear_refs"],
      {
        reason: "scenario_trace_completed",
        clear_refs: ["local_auth_result_ref", "signed_envelope_preview", "encrypted_delivery_preview"],
      },
    ),
    response: payloadExample(
      "rollback_to_disabled_response",
      ["payload_kind", "state", "public_token_issuance"],
      {
        state: "rollback_to_disabled",
        public_token_issuance: "disabled",
      },
    ),
    localOnly: true,
    sensitiveFieldsAbsent: ABSENT_SENSITIVE_FIELDS,
  },
] as const satisfies readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadTraceStep[];

const FORBIDDEN_PAYLOAD_ACTIONS = [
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
  "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiPayloadFixtures.mjs",
  "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiPayloadFixtures.mjs",
  "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiPayloadFixtures.mjs",
  "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiPayloadFixtures.mjs",
  "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiScenarioHarness.mjs",
  "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiScenarioHarness.mjs",
  "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiScenarioHarness.mjs",
  "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiScenarioHarness.mjs",
] as const;

const REQUIRED_PAYLOAD_SOURCE_MARKERS = [
  "native_local_confirmation_bridge_api_payload_fixtures",
  "TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_PAYLOAD_FIXTURES",
  "typed_callback_payload_fixtures",
  "payload_trace",
  "payload_kind",
  "sensitive_fields_absent",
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

const FORBIDDEN_PAYLOAD_SOURCE_MARKERS = [
  "submitSignedEnvelope",
  "issueLifecycleToken",
  "rotateLifecycleToken",
  "persistLifecycleToken",
  "issueChallenge",
  "plaintextLifecycleToken",
  "signingPrivateKey",
  "devicePrivateKey",
  "telegramInitData",
  "X-Init-Data",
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
  "native_local_confirmation_bridge_api_payload_fixtures",
  "typed callback payload fixtures",
  "payload trace",
  "checked scenario harness",
  "challenge_submit_public/disabled",
  "no plaintext lifecycle token",
  "no private key material",
  "no Telegram bridge auth",
  "no network access",
  "no public token issuance",
] as const;

const REQUIRED_OPERATIONS_MARKERS = [
  "native_local_confirmation_bridge_api_payload_fixtures",
  "npm run check:token-bootstrap-native-local-confirmation-bridge-api-payload-fixtures",
  "CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_PAYLOAD_FIXTURES=0",
  "typed callback payload fixtures",
  "challenge_submit_public/disabled",
] as const;

const PLATFORM_PAYLOAD_FIXTURE_SOURCE_FILES: Record<DeviceLifecycleTokenBootstrapNativePlatform, string> = {
  android: "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiPayloadFixtures.mjs",
  ios: "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiPayloadFixtures.mjs",
  desktop: "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiPayloadFixtures.mjs",
};

const PLATFORM_SCENARIO_HARNESS_SOURCE_FILES: Record<DeviceLifecycleTokenBootstrapNativePlatform, string> = {
  android: "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiScenarioHarness.mjs",
  ios: "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiScenarioHarness.mjs",
  desktop: "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiScenarioHarness.mjs",
};

const PLATFORM_BRIDGE_API_STUB_SOURCE_FILES: Record<DeviceLifecycleTokenBootstrapNativePlatform, string> = {
  android: "native/android/token-bootstrap/NativeLocalConfirmationBridgeAdapter.kt",
  ios: "native/ios/token-bootstrap/NativeLocalConfirmationBridgeAdapter.swift",
  desktop: "native/desktop/token-bootstrap/NativeLocalConfirmationBridgeAdapter.ts",
};

const PLATFORM_BINDINGS: Record<DeviceLifecycleTokenBootstrapNativePlatform, DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtureBindings> = {
  android: {
    scenarioHarnessSourceFile: PLATFORM_SCENARIO_HARNESS_SOURCE_FILES.android,
    bridgeApiStubSourceFile: PLATFORM_BRIDGE_API_STUB_SOURCE_FILES.android,
    payloadFixtureSourceFile: PLATFORM_PAYLOAD_FIXTURE_SOURCE_FILES.android,
    sharedPayloadFixtureRef: "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiPayloadFixtures.mjs",
    callbackInterface: "NativeLocalConfirmationBridgeAdapterCallbacks",
    payloadSchemaRef: "docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_PAYLOAD_FIXTURES.md#payload-trace",
  },
  ios: {
    scenarioHarnessSourceFile: PLATFORM_SCENARIO_HARNESS_SOURCE_FILES.ios,
    bridgeApiStubSourceFile: PLATFORM_BRIDGE_API_STUB_SOURCE_FILES.ios,
    payloadFixtureSourceFile: PLATFORM_PAYLOAD_FIXTURE_SOURCE_FILES.ios,
    sharedPayloadFixtureRef: "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiPayloadFixtures.mjs",
    callbackInterface: "NativeLocalConfirmationBridgeAdapterCallbacks",
    payloadSchemaRef: "docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_PAYLOAD_FIXTURES.md#payload-trace",
  },
  desktop: {
    scenarioHarnessSourceFile: PLATFORM_SCENARIO_HARNESS_SOURCE_FILES.desktop,
    bridgeApiStubSourceFile: PLATFORM_BRIDGE_API_STUB_SOURCE_FILES.desktop,
    payloadFixtureSourceFile: PLATFORM_PAYLOAD_FIXTURE_SOURCE_FILES.desktop,
    sharedPayloadFixtureRef: "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiPayloadFixtures.mjs",
    callbackInterface: "NativeLocalConfirmationBridgeAdapterCallbacks",
    payloadSchemaRef: "docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_PAYLOAD_FIXTURES.md#payload-trace",
  },
};

function issue(
  component: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtureComponent,
  status: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtureIssueStatus,
  detail: string,
  extras: Partial<Omit<DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtureIssue, "component" | "status" | "detail">> = {},
): DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtureIssue {
  return { component, status, detail, ...extras };
}

function isNativePlatform(value: string): value is DeviceLifecycleTokenBootstrapNativePlatform {
  return DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS.includes(value as DeviceLifecycleTokenBootstrapNativePlatform);
}

function requireSource(
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtureIssue[],
  component: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtureComponent,
  source: string | undefined,
): string | null {
  if (!source) {
    issues.push(issue(component, "source_missing", `${component} source is required for native local-confirmation bridge API payload fixture checks`));
    return null;
  }
  return source;
}

function expectedScenarioHarness(platform: DeviceLifecycleTokenBootstrapNativePlatform): DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarnessDeclaration {
  return createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioReferenceHarnesses().find((harness) => harness.platform === platform)!;
}

function traceShape(trace: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadTraceStep[]) {
  return trace.map((step) => ({
    index: step.index,
    callback: step.callback,
    phase: step.phase,
    request: step.request,
    response: step.response,
    localOnly: step.localOnly,
    sensitiveFieldsAbsent: step.sensitiveFieldsAbsent,
  }));
}

function hasOwnRecursive(value: unknown, field: string): boolean {
  if (!value || typeof value !== "object") {
    return false;
  }
  if (Object.prototype.hasOwnProperty.call(value, field)) {
    return true;
  }
  if (Array.isArray(value)) {
    return value.some((item) => hasOwnRecursive(item, field));
  }
  return Object.values(value as Record<string, unknown>).some((item) => hasOwnRecursive(item, field));
}

function evaluateDependency(
  input: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtureInput,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtureIssue[],
) {
  if (!input.native_local_confirmation_bridge_api_scenario_harness_evaluation) {
    issues.push(issue(
      "native-local-confirmation-bridge-api-scenario-harness",
      "native_local_confirmation_bridge_api_scenario_harness_missing",
      "native bridge API payload fixtures must depend on deterministic scenario harness readiness",
    ));
    return;
  }

  if (input.native_local_confirmation_bridge_api_scenario_harness_evaluation.status !== "native_local_confirmation_bridge_api_scenario_harness_ready") {
    issues.push(issue(
      "native-local-confirmation-bridge-api-scenario-harness",
      "native_local_confirmation_bridge_api_scenario_harness_not_ready",
      "deterministic bridge API scenario harness must be ready before typed payload fixtures are accepted",
    ));
  }
}

function evaluatePayloadTrace(
  declaration: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtureDeclaration,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtureIssue[],
) {
  if (!declaration.payloadTrace || declaration.payloadTrace.length === 0) {
    issues.push(issue("platform-payload-fixtures", "payload_trace_missing", "native bridge API payload fixtures must include a payload trace", { platform: declaration.platform }));
    return;
  }

  if (JSON.stringify(traceShape(declaration.payloadTrace)) !== JSON.stringify(traceShape(REQUIRED_PAYLOAD_TRACE))) {
    issues.push(issue("platform-payload-fixtures", "payload_trace_order_mismatch", "native bridge API payload fixture trace must stay canonical", { platform: declaration.platform }));
  }

  const expectedByIndex = new Map<number, DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadTraceStep>(
    REQUIRED_PAYLOAD_TRACE.map((step) => [step.index, step]),
  );
  for (const step of declaration.payloadTrace) {
    const expected = expectedByIndex.get(step.index);
    if (!expected) {
      issues.push(issue("platform-payload-fixtures", "payload_trace_order_mismatch", "native bridge API payload fixture step index is not canonical", {
        platform: declaration.platform,
        ref: String(step.index),
      }));
      continue;
    }

    if (step.localOnly !== true) {
      issues.push(issue("platform-payload-fixtures", "payload_trace_local_only_missing", "native bridge API payload fixture trace must be local-only", {
        platform: declaration.platform,
        ref: `${step.index}:${step.callback}`,
      }));
    }

    if (step.request.kind !== expected.request.kind || step.response.kind !== expected.response.kind) {
      issues.push(issue("platform-payload-fixtures", "callback_payload_kind_mismatch", "native bridge API callback payload kinds must stay canonical", {
        platform: declaration.platform,
        ref: `${step.index}:${step.callback}`,
      }));
    }

    for (const field of step.request.requiredFields) {
      if (!hasOwnRecursive(step.request.canonical, field)) {
        issues.push(issue("platform-payload-fixtures", "callback_payload_required_field_missing", "native bridge API request payload is missing a required field", {
          platform: declaration.platform,
          ref: `${step.index}:request:${field}`,
        }));
      }
    }

    for (const field of step.response.requiredFields) {
      if (!hasOwnRecursive(step.response.canonical, field)) {
        issues.push(issue("platform-payload-fixtures", "callback_payload_required_field_missing", "native bridge API response payload is missing a required field", {
          platform: declaration.platform,
          ref: `${step.index}:response:${field}`,
        }));
      }
    }

    for (const field of ABSENT_SENSITIVE_FIELDS) {
      if (
        !step.sensitiveFieldsAbsent.includes(field) ||
        step.request.forbiddenFields.includes(field) !== true ||
        step.response.forbiddenFields.includes(field) !== true ||
        hasOwnRecursive(step.request.canonical, field) ||
        hasOwnRecursive(step.response.canonical, field)
      ) {
        issues.push(issue("platform-payload-fixtures", "sensitive_payload_field_present", `native bridge API payload fixture must not expose ${field}`, {
          platform: declaration.platform,
          ref: `${step.index}:${field}`,
        }));
      }
    }
  }
}

function evaluatePlatformDeclaration(
  declaration: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtureDeclaration,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtureIssue[],
) {
  if (declaration.v !== DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_PAYLOAD_FIXTURES_VERSION) {
    issues.push(issue("platform-payload-fixtures", "payload_fixtures_version_mismatch", "native bridge API payload fixtures version mismatch", { platform: declaration.platform }));
  }
  if (declaration.kind !== DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_PAYLOAD_FIXTURES_KIND) {
    issues.push(issue("platform-payload-fixtures", "payload_fixtures_kind_mismatch", "native bridge API payload fixtures kind mismatch", { platform: declaration.platform }));
  }
  if (declaration.fixtureName !== `phantom-${declaration.platform}-token-bootstrap-local-confirmation-bridge-api-payload-fixtures`) {
    issues.push(issue("platform-payload-fixtures", "payload_fixtures_name_mismatch", "native bridge API payload fixtures name mismatch", { platform: declaration.platform }));
  }
  if (declaration.currentServerState !== "challenge_submit_public/disabled") {
    issues.push(issue("platform-payload-fixtures", "invalid_current_state", "native bridge API payload fixtures must describe disabled public bootstrap state", { platform: declaration.platform }));
  }
  if (declaration.publicTokenIssuance !== "disabled") {
    issues.push(issue("platform-payload-fixtures", "public_issuance_enabled", "native bridge API payload fixtures must not enable public token issuance", { platform: declaration.platform }));
  }
  if (declaration.networkAccess !== "forbidden" || declaration.productionMutation !== "forbidden") {
    issues.push(issue("platform-payload-fixtures", "network_or_mutation_allowed", "native bridge API payload fixtures must not allow network access or production mutation", { platform: declaration.platform }));
  }
  if (declaration.persistentStorageWrites !== "forbidden") {
    issues.push(issue("platform-payload-fixtures", "persistent_storage_write_allowed", "native bridge API payload fixtures must not write persistent storage", { platform: declaration.platform }));
  }
  if (declaration.bridgeTransport !== "local_in_process_native_bridge") {
    issues.push(issue("platform-payload-fixtures", "invalid_bridge_transport", "native bridge API payload fixtures must use local in-process transport", { platform: declaration.platform }));
  }

  if (isNativePlatform(declaration.platform)) {
    if (JSON.stringify(declaration.scenarioHarness) !== JSON.stringify(expectedScenarioHarness(declaration.platform))) {
      issues.push(issue("platform-payload-fixtures", "scenario_harness_mismatch", "native bridge API payload fixtures must consume the checked scenario harness declaration", { platform: declaration.platform }));
    }
    if (JSON.stringify(declaration.bindings) !== JSON.stringify(PLATFORM_BINDINGS[declaration.platform])) {
      issues.push(issue("platform-payload-fixtures", "binding_missing", `${declaration.platform} native bridge API payload fixture bindings must remain canonical`, { platform: declaration.platform }));
    }
    if (!declaration.sourceFiles.includes(PLATFORM_PAYLOAD_FIXTURE_SOURCE_FILES[declaration.platform])) {
      issues.push(issue("platform-payload-fixtures", "source_file_missing", `${declaration.platform} native bridge API payload fixtures must reference their source file`, {
        platform: declaration.platform,
        ref: PLATFORM_PAYLOAD_FIXTURE_SOURCE_FILES[declaration.platform],
      }));
    }
  }

  evaluatePayloadTrace(declaration, issues);

  for (const forbidden of FORBIDDEN_PAYLOAD_ACTIONS) {
    if ((declaration.payloadTrace ?? []).some((step) => step.callback === forbidden) || !declaration.forbiddenPayloadActions.includes(forbidden)) {
      issues.push(issue("platform-payload-fixtures", "forbidden_payload_action_present", `native bridge API payload fixtures must forbid ${forbidden}`, {
        platform: declaration.platform,
        ref: forbidden,
      }));
    }
  }

  for (const sourceFile of REQUIRED_SOURCE_FILES) {
    if (!declaration.sourceFiles.includes(sourceFile)) {
      issues.push(issue("platform-payload-fixtures", "source_file_missing", `native bridge API payload fixtures must reference ${sourceFile}`, {
        platform: declaration.platform,
        ref: sourceFile,
      }));
    }
  }

  const guards = declaration.guards;
  if (
    !guards?.scenarioHarnessRequired ||
    !guards.typedCallbackPayloads ||
    !guards.deterministicPayloadTrace ||
    !guards.callbackOrderBoundToScenarioTrace ||
    !guards.payloadKindsStable ||
    !guards.localInProcessOnly ||
    !guards.noSubmitAction ||
    !guards.noNetworkRequests ||
    !guards.noProductionMutation ||
    !guards.noPersistentStorageWrites ||
    !guards.noTokenIssuance ||
    !guards.noPlaintextLifecycleToken ||
    !guards.noPrivateKeyMaterial ||
    !guards.noTelegramBridgeAuth ||
    !guards.telemetryRedacted
  ) {
    issues.push(issue("platform-payload-fixtures", "payload_guard_missing", "native bridge API payload fixture guards must all be true", { platform: declaration.platform }));
  }
}

function evaluatePlatformDeclarations(
  declarations: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtureDeclaration[],
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtureIssue[],
) {
  const seen = new Set<DeviceLifecycleTokenBootstrapNativePlatform>();

  for (const declaration of declarations) {
    if (!isNativePlatform(declaration.platform)) {
      issues.push(issue("platform-payload-fixtures", "unsupported_platform", `unsupported native bridge API payload fixtures platform ${declaration.platform}`, { platform: declaration.platform }));
      continue;
    }
    if (seen.has(declaration.platform)) {
      issues.push(issue("platform-payload-fixtures", "duplicate_platform", `duplicate native bridge API payload fixtures platform ${declaration.platform}`, { platform: declaration.platform }));
    }
    seen.add(declaration.platform);
    evaluatePlatformDeclaration(declaration, issues);
  }

  for (const platform of DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS) {
    if (!seen.has(platform)) {
      issues.push(issue("platform-payload-fixtures", "platform_missing", `native bridge API payload fixtures must include ${platform}`, { platform }));
    }
  }
}

function evaluateSources(
  sources: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtureSourceSnapshot,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtureIssue[],
) {
  const payloadFixtureSources = requireSource(issues, "payload-fixture-source", sources.payload_fixture_sources);
  if (payloadFixtureSources) {
    for (const marker of REQUIRED_PAYLOAD_SOURCE_MARKERS) {
      if (!payloadFixtureSources.includes(marker)) {
        issues.push(issue("payload-fixture-source", "payload_source_marker_missing", `payload fixture source must include ${marker}`, { ref: marker }));
      }
    }
    for (const marker of FORBIDDEN_PAYLOAD_SOURCE_MARKERS) {
      if (payloadFixtureSources.includes(marker)) {
        issues.push(issue("payload-fixture-source", "payload_source_forbidden_marker", `payload fixture source must not include ${marker}`, { ref: marker }));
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
  if (verifySource && !verifySource.includes('["run", "check:token-bootstrap-native-local-confirmation-bridge-api-payload-fixtures"]')) {
    issues.push(issue("verify-script", "verify_preflight_missing", "full verify must run native bridge API payload fixtures preflight"));
  }

  const ciSource = requireSource(issues, "ci-workflow", sources.ci_workflow_source);
  if (ciSource) {
    if (!ciSource.includes("Run token bootstrap native-local-confirmation-bridge-api-payload-fixtures preflight")) {
      issues.push(issue("ci-workflow", "ci_preflight_missing", "CI must expose native bridge API payload fixtures as a named preflight"));
    }
    if (!ciSource.includes("npm run check:token-bootstrap-native-local-confirmation-bridge-api-payload-fixtures")) {
      issues.push(issue("ci-workflow", "ci_preflight_missing", "CI must run native bridge API payload fixtures preflight"));
    }
  }

  const deploySource = requireSource(issues, "deploy-script", sources.deploy_script_source);
  if (deploySource) {
    if (!deploySource.includes("CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_PAYLOAD_FIXTURES")) {
      issues.push(issue("deploy-script", "deploy_preflight_missing", "deploy script must expose native bridge API payload fixtures emergency override"));
    }
    if (!deploySource.includes("npm run check:token-bootstrap-native-local-confirmation-bridge-api-payload-fixtures")) {
      issues.push(issue("deploy-script", "deploy_preflight_missing", "deploy script must run native bridge API payload fixtures preflight"));
    }
  }
}

export function createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadReferenceFixtures():
  readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtureDeclaration[] {
  return DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS.map((platform) => ({
    v: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_PAYLOAD_FIXTURES_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_PAYLOAD_FIXTURES_KIND,
    platform,
    fixtureName: `phantom-${platform}-token-bootstrap-local-confirmation-bridge-api-payload-fixtures`,
    fixtureMarker: "native_local_confirmation_bridge_api_payload_fixtures",
    currentServerState: "challenge_submit_public/disabled",
    publicTokenIssuance: "disabled",
    networkAccess: "forbidden",
    productionMutation: "forbidden",
    persistentStorageWrites: "forbidden",
    bridgeTransport: "local_in_process_native_bridge",
    scenarioHarness: expectedScenarioHarness(platform),
    payloadTrace: REQUIRED_PAYLOAD_TRACE,
    forbiddenPayloadActions: FORBIDDEN_PAYLOAD_ACTIONS,
    sourceFiles: REQUIRED_SOURCE_FILES,
    bindings: PLATFORM_BINDINGS[platform],
    guards: {
      scenarioHarnessRequired: true,
      typedCallbackPayloads: true,
      deterministicPayloadTrace: true,
      callbackOrderBoundToScenarioTrace: true,
      payloadKindsStable: true,
      localInProcessOnly: true,
      noSubmitAction: true,
      noNetworkRequests: true,
      noProductionMutation: true,
      noPersistentStorageWrites: true,
      noTokenIssuance: true,
      noPlaintextLifecycleToken: true,
      noPrivateKeyMaterial: true,
      noTelegramBridgeAuth: true,
      telemetryRedacted: true,
    },
  }));
}

export function createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtureSet():
  DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtureSet {
  return {
    v: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_PAYLOAD_FIXTURES_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_PAYLOAD_FIXTURE_SET_KIND,
    required_native_local_confirmation_bridge_api_scenario_harness_status: "native_local_confirmation_bridge_api_scenario_harness_ready",
    required_platforms: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS,
    required_payload_trace: REQUIRED_PAYLOAD_TRACE,
    forbidden_payload_actions: FORBIDDEN_PAYLOAD_ACTIONS,
    required_source_files: REQUIRED_SOURCE_FILES,
    required_payload_source_markers: REQUIRED_PAYLOAD_SOURCE_MARKERS,
    forbidden_payload_source_markers: FORBIDDEN_PAYLOAD_SOURCE_MARKERS,
    forbidden_current_public_markers: FORBIDDEN_CURRENT_PUBLIC_MARKERS,
    required_contract_markers: REQUIRED_CONTRACT_MARKERS,
    required_operations_markers: REQUIRED_OPERATIONS_MARKERS,
    negative_fixture_cases: [
      {
        name: "scenario-harness-not-ready",
        expected_issue_statuses: ["native_local_confirmation_bridge_api_scenario_harness_not_ready"],
      },
      {
        name: "missing-desktop-payload-fixtures",
        expected_issue_statuses: ["platform_missing"],
      },
      {
        name: "android-payload-order-drift",
        expected_issue_statuses: ["payload_trace_order_mismatch"],
      },
      {
        name: "ios-callback-payload-kind-drift",
        expected_issue_statuses: ["callback_payload_kind_mismatch", "payload_trace_order_mismatch"],
      },
      {
        name: "desktop-plaintext-token-leak",
        expected_issue_statuses: ["sensitive_payload_field_present"],
      },
      {
        name: "submit-payload-present",
        expected_issue_statuses: ["forbidden_payload_action_present"],
      },
      {
        name: "missing-payload-source-marker",
        expected_issue_statuses: ["payload_source_marker_missing"],
      },
      {
        name: "forbidden-payload-source-storage-write",
        expected_issue_statuses: ["payload_source_forbidden_marker"],
      },
      {
        name: "current-public-runtime-marker",
        expected_issue_statuses: ["current_public_issuance_marker_forbidden"],
      },
    ],
  };
}

export function evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtures(
  input: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtureInput,
): DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtureEvaluation {
  const issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtureIssue[] = [];

  evaluateDependency(input, issues);
  evaluatePlatformDeclarations(input.payloadFixtures, issues);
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
    status: "native_local_confirmation_bridge_api_payload_fixtures_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  };
}
