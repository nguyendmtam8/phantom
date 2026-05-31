import {
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationReducerHarnessDeclaration,
  runDeviceLifecycleTokenBootstrapNativeLocalConfirmationScenarioTrace,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationReducerEvaluation,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationReducerHarnessDeclaration,
} from "./deviceLifecycleTokenBootstrapNativeLocalConfirmationReducer.js";
import type {
  DeviceLifecycleTokenBootstrapNativeLocalConfirmationScreenEvent,
} from "./deviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachine.js";
import type {
  DeviceLifecycleTokenBootstrapNativeLocalConfirmationScreenState,
} from "./deviceLifecycleTokenBootstrapNativeLocalConfirmationPrototype.js";

export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_DESKTOP_LOCAL_CONFIRMATION_SCREEN_VERSION = 1;
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_DESKTOP_LOCAL_CONFIRMATION_SCREEN_KIND =
  "device-lifecycle-token-bootstrap-desktop-local-confirmation-screen";
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_DESKTOP_LOCAL_CONFIRMATION_SCREEN_FIXTURE_KIND =
  "device-lifecycle-token-bootstrap-desktop-local-confirmation-screen-fixtures";

export type DeviceLifecycleTokenBootstrapDesktopLocalConfirmationSurface =
  | "TokenBootstrapChallengeReviewWindow"
  | "DesktopLocalAuthPrompt"
  | "TokenBootstrapExplicitApprovalDialog"
  | "TokenBootstrapSignedEnvelopePreview"
  | "TokenBootstrapEncryptedDeliveryPreview"
  | "TokenBootstrapRollbackWindow";

export type DeviceLifecycleTokenBootstrapDesktopChallengeContextField =
  | "account_id"
  | "approving_device_id"
  | "requester_device_id"
  | "target_device_id"
  | "challenge_fingerprint"
  | "action"
  | "expires_at"
  | "replay_warning";

export interface DeviceLifecycleTokenBootstrapDesktopScreenBinding {
  screenState: DeviceLifecycleTokenBootstrapNativeLocalConfirmationScreenState;
  desktopSurface: DeviceLifecycleTokenBootstrapDesktopLocalConfirmationSurface;
  reducerEvents: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationScreenEvent[];
}

export interface DeviceLifecycleTokenBootstrapDesktopLocalAuthPolicy {
  usesDesktopLocalAuthPrompt: boolean;
  supportsWindowsHello: boolean;
  supportsMacosLocalAuthentication: boolean;
  supportsLinuxExplicitLocalConfirmation: boolean;
  freshUserPresencePerSignature: boolean;
  localAuthBeforeSigning: boolean;
  cancelIsNonDestructive: boolean;
}

export interface DeviceLifecycleTokenBootstrapDesktopVaultPolicy {
  usesOsCredentialVault: boolean;
  windowsCredentialManagerOrDpapi: boolean;
  macosKeychainSecureEnclaveWhenAvailable: boolean;
  linuxSecretServiceLibsecret: boolean;
  privateKeyNonExportableWhenAvailable: boolean;
  keyUseRequiresAuth: boolean;
  plaintextFileFallbackForbidden: boolean;
}

export interface DeviceLifecycleTokenBootstrapDesktopTelemetryPolicy {
  noPlaintextTokenLogs: boolean;
  noAccountIdTelemetry: boolean;
  noDeviceIdTelemetry: boolean;
  noChallengeBodyTelemetry: boolean;
  noSignatureMaterialTelemetry: boolean;
}

export interface DeviceLifecycleTokenBootstrapDesktopRollbackPolicy {
  rollbackTargetState: "challenge_submit_public/disabled" | string;
  localAuthFailureRollback: boolean;
  cancelRollback: boolean;
  discardSignedEnvelopeRollback: boolean;
  encryptedPreviewFinishRollback: boolean;
}

export interface DeviceLifecycleTokenBootstrapDesktopRuntimeGuards {
  reducerScenarioTraceCompatibility: boolean;
  noSubmitAction: boolean;
  noNetworkRequests: boolean;
  noProductionMutation: boolean;
  noPersistentStorageWrites: boolean;
  noBackgroundSigning: boolean;
  noAutoApprove: boolean;
  noRequesterPlaintextToken: boolean;
}

export interface DeviceLifecycleTokenBootstrapDesktopLocalConfirmationScreenDeclaration {
  v: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_DESKTOP_LOCAL_CONFIRMATION_SCREEN_VERSION;
  kind: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_DESKTOP_LOCAL_CONFIRMATION_SCREEN_KIND | string;
  platform: "desktop" | string;
  screenName: "phantom-desktop-token-bootstrap-local-confirmation-screen" | string;
  currentServerState: "challenge_submit_public/disabled" | string;
  publicTokenIssuance: "disabled" | "enabled";
  networkAccess: "forbidden" | "allowed";
  productionMutation: "forbidden" | "allowed";
  persistentStorageWrites: "forbidden" | "allowed";
  reducerHarness: DeviceLifecycleTokenBootstrapNativeLocalConfirmationReducerHarnessDeclaration;
  screenBindings: readonly DeviceLifecycleTokenBootstrapDesktopScreenBinding[];
  visibleChallengeFields: readonly DeviceLifecycleTokenBootstrapDesktopChallengeContextField[];
  reducerScenarioNames: readonly string[];
  localAuth: DeviceLifecycleTokenBootstrapDesktopLocalAuthPolicy;
  vault: DeviceLifecycleTokenBootstrapDesktopVaultPolicy;
  telemetry: DeviceLifecycleTokenBootstrapDesktopTelemetryPolicy;
  rollback: DeviceLifecycleTokenBootstrapDesktopRollbackPolicy;
  runtimeGuards: DeviceLifecycleTokenBootstrapDesktopRuntimeGuards;
}

export type DeviceLifecycleTokenBootstrapDesktopLocalConfirmationScreenIssueStatus =
  | "desktop_screen_version_mismatch"
  | "desktop_screen_kind_mismatch"
  | "desktop_platform_mismatch"
  | "desktop_screen_name_mismatch"
  | "invalid_current_state"
  | "public_issuance_enabled"
  | "network_or_mutation_allowed"
  | "persistent_storage_write_allowed"
  | "native_local_confirmation_reducer_missing"
  | "native_local_confirmation_reducer_not_ready"
  | "reducer_harness_mismatch"
  | "screen_binding_missing"
  | "screen_action_missing"
  | "submit_action_forbidden"
  | "desktop_local_auth_missing"
  | "desktop_vault_binding_missing"
  | "challenge_context_field_missing"
  | "telemetry_redaction_missing"
  | "rollback_policy_missing"
  | "runtime_guard_missing"
  | "scenario_trace_mismatch"
  | "source_missing"
  | "current_public_issuance_marker_forbidden"
  | "contract_marker_missing"
  | "operations_marker_missing"
  | "verify_preflight_missing"
  | "ci_preflight_missing"
  | "deploy_preflight_missing";

export type DeviceLifecycleTokenBootstrapDesktopLocalConfirmationScreenComponent =
  | "desktop-local-confirmation-screen"
  | "native-local-confirmation-reducer"
  | "desktop-screen-binding"
  | "current-public-server"
  | "contract-document"
  | "operations-runbook"
  | "verify-script"
  | "ci-workflow"
  | "deploy-script";

export interface DeviceLifecycleTokenBootstrapDesktopLocalConfirmationScreenIssue {
  component: DeviceLifecycleTokenBootstrapDesktopLocalConfirmationScreenComponent;
  status: DeviceLifecycleTokenBootstrapDesktopLocalConfirmationScreenIssueStatus;
  detail: string;
  ref?: string;
}

export interface DeviceLifecycleTokenBootstrapDesktopLocalConfirmationScreenSourceSnapshot {
  current_public_server_source?: string;
  contract_document_source?: string;
  operations_runbook_source?: string;
  verify_script_source?: string;
  ci_workflow_source?: string;
  deploy_script_source?: string;
}

export interface DeviceLifecycleTokenBootstrapDesktopLocalConfirmationScreenInput {
  declaration: DeviceLifecycleTokenBootstrapDesktopLocalConfirmationScreenDeclaration;
  sources: DeviceLifecycleTokenBootstrapDesktopLocalConfirmationScreenSourceSnapshot;
  native_local_confirmation_reducer_evaluation?: DeviceLifecycleTokenBootstrapNativeLocalConfirmationReducerEvaluation;
}

export type DeviceLifecycleTokenBootstrapDesktopLocalConfirmationScreenEvaluation =
  | {
      status: "desktop_local_confirmation_screen_prototype_ready";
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
      issues: DeviceLifecycleTokenBootstrapDesktopLocalConfirmationScreenIssue[];
    };

export interface DeviceLifecycleTokenBootstrapDesktopLocalConfirmationScreenNegativeFixtureCase {
  name: string;
  expected_issue_statuses: readonly DeviceLifecycleTokenBootstrapDesktopLocalConfirmationScreenIssueStatus[];
}

export interface DeviceLifecycleTokenBootstrapDesktopLocalConfirmationScreenFixtureSet {
  v: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_DESKTOP_LOCAL_CONFIRMATION_SCREEN_VERSION;
  kind: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_DESKTOP_LOCAL_CONFIRMATION_SCREEN_FIXTURE_KIND;
  required_native_local_confirmation_reducer_status: "native_local_confirmation_reducer_harness_ready";
  required_screen_bindings: readonly DeviceLifecycleTokenBootstrapDesktopScreenBinding[];
  required_challenge_fields: readonly DeviceLifecycleTokenBootstrapDesktopChallengeContextField[];
  forbidden_current_public_markers: readonly string[];
  required_contract_markers: readonly string[];
  required_operations_markers: readonly string[];
  negative_fixture_cases: readonly DeviceLifecycleTokenBootstrapDesktopLocalConfirmationScreenNegativeFixtureCase[];
}

const REQUIRED_SCREEN_BINDINGS = [
  {
    screenState: "challenge_context_review",
    desktopSurface: "TokenBootstrapChallengeReviewWindow",
    reducerEvents: ["review_challenge", "cancel_review"],
  },
  {
    screenState: "platform_local_auth_prompt",
    desktopSurface: "DesktopLocalAuthPrompt",
    reducerEvents: ["local_auth_success", "local_auth_failed"],
  },
  {
    screenState: "explicit_approve_or_cancel",
    desktopSurface: "TokenBootstrapExplicitApprovalDialog",
    reducerEvents: ["approve", "cancel_approval"],
  },
  {
    screenState: "signed_envelope_ready_local_only",
    desktopSurface: "TokenBootstrapSignedEnvelopePreview",
    reducerEvents: ["prepare_encrypted_delivery_preview", "discard_signed_envelope"],
  },
  {
    screenState: "encrypted_delivery_preview",
    desktopSurface: "TokenBootstrapEncryptedDeliveryPreview",
    reducerEvents: ["finish_or_abort"],
  },
  {
    screenState: "rollback_to_disabled",
    desktopSurface: "TokenBootstrapRollbackWindow",
    reducerEvents: [],
  },
] as const satisfies readonly DeviceLifecycleTokenBootstrapDesktopScreenBinding[];

const REQUIRED_CHALLENGE_FIELDS = [
  "account_id",
  "approving_device_id",
  "requester_device_id",
  "target_device_id",
  "challenge_fingerprint",
  "action",
  "expires_at",
  "replay_warning",
] as const satisfies readonly DeviceLifecycleTokenBootstrapDesktopChallengeContextField[];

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
  "desktop_local_confirmation_screen_prototype",
  "Desktop token-bootstrap local-confirmation screen prototype",
  "DesktopLocalAuthPrompt",
  "desktop OS credential vault",
  "Windows Hello",
  "macOS LocalAuthentication",
  "Linux explicit local confirmation",
  "shared native token-bootstrap local-confirmation reducer/scenario harness",
  "challenge_submit_public/disabled",
  "no network access",
  "no production mutation",
  "no public token issuance",
] as const;

const REQUIRED_OPERATIONS_MARKERS = [
  "desktop_local_confirmation_screen_prototype",
  "npm run check:token-bootstrap-desktop-local-confirmation-screen",
  "CHECK_TOKEN_BOOTSTRAP_DESKTOP_LOCAL_CONFIRMATION_SCREEN=0",
  "Desktop token-bootstrap local-confirmation screen prototype",
  "challenge_submit_public/disabled",
] as const;

function issue(
  component: DeviceLifecycleTokenBootstrapDesktopLocalConfirmationScreenComponent,
  status: DeviceLifecycleTokenBootstrapDesktopLocalConfirmationScreenIssueStatus,
  detail: string,
  ref?: string,
): DeviceLifecycleTokenBootstrapDesktopLocalConfirmationScreenIssue {
  return { component, status, detail, ref };
}

function requireSource(
  issues: DeviceLifecycleTokenBootstrapDesktopLocalConfirmationScreenIssue[],
  component: DeviceLifecycleTokenBootstrapDesktopLocalConfirmationScreenComponent,
  source: string | undefined,
): string | null {
  if (!source) {
    issues.push(issue(component, "source_missing", `${component} source is required for desktop local-confirmation screen checks`));
    return null;
  }
  return source;
}

function bindingKey(binding: DeviceLifecycleTokenBootstrapDesktopScreenBinding): string {
  return `${binding.screenState}:${binding.desktopSurface}`;
}

function bindingForState(
  bindings: readonly DeviceLifecycleTokenBootstrapDesktopScreenBinding[],
  state: DeviceLifecycleTokenBootstrapNativeLocalConfirmationScreenState,
): DeviceLifecycleTokenBootstrapDesktopScreenBinding | undefined {
  return bindings.find((binding) => binding.screenState === state);
}

function hasSubmitMarker(values: readonly string[]): boolean {
  return values.some((value) => value.toLowerCase().includes("submit"));
}

function evaluateDependency(
  input: DeviceLifecycleTokenBootstrapDesktopLocalConfirmationScreenInput,
  issues: DeviceLifecycleTokenBootstrapDesktopLocalConfirmationScreenIssue[],
) {
  if (!input.native_local_confirmation_reducer_evaluation) {
    issues.push(issue(
      "native-local-confirmation-reducer",
      "native_local_confirmation_reducer_missing",
      "Desktop local-confirmation screen prototype must depend on native local-confirmation reducer readiness",
    ));
    return;
  }

  if (input.native_local_confirmation_reducer_evaluation.status !== "native_local_confirmation_reducer_harness_ready") {
    issues.push(issue(
      "native-local-confirmation-reducer",
      "native_local_confirmation_reducer_not_ready",
      "native local-confirmation reducer must be ready before desktop screen prototype is accepted",
    ));
  }
}

function evaluateDeclaration(
  declaration: DeviceLifecycleTokenBootstrapDesktopLocalConfirmationScreenDeclaration,
  issues: DeviceLifecycleTokenBootstrapDesktopLocalConfirmationScreenIssue[],
) {
  if (declaration.v !== DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_DESKTOP_LOCAL_CONFIRMATION_SCREEN_VERSION) {
    issues.push(issue("desktop-local-confirmation-screen", "desktop_screen_version_mismatch", "Desktop local-confirmation screen version mismatch"));
  }
  if (declaration.kind !== DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_DESKTOP_LOCAL_CONFIRMATION_SCREEN_KIND) {
    issues.push(issue("desktop-local-confirmation-screen", "desktop_screen_kind_mismatch", "Desktop local-confirmation screen kind mismatch"));
  }
  if (declaration.platform !== "desktop") {
    issues.push(issue("desktop-local-confirmation-screen", "desktop_platform_mismatch", "Desktop local-confirmation screen must be scoped to desktop"));
  }
  if (declaration.screenName !== "phantom-desktop-token-bootstrap-local-confirmation-screen") {
    issues.push(issue("desktop-local-confirmation-screen", "desktop_screen_name_mismatch", "Desktop local-confirmation screen name mismatch"));
  }
  if (declaration.currentServerState !== "challenge_submit_public/disabled") {
    issues.push(issue("desktop-local-confirmation-screen", "invalid_current_state", "Desktop local-confirmation screen must remain scoped to disabled public bootstrap state"));
  }
  if (declaration.publicTokenIssuance !== "disabled") {
    issues.push(issue("desktop-local-confirmation-screen", "public_issuance_enabled", "Desktop local-confirmation screen must not enable public token issuance"));
  }
  if (declaration.networkAccess !== "forbidden" || declaration.productionMutation !== "forbidden") {
    issues.push(issue("desktop-local-confirmation-screen", "network_or_mutation_allowed", "Desktop local-confirmation screen must not allow network access or production mutation"));
  }
  if (declaration.persistentStorageWrites !== "forbidden") {
    issues.push(issue("desktop-local-confirmation-screen", "persistent_storage_write_allowed", "Desktop local-confirmation screen must not write persistent desktop storage"));
  }
  if (JSON.stringify(declaration.reducerHarness) !== JSON.stringify(createDeviceLifecycleTokenBootstrapNativeLocalConfirmationReducerHarnessDeclaration())) {
    issues.push(issue("desktop-local-confirmation-screen", "reducer_harness_mismatch", "Desktop local-confirmation screen must consume the checked native reducer harness"));
  }

  for (const requiredBinding of REQUIRED_SCREEN_BINDINGS) {
    const actual = bindingForState(declaration.screenBindings, requiredBinding.screenState);
    if (!actual || actual.desktopSurface !== requiredBinding.desktopSurface) {
      issues.push(issue("desktop-screen-binding", "screen_binding_missing", `missing desktop screen binding ${bindingKey(requiredBinding)}`, bindingKey(requiredBinding)));
      continue;
    }
    for (const event of requiredBinding.reducerEvents) {
      if (!actual.reducerEvents.includes(event)) {
        issues.push(issue("desktop-screen-binding", "screen_action_missing", `missing reducer event ${event} for desktop screen ${actual.screenState}`, `${actual.screenState}:${event}`));
      }
    }
    if (hasSubmitMarker([actual.screenState, actual.desktopSurface, ...actual.reducerEvents])) {
      issues.push(issue("desktop-screen-binding", "submit_action_forbidden", `Desktop screen binding must not include submit behavior: ${bindingKey(actual)}`, bindingKey(actual)));
    }
  }

  for (const field of REQUIRED_CHALLENGE_FIELDS) {
    if (!declaration.visibleChallengeFields.includes(field)) {
      issues.push(issue("desktop-local-confirmation-screen", "challenge_context_field_missing", `Desktop challenge review must show ${field}`, field));
    }
  }

  const localAuth = declaration.localAuth;
  if (
    !localAuth?.usesDesktopLocalAuthPrompt ||
    !localAuth.supportsWindowsHello ||
    !localAuth.supportsMacosLocalAuthentication ||
    !localAuth.supportsLinuxExplicitLocalConfirmation ||
    !localAuth.freshUserPresencePerSignature ||
    !localAuth.localAuthBeforeSigning ||
    !localAuth.cancelIsNonDestructive
  ) {
    issues.push(issue("desktop-local-confirmation-screen", "desktop_local_auth_missing", "Desktop local confirmation must use local-auth prompts with fresh per-signature user presence"));
  }

  const vault = declaration.vault;
  if (
    !vault?.usesOsCredentialVault ||
    !vault.windowsCredentialManagerOrDpapi ||
    !vault.macosKeychainSecureEnclaveWhenAvailable ||
    !vault.linuxSecretServiceLibsecret ||
    !vault.privateKeyNonExportableWhenAvailable ||
    !vault.keyUseRequiresAuth ||
    !vault.plaintextFileFallbackForbidden
  ) {
    issues.push(issue("desktop-local-confirmation-screen", "desktop_vault_binding_missing", "Desktop local confirmation must bind signing keys to OS credential vault storage and forbid plaintext file fallback"));
  }

  const telemetry = declaration.telemetry;
  if (
    !telemetry?.noPlaintextTokenLogs ||
    !telemetry.noAccountIdTelemetry ||
    !telemetry.noDeviceIdTelemetry ||
    !telemetry.noChallengeBodyTelemetry ||
    !telemetry.noSignatureMaterialTelemetry
  ) {
    issues.push(issue("desktop-local-confirmation-screen", "telemetry_redaction_missing", "Desktop local-confirmation screen must redact token, account, device, challenge, and signature material"));
  }

  const rollback = declaration.rollback;
  if (
    rollback?.rollbackTargetState !== "challenge_submit_public/disabled" ||
    !rollback.localAuthFailureRollback ||
    !rollback.cancelRollback ||
    !rollback.discardSignedEnvelopeRollback ||
    !rollback.encryptedPreviewFinishRollback
  ) {
    issues.push(issue("desktop-local-confirmation-screen", "rollback_policy_missing", "Desktop local-confirmation screen must rollback safely to disabled public bootstrap state"));
  }

  const runtimeGuards = declaration.runtimeGuards;
  if (
    !runtimeGuards?.reducerScenarioTraceCompatibility ||
    !runtimeGuards.noSubmitAction ||
    !runtimeGuards.noNetworkRequests ||
    !runtimeGuards.noProductionMutation ||
    !runtimeGuards.noPersistentStorageWrites ||
    !runtimeGuards.noBackgroundSigning ||
    !runtimeGuards.noAutoApprove ||
    !runtimeGuards.noRequesterPlaintextToken
  ) {
    issues.push(issue("desktop-local-confirmation-screen", "runtime_guard_missing", "Desktop local-confirmation screen runtime guards must all be true"));
  }

  const scenarioNames = declaration.reducerHarness.scenarioTraces?.map((scenario) => scenario.name) ?? [];
  for (const name of scenarioNames) {
    if (!declaration.reducerScenarioNames.includes(name)) {
      issues.push(issue("desktop-local-confirmation-screen", "scenario_trace_mismatch", `Desktop screen must include reducer scenario ${name}`, name));
    }
  }

  for (const scenario of declaration.reducerHarness.scenarioTraces ?? []) {
    const run = runDeviceLifecycleTokenBootstrapNativeLocalConfirmationScenarioTrace(
      declaration.reducerHarness.stateMachine,
      scenario,
    );
    if (run.status !== "scenario_passed" || run.finalScreenState !== "rollback_to_disabled" || run.finalSdkState !== "rollback_to_disabled") {
      issues.push(issue("desktop-local-confirmation-screen", "scenario_trace_mismatch", `Desktop reducer scenario ${scenario.name} must pass and rollback`, scenario.name));
    }
  }
}

function evaluateSources(
  sources: DeviceLifecycleTokenBootstrapDesktopLocalConfirmationScreenSourceSnapshot,
  issues: DeviceLifecycleTokenBootstrapDesktopLocalConfirmationScreenIssue[],
) {
  const currentPublicSource = requireSource(issues, "current-public-server", sources.current_public_server_source);
  if (currentPublicSource) {
    for (const marker of FORBIDDEN_CURRENT_PUBLIC_MARKERS) {
      if (currentPublicSource.includes(marker)) {
        issues.push(issue(
          "current-public-server",
          "current_public_issuance_marker_forbidden",
          `current public server source must not include runtime issuance marker ${marker}`,
          marker,
        ));
      }
    }
  }

  const contractSource = requireSource(issues, "contract-document", sources.contract_document_source);
  if (contractSource) {
    for (const marker of REQUIRED_CONTRACT_MARKERS) {
      if (!contractSource.includes(marker)) {
        issues.push(issue("contract-document", "contract_marker_missing", `contract document must include ${marker}`, marker));
      }
    }
  }

  const operationsSource = requireSource(issues, "operations-runbook", sources.operations_runbook_source);
  if (operationsSource) {
    for (const marker of REQUIRED_OPERATIONS_MARKERS) {
      if (!operationsSource.includes(marker)) {
        issues.push(issue("operations-runbook", "operations_marker_missing", `operations runbook must include ${marker}`, marker));
      }
    }
  }

  const verifySource = requireSource(issues, "verify-script", sources.verify_script_source);
  if (verifySource && !verifySource.includes('["run", "check:token-bootstrap-desktop-local-confirmation-screen"]')) {
    issues.push(issue(
      "verify-script",
      "verify_preflight_missing",
      "full verify must run token-bootstrap desktop local-confirmation screen preflight",
    ));
  }

  const ciSource = requireSource(issues, "ci-workflow", sources.ci_workflow_source);
  if (ciSource) {
    if (!ciSource.includes("Run token bootstrap desktop-local-confirmation-screen preflight")) {
      issues.push(issue(
        "ci-workflow",
        "ci_preflight_missing",
        "CI must expose token-bootstrap desktop-local-confirmation-screen as a named preflight",
      ));
    }
    if (!ciSource.includes("npm run check:token-bootstrap-desktop-local-confirmation-screen")) {
      issues.push(issue(
        "ci-workflow",
        "ci_preflight_missing",
        "CI must run token-bootstrap desktop local-confirmation screen preflight",
      ));
    }
  }

  const deploySource = requireSource(issues, "deploy-script", sources.deploy_script_source);
  if (deploySource) {
    if (!deploySource.includes("CHECK_TOKEN_BOOTSTRAP_DESKTOP_LOCAL_CONFIRMATION_SCREEN")) {
      issues.push(issue(
        "deploy-script",
        "deploy_preflight_missing",
        "deploy script must expose desktop local-confirmation screen emergency override",
      ));
    }
    if (!deploySource.includes("npm run check:token-bootstrap-desktop-local-confirmation-screen")) {
      issues.push(issue(
        "deploy-script",
        "deploy_preflight_missing",
        "deploy script must run token-bootstrap desktop local-confirmation screen preflight",
      ));
    }
  }
}

export function createDeviceLifecycleTokenBootstrapDesktopLocalConfirmationScreenDeclaration():
  DeviceLifecycleTokenBootstrapDesktopLocalConfirmationScreenDeclaration {
  const reducerHarness = createDeviceLifecycleTokenBootstrapNativeLocalConfirmationReducerHarnessDeclaration();
  return {
    v: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_DESKTOP_LOCAL_CONFIRMATION_SCREEN_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_DESKTOP_LOCAL_CONFIRMATION_SCREEN_KIND,
    platform: "desktop",
    screenName: "phantom-desktop-token-bootstrap-local-confirmation-screen",
    currentServerState: "challenge_submit_public/disabled",
    publicTokenIssuance: "disabled",
    networkAccess: "forbidden",
    productionMutation: "forbidden",
    persistentStorageWrites: "forbidden",
    reducerHarness,
    screenBindings: REQUIRED_SCREEN_BINDINGS,
    visibleChallengeFields: REQUIRED_CHALLENGE_FIELDS,
    reducerScenarioNames: reducerHarness.scenarioTraces.map((scenario) => scenario.name),
    localAuth: {
      usesDesktopLocalAuthPrompt: true,
      supportsWindowsHello: true,
      supportsMacosLocalAuthentication: true,
      supportsLinuxExplicitLocalConfirmation: true,
      freshUserPresencePerSignature: true,
      localAuthBeforeSigning: true,
      cancelIsNonDestructive: true,
    },
    vault: {
      usesOsCredentialVault: true,
      windowsCredentialManagerOrDpapi: true,
      macosKeychainSecureEnclaveWhenAvailable: true,
      linuxSecretServiceLibsecret: true,
      privateKeyNonExportableWhenAvailable: true,
      keyUseRequiresAuth: true,
      plaintextFileFallbackForbidden: true,
    },
    telemetry: {
      noPlaintextTokenLogs: true,
      noAccountIdTelemetry: true,
      noDeviceIdTelemetry: true,
      noChallengeBodyTelemetry: true,
      noSignatureMaterialTelemetry: true,
    },
    rollback: {
      rollbackTargetState: "challenge_submit_public/disabled",
      localAuthFailureRollback: true,
      cancelRollback: true,
      discardSignedEnvelopeRollback: true,
      encryptedPreviewFinishRollback: true,
    },
    runtimeGuards: {
      reducerScenarioTraceCompatibility: true,
      noSubmitAction: true,
      noNetworkRequests: true,
      noProductionMutation: true,
      noPersistentStorageWrites: true,
      noBackgroundSigning: true,
      noAutoApprove: true,
      noRequesterPlaintextToken: true,
    },
  };
}

export function createDeviceLifecycleTokenBootstrapDesktopLocalConfirmationScreenFixtureSet():
  DeviceLifecycleTokenBootstrapDesktopLocalConfirmationScreenFixtureSet {
  return {
    v: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_DESKTOP_LOCAL_CONFIRMATION_SCREEN_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_DESKTOP_LOCAL_CONFIRMATION_SCREEN_FIXTURE_KIND,
    required_native_local_confirmation_reducer_status: "native_local_confirmation_reducer_harness_ready",
    required_screen_bindings: REQUIRED_SCREEN_BINDINGS,
    required_challenge_fields: REQUIRED_CHALLENGE_FIELDS,
    forbidden_current_public_markers: FORBIDDEN_CURRENT_PUBLIC_MARKERS,
    required_contract_markers: REQUIRED_CONTRACT_MARKERS,
    required_operations_markers: REQUIRED_OPERATIONS_MARKERS,
    negative_fixture_cases: [
      {
        name: "missing-desktop-local-auth",
        expected_issue_statuses: ["desktop_local_auth_missing"],
      },
      {
        name: "missing-review-screen",
        expected_issue_statuses: ["screen_binding_missing"],
      },
      {
        name: "missing-challenge-field",
        expected_issue_statuses: ["challenge_context_field_missing"],
      },
      {
        name: "approval-submit-action",
        expected_issue_statuses: ["submit_action_forbidden"],
      },
      {
        name: "reducer-not-ready",
        expected_issue_statuses: ["native_local_confirmation_reducer_not_ready"],
      },
      {
        name: "current-public-runtime-marker",
        expected_issue_statuses: ["current_public_issuance_marker_forbidden"],
      },
    ],
  };
}

export function evaluateDeviceLifecycleTokenBootstrapDesktopLocalConfirmationScreen(
  input: DeviceLifecycleTokenBootstrapDesktopLocalConfirmationScreenInput,
): DeviceLifecycleTokenBootstrapDesktopLocalConfirmationScreenEvaluation {
  const issues: DeviceLifecycleTokenBootstrapDesktopLocalConfirmationScreenIssue[] = [];

  evaluateDependency(input, issues);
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
    status: "desktop_local_confirmation_screen_prototype_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  };
}
