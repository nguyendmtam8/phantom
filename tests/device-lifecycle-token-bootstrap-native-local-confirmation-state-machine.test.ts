import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

import {
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachineDeclaration,
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachineFixtureSet,
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachine,
  isDeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkTransitionAllowed,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachineDeclaration,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachineEvaluation,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachineFixtureSet,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachineSourceSnapshot,
} from "../src/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachine.js";

const fixtureRaw = readFileSync(
  new URL("./fixtures/native-token-bootstrap-native-local-confirmation-state-machine.v1.json", import.meta.url),
  "utf8",
);
const fixtures = JSON.parse(fixtureRaw) as DeviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachineFixtureSet;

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

function sourceSnapshot(): DeviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachineSourceSnapshot {
  return {
    current_public_server_source: currentPublicSource(),
    contract_document_source: readFileSync(
      new URL("../docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_STATE_MACHINE.md", import.meta.url),
      "utf8",
    ),
    operations_runbook_source: readFileSync(new URL("../docs/OPERATIONS_RUNBOOK.md", import.meta.url), "utf8"),
    verify_script_source: readFileSync(new URL("../scripts/verify.js", import.meta.url), "utf8"),
    ci_workflow_source: readFileSync(new URL("../.github/workflows/verify.yml", import.meta.url), "utf8"),
    deploy_script_source: readFileSync(new URL("../scripts/deploy.sh", import.meta.url), "utf8"),
  };
}

function readyNativeLocalConfirmationPrototypeEvaluation() {
  return {
    status: "native_local_confirmation_prototype_ready" as const,
    current_public_mount_state: "challenge_submit_public" as const,
    current_issuance_mode: "disabled" as const,
    target_future_issuance_mode: "enabled" as const,
    issues: [],
  };
}

async function sharedStateMachine(): Promise<DeviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachineDeclaration> {
  const module = await import("../native/shared/token-bootstrap/tokenBootstrapLocalConfirmationStateMachine.mjs");
  assert.equal(typeof module.loadTokenBootstrapNativeLocalConfirmationStateMachine, "function");
  assert.equal(
    module.loadTokenBootstrapNativeLocalConfirmationStateMachine(),
    module.TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_STATE_MACHINE,
  );
  return module.TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_STATE_MACHINE as DeviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachineDeclaration;
}

async function readyEvaluationInput() {
  return {
    declaration: await sharedStateMachine(),
    sources: sourceSnapshot(),
    native_local_confirmation_prototype_evaluation: readyNativeLocalConfirmationPrototypeEvaluation(),
  };
}

function issueStatuses(evaluation: DeviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachineEvaluation): string[] {
  return evaluation.issues.map((issue) => issue.status);
}

async function negativeCase(name: string): Promise<DeviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachineEvaluation> {
  const input = await readyEvaluationInput();

  if (name === "missing-screen-transition") {
    input.declaration = {
      ...input.declaration,
      screenTransitions: input.declaration.screenTransitions.filter((transition) => transition.event !== "review_challenge"),
    };
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachine(input);
  }

  if (name === "missing-sdk-transition") {
    input.declaration = {
      ...input.declaration,
      sdkTransitions: input.declaration.sdkTransitions.filter((transition) => transition.event !== "load_challenge"),
    };
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachine(input);
  }

  if (name === "review-to-signing-bypass") {
    input.declaration = {
      ...input.declaration,
      sdkTransitions: [
        ...input.declaration.sdkTransitions,
        { from: "challenge_loaded_readonly", to: "signing_envelope_local_only", event: "build_signed_envelope" },
      ],
    };
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachine(input);
  }

  if (name === "native-local-confirmation-prototype-not-ready") {
    input.native_local_confirmation_prototype_evaluation = {
      status: "not_ready",
      current_public_mount_state: "challenge_submit_public",
      current_issuance_mode: "disabled",
      target_future_issuance_mode: "enabled",
      issues: [{ component: "platform-prototype", status: "signing_gate_missing", detail: "test" }],
    };
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachine(input);
  }

  if (name === "current-public-runtime-marker") {
    input.sources.current_public_server_source = `${input.sources.current_public_server_source}
      createDeviceLifecycleTokenBootstrapRuntimeRouter({});
    `;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachine(input);
  }

  throw new Error(`unknown negative native local confirmation state-machine fixture case: ${name}`);
}

test("token-bootstrap native local-confirmation state-machine fixture is canonical", () => {
  assert.equal(
    fixtureRaw,
    `${JSON.stringify(createDeviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachineFixtureSet(), null, 2)}\n`,
  );
  assert.deepEqual(fixtures, createDeviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachineFixtureSet());
});

test("token-bootstrap native local-confirmation state-machine accepts shared declaration", async () => {
  assert.deepEqual(evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachine(await readyEvaluationInput()), {
    status: "native_local_confirmation_state_machine_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  });
});

test("token-bootstrap native local-confirmation state-machine declaration matches server reference", async () => {
  assert.deepEqual(
    await sharedStateMachine(),
    createDeviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachineDeclaration(),
  );
});

test("token-bootstrap native local-confirmation state-machine negative fixtures preserve issue statuses", async () => {
  for (const negative of fixtures.negative_fixture_cases) {
    const statuses = issueStatuses(await negativeCase(negative.name));
    for (const expected of negative.expected_issue_statuses) {
      assert.equal(statuses.includes(expected), true, negative.name);
    }
  }
});

test("token-bootstrap native local-confirmation state-machine rejects shape drift and weak guards", async () => {
  const input = await readyEvaluationInput();
  input.declaration = clone(input.declaration);
  input.declaration.v = 2 as never;
  input.declaration.kind = "wrong-kind";
  input.declaration.machineName = "@phantom/wrong";
  input.declaration.currentServerState = "challenge_submit_public/enabled";
  input.declaration.publicTokenIssuance = "enabled";
  input.declaration.networkAccess = "allowed";
  input.declaration.productionMutation = "allowed";
  input.declaration.persistentStorageWrites = "allowed";
  input.declaration.localConfirmationPrototypes = [];
  input.declaration.screenTransitions = input.declaration.screenTransitions.filter((transition) => transition.event !== "review_challenge");
  input.declaration.sdkTransitions = input.declaration.sdkTransitions.filter((transition) => transition.event !== "load_challenge");
  input.declaration.guards = {
    ...input.declaration.guards,
    requiresExplicitApprovalBeforeSigning: false,
  };

  assert.deepEqual(issueStatuses(evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachine(input)), [
    "state_machine_version_mismatch",
    "state_machine_kind_mismatch",
    "state_machine_name_mismatch",
    "invalid_current_state",
    "public_issuance_enabled",
    "network_or_mutation_allowed",
    "persistent_storage_write_allowed",
    "prototype_mismatch",
    "screen_transition_missing",
    "sdk_transition_missing",
    "guard_missing",
  ]);
});

test("token-bootstrap native local-confirmation state-machine allows only ordered SDK transitions", async () => {
  const declaration = await sharedStateMachine();

  assert.equal(isDeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkTransitionAllowed(
    declaration,
    "idle_disabled",
    "challenge_loaded_readonly",
    "load_challenge",
  ), true);
  assert.equal(isDeviceLifecycleTokenBootstrapNativeLocalConfirmationSdkTransitionAllowed(
    declaration,
    "challenge_loaded_readonly",
    "signing_envelope_local_only",
    "build_signed_envelope",
  ), false);
});

test("token-bootstrap native local-confirmation state-machine script is wired and syntax-valid", () => {
  const packageJson = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8")) as {
    scripts: Record<string, string>;
  };
  assert.equal(
    packageJson.scripts["check:token-bootstrap-native-local-confirmation-state-machine"],
    "node scripts/check-token-bootstrap-native-local-confirmation-state-machine.js",
  );

  const scriptUrl = new URL("../scripts/check-token-bootstrap-native-local-confirmation-state-machine.js", import.meta.url);
  const scriptPath = fileURLToPath(scriptUrl);
  const syntax = spawnSync(process.execPath, ["--check", scriptPath], { encoding: "utf8" });
  assert.equal(syntax.status, 0, syntax.stderr);

  const scriptSource = readFileSync(scriptUrl, "utf8");
  assert.match(scriptSource, /native-token-bootstrap-native-local-confirmation-state-machine\.v1\.json/);
  assert.match(scriptSource, /native\/shared\/token-bootstrap\/tokenBootstrapLocalConfirmationStateMachine\.mjs/);
  assert.match(scriptSource, /dist\/services\/deviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachine\.js/);
});

test("token-bootstrap native local-confirmation state-machine is visible in verify, CI, and deploy preflights", () => {
  const sources = sourceSnapshot();
  assert.match(
    sources.verify_script_source!,
    /\["run", "check:token-bootstrap-native-local-confirmation-state-machine"\]/,
  );
  assert.match(sources.ci_workflow_source!, /Run token bootstrap native-local-confirmation-state-machine preflight/);
  assert.match(sources.ci_workflow_source!, /npm run check:token-bootstrap-native-local-confirmation-state-machine/);
  assert.match(sources.deploy_script_source!, /CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_STATE_MACHINE/);
  assert.match(sources.deploy_script_source!, /npm run check:token-bootstrap-native-local-confirmation-state-machine/);
});

test("token-bootstrap native local-confirmation state-machine remains private and does not enable issuance", () => {
  const serverSource = readFileSync(new URL("../src/api/server.ts", import.meta.url), "utf8");
  assert.equal(serverSource.includes("/api/me/device-lifecycle/token-bootstrap/native-local-confirmation-state-machine"), false);
  assert.equal(serverSource.includes("deviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachine"), false);

  const declaration = createDeviceLifecycleTokenBootstrapNativeLocalConfirmationStateMachineDeclaration();
  assert.equal(declaration.currentServerState, "challenge_submit_public/disabled");
  assert.equal(declaration.publicTokenIssuance, "disabled");
  assert.equal(declaration.networkAccess, "forbidden");
  assert.equal(declaration.productionMutation, "forbidden");
  assert.equal(declaration.persistentStorageWrites, "forbidden");
  assert.equal(declaration.guards.noSubmitTransition, true);
  assert.equal(declaration.guards.noAuthBypassTransition, true);
});
