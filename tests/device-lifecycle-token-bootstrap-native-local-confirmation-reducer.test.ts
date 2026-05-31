import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

import {
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationReducerFixtureSet,
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationReducerHarnessDeclaration,
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationReducer,
  reduceDeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkState,
  runDeviceLifecycleTokenBootstrapNativeLocalConfirmationScenarioTrace,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationReducerEvaluation,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationReducerFixtureSet,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationReducerHarnessDeclaration,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationReducerSourceSnapshot,
} from "../src/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationReducer.js";

const fixtureRaw = readFileSync(
  new URL("./fixtures/native-token-bootstrap-native-local-confirmation-reducer.v1.json", import.meta.url),
  "utf8",
);
const fixtures = JSON.parse(fixtureRaw) as DeviceLifecycleTokenBootstrapNativeLocalConfirmationReducerFixtureSet;

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

function currentPublicSource(): string {
  return [
    readFileSync(new URL("../src/api/server.ts", import.meta.url), "utf8"),
    readFileSync(new URL("../src/api/deviceLifecycleTokenBootstrapAuthPreflightRuntimeWiring.ts", import.meta.url), "utf8"),
    readFileSync(new URL("../src/api/deviceLifecycleTokenBootstrapAuthPreflightRoutes.ts", import.meta.url), "utf8"),
    readFileSync(new URL("../src/services/deviceLifecycleTokenBootstrapApiContract.ts", import.meta.url), "utf8"),
  ].join("\n");
}

function sourceSnapshot(): DeviceLifecycleTokenBootstrapNativeLocalConfirmationReducerSourceSnapshot {
  return {
    current_public_server_source: currentPublicSource(),
    contract_document_source: readFileSync(
      new URL("../docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_REDUCER.md", import.meta.url),
      "utf8",
    ),
    operations_runbook_source: readFileSync(new URL("../docs/OPERATIONS_RUNBOOK.md", import.meta.url), "utf8"),
    verify_script_source: readFileSync(new URL("../scripts/verify.js", import.meta.url), "utf8"),
    ci_workflow_source: readFileSync(new URL("../.github/workflows/verify.yml", import.meta.url), "utf8"),
    deploy_script_source: readFileSync(new URL("../scripts/deploy.sh", import.meta.url), "utf8"),
  };
}

function readyNativeLocalConfirmationStateMachineEvaluation() {
  return {
    status: "native_local_confirmation_state_machine_ready" as const,
    current_public_mount_state: "challenge_submit_public" as const,
    current_issuance_mode: "disabled" as const,
    target_future_issuance_mode: "enabled" as const,
    issues: [],
  };
}

async function sharedReducerHarness(): Promise<DeviceLifecycleTokenBootstrapNativeLocalConfirmationReducerHarnessDeclaration> {
  const module = await import("../native/shared/token-bootstrap/tokenBootstrapLocalConfirmationReducer.mjs");
  assert.equal(typeof module.loadTokenBootstrapNativeLocalConfirmationReducerHarness, "function");
  assert.equal(
    module.loadTokenBootstrapNativeLocalConfirmationReducerHarness(),
    module.TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_REDUCER_HARNESS,
  );
  return module.TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_REDUCER_HARNESS as DeviceLifecycleTokenBootstrapNativeLocalConfirmationReducerHarnessDeclaration;
}

async function readyEvaluationInput() {
  return {
    declaration: await sharedReducerHarness(),
    sources: sourceSnapshot(),
    native_local_confirmation_state_machine_evaluation: readyNativeLocalConfirmationStateMachineEvaluation(),
  };
}

function issueStatuses(evaluation: DeviceLifecycleTokenBootstrapNativeLocalConfirmationReducerEvaluation): string[] {
  return evaluation.issues.map((issue) => issue.status);
}

async function negativeCase(name: string): Promise<DeviceLifecycleTokenBootstrapNativeLocalConfirmationReducerEvaluation> {
  const input = await readyEvaluationInput();

  if (name === "missing-happy-path-scenario") {
    input.declaration = clone(input.declaration);
    input.declaration.scenarioTraces = input.declaration.scenarioTraces.filter(
      (scenario) => scenario.name !== "happy-path-preview-then-rollback",
    );
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationReducer(input);
  }

  if (name === "forbidden-sdk-bypass-step") {
    input.declaration = clone(input.declaration);
    input.declaration.scenarioTraces[0].sdkTrace = [
      { from: "idle_disabled", event: "load_challenge", to: "challenge_loaded_readonly" },
      { from: "challenge_loaded_readonly", event: "build_signed_envelope", to: "signing_envelope_local_only" },
    ];
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationReducer(input);
  }

  if (name === "scenario-final-not-rollback") {
    input.declaration = clone(input.declaration);
    input.declaration.scenarioTraces[0].expectedFinalSdkState = "awaiting_encrypted_delivery";
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationReducer(input);
  }

  if (name === "state-machine-not-ready") {
    input.native_local_confirmation_state_machine_evaluation = {
      status: "not_ready",
      current_public_mount_state: "challenge_submit_public",
      current_issuance_mode: "disabled",
      target_future_issuance_mode: "enabled",
      issues: [{ component: "local-confirmation-state-machine", status: "guard_missing", detail: "test" }],
    };
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationReducer(input);
  }

  if (name === "current-public-runtime-marker") {
    input.sources.current_public_server_source = `${input.sources.current_public_server_source}
      createDeviceLifecycleTokenBootstrapRuntimeRouter({});
    `;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationReducer(input);
  }

  if (name === "submit-step-forbidden") {
    input.declaration = clone(input.declaration);
    input.declaration.scenarioTraces[0].sdkTrace = [
      ...input.declaration.scenarioTraces[0].sdkTrace,
      { from: "rollback_to_disabled", event: "submit_challenge", to: "awaiting_encrypted_delivery" },
    ];
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationReducer(input);
  }

  throw new Error(`unknown negative native local confirmation reducer fixture case: ${name}`);
}

test("token-bootstrap native local-confirmation reducer fixture is canonical", () => {
  assert.equal(
    fixtureRaw,
    `${JSON.stringify(createDeviceLifecycleTokenBootstrapNativeLocalConfirmationReducerFixtureSet(), null, 2)}\n`,
  );
  assert.deepEqual(fixtures, createDeviceLifecycleTokenBootstrapNativeLocalConfirmationReducerFixtureSet());
});

test("token-bootstrap native local-confirmation reducer accepts shared declaration", async () => {
  assert.deepEqual(evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationReducer(await readyEvaluationInput()), {
    status: "native_local_confirmation_reducer_harness_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  });
});

test("token-bootstrap native local-confirmation reducer declaration matches server reference", async () => {
  assert.deepEqual(
    await sharedReducerHarness(),
    createDeviceLifecycleTokenBootstrapNativeLocalConfirmationReducerHarnessDeclaration(),
  );
});

test("token-bootstrap native local-confirmation reducer runs all canonical scenarios to rollback", async () => {
  const declaration = await sharedReducerHarness();
  for (const scenario of declaration.scenarioTraces) {
    assert.deepEqual(runDeviceLifecycleTokenBootstrapNativeLocalConfirmationScenarioTrace(declaration.stateMachine, scenario), {
      status: "scenario_passed",
      name: scenario.name,
      finalScreenState: "rollback_to_disabled",
      finalSdkState: "rollback_to_disabled",
      issues: [],
    });
  }
});

test("token-bootstrap native local-confirmation reducer negative fixtures preserve issue statuses", async () => {
  for (const negative of fixtures.negative_fixture_cases) {
    const statuses = issueStatuses(await negativeCase(negative.name));
    for (const expected of negative.expected_issue_statuses) {
      assert.equal(statuses.includes(expected), true, negative.name);
    }
  }
});

test("token-bootstrap native local-confirmation reducer rejects shape drift and weak guards", async () => {
  const input = await readyEvaluationInput();
  input.declaration = clone(input.declaration);
  input.declaration.v = 2 as never;
  input.declaration.kind = "wrong-kind";
  input.declaration.harnessName = "@phantom/wrong";
  input.declaration.currentServerState = "challenge_submit_public/enabled";
  input.declaration.publicTokenIssuance = "enabled";
  input.declaration.networkAccess = "allowed";
  input.declaration.productionMutation = "allowed";
  input.declaration.persistentStorageWrites = "allowed";
  input.declaration.stateMachine = {} as never;
  input.declaration.initialSdkState = "signing_envelope_local_only";
  input.declaration.reducerGuards = {
    ...input.declaration.reducerGuards,
    noSubmitAction: false,
  };

  const statuses = issueStatuses(evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationReducer(input));
  assert.equal(statuses.includes("reducer_version_mismatch"), true);
  assert.equal(statuses.includes("reducer_kind_mismatch"), true);
  assert.equal(statuses.includes("reducer_name_mismatch"), true);
  assert.equal(statuses.includes("invalid_current_state"), true);
  assert.equal(statuses.includes("public_issuance_enabled"), true);
  assert.equal(statuses.includes("network_or_mutation_allowed"), true);
  assert.equal(statuses.includes("persistent_storage_write_allowed"), true);
  assert.equal(statuses.includes("state_machine_mismatch"), true);
  assert.equal(statuses.includes("initial_state_mismatch"), true);
  assert.equal(statuses.includes("reducer_guard_missing"), true);
});

test("token-bootstrap native local-confirmation reducer returns typed transition rejections", async () => {
  const declaration = await sharedReducerHarness();

  assert.deepEqual(reduceDeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkState(
    declaration.stateMachine,
    "idle_disabled",
    "load_challenge",
  ), {
    status: "transition_applied",
    from: "idle_disabled",
    event: "load_challenge",
    to: "challenge_loaded_readonly",
  });

  assert.deepEqual(reduceDeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkState(
    declaration.stateMachine,
    "challenge_loaded_readonly",
    "build_signed_envelope",
  ), {
    status: "transition_rejected",
    from: "challenge_loaded_readonly",
    event: "build_signed_envelope",
    reason: "transition_not_allowed",
    allowed_events: ["start_local_confirmation", "cancel_challenge"],
  });
});

test("token-bootstrap native local-confirmation reducer script is wired and syntax-valid", () => {
  const packageJson = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8")) as {
    scripts: Record<string, string>;
  };
  assert.equal(
    packageJson.scripts["check:token-bootstrap-native-local-confirmation-reducer"],
    "node scripts/check-token-bootstrap-native-local-confirmation-reducer.js",
  );

  const scriptUrl = new URL("../scripts/check-token-bootstrap-native-local-confirmation-reducer.js", import.meta.url);
  const scriptPath = fileURLToPath(scriptUrl);
  const syntax = spawnSync(process.execPath, ["--check", scriptPath], { encoding: "utf8" });
  assert.equal(syntax.status, 0, syntax.stderr);

  const scriptSource = readFileSync(scriptUrl, "utf8");
  assert.match(scriptSource, /native-token-bootstrap-native-local-confirmation-reducer\.v1\.json/);
  assert.match(scriptSource, /native\/shared\/token-bootstrap\/tokenBootstrapLocalConfirmationReducer\.mjs/);
  assert.match(scriptSource, /dist\/services\/deviceLifecycleTokenBootstrapNativeLocalConfirmationReducer\.js/);
});

test("token-bootstrap native local-confirmation reducer is visible in verify, CI, and deploy preflights", () => {
  const sources = sourceSnapshot();
  assert.match(
    sources.verify_script_source!,
    /\["run", "check:token-bootstrap-native-local-confirmation-reducer"\]/,
  );
  assert.match(sources.ci_workflow_source!, /Run token bootstrap native-local-confirmation-reducer preflight/);
  assert.match(sources.ci_workflow_source!, /npm run check:token-bootstrap-native-local-confirmation-reducer/);
  assert.match(sources.deploy_script_source!, /CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_REDUCER/);
  assert.match(sources.deploy_script_source!, /npm run check:token-bootstrap-native-local-confirmation-reducer/);
});

test("token-bootstrap native local-confirmation reducer remains private and does not enable issuance", () => {
  const serverSource = readFileSync(new URL("../src/api/server.ts", import.meta.url), "utf8");
  assert.equal(serverSource.includes("/api/me/device-lifecycle/token-bootstrap/native-local-confirmation-reducer"), false);
  assert.equal(serverSource.includes("deviceLifecycleTokenBootstrapNativeLocalConfirmationReducer"), false);

  const declaration = createDeviceLifecycleTokenBootstrapNativeLocalConfirmationReducerHarnessDeclaration();
  assert.equal(declaration.currentServerState, "challenge_submit_public/disabled");
  assert.equal(declaration.publicTokenIssuance, "disabled");
  assert.equal(declaration.networkAccess, "forbidden");
  assert.equal(declaration.productionMutation, "forbidden");
  assert.equal(declaration.persistentStorageWrites, "forbidden");
  assert.equal(declaration.reducerGuards.noSubmitAction, true);
  assert.equal(declaration.reducerGuards.scenarioFinalRollbackRequired, true);
});
