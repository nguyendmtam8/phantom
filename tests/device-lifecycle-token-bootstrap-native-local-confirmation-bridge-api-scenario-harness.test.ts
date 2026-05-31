import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

import {
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarnessFixtureSet,
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioReferenceHarnesses,
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarness,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarnessDeclaration,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarnessEvaluation,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarnessFixtureSet,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarnessSourceSnapshot,
} from "../src/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarness.js";

const fixtureRaw = readFileSync(
  new URL("./fixtures/native-token-bootstrap-native-local-confirmation-bridge-api-scenario-harness.v1.json", import.meta.url),
  "utf8",
);
const fixtures = JSON.parse(fixtureRaw) as DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarnessFixtureSet;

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

function scenarioHarnessSources(): string {
  return [
    readFileSync(new URL("../native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiScenarioHarness.mjs", import.meta.url), "utf8"),
    readFileSync(new URL("../native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiScenarioHarness.mjs", import.meta.url), "utf8"),
    readFileSync(new URL("../native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiScenarioHarness.mjs", import.meta.url), "utf8"),
    readFileSync(new URL("../native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiScenarioHarness.mjs", import.meta.url), "utf8"),
  ].join("\n");
}

function sourceSnapshot(): DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarnessSourceSnapshot {
  return {
    current_public_server_source: currentPublicSource(),
    scenario_harness_sources: scenarioHarnessSources(),
    contract_document_source: readFileSync(
      new URL("../docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_SCENARIO_HARNESS.md", import.meta.url),
      "utf8",
    ),
    operations_runbook_source: readFileSync(new URL("../docs/OPERATIONS_RUNBOOK.md", import.meta.url), "utf8"),
    verify_script_source: readFileSync(new URL("../scripts/verify.js", import.meta.url), "utf8"),
    ci_workflow_source: readFileSync(new URL("../.github/workflows/verify.yml", import.meta.url), "utf8"),
    deploy_script_source: readFileSync(new URL("../scripts/deploy.sh", import.meta.url), "utf8"),
  };
}

function readyBridgeApiStubsEvaluation() {
  return {
    status: "native_local_confirmation_bridge_api_stubs_ready" as const,
    current_public_mount_state: "challenge_submit_public" as const,
    current_issuance_mode: "disabled" as const,
    target_future_issuance_mode: "enabled" as const,
    issues: [],
  };
}

async function loadPlatformScenarioHarness(
  relativePath: string,
): Promise<DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarnessDeclaration> {
  const module = await import(relativePath);
  assert.equal(typeof module.loadTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarness, "function");
  assert.equal(
    module.loadTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarness(),
    module.TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_SCENARIO_HARNESS,
  );
  return module.TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_SCENARIO_HARNESS as
    DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarnessDeclaration;
}

async function scenarioHarnesses(): Promise<DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarnessDeclaration[]> {
  return [
    await loadPlatformScenarioHarness("../native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiScenarioHarness.mjs"),
    await loadPlatformScenarioHarness("../native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiScenarioHarness.mjs"),
    await loadPlatformScenarioHarness("../native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiScenarioHarness.mjs"),
  ];
}

async function readyEvaluationInput() {
  return {
    harnesses: await scenarioHarnesses(),
    sources: sourceSnapshot(),
    native_local_confirmation_bridge_api_stubs_evaluation: readyBridgeApiStubsEvaluation(),
  };
}

function issueStatuses(evaluation: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarnessEvaluation): string[] {
  return evaluation.issues.map((issue) => issue.status);
}

async function negativeCase(name: string): Promise<DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarnessEvaluation> {
  const input = await readyEvaluationInput();

  if (name === "bridge-api-stubs-not-ready") {
    input.native_local_confirmation_bridge_api_stubs_evaluation = {
      status: "not_ready",
      current_public_mount_state: "challenge_submit_public",
      current_issuance_mode: "disabled",
      target_future_issuance_mode: "enabled",
      issues: [{ component: "bridge-api-stubs", status: "public_issuance_enabled", detail: "test" }],
    } as never;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarness(input);
  }

  if (name === "missing-ios-scenario-harness") {
    input.harnesses = input.harnesses.filter((harness) => harness.platform !== "ios");
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarness(input);
  }

  if (name === "android-bridge-api-stub-drift") {
    input.harnesses = clone(input.harnesses);
    input.harnesses[0].bridgeApiStub.kind = "wrong-kind";
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarness(input);
  }

  if (name === "ios-callback-trace-order-drift") {
    input.harnesses = clone(input.harnesses);
    input.harnesses[1].callbackTrace = [
      input.harnesses[1].callbackTrace[1],
      input.harnesses[1].callbackTrace[0],
      ...input.harnesses[1].callbackTrace.slice(2),
    ];
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarness(input);
  }

  if (name === "desktop-public-issuance-enabled") {
    input.harnesses = clone(input.harnesses);
    input.harnesses[2].publicTokenIssuance = "enabled";
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarness(input);
  }

  if (name === "forbidden-submit-callback") {
    input.harnesses = clone(input.harnesses);
    input.harnesses[0].callbackTrace = [
      ...input.harnesses[0].callbackTrace,
      {
        index: 11,
        callback: "submit_signed_envelope_bridge",
        phase: "forbidden_submit",
        outcome: "forbidden",
        localOnly: false,
      },
    ];
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarness(input);
  }

  if (name === "missing-rollback-callback") {
    input.harnesses = clone(input.harnesses);
    input.harnesses[0].callbackTrace = input.harnesses[0].callbackTrace.filter(
      (step) => step.callback !== "rollback_to_disabled_bridge",
    );
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarness(input);
  }

  if (name === "missing-scenario-source-marker") {
    input.sources.scenario_harness_sources = input.sources.scenario_harness_sources!.replaceAll(
      "deterministic_callback_trace",
      "deterministic_trace",
    );
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarness(input);
  }

  if (name === "forbidden-scenario-network-client") {
    input.sources.scenario_harness_sources = `${input.sources.scenario_harness_sources}
      fetch("/token-bootstrap")
    `;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarness(input);
  }

  if (name === "current-public-runtime-marker") {
    input.sources.current_public_server_source = `${input.sources.current_public_server_source}
      createDeviceLifecycleTokenBootstrapRuntimeRouter({});
    `;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarness(input);
  }

  throw new Error(`unknown native local-confirmation bridge API scenario harness negative fixture case: ${name}`);
}

test("token-bootstrap native local-confirmation bridge API scenario harness fixture is canonical", () => {
  assert.equal(
    fixtureRaw,
    `${JSON.stringify(createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarnessFixtureSet(), null, 2)}\n`,
  );
  assert.deepEqual(fixtures, createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarnessFixtureSet());
});

test("token-bootstrap native local-confirmation bridge API scenario harness accepts platform declarations", async () => {
  assert.deepEqual(evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarness(await readyEvaluationInput()), {
    status: "native_local_confirmation_bridge_api_scenario_harness_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  });
});

test("token-bootstrap native local-confirmation bridge API scenario harness declarations match server reference", async () => {
  assert.deepEqual(
    await scenarioHarnesses(),
    createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioReferenceHarnesses(),
  );
});

test("token-bootstrap native local-confirmation bridge API scenario harnesses preserve deterministic local-only trace order", async () => {
  for (const harness of await scenarioHarnesses()) {
    assert.equal(harness.harnessMarker, "native_local_confirmation_bridge_api_scenario_harness");
    assert.equal(harness.bridgeApiStub.stubMarker, "native_local_confirmation_bridge_api_stub");
    assert.deepEqual(harness.callbackTrace, fixtures.required_callback_trace);
    assert.equal(harness.callbackTrace.every((step) => step.localOnly), true);
    assert.equal(harness.callbackTrace[0].callback, "load_challenge_readonly_bridge");
    assert.equal(harness.callbackTrace.at(-1)?.callback, "rollback_to_disabled_bridge");
    assert.equal(harness.callbackTrace.some((step) => step.callback === "submit_signed_envelope_bridge"), false);
  }
});

test("token-bootstrap native local-confirmation bridge API scenario harness negative fixtures preserve issue statuses", async () => {
  for (const negative of fixtures.negative_fixture_cases) {
    const statuses = issueStatuses(await negativeCase(negative.name));
    for (const expected of negative.expected_issue_statuses) {
      assert.equal(statuses.includes(expected), true, negative.name);
    }
  }
});

test("token-bootstrap native local-confirmation bridge API scenario harness rejects shape drift and weak guards", async () => {
  const input = await readyEvaluationInput();
  input.harnesses = clone(input.harnesses);
  input.harnesses[0].v = 2 as never;
  input.harnesses[0].kind = "wrong-kind";
  input.harnesses[0].harnessName = "wrong-name";
  input.harnesses[0].currentServerState = "challenge_submit_public/enabled";
  input.harnesses[0].publicTokenIssuance = "enabled";
  input.harnesses[0].networkAccess = "allowed";
  input.harnesses[0].productionMutation = "allowed";
  input.harnesses[0].persistentStorageWrites = "allowed";
  input.harnesses[0].bridgeTransport = "remote_bridge";
  input.harnesses[0].bridgeApiStub = {} as never;
  input.harnesses[0].callbackTrace = [];
  input.harnesses[0].sourceFiles = [];
  input.harnesses[0].bindings = {} as never;
  input.harnesses[0].guards.noSubmitAction = false;

  const statuses = issueStatuses(evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarness(input));
  assert.equal(statuses.includes("scenario_harness_version_mismatch"), true);
  assert.equal(statuses.includes("scenario_harness_kind_mismatch"), true);
  assert.equal(statuses.includes("scenario_harness_name_mismatch"), true);
  assert.equal(statuses.includes("invalid_current_state"), true);
  assert.equal(statuses.includes("public_issuance_enabled"), true);
  assert.equal(statuses.includes("network_or_mutation_allowed"), true);
  assert.equal(statuses.includes("persistent_storage_write_allowed"), true);
  assert.equal(statuses.includes("invalid_bridge_transport"), true);
  assert.equal(statuses.includes("bridge_api_stub_mismatch"), true);
  assert.equal(statuses.includes("callback_trace_missing"), true);
  assert.equal(statuses.includes("source_file_missing"), true);
  assert.equal(statuses.includes("binding_missing"), true);
  assert.equal(statuses.includes("scenario_guard_missing"), true);
});

test("token-bootstrap native local-confirmation bridge API scenario harness script is wired and syntax-valid", () => {
  const packageJson = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8")) as {
    scripts: Record<string, string>;
  };
  assert.equal(
    packageJson.scripts["check:token-bootstrap-native-local-confirmation-bridge-api-scenario-harness"],
    "node scripts/check-token-bootstrap-native-local-confirmation-bridge-api-scenario-harness.js",
  );

  const scriptUrl = new URL("../scripts/check-token-bootstrap-native-local-confirmation-bridge-api-scenario-harness.js", import.meta.url);
  const scriptPath = fileURLToPath(scriptUrl);
  const syntax = spawnSync(process.execPath, ["--check", scriptPath], { encoding: "utf8" });
  assert.equal(syntax.status, 0, syntax.stderr);

  const scriptSource = readFileSync(scriptUrl, "utf8");
  assert.match(scriptSource, /native-token-bootstrap-native-local-confirmation-bridge-api-scenario-harness\.v1\.json/);
  assert.match(scriptSource, /tokenBootstrapLocalConfirmationBridgeApiScenarioHarness\.mjs/);
  assert.match(scriptSource, /dist\/services\/deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarness\.js/);
});

test("token-bootstrap native local-confirmation bridge API scenario harness is visible in verify CI and deploy preflights", () => {
  const sources = sourceSnapshot();
  assert.match(
    sources.verify_script_source!,
    /\["run", "check:token-bootstrap-native-local-confirmation-bridge-api-scenario-harness"\]/,
  );
  assert.match(sources.ci_workflow_source!, /Run token bootstrap native-local-confirmation-bridge-api-scenario-harness preflight/);
  assert.match(sources.ci_workflow_source!, /npm run check:token-bootstrap-native-local-confirmation-bridge-api-scenario-harness/);
  assert.match(sources.deploy_script_source!, /CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_SCENARIO_HARNESS/);
  assert.match(sources.deploy_script_source!, /npm run check:token-bootstrap-native-local-confirmation-bridge-api-scenario-harness/);
});

test("token-bootstrap native local-confirmation bridge API scenario harness remains private and does not enable issuance", async () => {
  const serverSource = readFileSync(new URL("../src/api/server.ts", import.meta.url), "utf8");
  assert.equal(serverSource.includes("/api/me/device-lifecycle/token-bootstrap/native-local-confirmation-bridge-api-scenario-harness"), false);
  assert.equal(serverSource.includes("deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarness"), false);

  for (const harness of await scenarioHarnesses()) {
    assert.equal(harness.currentServerState, "challenge_submit_public/disabled");
    assert.equal(harness.publicTokenIssuance, "disabled");
    assert.equal(harness.networkAccess, "forbidden");
    assert.equal(harness.productionMutation, "forbidden");
    assert.equal(harness.persistentStorageWrites, "forbidden");
    assert.equal(harness.guards.noSubmitAction, true);
    assert.equal(harness.guards.noNetworkRequests, true);
    assert.equal(harness.guards.noTokenIssuance, true);
    assert.equal(harness.guards.noBackgroundSigning, true);
  }
});
