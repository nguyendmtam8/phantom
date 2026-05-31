import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

import {
  createDeviceLifecycleTokenBootstrapDesktopLocalConfirmationScreenDeclaration,
  createDeviceLifecycleTokenBootstrapDesktopLocalConfirmationScreenFixtureSet,
  evaluateDeviceLifecycleTokenBootstrapDesktopLocalConfirmationScreen,
  type DeviceLifecycleTokenBootstrapDesktopLocalConfirmationScreenDeclaration,
  type DeviceLifecycleTokenBootstrapDesktopLocalConfirmationScreenEvaluation,
  type DeviceLifecycleTokenBootstrapDesktopLocalConfirmationScreenFixtureSet,
  type DeviceLifecycleTokenBootstrapDesktopLocalConfirmationScreenSourceSnapshot,
} from "../src/services/deviceLifecycleTokenBootstrapDesktopLocalConfirmationScreen.js";
import {
  runDeviceLifecycleTokenBootstrapNativeLocalConfirmationScenarioTrace,
} from "../src/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationReducer.js";

const fixtureRaw = readFileSync(
  new URL("./fixtures/native-token-bootstrap-desktop-local-confirmation-screen.v1.json", import.meta.url),
  "utf8",
);
const fixtures = JSON.parse(fixtureRaw) as DeviceLifecycleTokenBootstrapDesktopLocalConfirmationScreenFixtureSet;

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

function sourceSnapshot(): DeviceLifecycleTokenBootstrapDesktopLocalConfirmationScreenSourceSnapshot {
  return {
    current_public_server_source: currentPublicSource(),
    contract_document_source: readFileSync(
      new URL("../docs/NATIVE_TOKEN_BOOTSTRAP_DESKTOP_LOCAL_CONFIRMATION_SCREEN.md", import.meta.url),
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

async function desktopScreen(): Promise<DeviceLifecycleTokenBootstrapDesktopLocalConfirmationScreenDeclaration> {
  const module = await import("../native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationScreen.mjs");
  assert.equal(typeof module.loadTokenBootstrapDesktopLocalConfirmationScreen, "function");
  assert.equal(
    module.loadTokenBootstrapDesktopLocalConfirmationScreen(),
    module.TOKEN_BOOTSTRAP_DESKTOP_LOCAL_CONFIRMATION_SCREEN,
  );
  return module.TOKEN_BOOTSTRAP_DESKTOP_LOCAL_CONFIRMATION_SCREEN as DeviceLifecycleTokenBootstrapDesktopLocalConfirmationScreenDeclaration;
}

async function readyEvaluationInput() {
  return {
    declaration: await desktopScreen(),
    sources: sourceSnapshot(),
    native_local_confirmation_reducer_evaluation: readyNativeLocalConfirmationReducerEvaluation(),
  };
}

function issueStatuses(evaluation: DeviceLifecycleTokenBootstrapDesktopLocalConfirmationScreenEvaluation): string[] {
  return evaluation.issues.map((issue) => issue.status);
}

async function negativeCase(name: string): Promise<DeviceLifecycleTokenBootstrapDesktopLocalConfirmationScreenEvaluation> {
  const input = await readyEvaluationInput();

  if (name === "missing-desktop-local-auth") {
    input.declaration = clone(input.declaration);
    input.declaration.localAuth.usesDesktopLocalAuthPrompt = false;
    return evaluateDeviceLifecycleTokenBootstrapDesktopLocalConfirmationScreen(input);
  }

  if (name === "missing-review-screen") {
    input.declaration = clone(input.declaration);
    input.declaration.screenBindings = input.declaration.screenBindings.filter(
      (binding) => binding.screenState !== "challenge_context_review",
    );
    return evaluateDeviceLifecycleTokenBootstrapDesktopLocalConfirmationScreen(input);
  }

  if (name === "missing-challenge-field") {
    input.declaration = clone(input.declaration);
    input.declaration.visibleChallengeFields = input.declaration.visibleChallengeFields.filter(
      (field) => field !== "challenge_fingerprint",
    );
    return evaluateDeviceLifecycleTokenBootstrapDesktopLocalConfirmationScreen(input);
  }

  if (name === "approval-submit-action") {
    input.declaration = clone(input.declaration);
    input.declaration.screenBindings[2].reducerEvents = [
      ...input.declaration.screenBindings[2].reducerEvents,
      "submit_challenge",
    ];
    return evaluateDeviceLifecycleTokenBootstrapDesktopLocalConfirmationScreen(input);
  }

  if (name === "reducer-not-ready") {
    input.native_local_confirmation_reducer_evaluation = {
      status: "not_ready",
      current_public_mount_state: "challenge_submit_public",
      current_issuance_mode: "disabled",
      target_future_issuance_mode: "enabled",
      issues: [{ component: "local-confirmation-reducer-harness", status: "reducer_guard_missing", detail: "test" }],
    };
    return evaluateDeviceLifecycleTokenBootstrapDesktopLocalConfirmationScreen(input);
  }

  if (name === "current-public-runtime-marker") {
    input.sources.current_public_server_source = `${input.sources.current_public_server_source}
      createDeviceLifecycleTokenBootstrapRuntimeRouter({});
    `;
    return evaluateDeviceLifecycleTokenBootstrapDesktopLocalConfirmationScreen(input);
  }

  throw new Error(`unknown desktop local confirmation screen negative fixture case: ${name}`);
}

test("token-bootstrap desktop local-confirmation screen fixture is canonical", () => {
  assert.equal(
    fixtureRaw,
    `${JSON.stringify(createDeviceLifecycleTokenBootstrapDesktopLocalConfirmationScreenFixtureSet(), null, 2)}\n`,
  );
  assert.deepEqual(fixtures, createDeviceLifecycleTokenBootstrapDesktopLocalConfirmationScreenFixtureSet());
});

test("token-bootstrap desktop local-confirmation screen accepts desktop declaration", async () => {
  assert.deepEqual(evaluateDeviceLifecycleTokenBootstrapDesktopLocalConfirmationScreen(await readyEvaluationInput()), {
    status: "desktop_local_confirmation_screen_prototype_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  });
});

test("token-bootstrap desktop local-confirmation screen declaration matches server reference", async () => {
  assert.deepEqual(
    await desktopScreen(),
    createDeviceLifecycleTokenBootstrapDesktopLocalConfirmationScreenDeclaration(),
  );
});

test("token-bootstrap desktop local-confirmation screen binds reducer scenarios", async () => {
  const declaration = await desktopScreen();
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

test("token-bootstrap desktop local-confirmation screen negative fixtures preserve issue statuses", async () => {
  for (const negative of fixtures.negative_fixture_cases) {
    const statuses = issueStatuses(await negativeCase(negative.name));
    for (const expected of negative.expected_issue_statuses) {
      assert.equal(statuses.includes(expected), true, negative.name);
    }
  }
});

test("token-bootstrap desktop local-confirmation screen rejects shape drift and weak guards", async () => {
  const input = await readyEvaluationInput();
  input.declaration = clone(input.declaration);
  input.declaration.v = 2 as never;
  input.declaration.kind = "wrong-kind";
  input.declaration.platform = "ios";
  input.declaration.screenName = "wrong";
  input.declaration.currentServerState = "challenge_submit_public/enabled";
  input.declaration.publicTokenIssuance = "enabled";
  input.declaration.networkAccess = "allowed";
  input.declaration.productionMutation = "allowed";
  input.declaration.persistentStorageWrites = "allowed";
  input.declaration.reducerHarness = {} as never;
  input.declaration.vault.usesOsCredentialVault = false;
  input.declaration.telemetry.noPlaintextTokenLogs = false;
  input.declaration.rollback.cancelRollback = false;
  input.declaration.runtimeGuards.noAutoApprove = false;

  const statuses = issueStatuses(evaluateDeviceLifecycleTokenBootstrapDesktopLocalConfirmationScreen(input));
  assert.equal(statuses.includes("desktop_screen_version_mismatch"), true);
  assert.equal(statuses.includes("desktop_screen_kind_mismatch"), true);
  assert.equal(statuses.includes("desktop_platform_mismatch"), true);
  assert.equal(statuses.includes("desktop_screen_name_mismatch"), true);
  assert.equal(statuses.includes("invalid_current_state"), true);
  assert.equal(statuses.includes("public_issuance_enabled"), true);
  assert.equal(statuses.includes("network_or_mutation_allowed"), true);
  assert.equal(statuses.includes("persistent_storage_write_allowed"), true);
  assert.equal(statuses.includes("reducer_harness_mismatch"), true);
  assert.equal(statuses.includes("desktop_vault_binding_missing"), true);
  assert.equal(statuses.includes("telemetry_redaction_missing"), true);
  assert.equal(statuses.includes("rollback_policy_missing"), true);
  assert.equal(statuses.includes("runtime_guard_missing"), true);
});

test("token-bootstrap desktop local-confirmation screen script is wired and syntax-valid", () => {
  const packageJson = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8")) as {
    scripts: Record<string, string>;
  };
  assert.equal(
    packageJson.scripts["check:token-bootstrap-desktop-local-confirmation-screen"],
    "node scripts/check-token-bootstrap-desktop-local-confirmation-screen.js",
  );

  const scriptUrl = new URL("../scripts/check-token-bootstrap-desktop-local-confirmation-screen.js", import.meta.url);
  const scriptPath = fileURLToPath(scriptUrl);
  const syntax = spawnSync(process.execPath, ["--check", scriptPath], { encoding: "utf8" });
  assert.equal(syntax.status, 0, syntax.stderr);

  const scriptSource = readFileSync(scriptUrl, "utf8");
  assert.match(scriptSource, /native-token-bootstrap-desktop-local-confirmation-screen\.v1\.json/);
  assert.match(scriptSource, /native\/desktop\/token-bootstrap\/tokenBootstrapLocalConfirmationScreen\.mjs/);
  assert.match(scriptSource, /dist\/services\/deviceLifecycleTokenBootstrapDesktopLocalConfirmationScreen\.js/);
});

test("token-bootstrap desktop local-confirmation screen is visible in verify, CI, and deploy preflights", () => {
  const sources = sourceSnapshot();
  assert.match(
    sources.verify_script_source!,
    /\["run", "check:token-bootstrap-desktop-local-confirmation-screen"\]/,
  );
  assert.match(sources.ci_workflow_source!, /Run token bootstrap desktop-local-confirmation-screen preflight/);
  assert.match(sources.ci_workflow_source!, /npm run check:token-bootstrap-desktop-local-confirmation-screen/);
  assert.match(sources.deploy_script_source!, /CHECK_TOKEN_BOOTSTRAP_DESKTOP_LOCAL_CONFIRMATION_SCREEN/);
  assert.match(sources.deploy_script_source!, /npm run check:token-bootstrap-desktop-local-confirmation-screen/);
});

test("token-bootstrap desktop local-confirmation screen remains private and does not enable issuance", () => {
  const serverSource = readFileSync(new URL("../src/api/server.ts", import.meta.url), "utf8");
  assert.equal(serverSource.includes("/api/me/device-lifecycle/token-bootstrap/desktop-local-confirmation-screen"), false);
  assert.equal(serverSource.includes("deviceLifecycleTokenBootstrapDesktopLocalConfirmationScreen"), false);

  const declaration = createDeviceLifecycleTokenBootstrapDesktopLocalConfirmationScreenDeclaration();
  assert.equal(declaration.currentServerState, "challenge_submit_public/disabled");
  assert.equal(declaration.publicTokenIssuance, "disabled");
  assert.equal(declaration.networkAccess, "forbidden");
  assert.equal(declaration.productionMutation, "forbidden");
  assert.equal(declaration.persistentStorageWrites, "forbidden");
  assert.equal(declaration.localAuth.usesDesktopLocalAuthPrompt, true);
  assert.equal(declaration.vault.usesOsCredentialVault, true);
  assert.equal(declaration.runtimeGuards.noSubmitAction, true);
});
