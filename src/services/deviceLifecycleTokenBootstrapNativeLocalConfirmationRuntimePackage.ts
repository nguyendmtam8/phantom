import {
  createDeviceLifecycleTokenBootstrapAndroidLocalConfirmationUiModuleDeclaration,
  type DeviceLifecycleTokenBootstrapAndroidLocalConfirmationUiModuleDeclaration,
  type DeviceLifecycleTokenBootstrapAndroidLocalConfirmationUiModuleEvaluation,
} from "./deviceLifecycleTokenBootstrapAndroidLocalConfirmationUiModule.js";
import {
  createDeviceLifecycleTokenBootstrapDesktopLocalConfirmationUiModuleDeclaration,
  type DeviceLifecycleTokenBootstrapDesktopLocalConfirmationUiModuleDeclaration,
  type DeviceLifecycleTokenBootstrapDesktopLocalConfirmationUiModuleEvaluation,
} from "./deviceLifecycleTokenBootstrapDesktopLocalConfirmationUiModule.js";
import {
  createDeviceLifecycleTokenBootstrapIosLocalConfirmationUiModuleDeclaration,
  type DeviceLifecycleTokenBootstrapIosLocalConfirmationUiModuleDeclaration,
  type DeviceLifecycleTokenBootstrapIosLocalConfirmationUiModuleEvaluation,
} from "./deviceLifecycleTokenBootstrapIosLocalConfirmationUiModule.js";
import {
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundaryDeclaration,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkAction,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundaryDeclaration,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundaryEvaluation,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationForbiddenSdkAction,
} from "./deviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundary.js";
import {
  DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS,
  type DeviceLifecycleTokenBootstrapNativePlatform,
} from "./deviceLifecycleTokenBootstrapNativeClientContract.js";

export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_RUNTIME_PACKAGE_VERSION = 1;
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_RUNTIME_PACKAGE_KIND =
  "device-lifecycle-token-bootstrap-native-local-confirmation-runtime-package";
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_RUNTIME_PACKAGE_FIXTURE_KIND =
  "device-lifecycle-token-bootstrap-native-local-confirmation-runtime-package-fixtures";

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimeSection =
  | "shared_sdk_boundary"
  | "android_ui_module"
  | "ios_ui_module"
  | "desktop_ui_module"
  | "local_challenge_review"
  | "platform_local_auth"
  | "explicit_approval"
  | "local_only_signed_envelope_preview"
  | "encrypted_delivery_preview"
  | "rollback_to_disabled";

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimeAction =
  DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkAction;

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationForbiddenRuntimeAction =
  DeviceLifecycleTokenBootstrapNativeLocalConfirmationForbiddenSdkAction | "background_signing" | "auto_approve";

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationPlatformUiModuleDeclaration =
  | DeviceLifecycleTokenBootstrapAndroidLocalConfirmationUiModuleDeclaration
  | DeviceLifecycleTokenBootstrapIosLocalConfirmationUiModuleDeclaration
  | DeviceLifecycleTokenBootstrapDesktopLocalConfirmationUiModuleDeclaration;

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePlatformBinding {
  platform: DeviceLifecycleTokenBootstrapNativePlatform;
  moduleRef: string;
  declaration: DeviceLifecycleTokenBootstrapNativeLocalConfirmationPlatformUiModuleDeclaration;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackageGuards {
  sharedSdkBoundaryRequired: boolean;
  platformUiModulesRequired: boolean;
  commonRuntimeActionsOnly: boolean;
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

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackageDeclaration {
  v: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_RUNTIME_PACKAGE_VERSION;
  kind: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_RUNTIME_PACKAGE_KIND | string;
  packageName: "@phantom/native-token-bootstrap-local-confirmation-runtime" | string;
  runtimeMarker: "native_local_confirmation_runtime_package" | string;
  currentServerState: "challenge_submit_public/disabled" | string;
  publicTokenIssuance: "disabled" | "enabled";
  networkAccess: "forbidden" | "allowed";
  productionMutation: "forbidden" | "allowed";
  persistentStorageWrites: "forbidden" | "allowed";
  requiredDependencyStatuses: {
    sdkBoundary: "native_local_confirmation_sdk_boundary_ready" | string;
    androidUiModule: "android_local_confirmation_ui_module_stub_ready" | string;
    iosUiModule: "ios_local_confirmation_ui_module_stub_ready" | string;
    desktopUiModule: "desktop_local_confirmation_ui_module_stub_ready" | string;
  };
  sdkBoundary: DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundaryDeclaration;
  platformUiModules: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePlatformBinding[];
  sections: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimeSection[];
  runtimeActions: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimeAction[];
  forbiddenRuntimeActions: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationForbiddenRuntimeAction[];
  sourceFiles: readonly string[];
  packageExports: readonly string[];
  platformMarkers: readonly string[];
  guards: DeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackageGuards;
}

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackageIssueStatus =
  | "runtime_package_version_mismatch"
  | "runtime_package_kind_mismatch"
  | "runtime_package_name_mismatch"
  | "invalid_current_state"
  | "public_issuance_enabled"
  | "network_or_mutation_allowed"
  | "persistent_storage_write_allowed"
  | "native_local_confirmation_sdk_boundary_missing"
  | "native_local_confirmation_sdk_boundary_not_ready"
  | "platform_ui_module_missing"
  | "platform_ui_module_not_ready"
  | "sdk_boundary_mismatch"
  | "platform_missing"
  | "unsupported_platform"
  | "duplicate_platform"
  | "platform_ui_module_mismatch"
  | "platform_action_set_mismatch"
  | "section_missing"
  | "runtime_action_missing"
  | "forbidden_runtime_action_present"
  | "source_file_missing"
  | "package_export_missing"
  | "runtime_guard_missing"
  | "source_missing"
  | "runtime_package_marker_missing"
  | "runtime_package_forbidden_marker"
  | "current_public_issuance_marker_forbidden"
  | "contract_marker_missing"
  | "operations_marker_missing"
  | "verify_preflight_missing"
  | "ci_preflight_missing"
  | "deploy_preflight_missing";

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackageComponent =
  | "runtime-package"
  | "native-local-confirmation-sdk-boundary"
  | "platform-ui-module"
  | "runtime-package-source"
  | "current-public-server"
  | "contract-document"
  | "operations-runbook"
  | "verify-script"
  | "ci-workflow"
  | "deploy-script";

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackageIssue {
  component: DeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackageComponent;
  status: DeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackageIssueStatus;
  detail: string;
  platform?: DeviceLifecycleTokenBootstrapNativePlatform | string;
  section?: DeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimeSection;
  ref?: string;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackageSourceSnapshot {
  current_public_server_source?: string;
  runtime_package_source?: string;
  contract_document_source?: string;
  operations_runbook_source?: string;
  verify_script_source?: string;
  ci_workflow_source?: string;
  deploy_script_source?: string;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackageInput {
  declaration: DeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackageDeclaration;
  sources: DeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackageSourceSnapshot;
  native_local_confirmation_sdk_boundary_evaluation?: DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundaryEvaluation;
  android_local_confirmation_ui_module_evaluation?: DeviceLifecycleTokenBootstrapAndroidLocalConfirmationUiModuleEvaluation;
  ios_local_confirmation_ui_module_evaluation?: DeviceLifecycleTokenBootstrapIosLocalConfirmationUiModuleEvaluation;
  desktop_local_confirmation_ui_module_evaluation?: DeviceLifecycleTokenBootstrapDesktopLocalConfirmationUiModuleEvaluation;
}

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackageEvaluation =
  | {
      status: "native_local_confirmation_runtime_package_ready";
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
      issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackageIssue[];
    };

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackageNegativeFixtureCase {
  name: string;
  expected_issue_statuses: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackageIssueStatus[];
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackageFixtureSet {
  v: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_RUNTIME_PACKAGE_VERSION;
  kind: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_RUNTIME_PACKAGE_FIXTURE_KIND;
  required_native_local_confirmation_sdk_boundary_status: "native_local_confirmation_sdk_boundary_ready";
  required_platform_ui_module_statuses: {
    android: "android_local_confirmation_ui_module_stub_ready";
    ios: "ios_local_confirmation_ui_module_stub_ready";
    desktop: "desktop_local_confirmation_ui_module_stub_ready";
  };
  required_platforms: readonly DeviceLifecycleTokenBootstrapNativePlatform[];
  required_sections: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimeSection[];
  required_runtime_actions: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimeAction[];
  forbidden_runtime_actions: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationForbiddenRuntimeAction[];
  required_source_files: readonly string[];
  required_package_exports: readonly string[];
  required_runtime_package_markers: readonly string[];
  forbidden_runtime_package_markers: readonly string[];
  forbidden_current_public_markers: readonly string[];
  required_contract_markers: readonly string[];
  required_operations_markers: readonly string[];
  negative_fixture_cases: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackageNegativeFixtureCase[];
}

const REQUIRED_SECTIONS = [
  "shared_sdk_boundary",
  "android_ui_module",
  "ios_ui_module",
  "desktop_ui_module",
  "local_challenge_review",
  "platform_local_auth",
  "explicit_approval",
  "local_only_signed_envelope_preview",
  "encrypted_delivery_preview",
  "rollback_to_disabled",
] as const satisfies readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimeSection[];

const REQUIRED_RUNTIME_ACTIONS = [
  "load_challenge_readonly",
  "start_platform_local_auth",
  "reduce_screen_event",
  "reduce_sdk_event",
  "build_signed_envelope_local_only",
  "prepare_encrypted_delivery_preview",
  "rollback_to_disabled",
] as const satisfies readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimeAction[];

const FORBIDDEN_RUNTIME_ACTIONS = [
  "issue_challenge",
  "submit_signed_envelope",
  "issue_lifecycle_token",
  "rotate_lifecycle_token",
  "persist_lifecycle_token",
  "network_request",
  "background_signing",
  "auto_approve",
] as const satisfies readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationForbiddenRuntimeAction[];

const REQUIRED_SOURCE_FILES = [
  "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationRuntimePackage.mjs",
  "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationSdkBoundary.mjs",
  "native/android/token-bootstrap/tokenBootstrapLocalConfirmationUiModule.mjs",
  "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationUiModule.mjs",
  "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationUiModule.mjs",
  "native/android/token-bootstrap/TokenBootstrapLocalConfirmationModule.kt",
  "native/ios/token-bootstrap/TokenBootstrapLocalConfirmationModule.swift",
  "native/desktop/token-bootstrap/TokenBootstrapLocalConfirmationModule.ts",
] as const;

const REQUIRED_PACKAGE_EXPORTS = [
  "TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_RUNTIME_PACKAGE",
  "loadTokenBootstrapNativeLocalConfirmationRuntimePackage",
] as const;

const REQUIRED_RUNTIME_PACKAGE_MARKERS = [
  "native_local_confirmation_runtime_package",
  "TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_RUNTIME_PACKAGE",
  "loadTokenBootstrapNativeLocalConfirmationRuntimePackage",
  "TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_SDK_BOUNDARY",
  "TOKEN_BOOTSTRAP_ANDROID_LOCAL_CONFIRMATION_UI_MODULE",
  "TOKEN_BOOTSTRAP_IOS_LOCAL_CONFIRMATION_UI_MODULE",
  "TOKEN_BOOTSTRAP_DESKTOP_LOCAL_CONFIRMATION_UI_MODULE",
  "android_local_confirmation_ui_module_stub",
  "ios_local_confirmation_ui_module_stub",
  "desktop_local_confirmation_ui_module_stub",
  "challenge_submit_public/disabled",
  "load_challenge_readonly",
  "start_platform_local_auth",
  "reduce_screen_event",
  "reduce_sdk_event",
  "build_signed_envelope_local_only",
  "prepare_encrypted_delivery_preview",
  "rollback_to_disabled",
] as const;

const FORBIDDEN_RUNTIME_PACKAGE_MARKERS = [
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
  "native_local_confirmation_runtime_package",
  "shared native local-confirmation runtime package boundary",
  "Android/iOS/desktop local-confirmation UI modules",
  "NativeLocalConfirmationSdkBoundary",
  "challenge_submit_public/disabled",
  "no network access",
  "no production mutation",
  "no public token issuance",
  "no submit action",
] as const;

const REQUIRED_OPERATIONS_MARKERS = [
  "native_local_confirmation_runtime_package",
  "npm run check:token-bootstrap-native-local-confirmation-runtime-package",
  "CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_RUNTIME_PACKAGE=0",
  "shared native local-confirmation runtime package boundary",
  "challenge_submit_public/disabled",
] as const;

function issue(
  component: DeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackageComponent,
  status: DeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackageIssueStatus,
  detail: string,
  extras: Partial<Omit<DeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackageIssue, "component" | "status" | "detail">> = {},
): DeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackageIssue {
  return { component, status, detail, ...extras };
}

function requireSource(
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackageIssue[],
  component: DeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackageComponent,
  source: string | undefined,
): string | null {
  if (!source) {
    issues.push(issue(component, "source_missing", `${component} source is required for native local-confirmation runtime package checks`));
    return null;
  }
  return source;
}

function isNativePlatform(value: string): value is DeviceLifecycleTokenBootstrapNativePlatform {
  return DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS.includes(value as DeviceLifecycleTokenBootstrapNativePlatform);
}

function expectedPlatformUiModule(
  platform: DeviceLifecycleTokenBootstrapNativePlatform,
): DeviceLifecycleTokenBootstrapNativeLocalConfirmationPlatformUiModuleDeclaration {
  if (platform === "android") {
    return createDeviceLifecycleTokenBootstrapAndroidLocalConfirmationUiModuleDeclaration();
  }
  if (platform === "ios") {
    return createDeviceLifecycleTokenBootstrapIosLocalConfirmationUiModuleDeclaration();
  }
  return createDeviceLifecycleTokenBootstrapDesktopLocalConfirmationUiModuleDeclaration();
}

function expectedPlatformModuleRef(platform: DeviceLifecycleTokenBootstrapNativePlatform): string {
  if (platform === "android") {
    return "native/android/token-bootstrap/tokenBootstrapLocalConfirmationUiModule.mjs";
  }
  if (platform === "ios") {
    return "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationUiModule.mjs";
  }
  return "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationUiModule.mjs";
}

function evaluateDependencies(
  input: DeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackageInput,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackageIssue[],
) {
  if (!input.native_local_confirmation_sdk_boundary_evaluation) {
    issues.push(issue(
      "native-local-confirmation-sdk-boundary",
      "native_local_confirmation_sdk_boundary_missing",
      "native local-confirmation runtime package must depend on shared SDK boundary readiness",
    ));
  } else if (input.native_local_confirmation_sdk_boundary_evaluation.status !== "native_local_confirmation_sdk_boundary_ready") {
    issues.push(issue(
      "native-local-confirmation-sdk-boundary",
      "native_local_confirmation_sdk_boundary_not_ready",
      "shared SDK boundary must be ready before the native local-confirmation runtime package is accepted",
    ));
  }

  const platformDependencies = [
    {
      platform: "android" as const,
      evaluation: input.android_local_confirmation_ui_module_evaluation,
      readyStatus: "android_local_confirmation_ui_module_stub_ready",
    },
    {
      platform: "ios" as const,
      evaluation: input.ios_local_confirmation_ui_module_evaluation,
      readyStatus: "ios_local_confirmation_ui_module_stub_ready",
    },
    {
      platform: "desktop" as const,
      evaluation: input.desktop_local_confirmation_ui_module_evaluation,
      readyStatus: "desktop_local_confirmation_ui_module_stub_ready",
    },
  ];

  for (const dependency of platformDependencies) {
    if (!dependency.evaluation) {
      issues.push(issue(
        "platform-ui-module",
        "platform_ui_module_missing",
        `${dependency.platform} local-confirmation UI module evaluation is required`,
        { platform: dependency.platform },
      ));
      continue;
    }
    if (dependency.evaluation.status !== dependency.readyStatus) {
      issues.push(issue(
        "platform-ui-module",
        "platform_ui_module_not_ready",
        `${dependency.platform} local-confirmation UI module must be ready before the runtime package is accepted`,
        { platform: dependency.platform },
      ));
    }
  }
}

function evaluatePlatformUiModules(
  declaration: DeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackageDeclaration,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackageIssue[],
) {
  const seen = new Set<DeviceLifecycleTokenBootstrapNativePlatform>();

  for (const binding of declaration.platformUiModules) {
    if (!isNativePlatform(binding.platform)) {
      issues.push(issue("platform-ui-module", "unsupported_platform", `unsupported native platform ${binding.platform}`, { platform: binding.platform }));
      continue;
    }
    if (seen.has(binding.platform)) {
      issues.push(issue("platform-ui-module", "duplicate_platform", `duplicate native platform ${binding.platform}`, { platform: binding.platform }));
    }
    seen.add(binding.platform);

    if (binding.moduleRef !== expectedPlatformModuleRef(binding.platform)) {
      issues.push(issue("platform-ui-module", "platform_ui_module_mismatch", `${binding.platform} UI module ref mismatch`, { platform: binding.platform }));
    }
    if (JSON.stringify(binding.declaration) !== JSON.stringify(expectedPlatformUiModule(binding.platform))) {
      issues.push(issue(
        "platform-ui-module",
        "platform_ui_module_mismatch",
        `${binding.platform} UI module declaration must match the checked platform UI module stub`,
        { platform: binding.platform },
      ));
    }

    const surfaces = (binding.declaration as { uiSurfaces?: unknown }).uiSurfaces;
    if (!Array.isArray(surfaces)) {
      issues.push(issue("platform-ui-module", "platform_action_set_mismatch", `${binding.platform} UI module must expose checked local UI surfaces`, {
        platform: binding.platform,
      }));
      continue;
    }
    for (const surface of surfaces) {
      if (!surface.localOnly) {
        issues.push(issue("platform-ui-module", "platform_action_set_mismatch", `${binding.platform} UI surface must stay local-only`, { platform: binding.platform }));
      }
      for (const action of surface.sdkActions) {
        if (!REQUIRED_RUNTIME_ACTIONS.includes(action)) {
          issues.push(issue("platform-ui-module", "platform_action_set_mismatch", `${binding.platform} UI surface exposes unsupported action ${action}`, {
            platform: binding.platform,
            ref: action,
          }));
        }
      }
    }
  }

  for (const platform of DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS) {
    if (!seen.has(platform)) {
      issues.push(issue("platform-ui-module", "platform_missing", `native local-confirmation runtime package must include ${platform}`, { platform }));
    }
  }
}

function evaluateDeclaration(
  declaration: DeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackageDeclaration,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackageIssue[],
) {
  if (declaration.v !== DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_RUNTIME_PACKAGE_VERSION) {
    issues.push(issue("runtime-package", "runtime_package_version_mismatch", "native local-confirmation runtime package version mismatch"));
  }
  if (declaration.kind !== DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_RUNTIME_PACKAGE_KIND) {
    issues.push(issue("runtime-package", "runtime_package_kind_mismatch", "native local-confirmation runtime package kind mismatch"));
  }
  if (declaration.packageName !== "@phantom/native-token-bootstrap-local-confirmation-runtime") {
    issues.push(issue("runtime-package", "runtime_package_name_mismatch", "native local-confirmation runtime package name mismatch"));
  }
  if (declaration.currentServerState !== "challenge_submit_public/disabled") {
    issues.push(issue("runtime-package", "invalid_current_state", "native local-confirmation runtime package must remain scoped to disabled public bootstrap state"));
  }
  if (declaration.publicTokenIssuance !== "disabled") {
    issues.push(issue("runtime-package", "public_issuance_enabled", "native local-confirmation runtime package must not enable public token issuance"));
  }
  if (declaration.networkAccess !== "forbidden" || declaration.productionMutation !== "forbidden") {
    issues.push(issue("runtime-package", "network_or_mutation_allowed", "native local-confirmation runtime package must not allow network access or production mutation"));
  }
  if (declaration.persistentStorageWrites !== "forbidden") {
    issues.push(issue("runtime-package", "persistent_storage_write_allowed", "native local-confirmation runtime package must not write persistent storage"));
  }
  if (JSON.stringify(declaration.sdkBoundary) !== JSON.stringify(createDeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundaryDeclaration())) {
    issues.push(issue("runtime-package", "sdk_boundary_mismatch", "native local-confirmation runtime package must consume the checked shared SDK boundary"));
  }

  for (const section of REQUIRED_SECTIONS) {
    if (!declaration.sections.includes(section)) {
      issues.push(issue("runtime-package", "section_missing", `runtime package is missing section ${section}`, { section }));
    }
  }
  for (const action of REQUIRED_RUNTIME_ACTIONS) {
    if (!declaration.runtimeActions.includes(action)) {
      issues.push(issue("runtime-package", "runtime_action_missing", `runtime package is missing action ${action}`, { ref: action }));
    }
  }
  for (const forbidden of FORBIDDEN_RUNTIME_ACTIONS) {
    if ((declaration.runtimeActions as readonly string[]).includes(forbidden) || !declaration.forbiddenRuntimeActions.includes(forbidden)) {
      issues.push(issue("runtime-package", "forbidden_runtime_action_present", `runtime package must forbid ${forbidden}`, { ref: forbidden }));
    }
  }
  for (const sourceFile of REQUIRED_SOURCE_FILES) {
    if (!declaration.sourceFiles.includes(sourceFile)) {
      issues.push(issue("runtime-package", "source_file_missing", `runtime package must reference ${sourceFile}`, { ref: sourceFile }));
    }
  }
  for (const exportName of REQUIRED_PACKAGE_EXPORTS) {
    if (!declaration.packageExports.includes(exportName)) {
      issues.push(issue("runtime-package", "package_export_missing", `runtime package must expose ${exportName}`, { ref: exportName }));
    }
  }

  const guards = declaration.guards;
  if (
    !guards?.sharedSdkBoundaryRequired ||
    !guards.platformUiModulesRequired ||
    !guards.commonRuntimeActionsOnly ||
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
    issues.push(issue("runtime-package", "runtime_guard_missing", "native local-confirmation runtime package guards must all be true"));
  }

  evaluatePlatformUiModules(declaration, issues);
}

function evaluateSources(
  sources: DeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackageSourceSnapshot,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackageIssue[],
) {
  const runtimePackageSource = requireSource(issues, "runtime-package-source", sources.runtime_package_source);
  if (runtimePackageSource) {
    for (const marker of REQUIRED_RUNTIME_PACKAGE_MARKERS) {
      if (!runtimePackageSource.includes(marker)) {
        issues.push(issue("runtime-package-source", "runtime_package_marker_missing", `runtime package source must include ${marker}`, { ref: marker }));
      }
    }
    for (const marker of FORBIDDEN_RUNTIME_PACKAGE_MARKERS) {
      if (runtimePackageSource.includes(marker)) {
        issues.push(issue("runtime-package-source", "runtime_package_forbidden_marker", `runtime package source must not include ${marker}`, { ref: marker }));
      }
    }
  }

  const currentPublicSource = requireSource(issues, "current-public-server", sources.current_public_server_source);
  if (currentPublicSource) {
    for (const marker of FORBIDDEN_CURRENT_PUBLIC_MARKERS) {
      if (currentPublicSource.includes(marker)) {
        issues.push(issue(
          "current-public-server",
          "current_public_issuance_marker_forbidden",
          `current public server source must not include runtime issuance marker ${marker}`,
          { ref: marker },
        ));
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
  if (verifySource && !verifySource.includes('["run", "check:token-bootstrap-native-local-confirmation-runtime-package"]')) {
    issues.push(issue("verify-script", "verify_preflight_missing", "full verify must run token-bootstrap native local-confirmation runtime package preflight"));
  }

  const ciSource = requireSource(issues, "ci-workflow", sources.ci_workflow_source);
  if (ciSource) {
    if (!ciSource.includes("Run token bootstrap native-local-confirmation-runtime-package preflight")) {
      issues.push(issue("ci-workflow", "ci_preflight_missing", "CI must expose token-bootstrap native-local-confirmation-runtime-package as a named preflight"));
    }
    if (!ciSource.includes("npm run check:token-bootstrap-native-local-confirmation-runtime-package")) {
      issues.push(issue("ci-workflow", "ci_preflight_missing", "CI must run token-bootstrap native local-confirmation runtime package preflight"));
    }
  }

  const deploySource = requireSource(issues, "deploy-script", sources.deploy_script_source);
  if (deploySource) {
    if (!deploySource.includes("CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_RUNTIME_PACKAGE")) {
      issues.push(issue("deploy-script", "deploy_preflight_missing", "deploy script must expose native local-confirmation runtime package emergency override"));
    }
    if (!deploySource.includes("npm run check:token-bootstrap-native-local-confirmation-runtime-package")) {
      issues.push(issue("deploy-script", "deploy_preflight_missing", "deploy script must run token-bootstrap native local-confirmation runtime package preflight"));
    }
  }
}

export function createDeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackageDeclaration():
  DeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackageDeclaration {
  return {
    v: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_RUNTIME_PACKAGE_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_RUNTIME_PACKAGE_KIND,
    packageName: "@phantom/native-token-bootstrap-local-confirmation-runtime",
    runtimeMarker: "native_local_confirmation_runtime_package",
    currentServerState: "challenge_submit_public/disabled",
    publicTokenIssuance: "disabled",
    networkAccess: "forbidden",
    productionMutation: "forbidden",
    persistentStorageWrites: "forbidden",
    requiredDependencyStatuses: {
      sdkBoundary: "native_local_confirmation_sdk_boundary_ready",
      androidUiModule: "android_local_confirmation_ui_module_stub_ready",
      iosUiModule: "ios_local_confirmation_ui_module_stub_ready",
      desktopUiModule: "desktop_local_confirmation_ui_module_stub_ready",
    },
    sdkBoundary: createDeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundaryDeclaration(),
    platformUiModules: [
      {
        platform: "android",
        moduleRef: "native/android/token-bootstrap/tokenBootstrapLocalConfirmationUiModule.mjs",
        declaration: createDeviceLifecycleTokenBootstrapAndroidLocalConfirmationUiModuleDeclaration(),
      },
      {
        platform: "ios",
        moduleRef: "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationUiModule.mjs",
        declaration: createDeviceLifecycleTokenBootstrapIosLocalConfirmationUiModuleDeclaration(),
      },
      {
        platform: "desktop",
        moduleRef: "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationUiModule.mjs",
        declaration: createDeviceLifecycleTokenBootstrapDesktopLocalConfirmationUiModuleDeclaration(),
      },
    ],
    sections: REQUIRED_SECTIONS,
    runtimeActions: REQUIRED_RUNTIME_ACTIONS,
    forbiddenRuntimeActions: FORBIDDEN_RUNTIME_ACTIONS,
    sourceFiles: REQUIRED_SOURCE_FILES,
    packageExports: REQUIRED_PACKAGE_EXPORTS,
    platformMarkers: [
      "android_local_confirmation_ui_module_stub",
      "ios_local_confirmation_ui_module_stub",
      "desktop_local_confirmation_ui_module_stub",
    ],
    guards: {
      sharedSdkBoundaryRequired: true,
      platformUiModulesRequired: true,
      commonRuntimeActionsOnly: true,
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
  };
}

export function createDeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackageFixtureSet():
  DeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackageFixtureSet {
  return {
    v: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_RUNTIME_PACKAGE_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_RUNTIME_PACKAGE_FIXTURE_KIND,
    required_native_local_confirmation_sdk_boundary_status: "native_local_confirmation_sdk_boundary_ready",
    required_platform_ui_module_statuses: {
      android: "android_local_confirmation_ui_module_stub_ready",
      ios: "ios_local_confirmation_ui_module_stub_ready",
      desktop: "desktop_local_confirmation_ui_module_stub_ready",
    },
    required_platforms: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_PLATFORMS,
    required_sections: REQUIRED_SECTIONS,
    required_runtime_actions: REQUIRED_RUNTIME_ACTIONS,
    forbidden_runtime_actions: FORBIDDEN_RUNTIME_ACTIONS,
    required_source_files: REQUIRED_SOURCE_FILES,
    required_package_exports: REQUIRED_PACKAGE_EXPORTS,
    required_runtime_package_markers: REQUIRED_RUNTIME_PACKAGE_MARKERS,
    forbidden_runtime_package_markers: FORBIDDEN_RUNTIME_PACKAGE_MARKERS,
    forbidden_current_public_markers: FORBIDDEN_CURRENT_PUBLIC_MARKERS,
    required_contract_markers: REQUIRED_CONTRACT_MARKERS,
    required_operations_markers: REQUIRED_OPERATIONS_MARKERS,
    negative_fixture_cases: [
      {
        name: "sdk-boundary-not-ready",
        expected_issue_statuses: ["native_local_confirmation_sdk_boundary_not_ready"],
      },
      {
        name: "android-ui-module-not-ready",
        expected_issue_statuses: ["platform_ui_module_not_ready"],
      },
      {
        name: "missing-ios-runtime-module",
        expected_issue_statuses: ["platform_missing"],
      },
      {
        name: "platform-ui-module-mismatch",
        expected_issue_statuses: ["platform_ui_module_mismatch"],
      },
      {
        name: "missing-runtime-action",
        expected_issue_statuses: ["runtime_action_missing"],
      },
      {
        name: "forbidden-runtime-action",
        expected_issue_statuses: ["forbidden_runtime_action_present"],
      },
      {
        name: "missing-runtime-package-marker",
        expected_issue_statuses: ["runtime_package_marker_missing"],
      },
      {
        name: "forbidden-runtime-package-network-client",
        expected_issue_statuses: ["runtime_package_forbidden_marker"],
      },
      {
        name: "current-public-runtime-marker",
        expected_issue_statuses: ["current_public_issuance_marker_forbidden"],
      },
    ],
  };
}

export function evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackage(
  input: DeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackageInput,
): DeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackageEvaluation {
  const issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationRuntimePackageIssue[] = [];

  evaluateDependencies(input, issues);
  evaluateDeclaration(input.declaration, issues);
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
    status: "native_local_confirmation_runtime_package_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  };
}
