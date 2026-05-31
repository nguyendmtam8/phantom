import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

import {
  createDeviceLifecycleTokenBootstrapIosLocalConfirmationScreenDeclaration,
  createDeviceLifecycleTokenBootstrapIosLocalConfirmationScreenFixtureSet,
  evaluateDeviceLifecycleTokenBootstrapIosLocalConfirmationScreen,
  type DeviceLifecycleTokenBootstrapIosLocalConfirmationScreenDeclaration,
  type DeviceLifecycleTokenBootstrapIosLocalConfirmationScreenEvaluation,
  type DeviceLifecycleTokenBootstrapIosLocalConfirmationScreenFixtureSet,
  type DeviceLifecycleTokenBootstrapIosLocalConfirmationScreenSourceSnapshot,
} from "../src/services/deviceLifecycleTokenBootstrapIosLocalConfirmationScreen.js";
import {
  runDeviceLifecycleTokenBootstrapNativeLocalConfirmationScenarioTrace,
} from "../src/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationReducer.js";

const fixtureRaw = readFileSync(
  new URL("./fixtures/native-token-bootstrap-ios-local-confirmation-screen.v1.json", import.meta.url),
  "utf8",
);
const fixtures = JSON.parse(fixtureRaw) as DeviceLifecycleTokenBootstrapIosLocalConfirmationScreenFixtureSet;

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

function sourceSnapshot(): DeviceLifecycleTokenBootstrapIosLocalConfirmationScreenSourceSnapshot {
  return {
    current_public_server_source: currentPublicSource(),
    contract_document_source: readFileSync(
      new URL("../docs/NATIVE_TOKEN_BOOTSTRAP_IOS_LOCAL_CONFIRMATION_SCREEN.md", import.meta.url),
      "utf8",
    ),
    operations_runbook_source: readFileSync(new URL("../docs/OPERATIONS_RUNBOOK.md", import.meta.url), "utf8"),
    verify_script_source: readFileSync(new URL("../scripts/verify.js", import.meta.url), "utf8"),
    ci_workflow_source: readFileSync(new URL("../.github/workflows/verify.yml", import.meta.url), "utf8"),
    deploy_script_source: readFileSync(new URL("../scripts/deploy.sh", import.meta.url), "utf8"),
  };
}

function readyNativeLocalConfirmationReducerEvaluation() {
  return {
    status: "native_local_confirmation_reducer_harness_ready" as const,
    current_public_mount_state: "challenge_submit_public" as const,
    current_issuance_mode: "disabled" as const,
    target_future_issuance_mode: "enabled" as const,
    issues: [],
  };
}

async function iosScreen(): Promise<DeviceLifecycleTokenBootstrapIosLocalConfirmationScreenDeclaration> {
  const module = await import("../native/ios/token-bootstrap/tokenBootstrapLocalConfirmationScreen.mjs");
  assert.equal(typeof module.loadTokenBootstrapIosLocalConfirmationScreen, "function");
  assert.equal(
    module.loadTokenBootstrapIosLocalConfirmationScreen(),
    module.TOKEN_BOOTSTRAP_IOS_LOCAL_CONFIRMATION_SCREEN,
  );
  return module.TOKEN_BOOTSTRAP_IOS_LOCAL_CONFIRMATION_SCREEN as DeviceLifecycleTokenBootstrapIosLocalConfirmationScreenDeclaration;
}

async function readyEvaluationInput() {
  return {
    declaration: await iosScreen(),
    sources: sourceSnapshot(),
    native_local_confirmation_reducer_evaluation: readyNativeLocalConfirmationReducerEvaluation(),
  };
}

function issueStatuses(evaluation: DeviceLifecycleTokenBootstrapIosLocalConfirmationScreenEvaluation): string[] {
  return evaluation.issues.map((issue) => issue.status);
}

async function negativeCase(name: string): Promise<DeviceLifecycleTokenBootstrapIosLocalConfirmationScreenEvaluation> {
  const input = await readyEvaluationInput();

  if (name === "missing-la-context") {
    input.declaration = clone(input.declaration);
    input.declaration.localAuth.usesLAContext = false;
    return evaluateDeviceLifecycleTokenBootstrapIosLocalConfirmationScreen(input);
  }

  if (name === "missing-review-screen") {
    input.declaration = clone(input.declaration);
    input.declaration.screenBindings = input.declaration.screenBindings.filter(
      (binding) => binding.screenState !== "challenge_context_review",
    );
    return evaluateDeviceLifecycleTokenBootstrapIosLocalConfirmationScreen(input);
  }

  if (name === "missing-challenge-field") {
    input.declaration = clone(input.declaration);
    input.declaration.visibleChallengeFields = input.declaration.visibleChallengeFields.filter(
      (field) => field !== "challenge_fingerprint",
    );
    return evaluateDeviceLifecycleTokenBootstrapIosLocalConfirmationScreen(input);
  }

  if (name === "approval-submit-action") {
    input.declaration = clone(input.declaration);
    input.declaration.screenBindings[2].reducerEvents = [
      ...input.declaration.screenBindings[2].reducerEvents,
      "submit_challenge",
    ];
    return evaluateDeviceLifecycleTokenBootstrapIosLocalConfirmationScreen(input);
  }

  if (name === "reducer-not-ready") {
    input.native_local_confirmation_reducer_evaluation = {
      status: "not_ready",
      current_public_mount_state: "challenge_submit_public",
      current_issuance_mode: "disabled",
      target_future_issuance_mode: "enabled",
      issues: [{ component: "local-confirmation-reducer-harness", status: "reducer_guard_missing", detail: "test" }],
    };
    return evaluateDeviceLifecycleTokenBootstrapIosLocalConfirmationScreen(input);
  }

  if (name === "current-public-runtime-marker") {
    input.sources.current_public_server_source = `${input.sources.current_public_server_source}
      createDeviceLifecycleTokenBootstrapRuntimeRouter({});
    `;
    return evaluateDeviceLifecycleTokenBootstrapIosLocalConfirmationScreen(input);
  }

  throw new Error(`unknown iOS local confirmation screen negative fixture case: ${name}`);
}

test("token-bootstrap iOS local-confirmation screen fixture is canonical", () => {
  assert.equal(
    fixtureRaw,
    `${JSON.stringify(createDeviceLifecycleTokenBootstrapIosLocalConfirmationScreenFixtureSet(), null, 2)}\n`,
  );
  assert.deepEqual(fixtures, createDeviceLifecycleTokenBootstrapIosLocalConfirmationScreenFixtureSet());
});

test("token-bootstrap iOS local-confirmation screen accepts iOS declaration", async () => {
  assert.deepEqual(evaluateDeviceLifecycleTokenBootstrapIosLocalConfirmationScreen(await readyEvaluationInput()), {
    status: "ios_local_confirmation_screen_prototype_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  });
});

test("token-bootstrap iOS local-confirmation screen declaration matches server reference", async () => {
  assert.deepEqual(
    await iosScreen(),
    createDeviceLifecycleTokenBootstrapIosLocalConfirmationScreenDeclaration(),
  );
});

test("token-bootstrap iOS local-confirmation screen binds reducer scenarios", async () => {
  const declaration = await iosScreen();
  for (const scenario of declaration.reducerHarness.scenarioTraces) {
    assert.equal(declaration.reducerScenarioNames.includes(scenario.name), true);
    assert.deepEqual(runDeviceLifecycleTokenBootstrapNativeLocalConfirmationScenarioTrace(
      declaration.reducerHarness.stateMachine,
      scenario,
    ), {
      status: "scenario_passed",
      name: scenario.name,
      finalScreenState: "rollback_to_disabled",
      finalSdkState: "rollback_to_disabled",
      issues: [],
    });
  }
});

test("token-bootstrap iOS local-confirmation screen negative fixtures preserve issue statuses", async () => {
  for (const negative of fixtures.negative_fixture_cases) {
    const statuses = issueStatuses(await negativeCase(negative.name));
    for (const expected of negative.expected_issue_statuses) {
      assert.equal(statuses.includes(expected), true, negative.name);
    }
  }
});

test("token-bootstrap iOS local-confirmation screen rejects shape drift and weak guards", async () => {
  const input = await readyEvaluationInput();
  input.declaration = clone(input.declaration);
  input.declaration.v = 2 as never;
  input.declaration.kind = "wrong-kind";
  input.declaration.platform = "android";
  input.declaration.screenName = "wrong";
  input.declaration.currentServerState = "challenge_submit_public/enabled";
  input.declaration.publicTokenIssuance = "enabled";
  input.declaration.networkAccess = "allowed";
  input.declaration.productionMutation = "allowed";
  input.declaration.persistentStorageWrites = "allowed";
  input.declaration.reducerHarness = {} as never;
  input.declaration.keychain.usesIosKeychain = false;
  input.declaration.telemetry.noPlaintextTokenLogs = false;
  input.declaration.rollback.cancelRollback = false;
  input.declaration.runtimeGuards.noAutoApprove = false;

  const statuses = issueStatuses(evaluateDeviceLifecycleTokenBootstrapIosLocalConfirmationScreen(input));
  assert.equal(statuses.includes("ios_screen_version_mismatch"), true);
  assert.equal(statuses.includes("ios_screen_kind_mismatch"), true);
  assert.equal(statuses.includes("ios_platform_mismatch"), true);
  assert.equal(statuses.includes("ios_screen_name_mismatch"), true);
  assert.equal(statuses.includes("invalid_current_state"), true);
  assert.equal(statuses.includes("public_issuance_enabled"), true);
  assert.equal(statuses.includes("network_or_mutation_allowed"), true);
  assert.equal(statuses.includes("persistent_storage_write_allowed"), true);
  assert.equal(statuses.includes("reducer_harness_mismatch"), true);
  assert.equal(statuses.includes("ios_keychain_binding_missing"), true);
  assert.equal(statuses.includes("telemetry_redaction_missing"), true);
  assert.equal(statuses.includes("rollback_policy_missing"), true);
  assert.equal(statuses.includes("runtime_guard_missing"), true);
});

test("token-bootstrap iOS local-confirmation screen script is wired and syntax-valid", () => {
  const packageJson = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8")) as {
    scripts: Record<string, string>;
  };
  assert.equal(
    packageJson.scripts["check:token-bootstrap-ios-local-confirmation-screen"],
    "node scripts/check-token-bootstrap-ios-local-confirmation-screen.js",
  );

  const scriptUrl = new URL("../scripts/check-token-bootstrap-ios-local-confirmation-screen.js", import.meta.url);
  const scriptPath = fileURLToPath(scriptUrl);
  const syntax = spawnSync(process.execPath, ["--check", scriptPath], { encoding: "utf8" });
  assert.equal(syntax.status, 0, syntax.stderr);

  const scriptSource = readFileSync(scriptUrl, "utf8");
  assert.match(scriptSource, /native-token-bootstrap-ios-local-confirmation-screen\.v1\.json/);
  assert.match(scriptSource, /native\/ios\/token-bootstrap\/tokenBootstrapLocalConfirmationScreen\.mjs/);
  assert.match(scriptSource, /dist\/services\/deviceLifecycleTokenBootstrapIosLocalConfirmationScreen\.js/);
});

test("token-bootstrap iOS local-confirmation screen is visible in verify, CI, and deploy preflights", () => {
  const sources = sourceSnapshot();
  assert.match(
    sources.verify_script_source!,
    /\["run", "check:token-bootstrap-ios-local-confirmation-screen"\]/,
  );
  assert.match(sources.ci_workflow_source!, /Run token bootstrap ios-local-confirmation-screen preflight/);
  assert.match(sources.ci_workflow_source!, /npm run check:token-bootstrap-ios-local-confirmation-screen/);
  assert.match(sources.deploy_script_source!, /CHECK_TOKEN_BOOTSTRAP_IOS_LOCAL_CONFIRMATION_SCREEN/);
  assert.match(sources.deploy_script_source!, /npm run check:token-bootstrap-ios-local-confirmation-screen/);
});

test("token-bootstrap iOS local-confirmation screen remains private and does not enable issuance", () => {
  const serverSource = readFileSync(new URL("../src/api/server.ts", import.meta.url), "utf8");
  assert.equal(serverSource.includes("/api/me/device-lifecycle/token-bootstrap/ios-local-confirmation-screen"), false);
  assert.equal(serverSource.includes("deviceLifecycleTokenBootstrapIosLocalConfirmationScreen"), false);

  const declaration = createDeviceLifecycleTokenBootstrapIosLocalConfirmationScreenDeclaration();
  assert.equal(declaration.currentServerState, "challenge_submit_public/disabled");
  assert.equal(declaration.publicTokenIssuance, "disabled");
  assert.equal(declaration.networkAccess, "forbidden");
  assert.equal(declaration.productionMutation, "forbidden");
  assert.equal(declaration.persistentStorageWrites, "forbidden");
  assert.equal(declaration.localAuth.usesLAContext, true);
  assert.equal(declaration.keychain.usesIosKeychain, true);
  assert.equal(declaration.runtimeGuards.noSubmitAction, true);
});
