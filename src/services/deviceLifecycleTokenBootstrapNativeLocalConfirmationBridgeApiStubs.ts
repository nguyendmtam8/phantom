import {
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeReferenceAdapters,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdapterDeclaration,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdaptersEvaluation,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeCallback,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationForbiddenBridgeCallback,
} from "./deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdapters.js";
import {
  DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS,
  type DeviceLifecycleTokenBootstrapNativePlatform,
} from "./deviceLifecycleTokenBootstrapNativeClientContract.js";

export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_STUBS_VERSION = 1;
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_STUB_KIND =
  "device-lifecycle-token-bootstrap-native-local-confirmation-bridge-api-stub";
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_STUBS_FIXTURE_KIND =
  "device-lifecycle-token-bootstrap-native-local-confirmation-bridge-api-stubs-fixtures";

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiSurface =
  | "bridge_adapter_contract_import"
  | "platform_callback_interface"
  | "readonly_challenge_callback"
  | "platform_local_auth_callback"
  | "screen_event_callback"
  | "sdk_event_callback"
  | "local_only_signed_envelope_preview_callback"
  | "encrypted_delivery_preview_callback"
  | "rollback_callback";

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiStubBindings {
  bridgeAdapterRef: string;
  platformSourceFile: string;
  callbackInterface: string;
  localAuthApiRef: string;
  localSignerApiRef: string;
  uiEventApiRef: string;
  rollbackApiRef: string;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiStubGuards {
  bridgeAdapterContractRequired: boolean;
  localInProcessOnly: boolean;
  callbacksLocalOnly: boolean;
  challengeReadonly: boolean;
  localConfirmationBeforeSigning: boolean;
  explicitUserApprovalRequired: boolean;
  noSubmitAction: boolean;
  noNetworkRequests: boolean;
  noProductionMutation: boolean;
  noPersistentStorageWrites: boolean;
  noTokenIssuance: boolean;
  noBackgroundSigning: boolean;
  noPlaintextRequesterToken: boolean;
  rollbackAlwaysAvailable: boolean;
  telemetryRedacted: boolean;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiStubDeclaration {
  v: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_STUBS_VERSION;
  kind: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_STUB_KIND | string;
  platform: DeviceLifecycleTokenBootstrapNativePlatform | string;
  stubName: string;
  stubMarker: "native_local_confirmation_bridge_api_stub" | string;
  currentServerState: "challenge_submit_public/disabled" | string;
  publicTokenIssuance: "disabled" | "enabled";
  networkAccess: "forbidden" | "allowed";
  productionMutation: "forbidden" | "allowed";
  persistentStorageWrites: "forbidden" | "allowed";
  bridgeTransport: "local_in_process_native_bridge" | string;
  bridgeAdapter: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdapterDeclaration;
  surfaces: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiSurface[];
  bridgeCallbacks: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeCallback[];
  forbiddenBridgeCallbacks: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationForbiddenBridgeCallback[];
  sourceFiles: readonly string[];
  bindings: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiStubBindings;
  guards: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiStubGuards;
}

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiStubsIssueStatus =
  | "bridge_api_stub_version_mismatch"
  | "bridge_api_stub_kind_mismatch"
  | "invalid_current_state"
  | "public_issuance_enabled"
  | "network_or_mutation_allowed"
  | "persistent_storage_write_allowed"
  | "invalid_bridge_transport"
  | "native_local_confirmation_bridge_adapters_missing"
  | "native_local_confirmation_bridge_adapters_not_ready"
  | "bridge_adapter_mismatch"
  | "platform_missing"
  | "unsupported_platform"
  | "duplicate_platform"
  | "surface_missing"
  | "bridge_callback_missing"
  | "forbidden_bridge_callback_present"
  | "source_file_missing"
  | "binding_missing"
  | "bridge_api_guard_missing"
  | "source_missing"
  | "bridge_api_stub_marker_missing"
  | "bridge_api_stub_forbidden_marker"
  | "current_public_issuance_marker_forbidden"
  | "contract_marker_missing"
  | "operations_marker_missing"
  | "verify_preflight_missing"
  | "ci_preflight_missing"
  | "deploy_preflight_missing";

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiStubsComponent =
  | "bridge-api-stubs"
  | "native-local-confirmation-bridge-adapters"
  | "platform-bridge-api-stub"
  | "bridge-api-stub-source"
  | "current-public-server"
  | "contract-document"
  | "operations-runbook"
  | "verify-script"
  | "ci-workflow"
  | "deploy-script";

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiStubsIssue {
  component: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiStubsComponent;
  status: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiStubsIssueStatus;
  detail: string;
  platform?: DeviceLifecycleTokenBootstrapNativePlatform | string;
  surface?: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiSurface;
  ref?: string;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiStubsSourceSnapshot {
  current_public_server_source?: string;
  bridge_api_stub_sources?: string;
  contract_document_source?: string;
  operations_runbook_source?: string;
  verify_script_source?: string;
  ci_workflow_source?: string;
  deploy_script_source?: string;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiStubsInput {
  stubs: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiStubDeclaration[];
  sources: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiStubsSourceSnapshot;
  native_local_confirmation_bridge_adapters_evaluation?: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdaptersEvaluation;
}

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiStubsEvaluation =
  | {
      status: "native_local_confirmation_bridge_api_stubs_ready";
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
      issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiStubsIssue[];
    };

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiStubsNegativeFixtureCase {
  name: string;
  expected_issue_statuses: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiStubsIssueStatus[];
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiStubsFixtureSet {
  v: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_STUBS_VERSION;
  kind: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_STUBS_FIXTURE_KIND;
  required_native_local_confirmation_bridge_adapters_status: "native_local_confirmation_bridge_adapters_ready";
  required_platforms: readonly DeviceLifecycleTokenBootstrapNativePlatform[];
  required_surfaces: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiSurface[];
  required_bridge_callbacks: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeCallback[];
  forbidden_bridge_callbacks: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationForbiddenBridgeCallback[];
  required_source_files: readonly string[];
  required_bridge_api_stub_markers: readonly string[];
  forbidden_bridge_api_stub_markers: readonly string[];
  forbidden_current_public_markers: readonly string[];
  required_contract_markers: readonly string[];
  required_operations_markers: readonly string[];
  negative_fixture_cases: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiStubsNegativeFixtureCase[];
}

const REQUIRED_SURFACES = [
  "bridge_adapter_contract_import",
  "platform_callback_interface",
  "readonly_challenge_callback",
  "platform_local_auth_callback",
  "screen_event_callback",
  "sdk_event_callback",
  "local_only_signed_envelope_preview_callback",
  "encrypted_delivery_preview_callback",
  "rollback_callback",
] as const satisfies readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiSurface[];

const REQUIRED_BRIDGE_CALLBACKS = [
  "load_challenge_readonly_bridge",
  "start_platform_local_auth_bridge",
  "reduce_screen_event_bridge",
  "reduce_sdk_event_bridge",
  "build_signed_envelope_local_only_bridge",
  "prepare_encrypted_delivery_preview_bridge",
  "rollback_to_disabled_bridge",
] as const satisfies readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeCallback[];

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
  "native/android/token-bootstrap/NativeLocalConfirmationBridgeAdapter.kt",
  "native/ios/token-bootstrap/NativeLocalConfirmationBridgeAdapter.swift",
  "native/desktop/token-bootstrap/NativeLocalConfirmationBridgeAdapter.ts",
  "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeAdapter.mjs",
  "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeAdapter.mjs",
  "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeAdapter.mjs",
] as const;

const REQUIRED_BRIDGE_API_STUB_MARKERS = [
  "native_local_confirmation_bridge_api_stub",
  "NativeLocalConfirmationBridgeAdapter",
  "NativeLocalConfirmationBridgeAdapterCallbacks",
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

const FORBIDDEN_BRIDGE_API_STUB_MARKERS = [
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
  "native_local_confirmation_bridge_api_stub",
  "native bridge API stub files",
  "checked bridge adapter contract",
  "Android/iOS/desktop native bridge API stubs",
  "challenge_submit_public/disabled",
  "no network access",
  "no production mutation",
  "no public token issuance",
  "no submit action",
] as const;

const REQUIRED_OPERATIONS_MARKERS = [
  "native_local_confirmation_bridge_api_stub",
  "npm run check:token-bootstrap-native-local-confirmation-bridge-api-stubs",
  "CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_STUBS=0",
  "native bridge API stub files",
  "challenge_submit_public/disabled",
] as const;

const PLATFORM_SOURCE_FILES: Record<DeviceLifecycleTokenBootstrapNativePlatform, string> = {
  android: "native/android/token-bootstrap/NativeLocalConfirmationBridgeAdapter.kt",
  ios: "native/ios/token-bootstrap/NativeLocalConfirmationBridgeAdapter.swift",
  desktop: "native/desktop/token-bootstrap/NativeLocalConfirmationBridgeAdapter.ts",
};

const PLATFORM_BINDINGS: Record<DeviceLifecycleTokenBootstrapNativePlatform, DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiStubBindings> = {
  android: {
    bridgeAdapterRef: "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeAdapter.mjs",
    platformSourceFile: PLATFORM_SOURCE_FILES.android,
    callbackInterface: "NativeLocalConfirmationBridgeAdapterCallbacks",
    localAuthApiRef: "BiometricPrompt local-only API callback",
    localSignerApiRef: "Android Keystore local-only signing API callback",
    uiEventApiRef: "Android UI event reducer bridge API",
    rollbackApiRef: "Android rollback bridge API",
  },
  ios: {
    bridgeAdapterRef: "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeAdapter.mjs",
    platformSourceFile: PLATFORM_SOURCE_FILES.ios,
    callbackInterface: "NativeLocalConfirmationBridgeAdapterCallbacks",
    localAuthApiRef: "LAContext local-only API callback",
    localSignerApiRef: "Secure Enclave local-only signing API callback",
    uiEventApiRef: "iOS UI event reducer bridge API",
    rollbackApiRef: "iOS rollback bridge API",
  },
  desktop: {
    bridgeAdapterRef: "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeAdapter.mjs",
    platformSourceFile: PLATFORM_SOURCE_FILES.desktop,
    callbackInterface: "NativeLocalConfirmationBridgeAdapterCallbacks",
    localAuthApiRef: "Desktop local confirmation API callback",
    localSignerApiRef: "OS credential vault local-only signing API callback",
    uiEventApiRef: "Desktop UI event reducer bridge API",
    rollbackApiRef: "Desktop rollback bridge API",
  },
};

function issue(
  component: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiStubsComponent,
  status: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiStubsIssueStatus,
  detail: string,
  extras: Partial<Omit<DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiStubsIssue, "component" | "status" | "detail">> = {},
): DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiStubsIssue {
  return { component, status, detail, ...extras };
}

function isNativePlatform(value: string): value is DeviceLifecycleTokenBootstrapNativePlatform {
  return DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS.includes(value as DeviceLifecycleTokenBootstrapNativePlatform);
}

function requireSource(
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiStubsIssue[],
  component: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiStubsComponent,
  source: string | undefined,
): string | null {
  if (!source) {
    issues.push(issue(component, "source_missing", `${component} source is required for native local-confirmation bridge API stub checks`));
    return null;
  }
  return source;
}

function expectedBridgeAdapter(platform: DeviceLifecycleTokenBootstrapNativePlatform): DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdapterDeclaration {
  return createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeReferenceAdapters().find((adapter) => adapter.platform === platform)!;
}

function evaluateDependency(
  input: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiStubsInput,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiStubsIssue[],
) {
  if (!input.native_local_confirmation_bridge_adapters_evaluation) {
    issues.push(issue(
      "native-local-confirmation-bridge-adapters",
      "native_local_confirmation_bridge_adapters_missing",
      "native local-confirmation bridge API stubs must depend on bridge adapter readiness",
    ));
    return;
  }

  if (input.native_local_confirmation_bridge_adapters_evaluation.status !== "native_local_confirmation_bridge_adapters_ready") {
    issues.push(issue(
      "native-local-confirmation-bridge-adapters",
      "native_local_confirmation_bridge_adapters_not_ready",
      "checked bridge adapter contract must be ready before bridge API stubs are accepted",
    ));
  }
}

function evaluatePlatformStub(
  stub: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiStubDeclaration,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiStubsIssue[],
) {
  if (stub.v !== DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_STUBS_VERSION) {
    issues.push(issue("platform-bridge-api-stub", "bridge_api_stub_version_mismatch", "native local-confirmation bridge API stub version mismatch", { platform: stub.platform }));
  }
  if (stub.kind !== DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_STUB_KIND) {
    issues.push(issue("platform-bridge-api-stub", "bridge_api_stub_kind_mismatch", "native local-confirmation bridge API stub kind mismatch", { platform: stub.platform }));
  }
  if (stub.currentServerState !== "challenge_submit_public/disabled") {
    issues.push(issue("platform-bridge-api-stub", "invalid_current_state", "native local-confirmation bridge API stub must describe disabled public bootstrap state", { platform: stub.platform }));
  }
  if (stub.publicTokenIssuance !== "disabled") {
    issues.push(issue("platform-bridge-api-stub", "public_issuance_enabled", "native local-confirmation bridge API stub must not enable public token issuance", { platform: stub.platform }));
  }
  if (stub.networkAccess !== "forbidden" || stub.productionMutation !== "forbidden") {
    issues.push(issue("platform-bridge-api-stub", "network_or_mutation_allowed", "native local-confirmation bridge API stub must not allow network access or production mutation", { platform: stub.platform }));
  }
  if (stub.persistentStorageWrites !== "forbidden") {
    issues.push(issue("platform-bridge-api-stub", "persistent_storage_write_allowed", "native local-confirmation bridge API stub must not write persistent storage", { platform: stub.platform }));
  }
  if (stub.bridgeTransport !== "local_in_process_native_bridge") {
    issues.push(issue("platform-bridge-api-stub", "invalid_bridge_transport", "native local-confirmation bridge API stub must use local in-process transport", { platform: stub.platform }));
  }

  if (isNativePlatform(stub.platform)) {
    if (JSON.stringify(stub.bridgeAdapter) !== JSON.stringify(expectedBridgeAdapter(stub.platform))) {
      issues.push(issue("platform-bridge-api-stub", "bridge_adapter_mismatch", "native local-confirmation bridge API stub must consume the checked bridge adapter declaration", { platform: stub.platform }));
    }
    if (JSON.stringify(stub.bindings) !== JSON.stringify(PLATFORM_BINDINGS[stub.platform])) {
      issues.push(issue("platform-bridge-api-stub", "binding_missing", `${stub.platform} bridge API stub bindings must remain canonical`, { platform: stub.platform }));
    }
    if (!stub.sourceFiles.includes(PLATFORM_SOURCE_FILES[stub.platform])) {
      issues.push(issue("platform-bridge-api-stub", "source_file_missing", `${stub.platform} bridge API stub must reference its source file`, {
        platform: stub.platform,
        ref: PLATFORM_SOURCE_FILES[stub.platform],
      }));
    }
  }

  for (const surface of REQUIRED_SURFACES) {
    if (!stub.surfaces.includes(surface)) {
      issues.push(issue("platform-bridge-api-stub", "surface_missing", `native local-confirmation bridge API stub is missing ${surface}`, {
        platform: stub.platform,
        surface,
      }));
    }
  }
  for (const callback of REQUIRED_BRIDGE_CALLBACKS) {
    if (!stub.bridgeCallbacks.includes(callback)) {
      issues.push(issue("platform-bridge-api-stub", "bridge_callback_missing", `native local-confirmation bridge API stub is missing ${callback}`, {
        platform: stub.platform,
        ref: callback,
      }));
    }
  }
  for (const forbidden of FORBIDDEN_BRIDGE_CALLBACKS) {
    if ((stub.bridgeCallbacks as readonly string[]).includes(forbidden) || !stub.forbiddenBridgeCallbacks.includes(forbidden)) {
      issues.push(issue("platform-bridge-api-stub", "forbidden_bridge_callback_present", `native local-confirmation bridge API stub must forbid ${forbidden}`, {
        platform: stub.platform,
        ref: forbidden,
      }));
    }
  }
  for (const sourceFile of REQUIRED_SOURCE_FILES) {
    if (!stub.sourceFiles.includes(sourceFile)) {
      issues.push(issue("platform-bridge-api-stub", "source_file_missing", `native local-confirmation bridge API stub must reference ${sourceFile}`, {
        platform: stub.platform,
        ref: sourceFile,
      }));
    }
  }

  const guards = stub.guards;
  if (
    !guards?.bridgeAdapterContractRequired ||
    !guards.localInProcessOnly ||
    !guards.callbacksLocalOnly ||
    !guards.challengeReadonly ||
    !guards.localConfirmationBeforeSigning ||
    !guards.explicitUserApprovalRequired ||
    !guards.noSubmitAction ||
    !guards.noNetworkRequests ||
    !guards.noProductionMutation ||
    !guards.noPersistentStorageWrites ||
    !guards.noTokenIssuance ||
    !guards.noBackgroundSigning ||
    !guards.noPlaintextRequesterToken ||
    !guards.rollbackAlwaysAvailable ||
    !guards.telemetryRedacted
  ) {
    issues.push(issue("platform-bridge-api-stub", "bridge_api_guard_missing", "native local-confirmation bridge API stub guards must all be true", { platform: stub.platform }));
  }
}

function evaluatePlatformStubs(
  stubs: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiStubDeclaration[],
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiStubsIssue[],
) {
  const seen = new Set<DeviceLifecycleTokenBootstrapNativePlatform>();

  for (const stub of stubs) {
    if (!isNativePlatform(stub.platform)) {
      issues.push(issue("platform-bridge-api-stub", "unsupported_platform", `unsupported native local-confirmation bridge API stub platform ${stub.platform}`, { platform: stub.platform }));
      continue;
    }
    if (seen.has(stub.platform)) {
      issues.push(issue("platform-bridge-api-stub", "duplicate_platform", `duplicate native local-confirmation bridge API stub platform ${stub.platform}`, { platform: stub.platform }));
    }
    seen.add(stub.platform);
    evaluatePlatformStub(stub, issues);
  }

  for (const platform of DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS) {
    if (!seen.has(platform)) {
      issues.push(issue("platform-bridge-api-stub", "platform_missing", `native local-confirmation bridge API stubs must include ${platform}`, { platform }));
    }
  }
}

function evaluateSources(
  sources: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiStubsSourceSnapshot,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiStubsIssue[],
) {
  const bridgeApiStubSources = requireSource(issues, "bridge-api-stub-source", sources.bridge_api_stub_sources);
  if (bridgeApiStubSources) {
    for (const marker of REQUIRED_BRIDGE_API_STUB_MARKERS) {
      if (!bridgeApiStubSources.includes(marker)) {
        issues.push(issue("bridge-api-stub-source", "bridge_api_stub_marker_missing", `bridge API stub source must include ${marker}`, { ref: marker }));
      }
    }
    for (const marker of FORBIDDEN_BRIDGE_API_STUB_MARKERS) {
      if (bridgeApiStubSources.includes(marker)) {
        issues.push(issue("bridge-api-stub-source", "bridge_api_stub_forbidden_marker", `bridge API stub source must not include ${marker}`, { ref: marker }));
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
  if (verifySource && !verifySource.includes('["run", "check:token-bootstrap-native-local-confirmation-bridge-api-stubs"]')) {
    issues.push(issue("verify-script", "verify_preflight_missing", "full verify must run token-bootstrap native local-confirmation bridge API stubs preflight"));
  }

  const ciSource = requireSource(issues, "ci-workflow", sources.ci_workflow_source);
  if (ciSource) {
    if (!ciSource.includes("Run token bootstrap native-local-confirmation-bridge-api-stubs preflight")) {
      issues.push(issue("ci-workflow", "ci_preflight_missing", "CI must expose token-bootstrap native-local-confirmation-bridge-api-stubs as a named preflight"));
    }
    if (!ciSource.includes("npm run check:token-bootstrap-native-local-confirmation-bridge-api-stubs")) {
      issues.push(issue("ci-workflow", "ci_preflight_missing", "CI must run token-bootstrap native local-confirmation bridge API stubs preflight"));
    }
  }

  const deploySource = requireSource(issues, "deploy-script", sources.deploy_script_source);
  if (deploySource) {
    if (!deploySource.includes("CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_STUBS")) {
      issues.push(issue("deploy-script", "deploy_preflight_missing", "deploy script must expose native local-confirmation bridge API stubs emergency override"));
    }
    if (!deploySource.includes("npm run check:token-bootstrap-native-local-confirmation-bridge-api-stubs")) {
      issues.push(issue("deploy-script", "deploy_preflight_missing", "deploy script must run token-bootstrap native local-confirmation bridge API stubs preflight"));
    }
  }
}

export function createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReferenceStubs():
  readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiStubDeclaration[] {
  return DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS.map((platform) => ({
    v: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_STUBS_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_STUB_KIND,
    platform,
    stubName: `phantom-${platform}-token-bootstrap-local-confirmation-bridge-api-stub`,
    stubMarker: "native_local_confirmation_bridge_api_stub",
    currentServerState: "challenge_submit_public/disabled",
    publicTokenIssuance: "disabled",
    networkAccess: "forbidden",
    productionMutation: "forbidden",
    persistentStorageWrites: "forbidden",
    bridgeTransport: "local_in_process_native_bridge",
    bridgeAdapter: expectedBridgeAdapter(platform),
    surfaces: REQUIRED_SURFACES,
    bridgeCallbacks: REQUIRED_BRIDGE_CALLBACKS,
    forbiddenBridgeCallbacks: FORBIDDEN_BRIDGE_CALLBACKS,
    sourceFiles: REQUIRED_SOURCE_FILES,
    bindings: PLATFORM_BINDINGS[platform],
    guards: {
      bridgeAdapterContractRequired: true,
      localInProcessOnly: true,
      callbacksLocalOnly: true,
      challengeReadonly: true,
      localConfirmationBeforeSigning: true,
      explicitUserApprovalRequired: true,
      noSubmitAction: true,
      noNetworkRequests: true,
      noProductionMutation: true,
      noPersistentStorageWrites: true,
      noTokenIssuance: true,
      noBackgroundSigning: true,
      noPlaintextRequesterToken: true,
      rollbackAlwaysAvailable: true,
      telemetryRedacted: true,
    },
  }));
}

export function createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiStubsFixtureSet():
  DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiStubsFixtureSet {
  return {
    v: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_STUBS_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_STUBS_FIXTURE_KIND,
    required_native_local_confirmation_bridge_adapters_status: "native_local_confirmation_bridge_adapters_ready",
    required_platforms: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS,
    required_surfaces: REQUIRED_SURFACES,
    required_bridge_callbacks: REQUIRED_BRIDGE_CALLBACKS,
    forbidden_bridge_callbacks: FORBIDDEN_BRIDGE_CALLBACKS,
    required_source_files: REQUIRED_SOURCE_FILES,
    required_bridge_api_stub_markers: REQUIRED_BRIDGE_API_STUB_MARKERS,
    forbidden_bridge_api_stub_markers: FORBIDDEN_BRIDGE_API_STUB_MARKERS,
    forbidden_current_public_markers: FORBIDDEN_CURRENT_PUBLIC_MARKERS,
    required_contract_markers: REQUIRED_CONTRACT_MARKERS,
    required_operations_markers: REQUIRED_OPERATIONS_MARKERS,
    negative_fixture_cases: [
      {
        name: "bridge-adapters-not-ready",
        expected_issue_statuses: ["native_local_confirmation_bridge_adapters_not_ready"],
      },
      {
        name: "missing-ios-bridge-api-stub",
        expected_issue_statuses: ["platform_missing"],
      },
      {
        name: "android-bridge-adapter-drift",
        expected_issue_statuses: ["bridge_adapter_mismatch"],
      },
      {
        name: "ios-public-issuance-enabled",
        expected_issue_statuses: ["public_issuance_enabled"],
      },
      {
        name: "desktop-persistent-storage-write",
        expected_issue_statuses: ["persistent_storage_write_allowed"],
      },
      {
        name: "missing-local-auth-bridge-callback",
        expected_issue_statuses: ["bridge_callback_missing"],
      },
      {
        name: "forbidden-submit-bridge-callback",
        expected_issue_statuses: ["forbidden_bridge_callback_present"],
      },
      {
        name: "missing-bridge-api-stub-source-marker",
        expected_issue_statuses: ["bridge_api_stub_marker_missing"],
      },
      {
        name: "forbidden-bridge-api-stub-network-client",
        expected_issue_statuses: ["bridge_api_stub_forbidden_marker"],
      },
      {
        name: "current-public-runtime-marker",
        expected_issue_statuses: ["current_public_issuance_marker_forbidden"],
      },
    ],
  };
}

export function evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiStubs(
  input: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiStubsInput,
): DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiStubsEvaluation {
  const issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiStubsIssue[] = [];

  evaluateDependency(input, issues);
  evaluatePlatformStubs(input.stubs, issues);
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
    status: "native_local_confirmation_bridge_api_stubs_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  };
}
