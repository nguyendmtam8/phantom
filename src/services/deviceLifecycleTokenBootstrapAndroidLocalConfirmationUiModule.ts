import {
  createDeviceLifecycleTokenBootstrapAndroidLocalConfirmationScreenDeclaration,
  type DeviceLifecycleTokenBootstrapAndroidLocalConfirmationScreenDeclaration,
  type DeviceLifecycleTokenBootstrapAndroidLocalConfirmationScreenEvaluation,
} from "./deviceLifecycleTokenBootstrapAndroidLocalConfirmationScreen.js";
import {
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundaryDeclaration,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkAction,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundaryDeclaration,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundaryEvaluation,
} from "./deviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundary.js";
import type {
  DeviceLifecycleTokenBootstrapNativeLocalConfirmationScreenState,
} from "./deviceLifecycleTokenBootstrapNativeLocalConfirmationPrototype.js";

export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_ANDROID_LOCAL_CONFIRMATION_UI_MODULE_VERSION = 1;
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_ANDROID_LOCAL_CONFIRMATION_UI_MODULE_KIND =
  "device-lifecycle-token-bootstrap-android-local-confirmation-ui-module";
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_ANDROID_LOCAL_CONFIRMATION_UI_MODULE_FIXTURE_KIND =
  "device-lifecycle-token-bootstrap-android-local-confirmation-ui-module-fixtures";

export type DeviceLifecycleTokenBootstrapAndroidLocalConfirmationUiSurfaceClass =
  | "TokenBootstrapChallengeReviewFragment"
  | "BiometricPromptController"
  | "TokenBootstrapExplicitApprovalBottomSheet"
  | "TokenBootstrapSignedEnvelopePreviewViewModel"
  | "TokenBootstrapEncryptedDeliveryPreviewViewModel"
  | "TokenBootstrapRollbackController";

export interface DeviceLifecycleTokenBootstrapAndroidLocalConfirmationUiSurface {
  screenState: DeviceLifecycleTokenBootstrapNativeLocalConfirmationScreenState;
  androidClass: DeviceLifecycleTokenBootstrapAndroidLocalConfirmationUiSurfaceClass;
  sdkActions: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkAction[];
  localOnly: boolean;
}

export interface DeviceLifecycleTokenBootstrapAndroidLocalConfirmationUiModuleGuards {
  importsSharedSdkBoundary: boolean;
  usesAndroidScreenDeclaration: boolean;
  biometricPromptRequired: boolean;
  keystoreCryptoObjectRequired: boolean;
  explicitApprovalRequired: boolean;
  noSubmitAction: boolean;
  noNetworkClient: boolean;
  noRepositoryWrites: boolean;
  noPlaintextTokenRender: boolean;
  noBackgroundSigning: boolean;
  rollbackAlwaysAvailable: boolean;
  telemetryRedacted: boolean;
}

export interface DeviceLifecycleTokenBootstrapAndroidLocalConfirmationUiModuleDeclaration {
  v: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_ANDROID_LOCAL_CONFIRMATION_UI_MODULE_VERSION;
  kind: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_ANDROID_LOCAL_CONFIRMATION_UI_MODULE_KIND | string;
  platform: "android" | string;
  moduleName: "phantom-android-token-bootstrap-local-confirmation-ui-module" | string;
  moduleKind: "kotlin-android-stub" | string;
  currentServerState: "challenge_submit_public/disabled" | string;
  publicTokenIssuance: "disabled" | "enabled";
  networkAccess: "forbidden" | "allowed";
  productionMutation: "forbidden" | "allowed";
  persistentStorageWrites: "forbidden" | "allowed";
  requiredDependencyStatuses: {
    sdkBoundary: "native_local_confirmation_sdk_boundary_ready" | string;
    androidScreen: "android_local_confirmation_screen_prototype_ready" | string;
  };
  sdkBoundary: DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundaryDeclaration;
  androidScreen: DeviceLifecycleTokenBootstrapAndroidLocalConfirmationScreenDeclaration;
  sourceFiles: readonly string[];
  uiSurfaces: readonly DeviceLifecycleTokenBootstrapAndroidLocalConfirmationUiSurface[];
  guards: DeviceLifecycleTokenBootstrapAndroidLocalConfirmationUiModuleGuards;
}

export type DeviceLifecycleTokenBootstrapAndroidLocalConfirmationUiModuleIssueStatus =
  | "android_ui_module_version_mismatch"
  | "android_ui_module_kind_mismatch"
  | "android_platform_mismatch"
  | "android_ui_module_name_mismatch"
  | "android_ui_module_kind_value_mismatch"
  | "invalid_current_state"
  | "public_issuance_enabled"
  | "network_or_mutation_allowed"
  | "persistent_storage_write_allowed"
  | "native_local_confirmation_sdk_boundary_missing"
  | "native_local_confirmation_sdk_boundary_not_ready"
  | "android_local_confirmation_screen_missing"
  | "android_local_confirmation_screen_not_ready"
  | "sdk_boundary_mismatch"
  | "android_screen_mismatch"
  | "source_file_missing"
  | "ui_surface_missing"
  | "ui_surface_mismatch"
  | "forbidden_sdk_action_present"
  | "runtime_guard_missing"
  | "source_missing"
  | "android_module_marker_missing"
  | "android_module_forbidden_marker"
  | "current_public_issuance_marker_forbidden"
  | "contract_marker_missing"
  | "operations_marker_missing"
  | "verify_preflight_missing"
  | "ci_preflight_missing"
  | "deploy_preflight_missing";

export type DeviceLifecycleTokenBootstrapAndroidLocalConfirmationUiModuleComponent =
  | "android-ui-module"
  | "native-local-confirmation-sdk-boundary"
  | "android-local-confirmation-screen"
  | "android-ui-surface"
  | "android-module-source"
  | "current-public-server"
  | "contract-document"
  | "operations-runbook"
  | "verify-script"
  | "ci-workflow"
  | "deploy-script";

export interface DeviceLifecycleTokenBootstrapAndroidLocalConfirmationUiModuleIssue {
  component: DeviceLifecycleTokenBootstrapAndroidLocalConfirmationUiModuleComponent;
  status: DeviceLifecycleTokenBootstrapAndroidLocalConfirmationUiModuleIssueStatus;
  detail: string;
  ref?: string;
}

export interface DeviceLifecycleTokenBootstrapAndroidLocalConfirmationUiModuleSourceSnapshot {
  current_public_server_source?: string;
  android_module_source?: string;
  contract_document_source?: string;
  operations_runbook_source?: string;
  verify_script_source?: string;
  ci_workflow_source?: string;
  deploy_script_source?: string;
}

export interface DeviceLifecycleTokenBootstrapAndroidLocalConfirmationUiModuleInput {
  declaration: DeviceLifecycleTokenBootstrapAndroidLocalConfirmationUiModuleDeclaration;
  sources: DeviceLifecycleTokenBootstrapAndroidLocalConfirmationUiModuleSourceSnapshot;
  native_local_confirmation_sdk_boundary_evaluation?: DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundaryEvaluation;
  android_local_confirmation_screen_evaluation?: DeviceLifecycleTokenBootstrapAndroidLocalConfirmationScreenEvaluation;
}

export type DeviceLifecycleTokenBootstrapAndroidLocalConfirmationUiModuleEvaluation =
  | {
      status: "android_local_confirmation_ui_module_stub_ready";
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
      issues: DeviceLifecycleTokenBootstrapAndroidLocalConfirmationUiModuleIssue[];
    };

export interface DeviceLifecycleTokenBootstrapAndroidLocalConfirmationUiModuleNegativeFixtureCase {
  name: string;
  expected_issue_statuses: readonly DeviceLifecycleTokenBootstrapAndroidLocalConfirmationUiModuleIssueStatus[];
}

export interface DeviceLifecycleTokenBootstrapAndroidLocalConfirmationUiModuleFixtureSet {
  v: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_ANDROID_LOCAL_CONFIRMATION_UI_MODULE_VERSION;
  kind: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_ANDROID_LOCAL_CONFIRMATION_UI_MODULE_FIXTURE_KIND;
  required_native_local_confirmation_sdk_boundary_status: "native_local_confirmation_sdk_boundary_ready";
  required_android_local_confirmation_screen_status: "android_local_confirmation_screen_prototype_ready";
  required_source_files: readonly string[];
  required_ui_surfaces: readonly DeviceLifecycleTokenBootstrapAndroidLocalConfirmationUiSurface[];
  required_android_module_markers: readonly string[];
  forbidden_android_module_markers: readonly string[];
  forbidden_current_public_markers: readonly string[];
  required_contract_markers: readonly string[];
  required_operations_markers: readonly string[];
  negative_fixture_cases: readonly DeviceLifecycleTokenBootstrapAndroidLocalConfirmationUiModuleNegativeFixtureCase[];
}

const REQUIRED_SOURCE_FILES = [
  "native/android/token-bootstrap/TokenBootstrapLocalConfirmationModule.kt",
  "native/android/token-bootstrap/tokenBootstrapLocalConfirmationUiModule.mjs",
  "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationSdkBoundary.mjs",
] as const;

const REQUIRED_UI_SURFACES = [
  {
    screenState: "challenge_context_review",
    androidClass: "TokenBootstrapChallengeReviewFragment",
    sdkActions: ["load_challenge_readonly", "reduce_screen_event"],
    localOnly: true,
  },
  {
    screenState: "platform_local_auth_prompt",
    androidClass: "BiometricPromptController",
    sdkActions: ["start_platform_local_auth", "reduce_screen_event"],
    localOnly: true,
  },
  {
    screenState: "explicit_approve_or_cancel",
    androidClass: "TokenBootstrapExplicitApprovalBottomSheet",
    sdkActions: ["reduce_screen_event"],
    localOnly: true,
  },
  {
    screenState: "signed_envelope_ready_local_only",
    androidClass: "TokenBootstrapSignedEnvelopePreviewViewModel",
    sdkActions: ["build_signed_envelope_local_only", "reduce_sdk_event"],
    localOnly: true,
  },
  {
    screenState: "encrypted_delivery_preview",
    androidClass: "TokenBootstrapEncryptedDeliveryPreviewViewModel",
    sdkActions: ["prepare_encrypted_delivery_preview", "reduce_sdk_event"],
    localOnly: true,
  },
  {
    screenState: "rollback_to_disabled",
    androidClass: "TokenBootstrapRollbackController",
    sdkActions: ["rollback_to_disabled"],
    localOnly: true,
  },
] as const satisfies readonly DeviceLifecycleTokenBootstrapAndroidLocalConfirmationUiSurface[];

const FORBIDDEN_SDK_ACTIONS = [
  "issue_challenge",
  "submit_signed_envelope",
  "issue_lifecycle_token",
  "rotate_lifecycle_token",
  "persist_lifecycle_token",
  "network_request",
] as const;

const REQUIRED_ANDROID_MODULE_MARKERS = [
  "android_local_confirmation_ui_module_stub",
  "TokenBootstrapLocalConfirmationModule",
  "NativeLocalConfirmationSdkBoundary",
  "TokenBootstrapChallengeReviewFragment",
  "BiometricPromptController",
  "TokenBootstrapExplicitApprovalBottomSheet",
  "TokenBootstrapSignedEnvelopePreviewViewModel",
  "TokenBootstrapEncryptedDeliveryPreviewViewModel",
  "TokenBootstrapRollbackController",
  "challenge_submit_public/disabled",
  "load_challenge_readonly",
  "start_platform_local_auth",
  "reduce_screen_event",
  "reduce_sdk_event",
  "build_signed_envelope_local_only",
  "prepare_encrypted_delivery_preview",
  "rollback_to_disabled",
] as const;

const FORBIDDEN_ANDROID_MODULE_MARKERS = [
  "submitSignedEnvelope",
  "issueLifecycleToken",
  "rotateLifecycleToken",
  "persistLifecycleToken",
  "OkHttpClient",
  "Retrofit",
  "HttpURLConnection",
  "SharedPreferences",
  "DataStore",
  "RoomDatabase",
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
  "android_local_confirmation_ui_module_stub",
  "Android native local-confirmation UI module stub",
  "NativeLocalConfirmationSdkBoundary",
  "TokenBootstrapLocalConfirmationModule",
  "BiometricPromptController",
  "challenge_submit_public/disabled",
  "no network access",
  "no production mutation",
  "no public token issuance",
  "no submit action",
] as const;

const REQUIRED_OPERATIONS_MARKERS = [
  "android_local_confirmation_ui_module_stub",
  "npm run check:token-bootstrap-android-local-confirmation-ui-module",
  "CHECK_TOKEN_BOOTSTRAP_ANDROID_LOCAL_CONFIRMATION_UI_MODULE=0",
  "Android native local-confirmation UI module stub",
  "challenge_submit_public/disabled",
] as const;

function issue(
  component: DeviceLifecycleTokenBootstrapAndroidLocalConfirmationUiModuleComponent,
  status: DeviceLifecycleTokenBootstrapAndroidLocalConfirmationUiModuleIssueStatus,
  detail: string,
  extras: Partial<Omit<DeviceLifecycleTokenBootstrapAndroidLocalConfirmationUiModuleIssue, "component" | "status" | "detail">> = {},
): DeviceLifecycleTokenBootstrapAndroidLocalConfirmationUiModuleIssue {
  return { component, status, detail, ...extras };
}

function requireSource(
  issues: DeviceLifecycleTokenBootstrapAndroidLocalConfirmationUiModuleIssue[],
  component: DeviceLifecycleTokenBootstrapAndroidLocalConfirmationUiModuleComponent,
  source: string | undefined,
): string | null {
  if (!source) {
    issues.push(issue(component, "source_missing", `${component} source is required for Android local-confirmation UI module checks`));
    return null;
  }
  return source;
}

function evaluateDependencies(
  input: DeviceLifecycleTokenBootstrapAndroidLocalConfirmationUiModuleInput,
  issues: DeviceLifecycleTokenBootstrapAndroidLocalConfirmationUiModuleIssue[],
) {
  if (!input.native_local_confirmation_sdk_boundary_evaluation) {
    issues.push(issue(
      "native-local-confirmation-sdk-boundary",
      "native_local_confirmation_sdk_boundary_missing",
      "Android UI module must depend on native local-confirmation SDK boundary readiness",
    ));
  } else if (input.native_local_confirmation_sdk_boundary_evaluation.status !== "native_local_confirmation_sdk_boundary_ready") {
    issues.push(issue(
      "native-local-confirmation-sdk-boundary",
      "native_local_confirmation_sdk_boundary_not_ready",
      "native local-confirmation SDK boundary must be ready before Android UI module stubs are accepted",
    ));
  }

  if (!input.android_local_confirmation_screen_evaluation) {
    issues.push(issue(
      "android-local-confirmation-screen",
      "android_local_confirmation_screen_missing",
      "Android UI module must depend on Android local-confirmation screen readiness",
    ));
  } else if (input.android_local_confirmation_screen_evaluation.status !== "android_local_confirmation_screen_prototype_ready") {
    issues.push(issue(
      "android-local-confirmation-screen",
      "android_local_confirmation_screen_not_ready",
      "Android local-confirmation screen must be ready before Android UI module stubs are accepted",
    ));
  }
}

function evaluateUiSurfaces(
  declaration: DeviceLifecycleTokenBootstrapAndroidLocalConfirmationUiModuleDeclaration,
  issues: DeviceLifecycleTokenBootstrapAndroidLocalConfirmationUiModuleIssue[],
) {
  for (const expected of REQUIRED_UI_SURFACES) {
    const actual = declaration.uiSurfaces.find((surface) => surface.androidClass === expected.androidClass);
    if (!actual) {
      issues.push(issue("android-ui-surface", "ui_surface_missing", `Android UI module is missing ${expected.androidClass}`, { ref: expected.androidClass }));
      continue;
    }
    if (
      actual.screenState !== expected.screenState ||
      actual.localOnly !== true ||
      JSON.stringify(actual.sdkActions) !== JSON.stringify(expected.sdkActions)
    ) {
      issues.push(issue("android-ui-surface", "ui_surface_mismatch", `${expected.androidClass} does not match required local SDK binding`, { ref: expected.androidClass }));
    }
    for (const action of actual.sdkActions) {
      if ((FORBIDDEN_SDK_ACTIONS as readonly string[]).includes(action)) {
        issues.push(issue("android-ui-surface", "forbidden_sdk_action_present", `${expected.androidClass} must not expose ${action}`, { ref: action }));
      }
    }
  }
}

function evaluateDeclaration(
  declaration: DeviceLifecycleTokenBootstrapAndroidLocalConfirmationUiModuleDeclaration,
  issues: DeviceLifecycleTokenBootstrapAndroidLocalConfirmationUiModuleIssue[],
) {
  if (declaration.v !== DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_ANDROID_LOCAL_CONFIRMATION_UI_MODULE_VERSION) {
    issues.push(issue("android-ui-module", "android_ui_module_version_mismatch", "Android local-confirmation UI module version mismatch"));
  }
  if (declaration.kind !== DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_ANDROID_LOCAL_CONFIRMATION_UI_MODULE_KIND) {
    issues.push(issue("android-ui-module", "android_ui_module_kind_mismatch", "Android local-confirmation UI module kind mismatch"));
  }
  if (declaration.platform !== "android") {
    issues.push(issue("android-ui-module", "android_platform_mismatch", "Android local-confirmation UI module must be scoped to android"));
  }
  if (declaration.moduleName !== "phantom-android-token-bootstrap-local-confirmation-ui-module") {
    issues.push(issue("android-ui-module", "android_ui_module_name_mismatch", "Android local-confirmation UI module name mismatch"));
  }
  if (declaration.moduleKind !== "kotlin-android-stub") {
    issues.push(issue("android-ui-module", "android_ui_module_kind_value_mismatch", "Android local-confirmation UI module must remain a Kotlin Android stub"));
  }
  if (declaration.currentServerState !== "challenge_submit_public/disabled") {
    issues.push(issue("android-ui-module", "invalid_current_state", "Android local-confirmation UI module must remain scoped to disabled public bootstrap state"));
  }
  if (declaration.publicTokenIssuance !== "disabled") {
    issues.push(issue("android-ui-module", "public_issuance_enabled", "Android local-confirmation UI module must not enable public token issuance"));
  }
  if (declaration.networkAccess !== "forbidden" || declaration.productionMutation !== "forbidden") {
    issues.push(issue("android-ui-module", "network_or_mutation_allowed", "Android local-confirmation UI module must not allow network access or production mutation"));
  }
  if (declaration.persistentStorageWrites !== "forbidden") {
    issues.push(issue("android-ui-module", "persistent_storage_write_allowed", "Android local-confirmation UI module must not write persistent Android storage"));
  }
  if (JSON.stringify(declaration.sdkBoundary) !== JSON.stringify(createDeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundaryDeclaration())) {
    issues.push(issue("android-ui-module", "sdk_boundary_mismatch", "Android local-confirmation UI module must consume the checked shared SDK boundary"));
  }
  if (JSON.stringify(declaration.androidScreen) !== JSON.stringify(createDeviceLifecycleTokenBootstrapAndroidLocalConfirmationScreenDeclaration())) {
    issues.push(issue("android-ui-module", "android_screen_mismatch", "Android local-confirmation UI module must consume the checked Android screen declaration"));
  }

  for (const sourceFile of REQUIRED_SOURCE_FILES) {
    if (!declaration.sourceFiles.includes(sourceFile)) {
      issues.push(issue("android-ui-module", "source_file_missing", `Android local-confirmation UI module must reference ${sourceFile}`, { ref: sourceFile }));
    }
  }

  const guards = declaration.guards;
  if (
    !guards?.importsSharedSdkBoundary ||
    !guards.usesAndroidScreenDeclaration ||
    !guards.biometricPromptRequired ||
    !guards.keystoreCryptoObjectRequired ||
    !guards.explicitApprovalRequired ||
    !guards.noSubmitAction ||
    !guards.noNetworkClient ||
    !guards.noRepositoryWrites ||
    !guards.noPlaintextTokenRender ||
    !guards.noBackgroundSigning ||
    !guards.rollbackAlwaysAvailable ||
    !guards.telemetryRedacted
  ) {
    issues.push(issue("android-ui-module", "runtime_guard_missing", "Android local-confirmation UI module guards must all be true"));
  }

  evaluateUiSurfaces(declaration, issues);
}

function evaluateSources(
  sources: DeviceLifecycleTokenBootstrapAndroidLocalConfirmationUiModuleSourceSnapshot,
  issues: DeviceLifecycleTokenBootstrapAndroidLocalConfirmationUiModuleIssue[],
) {
  const androidModuleSource = requireSource(issues, "android-module-source", sources.android_module_source);
  if (androidModuleSource) {
    for (const marker of REQUIRED_ANDROID_MODULE_MARKERS) {
      if (!androidModuleSource.includes(marker)) {
        issues.push(issue("android-module-source", "android_module_marker_missing", `Android module source must include ${marker}`, { ref: marker }));
      }
    }
    for (const marker of FORBIDDEN_ANDROID_MODULE_MARKERS) {
      if (androidModuleSource.includes(marker)) {
        issues.push(issue("android-module-source", "android_module_forbidden_marker", `Android module source must not include ${marker}`, { ref: marker }));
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
  if (verifySource && !verifySource.includes('["run", "check:token-bootstrap-android-local-confirmation-ui-module"]')) {
    issues.push(issue("verify-script", "verify_preflight_missing", "full verify must run token-bootstrap Android local-confirmation UI module preflight"));
  }

  const ciSource = requireSource(issues, "ci-workflow", sources.ci_workflow_source);
  if (ciSource) {
    if (!ciSource.includes("Run token bootstrap android-local-confirmation-ui-module preflight")) {
      issues.push(issue("ci-workflow", "ci_preflight_missing", "CI must expose token-bootstrap android-local-confirmation-ui-module as a named preflight"));
    }
    if (!ciSource.includes("npm run check:token-bootstrap-android-local-confirmation-ui-module")) {
      issues.push(issue("ci-workflow", "ci_preflight_missing", "CI must run token-bootstrap Android local-confirmation UI module preflight"));
    }
  }

  const deploySource = requireSource(issues, "deploy-script", sources.deploy_script_source);
  if (deploySource) {
    if (!deploySource.includes("CHECK_TOKEN_BOOTSTRAP_ANDROID_LOCAL_CONFIRMATION_UI_MODULE")) {
      issues.push(issue("deploy-script", "deploy_preflight_missing", "deploy script must expose Android local-confirmation UI module emergency override"));
    }
    if (!deploySource.includes("npm run check:token-bootstrap-android-local-confirmation-ui-module")) {
      issues.push(issue("deploy-script", "deploy_preflight_missing", "deploy script must run token-bootstrap Android local-confirmation UI module preflight"));
    }
  }
}

export function createDeviceLifecycleTokenBootstrapAndroidLocalConfirmationUiModuleDeclaration():
  DeviceLifecycleTokenBootstrapAndroidLocalConfirmationUiModuleDeclaration {
  return {
    v: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_ANDROID_LOCAL_CONFIRMATION_UI_MODULE_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_ANDROID_LOCAL_CONFIRMATION_UI_MODULE_KIND,
    platform: "android",
    moduleName: "phantom-android-token-bootstrap-local-confirmation-ui-module",
    moduleKind: "kotlin-android-stub",
    currentServerState: "challenge_submit_public/disabled",
    publicTokenIssuance: "disabled",
    networkAccess: "forbidden",
    productionMutation: "forbidden",
    persistentStorageWrites: "forbidden",
    requiredDependencyStatuses: {
      sdkBoundary: "native_local_confirmation_sdk_boundary_ready",
      androidScreen: "android_local_confirmation_screen_prototype_ready",
    },
    sdkBoundary: createDeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundaryDeclaration(),
    androidScreen: createDeviceLifecycleTokenBootstrapAndroidLocalConfirmationScreenDeclaration(),
    sourceFiles: REQUIRED_SOURCE_FILES,
    uiSurfaces: REQUIRED_UI_SURFACES,
    guards: {
      importsSharedSdkBoundary: true,
      usesAndroidScreenDeclaration: true,
      biometricPromptRequired: true,
      keystoreCryptoObjectRequired: true,
      explicitApprovalRequired: true,
      noSubmitAction: true,
      noNetworkClient: true,
      noRepositoryWrites: true,
      noPlaintextTokenRender: true,
      noBackgroundSigning: true,
      rollbackAlwaysAvailable: true,
      telemetryRedacted: true,
    },
  };
}

export function createDeviceLifecycleTokenBootstrapAndroidLocalConfirmationUiModuleFixtureSet():
  DeviceLifecycleTokenBootstrapAndroidLocalConfirmationUiModuleFixtureSet {
  return {
    v: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_ANDROID_LOCAL_CONFIRMATION_UI_MODULE_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_ANDROID_LOCAL_CONFIRMATION_UI_MODULE_FIXTURE_KIND,
    required_native_local_confirmation_sdk_boundary_status: "native_local_confirmation_sdk_boundary_ready",
    required_android_local_confirmation_screen_status: "android_local_confirmation_screen_prototype_ready",
    required_source_files: REQUIRED_SOURCE_FILES,
    required_ui_surfaces: REQUIRED_UI_SURFACES,
    required_android_module_markers: REQUIRED_ANDROID_MODULE_MARKERS,
    forbidden_android_module_markers: FORBIDDEN_ANDROID_MODULE_MARKERS,
    forbidden_current_public_markers: FORBIDDEN_CURRENT_PUBLIC_MARKERS,
    required_contract_markers: REQUIRED_CONTRACT_MARKERS,
    required_operations_markers: REQUIRED_OPERATIONS_MARKERS,
    negative_fixture_cases: [
      {
        name: "sdk-boundary-not-ready",
        expected_issue_statuses: ["native_local_confirmation_sdk_boundary_not_ready"],
      },
      {
        name: "android-screen-not-ready",
        expected_issue_statuses: ["android_local_confirmation_screen_not_ready"],
      },
      {
        name: "missing-biometric-controller",
        expected_issue_statuses: ["ui_surface_missing"],
      },
      {
        name: "forbidden-submit-sdk-action",
        expected_issue_statuses: ["forbidden_sdk_action_present"],
      },
      {
        name: "missing-kotlin-marker",
        expected_issue_statuses: ["android_module_marker_missing"],
      },
      {
        name: "forbidden-kotlin-network-client",
        expected_issue_statuses: ["android_module_forbidden_marker"],
      },
      {
        name: "current-public-runtime-marker",
        expected_issue_statuses: ["current_public_issuance_marker_forbidden"],
      },
    ],
  };
}

export function evaluateDeviceLifecycleTokenBootstrapAndroidLocalConfirmationUiModule(
  input: DeviceLifecycleTokenBootstrapAndroidLocalConfirmationUiModuleInput,
): DeviceLifecycleTokenBootstrapAndroidLocalConfirmationUiModuleEvaluation {
  const issues: DeviceLifecycleTokenBootstrapAndroidLocalConfirmationUiModuleIssue[] = [];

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
    status: "android_local_confirmation_ui_module_stub_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  };
}
