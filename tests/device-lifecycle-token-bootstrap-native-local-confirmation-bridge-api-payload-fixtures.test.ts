import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

import {
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtureSet,
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadReferenceFixtures,
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtures,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtureDeclaration,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtureEvaluation,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtureSet,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtureSourceSnapshot,
} from "../src/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtures.js";

const fixtureRaw = readFileSync(
  new URL("./fixtures/native-token-bootstrap-native-local-confirmation-bridge-api-payload-fixtures.v1.json", import.meta.url),
  "utf8",
);
const fixtures = JSON.parse(fixtureRaw) as DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtureSet;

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

function payloadFixtureSources(): string {
  return [
    readFileSync(new URL("../native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiPayloadFixtures.mjs", import.meta.url), "utf8"),
    readFileSync(new URL("../native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiPayloadFixtures.mjs", import.meta.url), "utf8"),
    readFileSync(new URL("../native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiPayloadFixtures.mjs", import.meta.url), "utf8"),
    readFileSync(new URL("../native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiPayloadFixtures.mjs", import.meta.url), "utf8"),
  ].join("\n");
}

function sourceSnapshot(): DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtureSourceSnapshot {
  return {
    current_public_server_source: currentPublicSource(),
    payload_fixture_sources: payloadFixtureSources(),
    contract_document_source: readFileSync(
      new URL("../docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_PAYLOAD_FIXTURES.md", import.meta.url),
      "utf8",
    ),
    operations_runbook_source: readFileSync(new URL("../docs/OPERATIONS_RUNBOOK.md", import.meta.url), "utf8"),
    verify_script_source: readFileSync(new URL("../scripts/verify.js", import.meta.url), "utf8"),
    ci_workflow_source: readFileSync(new URL("../.github/workflows/verify.yml", import.meta.url), "utf8"),
    deploy_script_source: readFileSync(new URL("../scripts/deploy.sh", import.meta.url), "utf8"),
  };
}

function readyScenarioHarnessEvaluation() {
  return {
    status: "native_local_confirmation_bridge_api_scenario_harness_ready" as const,
    current_public_mount_state: "challenge_submit_public" as const,
    current_issuance_mode: "disabled" as const,
    target_future_issuance_mode: "enabled" as const,
    issues: [],
  };
}

async function loadPlatformPayloadFixtures(
  relativePath: string,
): Promise<DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtureDeclaration> {
  const module = await import(relativePath);
  assert.equal(typeof module.loadTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtures, "function");
  assert.equal(
    module.loadTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtures(),
    module.TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_PAYLOAD_FIXTURES,
  );
  return module.TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_PAYLOAD_FIXTURES as
    DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtureDeclaration;
}

async function payloadDeclarations(): Promise<DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtureDeclaration[]> {
  return [
    await loadPlatformPayloadFixtures("../native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiPayloadFixtures.mjs"),
    await loadPlatformPayloadFixtures("../native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiPayloadFixtures.mjs"),
    await loadPlatformPayloadFixtures("../native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiPayloadFixtures.mjs"),
  ];
}

async function readyEvaluationInput() {
  return {
    payloadFixtures: await payloadDeclarations(),
    sources: sourceSnapshot(),
    native_local_confirmation_bridge_api_scenario_harness_evaluation: readyScenarioHarnessEvaluation(),
  };
}

function issueStatuses(evaluation: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtureEvaluation): string[] {
  return evaluation.issues.map((issue) => issue.status);
}

async function negativeCase(name: string): Promise<DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtureEvaluation> {
  const input = await readyEvaluationInput();

  if (name === "scenario-harness-not-ready") {
    input.native_local_confirmation_bridge_api_scenario_harness_evaluation = {
      status: "not_ready",
      current_public_mount_state: "challenge_submit_public",
      current_issuance_mode: "disabled",
      target_future_issuance_mode: "enabled",
      issues: [{ component: "bridge-api-scenario-harness", status: "public_issuance_enabled", detail: "test" }],
    } as never;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtures(input);
  }

  if (name === "missing-desktop-payload-fixtures") {
    input.payloadFixtures = input.payloadFixtures.filter((declaration) => declaration.platform !== "desktop");
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtures(input);
  }

  if (name === "android-payload-order-drift") {
    input.payloadFixtures = clone(input.payloadFixtures);
    input.payloadFixtures[0].payloadTrace = [
      input.payloadFixtures[0].payloadTrace[1],
      input.payloadFixtures[0].payloadTrace[0],
      ...input.payloadFixtures[0].payloadTrace.slice(2),
    ];
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtures(input);
  }

  if (name === "ios-callback-payload-kind-drift") {
    input.payloadFixtures = clone(input.payloadFixtures);
    input.payloadFixtures[1].payloadTrace[0].request.kind = "wrong_request_kind";
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtures(input);
  }

  if (name === "desktop-plaintext-token-leak") {
    input.payloadFixtures = clone(input.payloadFixtures);
    input.payloadFixtures[2].payloadTrace[8].response.canonical.plaintext_lifecycle_token = "forbidden";
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtures(input);
  }

  if (name === "submit-payload-present") {
    input.payloadFixtures = clone(input.payloadFixtures);
    input.payloadFixtures[0].payloadTrace = [
      ...input.payloadFixtures[0].payloadTrace,
      {
        index: 11,
        callback: "submit_signed_envelope_bridge",
        phase: "forbidden_submit",
        request: input.payloadFixtures[0].payloadTrace[0].request,
        response: input.payloadFixtures[0].payloadTrace[0].response,
        localOnly: false,
        sensitiveFieldsAbsent: input.payloadFixtures[0].payloadTrace[0].sensitiveFieldsAbsent,
      },
    ];
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtures(input);
  }

  if (name === "missing-payload-source-marker") {
    input.sources.payload_fixture_sources = input.sources.payload_fixture_sources!.replaceAll(
      "typed_callback_payload_fixtures",
      "typed_payloads",
    );
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtures(input);
  }

  if (name === "forbidden-payload-source-storage-write") {
    input.sources.payload_fixture_sources = `${input.sources.payload_fixture_sources}
      writeFileSync("token.txt", "secret")
    `;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtures(input);
  }

  if (name === "current-public-runtime-marker") {
    input.sources.current_public_server_source = `${input.sources.current_public_server_source}
      createDeviceLifecycleTokenBootstrapRuntimeRouter({});
    `;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtures(input);
  }

  throw new Error(`unknown native bridge API payload fixture negative case: ${name}`);
}

test("token-bootstrap native bridge API payload fixture set is canonical", () => {
  assert.equal(
    fixtureRaw,
    `${JSON.stringify(createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtureSet(), null, 2)}\n`,
  );
  assert.deepEqual(fixtures, createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtureSet());
});

test("token-bootstrap native bridge API payload fixtures accept platform declarations", async () => {
  assert.deepEqual(evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtures(await readyEvaluationInput()), {
    status: "native_local_confirmation_bridge_api_payload_fixtures_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  });
});

test("token-bootstrap native bridge API payload fixtures match server reference", async () => {
  assert.deepEqual(
    await payloadDeclarations(),
    createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadReferenceFixtures(),
  );
});

test("token-bootstrap native bridge API payload fixtures preserve typed callback payloads", async () => {
  for (const declaration of await payloadDeclarations()) {
    assert.equal(declaration.fixtureMarker, "native_local_confirmation_bridge_api_payload_fixtures");
    assert.deepEqual(declaration.payloadTrace, fixtures.required_payload_trace);
    assert.equal(declaration.payloadTrace.every((step) => step.localOnly), true);
    assert.equal(declaration.payloadTrace[0].request.kind, "load_challenge_readonly_request");
    assert.equal(declaration.payloadTrace[7].response.kind, "local_only_signed_envelope_preview_response");
    assert.equal(declaration.payloadTrace[8].response.canonical.plaintext_token_visible, false);
    assert.equal(JSON.stringify(declaration.payloadTrace).includes("plaintext_lifecycle_token\":\""), false);
  }
});

test("token-bootstrap native bridge API payload fixture negative cases preserve issue statuses", async () => {
  for (const negative of fixtures.negative_fixture_cases) {
    const statuses = issueStatuses(await negativeCase(negative.name));
    for (const expected of negative.expected_issue_statuses) {
      assert.equal(statuses.includes(expected), true, negative.name);
    }
  }
});

test("token-bootstrap native bridge API payload fixtures reject shape drift and weak guards", async () => {
  const input = await readyEvaluationInput();
  input.payloadFixtures = clone(input.payloadFixtures);
  input.payloadFixtures[0].v = 2 as never;
  input.payloadFixtures[0].kind = "wrong-kind";
  input.payloadFixtures[0].fixtureName = "wrong-name";
  input.payloadFixtures[0].currentServerState = "challenge_submit_public/enabled";
  input.payloadFixtures[0].publicTokenIssuance = "enabled";
  input.payloadFixtures[0].networkAccess = "allowed";
  input.payloadFixtures[0].productionMutation = "allowed";
  input.payloadFixtures[0].persistentStorageWrites = "allowed";
  input.payloadFixtures[0].bridgeTransport = "remote_bridge";
  input.payloadFixtures[0].scenarioHarness = {} as never;
  input.payloadFixtures[0].payloadTrace = [];
  input.payloadFixtures[0].sourceFiles = [];
  input.payloadFixtures[0].bindings = {} as never;
  input.payloadFixtures[0].guards.noPlaintextLifecycleToken = false;

  const statuses = issueStatuses(evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtures(input));
  assert.equal(statuses.includes("payload_fixtures_version_mismatch"), true);
  assert.equal(statuses.includes("payload_fixtures_kind_mismatch"), true);
  assert.equal(statuses.includes("payload_fixtures_name_mismatch"), true);
  assert.equal(statuses.includes("invalid_current_state"), true);
  assert.equal(statuses.includes("public_issuance_enabled"), true);
  assert.equal(statuses.includes("network_or_mutation_allowed"), true);
  assert.equal(statuses.includes("persistent_storage_write_allowed"), true);
  assert.equal(statuses.includes("invalid_bridge_transport"), true);
  assert.equal(statuses.includes("scenario_harness_mismatch"), true);
  assert.equal(statuses.includes("payload_trace_missing"), true);
  assert.equal(statuses.includes("source_file_missing"), true);
  assert.equal(statuses.includes("binding_missing"), true);
  assert.equal(statuses.includes("payload_guard_missing"), true);
});

test("token-bootstrap native bridge API payload fixture script is wired and syntax-valid", () => {
  const packageJson = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8")) as {
    scripts: Record<string, string>;
  };
  assert.equal(
    packageJson.scripts["check:token-bootstrap-native-local-confirmation-bridge-api-payload-fixtures"],
    "node scripts/check-token-bootstrap-native-local-confirmation-bridge-api-payload-fixtures.js",
  );

  const scriptUrl = new URL("../scripts/check-token-bootstrap-native-local-confirmation-bridge-api-payload-fixtures.js", import.meta.url);
  const scriptPath = fileURLToPath(scriptUrl);
  const syntax = spawnSync(process.execPath, ["--check", scriptPath], { encoding: "utf8" });
  assert.equal(syntax.status, 0, syntax.stderr);

  const scriptSource = readFileSync(scriptUrl, "utf8");
  assert.match(scriptSource, /native-token-bootstrap-native-local-confirmation-bridge-api-payload-fixtures\.v1\.json/);
  assert.match(scriptSource, /tokenBootstrapLocalConfirmationBridgeApiPayloadFixtures\.mjs/);
  assert.match(scriptSource, /dist\/services\/deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtures\.js/);
});

test("token-bootstrap native bridge API payload fixtures are visible in verify CI and deploy preflights", () => {
  const sources = sourceSnapshot();
  assert.match(
    sources.verify_script_source!,
    /\["run", "check:token-bootstrap-native-local-confirmation-bridge-api-payload-fixtures"\]/,
  );
  assert.match(sources.ci_workflow_source!, /Run token bootstrap native-local-confirmation-bridge-api-payload-fixtures preflight/);
  assert.match(sources.ci_workflow_source!, /npm run check:token-bootstrap-native-local-confirmation-bridge-api-payload-fixtures/);
  assert.match(sources.deploy_script_source!, /CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_PAYLOAD_FIXTURES/);
  assert.match(sources.deploy_script_source!, /npm run check:token-bootstrap-native-local-confirmation-bridge-api-payload-fixtures/);
});

test("token-bootstrap native bridge API payload fixtures remain private and do not enable issuance", async () => {
  const serverSource = readFileSync(new URL("../src/api/server.ts", import.meta.url), "utf8");
  assert.equal(serverSource.includes("/api/me/device-lifecycle/token-bootstrap/native-local-confirmation-bridge-api-payload-fixtures"), false);
  assert.equal(serverSource.includes("deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtures"), false);

  for (const declaration of await payloadDeclarations()) {
    assert.equal(declaration.currentServerState, "challenge_submit_public/disabled");
    assert.equal(declaration.publicTokenIssuance, "disabled");
    assert.equal(declaration.networkAccess, "forbidden");
    assert.equal(declaration.productionMutation, "forbidden");
    assert.equal(declaration.persistentStorageWrites, "forbidden");
    assert.equal(declaration.guards.noSubmitAction, true);
    assert.equal(declaration.guards.noNetworkRequests, true);
    assert.equal(declaration.guards.noTokenIssuance, true);
    assert.equal(declaration.guards.noPlaintextLifecycleToken, true);
    assert.equal(declaration.guards.noPrivateKeyMaterial, true);
    assert.equal(declaration.guards.noTelegramBridgeAuth, true);
  }
});
