import {
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachineDeclaration,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationScreenEvent,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkEvent,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachineDeclaration,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachineEvaluation,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationTransition,
} from "./deviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachine.js";
import {
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationScreenState,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkState,
} from "./deviceLifecycleTokenBootstrapNativeLocalConfirmationPrototype.js";

export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_REDUCER_VERSION = 1;
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_REDUCER_KIND =
  "device-lifecycle-token-bootstrap-native-local-confirmation-reducer";
export const DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_REDUCER_FIXTURE_KIND =
  "device-lifecycle-token-bootstrap-native-local-confirmation-reducer-fixtures";

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationScenarioName =
  | "happy-path-preview-then-rollback"
  | "local-auth-failure-rollback"
  | "challenge-review-cancel-rollback"
  | "signed-envelope-discard-rollback";

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationScenarioStep<
  State extends string = string,
  Event extends string = string,
> {
  from: State;
  event: Event;
  to: State;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationScenarioTrace {
  name: DeviceLifecycleTokenBootstrapNativeLocalConfirmationScenarioName | string;
  description: string;
  screenTrace: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationScenarioStep<
    DeviceLifecycleTokenBootstrapNativeLocalConfirmationScreenState,
    string
  >[];
  sdkTrace: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationScenarioStep<
    DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkState,
    string
  >[];
  expectedFinalScreenState: "rollback_to_disabled" | string;
  expectedFinalSdkState: "rollback_to_disabled" | string;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationReducerGuards {
  deterministicReducer: boolean;
  rejectsUnknownTransitions: boolean;
  returnsTypedInvalidTransition: boolean;
  scenarioTracesRequired: boolean;
  scenarioFinalRollbackRequired: boolean;
  noSubmitAction: boolean;
  noNetworkAccess: boolean;
  noProductionMutation: boolean;
  noPersistentStorageWrites: boolean;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationReducerHarnessDeclaration {
  v: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_REDUCER_VERSION;
  kind: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_REDUCER_KIND | string;
  harnessName: "@phantom/native-token-bootstrap-local-confirmation-reducer" | string;
  currentServerState: "challenge_submit_public/disabled" | string;
  publicTokenIssuance: "disabled" | "enabled";
  networkAccess: "forbidden" | "allowed";
  productionMutation: "forbidden" | "allowed";
  persistentStorageWrites: "forbidden" | "allowed";
  stateMachine: DeviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachineDeclaration;
  initialScreenState: "challenge_context_review" | string;
  initialSdkState: "idle_disabled" | string;
  terminalRollbackState: "rollback_to_disabled" | string;
  scenarioTraces: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationScenarioTrace[];
  reducerGuards: DeviceLifecycleTokenBootstrapNativeLocalConfirmationReducerGuards;
}

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationReducerIssueStatus =
  | "reducer_version_mismatch"
  | "reducer_kind_mismatch"
  | "reducer_name_mismatch"
  | "invalid_current_state"
  | "public_issuance_enabled"
  | "network_or_mutation_allowed"
  | "persistent_storage_write_allowed"
  | "native_local_confirmation_state_machine_missing"
  | "native_local_confirmation_state_machine_not_ready"
  | "state_machine_mismatch"
  | "initial_state_mismatch"
  | "scenario_missing"
  | "scenario_step_not_allowed"
  | "scenario_expected_state_mismatch"
  | "scenario_final_state_not_rollback"
  | "submit_step_forbidden"
  | "reducer_guard_missing"
  | "source_missing"
  | "current_public_issuance_marker_forbidden"
  | "contract_marker_missing"
  | "operations_marker_missing"
  | "verify_preflight_missing"
  | "ci_preflight_missing"
  | "deploy_preflight_missing";

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationReducerComponent =
  | "local-confirmation-reducer-harness"
  | "native-local-confirmation-state-machine"
  | "scenario-trace"
  | "current-public-server"
  | "contract-document"
  | "operations-runbook"
  | "verify-script"
  | "ci-workflow"
  | "deploy-script";

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationReducerIssue {
  component: DeviceLifecycleTokenBootstrapNativeLocalConfirmationReducerComponent;
  status: DeviceLifecycleTokenBootstrapNativeLocalConfirmationReducerIssueStatus;
  detail: string;
  scenario?: string;
  ref?: string;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationReducerSourceSnapshot {
  current_public_server_source?: string;
  contract_document_source?: string;
  operations_runbook_source?: string;
  verify_script_source?: string;
  ci_workflow_source?: string;
  deploy_script_source?: string;
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationReducerInput {
  declaration: DeviceLifecycleTokenBootstrapNativeLocalConfirmationReducerHarnessDeclaration;
  sources: DeviceLifecycleTokenBootstrapNativeLocalConfirmationReducerSourceSnapshot;
  native_local_confirmation_state_machine_evaluation?: DeviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachineEvaluation;
}

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationReducerEvaluation =
  | {
      status: "native_local_confirmation_reducer_harness_ready";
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
      issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationReducerIssue[];
    };

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationReducerNegativeFixtureCase {
  name: string;
  expected_issue_statuses: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationReducerIssueStatus[];
}

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationReducerFixtureSet {
  v: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_REDUCER_VERSION;
  kind: typeof DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_REDUCER_FIXTURE_KIND;
  required_native_local_confirmation_state_machine_status: "native_local_confirmation_state_machine_ready";
  required_scenario_names: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationScenarioName[];
  required_terminal_rollback_state: "rollback_to_disabled";
  forbidden_current_public_markers: readonly string[];
  required_contract_markers: readonly string[];
  required_operations_markers: readonly string[];
  negative_fixture_cases: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationReducerNegativeFixtureCase[];
}

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationReducerTransitionResult<
  State extends string = string,
  Event extends string = string,
> =
  | {
      status: "transition_applied";
      from: State;
      event: Event;
      to: State;
    }
  | {
      status: "transition_rejected";
      from: State;
      event: Event;
      reason: "transition_not_allowed";
      allowed_events: readonly string[];
    };

export interface DeviceLifecycleTokenBootstrapNativeLocalConfirmationScenarioRunIssue {
  layer: "screen" | "sdk";
  status: "unexpected_start_state" | "transition_not_allowed" | "expected_state_mismatch";
  stepIndex: number;
  detail: string;
}

export type DeviceLifecycleTokenBootstrapNativeLocalConfirmationScenarioRun =
  | {
      status: "scenario_passed";
      name: string;
      finalScreenState: DeviceLifecycleTokenBootstrapNativeLocalConfirmationScreenState;
      finalSdkState: DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkState;
      issues: [];
    }
  | {
      status: "scenario_failed";
      name: string;
      finalScreenState: string;
      finalSdkState: string;
      issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationScenarioRunIssue[];
    };

const REQUIRED_SCENARIO_NAMES = [
  "happy-path-preview-then-rollback",
  "local-auth-failure-rollback",
  "challenge-review-cancel-rollback",
  "signed-envelope-discard-rollback",
] as const satisfies readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationScenarioName[];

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
  "native_local_confirmation_reducer_harness",
  "shared native token-bootstrap local-confirmation reducer/scenario harness",
  "runs deterministic screen/SDK scenario traces",
  "challenge_submit_public/disabled",
  "no network access",
  "no production mutation",
  "no public token issuance",
] as const;

const REQUIRED_OPERATIONS_MARKERS = [
  "native_local_confirmation_reducer_harness",
  "npm run check:token-bootstrap-native-local-confirmation-reducer",
  "CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_REDUCER=0",
  "shared native token-bootstrap local-confirmation reducer/scenario harness",
  "challenge_submit_public/disabled",
] as const;

const REFERENCE_SCENARIOS = [
  {
    name: "happy-path-preview-then-rollback",
    description: "review challenge, pass local auth, approve signing, preview encrypted delivery, then rollback to disabled state",
    screenTrace: [
      { from: "challenge_context_review", event: "review_challenge", to: "platform_local_auth_prompt" },
      { from: "platform_local_auth_prompt", event: "local_auth_success", to: "explicit_approve_or_cancel" },
      { from: "explicit_approve_or_cancel", event: "approve", to: "signed_envelope_ready_local_only" },
      { from: "signed_envelope_ready_local_only", event: "prepare_encrypted_delivery_preview", to: "encrypted_delivery_preview" },
      { from: "encrypted_delivery_preview", event: "finish_or_abort", to: "rollback_to_disabled" },
    ],
    sdkTrace: [
      { from: "idle_disabled", event: "load_challenge", to: "challenge_loaded_readonly" },
      { from: "challenge_loaded_readonly", event: "start_local_confirmation", to: "awaiting_local_confirmation" },
      { from: "awaiting_local_confirmation", event: "local_auth_success", to: "local_confirmation_approved" },
      { from: "local_confirmation_approved", event: "build_signed_envelope", to: "signing_envelope_local_only" },
      { from: "signing_envelope_local_only", event: "prepare_encrypted_delivery", to: "awaiting_encrypted_delivery" },
      { from: "awaiting_encrypted_delivery", event: "finish_or_abort", to: "rollback_to_disabled" },
    ],
    expectedFinalScreenState: "rollback_to_disabled",
    expectedFinalSdkState: "rollback_to_disabled",
  },
  {
    name: "local-auth-failure-rollback",
    description: "review challenge, fail local auth, then rollback without signing",
    screenTrace: [
      { from: "challenge_context_review", event: "review_challenge", to: "platform_local_auth_prompt" },
      { from: "platform_local_auth_prompt", event: "local_auth_failed", to: "rollback_to_disabled" },
    ],
    sdkTrace: [
      { from: "idle_disabled", event: "load_challenge", to: "challenge_loaded_readonly" },
      { from: "challenge_loaded_readonly", event: "start_local_confirmation", to: "awaiting_local_confirmation" },
      { from: "awaiting_local_confirmation", event: "local_auth_failed", to: "rollback_to_disabled" },
    ],
    expectedFinalScreenState: "rollback_to_disabled",
    expectedFinalSdkState: "rollback_to_disabled",
  },
  {
    name: "challenge-review-cancel-rollback",
    description: "cancel during challenge review and rollback without local auth or signing",
    screenTrace: [
      { from: "challenge_context_review", event: "cancel_review", to: "rollback_to_disabled" },
    ],
    sdkTrace: [
      { from: "idle_disabled", event: "load_challenge", to: "challenge_loaded_readonly" },
      { from: "challenge_loaded_readonly", event: "cancel_challenge", to: "rollback_to_disabled" },
    ],
    expectedFinalScreenState: "rollback_to_disabled",
    expectedFinalSdkState: "rollback_to_disabled",
  },
  {
    name: "signed-envelope-discard-rollback",
    description: "discard a local-only signed envelope before encrypted delivery and rollback",
    screenTrace: [
      { from: "challenge_context_review", event: "review_challenge", to: "platform_local_auth_prompt" },
      { from: "platform_local_auth_prompt", event: "local_auth_success", to: "explicit_approve_or_cancel" },
      { from: "explicit_approve_or_cancel", event: "approve", to: "signed_envelope_ready_local_only" },
      { from: "signed_envelope_ready_local_only", event: "discard_signed_envelope", to: "rollback_to_disabled" },
    ],
    sdkTrace: [
      { from: "idle_disabled", event: "load_challenge", to: "challenge_loaded_readonly" },
      { from: "challenge_loaded_readonly", event: "start_local_confirmation", to: "awaiting_local_confirmation" },
      { from: "awaiting_local_confirmation", event: "local_auth_success", to: "local_confirmation_approved" },
      { from: "local_confirmation_approved", event: "build_signed_envelope", to: "signing_envelope_local_only" },
      { from: "signing_envelope_local_only", event: "discard_signed_envelope", to: "rollback_to_disabled" },
    ],
    expectedFinalScreenState: "rollback_to_disabled",
    expectedFinalSdkState: "rollback_to_disabled",
  },
] as const satisfies readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationScenarioTrace[];

function issue(
  component: DeviceLifecycleTokenBootstrapNativeLocalConfirmationReducerComponent,
  status: DeviceLifecycleTokenBootstrapNativeLocalConfirmationReducerIssueStatus,
  detail: string,
  extras: Partial<Omit<DeviceLifecycleTokenBootstrapNativeLocalConfirmationReducerIssue, "component" | "status" | "detail">> = {},
): DeviceLifecycleTokenBootstrapNativeLocalConfirmationReducerIssue {
  return { component, status, detail, ...extras };
}

function requireSource(
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationReducerIssue[],
  component: DeviceLifecycleTokenBootstrapNativeLocalConfirmationReducerComponent,
  source: string | undefined,
): string | null {
  if (!source) {
    issues.push(issue(component, "source_missing", `${component} source is required for native local-confirmation reducer checks`));
    return null;
  }
  return source;
}

function reduceTransition<State extends string, Event extends string>(
  transitions: readonly DeviceLifecycleTokenBootstrapNativeLocalConfirmationTransition<State, Event>[] | undefined,
  from: State,
  event: Event,
): DeviceLifecycleTokenBootstrapNativeLocalConfirmationReducerTransitionResult<State, Event> {
  const transitionList = transitions ?? [];
  const transition = transitionList.find((candidate) => candidate.from === from && candidate.event === event);
  if (transition) {
    return {
      status: "transition_applied",
      from,
      event,
      to: transition.to,
    };
  }

  return {
    status: "transition_rejected",
    from,
    event,
    reason: "transition_not_allowed",
    allowed_events: transitionList
      .filter((candidate) => candidate.from === from)
      .map((candidate) => candidate.event),
  };
}

function stepContainsSubmitMarker(step: DeviceLifecycleTokenBootstrapNativeLocalConfirmationScenarioStep): boolean {
  return [step.from, step.event, step.to].some((value) => value.toLowerCase().includes("submit"));
}

function scenarioRunIssue(
  layer: "screen" | "sdk",
  status: DeviceLifecycleTokenBootstrapNativeLocalConfirmationScenarioRunIssue["status"],
  stepIndex: number,
  detail: string,
): DeviceLifecycleTokenBootstrapNativeLocalConfirmationScenarioRunIssue {
  return { layer, status, stepIndex, detail };
}

function evaluateDependency(
  input: DeviceLifecycleTokenBootstrapNativeLocalConfirmationReducerInput,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationReducerIssue[],
) {
  if (!input.native_local_confirmation_state_machine_evaluation) {
    issues.push(issue(
      "native-local-confirmation-state-machine",
      "native_local_confirmation_state_machine_missing",
      "native local-confirmation reducer harness must depend on native local-confirmation state-machine readiness",
    ));
    return;
  }

  if (input.native_local_confirmation_state_machine_evaluation.status !== "native_local_confirmation_state_machine_ready") {
    issues.push(issue(
      "native-local-confirmation-state-machine",
      "native_local_confirmation_state_machine_not_ready",
      "native local-confirmation state machine must be ready before reducer scenarios are accepted",
    ));
  }
}

function evaluateDeclaration(
  declaration: DeviceLifecycleTokenBootstrapNativeLocalConfirmationReducerHarnessDeclaration,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationReducerIssue[],
) {
  if (declaration.v !== DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_REDUCER_VERSION) {
    issues.push(issue("local-confirmation-reducer-harness", "reducer_version_mismatch", "native local-confirmation reducer version mismatch"));
  }
  if (declaration.kind !== DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_REDUCER_KIND) {
    issues.push(issue("local-confirmation-reducer-harness", "reducer_kind_mismatch", "native local-confirmation reducer kind mismatch"));
  }
  if (declaration.harnessName !== "@phantom/native-token-bootstrap-local-confirmation-reducer") {
    issues.push(issue("local-confirmation-reducer-harness", "reducer_name_mismatch", "native local-confirmation reducer harness name mismatch"));
  }
  if (declaration.currentServerState !== "challenge_submit_public/disabled") {
    issues.push(issue("local-confirmation-reducer-harness", "invalid_current_state", "native local-confirmation reducer must remain scoped to disabled public bootstrap state"));
  }
  if (declaration.publicTokenIssuance !== "disabled") {
    issues.push(issue("local-confirmation-reducer-harness", "public_issuance_enabled", "native local-confirmation reducer must not enable public token issuance"));
  }
  if (declaration.networkAccess !== "forbidden" || declaration.productionMutation !== "forbidden") {
    issues.push(issue("local-confirmation-reducer-harness", "network_or_mutation_allowed", "native local-confirmation reducer must not allow network access or production mutation"));
  }
  if (declaration.persistentStorageWrites !== "forbidden") {
    issues.push(issue("local-confirmation-reducer-harness", "persistent_storage_write_allowed", "native local-confirmation reducer must not write persistent platform storage"));
  }
  if (JSON.stringify(declaration.stateMachine) !== JSON.stringify(createDeviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachineDeclaration())) {
    issues.push(issue("local-confirmation-reducer-harness", "state_machine_mismatch", "native local-confirmation reducer must consume the checked state-machine declaration"));
  }
  if (declaration.initialScreenState !== "challenge_context_review" || declaration.initialSdkState !== "idle_disabled" || declaration.terminalRollbackState !== "rollback_to_disabled") {
    issues.push(issue("local-confirmation-reducer-harness", "initial_state_mismatch", "native local-confirmation reducer initial and terminal states must remain canonical"));
  }

  const guards = declaration.reducerGuards;
  if (
    !guards?.deterministicReducer ||
    !guards.rejectsUnknownTransitions ||
    !guards.returnsTypedInvalidTransition ||
    !guards.scenarioTracesRequired ||
    !guards.scenarioFinalRollbackRequired ||
    !guards.noSubmitAction ||
    !guards.noNetworkAccess ||
    !guards.noProductionMutation ||
    !guards.noPersistentStorageWrites
  ) {
    issues.push(issue("local-confirmation-reducer-harness", "reducer_guard_missing", "native local-confirmation reducer guards must all be true"));
  }

  for (const scenarioName of REQUIRED_SCENARIO_NAMES) {
    if (!declaration.scenarioTraces.some((scenario) => scenario.name === scenarioName)) {
      issues.push(issue("scenario-trace", "scenario_missing", `missing native local-confirmation reducer scenario ${scenarioName}`, { scenario: scenarioName }));
    }
  }

  for (const scenario of declaration.scenarioTraces) {
    evaluateScenarioTrace(declaration, scenario, issues);
  }
}

function evaluateScenarioTrace(
  declaration: DeviceLifecycleTokenBootstrapNativeLocalConfirmationReducerHarnessDeclaration,
  scenario: DeviceLifecycleTokenBootstrapNativeLocalConfirmationScenarioTrace,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationReducerIssue[],
) {
  for (const step of [...scenario.screenTrace, ...scenario.sdkTrace]) {
    if (stepContainsSubmitMarker(step)) {
      issues.push(issue("scenario-trace", "submit_step_forbidden", "native local-confirmation reducer scenarios must not contain submit actions", {
        scenario: scenario.name,
        ref: `${step.from}->${step.to}:${step.event}`,
      }));
    }
  }

  const result = runDeviceLifecycleTokenBootstrapNativeLocalConfirmationScenarioTrace(declaration.stateMachine, scenario);
  if (result.status === "scenario_failed") {
    for (const runIssue of result.issues) {
      issues.push(issue("scenario-trace", runIssue.status === "transition_not_allowed" ? "scenario_step_not_allowed" : "scenario_expected_state_mismatch", runIssue.detail, {
        scenario: scenario.name,
        ref: `${runIssue.layer}:${runIssue.stepIndex}`,
      }));
    }
  }

  if (scenario.expectedFinalScreenState !== declaration.terminalRollbackState || scenario.expectedFinalSdkState !== declaration.terminalRollbackState) {
    issues.push(issue("scenario-trace", "scenario_final_state_not_rollback", "native local-confirmation reducer scenario must declare rollback_to_disabled as its final state", {
      scenario: scenario.name,
    }));
  }

  if (result.finalScreenState !== declaration.terminalRollbackState || result.finalSdkState !== declaration.terminalRollbackState) {
    issues.push(issue("scenario-trace", "scenario_final_state_not_rollback", "native local-confirmation reducer scenario must end in rollback_to_disabled", {
      scenario: scenario.name,
    }));
  }
}

function evaluateSources(
  sources: DeviceLifecycleTokenBootstrapNativeLocalConfirmationReducerSourceSnapshot,
  issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationReducerIssue[],
) {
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
  if (verifySource && !verifySource.includes('["run", "check:token-bootstrap-native-local-confirmation-reducer"]')) {
    issues.push(issue(
      "verify-script",
      "verify_preflight_missing",
      "full verify must run token-bootstrap native local-confirmation reducer preflight",
    ));
  }

  const ciSource = requireSource(issues, "ci-workflow", sources.ci_workflow_source);
  if (ciSource) {
    if (!ciSource.includes("Run token bootstrap native-local-confirmation-reducer preflight")) {
      issues.push(issue(
        "ci-workflow",
        "ci_preflight_missing",
        "CI must expose token-bootstrap native-local-confirmation-reducer as a named preflight",
      ));
    }
    if (!ciSource.includes("npm run check:token-bootstrap-native-local-confirmation-reducer")) {
      issues.push(issue(
        "ci-workflow",
        "ci_preflight_missing",
        "CI must run token-bootstrap native local-confirmation reducer preflight",
      ));
    }
  }

  const deploySource = requireSource(issues, "deploy-script", sources.deploy_script_source);
  if (deploySource) {
    if (!deploySource.includes("CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_REDUCER")) {
      issues.push(issue(
        "deploy-script",
        "deploy_preflight_missing",
        "deploy script must expose native local-confirmation reducer emergency override",
      ));
    }
    if (!deploySource.includes("npm run check:token-bootstrap-native-local-confirmation-reducer")) {
      issues.push(issue(
        "deploy-script",
        "deploy_preflight_missing",
        "deploy script must run token-bootstrap native local-confirmation reducer preflight",
      ));
    }
  }
}

export function createDeviceLifecycleTokenBootstrapNativeLocalConfirmationReducerHarnessDeclaration():
  DeviceLifecycleTokenBootstrapNativeLocalConfirmationReducerHarnessDeclaration {
  return {
    v: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_REDUCER_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_REDUCER_KIND,
    harnessName: "@phantom/native-token-bootstrap-local-confirmation-reducer",
    currentServerState: "challenge_submit_public/disabled",
    publicTokenIssuance: "disabled",
    networkAccess: "forbidden",
    productionMutation: "forbidden",
    persistentStorageWrites: "forbidden",
    stateMachine: createDeviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachineDeclaration(),
    initialScreenState: "challenge_context_review",
    initialSdkState: "idle_disabled",
    terminalRollbackState: "rollback_to_disabled",
    scenarioTraces: REFERENCE_SCENARIOS,
    reducerGuards: {
      deterministicReducer: true,
      rejectsUnknownTransitions: true,
      returnsTypedInvalidTransition: true,
      scenarioTracesRequired: true,
      scenarioFinalRollbackRequired: true,
      noSubmitAction: true,
      noNetworkAccess: true,
      noProductionMutation: true,
      noPersistentStorageWrites: true,
    },
  };
}

export function createDeviceLifecycleTokenBootstrapNativeLocalConfirmationReducerFixtureSet():
  DeviceLifecycleTokenBootstrapNativeLocalConfirmationReducerFixtureSet {
  return {
    v: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_REDUCER_VERSION,
    kind: DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_REDUCER_FIXTURE_KIND,
    required_native_local_confirmation_state_machine_status: "native_local_confirmation_state_machine_ready",
    required_scenario_names: REQUIRED_SCENARIO_NAMES,
    required_terminal_rollback_state: "rollback_to_disabled",
    forbidden_current_public_markers: FORBIDDEN_CURRENT_PUBLIC_MARKERS,
    required_contract_markers: REQUIRED_CONTRACT_MARKERS,
    required_operations_markers: REQUIRED_OPERATIONS_MARKERS,
    negative_fixture_cases: [
      {
        name: "missing-happy-path-scenario",
        expected_issue_statuses: ["scenario_missing"],
      },
      {
        name: "forbidden-sdk-bypass-step",
        expected_issue_statuses: ["scenario_step_not_allowed"],
      },
      {
        name: "scenario-final-not-rollback",
        expected_issue_statuses: ["scenario_final_state_not_rollback"],
      },
      {
        name: "state-machine-not-ready",
        expected_issue_statuses: ["native_local_confirmation_state_machine_not_ready"],
      },
      {
        name: "current-public-runtime-marker",
        expected_issue_statuses: ["current_public_issuance_marker_forbidden"],
      },
      {
        name: "submit-step-forbidden",
        expected_issue_statuses: ["submit_step_forbidden"],
      },
    ],
  };
}

export function evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationReducer(
  input: DeviceLifecycleTokenBootstrapNativeLocalConfirmationReducerInput,
): DeviceLifecycleTokenBootstrapNativeLocalConfirmationReducerEvaluation {
  const issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationReducerIssue[] = [];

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
    status: "native_local_confirmation_reducer_harness_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  };
}

export function reduceDeviceLifecycleTokenBootstrapNativeLocalConfirmationScreenState(
  declaration: DeviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachineDeclaration,
  from: DeviceLifecycleTokenBootstrapNativeLocalConfirmationScreenState,
  event: DeviceLifecycleTokenBootstrapNativeLocalConfirmationScreenEvent,
): DeviceLifecycleTokenBootstrapNativeLocalConfirmationReducerTransitionResult<
  DeviceLifecycleTokenBootstrapNativeLocalConfirmationScreenState,
  DeviceLifecycleTokenBootstrapNativeLocalConfirmationScreenEvent
> {
  return reduceTransition(declaration.screenTransitions, from, event);
}

export function reduceDeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkState(
  declaration: DeviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachineDeclaration,
  from: DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkState,
  event: DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkEvent,
): DeviceLifecycleTokenBootstrapNativeLocalConfirmationReducerTransitionResult<
  DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkState,
  DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkEvent
> {
  return reduceTransition(declaration.sdkTransitions, from, event);
}

export function runDeviceLifecycleTokenBootstrapNativeLocalConfirmationScenarioTrace(
  declaration: DeviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachineDeclaration,
  scenario: DeviceLifecycleTokenBootstrapNativeLocalConfirmationScenarioTrace,
): DeviceLifecycleTokenBootstrapNativeLocalConfirmationScenarioRun {
  const issues: DeviceLifecycleTokenBootstrapNativeLocalConfirmationScenarioRunIssue[] = [];
  let screenState: string = "challenge_context_review";
  let sdkState: string = "idle_disabled";

  scenario.screenTrace.forEach((step, stepIndex) => {
    if (screenState !== step.from) {
      issues.push(scenarioRunIssue(
        "screen",
        "unexpected_start_state",
        stepIndex,
        `screen step expected ${step.from} but reducer was at ${screenState}`,
      ));
    }
    const reduced = reduceTransition(declaration.screenTransitions, step.from, step.event);
    if (reduced.status !== "transition_applied") {
      issues.push(scenarioRunIssue("screen", "transition_not_allowed", stepIndex, `screen transition ${step.from}:${step.event} is not allowed`));
      return;
    }
    screenState = reduced.to;
    if (reduced.to !== step.to) {
      issues.push(scenarioRunIssue(
        "screen",
        "expected_state_mismatch",
        stepIndex,
        `screen transition ${step.from}:${step.event} moved to ${reduced.to}, expected ${step.to}`,
      ));
    }
  });

  scenario.sdkTrace.forEach((step, stepIndex) => {
    if (sdkState !== step.from) {
      issues.push(scenarioRunIssue(
        "sdk",
        "unexpected_start_state",
        stepIndex,
        `SDK step expected ${step.from} but reducer was at ${sdkState}`,
      ));
    }
    const reduced = reduceTransition(declaration.sdkTransitions, step.from, step.event);
    if (reduced.status !== "transition_applied") {
      issues.push(scenarioRunIssue("sdk", "transition_not_allowed", stepIndex, `SDK transition ${step.from}:${step.event} is not allowed`));
      return;
    }
    sdkState = reduced.to;
    if (reduced.to !== step.to) {
      issues.push(scenarioRunIssue(
        "sdk",
        "expected_state_mismatch",
        stepIndex,
        `SDK transition ${step.from}:${step.event} moved to ${reduced.to}, expected ${step.to}`,
      ));
    }
  });

  if (issues.length > 0) {
    return {
      status: "scenario_failed",
      name: scenario.name,
      finalScreenState: screenState,
      finalSdkState: sdkState,
      issues,
    };
  }

  return {
    status: "scenario_passed",
    name: scenario.name,
    finalScreenState: screenState as DeviceLifecycleTokenBootstrapNativeLocalConfirmationScreenState,
    finalSdkState: sdkState as DeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkState,
    issues: [],
  };
}
