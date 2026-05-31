import {
  createDeviceLifecycleTokenBootstrapAndroidLocalConfirmationUiModuleDeclaration,
  type DeviceLifecycleTokenBootstrapAndroidLocalConfirmationUiModuleDeclaration,
} from "./deviceLifecycleTokenBootstrapAndroidLocalConfirmationUiModule.js";
import {
  createDeviceLifecycleTokenBootstrapDesktopLocalConfirmationUiModuleDeclaration,
  type DeviceLifecycleTokenBootstrapDesktopLocalConfirmationUiModuleDeclaration,
} from "./deviceLifecycleTokenBootstrapDesktopLocalConfirmationUiModule.js";
import {
  createDeviceLifecycleTokenBootstrapIosLocalConfirmationUiModuleDeclaration,
  type DeviceLifecycleTokenBootstrapIosLocalConfirmationUiModuleDeclaration,
} from "./deviceLifecycleTokenBootstrapIosLocalConfirmationUiModule.js";
import {
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackageDeclaration,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackageDeclaration,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackageEvaluation,
} from "./deviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackage.js";
import {
  DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS,
  type DeviceLifecycleTokenBootstrapNativePlatform,
} from "./deviceLifecycleTokenBootstrapNativeClientContract.js";

export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_ADAPTERS_VERSION = 1;
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_ADAPTER_KIND =
  "device-lifecycle-token-bootstrap-native-local-confirmation-bridge-adapter";
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_ADAPTERS_FIXTURE_KIND =
  "device-lifecycle-token-bootstrap-native-local-confirmation-bridge-adapters-fixtures";

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeSurface =
  | "runtime_package_import"
  | "platform_ui_module_binding"
  | "readonly_challenge_loader_bridge"
  | "platform_local_auth_bridge"
  | "screen_event_bridge"
  | "sdk_event_bridge"
  | "local_only_signed_envelope_preview_bridge"
  | "encrypted_delivery_preview_bridge"
  | "rollback_bridge";

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeCallback =
  | "load_challenge_readonly_bridge"
  | "start_platform_local_auth_bridge"
  | "reduce_screen_event_bridge"
  | "reduce_sdk_event_bridge"
  | "build_signed_envelope_local_only_bridge"
  | "prepare_encrypted_delivery_preview_bridge"
  | "rollback_to_disabled_bridge";

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationForbiddenBridgeCallback =
  | "issue_challenge_bridge"
  | "submit_signed_envelope_bridge"
  | "issue_lifecycle_token_bridge"
  | "rotate_lifecycle_token_bridge"
  | "persist_lifecycle_token_bridge"
  | "network_request_bridge"
  | "background_signing_bridge"
  | "auto_approve_bridge";

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgePlatformUiModuleDeclaration =
  | DeviceLifecycleTokenBootstrapAndroidLocalConfirmationUiModuleDeclaration
  | DeviceLifecycleTokenBootstrapIosLocalConfirmationUiModuleDeclaration
  | DeviceLifecycleTokenBootstrapDesktopLocalConfirmationUiModuleDeclaration;

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdapterBindings {
  runtimePackageImport: "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationRuntimePackage.mjs" | string;
  platformUiModuleImport: string;
  nativeBridgeApiRef: string;
  localAuthBridgeRef: string;
  localSignerBridgeRef: string;
  uiEventBridgeRef: string;
  telemetryPolicyRef: string;
  rollbackBridgeRef: string;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdapterGuards {
  runtimePackageRequired: boolean;
  platformUiModuleRequired: boolean;
  bridgeCallbacksLocalOnly: boolean;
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

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdapterDeclaration {
  v: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_ADAPTERS_VERSION;
  kind: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_ADAPTER_KIND | string;
  platform: DeviceLifecycleTokenBootstrapNativePlatform | string;
  adapterName: string;
  adapterMarker: "native_local_confirmation_bridge_adapter" | string;
  currentServerState: "challenge_submit_public/disabled" | string;
  publicTokenIssuance: "disabled" | "enabled";
  networkAccess: "forbidden" | "allowed";
  productionMutation: "forbidden" | "allowed";
  persistentStorageWrites: "forbidden" | "allowed";
  bridgeTransport: "local_in_process_native_bridge" | string;
  runtimePackage: DeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackageDeclaration;
  platformUiModule: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgePlatformUiModuleDeclaration;
  surfaces: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeSurface[];
  bridgeCallbacks: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeCallback[];
  forbiddenBridgeCallbacks: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationForbiddenBridgeCallback[];
  sourceFiles: readonly string[];
  bindings: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdapterBindings;
  guards: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdapterGuards;
}

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdaptersIssueStatus =
  | "bridge_adapter_version_mismatch"
  | "bridge_adapter_kind_mismatch"
  | "invalid_current_state"
  | "public_issuance_enabled"
  | "network_or_mutation_allowed"
  | "persistent_storage_write_allowed"
  | "invalid_bridge_transport"
  | "native_local_confirmation_runtime_package_missing"
  | "native_local_confirmation_runtime_package_not_ready"
  | "runtime_package_mismatch"
  | "platform_missing"
  | "unsupported_platform"
  | "duplicate_platform"
  | "platform_ui_module_mismatch"
  | "surface_missing"
  | "bridge_callback_missing"
  | "forbidden_bridge_callback_present"
  | "source_file_missing"
  | "binding_missing"
  | "bridge_guard_missing"
  | "source_missing"
  | "bridge_adapter_marker_missing"
  | "bridge_adapter_forbidden_marker"
  | "current_public_issuance_marker_forbidden"
  | "contract_marker_missing"
  | "operations_marker_missing"
  | "verify_preflight_missing"
  | "ci_preflight_missing"
  | "deploy_preflight_missing";

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdaptersComponent =
  | "bridge-adapters"
  | "native-local-confirmation-runtime-package"
  | "platform-bridge-adapter"
  | "bridge-adapter-source"
  | "current-public-server"
  | "contract-document"
  | "operations-runbook"
  | "verify-script"
  | "ci-workflow"
  | "deploy-script";

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdaptersIssue {
  component: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdaptersComponent;
  status: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdaptersIssueStatus;
  detail: string;
  platform?: DeviceLifecycleTokenBootstrapNativePlatform | string;
  surface?: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeSurface;
  ref?: string;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdaptersSourceSnapshot {
  current_public_server_source?: string;
  bridge_adapter_sources?: string;
  contract_document_source?: string;
  operations_runbook_source?: string;
  verify_script_source?: string;
  ci_workflow_source?: string;
  deploy_script_source?: string;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdaptersInput {
  adapters: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdapterDeclaration[];
  sources: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdaptersSourceSnapshot;
  native_local_confirmation_runtime_package_evaluation?: DeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackageEvaluation;
}

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdaptersEvaluation =
  | {
      status: "native_local_confirmation_bridge_adapters_ready";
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
      issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdaptersIssue[];
    };

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdaptersNegativeFixtureCase {
  name: string;
  expected_issue_statuses: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdaptersIssueStatus[];
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdaptersFixtureSet {
  v: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_ADAPTERS_VERSION;
  kind: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_ADAPTERS_FIXTURE_KIND;
  required_native_local_confirmation_runtime_package_status: "native_local_confirmation_runtime_package_ready";
  required_platforms: readonly DeviceLifecycleTokenBootstrapNativePlatform[];
  required_surfaces: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeSurface[];
  required_bridge_callbacks: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeCallback[];
  forbidden_bridge_callbacks: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationForbiddenBridgeCallback[];
  required_source_files: readonly string[];
  required_bridge_adapter_markers: readonly string[];
  forbidden_bridge_adapter_markers: readonly string[];
  forbidden_current_public_markers: readonly string[];
  required_contract_markers: readonly string[];
  required_operations_markers: readonly string[];
  negative_fixture_cases: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdaptersNegativeFixtureCase[];
}

const REQUIRED_SURFACES = [
  "runtime_package_import",
  "platform_ui_module_binding",
  "readonly_challenge_loader_bridge",
  "platform_local_auth_bridge",
  "screen_event_bridge",
  "sdk_event_bridge",
  "local_only_signed_envelope_preview_bridge",
  "encrypted_delivery_preview_bridge",
  "rollback_bridge",
] as const satisfies readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeSurface[];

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
  "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeAdapter.mjs",
  "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeAdapter.mjs",
  "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeAdapter.mjs",
  "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationRuntimePackage.mjs",
  "native/android/token-bootstrap/tokenBootstrapLocalConfirmationUiModule.mjs",
  "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationUiModule.mjs",
  "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationUiModule.mjs",
] as const;

const REQUIRED_BRIDGE_ADAPTER_MARKERS = [
  "native_local_confirmation_bridge_adapter",
  "TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_ADAPTER",
  "loadTokenBootstrapNativeLocalConfirmationBridgeAdapter",
  "TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_RUNTIME_PACKAGE",
  "TOKEN_BOOTSTRAP_ANDROID_LOCAL_CONFIRMATION_UI_MODULE",
  "TOKEN_BOOTSTRAP_IOS_LOCAL_CONFIRMATION_UI_MODULE",
  "TOKEN_BOOTSTRAP_DESKTOP_LOCAL_CONFIRMATION_UI_MODULE",
  "local_in_process_native_bridge",
  "challenge_submit_public/disabled",
  "load_challenge_readonly_bridge",
  "start_platform_local_auth_bridge",
  "reduce_screen_event_bridge",
  "reduce_sdk_event_bridge",
  "build_signed_envelope_local_only_bridge",
  "prepare_encrypted_delivery_preview_bridge",
  "rollback_to_disabled_bridge",
] as const;

const FORBIDDEN_BRIDGE_ADAPTER_MARKERS = [
  "submitSignedEnvelope",
  "issueLifecycleToken",
  "rotateLifecycleToken",
  "persistLifecycleToken",
  "fetch(",
  "XMLHttpRequest",
  "WebSocket",
  "axios",
  "net.request",
  "BrowserWindow",
  "ipcMain.handle",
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
  "native_local_confirmation_bridge_adapter",
  "native runtime bridge adapter contract",
  "shared native local-confirmation runtime package",
  "Android/iOS/desktop bridge adapters",
  "challenge_submit_public/disabled",
  "no network access",
  "no production mutation",
  "no public token issuance",
  "no submit action",
] as const;

const REQUIRED_OPERATIONS_MARKERS = [
  "native_local_confirmation_bridge_adapter",
  "npm run check:token-bootstrap-native-local-confirmation-bridge-adapters",
  "CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_ADAPTERS=0",
  "native runtime bridge adapter contract",
  "challenge_submit_public/disabled",
] as const;

const PLATFORM_BINDINGS: Record<
  DeviceLifecycleTokenBootstrapNativePlatform,
  DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdapterBindings
> = {
  android: {
    runtimePackageImport: "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationRuntimePackage.mjs",
    platformUiModuleImport: "native/android/token-bootstrap/tokenBootstrapLocalConfirmationUiModule.mjs",
    nativeBridgeApiRef: "NativeLocalConfirmationBridgeAdapter.kt",
    localAuthBridgeRef: "BiometricPrompt local-only callback bridge",
    localSignerBridgeRef: "Android Keystore local signing callback bridge",
    uiEventBridgeRef: "TokenBootstrapLocalConfirmationModule.kt screen event bridge",
    telemetryPolicyRef: "redacted-local-confirmation-telemetry",
    rollbackBridgeRef: "TokenBootstrapRollbackController",
  },
  ios: {
    runtimePackageImport: "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationRuntimePackage.mjs",
    platformUiModuleImport: "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationUiModule.mjs",
    nativeBridgeApiRef: "NativeLocalConfirmationBridgeAdapter.swift",
    localAuthBridgeRef: "LAContext local-only callback bridge",
    localSignerBridgeRef: "Secure Enclave local signing callback bridge",
    uiEventBridgeRef: "TokenBootstrapLocalConfirmationModule.swift screen event bridge",
    telemetryPolicyRef: "redacted-local-confirmation-telemetry",
    rollbackBridgeRef: "TokenBootstrapRollbackController",
  },
  desktop: {
    runtimePackageImport: "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationRuntimePackage.mjs",
    platformUiModuleImport: "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationUiModule.mjs",
    nativeBridgeApiRef: "NativeLocalConfirmationBridgeAdapter.ts",
    localAuthBridgeRef: "Windows Hello macOS LocalAuthentication Linux explicit-confirmation bridge",
    localSignerBridgeRef: "OS credential vault local signing callback bridge",
    uiEventBridgeRef: "TokenBootstrapLocalConfirmationModule.ts screen event bridge",
    telemetryPolicyRef: "redacted-local-confirmation-telemetry",
    rollbackBridgeRef: "TokenBootstrapRollbackController",
  },
};

function issue(
  component: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdaptersComponent,
  status: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdaptersIssueStatus,
  detail: string,
  extras: Partial<Omit<DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdaptersIssue, "component" | "status" | "detail">> = {},
): DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdaptersIssue {
  return { component, status, detail, ...extras };
}

function isNativePlatform(value: string): value is DeviceLifecycleTokenBootstrapNativePlatform {
  return DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS.includes(value as DeviceLifecycleTokenBootstrapNativePlatform);
}

function requireSource(
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdaptersIssue[],
  component: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdaptersComponent,
  source: string | undefined,
): string | null {
  if (!source) {
    issues.push(issue(component, "source_missing", `${component} source is required for native local-confirmation bridge adapter checks`));
    return null;
  }
  return source;
}

function expectedPlatformUiModule(
  platform: DeviceLifecycleTokenBootstrapNativePlatform,
): DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgePlatformUiModuleDeclaration {
  if (platform === "android") {
    return createDeviceLifecycleTokenBootstrapAndroidLocalConfirmationUiModuleDeclaration();
  }
  if (platform === "ios") {
    return createDeviceLifecycleTokenBootstrapIosLocalConfirmationUiModuleDeclaration();
  }
  return createDeviceLifecycleTokenBootstrapDesktopLocalConfirmationUiModuleDeclaration();
}

function expectedPlatformSourceFile(platform: DeviceLifecycleTokenBootstrapNativePlatform): string {
  return `native/${platform}/token-bootstrap/tokenBootstrapLocalConfirmationBridgeAdapter.mjs`;
}

function evaluateDependency(
  input: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdaptersInput,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdaptersIssue[],
) {
  if (!input.native_local_confirmation_runtime_package_evaluation) {
    issues.push(issue(
      "native-local-confirmation-runtime-package",
      "native_local_confirmation_runtime_package_missing",
      "native local-confirmation bridge adapters must depend on runtime package readiness",
    ));
    return;
  }

  if (input.native_local_confirmation_runtime_package_evaluation.status !== "native_local_confirmation_runtime_package_ready") {
    issues.push(issue(
      "native-local-confirmation-runtime-package",
      "native_local_confirmation_runtime_package_not_ready",
      "shared native local-confirmation runtime package must be ready before bridge adapters are accepted",
    ));
  }
}

function evaluatePlatformAdapter(
  adapter: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdapterDeclaration,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdaptersIssue[],
) {
  if (adapter.v !== DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_ADAPTERS_VERSION) {
    issues.push(issue("platform-bridge-adapter", "bridge_adapter_version_mismatch", "native local-confirmation bridge adapter version mismatch", { platform: adapter.platform }));
  }
  if (adapter.kind !== DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_ADAPTER_KIND) {
    issues.push(issue("platform-bridge-adapter", "bridge_adapter_kind_mismatch", "native local-confirmation bridge adapter kind mismatch", { platform: adapter.platform }));
  }
  if (adapter.currentServerState !== "challenge_submit_public/disabled") {
    issues.push(issue("platform-bridge-adapter", "invalid_current_state", "native local-confirmation bridge adapter must describe disabled public bootstrap state", { platform: adapter.platform }));
  }
  if (adapter.publicTokenIssuance !== "disabled") {
    issues.push(issue("platform-bridge-adapter", "public_issuance_enabled", "native local-confirmation bridge adapter must not enable public token issuance", { platform: adapter.platform }));
  }
  if (adapter.networkAccess !== "forbidden" || adapter.productionMutation !== "forbidden") {
    issues.push(issue("platform-bridge-adapter", "network_or_mutation_allowed", "native local-confirmation bridge adapter must not allow network access or production mutation", { platform: adapter.platform }));
  }
  if (adapter.persistentStorageWrites !== "forbidden") {
    issues.push(issue("platform-bridge-adapter", "persistent_storage_write_allowed", "native local-confirmation bridge adapter must not write persistent storage", { platform: adapter.platform }));
  }
  if (adapter.bridgeTransport !== "local_in_process_native_bridge") {
    issues.push(issue("platform-bridge-adapter", "invalid_bridge_transport", "native local-confirmation bridge adapter must use local in-process native bridge transport", { platform: adapter.platform }));
  }
  if (JSON.stringify(adapter.runtimePackage) !== JSON.stringify(createDeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackageDeclaration())) {
    issues.push(issue("platform-bridge-adapter", "runtime_package_mismatch", "native local-confirmation bridge adapter must consume the checked runtime package declaration", { platform: adapter.platform }));
  }

  if (isNativePlatform(adapter.platform)) {
    if (JSON.stringify(adapter.platformUiModule) !== JSON.stringify(expectedPlatformUiModule(adapter.platform))) {
      issues.push(issue("platform-bridge-adapter", "platform_ui_module_mismatch", "native local-confirmation bridge adapter must bind the checked platform UI module", { platform: adapter.platform }));
    }
    if (JSON.stringify(adapter.bindings) !== JSON.stringify(PLATFORM_BINDINGS[adapter.platform])) {
      issues.push(issue("platform-bridge-adapter", "binding_missing", `${adapter.platform} local-confirmation bridge adapter bindings must remain canonical`, { platform: adapter.platform }));
    }
    if (!adapter.sourceFiles.includes(expectedPlatformSourceFile(adapter.platform))) {
      issues.push(issue("platform-bridge-adapter", "source_file_missing", `${adapter.platform} local-confirmation bridge adapter must reference its source file`, {
        platform: adapter.platform,
        ref: expectedPlatformSourceFile(adapter.platform),
      }));
    }
  }

  for (const surface of REQUIRED_SURFACES) {
    if (!adapter.surfaces.includes(surface)) {
      issues.push(issue("platform-bridge-adapter", "surface_missing", `native local-confirmation bridge adapter is missing ${surface}`, {
        platform: adapter.platform,
        surface,
      }));
    }
  }
  for (const callback of REQUIRED_BRIDGE_CALLBACKS) {
    if (!adapter.bridgeCallbacks.includes(callback)) {
      issues.push(issue("platform-bridge-adapter", "bridge_callback_missing", `native local-confirmation bridge adapter is missing ${callback}`, {
        platform: adapter.platform,
        ref: callback,
      }));
    }
  }
  for (const forbidden of FORBIDDEN_BRIDGE_CALLBACKS) {
    if ((adapter.bridgeCallbacks as readonly string[]).includes(forbidden) || !adapter.forbiddenBridgeCallbacks.includes(forbidden)) {
      issues.push(issue("platform-bridge-adapter", "forbidden_bridge_callback_present", `native local-confirmation bridge adapter must forbid ${forbidden}`, {
        platform: adapter.platform,
        ref: forbidden,
      }));
    }
  }
  for (const sourceFile of REQUIRED_SOURCE_FILES) {
    if (!adapter.sourceFiles.includes(sourceFile)) {
      issues.push(issue("platform-bridge-adapter", "source_file_missing", `native local-confirmation bridge adapter must reference ${sourceFile}`, {
        platform: adapter.platform,
        ref: sourceFile,
      }));
    }
  }

  const guards = adapter.guards;
  if (
    !guards?.runtimePackageRequired ||
    !guards.platformUiModuleRequired ||
    !guards.bridgeCallbacksLocalOnly ||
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
    issues.push(issue("platform-bridge-adapter", "bridge_guard_missing", "native local-confirmation bridge adapter guards must all be true", { platform: adapter.platform }));
  }
}

function evaluatePlatformAdapters(
  adapters: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdapterDeclaration[],
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdaptersIssue[],
) {
  const seen = new Set<DeviceLifecycleTokenBootstrapNativePlatform>();

  for (const adapter of adapters) {
    if (!isNativePlatform(adapter.platform)) {
      issues.push(issue("platform-bridge-adapter", "unsupported_platform", `unsupported native local-confirmation bridge adapter platform ${adapter.platform}`, { platform: adapter.platform }));
      continue;
    }
    if (seen.has(adapter.platform)) {
      issues.push(issue("platform-bridge-adapter", "duplicate_platform", `duplicate native local-confirmation bridge adapter platform ${adapter.platform}`, { platform: adapter.platform }));
    }
    seen.add(adapter.platform);
    evaluatePlatformAdapter(adapter, issues);
  }

  for (const platform of DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS) {
    if (!seen.has(platform)) {
      issues.push(issue("platform-bridge-adapter", "platform_missing", `native local-confirmation bridge adapters must include ${platform}`, { platform }));
    }
  }
}

function evaluateSources(
  sources: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdaptersSourceSnapshot,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdaptersIssue[],
) {
  const bridgeSources = requireSource(issues, "bridge-adapter-source", sources.bridge_adapter_sources);
  if (bridgeSources) {
    for (const marker of REQUIRED_BRIDGE_ADAPTER_MARKERS) {
      if (!bridgeSources.includes(marker)) {
        issues.push(issue("bridge-adapter-source", "bridge_adapter_marker_missing", `bridge adapter source must include ${marker}`, { ref: marker }));
      }
    }
    for (const marker of FORBIDDEN_BRIDGE_ADAPTER_MARKERS) {
      if (bridgeSources.includes(marker)) {
        issues.push(issue("bridge-adapter-source", "bridge_adapter_forbidden_marker", `bridge adapter source must not include ${marker}`, { ref: marker }));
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
  if (verifySource && !verifySource.includes('["run", "check:token-bootstrap-native-local-confirmation-bridge-adapters"]')) {
    issues.push(issue("verify-script", "verify_preflight_missing", "full verify must run token-bootstrap native local-confirmation bridge adapters preflight"));
  }

  const ciSource = requireSource(issues, "ci-workflow", sources.ci_workflow_source);
  if (ciSource) {
    if (!ciSource.includes("Run token bootstrap native-local-confirmation-bridge-adapters preflight")) {
      issues.push(issue("ci-workflow", "ci_preflight_missing", "CI must expose token-bootstrap native-local-confirmation-bridge-adapters as a named preflight"));
    }
    if (!ciSource.includes("npm run check:token-bootstrap-native-local-confirmation-bridge-adapters")) {
      issues.push(issue("ci-workflow", "ci_preflight_missing", "CI must run token-bootstrap native local-confirmation bridge adapters preflight"));
    }
  }

  const deploySource = requireSource(issues, "deploy-script", sources.deploy_script_source);
  if (deploySource) {
    if (!deploySource.includes("CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_ADAPTERS")) {
      issues.push(issue("deploy-script", "deploy_preflight_missing", "deploy script must expose native local-confirmation bridge adapters emergency override"));
    }
    if (!deploySource.includes("npm run check:token-bootstrap-native-local-confirmation-bridge-adapters")) {
      issues.push(issue("deploy-script", "deploy_preflight_missing", "deploy script must run token-bootstrap native local-confirmation bridge adapters preflight"));
    }
  }
}

export function createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeReferenceAdapters():
  readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdapterDeclaration[] {
  const runtimePackage = createDeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackageDeclaration();

  return DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS.map((platform) => ({
    v: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_ADAPTERS_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_ADAPTER_KIND,
    platform,
    adapterName: `phantom-${platform}-token-bootstrap-local-confirmation-bridge-adapter`,
    adapterMarker: "native_local_confirmation_bridge_adapter",
    currentServerState: "challenge_submit_public/disabled",
    publicTokenIssuance: "disabled",
    networkAccess: "forbidden",
    productionMutation: "forbidden",
    persistentStorageWrites: "forbidden",
    bridgeTransport: "local_in_process_native_bridge",
    runtimePackage,
    platformUiModule: expectedPlatformUiModule(platform),
    surfaces: REQUIRED_SURFACES,
    bridgeCallbacks: REQUIRED_BRIDGE_CALLBACKS,
    forbiddenBridgeCallbacks: FORBIDDEN_BRIDGE_CALLBACKS,
    sourceFiles: REQUIRED_SOURCE_FILES,
    bindings: PLATFORM_BINDINGS[platform],
    guards: {
      runtimePackageRequired: true,
      platformUiModuleRequired: true,
      bridgeCallbacksLocalOnly: true,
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

export function createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdaptersFixtureSet():
  DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdaptersFixtureSet {
  return {
    v: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_ADAPTERS_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_ADAPTERS_FIXTURE_KIND,
    required_native_local_confirmation_runtime_package_status: "native_local_confirmation_runtime_package_ready",
    required_platforms: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS,
    required_surfaces: REQUIRED_SURFACES,
    required_bridge_callbacks: REQUIRED_BRIDGE_CALLBACKS,
    forbidden_bridge_callbacks: FORBIDDEN_BRIDGE_CALLBACKS,
    required_source_files: REQUIRED_SOURCE_FILES,
    required_bridge_adapter_markers: REQUIRED_BRIDGE_ADAPTER_MARKERS,
    forbidden_bridge_adapter_markers: FORBIDDEN_BRIDGE_ADAPTER_MARKERS,
    forbidden_current_public_markers: FORBIDDEN_CURRENT_PUBLIC_MARKERS,
    required_contract_markers: REQUIRED_CONTRACT_MARKERS,
    required_operations_markers: REQUIRED_OPERATIONS_MARKERS,
    negative_fixture_cases: [
      {
        name: "runtime-package-not-ready",
        expected_issue_statuses: ["native_local_confirmation_runtime_package_not_ready"],
      },
      {
        name: "missing-desktop-bridge-adapter",
        expected_issue_statuses: ["platform_missing"],
      },
      {
        name: "android-runtime-package-drift",
        expected_issue_statuses: ["runtime_package_mismatch"],
      },
      {
        name: "ios-public-issuance-enabled",
        expected_issue_statuses: ["public_issuance_enabled"],
      },
      {
        name: "desktop-network-allowed",
        expected_issue_statuses: ["network_or_mutation_allowed"],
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
        name: "missing-bridge-source-marker",
        expected_issue_statuses: ["bridge_adapter_marker_missing"],
      },
      {
        name: "forbidden-bridge-source-network-client",
        expected_issue_statuses: ["bridge_adapter_forbidden_marker"],
      },
      {
        name: "current-public-runtime-marker",
        expected_issue_statuses: ["current_public_issuance_marker_forbidden"],
      },
    ],
  };
}

export function evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdapters(
  input: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdaptersInput,
): DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdaptersEvaluation {
  const issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdaptersIssue[] = [];

  evaluateDependency(input, issues);
  evaluatePlatformAdapters(input.adapters, issues);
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
    status: "native_local_confirmation_bridge_adapters_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  };
}
