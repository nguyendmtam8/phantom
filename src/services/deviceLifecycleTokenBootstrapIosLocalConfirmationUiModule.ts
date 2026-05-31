import {
  createDeviceLifecycleTokenBootstrapIosLocalConfirmationScreenDeclaration,
  type DeviceLifecycleTokenBootstrapIosLocalConfirmationScreenDeclaration,
  type DeviceLifecycleTokenBootstrapIosLocalConfirmationScreenEvaluation,
} from "./deviceLifecycleTokenBootstrapIosLocalConfirmationScreen.js";
import {
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundaryDeclaration,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkAction,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundaryDeclaration,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundaryEvaluation,
} from "./deviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundary.js";
import type {
  DeviceLifecycleTokenBootstrapNativeLocalConfirmationScreenState,
} from "./deviceLifecycleTokenBootstrapNativeLocalConfirmationPrototype.js";

export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_IOS_LOCAL_CONFIRMATION_UI_MODULE_VERSION = 1;
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_IOS_LOCAL_CONFIRMATION_UI_MODULE_KIND =
  "device-lifecycle-token-bootstrap-ios-local-confirmation-ui-module";
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_IOS_LOCAL_CONFIRMATION_UI_MODULE_FIXTURE_KIND =
  "device-lifecycle-token-bootstrap-ios-local-confirmation-ui-module-fixtures";

export type DeviceLifecycleTokenBootstrapIosLocalConfirmationUiSurfaceClass =
  | "TokenBootstrapChallengeReviewView"
  | "LocalAuthenticationController"
  | "TokenBootstrapExplicitApprovalSheet"
  | "TokenBootstrapSignedEnvelopePreviewViewModel"
  | "TokenBootstrapEncryptedDeliveryPreviewViewModel"
  | "TokenBootstrapRollbackController";

export interface DeviceLifecycleTokenBootstrapIosLocalConfirmationUiSurface {
  screenState: DeviceLifecycleTokenBootstrapNativeLocalConfirmationScreenState;
  iosClass: DeviceLifecycleTokenBootstrapIosLocalConfirmationUiSurfaceClass;
  sdkActions: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkAction[];
  localOnly: boolean;
}

export interface DeviceLifecycleTokenBootstrapIosLocalConfirmationUiModuleGuards {
  importsSharedSdkBoundary: boolean;
  usesIosScreenDeclaration: boolean;
  laContextRequired: boolean;
  keychainAccessControlRequired: boolean;
  secureEnclavePreferred: boolean;
  explicitApprovalRequired: boolean;
  noSubmitAction: boolean;
  noNetworkClient: boolean;
  noRepositoryWrites: boolean;
  noPlaintextTokenRender: boolean;
  noBackgroundSigning: boolean;
  rollbackAlwaysAvailable: boolean;
  telemetryRedacted: boolean;
}

export interface DeviceLifecycleTokenBootstrapIosLocalConfirmationUiModuleDeclaration {
  v: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_IOS_LOCAL_CONFIRMATION_UI_MODULE_VERSION;
  kind: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_IOS_LOCAL_CONFIRMATION_UI_MODULE_KIND | string;
  platform: "ios" | string;
  moduleName: "phantom-ios-token-bootstrap-local-confirmation-ui-module" | string;
  moduleKind: "swift-ios-stub" | string;
  currentServerState: "challenge_submit_public/disabled" | string;
  publicTokenIssuance: "disabled" | "enabled";
  networkAccess: "forbidden" | "allowed";
  productionMutation: "forbidden" | "allowed";
  persistentStorageWrites: "forbidden" | "allowed";
  requiredDependencyStatuses: {
    sdkBoundary: "native_local_confirmation_sdk_boundary_ready" | string;
    iosScreen: "ios_local_confirmation_screen_prototype_ready" | string;
  };
  sdkBoundary: DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundaryDeclaration;
  iosScreen: DeviceLifecycleTokenBootstrapIosLocalConfirmationScreenDeclaration;
  sourceFiles: readonly string[];
  uiSurfaces: readonly DeviceLifecycleTokenBootstrapIosLocalConfirmationUiSurface[];
  guards: DeviceLifecycleTokenBootstrapIosLocalConfirmationUiModuleGuards;
}

export type DeviceLifecycleTokenBootstrapIosLocalConfirmationUiModuleIssueStatus =
  | "ios_ui_module_version_mismatch"
  | "ios_ui_module_kind_mismatch"
  | "ios_platform_mismatch"
  | "ios_ui_module_name_mismatch"
  | "ios_ui_module_kind_value_mismatch"
  | "invalid_current_state"
  | "public_issuance_enabled"
  | "network_or_mutation_allowed"
  | "persistent_storage_write_allowed"
  | "native_local_confirmation_sdk_boundary_missing"
  | "native_local_confirmation_sdk_boundary_not_ready"
  | "ios_local_confirmation_screen_missing"
  | "ios_local_confirmation_screen_not_ready"
  | "sdk_boundary_mismatch"
  | "ios_screen_mismatch"
  | "source_file_missing"
  | "ui_surface_missing"
  | "ui_surface_mismatch"
  | "forbidden_sdk_action_present"
  | "runtime_guard_missing"
  | "source_missing"
  | "ios_module_marker_missing"
  | "ios_module_forbidden_marker"
  | "current_public_issuance_marker_forbidden"
  | "contract_marker_missing"
  | "operations_marker_missing"
  | "verify_preflight_missing"
  | "ci_preflight_missing"
  | "deploy_preflight_missing";

export type DeviceLifecycleTokenBootstrapIosLocalConfirmationUiModuleComponent =
  | "ios-ui-module"
  | "native-local-confirmation-sdk-boundary"
  | "ios-local-confirmation-screen"
  | "ios-ui-surface"
  | "ios-module-source"
  | "current-public-server"
  | "contract-document"
  | "operations-runbook"
  | "verify-script"
  | "ci-workflow"
  | "deploy-script";

export interface DeviceLifecycleTokenBootstrapIosLocalConfirmationUiModuleIssue {
  component: DeviceLifecycleTokenBootstrapIosLocalConfirmationUiModuleComponent;
  status: DeviceLifecycleTokenBootstrapIosLocalConfirmationUiModuleIssueStatus;
  detail: string;
  ref?: string;
}

export interface DeviceLifecycleTokenBootstrapIosLocalConfirmationUiModuleSourceSnapshot {
  current_public_server_source?: string;
  ios_module_source?: string;
  contract_document_source?: string;
  operations_runbook_source?: string;
  verify_script_source?: string;
  ci_workflow_source?: string;
  deploy_script_source?: string;
}

export interface DeviceLifecycleTokenBootstrapIosLocalConfirmationUiModuleInput {
  declaration: DeviceLifecycleTokenBootstrapIosLocalConfirmationUiModuleDeclaration;
  sources: DeviceLifecycleTokenBootstrapIosLocalConfirmationUiModuleSourceSnapshot;
  native_local_confirmation_sdk_boundary_evaluation?: DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundaryEvaluation;
  ios_local_confirmation_screen_evaluation?: DeviceLifecycleTokenBootstrapIosLocalConfirmationScreenEvaluation;
}

export type DeviceLifecycleTokenBootstrapIosLocalConfirmationUiModuleEvaluation =
  | {
      status: "ios_local_confirmation_ui_module_stub_ready";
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
      issues: DeviceLifecycleTokenBootstrapIosLocalConfirmationUiModuleIssue[];
    };

export interface DeviceLifecycleTokenBootstrapIosLocalConfirmationUiModuleNegativeFixtureCase {
  name: string;
  expected_issue_statuses: readonly DeviceLifecycleTokenBootstrapIosLocalConfirmationUiModuleIssueStatus[];
}

export interface DeviceLifecycleTokenBootstrapIosLocalConfirmationUiModuleFixtureSet {
  v: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_IOS_LOCAL_CONFIRMATION_UI_MODULE_VERSION;
  kind: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_IOS_LOCAL_CONFIRMATION_UI_MODULE_FIXTURE_KIND;
  required_native_local_confirmation_sdk_boundary_status: "native_local_confirmation_sdk_boundary_ready";
  required_ios_local_confirmation_screen_status: "ios_local_confirmation_screen_prototype_ready";
  required_source_files: readonly string[];
  required_ui_surfaces: readonly DeviceLifecycleTokenBootstrapIosLocalConfirmationUiSurface[];
  required_ios_module_markers: readonly string[];
  forbidden_ios_module_markers: readonly string[];
  forbidden_current_public_markers: readonly string[];
  required_contract_markers: readonly string[];
  required_operations_markers: readonly string[];
  negative_fixture_cases: readonly DeviceLifecycleTokenBootstrapIosLocalConfirmationUiModuleNegativeFixtureCase[];
}

const REQUIRED_SOURCE_FILES = [
  "native/ios/token-bootstrap/TokenBootstrapLocalConfirmationModule.swift",
  "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationUiModule.mjs",
  "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationSdkBoundary.mjs",
] as const;

const REQUIRED_UI_SURFACES = [
  {
    screenState: "challenge_context_review",
    iosClass: "TokenBootstrapChallengeReviewView",
    sdkActions: ["load_challenge_readonly", "reduce_screen_event"],
    localOnly: true,
  },
  {
    screenState: "platform_local_auth_prompt",
    iosClass: "LocalAuthenticationController",
    sdkActions: ["start_platform_local_auth", "reduce_screen_event"],
    localOnly: true,
  },
  {
    screenState: "explicit_approve_or_cancel",
    iosClass: "TokenBootstrapExplicitApprovalSheet",
    sdkActions: ["reduce_screen_event"],
    localOnly: true,
  },
  {
    screenState: "signed_envelope_ready_local_only",
    iosClass: "TokenBootstrapSignedEnvelopePreviewViewModel",
    sdkActions: ["build_signed_envelope_local_only", "reduce_sdk_event"],
    localOnly: true,
  },
  {
    screenState: "encrypted_delivery_preview",
    iosClass: "TokenBootstrapEncryptedDeliveryPreviewViewModel",
    sdkActions: ["prepare_encrypted_delivery_preview", "reduce_sdk_event"],
    localOnly: true,
  },
  {
    screenState: "rollback_to_disabled",
    iosClass: "TokenBootstrapRollbackController",
    sdkActions: ["rollback_to_disabled"],
    localOnly: true,
  },
] as const satisfies readonly DeviceLifecycleTokenBootstrapIosLocalConfirmationUiSurface[];

const FORBIDDEN_SDK_ACTIONS = [
  "issue_challenge",
  "submit_signed_envelope",
  "issue_lifecycle_token",
  "rotate_lifecycle_token",
  "persist_lifecycle_token",
  "network_request",
] as const;

const REQUIRED_IOS_MODULE_MARKERS = [
  "ios_local_confirmation_ui_module_stub",
  "TokenBootstrapLocalConfirmationModule",
  "NativeLocalConfirmationSdkBoundary",
  "TokenBootstrapChallengeReviewView",
  "LocalAuthenticationController",
  "LAContext",
  "SecAccessControl",
  "kSecAttrAccessibleWhenUnlockedThisDeviceOnly",
  "kSecAttrTokenIDSecureEnclave",
  "TokenBootstrapExplicitApprovalSheet",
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

const FORBIDDEN_IOS_MODULE_MARKERS = [
  "submitSignedEnvelope",
  "issueLifecycleToken",
  "rotateLifecycleToken",
  "persistLifecycleToken",
  "URLSession",
  "URLRequest",
  "Alamofire",
  "UserDefaults",
  "CoreData",
  "CloudKit",
  "NSUbiquitousKeyValueStore",
  "FileManager.default",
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
  "ios_local_confirmation_ui_module_stub",
  "iOS native local-confirmation UI module stub",
  "NativeLocalConfirmationSdkBoundary",
  "TokenBootstrapLocalConfirmationModule",
  "LocalAuthenticationController",
  "LAContext",
  "challenge_submit_public/disabled",
  "no network access",
  "no production mutation",
  "no public token issuance",
  "no submit action",
] as const;

const REQUIRED_OPERATIONS_MARKERS = [
  "ios_local_confirmation_ui_module_stub",
  "npm run check:token-bootstrap-ios-local-confirmation-ui-module",
  "CHECK_TOKEN_BOOTSTRAP_IOS_LOCAL_CONFIRMATION_UI_MODULE=0",
  "iOS native local-confirmation UI module stub",
  "challenge_submit_public/disabled",
] as const;

function issue(
  component: DeviceLifecycleTokenBootstrapIosLocalConfirmationUiModuleComponent,
  status: DeviceLifecycleTokenBootstrapIosLocalConfirmationUiModuleIssueStatus,
  detail: string,
  extras: Partial<Omit<DeviceLifecycleTokenBootstrapIosLocalConfirmationUiModuleIssue, "component" | "status" | "detail">> = {},
): DeviceLifecycleTokenBootstrapIosLocalConfirmationUiModuleIssue {
  return { component, status, detail, ...extras };
}

function requireSource(
  issues: DeviceLifecycleTokenBootstrapIosLocalConfirmationUiModuleIssue[],
  component: DeviceLifecycleTokenBootstrapIosLocalConfirmationUiModuleComponent,
  source: string | undefined,
): string | null {
  if (!source) {
    issues.push(issue(component, "source_missing", `${component} source is required for iOS local-confirmation UI module checks`));
    return null;
  }
  return source;
}

function evaluateDependencies(
  input: DeviceLifecycleTokenBootstrapIosLocalConfirmationUiModuleInput,
  issues: DeviceLifecycleTokenBootstrapIosLocalConfirmationUiModuleIssue[],
) {
  if (!input.native_local_confirmation_sdk_boundary_evaluation) {
    issues.push(issue(
      "native-local-confirmation-sdk-boundary",
      "native_local_confirmation_sdk_boundary_missing",
      "iOS UI module must depend on native local-confirmation SDK boundary readiness",
    ));
  } else if (input.native_local_confirmation_sdk_boundary_evaluation.status !== "native_local_confirmation_sdk_boundary_ready") {
    issues.push(issue(
      "native-local-confirmation-sdk-boundary",
      "native_local_confirmation_sdk_boundary_not_ready",
      "native local-confirmation SDK boundary must be ready before iOS UI module stubs are accepted",
    ));
  }

  if (!input.ios_local_confirmation_screen_evaluation) {
    issues.push(issue(
      "ios-local-confirmation-screen",
      "ios_local_confirmation_screen_missing",
      "iOS UI module must depend on iOS local-confirmation screen readiness",
    ));
  } else if (input.ios_local_confirmation_screen_evaluation.status !== "ios_local_confirmation_screen_prototype_ready") {
    issues.push(issue(
      "ios-local-confirmation-screen",
      "ios_local_confirmation_screen_not_ready",
      "iOS local-confirmation screen must be ready before iOS UI module stubs are accepted",
    ));
  }
}

function evaluateUiSurfaces(
  declaration: DeviceLifecycleTokenBootstrapIosLocalConfirmationUiModuleDeclaration,
  issues: DeviceLifecycleTokenBootstrapIosLocalConfirmationUiModuleIssue[],
) {
  for (const expected of REQUIRED_UI_SURFACES) {
    const actual = declaration.uiSurfaces.find((surface) => surface.iosClass === expected.iosClass);
    if (!actual) {
      issues.push(issue("ios-ui-surface", "ui_surface_missing", `iOS UI module is missing ${expected.iosClass}`, { ref: expected.iosClass }));
      continue;
    }
    if (
      actual.screenState !== expected.screenState ||
      actual.localOnly !== true ||
      JSON.stringify(actual.sdkActions) !== JSON.stringify(expected.sdkActions)
    ) {
      issues.push(issue("ios-ui-surface", "ui_surface_mismatch", `${expected.iosClass} does not match required local SDK binding`, { ref: expected.iosClass }));
    }
    for (const action of actual.sdkActions) {
      if ((FORBIDDEN_SDK_ACTIONS as readonly string[]).includes(action)) {
        issues.push(issue("ios-ui-surface", "forbidden_sdk_action_present", `${expected.iosClass} must not expose ${action}`, { ref: action }));
      }
    }
  }
}

function evaluateDeclaration(
  declaration: DeviceLifecycleTokenBootstrapIosLocalConfirmationUiModuleDeclaration,
  issues: DeviceLifecycleTokenBootstrapIosLocalConfirmationUiModuleIssue[],
) {
  if (declaration.v !== DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_IOS_LOCAL_CONFIRMATION_UI_MODULE_VERSION) {
    issues.push(issue("ios-ui-module", "ios_ui_module_version_mismatch", "iOS local-confirmation UI module version mismatch"));
  }
  if (declaration.kind !== DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_IOS_LOCAL_CONFIRMATION_UI_MODULE_KIND) {
    issues.push(issue("ios-ui-module", "ios_ui_module_kind_mismatch", "iOS local-confirmation UI module kind mismatch"));
  }
  if (declaration.platform !== "ios") {
    issues.push(issue("ios-ui-module", "ios_platform_mismatch", "iOS local-confirmation UI module must be scoped to ios"));
  }
  if (declaration.moduleName !== "phantom-ios-token-bootstrap-local-confirmation-ui-module") {
    issues.push(issue("ios-ui-module", "ios_ui_module_name_mismatch", "iOS local-confirmation UI module name mismatch"));
  }
  if (declaration.moduleKind !== "swift-ios-stub") {
    issues.push(issue("ios-ui-module", "ios_ui_module_kind_value_mismatch", "iOS local-confirmation UI module must remain a Swift iOS stub"));
  }
  if (declaration.currentServerState !== "challenge_submit_public/disabled") {
    issues.push(issue("ios-ui-module", "invalid_current_state", "iOS local-confirmation UI module must remain scoped to disabled public bootstrap state"));
  }
  if (declaration.publicTokenIssuance !== "disabled") {
    issues.push(issue("ios-ui-module", "public_issuance_enabled", "iOS local-confirmation UI module must not enable public token issuance"));
  }
  if (declaration.networkAccess !== "forbidden" || declaration.productionMutation !== "forbidden") {
    issues.push(issue("ios-ui-module", "network_or_mutation_allowed", "iOS local-confirmation UI module must not allow network access or production mutation"));
  }
  if (declaration.persistentStorageWrites !== "forbidden") {
    issues.push(issue("ios-ui-module", "persistent_storage_write_allowed", "iOS local-confirmation UI module must not write persistent iOS storage"));
  }
  if (JSON.stringify(declaration.sdkBoundary) !== JSON.stringify(createDeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundaryDeclaration())) {
    issues.push(issue("ios-ui-module", "sdk_boundary_mismatch", "iOS local-confirmation UI module must consume the checked shared SDK boundary"));
  }
  if (JSON.stringify(declaration.iosScreen) !== JSON.stringify(createDeviceLifecycleTokenBootstrapIosLocalConfirmationScreenDeclaration())) {
    issues.push(issue("ios-ui-module", "ios_screen_mismatch", "iOS local-confirmation UI module must consume the checked iOS screen declaration"));
  }

  for (const sourceFile of REQUIRED_SOURCE_FILES) {
    if (!declaration.sourceFiles.includes(sourceFile)) {
      issues.push(issue("ios-ui-module", "source_file_missing", `iOS local-confirmation UI module must reference ${sourceFile}`, { ref: sourceFile }));
    }
  }

  const guards = declaration.guards;
  if (
    !guards?.importsSharedSdkBoundary ||
    !guards.usesIosScreenDeclaration ||
    !guards.laContextRequired ||
    !guards.keychainAccessControlRequired ||
    !guards.secureEnclavePreferred ||
    !guards.explicitApprovalRequired ||
    !guards.noSubmitAction ||
    !guards.noNetworkClient ||
    !guards.noRepositoryWrites ||
    !guards.noPlaintextTokenRender ||
    !guards.noBackgroundSigning ||
    !guards.rollbackAlwaysAvailable ||
    !guards.telemetryRedacted
  ) {
    issues.push(issue("ios-ui-module", "runtime_guard_missing", "iOS local-confirmation UI module guards must all be true"));
  }

  evaluateUiSurfaces(declaration, issues);
}

function evaluateSources(
  sources: DeviceLifecycleTokenBootstrapIosLocalConfirmationUiModuleSourceSnapshot,
  issues: DeviceLifecycleTokenBootstrapIosLocalConfirmationUiModuleIssue[],
) {
  const iosModuleSource = requireSource(issues, "ios-module-source", sources.ios_module_source);
  if (iosModuleSource) {
    for (const marker of REQUIRED_IOS_MODULE_MARKERS) {
      if (!iosModuleSource.includes(marker)) {
        issues.push(issue("ios-module-source", "ios_module_marker_missing", `iOS module source must include ${marker}`, { ref: marker }));
      }
    }
    for (const marker of FORBIDDEN_IOS_MODULE_MARKERS) {
      if (iosModuleSource.includes(marker)) {
        issues.push(issue("ios-module-source", "ios_module_forbidden_marker", `iOS module source must not include ${marker}`, { ref: marker }));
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
  if (verifySource && !verifySource.includes('["run", "check:token-bootstrap-ios-local-confirmation-ui-module"]')) {
    issues.push(issue("verify-script", "verify_preflight_missing", "full verify must run token-bootstrap iOS local-confirmation UI module preflight"));
  }

  const ciSource = requireSource(issues, "ci-workflow", sources.ci_workflow_source);
  if (ciSource) {
    if (!ciSource.includes("Run token bootstrap ios-local-confirmation-ui-module preflight")) {
      issues.push(issue("ci-workflow", "ci_preflight_missing", "CI must expose token-bootstrap ios-local-confirmation-ui-module as a named preflight"));
    }
    if (!ciSource.includes("npm run check:token-bootstrap-ios-local-confirmation-ui-module")) {
      issues.push(issue("ci-workflow", "ci_preflight_missing", "CI must run token-bootstrap iOS local-confirmation UI module preflight"));
    }
  }

  const deploySource = requireSource(issues, "deploy-script", sources.deploy_script_source);
  if (deploySource) {
    if (!deploySource.includes("CHECK_TOKEN_BOOTSTRAP_IOS_LOCAL_CONFIRMATION_UI_MODULE")) {
      issues.push(issue("deploy-script", "deploy_preflight_missing", "deploy script must expose iOS local-confirmation UI module emergency override"));
    }
    if (!deploySource.includes("npm run check:token-bootstrap-ios-local-confirmation-ui-module")) {
      issues.push(issue("deploy-script", "deploy_preflight_missing", "deploy script must run token-bootstrap iOS local-confirmation UI module preflight"));
    }
  }
}

export function createDeviceLifecycleTokenBootstrapIosLocalConfirmationUiModuleDeclaration():
  DeviceLifecycleTokenBootstrapIosLocalConfirmationUiModuleDeclaration {
  return {
    v: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_IOS_LOCAL_CONFIRMATION_UI_MODULE_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_IOS_LOCAL_CONFIRMATION_UI_MODULE_KIND,
    platform: "ios",
    moduleName: "phantom-ios-token-bootstrap-local-confirmation-ui-module",
    moduleKind: "swift-ios-stub",
    currentServerState: "challenge_submit_public/disabled",
    publicTokenIssuance: "disabled",
    networkAccess: "forbidden",
    productionMutation: "forbidden",
    persistentStorageWrites: "forbidden",
    requiredDependencyStatuses: {
      sdkBoundary: "native_local_confirmation_sdk_boundary_ready",
      iosScreen: "ios_local_confirmation_screen_prototype_ready",
    },
    sdkBoundary: createDeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundaryDeclaration(),
    iosScreen: createDeviceLifecycleTokenBootstrapIosLocalConfirmationScreenDeclaration(),
    sourceFiles: REQUIRED_SOURCE_FILES,
    uiSurfaces: REQUIRED_UI_SURFACES,
    guards: {
      importsSharedSdkBoundary: true,
      usesIosScreenDeclaration: true,
      laContextRequired: true,
      keychainAccessControlRequired: true,
      secureEnclavePreferred: true,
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

export function createDeviceLifecycleTokenBootstrapIosLocalConfirmationUiModuleFixtureSet():
  DeviceLifecycleTokenBootstrapIosLocalConfirmationUiModuleFixtureSet {
  return {
    v: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_IOS_LOCAL_CONFIRMATION_UI_MODULE_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_IOS_LOCAL_CONFIRMATION_UI_MODULE_FIXTURE_KIND,
    required_native_local_confirmation_sdk_boundary_status: "native_local_confirmation_sdk_boundary_ready",
    required_ios_local_confirmation_screen_status: "ios_local_confirmation_screen_prototype_ready",
    required_source_files: REQUIRED_SOURCE_FILES,
    required_ui_surfaces: REQUIRED_UI_SURFACES,
    required_ios_module_markers: REQUIRED_IOS_MODULE_MARKERS,
    forbidden_ios_module_markers: FORBIDDEN_IOS_MODULE_MARKERS,
    forbidden_current_public_markers: FORBIDDEN_CURRENT_PUBLIC_MARKERS,
    required_contract_markers: REQUIRED_CONTRACT_MARKERS,
    required_operations_markers: REQUIRED_OPERATIONS_MARKERS,
    negative_fixture_cases: [
      {
        name: "sdk-boundary-not-ready",
        expected_issue_statuses: ["native_local_confirmation_sdk_boundary_not_ready"],
      },
      {
        name: "ios-screen-not-ready",
        expected_issue_statuses: ["ios_local_confirmation_screen_not_ready"],
      },
      {
        name: "missing-local-auth-controller",
        expected_issue_statuses: ["ui_surface_missing"],
      },
      {
        name: "forbidden-submit-sdk-action",
        expected_issue_statuses: ["forbidden_sdk_action_present"],
      },
      {
        name: "missing-swift-marker",
        expected_issue_statuses: ["ios_module_marker_missing"],
      },
      {
        name: "forbidden-swift-network-client",
        expected_issue_statuses: ["ios_module_forbidden_marker"],
      },
      {
        name: "current-public-runtime-marker",
        expected_issue_statuses: ["current_public_issuance_marker_forbidden"],
      },
    ],
  };
}

export function evaluateDeviceLifecycleTokenBootstrapIosLocalConfirmationUiModule(
  input: DeviceLifecycleTokenBootstrapIosLocalConfirmationUiModuleInput,
): DeviceLifecycleTokenBootstrapIosLocalConfirmationUiModuleEvaluation {
  const issues: DeviceLifecycleTokenBootstrapIosLocalConfirmationUiModuleIssue[] = [];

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
    status: "ios_local_confirmation_ui_module_stub_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  };
}
