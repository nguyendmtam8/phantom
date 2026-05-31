import {
  createDeviceLifecycleTokenBootstrapDesktopLocalConfirmationScreenDeclaration,
  type DeviceLifecycleTokenBootstrapDesktopLocalConfirmationScreenDeclaration,
  type DeviceLifecycleTokenBootstrapDesktopLocalConfirmationScreenEvaluation,
} from "./deviceLifecycleTokenBootstrapDesktopLocalConfirmationScreen.js";
import {
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundaryDeclaration,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkAction,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundaryDeclaration,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundaryEvaluation,
} from "./deviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundary.js";
import type {
  DeviceLifecycleTokenBootstrapNativeLocalConfirmationScreenState,
} from "./deviceLifecycleTokenBootstrapNativeLocalConfirmationPrototype.js";

export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_DESKTOP_LOCAL_CONFIRMATION_UI_MODULE_VERSION = 1;
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_DESKTOP_LOCAL_CONFIRMATION_UI_MODULE_KIND =
  "device-lifecycle-token-bootstrap-desktop-local-confirmation-ui-module";
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_DESKTOP_LOCAL_CONFIRMATION_UI_MODULE_FIXTURE_KIND =
  "device-lifecycle-token-bootstrap-desktop-local-confirmation-ui-module-fixtures";

export type DeviceLifecycleTokenBootstrapDesktopLocalConfirmationUiSurfaceClass =
  | "TokenBootstrapChallengeReviewWindow"
  | "DesktopLocalAuthPrompt"
  | "TokenBootstrapExplicitApprovalDialog"
  | "TokenBootstrapSignedEnvelopePreviewViewModel"
  | "TokenBootstrapEncryptedDeliveryPreviewViewModel"
  | "TokenBootstrapRollbackController";

export interface DeviceLifecycleTokenBootstrapDesktopLocalConfirmationUiSurface {
  screenState: DeviceLifecycleTokenBootstrapNativeLocalConfirmationScreenState;
  desktopClass: DeviceLifecycleTokenBootstrapDesktopLocalConfirmationUiSurfaceClass;
  sdkActions: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkAction[];
  localOnly: boolean;
}

export interface DeviceLifecycleTokenBootstrapDesktopLocalConfirmationUiModuleGuards {
  importsSharedSdkBoundary: boolean;
  usesDesktopScreenDeclaration: boolean;
  desktopLocalAuthRequired: boolean;
  osCredentialVaultRequired: boolean;
  windowsHelloSupported: boolean;
  macosLocalAuthenticationSupported: boolean;
  linuxExplicitConfirmationSupported: boolean;
  explicitApprovalRequired: boolean;
  noSubmitAction: boolean;
  noNetworkClient: boolean;
  noRepositoryWrites: boolean;
  noPlaintextTokenRender: boolean;
  noBackgroundSigning: boolean;
  rollbackAlwaysAvailable: boolean;
  telemetryRedacted: boolean;
}

export interface DeviceLifecycleTokenBootstrapDesktopLocalConfirmationUiModuleDeclaration {
  v: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_DESKTOP_LOCAL_CONFIRMATION_UI_MODULE_VERSION;
  kind: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_DESKTOP_LOCAL_CONFIRMATION_UI_MODULE_KIND | string;
  platform: "desktop" | string;
  moduleName: "phantom-desktop-token-bootstrap-local-confirmation-ui-module" | string;
  moduleKind: "typescript-desktop-stub" | string;
  currentServerState: "challenge_submit_public/disabled" | string;
  publicTokenIssuance: "disabled" | "enabled";
  networkAccess: "forbidden" | "allowed";
  productionMutation: "forbidden" | "allowed";
  persistentStorageWrites: "forbidden" | "allowed";
  requiredDependencyStatuses: {
    sdkBoundary: "native_local_confirmation_sdk_boundary_ready" | string;
    desktopScreen: "desktop_local_confirmation_screen_prototype_ready" | string;
  };
  sdkBoundary: DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundaryDeclaration;
  desktopScreen: DeviceLifecycleTokenBootstrapDesktopLocalConfirmationScreenDeclaration;
  sourceFiles: readonly string[];
  uiSurfaces: readonly DeviceLifecycleTokenBootstrapDesktopLocalConfirmationUiSurface[];
  guards: DeviceLifecycleTokenBootstrapDesktopLocalConfirmationUiModuleGuards;
}

export type DeviceLifecycleTokenBootstrapDesktopLocalConfirmationUiModuleIssueStatus =
  | "desktop_ui_module_version_mismatch"
  | "desktop_ui_module_kind_mismatch"
  | "desktop_platform_mismatch"
  | "desktop_ui_module_name_mismatch"
  | "desktop_ui_module_kind_value_mismatch"
  | "invalid_current_state"
  | "public_issuance_enabled"
  | "network_or_mutation_allowed"
  | "persistent_storage_write_allowed"
  | "native_local_confirmation_sdk_boundary_missing"
  | "native_local_confirmation_sdk_boundary_not_ready"
  | "desktop_local_confirmation_screen_missing"
  | "desktop_local_confirmation_screen_not_ready"
  | "sdk_boundary_mismatch"
  | "desktop_screen_mismatch"
  | "source_file_missing"
  | "ui_surface_missing"
  | "ui_surface_mismatch"
  | "forbidden_sdk_action_present"
  | "runtime_guard_missing"
  | "source_missing"
  | "desktop_module_marker_missing"
  | "desktop_module_forbidden_marker"
  | "current_public_issuance_marker_forbidden"
  | "contract_marker_missing"
  | "operations_marker_missing"
  | "verify_preflight_missing"
  | "ci_preflight_missing"
  | "deploy_preflight_missing";

export type DeviceLifecycleTokenBootstrapDesktopLocalConfirmationUiModuleComponent =
  | "desktop-ui-module"
  | "native-local-confirmation-sdk-boundary"
  | "desktop-local-confirmation-screen"
  | "desktop-ui-surface"
  | "desktop-module-source"
  | "current-public-server"
  | "contract-document"
  | "operations-runbook"
  | "verify-script"
  | "ci-workflow"
  | "deploy-script";

export interface DeviceLifecycleTokenBootstrapDesktopLocalConfirmationUiModuleIssue {
  component: DeviceLifecycleTokenBootstrapDesktopLocalConfirmationUiModuleComponent;
  status: DeviceLifecycleTokenBootstrapDesktopLocalConfirmationUiModuleIssueStatus;
  detail: string;
  ref?: string;
}

export interface DeviceLifecycleTokenBootstrapDesktopLocalConfirmationUiModuleSourceSnapshot {
  current_public_server_source?: string;
  desktop_module_source?: string;
  contract_document_source?: string;
  operations_runbook_source?: string;
  verify_script_source?: string;
  ci_workflow_source?: string;
  deploy_script_source?: string;
}

export interface DeviceLifecycleTokenBootstrapDesktopLocalConfirmationUiModuleInput {
  declaration: DeviceLifecycleTokenBootstrapDesktopLocalConfirmationUiModuleDeclaration;
  sources: DeviceLifecycleTokenBootstrapDesktopLocalConfirmationUiModuleSourceSnapshot;
  native_local_confirmation_sdk_boundary_evaluation?: DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundaryEvaluation;
  desktop_local_confirmation_screen_evaluation?: DeviceLifecycleTokenBootstrapDesktopLocalConfirmationScreenEvaluation;
}

export type DeviceLifecycleTokenBootstrapDesktopLocalConfirmationUiModuleEvaluation =
  | {
      status: "desktop_local_confirmation_ui_module_stub_ready";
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
      issues: DeviceLifecycleTokenBootstrapDesktopLocalConfirmationUiModuleIssue[];
    };

export interface DeviceLifecycleTokenBootstrapDesktopLocalConfirmationUiModuleNegativeFixtureCase {
  name: string;
  expected_issue_statuses: readonly DeviceLifecycleTokenBootstrapDesktopLocalConfirmationUiModuleIssueStatus[];
}

export interface DeviceLifecycleTokenBootstrapDesktopLocalConfirmationUiModuleFixtureSet {
  v: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_DESKTOP_LOCAL_CONFIRMATION_UI_MODULE_VERSION;
  kind: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_DESKTOP_LOCAL_CONFIRMATION_UI_MODULE_FIXTURE_KIND;
  required_native_local_confirmation_sdk_boundary_status: "native_local_confirmation_sdk_boundary_ready";
  required_desktop_local_confirmation_screen_status: "desktop_local_confirmation_screen_prototype_ready";
  required_source_files: readonly string[];
  required_ui_surfaces: readonly DeviceLifecycleTokenBootstrapDesktopLocalConfirmationUiSurface[];
  required_desktop_module_markers: readonly string[];
  forbidden_desktop_module_markers: readonly string[];
  forbidden_current_public_markers: readonly string[];
  required_contract_markers: readonly string[];
  required_operations_markers: readonly string[];
  negative_fixture_cases: readonly DeviceLifecycleTokenBootstrapDesktopLocalConfirmationUiModuleNegativeFixtureCase[];
}

const REQUIRED_SOURCE_FILES = [
  "native/desktop/token-bootstrap/TokenBootstrapLocalConfirmationModule.ts",
  "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationUiModule.mjs",
  "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationSdkBoundary.mjs",
] as const;

const REQUIRED_UI_SURFACES = [
  {
    screenState: "challenge_context_review",
    desktopClass: "TokenBootstrapChallengeReviewWindow",
    sdkActions: ["load_challenge_readonly", "reduce_screen_event"],
    localOnly: true,
  },
  {
    screenState: "platform_local_auth_prompt",
    desktopClass: "DesktopLocalAuthPrompt",
    sdkActions: ["start_platform_local_auth", "reduce_screen_event"],
    localOnly: true,
  },
  {
    screenState: "explicit_approve_or_cancel",
    desktopClass: "TokenBootstrapExplicitApprovalDialog",
    sdkActions: ["reduce_screen_event"],
    localOnly: true,
  },
  {
    screenState: "signed_envelope_ready_local_only",
    desktopClass: "TokenBootstrapSignedEnvelopePreviewViewModel",
    sdkActions: ["build_signed_envelope_local_only", "reduce_sdk_event"],
    localOnly: true,
  },
  {
    screenState: "encrypted_delivery_preview",
    desktopClass: "TokenBootstrapEncryptedDeliveryPreviewViewModel",
    sdkActions: ["prepare_encrypted_delivery_preview", "reduce_sdk_event"],
    localOnly: true,
  },
  {
    screenState: "rollback_to_disabled",
    desktopClass: "TokenBootstrapRollbackController",
    sdkActions: ["rollback_to_disabled"],
    localOnly: true,
  },
] as const satisfies readonly DeviceLifecycleTokenBootstrapDesktopLocalConfirmationUiSurface[];

const FORBIDDEN_SDK_ACTIONS = [
  "issue_challenge",
  "submit_signed_envelope",
  "issue_lifecycle_token",
  "rotate_lifecycle_token",
  "persist_lifecycle_token",
  "network_request",
] as const;

const REQUIRED_DESKTOP_MODULE_MARKERS = [
  "desktop_local_confirmation_ui_module_stub",
  "TokenBootstrapLocalConfirmationModule",
  "NativeLocalConfirmationSdkBoundary",
  "TokenBootstrapChallengeReviewWindow",
  "DesktopLocalAuthPrompt",
  "WindowsHelloController",
  "MacosLocalAuthenticationController",
  "LinuxExplicitLocalConfirmationController",
  "OsCredentialVaultBinding",
  "TokenBootstrapExplicitApprovalDialog",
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

const FORBIDDEN_DESKTOP_MODULE_MARKERS = [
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
  "desktop_local_confirmation_ui_module_stub",
  "Desktop native local-confirmation UI module stub",
  "NativeLocalConfirmationSdkBoundary",
  "TokenBootstrapLocalConfirmationModule",
  "DesktopLocalAuthPrompt",
  "WindowsHelloController",
  "MacosLocalAuthenticationController",
  "LinuxExplicitLocalConfirmationController",
  "challenge_submit_public/disabled",
  "no network access",
  "no production mutation",
  "no public token issuance",
  "no submit action",
] as const;

const REQUIRED_OPERATIONS_MARKERS = [
  "desktop_local_confirmation_ui_module_stub",
  "npm run check:token-bootstrap-desktop-local-confirmation-ui-module",
  "CHECK_TOKEN_BOOTSTRAP_DESKTOP_LOCAL_CONFIRMATION_UI_MODULE=0",
  "Desktop native local-confirmation UI module stub",
  "challenge_submit_public/disabled",
] as const;

function issue(
  component: DeviceLifecycleTokenBootstrapDesktopLocalConfirmationUiModuleComponent,
  status: DeviceLifecycleTokenBootstrapDesktopLocalConfirmationUiModuleIssueStatus,
  detail: string,
  extras: Partial<Omit<DeviceLifecycleTokenBootstrapDesktopLocalConfirmationUiModuleIssue, "component" | "status" | "detail">> = {},
): DeviceLifecycleTokenBootstrapDesktopLocalConfirmationUiModuleIssue {
  return { component, status, detail, ...extras };
}

function requireSource(
  issues: DeviceLifecycleTokenBootstrapDesktopLocalConfirmationUiModuleIssue[],
  component: DeviceLifecycleTokenBootstrapDesktopLocalConfirmationUiModuleComponent,
  source: string | undefined,
): string | null {
  if (!source) {
    issues.push(issue(component, "source_missing", `${component} source is required for desktop local-confirmation UI module checks`));
    return null;
  }
  return source;
}

function evaluateDependencies(
  input: DeviceLifecycleTokenBootstrapDesktopLocalConfirmationUiModuleInput,
  issues: DeviceLifecycleTokenBootstrapDesktopLocalConfirmationUiModuleIssue[],
) {
  if (!input.native_local_confirmation_sdk_boundary_evaluation) {
    issues.push(issue(
      "native-local-confirmation-sdk-boundary",
      "native_local_confirmation_sdk_boundary_missing",
      "Desktop UI module must depend on native local-confirmation SDK boundary readiness",
    ));
  } else if (input.native_local_confirmation_sdk_boundary_evaluation.status !== "native_local_confirmation_sdk_boundary_ready") {
    issues.push(issue(
      "native-local-confirmation-sdk-boundary",
      "native_local_confirmation_sdk_boundary_not_ready",
      "native local-confirmation SDK boundary must be ready before desktop UI module stubs are accepted",
    ));
  }

  if (!input.desktop_local_confirmation_screen_evaluation) {
    issues.push(issue(
      "desktop-local-confirmation-screen",
      "desktop_local_confirmation_screen_missing",
      "Desktop UI module must depend on desktop local-confirmation screen readiness",
    ));
  } else if (input.desktop_local_confirmation_screen_evaluation.status !== "desktop_local_confirmation_screen_prototype_ready") {
    issues.push(issue(
      "desktop-local-confirmation-screen",
      "desktop_local_confirmation_screen_not_ready",
      "Desktop local-confirmation screen must be ready before desktop UI module stubs are accepted",
    ));
  }
}

function evaluateUiSurfaces(
  declaration: DeviceLifecycleTokenBootstrapDesktopLocalConfirmationUiModuleDeclaration,
  issues: DeviceLifecycleTokenBootstrapDesktopLocalConfirmationUiModuleIssue[],
) {
  for (const expected of REQUIRED_UI_SURFACES) {
    const actual = declaration.uiSurfaces.find((surface) => surface.desktopClass === expected.desktopClass);
    if (!actual) {
      issues.push(issue("desktop-ui-surface", "ui_surface_missing", `Desktop UI module is missing ${expected.desktopClass}`, { ref: expected.desktopClass }));
      continue;
    }
    if (
      actual.screenState !== expected.screenState ||
      actual.localOnly !== true ||
      JSON.stringify(actual.sdkActions) !== JSON.stringify(expected.sdkActions)
    ) {
      issues.push(issue("desktop-ui-surface", "ui_surface_mismatch", `${expected.desktopClass} does not match required local SDK binding`, { ref: expected.desktopClass }));
    }
    for (const action of actual.sdkActions) {
      if ((FORBIDDEN_SDK_ACTIONS as readonly string[]).includes(action)) {
        issues.push(issue("desktop-ui-surface", "forbidden_sdk_action_present", `${expected.desktopClass} must not expose ${action}`, { ref: action }));
      }
    }
  }
}

function evaluateDeclaration(
  declaration: DeviceLifecycleTokenBootstrapDesktopLocalConfirmationUiModuleDeclaration,
  issues: DeviceLifecycleTokenBootstrapDesktopLocalConfirmationUiModuleIssue[],
) {
  if (declaration.v !== DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_DESKTOP_LOCAL_CONFIRMATION_UI_MODULE_VERSION) {
    issues.push(issue("desktop-ui-module", "desktop_ui_module_version_mismatch", "Desktop local-confirmation UI module version mismatch"));
  }
  if (declaration.kind !== DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_DESKTOP_LOCAL_CONFIRMATION_UI_MODULE_KIND) {
    issues.push(issue("desktop-ui-module", "desktop_ui_module_kind_mismatch", "Desktop local-confirmation UI module kind mismatch"));
  }
  if (declaration.platform !== "desktop") {
    issues.push(issue("desktop-ui-module", "desktop_platform_mismatch", "Desktop local-confirmation UI module must be scoped to desktop"));
  }
  if (declaration.moduleName !== "phantom-desktop-token-bootstrap-local-confirmation-ui-module") {
    issues.push(issue("desktop-ui-module", "desktop_ui_module_name_mismatch", "Desktop local-confirmation UI module name mismatch"));
  }
  if (declaration.moduleKind !== "typescript-desktop-stub") {
    issues.push(issue("desktop-ui-module", "desktop_ui_module_kind_value_mismatch", "Desktop local-confirmation UI module must remain a TypeScript desktop stub"));
  }
  if (declaration.currentServerState !== "challenge_submit_public/disabled") {
    issues.push(issue("desktop-ui-module", "invalid_current_state", "Desktop local-confirmation UI module must remain scoped to disabled public bootstrap state"));
  }
  if (declaration.publicTokenIssuance !== "disabled") {
    issues.push(issue("desktop-ui-module", "public_issuance_enabled", "Desktop local-confirmation UI module must not enable public token issuance"));
  }
  if (declaration.networkAccess !== "forbidden" || declaration.productionMutation !== "forbidden") {
    issues.push(issue("desktop-ui-module", "network_or_mutation_allowed", "Desktop local-confirmation UI module must not allow network access or production mutation"));
  }
  if (declaration.persistentStorageWrites !== "forbidden") {
    issues.push(issue("desktop-ui-module", "persistent_storage_write_allowed", "Desktop local-confirmation UI module must not write persistent desktop storage"));
  }
  if (JSON.stringify(declaration.sdkBoundary) !== JSON.stringify(createDeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundaryDeclaration())) {
    issues.push(issue("desktop-ui-module", "sdk_boundary_mismatch", "Desktop local-confirmation UI module must consume the checked shared SDK boundary"));
  }
  if (JSON.stringify(declaration.desktopScreen) !== JSON.stringify(createDeviceLifecycleTokenBootstrapDesktopLocalConfirmationScreenDeclaration())) {
    issues.push(issue("desktop-ui-module", "desktop_screen_mismatch", "Desktop local-confirmation UI module must consume the checked desktop screen declaration"));
  }

  for (const sourceFile of REQUIRED_SOURCE_FILES) {
    if (!declaration.sourceFiles.includes(sourceFile)) {
      issues.push(issue("desktop-ui-module", "source_file_missing", `Desktop local-confirmation UI module must reference ${sourceFile}`, { ref: sourceFile }));
    }
  }

  const guards = declaration.guards;
  if (
    !guards?.importsSharedSdkBoundary ||
    !guards.usesDesktopScreenDeclaration ||
    !guards.desktopLocalAuthRequired ||
    !guards.osCredentialVaultRequired ||
    !guards.windowsHelloSupported ||
    !guards.macosLocalAuthenticationSupported ||
    !guards.linuxExplicitConfirmationSupported ||
    !guards.explicitApprovalRequired ||
    !guards.noSubmitAction ||
    !guards.noNetworkClient ||
    !guards.noRepositoryWrites ||
    !guards.noPlaintextTokenRender ||
    !guards.noBackgroundSigning ||
    !guards.rollbackAlwaysAvailable ||
    !guards.telemetryRedacted
  ) {
    issues.push(issue("desktop-ui-module", "runtime_guard_missing", "Desktop local-confirmation UI module guards must all be true"));
  }

  evaluateUiSurfaces(declaration, issues);
}

function evaluateSources(
  sources: DeviceLifecycleTokenBootstrapDesktopLocalConfirmationUiModuleSourceSnapshot,
  issues: DeviceLifecycleTokenBootstrapDesktopLocalConfirmationUiModuleIssue[],
) {
  const desktopModuleSource = requireSource(issues, "desktop-module-source", sources.desktop_module_source);
  if (desktopModuleSource) {
    for (const marker of REQUIRED_DESKTOP_MODULE_MARKERS) {
      if (!desktopModuleSource.includes(marker)) {
        issues.push(issue("desktop-module-source", "desktop_module_marker_missing", `Desktop module source must include ${marker}`, { ref: marker }));
      }
    }
    for (const marker of FORBIDDEN_DESKTOP_MODULE_MARKERS) {
      if (desktopModuleSource.includes(marker)) {
        issues.push(issue("desktop-module-source", "desktop_module_forbidden_marker", `Desktop module source must not include ${marker}`, { ref: marker }));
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
  if (verifySource && !verifySource.includes('["run", "check:token-bootstrap-desktop-local-confirmation-ui-module"]')) {
    issues.push(issue("verify-script", "verify_preflight_missing", "full verify must run token-bootstrap desktop local-confirmation UI module preflight"));
  }

  const ciSource = requireSource(issues, "ci-workflow", sources.ci_workflow_source);
  if (ciSource) {
    if (!ciSource.includes("Run token bootstrap desktop-local-confirmation-ui-module preflight")) {
      issues.push(issue("ci-workflow", "ci_preflight_missing", "CI must expose token-bootstrap desktop-local-confirmation-ui-module as a named preflight"));
    }
    if (!ciSource.includes("npm run check:token-bootstrap-desktop-local-confirmation-ui-module")) {
      issues.push(issue("ci-workflow", "ci_preflight_missing", "CI must run token-bootstrap desktop local-confirmation UI module preflight"));
    }
  }

  const deploySource = requireSource(issues, "deploy-script", sources.deploy_script_source);
  if (deploySource) {
    if (!deploySource.includes("CHECK_TOKEN_BOOTSTRAP_DESKTOP_LOCAL_CONFIRMATION_UI_MODULE")) {
      issues.push(issue("deploy-script", "deploy_preflight_missing", "deploy script must expose desktop local-confirmation UI module emergency override"));
    }
    if (!deploySource.includes("npm run check:token-bootstrap-desktop-local-confirmation-ui-module")) {
      issues.push(issue("deploy-script", "deploy_preflight_missing", "deploy script must run token-bootstrap desktop local-confirmation UI module preflight"));
    }
  }
}

export function createDeviceLifecycleTokenBootstrapDesktopLocalConfirmationUiModuleDeclaration():
  DeviceLifecycleTokenBootstrapDesktopLocalConfirmationUiModuleDeclaration {
  return {
    v: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_DESKTOP_LOCAL_CONFIRMATION_UI_MODULE_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_DESKTOP_LOCAL_CONFIRMATION_UI_MODULE_KIND,
    platform: "desktop",
    moduleName: "phantom-desktop-token-bootstrap-local-confirmation-ui-module",
    moduleKind: "typescript-desktop-stub",
    currentServerState: "challenge_submit_public/disabled",
    publicTokenIssuance: "disabled",
    networkAccess: "forbidden",
    productionMutation: "forbidden",
    persistentStorageWrites: "forbidden",
    requiredDependencyStatuses: {
      sdkBoundary: "native_local_confirmation_sdk_boundary_ready",
      desktopScreen: "desktop_local_confirmation_screen_prototype_ready",
    },
    sdkBoundary: createDeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkBoundaryDeclaration(),
    desktopScreen: createDeviceLifecycleTokenBootstrapDesktopLocalConfirmationScreenDeclaration(),
    sourceFiles: REQUIRED_SOURCE_FILES,
    uiSurfaces: REQUIRED_UI_SURFACES,
    guards: {
      importsSharedSdkBoundary: true,
      usesDesktopScreenDeclaration: true,
      desktopLocalAuthRequired: true,
      osCredentialVaultRequired: true,
      windowsHelloSupported: true,
      macosLocalAuthenticationSupported: true,
      linuxExplicitConfirmationSupported: true,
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

export function createDeviceLifecycleTokenBootstrapDesktopLocalConfirmationUiModuleFixtureSet():
  DeviceLifecycleTokenBootstrapDesktopLocalConfirmationUiModuleFixtureSet {
  return {
    v: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_DESKTOP_LOCAL_CONFIRMATION_UI_MODULE_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_DESKTOP_LOCAL_CONFIRMATION_UI_MODULE_FIXTURE_KIND,
    required_native_local_confirmation_sdk_boundary_status: "native_local_confirmation_sdk_boundary_ready",
    required_desktop_local_confirmation_screen_status: "desktop_local_confirmation_screen_prototype_ready",
    required_source_files: REQUIRED_SOURCE_FILES,
    required_ui_surfaces: REQUIRED_UI_SURFACES,
    required_desktop_module_markers: REQUIRED_DESKTOP_MODULE_MARKERS,
    forbidden_desktop_module_markers: FORBIDDEN_DESKTOP_MODULE_MARKERS,
    forbidden_current_public_markers: FORBIDDEN_CURRENT_PUBLIC_MARKERS,
    required_contract_markers: REQUIRED_CONTRACT_MARKERS,
    required_operations_markers: REQUIRED_OPERATIONS_MARKERS,
    negative_fixture_cases: [
      {
        name: "sdk-boundary-not-ready",
        expected_issue_statuses: ["native_local_confirmation_sdk_boundary_not_ready"],
      },
      {
        name: "desktop-screen-not-ready",
        expected_issue_statuses: ["desktop_local_confirmation_screen_not_ready"],
      },
      {
        name: "missing-desktop-local-auth-prompt",
        expected_issue_statuses: ["ui_surface_missing"],
      },
      {
        name: "forbidden-submit-sdk-action",
        expected_issue_statuses: ["forbidden_sdk_action_present"],
      },
      {
        name: "missing-typescript-marker",
        expected_issue_statuses: ["desktop_module_marker_missing"],
      },
      {
        name: "forbidden-typescript-network-client",
        expected_issue_statuses: ["desktop_module_forbidden_marker"],
      },
      {
        name: "current-public-runtime-marker",
        expected_issue_statuses: ["current_public_issuance_marker_forbidden"],
      },
    ],
  };
}

export function evaluateDeviceLifecycleTokenBootstrapDesktopLocalConfirmationUiModule(
  input: DeviceLifecycleTokenBootstrapDesktopLocalConfirmationUiModuleInput,
): DeviceLifecycleTokenBootstrapDesktopLocalConfirmationUiModuleEvaluation {
  const issues: DeviceLifecycleTokenBootstrapDesktopLocalConfirmationUiModuleIssue[] = [];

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
    status: "desktop_local_confirmation_ui_module_stub_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  };
}
