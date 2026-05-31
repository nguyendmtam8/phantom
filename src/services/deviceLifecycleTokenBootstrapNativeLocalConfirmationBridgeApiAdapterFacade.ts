import {
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtureSet,
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadReferenceFixtures,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtureDeclaration,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtureEvaluation,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadTraceStep,
} from "./deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtures.js";
import {
  DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS,
  type DeviceLifecycleTokenBootstrapNativePlatform,
} from "./deviceLifecycleTokenBootstrapNativeClientContract.js";

export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_ADAPTER_FACADE_VERSION = 1;
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_ADAPTER_FACADE_KIND =
  "device-lifecycle-token-bootstrap-native-local-confirmation-bridge-api-adapter-facade";
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_ADAPTER_FACADE_FIXTURE_SET_KIND =
  "device-lifecycle-token-bootstrap-native-local-confirmation-bridge-api-adapter-facade-fixtures";

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacadeCallbackBinding {
  index: number;
  callback: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadTraceStep["callback"] | string;
  phase: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadTraceStep["phase"] | string;
  facadeMethod: string;
  requestPayloadKind: string;
  responsePayloadKind: string;
  requiredRequestFields: readonly string[];
  requiredResponseFields: readonly string[];
  callbackDispatch: "local_in_process_native_bridge" | string;
  payloadSource: "typed_payload_fixture_trace" | string;
  localOnly: boolean;
  sensitiveFieldsAbsent: readonly string[];
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacadeBindings {
  payloadFixtureSourceFile: string;
  adapterFacadeSourceFile: string;
  bridgeApiStubSourceFile: string;
  bridgeAdapterSourceFile: string;
  sharedAdapterFacadeRef: string;
  payloadFixtureRef: string;
  callbackInterface: string;
  typedPayloadRef: string;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacadeGuards {
  payloadFixturesRequired: boolean;
  facadeConsumesTypedPayloadFixtures: boolean;
  callbacksMirrorPayloadTrace: boolean;
  requestResponsePayloadKindsPinned: boolean;
  localInProcessOnly: boolean;
  noSubmitAction: boolean;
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

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacadeDeclaration {
  v: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_ADAPTER_FACADE_VERSION;
  kind: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_ADAPTER_FACADE_KIND | string;
  platform: DeviceLifecycleTokenBootstrapNativePlatform | string;
  facadeName: string;
  facadeMarker: "native_local_confirmation_bridge_api_adapter_facade" | string;
  currentServerState: "challenge_submit_public/disabled" | string;
  publicTokenIssuance: "disabled" | "enabled";
  networkAccess: "forbidden" | "allowed";
  productionMutation: "forbidden" | "allowed";
  persistentStorageWrites: "forbidden" | "allowed";
  bridgeTransport: "local_in_process_native_bridge" | string;
  payloadFixtures: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtureDeclaration;
  callbackBindings: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacadeCallbackBinding[];
  facadeEntrypoints: readonly string[];
  forbiddenFacadeActions: readonly string[];
  sourceFiles: readonly string[];
  bindings: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacadeBindings;
  guards: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacadeGuards;
}

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacadeIssueStatus =
  | "adapter_facade_version_mismatch"
  | "adapter_facade_kind_mismatch"
  | "adapter_facade_name_mismatch"
  | "invalid_current_state"
  | "public_issuance_enabled"
  | "network_or_mutation_allowed"
  | "persistent_storage_write_allowed"
  | "invalid_bridge_transport"
  | "native_local_confirmation_bridge_api_payload_fixtures_missing"
  | "native_local_confirmation_bridge_api_payload_fixtures_not_ready"
  | "payload_fixtures_mismatch"
  | "platform_missing"
  | "unsupported_platform"
  | "duplicate_platform"
  | "callback_binding_missing"
  | "callback_binding_order_mismatch"
  | "callback_binding_local_only_missing"
  | "callback_payload_kind_mismatch"
  | "callback_payload_required_field_mismatch"
  | "forbidden_facade_action_present"
  | "source_file_missing"
  | "binding_missing"
  | "adapter_facade_guard_missing"
  | "source_missing"
  | "adapter_facade_source_marker_missing"
  | "adapter_facade_source_forbidden_marker"
  | "current_public_issuance_marker_forbidden"
  | "contract_marker_missing"
  | "operations_marker_missing"
  | "verify_preflight_missing"
  | "ci_preflight_missing"
  | "deploy_preflight_missing";

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacadeComponent =
  | "bridge-api-adapter-facade"
  | "native-local-confirmation-bridge-api-payload-fixtures"
  | "platform-adapter-facade"
  | "adapter-facade-source"
  | "current-public-server"
  | "contract-document"
  | "operations-runbook"
  | "verify-script"
  | "ci-workflow"
  | "deploy-script";

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacadeIssue {
  component: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacadeComponent;
  status: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacadeIssueStatus;
  detail: string;
  platform?: DeviceLifecycleTokenBootstrapNativePlatform | string;
  ref?: string;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacadeSourceSnapshot {
  current_public_server_source?: string;
  adapter_facade_sources?: string;
  contract_document_source?: string;
  operations_runbook_source?: string;
  verify_script_source?: string;
  ci_workflow_source?: string;
  deploy_script_source?: string;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacadeInput {
  adapterFacades: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacadeDeclaration[];
  sources: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacadeSourceSnapshot;
  native_local_confirmation_bridge_api_payload_fixtures_evaluation?:
    DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtureEvaluation;
}

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacadeEvaluation =
  | {
      status: "native_local_confirmation_bridge_api_adapter_facade_ready";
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
      issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacadeIssue[];
    };

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacadeNegativeCase {
  name: string;
  expected_issue_statuses: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacadeIssueStatus[];
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacadeFixtureSet {
  v: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_ADAPTER_FACADE_VERSION;
  kind: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_ADAPTER_FACADE_FIXTURE_SET_KIND;
  required_native_local_confirmation_bridge_api_payload_fixtures_status:
    "native_local_confirmation_bridge_api_payload_fixtures_ready";
  required_platforms: readonly DeviceLifecycleTokenBootstrapNativePlatform[];
  required_callback_bindings: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacadeCallbackBinding[];
  forbidden_facade_actions: readonly string[];
  required_source_files: readonly string[];
  required_adapter_facade_source_markers: readonly string[];
  forbidden_adapter_facade_source_markers: readonly string[];
  forbidden_current_public_markers: readonly string[];
  required_contract_markers: readonly string[];
  required_operations_markers: readonly string[];
  negative_fixture_cases: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacadeNegativeCase[];
}

const ABSENT_SENSITIVE_FIELDS = [
  "plaintext_lifecycle_token",
  "lifecycle_auth_token",
  "signing_private_key",
  "device_private_key",
  "telegram_init_data",
  "bot_token",
] as const;

const FACADE_METHODS_BY_INDEX: Record<number, string> = {
  1: "loadChallengeReadonly",
  2: "reduceScreenReviewChallenge",
  3: "reduceSdkLoadChallenge",
  4: "startPlatformLocalAuth",
  5: "reduceScreenLocalAuthSuccess",
  6: "reduceSdkLocalAuthSuccess",
  7: "reduceScreenExplicitApproval",
  8: "buildSignedEnvelopeLocalOnlyPreview",
  9: "prepareEncryptedDeliveryPreview",
  10: "rollbackToDisabled",
};

const REQUIRED_PAYLOAD_TRACE = createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtureSet()
  .required_payload_trace;

const REQUIRED_CALLBACK_BINDINGS = REQUIRED_PAYLOAD_TRACE.map((step) => ({
  index: step.index,
  callback: step.callback,
  phase: step.phase,
  facadeMethod: FACADE_METHODS_BY_INDEX[step.index] ?? `callback${step.index}`,
  requestPayloadKind: step.request.kind,
  responsePayloadKind: step.response.kind,
  requiredRequestFields: step.request.requiredFields,
  requiredResponseFields: step.response.requiredFields,
  callbackDispatch: "local_in_process_native_bridge",
  payloadSource: "typed_payload_fixture_trace",
  localOnly: true,
  sensitiveFieldsAbsent: ABSENT_SENSITIVE_FIELDS,
})) as readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacadeCallbackBinding[];

const FORBIDDEN_FACADE_ACTIONS = [
  "issue_challenge",
  "submit_signed_envelope",
  "issue_lifecycle_token",
  "rotate_lifecycle_token",
  "persist_lifecycle_token",
  "network_request",
  "background_signing",
  "auto_approve",
] as const;

const REQUIRED_SOURCE_FILES = [
  "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiAdapterFacade.mjs",
  "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiAdapterFacade.mjs",
  "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiAdapterFacade.mjs",
  "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiAdapterFacade.mjs",
  "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiPayloadFixtures.mjs",
  "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiPayloadFixtures.mjs",
  "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiPayloadFixtures.mjs",
  "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiPayloadFixtures.mjs",
] as const;

const REQUIRED_ADAPTER_FACADE_SOURCE_MARKERS = [
  "native_local_confirmation_bridge_api_adapter_facade",
  "TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_ADAPTER_FACADE",
  "typed_bridge_api_adapter_facade",
  "facade_callback_bindings",
  "typed_payload_fixture_trace",
  "adapter_facade_consumes_payload_fixtures",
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

const FORBIDDEN_ADAPTER_FACADE_SOURCE_MARKERS = [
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
  "native_local_confirmation_bridge_api_adapter_facade",
  "typed platform bridge API adapter facade",
  "adapter facade callback bindings",
  "checked payload fixtures",
  "challenge_submit_public/disabled",
  "no plaintext lifecycle token",
  "no private key material",
  "no Telegram bridge auth",
  "no network access",
  "no public token issuance",
] as const;

const REQUIRED_OPERATIONS_MARKERS = [
  "native_local_confirmation_bridge_api_adapter_facade",
  "npm run check:token-bootstrap-native-local-confirmation-bridge-api-adapter-facade",
  "CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_ADAPTER_FACADE=0",
  "typed platform bridge API adapter facade",
  "challenge_submit_public/disabled",
] as const;

const PLATFORM_BINDINGS: Record<DeviceLifecycleTokenBootstrapNativePlatform, DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacadeBindings> = {
  android: {
    payloadFixtureSourceFile: "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiPayloadFixtures.mjs",
    adapterFacadeSourceFile: "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiAdapterFacade.mjs",
    bridgeApiStubSourceFile: "native/android/token-bootstrap/NativeLocalConfirmationBridgeAdapter.kt",
    bridgeAdapterSourceFile: "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeAdapter.mjs",
    sharedAdapterFacadeRef: "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiAdapterFacade.mjs",
    payloadFixtureRef: "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiPayloadFixtures.mjs",
    callbackInterface: "AndroidNativeLocalConfirmationBridgeAdapterCallbacks",
    typedPayloadRef: "docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_PAYLOAD_FIXTURES.md#payload-trace",
  },
  ios: {
    payloadFixtureSourceFile: "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiPayloadFixtures.mjs",
    adapterFacadeSourceFile: "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiAdapterFacade.mjs",
    bridgeApiStubSourceFile: "native/ios/token-bootstrap/NativeLocalConfirmationBridgeAdapter.swift",
    bridgeAdapterSourceFile: "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeAdapter.mjs",
    sharedAdapterFacadeRef: "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiAdapterFacade.mjs",
    payloadFixtureRef: "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiPayloadFixtures.mjs",
    callbackInterface: "IosNativeLocalConfirmationBridgeAdapterCallbacks",
    typedPayloadRef: "docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_PAYLOAD_FIXTURES.md#payload-trace",
  },
  desktop: {
    payloadFixtureSourceFile: "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiPayloadFixtures.mjs",
    adapterFacadeSourceFile: "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiAdapterFacade.mjs",
    bridgeApiStubSourceFile: "native/desktop/token-bootstrap/NativeLocalConfirmationBridgeAdapter.ts",
    bridgeAdapterSourceFile: "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeAdapter.mjs",
    sharedAdapterFacadeRef: "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiAdapterFacade.mjs",
    payloadFixtureRef: "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiPayloadFixtures.mjs",
    callbackInterface: "DesktopNativeLocalConfirmationBridgeAdapterCallbacks",
    typedPayloadRef: "docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_PAYLOAD_FIXTURES.md#payload-trace",
  },
};

function isNativePlatform(platform: string): platform is DeviceLifecycleTokenBootstrapNativePlatform {
  return (DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS as readonly string[]).includes(platform);
}

function issue(
  component: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacadeComponent,
  status: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacadeIssueStatus,
  detail: string,
  extras: Pick<DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacadeIssue, "platform" | "ref"> = {},
): DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacadeIssue {
  return { component, status, detail, ...extras };
}

function requireSource(
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacadeIssue[],
  component: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacadeComponent,
  source: string | undefined,
): string | null {
  if (!source) {
    issues.push(issue(component, "source_missing", `${component} source is required for native bridge API adapter facade checks`));
    return null;
  }
  return source;
}

function expectedPayloadFixtures(platform: DeviceLifecycleTokenBootstrapNativePlatform): DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtureDeclaration {
  return createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadReferenceFixtures().find((fixtures) => fixtures.platform === platform)!;
}

function callbackBindingShape(
  bindings: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacadeCallbackBinding[],
) {
  return bindings.map((binding) => ({
    index: binding.index,
    callback: binding.callback,
    phase: binding.phase,
    facadeMethod: binding.facadeMethod,
    requestPayloadKind: binding.requestPayloadKind,
    responsePayloadKind: binding.responsePayloadKind,
  }));
}

function sorted(value: readonly string[]): string[] {
  return [...value].sort();
}

function evaluateDependency(
  input: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacadeInput,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacadeIssue[],
) {
  if (!input.native_local_confirmation_bridge_api_payload_fixtures_evaluation) {
    issues.push(issue(
      "native-local-confirmation-bridge-api-payload-fixtures",
      "native_local_confirmation_bridge_api_payload_fixtures_missing",
      "native bridge API adapter facade must depend on typed payload fixture readiness",
    ));
    return;
  }

  if (input.native_local_confirmation_bridge_api_payload_fixtures_evaluation.status !== "native_local_confirmation_bridge_api_payload_fixtures_ready") {
    issues.push(issue(
      "native-local-confirmation-bridge-api-payload-fixtures",
      "native_local_confirmation_bridge_api_payload_fixtures_not_ready",
      "typed payload fixtures must be ready before adapter facade declarations are accepted",
    ));
  }
}

function evaluateCallbackBindings(
  declaration: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacadeDeclaration,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacadeIssue[],
) {
  if (!declaration.callbackBindings || declaration.callbackBindings.length === 0) {
    issues.push(issue("platform-adapter-facade", "callback_binding_missing", "native bridge API adapter facade must include callback bindings", {
      platform: declaration.platform,
    }));
    return;
  }

  if (JSON.stringify(callbackBindingShape(declaration.callbackBindings)) !== JSON.stringify(callbackBindingShape(REQUIRED_CALLBACK_BINDINGS))) {
    issues.push(issue("platform-adapter-facade", "callback_binding_order_mismatch", "native bridge API adapter facade callback bindings must mirror the typed payload trace", {
      platform: declaration.platform,
    }));
  }

  const expectedByIndex = new Map<number, DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacadeCallbackBinding>(
    REQUIRED_CALLBACK_BINDINGS.map((binding) => [binding.index, binding]),
  );
  for (const binding of declaration.callbackBindings) {
    const expected = expectedByIndex.get(binding.index);
    if (!expected) {
      issues.push(issue("platform-adapter-facade", "callback_binding_order_mismatch", "native bridge API adapter facade callback index is not canonical", {
        platform: declaration.platform,
        ref: String(binding.index),
      }));
      continue;
    }
    if (binding.localOnly !== true || binding.callbackDispatch !== "local_in_process_native_bridge" || binding.payloadSource !== "typed_payload_fixture_trace") {
      issues.push(issue("platform-adapter-facade", "callback_binding_local_only_missing", "native bridge API adapter facade callbacks must stay local and payload-fixture-backed", {
        platform: declaration.platform,
        ref: `${binding.index}:${binding.callback}`,
      }));
    }
    if (binding.requestPayloadKind !== expected.requestPayloadKind || binding.responsePayloadKind !== expected.responsePayloadKind) {
      issues.push(issue("platform-adapter-facade", "callback_payload_kind_mismatch", "native bridge API adapter facade payload kinds must stay pinned", {
        platform: declaration.platform,
        ref: `${binding.index}:${binding.callback}`,
      }));
    }
    if (
      JSON.stringify(sorted(binding.requiredRequestFields)) !== JSON.stringify(sorted(expected.requiredRequestFields)) ||
      JSON.stringify(sorted(binding.requiredResponseFields)) !== JSON.stringify(sorted(expected.requiredResponseFields))
    ) {
      issues.push(issue("platform-adapter-facade", "callback_payload_required_field_mismatch", "native bridge API adapter facade required payload fields must stay pinned", {
        platform: declaration.platform,
        ref: `${binding.index}:${binding.callback}`,
      }));
    }
    for (const field of ABSENT_SENSITIVE_FIELDS) {
      if (!binding.sensitiveFieldsAbsent.includes(field)) {
        issues.push(issue("platform-adapter-facade", "callback_payload_required_field_mismatch", "native bridge API adapter facade must preserve sensitive-field exclusions", {
          platform: declaration.platform,
          ref: `${binding.index}:${binding.callback}:${field}`,
        }));
      }
    }
  }

  const serializedFacade = JSON.stringify({
    callbackBindings: declaration.callbackBindings,
    facadeEntrypoints: declaration.facadeEntrypoints,
  });
  for (const forbidden of FORBIDDEN_FACADE_ACTIONS) {
    if (serializedFacade.includes(forbidden)) {
      issues.push(issue("platform-adapter-facade", "forbidden_facade_action_present", `native bridge API adapter facade must not expose ${forbidden}`, {
        platform: declaration.platform,
        ref: forbidden,
      }));
    }
  }
}

function evaluatePlatformDeclaration(
  declaration: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacadeDeclaration,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacadeIssue[],
) {
  const platform = declaration.platform;
  const nativePlatform = isNativePlatform(String(platform))
    ? (String(platform) as DeviceLifecycleTokenBootstrapNativePlatform)
    : null;
  if (declaration.v !== DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_ADAPTER_FACADE_VERSION) {
    issues.push(issue("platform-adapter-facade", "adapter_facade_version_mismatch", "native bridge API adapter facade version must stay canonical", { platform }));
  }
  if (declaration.kind !== DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_ADAPTER_FACADE_KIND) {
    issues.push(issue("platform-adapter-facade", "adapter_facade_kind_mismatch", "native bridge API adapter facade kind must stay canonical", { platform }));
  }
  if (declaration.facadeName !== `phantom-${platform}-token-bootstrap-local-confirmation-bridge-api-adapter-facade`) {
    issues.push(issue("platform-adapter-facade", "adapter_facade_name_mismatch", "native bridge API adapter facade name must stay canonical", { platform }));
  }
  if (declaration.currentServerState !== "challenge_submit_public/disabled") {
    issues.push(issue("platform-adapter-facade", "invalid_current_state", "native bridge API adapter facade must target disabled public token bootstrap state", { platform }));
  }
  if (declaration.publicTokenIssuance !== "disabled") {
    issues.push(issue("platform-adapter-facade", "public_issuance_enabled", "native bridge API adapter facade must not enable token issuance", { platform }));
  }
  if (declaration.networkAccess !== "forbidden" || declaration.productionMutation !== "forbidden") {
    issues.push(issue("platform-adapter-facade", "network_or_mutation_allowed", "native bridge API adapter facade must not allow network access or production mutation", { platform }));
  }
  if (declaration.persistentStorageWrites !== "forbidden") {
    issues.push(issue("platform-adapter-facade", "persistent_storage_write_allowed", "native bridge API adapter facade must not allow persistent storage writes", { platform }));
  }
  if (declaration.bridgeTransport !== "local_in_process_native_bridge") {
    issues.push(issue("platform-adapter-facade", "invalid_bridge_transport", "native bridge API adapter facade must stay local in-process", { platform }));
  }
  if (nativePlatform && JSON.stringify(declaration.payloadFixtures) !== JSON.stringify(expectedPayloadFixtures(nativePlatform))) {
    issues.push(issue("platform-adapter-facade", "payload_fixtures_mismatch", "native bridge API adapter facade must consume canonical typed payload fixtures", { platform }));
  }

  evaluateCallbackBindings(declaration, issues);

  for (const sourceFile of REQUIRED_SOURCE_FILES) {
    if (!declaration.sourceFiles.includes(sourceFile)) {
      issues.push(issue("platform-adapter-facade", "source_file_missing", `native bridge API adapter facade source files must include ${sourceFile}`, {
        platform,
        ref: sourceFile,
      }));
    }
  }

  const expectedBindings = nativePlatform ? PLATFORM_BINDINGS[nativePlatform] : null;
  for (const key of [
    "payloadFixtureSourceFile",
    "adapterFacadeSourceFile",
    "bridgeApiStubSourceFile",
    "bridgeAdapterSourceFile",
    "sharedAdapterFacadeRef",
    "payloadFixtureRef",
    "callbackInterface",
    "typedPayloadRef",
  ] as const) {
    if (!declaration.bindings?.[key] || (expectedBindings && declaration.bindings[key] !== expectedBindings[key])) {
      issues.push(issue("platform-adapter-facade", "binding_missing", `native bridge API adapter facade binding ${key} must stay canonical`, {
        platform,
        ref: key,
      }));
    }
  }

  for (const [guard, enabled] of Object.entries(declaration.guards ?? {}) as [string, boolean][]) {
    if (enabled !== true) {
      issues.push(issue("platform-adapter-facade", "adapter_facade_guard_missing", `native bridge API adapter facade guard ${guard} must be enabled`, {
        platform,
        ref: guard,
      }));
    }
  }
  for (const guard of [
    "payloadFixturesRequired",
    "facadeConsumesTypedPayloadFixtures",
    "callbacksMirrorPayloadTrace",
    "requestResponsePayloadKindsPinned",
    "localInProcessOnly",
    "noSubmitAction",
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
      issues.push(issue("platform-adapter-facade", "adapter_facade_guard_missing", `native bridge API adapter facade guard ${guard} must be enabled`, {
        platform,
        ref: guard,
      }));
    }
  }
}

function evaluatePlatforms(
  declarations: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacadeDeclaration[],
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacadeIssue[],
) {
  const seen = new Set<string>();
  for (const declaration of declarations) {
    if (!isNativePlatform(String(declaration.platform))) {
      issues.push(issue("platform-adapter-facade", "unsupported_platform", `unsupported native bridge API adapter facade platform ${declaration.platform}`, {
        platform: declaration.platform,
      }));
      continue;
    }
    if (seen.has(declaration.platform)) {
      issues.push(issue("platform-adapter-facade", "duplicate_platform", `duplicate native bridge API adapter facade platform ${declaration.platform}`, {
        platform: declaration.platform,
      }));
    }
    seen.add(declaration.platform);
    evaluatePlatformDeclaration(declaration, issues);
  }

  for (const platform of DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS) {
    if (!seen.has(platform)) {
      issues.push(issue("platform-adapter-facade", "platform_missing", `native bridge API adapter facade must include ${platform}`, { platform }));
    }
  }
}

function evaluateSources(
  sources: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacadeSourceSnapshot,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacadeIssue[],
) {
  const adapterFacadeSources = requireSource(issues, "adapter-facade-source", sources.adapter_facade_sources);
  if (adapterFacadeSources) {
    for (const marker of REQUIRED_ADAPTER_FACADE_SOURCE_MARKERS) {
      if (!adapterFacadeSources.includes(marker)) {
        issues.push(issue("adapter-facade-source", "adapter_facade_source_marker_missing", `adapter facade source must include ${marker}`, { ref: marker }));
      }
    }
    for (const marker of FORBIDDEN_ADAPTER_FACADE_SOURCE_MARKERS) {
      if (adapterFacadeSources.includes(marker)) {
        issues.push(issue("adapter-facade-source", "adapter_facade_source_forbidden_marker", `adapter facade source must not include ${marker}`, { ref: marker }));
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
  if (verifySource && !verifySource.includes('["run", "check:token-bootstrap-native-local-confirmation-bridge-api-adapter-facade"]')) {
    issues.push(issue("verify-script", "verify_preflight_missing", "full verify must run native bridge API adapter facade preflight"));
  }

  const ciSource = requireSource(issues, "ci-workflow", sources.ci_workflow_source);
  if (ciSource) {
    if (!ciSource.includes("Run token bootstrap native-local-confirmation-bridge-api-adapter-facade preflight")) {
      issues.push(issue("ci-workflow", "ci_preflight_missing", "CI must expose native bridge API adapter facade as a named preflight"));
    }
    if (!ciSource.includes("npm run check:token-bootstrap-native-local-confirmation-bridge-api-adapter-facade")) {
      issues.push(issue("ci-workflow", "ci_preflight_missing", "CI must run native bridge API adapter facade preflight"));
    }
  }

  const deploySource = requireSource(issues, "deploy-script", sources.deploy_script_source);
  if (deploySource) {
    if (!deploySource.includes("CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_ADAPTER_FACADE")) {
      issues.push(issue("deploy-script", "deploy_preflight_missing", "deploy script must expose native bridge API adapter facade emergency override"));
    }
    if (!deploySource.includes("npm run check:token-bootstrap-native-local-confirmation-bridge-api-adapter-facade")) {
      issues.push(issue("deploy-script", "deploy_preflight_missing", "deploy script must run native bridge API adapter facade preflight"));
    }
  }
}

export function createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacadeReferenceDeclarations():
  readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacadeDeclaration[] {
  return DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS.map((platform) => ({
    v: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_ADAPTER_FACADE_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_ADAPTER_FACADE_KIND,
    platform,
    facadeName: `phantom-${platform}-token-bootstrap-local-confirmation-bridge-api-adapter-facade`,
    facadeMarker: "native_local_confirmation_bridge_api_adapter_facade",
    currentServerState: "challenge_submit_public/disabled",
    publicTokenIssuance: "disabled",
    networkAccess: "forbidden",
    productionMutation: "forbidden",
    persistentStorageWrites: "forbidden",
    bridgeTransport: "local_in_process_native_bridge",
    payloadFixtures: expectedPayloadFixtures(platform),
    callbackBindings: REQUIRED_CALLBACK_BINDINGS,
    facadeEntrypoints: REQUIRED_CALLBACK_BINDINGS.map((binding) => binding.facadeMethod),
    forbiddenFacadeActions: FORBIDDEN_FACADE_ACTIONS,
    sourceFiles: REQUIRED_SOURCE_FILES,
    bindings: PLATFORM_BINDINGS[platform],
    guards: {
      payloadFixturesRequired: true,
      facadeConsumesTypedPayloadFixtures: true,
      callbacksMirrorPayloadTrace: true,
      requestResponsePayloadKindsPinned: true,
      localInProcessOnly: true,
      noSubmitAction: true,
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

export function createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacadeFixtureSet():
  DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacadeFixtureSet {
  return {
    v: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_ADAPTER_FACADE_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_ADAPTER_FACADE_FIXTURE_SET_KIND,
    required_native_local_confirmation_bridge_api_payload_fixtures_status: "native_local_confirmation_bridge_api_payload_fixtures_ready",
    required_platforms: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS,
    required_callback_bindings: REQUIRED_CALLBACK_BINDINGS,
    forbidden_facade_actions: FORBIDDEN_FACADE_ACTIONS,
    required_source_files: REQUIRED_SOURCE_FILES,
    required_adapter_facade_source_markers: REQUIRED_ADAPTER_FACADE_SOURCE_MARKERS,
    forbidden_adapter_facade_source_markers: FORBIDDEN_ADAPTER_FACADE_SOURCE_MARKERS,
    forbidden_current_public_markers: FORBIDDEN_CURRENT_PUBLIC_MARKERS,
    required_contract_markers: REQUIRED_CONTRACT_MARKERS,
    required_operations_markers: REQUIRED_OPERATIONS_MARKERS,
    negative_fixture_cases: [
      {
        name: "payload-fixtures-not-ready",
        expected_issue_statuses: ["native_local_confirmation_bridge_api_payload_fixtures_not_ready"],
      },
      {
        name: "missing-desktop-adapter-facade",
        expected_issue_statuses: ["platform_missing"],
      },
      {
        name: "android-callback-order-drift",
        expected_issue_statuses: ["callback_binding_order_mismatch"],
      },
      {
        name: "ios-payload-kind-drift",
        expected_issue_statuses: ["callback_payload_kind_mismatch", "callback_binding_order_mismatch"],
      },
      {
        name: "desktop-submit-facade-action",
        expected_issue_statuses: ["forbidden_facade_action_present"],
      },
      {
        name: "missing-adapter-source-marker",
        expected_issue_statuses: ["adapter_facade_source_marker_missing"],
      },
      {
        name: "forbidden-adapter-source-network",
        expected_issue_statuses: ["adapter_facade_source_forbidden_marker"],
      },
      {
        name: "current-public-runtime-marker",
        expected_issue_statuses: ["current_public_issuance_marker_forbidden"],
      },
    ],
  };
}

export function evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacade(
  input: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacadeInput,
): DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacadeEvaluation {
  const issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacadeIssue[] = [];

  evaluateDependency(input, issues);
  evaluatePlatforms(input.adapterFacades, issues);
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
    status: "native_local_confirmation_bridge_api_adapter_facade_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  };
}
