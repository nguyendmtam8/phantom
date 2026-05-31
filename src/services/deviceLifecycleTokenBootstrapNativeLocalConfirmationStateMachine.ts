import {
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationReferencePrototypes,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationPrototypeDeclaration,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationPrototypeEvaluation,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationScreenState,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkState,
} from "./deviceLifecycleTokenBootstrapNativeLocalConfirmationPrototype.js";

export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_STATE_MACHINE_VERSION = 1;
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_STATE_MACHINE_KIND =
  "device-lifecycle-token-bootstrap-native-local-confirmation-state-machine";
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_STATE_MACHINE_FIXTURE_KIND =
  "device-lifecycle-token-bootstrap-native-local-confirmation-state-machine-fixtures";

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationTransition<
  State extends string = string,
  Event extends string = string,
> {
  from: State;
  to: State;
  event: Event;
}

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationScreenEvent =
  | "review_challenge"
  | "cancel_review"
  | "local_auth_success"
  | "local_auth_failed"
  | "approve"
  | "cancel_approval"
  | "prepare_encrypted_delivery_preview"
  | "discard_signed_envelope"
  | "finish_or_abort";

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkEvent =
  | "load_challenge"
  | "start_local_confirmation"
  | "cancel_challenge"
  | "local_auth_success"
  | "local_auth_failed"
  | "build_signed_envelope"
  | "prepare_encrypted_delivery"
  | "discard_signed_envelope"
  | "finish_or_abort";

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachineGuards {
  requiresChallengeReviewBeforeLocalAuth: boolean;
  requiresLocalAuthBeforeApproval: boolean;
  requiresExplicitApprovalBeforeSigning: boolean;
  signingIsLocalOnly: boolean;
  noSubmitTransition: boolean;
  noDirectReviewToSigning: boolean;
  noAuthBypassTransition: boolean;
  rollbackFromEveryNonTerminalState: boolean;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachineDeclaration {
  v: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_STATE_MACHINE_VERSION;
  kind: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_STATE_MACHINE_KIND | string;
  machineName: "@phantom/native-token-bootstrap-local-confirmation-state-machine" | string;
  currentServerState: "challenge_submit_public/disabled" | string;
  publicTokenIssuance: "disabled" | "enabled";
  networkAccess: "forbidden" | "allowed";
  productionMutation: "forbidden" | "allowed";
  persistentStorageWrites: "forbidden" | "allowed";
  localConfirmationPrototypes: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationPrototypeDeclaration[];
  screenTransitions: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationTransition<
    DeviceLifecycleTokenBootstrapNativeLocalConfirmationScreenState,
    DeviceLifecycleTokenBootstrapNativeLocalConfirmationScreenEvent
  >[];
  sdkTransitions: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationTransition<
    DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkState,
    DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkEvent
  >[];
  forbiddenScreenTransitions: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationTransition<
    DeviceLifecycleTokenBootstrapNativeLocalConfirmationScreenState,
    "forbidden_bypass"
  >[];
  forbiddenSdkTransitions: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationTransition<
    DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkState,
    "forbidden_bypass"
  >[];
  guards: DeviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachineGuards;
}

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachineIssueStatus =
  | "state_machine_version_mismatch"
  | "state_machine_kind_mismatch"
  | "state_machine_name_mismatch"
  | "invalid_current_state"
  | "public_issuance_enabled"
  | "network_or_mutation_allowed"
  | "persistent_storage_write_allowed"
  | "native_local_confirmation_prototype_missing"
  | "native_local_confirmation_prototype_not_ready"
  | "source_missing"
  | "current_public_issuance_marker_forbidden"
  | "prototype_mismatch"
  | "screen_transition_missing"
  | "sdk_transition_missing"
  | "forbidden_transition_allowed"
  | "guard_missing"
  | "contract_marker_missing"
  | "operations_marker_missing"
  | "verify_preflight_missing"
  | "ci_preflight_missing"
  | "deploy_preflight_missing";

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachineComponent =
  | "local-confirmation-state-machine"
  | "native-local-confirmation-prototype"
  | "current-public-server"
  | "contract-document"
  | "operations-runbook"
  | "verify-script"
  | "ci-workflow"
  | "deploy-script";

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachineIssue {
  component: DeviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachineComponent;
  status: DeviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachineIssueStatus;
  detail: string;
  ref?: string;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachineSourceSnapshot {
  current_public_server_source?: string;
  contract_document_source?: string;
  operations_runbook_source?: string;
  verify_script_source?: string;
  ci_workflow_source?: string;
  deploy_script_source?: string;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachineInput {
  declaration: DeviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachineDeclaration;
  sources: DeviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachineSourceSnapshot;
  native_local_confirmation_prototype_evaluation?: DeviceLifecycleTokenBootstrapNativeLocalConfirmationPrototypeEvaluation;
}

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachineEvaluation =
  | {
      status: "native_local_confirmation_state_machine_ready";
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
      issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachineIssue[];
    };

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachineNegativeFixtureCase {
  name: string;
  expected_issue_statuses: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachineIssueStatus[];
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachineFixtureSet {
  v: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_STATE_MACHINE_VERSION;
  kind: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_STATE_MACHINE_FIXTURE_KIND;
  required_native_local_confirmation_prototype_status: "native_local_confirmation_prototype_ready";
  required_screen_transitions: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationTransition<
    DeviceLifecycleTokenBootstrapNativeLocalConfirmationScreenState,
    DeviceLifecycleTokenBootstrapNativeLocalConfirmationScreenEvent
  >[];
  required_sdk_transitions: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationTransition<
    DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkState,
    DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkEvent
  >[];
  forbidden_screen_transitions: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationTransition<
    DeviceLifecycleTokenBootstrapNativeLocalConfirmationScreenState,
    "forbidden_bypass"
  >[];
  forbidden_sdk_transitions: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationTransition<
    DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkState,
    "forbidden_bypass"
  >[];
  forbidden_current_public_markers: readonly string[];
  required_contract_markers: readonly string[];
  required_operations_markers: readonly string[];
  negative_fixture_cases: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachineNegativeFixtureCase[];
}

const REQUIRED_SCREEN_TRANSITIONS = [
  { from: "challenge_context_review", to: "platform_local_auth_prompt", event: "review_challenge" },
  { from: "challenge_context_review", to: "rollback_to_disabled", event: "cancel_review" },
  { from: "platform_local_auth_prompt", to: "explicit_approve_or_cancel", event: "local_auth_success" },
  { from: "platform_local_auth_prompt", to: "rollback_to_disabled", event: "local_auth_failed" },
  { from: "explicit_approve_or_cancel", to: "signed_envelope_ready_local_only", event: "approve" },
  { from: "explicit_approve_or_cancel", to: "rollback_to_disabled", event: "cancel_approval" },
  { from: "signed_envelope_ready_local_only", to: "encrypted_delivery_preview", event: "prepare_encrypted_delivery_preview" },
  { from: "signed_envelope_ready_local_only", to: "rollback_to_disabled", event: "discard_signed_envelope" },
  { from: "encrypted_delivery_preview", to: "rollback_to_disabled", event: "finish_or_abort" },
] as const satisfies readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationTransition<
  DeviceLifecycleTokenBootstrapNativeLocalConfirmationScreenState,
  DeviceLifecycleTokenBootstrapNativeLocalConfirmationScreenEvent
>[];

const REQUIRED_SDK_TRANSITIONS = [
  { from: "idle_disabled", to: "challenge_loaded_readonly", event: "load_challenge" },
  { from: "challenge_loaded_readonly", to: "awaiting_local_confirmation", event: "start_local_confirmation" },
  { from: "challenge_loaded_readonly", to: "rollback_to_disabled", event: "cancel_challenge" },
  { from: "awaiting_local_confirmation", to: "local_confirmation_approved", event: "local_auth_success" },
  { from: "awaiting_local_confirmation", to: "rollback_to_disabled", event: "local_auth_failed" },
  { from: "local_confirmation_approved", to: "signing_envelope_local_only", event: "build_signed_envelope" },
  { from: "signing_envelope_local_only", to: "awaiting_encrypted_delivery", event: "prepare_encrypted_delivery" },
  { from: "signing_envelope_local_only", to: "rollback_to_disabled", event: "discard_signed_envelope" },
  { from: "awaiting_encrypted_delivery", to: "rollback_to_disabled", event: "finish_or_abort" },
] as const satisfies readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationTransition<
  DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkState,
  DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkEvent
>[];

const FORBIDDEN_SCREEN_TRANSITIONS = [
  { from: "challenge_context_review", to: "signed_envelope_ready_local_only", event: "forbidden_bypass" },
  { from: "platform_local_auth_prompt", to: "signed_envelope_ready_local_only", event: "forbidden_bypass" },
  { from: "explicit_approve_or_cancel", to: "encrypted_delivery_preview", event: "forbidden_bypass" },
] as const satisfies readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationTransition<
  DeviceLifecycleTokenBootstrapNativeLocalConfirmationScreenState,
  "forbidden_bypass"
>[];

const FORBIDDEN_SDK_TRANSITIONS = [
  { from: "idle_disabled", to: "signing_envelope_local_only", event: "forbidden_bypass" },
  { from: "challenge_loaded_readonly", to: "signing_envelope_local_only", event: "forbidden_bypass" },
  { from: "awaiting_local_confirmation", to: "signing_envelope_local_only", event: "forbidden_bypass" },
] as const satisfies readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationTransition<
  DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkState,
  "forbidden_bypass"
>[];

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
  "native_local_confirmation_state_machine",
  "shared native token-bootstrap local-confirmation state-machine harness",
  "validates allowed transitions between checked screen/SDK states",
  "challenge_submit_public/disabled",
  "no network access",
  "no production mutation",
  "no public token issuance",
] as const;

const REQUIRED_OPERATIONS_MARKERS = [
  "native_local_confirmation_state_machine",
  "npm run check:token-bootstrap-native-local-confirmation-state-machine",
  "CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_STATE_MACHINE=0",
  "shared native token-bootstrap local-confirmation state-machine harness",
  "challenge_submit_public/disabled",
] as const;

function issue(
  component: DeviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachineComponent,
  status: DeviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachineIssueStatus,
  detail: string,
  ref?: string,
): DeviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachineIssue {
  return { component, status, detail, ref };
}

function requireSource(
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachineIssue[],
  component: DeviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachineComponent,
  source: string | undefined,
): string | null {
  if (!source) {
    issues.push(issue(component, "source_missing", `${component} source is required for native local-confirmation state-machine checks`));
    return null;
  }
  return source;
}

function transitionKey(transition: DeviceLifecycleTokenBootstrapNativeLocalConfirmationTransition): string {
  return `${transition.from}->${transition.to}:${transition.event}`;
}

function hasTransition(
  transitions: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationTransition[],
  required: DeviceLifecycleTokenBootstrapNativeLocalConfirmationTransition,
): boolean {
  return transitions.some((transition) => transitionKey(transition) === transitionKey(required));
}

function hasEdge(
  transitions: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationTransition[],
  forbidden: DeviceLifecycleTokenBootstrapNativeLocalConfirmationTransition,
): boolean {
  return transitions.some((transition) => transition.from === forbidden.from && transition.to === forbidden.to);
}

function evaluateDependency(
  input: DeviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachineInput,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachineIssue[],
) {
  if (!input.native_local_confirmation_prototype_evaluation) {
    issues.push(issue(
      "native-local-confirmation-prototype",
      "native_local_confirmation_prototype_missing",
      "native local-confirmation state machine must depend on native local-confirmation prototype readiness",
    ));
    return;
  }

  if (input.native_local_confirmation_prototype_evaluation.status !== "native_local_confirmation_prototype_ready") {
    issues.push(issue(
      "native-local-confirmation-prototype",
      "native_local_confirmation_prototype_not_ready",
      "native local-confirmation prototypes must be ready before the shared state machine is accepted",
    ));
  }
}

function evaluateDeclaration(
  declaration: DeviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachineDeclaration,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachineIssue[],
) {
  if (declaration.v !== DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_STATE_MACHINE_VERSION) {
    issues.push(issue("local-confirmation-state-machine", "state_machine_version_mismatch", "native local-confirmation state-machine version mismatch"));
  }
  if (declaration.kind !== DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_STATE_MACHINE_KIND) {
    issues.push(issue("local-confirmation-state-machine", "state_machine_kind_mismatch", "native local-confirmation state-machine kind mismatch"));
  }
  if (declaration.machineName !== "@phantom/native-token-bootstrap-local-confirmation-state-machine") {
    issues.push(issue("local-confirmation-state-machine", "state_machine_name_mismatch", "native local-confirmation state-machine name mismatch"));
  }
  if (declaration.currentServerState !== "challenge_submit_public/disabled") {
    issues.push(issue("local-confirmation-state-machine", "invalid_current_state", "native local-confirmation state machine must remain scoped to disabled public bootstrap state"));
  }
  if (declaration.publicTokenIssuance !== "disabled") {
    issues.push(issue("local-confirmation-state-machine", "public_issuance_enabled", "native local-confirmation state machine must not enable public token issuance"));
  }
  if (declaration.networkAccess !== "forbidden" || declaration.productionMutation !== "forbidden") {
    issues.push(issue("local-confirmation-state-machine", "network_or_mutation_allowed", "native local-confirmation state machine must not allow network access or production mutation"));
  }
  if (declaration.persistentStorageWrites !== "forbidden") {
    issues.push(issue("local-confirmation-state-machine", "persistent_storage_write_allowed", "native local-confirmation state machine must not write persistent platform storage"));
  }
  if (JSON.stringify(declaration.localConfirmationPrototypes) !== JSON.stringify(createDeviceLifecycleTokenBootstrapNativeLocalConfirmationReferencePrototypes())) {
    issues.push(issue("local-confirmation-state-machine", "prototype_mismatch", "native local-confirmation state machine must consume the checked platform prototypes"));
  }

  for (const transition of REQUIRED_SCREEN_TRANSITIONS) {
    if (!hasTransition(declaration.screenTransitions, transition)) {
      issues.push(issue("local-confirmation-state-machine", "screen_transition_missing", `missing required screen transition ${transitionKey(transition)}`, transitionKey(transition)));
    }
  }

  for (const transition of REQUIRED_SDK_TRANSITIONS) {
    if (!hasTransition(declaration.sdkTransitions, transition)) {
      issues.push(issue("local-confirmation-state-machine", "sdk_transition_missing", `missing required SDK transition ${transitionKey(transition)}`, transitionKey(transition)));
    }
  }

  for (const transition of FORBIDDEN_SCREEN_TRANSITIONS) {
    if (hasEdge(declaration.screenTransitions, transition)) {
      issues.push(issue("local-confirmation-state-machine", "forbidden_transition_allowed", `forbidden screen bypass transition is allowed: ${transition.from}->${transition.to}`, `${transition.from}->${transition.to}`));
    }
  }

  for (const transition of FORBIDDEN_SDK_TRANSITIONS) {
    if (hasEdge(declaration.sdkTransitions, transition)) {
      issues.push(issue("local-confirmation-state-machine", "forbidden_transition_allowed", `forbidden SDK bypass transition is allowed: ${transition.from}->${transition.to}`, `${transition.from}->${transition.to}`));
    }
  }

  const guards = declaration.guards;
  if (
    !guards?.requiresChallengeReviewBeforeLocalAuth ||
    !guards.requiresLocalAuthBeforeApproval ||
    !guards.requiresExplicitApprovalBeforeSigning ||
    !guards.signingIsLocalOnly ||
    !guards.noSubmitTransition ||
    !guards.noDirectReviewToSigning ||
    !guards.noAuthBypassTransition ||
    !guards.rollbackFromEveryNonTerminalState
  ) {
    issues.push(issue("local-confirmation-state-machine", "guard_missing", "native local-confirmation state-machine guards must all be true"));
  }
}

function evaluateSources(
  sources: DeviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachineSourceSnapshot,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachineIssue[],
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
  if (verifySource && !verifySource.includes('["run", "check:token-bootstrap-native-local-confirmation-state-machine"]')) {
    issues.push(issue(
      "verify-script",
      "verify_preflight_missing",
      "full verify must run token-bootstrap native local-confirmation state-machine preflight",
    ));
  }

  const ciSource = requireSource(issues, "ci-workflow", sources.ci_workflow_source);
  if (ciSource) {
    if (!ciSource.includes("Run token bootstrap native-local-confirmation-state-machine preflight")) {
      issues.push(issue(
        "ci-workflow",
        "ci_preflight_missing",
        "CI must expose token-bootstrap native-local-confirmation-state-machine as a named preflight",
      ));
    }
    if (!ciSource.includes("npm run check:token-bootstrap-native-local-confirmation-state-machine")) {
      issues.push(issue(
        "ci-workflow",
        "ci_preflight_missing",
        "CI must run token-bootstrap native local-confirmation state-machine preflight",
      ));
    }
  }

  const deploySource = requireSource(issues, "deploy-script", sources.deploy_script_source);
  if (deploySource) {
    if (!deploySource.includes("CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_STATE_MACHINE")) {
      issues.push(issue(
        "deploy-script",
        "deploy_preflight_missing",
        "deploy script must expose native local-confirmation state-machine emergency override",
      ));
    }
    if (!deploySource.includes("npm run check:token-bootstrap-native-local-confirmation-state-machine")) {
      issues.push(issue(
        "deploy-script",
        "deploy_preflight_missing",
        "deploy script must run token-bootstrap native local-confirmation state-machine preflight",
      ));
    }
  }
}

export function createDeviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachineDeclaration():
  DeviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachineDeclaration {
  return {
    v: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_STATE_MACHINE_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_STATE_MACHINE_KIND,
    machineName: "@phantom/native-token-bootstrap-local-confirmation-state-machine",
    currentServerState: "challenge_submit_public/disabled",
    publicTokenIssuance: "disabled",
    networkAccess: "forbidden",
    productionMutation: "forbidden",
    persistentStorageWrites: "forbidden",
    localConfirmationPrototypes: createDeviceLifecycleTokenBootstrapNativeLocalConfirmationReferencePrototypes(),
    screenTransitions: REQUIRED_SCREEN_TRANSITIONS,
    sdkTransitions: REQUIRED_SDK_TRANSITIONS,
    forbiddenScreenTransitions: FORBIDDEN_SCREEN_TRANSITIONS,
    forbiddenSdkTransitions: FORBIDDEN_SDK_TRANSITIONS,
    guards: {
      requiresChallengeReviewBeforeLocalAuth: true,
      requiresLocalAuthBeforeApproval: true,
      requiresExplicitApprovalBeforeSigning: true,
      signingIsLocalOnly: true,
      noSubmitTransition: true,
      noDirectReviewToSigning: true,
      noAuthBypassTransition: true,
      rollbackFromEveryNonTerminalState: true,
    },
  };
}

export function createDeviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachineFixtureSet():
  DeviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachineFixtureSet {
  return {
    v: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_STATE_MACHINE_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_STATE_MACHINE_FIXTURE_KIND,
    required_native_local_confirmation_prototype_status: "native_local_confirmation_prototype_ready",
    required_screen_transitions: REQUIRED_SCREEN_TRANSITIONS,
    required_sdk_transitions: REQUIRED_SDK_TRANSITIONS,
    forbidden_screen_transitions: FORBIDDEN_SCREEN_TRANSITIONS,
    forbidden_sdk_transitions: FORBIDDEN_SDK_TRANSITIONS,
    forbidden_current_public_markers: FORBIDDEN_CURRENT_PUBLIC_MARKERS,
    required_contract_markers: REQUIRED_CONTRACT_MARKERS,
    required_operations_markers: REQUIRED_OPERATIONS_MARKERS,
    negative_fixture_cases: [
      {
        name: "missing-screen-transition",
        expected_issue_statuses: ["screen_transition_missing"],
      },
      {
        name: "missing-sdk-transition",
        expected_issue_statuses: ["sdk_transition_missing"],
      },
      {
        name: "review-to-signing-bypass",
        expected_issue_statuses: ["forbidden_transition_allowed"],
      },
      {
        name: "native-local-confirmation-prototype-not-ready",
        expected_issue_statuses: ["native_local_confirmation_prototype_not_ready"],
      },
      {
        name: "current-public-runtime-marker",
        expected_issue_statuses: ["current_public_issuance_marker_forbidden"],
      },
    ],
  };
}

export function evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachine(
  input: DeviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachineInput,
): DeviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachineEvaluation {
  const issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachineIssue[] = [];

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
    status: "native_local_confirmation_state_machine_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  };
}

export function isDeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkTransitionAllowed(
  declaration: DeviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachineDeclaration,
  from: DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkState,
  to: DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkState,
  event: DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkEvent,
): boolean {
  return hasTransition(declaration.sdkTransitions, { from, to, event });
}
