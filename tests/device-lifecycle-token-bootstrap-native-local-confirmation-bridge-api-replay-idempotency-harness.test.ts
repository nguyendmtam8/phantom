import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

import {
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarnessFixtureSet,
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarnessReferenceDeclarations,
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarness,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarnessDeclaration,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarnessEvaluation,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarnessFixtureSet,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarnessSourceSnapshot,
} from "../src/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarness.js";

const fixtureRaw = readFileSync(
  new URL("./fixtures/native-token-bootstrap-native-local-confirmation-bridge-api-replay-idempotency-harness.v1.json", import.meta.url),
  "utf8",
);
const fixtures = JSON.parse(fixtureRaw) as DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarnessFixtureSet;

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

function replayHarnessSources(): string {
  return [
    readFileSync(new URL("../native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiReplayIdempotencyHarness.mjs", import.meta.url), "utf8"),
    readFileSync(new URL("../native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiReplayIdempotencyHarness.mjs", import.meta.url), "utf8"),
    readFileSync(new URL("../native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiReplayIdempotencyHarness.mjs", import.meta.url), "utf8"),
    readFileSync(new URL("../native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiReplayIdempotencyHarness.mjs", import.meta.url), "utf8"),
  ].join("\n");
}

function sourceSnapshot(): DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarnessSourceSnapshot {
  return {
    current_public_server_source: currentPublicSource(),
    replay_harness_sources: replayHarnessSources(),
    contract_document_source: readFileSync(
      new URL("../docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_REPLAY_IDEMPOTENCY_HARNESS.md", import.meta.url),
      "utf8",
    ),
    operations_runbook_source: readFileSync(new URL("../docs/OPERATIONS_RUNBOOK.md", import.meta.url), "utf8"),
    verify_script_source: readFileSync(new URL("../scripts/verify.js", import.meta.url), "utf8"),
    ci_workflow_source: readFileSync(new URL("../.github/workflows/verify.yml", import.meta.url), "utf8"),
    deploy_script_source: readFileSync(new URL("../scripts/deploy.sh", import.meta.url), "utf8"),
  };
}

function readyAdapterFacadeEvaluation() {
  return {
    status: "native_local_confirmation_bridge_api_adapter_facade_ready" as const,
    current_public_mount_state: "challenge_submit_public" as const,
    current_issuance_mode: "disabled" as const,
    target_future_issuance_mode: "enabled" as const,
    issues: [],
  };
}

async function loadPlatformReplayHarness(
  relativePath: string,
): Promise<DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarnessDeclaration> {
  const module = await import(relativePath);
  assert.equal(typeof module.loadTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarness, "function");
  assert.equal(
    module.loadTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarness(),
    module.TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_REPLAY_IDEMPOTENCY_HARNESS,
  );
  return module.TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_REPLAY_IDEMPOTENCY_HARNESS as
    DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarnessDeclaration;
}

async function replayHarnessDeclarations(): Promise<DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarnessDeclaration[]> {
  return [
    await loadPlatformReplayHarness("../native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiReplayIdempotencyHarness.mjs"),
    await loadPlatformReplayHarness("../native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiReplayIdempotencyHarness.mjs"),
    await loadPlatformReplayHarness("../native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiReplayIdempotencyHarness.mjs"),
  ];
}

async function readyEvaluationInput() {
  return {
    replayHarnesses: await replayHarnessDeclarations(),
    sources: sourceSnapshot(),
    native_local_confirmation_bridge_api_adapter_facade_evaluation: readyAdapterFacadeEvaluation(),
  };
}

function issueStatuses(evaluation: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarnessEvaluation): string[] {
  return evaluation.issues.map((issue) => issue.status);
}

async function negativeCase(name: string): Promise<DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarnessEvaluation> {
  const input = await readyEvaluationInput();

  if (name === "adapter-facade-not-ready") {
    input.native_local_confirmation_bridge_api_adapter_facade_evaluation = {
      status: "not_ready",
      current_public_mount_state: "challenge_submit_public",
      current_issuance_mode: "disabled",
      target_future_issuance_mode: "enabled",
      issues: [{ component: "bridge-api-adapter-facade", status: "public_issuance_enabled", detail: "test" }],
    } as never;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarness(input);
  }

  if (name === "missing-desktop-replay-harness") {
    input.replayHarnesses = input.replayHarnesses.filter((declaration) => declaration.platform !== "desktop");
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarness(input);
  }

  if (name === "android-case-order-drift") {
    input.replayHarnesses = clone(input.replayHarnesses);
    input.replayHarnesses[0].replayCases = [
      input.replayHarnesses[0].replayCases[1],
      input.replayHarnesses[0].replayCases[0],
      ...input.replayHarnesses[0].replayCases.slice(2),
    ];
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarness(input);
  }

  if (name === "ios-idempotency-key-drift") {
    input.replayHarnesses = clone(input.replayHarnesses);
    input.replayHarnesses[1].replayCases[0].expectedIdempotencyKey = "tb-idem:drifted";
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarness(input);
  }

  if (name === "desktop-submit-on-replay") {
    input.replayHarnesses = clone(input.replayHarnesses);
    input.replayHarnesses[2].replayCases[6].noSubmitOnReplay = false;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarness(input);
  }

  if (name === "missing-replay-source-marker") {
    input.sources.replay_harness_sources = input.sources.replay_harness_sources!.replaceAll(
      "typed_bridge_api_replay_idempotency_harness",
      "typed_bridge_replay_harness",
    );
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarness(input);
  }

  if (name === "forbidden-replay-source-network") {
    input.sources.replay_harness_sources = `${input.sources.replay_harness_sources}
      fetch("/api/me/device-lifecycle/token-bootstrap/challenge")
    `;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarness(input);
  }

  if (name === "current-public-runtime-marker") {
    input.sources.current_public_server_source = `${input.sources.current_public_server_source}
      createDeviceLifecycleTokenBootstrapRuntimeRouter({});
    `;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarness(input);
  }

  throw new Error(`unknown native bridge API replay/idempotency harness negative case: ${name}`);
}

test("token-bootstrap native bridge API replay/idempotency harness fixture set is canonical", () => {
  assert.equal(
    fixtureRaw,
    `${JSON.stringify(createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarnessFixtureSet(), null, 2)}\n`,
  );
  assert.deepEqual(fixtures, createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarnessFixtureSet());
});

test("token-bootstrap native bridge API replay/idempotency harness accepts platform declarations", async () => {
  assert.deepEqual(evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarness(await readyEvaluationInput()), {
    status: "native_local_confirmation_bridge_api_replay_idempotency_harness_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  });
});

test("token-bootstrap native bridge API replay/idempotency harness matches server reference", async () => {
  assert.deepEqual(
    await replayHarnessDeclarations(),
    createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarnessReferenceDeclarations(),
  );
});

test("token-bootstrap native bridge API replay/idempotency harness pins callback replay behavior", async () => {
  for (const declaration of await replayHarnessDeclarations()) {
    assert.equal(declaration.harnessMarker, "native_local_confirmation_bridge_api_replay_idempotency_harness");
    assert.deepEqual(declaration.replayCases, fixtures.required_replay_cases);
    assert.equal(declaration.replayCases.every((caseItem) => caseItem.localOnly && caseItem.idempotent && caseItem.replaySafe), true);
    assert.equal(declaration.replayCases.every((caseItem) => caseItem.noSubmitOnReplay), true);
    assert.equal(declaration.replayCases.every((caseItem) => caseItem.noMutationOnReplay), true);
    assert.equal(declaration.replayCases.every((caseItem) => caseItem.noTokenMaterialOnReplay), true);
    assert.equal(declaration.replayCases[3].requiresFreshPlatformResult, true);
    assert.equal(declaration.replayCases[7].replayPolicy, "local_only_preview_same_hash");
    assert.equal(JSON.stringify(declaration.replayCases).includes("plaintext_lifecycle_token\":\""), false);
  }
});

test("token-bootstrap native bridge API replay/idempotency harness negative cases preserve issue statuses", async () => {
  for (const negative of fixtures.negative_fixture_cases) {
    const statuses = issueStatuses(await negativeCase(negative.name));
    for (const expected of negative.expected_issue_statuses) {
      assert.equal(statuses.includes(expected), true, negative.name);
    }
  }
});

test("token-bootstrap native bridge API replay/idempotency harness rejects shape drift and weak guards", async () => {
  const input = await readyEvaluationInput();
  input.replayHarnesses = clone(input.replayHarnesses);
  input.replayHarnesses[0].v = 2 as never;
  input.replayHarnesses[0].kind = "wrong-kind";
  input.replayHarnesses[0].harnessName = "wrong-name";
  input.replayHarnesses[0].currentServerState = "challenge_submit_public/enabled";
  input.replayHarnesses[0].publicTokenIssuance = "enabled";
  input.replayHarnesses[0].networkAccess = "allowed";
  input.replayHarnesses[0].productionMutation = "allowed";
  input.replayHarnesses[0].persistentStorageWrites = "allowed";
  input.replayHarnesses[0].bridgeTransport = "remote_bridge";
  input.replayHarnesses[0].adapterFacade = {} as never;
  input.replayHarnesses[0].replayCases = [];
  input.replayHarnesses[0].sourceFiles = [];
  input.replayHarnesses[0].bindings = {} as never;
  input.replayHarnesses[0].guards.noPlaintextLifecycleToken = false;

  const statuses = issueStatuses(evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarness(input));
  assert.equal(statuses.includes("replay_harness_version_mismatch"), true);
  assert.equal(statuses.includes("replay_harness_kind_mismatch"), true);
  assert.equal(statuses.includes("replay_harness_name_mismatch"), true);
  assert.equal(statuses.includes("invalid_current_state"), true);
  assert.equal(statuses.includes("public_issuance_enabled"), true);
  assert.equal(statuses.includes("network_or_mutation_allowed"), true);
  assert.equal(statuses.includes("persistent_storage_write_allowed"), true);
  assert.equal(statuses.includes("invalid_bridge_transport"), true);
  assert.equal(statuses.includes("adapter_facade_mismatch"), true);
  assert.equal(statuses.includes("replay_case_missing"), true);
  assert.equal(statuses.includes("source_file_missing"), true);
  assert.equal(statuses.includes("binding_missing"), true);
  assert.equal(statuses.includes("replay_harness_guard_missing"), true);
});

test("token-bootstrap native bridge API replay/idempotency harness script is wired and syntax-valid", () => {
  const packageJson = readFileSync(new URL("../package.json", import.meta.url), "utf8");
  assert.equal(packageJson.includes("check:token-bootstrap-native-local-confirmation-bridge-api-replay-idempotency-harness"), true);

  const verifyScript = readFileSync(new URL("../scripts/verify.js", import.meta.url), "utf8");
  assert.equal(verifyScript.includes('["run", "check:token-bootstrap-native-local-confirmation-bridge-api-replay-idempotency-harness"]'), true);

  const ciWorkflow = readFileSync(new URL("../.github/workflows/verify.yml", import.meta.url), "utf8");
  assert.equal(ciWorkflow.includes("Run token bootstrap native-local-confirmation-bridge-api-replay-idempotency-harness preflight"), true);

  const deployScript = readFileSync(new URL("../scripts/deploy.sh", import.meta.url), "utf8");
  assert.equal(deployScript.includes("CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_REPLAY_IDEMPOTENCY_HARNESS"), true);
  assert.equal(deployScript.includes("npm run check:token-bootstrap-native-local-confirmation-bridge-api-replay-idempotency-harness"), true);

  const result = spawnSync(process.execPath, ["--check", "scripts/check-token-bootstrap-native-local-confirmation-bridge-api-replay-idempotency-harness.js"], {
    cwd: fileURLToPath(new URL("..", import.meta.url)),
    encoding: "utf8",
  });
  assert.equal(result.status, 0, result.stderr);
});

test("token-bootstrap native bridge API replay/idempotency harness remains private and local-only", async () => {
  const server = currentPublicSource();
  assert.equal(server.includes("createDeviceLifecycleTokenBootstrapRuntimeRouter"), false);

  const sources = replayHarnessSources();
  assert.equal(sources.includes("fetch("), false);
  assert.equal(sources.includes("submitSignedEnvelope"), false);
  assert.equal(sources.includes("issueLifecycleToken"), false);
  assert.equal(sources.includes("telegramInitData"), false);

  for (const declaration of await replayHarnessDeclarations()) {
    assert.equal(declaration.publicTokenIssuance, "disabled");
    assert.equal(declaration.networkAccess, "forbidden");
    assert.equal(declaration.productionMutation, "forbidden");
    assert.equal(declaration.persistentStorageWrites, "forbidden");
    assert.equal(declaration.bridgeTransport, "local_in_process_native_bridge");
    assert.equal(declaration.replayCases.some((caseItem) => !caseItem.noSubmitOnReplay), false);
  }
});
