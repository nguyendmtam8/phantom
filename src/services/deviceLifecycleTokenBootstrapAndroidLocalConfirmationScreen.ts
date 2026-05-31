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

export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_ANDROID_LOCAL_CONFIRMATION_SCREEN_VERSION = 1;
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_ANDROID_LOCAL_CONFIRMATION_SCREEN_KIND =
  "device-lifecycle-token-bootstrap-android-local-confirmation-screen";
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_ANDROID_LOCAL_CONFIRMATION_SCREEN_FIXTURE_KIND =
  "device-lifecycle-token-bootstrap-android-local-confirmation-screen-fixtures";

export type DeviceLifecycleTokenBootstrapAndroidLocalConfirmationSurface =
  | "TokenBootstrapChallengeReviewScreen"
  | "BiometricPrompt"
  | "TokenBootstrapExplicitApprovalSheet"
  | "TokenBootstrapSignedEnvelopePreview"
  | "TokenBootstrapEncryptedDeliveryPreview"
  | "TokenBootstrapRollbackScreen";

export type DeviceLifecycleTokenBootstrapAndroidChallengeContextField =
  | "account_id"
  | "approving_device_id"
  | "requester_device_id"
  | "target_device_id"
  | "challenge_fingerprint"
  | "action"
  | "expires_at"
  | "replay_warning";

export interface DeviceLifecycleTokenBootstrapAndroidScreenBinding {
  screenState: DeviceLifecycleTokenBootstrapNativeLocalConfirmationScreenState;
  androidSurface: DeviceLifecycleTokenBootstrapAndroidLocalConfirmationSurface;
  reducerEvents: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationScreenEvent[];
}

export interface DeviceLifecycleTokenBootstrapAndroidLocalAuthPolicy {
  usesBiometricPrompt: boolean;
  deviceCredentialAllowed: boolean;
  freshUserPresencePerSignature: boolean;
  cryptoObjectBoundToSigningKey: boolean;
  localAuthBeforeSigning: boolean;
  cancelIsNonDestructive: boolean;
}

export interface DeviceLifecycleTokenBootstrapAndroidKeystorePolicy {
  usesAndroidKeystore: boolean;
  signingKeyNonExportable: boolean;
  keyUseRequiresAuth: boolean;
  authValidityDurationSeconds: 0 | number;
  backupExcluded: boolean;
}

export interface DeviceLifecycleTokenBootstrapAndroidTelemetryPolicy {
  noPlaintextTokenLogs: boolean;
  noAccountIdTelemetry: boolean;
  noDeviceIdTelemetry: boolean;
  noChallengeBodyTelemetry: boolean;
  noSignatureMaterialTelemetry: boolean;
}

export interface DeviceLifecycleTokenBootstrapAndroidRollbackPolicy {
  rollbackTargetState: "challenge_submit_public/disabled" | string;
  localAuthFailureRollback: boolean;
  cancelRollback: boolean;
  discardSignedEnvelopeRollback: boolean;
  encryptedPreviewFinishRollback: boolean;
}

export interface DeviceLifecycleTokenBootstrapAndroidRuntimeGuards {
  reducerScenarioTraceCompatibility: boolean;
  noSubmitAction: boolean;
  noNetworkRequests: boolean;
  noProductionMutation: boolean;
  noPersistentStorageWrites: boolean;
  noBackgroundSigning: boolean;
  noAutoApprove: boolean;
  noRequesterPlaintextToken: boolean;
}

export interface DeviceLifecycleTokenBootstrapAndroidLocalConfirmationScreenDeclaration {
  v: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_ANDROID_LOCAL_CONFIRMATION_SCREEN_VERSION;
  kind: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_ANDROID_LOCAL_CONFIRMATION_SCREEN_KIND | string;
  platform: "android" | string;
  screenName: "phantom-android-token-bootstrap-local-confirmation-screen" | string;
  currentServerState: "challenge_submit_public/disabled" | string;
  publicTokenIssuance: "disabled" | "enabled";
  networkAccess: "forbidden" | "allowed";
  productionMutation: "forbidden" | "allowed";
  persistentStorageWrites: "forbidden" | "allowed";
  reducerHarness: DeviceLifecycleTokenBootstrapNativeLocalConfirmationReducerHarnessDeclaration;
  screenBindings: readonly DeviceLifecycleTokenBootstrapAndroidScreenBinding[];
  visibleChallengeFields: readonly DeviceLifecycleTokenBootstrapAndroidChallengeContextField[];
  reducerScenarioNames: readonly string[];
  localAuth: DeviceLifecycleTokenBootstrapAndroidLocalAuthPolicy;
  keystore: DeviceLifecycleTokenBootstrapAndroidKeystorePolicy;
  telemetry: DeviceLifecycleTokenBootstrapAndroidTelemetryPolicy;
  rollback: DeviceLifecycleTokenBootstrapAndroidRollbackPolicy;
  runtimeGuards: DeviceLifecycleTokenBootstrapAndroidRuntimeGuards;
}

export type DeviceLifecycleTokenBootstrapAndroidLocalConfirmationScreenIssueStatus =
  | "android_screen_version_mismatch"
  | "android_screen_kind_mismatch"
  | "android_platform_mismatch"
  | "android_screen_name_mismatch"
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
  | "android_biometric_prompt_missing"
  | "android_keystore_binding_missing"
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

export type DeviceLifecycleTokenBootstrapAndroidLocalConfirmationScreenComponent =
  | "android-local-confirmation-screen"
  | "native-local-confirmation-reducer"
  | "android-screen-binding"
  | "current-public-server"
  | "contract-document"
  | "operations-runbook"
  | "verify-script"
  | "ci-workflow"
  | "deploy-script";

export interface DeviceLifecycleTokenBootstrapAndroidLocalConfirmationScreenIssue {
  component: DeviceLifecycleTokenBootstrapAndroidLocalConfirmationScreenComponent;
  status: DeviceLifecycleTokenBootstrapAndroidLocalConfirmationScreenIssueStatus;
  detail: string;
  ref?: string;
}

export interface DeviceLifecycleTokenBootstrapAndroidLocalConfirmationScreenSourceSnapshot {
  current_public_server_source?: string;
  contract_document_source?: string;
  operations_runbook_source?: string;
  verify_script_source?: string;
  ci_workflow_source?: string;
  deploy_script_source?: string;
}

export interface DeviceLifecycleTokenBootstrapAndroidLocalConfirmationScreenInput {
  declaration: DeviceLifecycleTokenBootstrapAndroidLocalConfirmationScreenDeclaration;
  sources: DeviceLifecycleTokenBootstrapAndroidLocalConfirmationScreenSourceSnapshot;
  native_local_confirmation_reducer_evaluation?: DeviceLifecycleTokenBootstrapNativeLocalConfirmationReducerEvaluation;
}

export type DeviceLifecycleTokenBootstrapAndroidLocalConfirmationScreenEvaluation =
  | {
      status: "android_local_confirmation_screen_prototype_ready";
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
      issues: DeviceLifecycleTokenBootstrapAndroidLocalConfirmationScreenIssue[];
    };

export interface DeviceLifecycleTokenBootstrapAndroidLocalConfirmationScreenNegativeFixtureCase {
  name: string;
  expected_issue_statuses: readonly DeviceLifecycleTokenBootstrapAndroidLocalConfirmationScreenIssueStatus[];
}

export interface DeviceLifecycleTokenBootstrapAndroidLocalConfirmationScreenFixtureSet {
  v: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_ANDROID_LOCAL_CONFIRMATION_SCREEN_VERSION;
  kind: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_ANDROID_LOCAL_CONFIRMATION_SCREEN_FIXTURE_KIND;
  required_native_local_confirmation_reducer_status: "native_local_confirmation_reducer_harness_ready";
  required_screen_bindings: readonly DeviceLifecycleTokenBootstrapAndroidScreenBinding[];
  required_challenge_fields: readonly DeviceLifecycleTokenBootstrapAndroidChallengeContextField[];
  forbidden_current_public_markers: readonly string[];
  required_contract_markers: readonly string[];
  required_operations_markers: readonly string[];
  negative_fixture_cases: readonly DeviceLifecycleTokenBootstrapAndroidLocalConfirmationScreenNegativeFixtureCase[];
}

const REQUIRED_SCREEN_BINDINGS = [
  {
    screenState: "challenge_context_review",
    androidSurface: "TokenBootstrapChallengeReviewScreen",
    reducerEvents: ["review_challenge", "cancel_review"],
  },
  {
    screenState: "platform_local_auth_prompt",
    androidSurface: "BiometricPrompt",
    reducerEvents: ["local_auth_success", "local_auth_failed"],
  },
  {
    screenState: "explicit_approve_or_cancel",
    androidSurface: "TokenBootstrapExplicitApprovalSheet",
    reducerEvents: ["approve", "cancel_approval"],
  },
  {
    screenState: "signed_envelope_ready_local_only",
    androidSurface: "TokenBootstrapSignedEnvelopePreview",
    reducerEvents: ["prepare_encrypted_delivery_preview", "discard_signed_envelope"],
  },
  {
    screenState: "encrypted_delivery_preview",
    androidSurface: "TokenBootstrapEncryptedDeliveryPreview",
    reducerEvents: ["finish_or_abort"],
  },
  {
    screenState: "rollback_to_disabled",
    androidSurface: "TokenBootstrapRollbackScreen",
    reducerEvents: [],
  },
] as const satisfies readonly DeviceLifecycleTokenBootstrapAndroidScreenBinding[];

const REQUIRED_CHALLENGE_FIELDS = [
  "account_id",
  "approving_device_id",
  "requester_device_id",
  "target_device_id",
  "challenge_fingerprint",
  "action",
  "expires_at",
  "replay_warning",
] as const satisfies readonly DeviceLifecycleTokenBootstrapAndroidChallengeContextField[];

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
  "android_local_confirmation_screen_prototype",
  "Android token-bootstrap local-confirmation screen prototype",
  "BiometricPrompt",
  "Android Keystore",
  "shared native token-bootstrap local-confirmation reducer/scenario harness",
  "challenge_submit_public/disabled",
  "no network access",
  "no production mutation",
  "no public token issuance",
] as const;

const REQUIRED_OPERATIONS_MARKERS = [
  "android_local_confirmation_screen_prototype",
  "npm run check:token-bootstrap-android-local-confirmation-screen",
  "CHECK_TOKEN_BOOTSTRAP_ANDROID_LOCAL_CONFIRMATION_SCREEN=0",
  "Android token-bootstrap local-confirmation screen prototype",
  "challenge_submit_public/disabled",
] as const;

function issue(
  component: DeviceLifecycleTokenBootstrapAndroidLocalConfirmationScreenComponent,
  status: DeviceLifecycleTokenBootstrapAndroidLocalConfirmationScreenIssueStatus,
  detail: string,
  ref?: string,
): DeviceLifecycleTokenBootstrapAndroidLocalConfirmationScreenIssue {
  return { component, status, detail, ref };
}

function requireSource(
  issues: DeviceLifecycleTokenBootstrapAndroidLocalConfirmationScreenIssue[],
  component: DeviceLifecycleTokenBootstrapAndroidLocalConfirmationScreenComponent,
  source: string | undefined,
): string | null {
  if (!source) {
    issues.push(issue(component, "source_missing", `${component} source is required for Android local-confirmation screen checks`));
    return null;
  }
  return source;
}

function bindingKey(binding: DeviceLifecycleTokenBootstrapAndroidScreenBinding): string {
  return `${binding.screenState}:${binding.androidSurface}`;
}

function bindingForState(
  bindings: readonly DeviceLifecycleTokenBootstrapAndroidScreenBinding[],
  state: DeviceLifecycleTokenBootstrapNativeLocalConfirmationScreenState,
): DeviceLifecycleTokenBootstrapAndroidScreenBinding | undefined {
  return bindings.find((binding) => binding.screenState === state);
}

function hasSubmitMarker(values: readonly string[]): boolean {
  return values.some((value) => value.toLowerCase().includes("submit"));
}

function evaluateDependency(
  input: DeviceLifecycleTokenBootstrapAndroidLocalConfirmationScreenInput,
  issues: DeviceLifecycleTokenBootstrapAndroidLocalConfirmationScreenIssue[],
) {
  if (!input.native_local_confirmation_reducer_evaluation) {
    issues.push(issue(
      "native-local-confirmation-reducer",
      "native_local_confirmation_reducer_missing",
      "Android local-confirmation screen prototype must depend on native local-confirmation reducer readiness",
    ));
    return;
  }

  if (input.native_local_confirmation_reducer_evaluation.status !== "native_local_confirmation_reducer_harness_ready") {
    issues.push(issue(
      "native-local-confirmation-reducer",
      "native_local_confirmation_reducer_not_ready",
      "native local-confirmation reducer must be ready before Android screen prototype is accepted",
    ));
  }
}

function evaluateDeclaration(
  declaration: DeviceLifecycleTokenBootstrapAndroidLocalConfirmationScreenDeclaration,
  issues: DeviceLifecycleTokenBootstrapAndroidLocalConfirmationScreenIssue[],
) {
  if (declaration.v !== DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_ANDROID_LOCAL_CONFIRMATION_SCREEN_VERSION) {
    issues.push(issue("android-local-confirmation-screen", "android_screen_version_mismatch", "Android local-confirmation screen version mismatch"));
  }
  if (declaration.kind !== DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_ANDROID_LOCAL_CONFIRMATION_SCREEN_KIND) {
    issues.push(issue("android-local-confirmation-screen", "android_screen_kind_mismatch", "Android local-confirmation screen kind mismatch"));
  }
  if (declaration.platform !== "android") {
    issues.push(issue("android-local-confirmation-screen", "android_platform_mismatch", "Android local-confirmation screen must be scoped to android"));
  }
  if (declaration.screenName !== "phantom-android-token-bootstrap-local-confirmation-screen") {
    issues.push(issue("android-local-confirmation-screen", "android_screen_name_mismatch", "Android local-confirmation screen name mismatch"));
  }
  if (declaration.currentServerState !== "challenge_submit_public/disabled") {
    issues.push(issue("android-local-confirmation-screen", "invalid_current_state", "Android local-confirmation screen must remain scoped to disabled public bootstrap state"));
  }
  if (declaration.publicTokenIssuance !== "disabled") {
    issues.push(issue("android-local-confirmation-screen", "public_issuance_enabled", "Android local-confirmation screen must not enable public token issuance"));
  }
  if (declaration.networkAccess !== "forbidden" || declaration.productionMutation !== "forbidden") {
    issues.push(issue("android-local-confirmation-screen", "network_or_mutation_allowed", "Android local-confirmation screen must not allow network access or production mutation"));
  }
  if (declaration.persistentStorageWrites !== "forbidden") {
    issues.push(issue("android-local-confirmation-screen", "persistent_storage_write_allowed", "Android local-confirmation screen must not write persistent Android storage"));
  }
  if (JSON.stringify(declaration.reducerHarness) !== JSON.stringify(createDeviceLifecycleTokenBootstrapNativeLocalConfirmationReducerHarnessDeclaration())) {
    issues.push(issue("android-local-confirmation-screen", "reducer_harness_mismatch", "Android local-confirmation screen must consume the checked native reducer harness"));
  }

  for (const requiredBinding of REQUIRED_SCREEN_BINDINGS) {
    const actual = bindingForState(declaration.screenBindings, requiredBinding.screenState);
    if (!actual || actual.androidSurface !== requiredBinding.androidSurface) {
      issues.push(issue("android-screen-binding", "screen_binding_missing", `missing Android screen binding ${bindingKey(requiredBinding)}`, bindingKey(requiredBinding)));
      continue;
    }
    for (const event of requiredBinding.reducerEvents) {
      if (!actual.reducerEvents.includes(event)) {
        issues.push(issue("android-screen-binding", "screen_action_missing", `missing reducer event ${event} for Android screen ${actual.screenState}`, `${actual.screenState}:${event}`));
      }
    }
    if (hasSubmitMarker([actual.screenState, actual.androidSurface, ...actual.reducerEvents])) {
      issues.push(issue("android-screen-binding", "submit_action_forbidden", `Android screen binding must not include submit behavior: ${bindingKey(actual)}`, bindingKey(actual)));
    }
  }

  for (const field of REQUIRED_CHALLENGE_FIELDS) {
    if (!declaration.visibleChallengeFields.includes(field)) {
      issues.push(issue("android-local-confirmation-screen", "challenge_context_field_missing", `Android challenge review must show ${field}`, field));
    }
  }

  const localAuth = declaration.localAuth;
  if (
    !localAuth?.usesBiometricPrompt ||
    !localAuth.deviceCredentialAllowed ||
    !localAuth.freshUserPresencePerSignature ||
    !localAuth.cryptoObjectBoundToSigningKey ||
    !localAuth.localAuthBeforeSigning ||
    !localAuth.cancelIsNonDestructive
  ) {
    issues.push(issue("android-local-confirmation-screen", "android_biometric_prompt_missing", "Android local confirmation must use BiometricPrompt with fresh per-signature user presence"));
  }

  const keystore = declaration.keystore;
  if (
    !keystore?.usesAndroidKeystore ||
    !keystore.signingKeyNonExportable ||
    !keystore.keyUseRequiresAuth ||
    keystore.authValidityDurationSeconds !== 0 ||
    !keystore.backupExcluded
  ) {
    issues.push(issue("android-local-confirmation-screen", "android_keystore_binding_missing", "Android local confirmation must bind signing keys to non-exportable Android Keystore per-use auth"));
  }

  const telemetry = declaration.telemetry;
  if (
    !telemetry?.noPlaintextTokenLogs ||
    !telemetry.noAccountIdTelemetry ||
    !telemetry.noDeviceIdTelemetry ||
    !telemetry.noChallengeBodyTelemetry ||
    !telemetry.noSignatureMaterialTelemetry
  ) {
    issues.push(issue("android-local-confirmation-screen", "telemetry_redaction_missing", "Android local-confirmation screen must redact token, account, device, challenge, and signature material"));
  }

  const rollback = declaration.rollback;
  if (
    rollback?.rollbackTargetState !== "challenge_submit_public/disabled" ||
    !rollback.localAuthFailureRollback ||
    !rollback.cancelRollback ||
    !rollback.discardSignedEnvelopeRollback ||
    !rollback.encryptedPreviewFinishRollback
  ) {
    issues.push(issue("android-local-confirmation-screen", "rollback_policy_missing", "Android local-confirmation screen must rollback safely to disabled public bootstrap state"));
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
    issues.push(issue("android-local-confirmation-screen", "runtime_guard_missing", "Android local-confirmation screen runtime guards must all be true"));
  }

  const scenarioNames = declaration.reducerHarness.scenarioTraces?.map((scenario) => scenario.name) ?? [];
  for (const name of scenarioNames) {
    if (!declaration.reducerScenarioNames.includes(name)) {
      issues.push(issue("android-local-confirmation-screen", "scenario_trace_mismatch", `Android screen must include reducer scenario ${name}`, name));
    }
  }

  for (const scenario of declaration.reducerHarness.scenarioTraces ?? []) {
    const run = runDeviceLifecycleTokenBootstrapNativeLocalConfirmationScenarioTrace(
      declaration.reducerHarness.stateMachine,
      scenario,
    );
    if (run.status !== "scenario_passed" || run.finalScreenState !== "rollback_to_disabled" || run.finalSdkState !== "rollback_to_disabled") {
      issues.push(issue("android-local-confirmation-screen", "scenario_trace_mismatch", `Android reducer scenario ${scenario.name} must pass and rollback`, scenario.name));
    }
  }
}

function evaluateSources(
  sources: DeviceLifecycleTokenBootstrapAndroidLocalConfirmationScreenSourceSnapshot,
  issues: DeviceLifecycleTokenBootstrapAndroidLocalConfirmationScreenIssue[],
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
  if (verifySource && !verifySource.includes('["run", "check:token-bootstrap-android-local-confirmation-screen"]')) {
    issues.push(issue(
      "verify-script",
      "verify_preflight_missing",
      "full verify must run token-bootstrap Android local-confirmation screen preflight",
    ));
  }

  const ciSource = requireSource(issues, "ci-workflow", sources.ci_workflow_source);
  if (ciSource) {
    if (!ciSource.includes("Run token bootstrap android-local-confirmation-screen preflight")) {
      issues.push(issue(
        "ci-workflow",
        "ci_preflight_missing",
        "CI must expose token-bootstrap android-local-confirmation-screen as a named preflight",
      ));
    }
    if (!ciSource.includes("npm run check:token-bootstrap-android-local-confirmation-screen")) {
      issues.push(issue(
        "ci-workflow",
        "ci_preflight_missing",
        "CI must run token-bootstrap Android local-confirmation screen preflight",
      ));
    }
  }

  const deploySource = requireSource(issues, "deploy-script", sources.deploy_script_source);
  if (deploySource) {
    if (!deploySource.includes("CHECK_TOKEN_BOOTSTRAP_ANDROID_LOCAL_CONFIRMATION_SCREEN")) {
      issues.push(issue(
        "deploy-script",
        "deploy_preflight_missing",
        "deploy script must expose Android local-confirmation screen emergency override",
      ));
    }
    if (!deploySource.includes("npm run check:token-bootstrap-android-local-confirmation-screen")) {
      issues.push(issue(
        "deploy-script",
        "deploy_preflight_missing",
        "deploy script must run token-bootstrap Android local-confirmation screen preflight",
      ));
    }
  }
}

export function createDeviceLifecycleTokenBootstrapAndroidLocalConfirmationScreenDeclaration():
  DeviceLifecycleTokenBootstrapAndroidLocalConfirmationScreenDeclaration {
  const reducerHarness = createDeviceLifecycleTokenBootstrapNativeLocalConfirmationReducerHarnessDeclaration();
  return {
    v: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_ANDROID_LOCAL_CONFIRMATION_SCREEN_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_ANDROID_LOCAL_CONFIRMATION_SCREEN_KIND,
    platform: "android",
    screenName: "phantom-android-token-bootstrap-local-confirmation-screen",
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
      usesBiometricPrompt: true,
      deviceCredentialAllowed: true,
      freshUserPresencePerSignature: true,
      cryptoObjectBoundToSigningKey: true,
      localAuthBeforeSigning: true,
      cancelIsNonDestructive: true,
    },
    keystore: {
      usesAndroidKeystore: true,
      signingKeyNonExportable: true,
      keyUseRequiresAuth: true,
      authValidityDurationSeconds: 0,
      backupExcluded: true,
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

export function createDeviceLifecycleTokenBootstrapAndroidLocalConfirmationScreenFixtureSet():
  DeviceLifecycleTokenBootstrapAndroidLocalConfirmationScreenFixtureSet {
  return {
    v: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_ANDROID_LOCAL_CONFIRMATION_SCREEN_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_ANDROID_LOCAL_CONFIRMATION_SCREEN_FIXTURE_KIND,
    required_native_local_confirmation_reducer_status: "native_local_confirmation_reducer_harness_ready",
    required_screen_bindings: REQUIRED_SCREEN_BINDINGS,
    required_challenge_fields: REQUIRED_CHALLENGE_FIELDS,
    forbidden_current_public_markers: FORBIDDEN_CURRENT_PUBLIC_MARKERS,
    required_contract_markers: REQUIRED_CONTRACT_MARKERS,
    required_operations_markers: REQUIRED_OPERATIONS_MARKERS,
    negative_fixture_cases: [
      {
        name: "missing-biometric-prompt",
        expected_issue_statuses: ["android_biometric_prompt_missing"],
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

export function evaluateDeviceLifecycleTokenBootstrapAndroidLocalConfirmationScreen(
  input: DeviceLifecycleTokenBootstrapAndroidLocalConfirmationScreenInput,
): DeviceLifecycleTokenBootstrapAndroidLocalConfirmationScreenEvaluation {
  const issues: DeviceLifecycleTokenBootstrapAndroidLocalConfirmationScreenIssue[] = [];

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
    status: "android_local_confirmation_screen_prototype_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  };
}
