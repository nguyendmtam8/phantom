import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

import {
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarnessFixtureSet,
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarnessReferenceDeclarations,
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarness,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarnessDeclaration,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarnessEvaluation,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarnessFixtureSet,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarnessSourceSnapshot,
} from "../src/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarness.js";

const fixtureRaw = readFileSync(
  new URL("./fixtures/native-token-bootstrap-native-local-confirmation-bridge-api-failure-rollback-harness.v1.json", import.meta.url),
  "utf8",
);
const fixtures = JSON.parse(fixtureRaw) as DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarnessFixtureSet;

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

function failureRollbackSources(): string {
  return [
    readFileSync(new URL("../native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiFailureRollbackHarness.mjs", import.meta.url), "utf8"),
    readFileSync(new URL("../native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiFailureRollbackHarness.mjs", import.meta.url), "utf8"),
    readFileSync(new URL("../native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiFailureRollbackHarness.mjs", import.meta.url), "utf8"),
    readFileSync(new URL("../native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiFailureRollbackHarness.mjs", import.meta.url), "utf8"),
  ].join("\n");
}

function sourceSnapshot(): DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarnessSourceSnapshot {
  return {
    current_public_server_source: currentPublicSource(),
    failure_rollback_sources: failureRollbackSources(),
    contract_document_source: readFileSync(
      new URL("../docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_FAILURE_ROLLBACK_HARNESS.md", import.meta.url),
      "utf8",
    ),
    operations_runbook_source: readFileSync(new URL("../docs/OPERATIONS_RUNBOOK.md", import.meta.url), "utf8"),
    verify_script_source: readFileSync(new URL("../scripts/verify.js", import.meta.url), "utf8"),
    ci_workflow_source: readFileSync(new URL("../.github/workflows/verify.yml", import.meta.url), "utf8"),
    deploy_script_source: readFileSync(new URL("../scripts/deploy.sh", import.meta.url), "utf8"),
  };
}

function readyReplayHarnessEvaluation() {
  return {
    status: "native_local_confirmation_bridge_api_replay_idempotency_harness_ready" as const,
    current_public_mount_state: "challenge_submit_public" as const,
    current_issuance_mode: "disabled" as const,
    target_future_issuance_mode: "enabled" as const,
    issues: [],
  };
}

async function loadPlatformFailureRollbackHarness(
  relativePath: string,
): Promise<DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarnessDeclaration> {
  const module = await import(relativePath);
  assert.equal(typeof module.loadTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarness, "function");
  assert.equal(
    module.loadTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarness(),
    module.TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_FAILURE_ROLLBACK_HARNESS,
  );
  return module.TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_FAILURE_ROLLBACK_HARNESS as
    DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarnessDeclaration;
}

async function failureRollbackHarnessDeclarations(): Promise<DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarnessDeclaration[]> {
  return [
    await loadPlatformFailureRollbackHarness("../native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiFailureRollbackHarness.mjs"),
    await loadPlatformFailureRollbackHarness("../native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiFailureRollbackHarness.mjs"),
    await loadPlatformFailureRollbackHarness("../native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiFailureRollbackHarness.mjs"),
  ];
}

async function readyEvaluationInput() {
  return {
    failureRollbackHarnesses: await failureRollbackHarnessDeclarations(),
    sources: sourceSnapshot(),
    native_local_confirmation_bridge_api_replay_idempotency_harness_evaluation: readyReplayHarnessEvaluation(),
  };
}

function issueStatuses(evaluation: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarnessEvaluation): string[] {
  return evaluation.issues.map((issue) => issue.status);
}

async function negativeCase(name: string): Promise<DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarnessEvaluation> {
  const input = await readyEvaluationInput();

  if (name === "replay-harness-not-ready") {
    input.native_local_confirmation_bridge_api_replay_idempotency_harness_evaluation = {
      status: "not_ready",
      current_public_mount_state: "challenge_submit_public",
      current_issuance_mode: "disabled",
      target_future_issuance_mode: "enabled",
      issues: [{ component: "bridge-api-replay-idempotency-harness", status: "public_issuance_enabled", detail: "test" }],
    } as never;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarness(input);
  }

  if (name === "missing-desktop-failure-rollback-harness") {
    input.failureRollbackHarnesses = input.failureRollbackHarnesses.filter((declaration) => declaration.platform !== "desktop");
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarness(input);
  }

  if (name === "android-failure-case-order-drift") {
    input.failureRollbackHarnesses = clone(input.failureRollbackHarnesses);
    input.failureRollbackHarnesses[0].failureCases = [
      input.failureRollbackHarnesses[0].failureCases[1],
      input.failureRollbackHarnesses[0].failureCases[0],
      ...input.failureRollbackHarnesses[0].failureCases.slice(2),
    ];
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarness(input);
  }

  if (name === "ios-rollback-target-drift") {
    input.failureRollbackHarnesses = clone(input.failureRollbackHarnesses);
    input.failureRollbackHarnesses[1].failureCases[0].rollbackTargetState = "unsafe_intermediate_state";
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarness(input);
  }

  if (name === "desktop-submit-allowed-on-failure") {
    input.failureRollbackHarnesses = clone(input.failureRollbackHarnesses);
    input.failureRollbackHarnesses[2].failureCases[8].submitBlocked = false;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarness(input);
  }

  if (name === "missing-failure-source-marker") {
    input.sources.failure_rollback_sources = input.sources.failure_rollback_sources!.replaceAll(
      "typed_bridge_api_failure_rollback_harness",
      "typed_bridge_failure_harness",
    );
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarness(input);
  }

  if (name === "forbidden-failure-source-network") {
    input.sources.failure_rollback_sources = `${input.sources.failure_rollback_sources}
      fetch("/api/me/device-lifecycle/token-bootstrap/challenge")
    `;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarness(input);
  }

  if (name === "current-public-runtime-marker") {
    input.sources.current_public_server_source = `${input.sources.current_public_server_source}
      createDeviceLifecycleTokenBootstrapRuntimeRouter({});
    `;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarness(input);
  }

  throw new Error(`unknown native bridge API failure/rollback harness negative case: ${name}`);
}

test("token-bootstrap native bridge API failure/rollback harness fixture set is canonical", () => {
  assert.equal(
    fixtureRaw,
    `${JSON.stringify(createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarnessFixtureSet(), null, 2)}\n`,
  );
  assert.deepEqual(fixtures, createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarnessFixtureSet());
});

test("token-bootstrap native bridge API failure/rollback harness accepts platform declarations", async () => {
  assert.deepEqual(evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarness(await readyEvaluationInput()), {
    status: "native_local_confirmation_bridge_api_failure_rollback_harness_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  });
});

test("token-bootstrap native bridge API failure/rollback harness matches server reference", async () => {
  assert.deepEqual(
    await failureRollbackHarnessDeclarations(),
    createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarnessReferenceDeclarations(),
  );
});

test("token-bootstrap native bridge API failure/rollback harness pins failure and rollback behavior", async () => {
  for (const declaration of await failureRollbackHarnessDeclarations()) {
    assert.equal(declaration.harnessMarker, "native_local_confirmation_bridge_api_failure_rollback_harness");
    assert.deepEqual(declaration.failureCases, fixtures.required_failure_cases);
    assert.equal(declaration.failureCases.every((caseItem) => caseItem.localOnly && caseItem.rollbackRequired && caseItem.rollbackIdempotent), true);
    assert.equal(declaration.failureCases.every((caseItem) => caseItem.submitBlocked), true);
    assert.equal(declaration.failureCases.every((caseItem) => caseItem.mutationBlocked), true);
    assert.equal(declaration.failureCases.every((caseItem) => caseItem.tokenIssuanceBlocked), true);
    assert.equal(declaration.failureCases.every((caseItem) => caseItem.tokenMaterialRedacted), true);
    assert.equal(declaration.failureCases[3].failureTrigger, "platform_local_auth_cancel");
    assert.equal(declaration.failureCases[8].caseName, "local_only_signing_preview_failure");
    assert.equal(declaration.failureCases[10].expectedLocalState, "disabled_state_restored");
    assert.equal(JSON.stringify(declaration.failureCases).includes("plaintext_lifecycle_token\":\""), false);
  }
});

test("token-bootstrap native bridge API failure/rollback harness negative cases preserve issue statuses", async () => {
  for (const negative of fixtures.negative_fixture_cases) {
    const statuses = issueStatuses(await negativeCase(negative.name));
    for (const expected of negative.expected_issue_statuses) {
      assert.equal(statuses.includes(expected), true, negative.name);
    }
  }
});

test("token-bootstrap native bridge API failure/rollback harness rejects shape drift and weak guards", async () => {
  const input = await readyEvaluationInput();
  input.failureRollbackHarnesses = clone(input.failureRollbackHarnesses);
  input.failureRollbackHarnesses[0].v = 2 as never;
  input.failureRollbackHarnesses[0].kind = "wrong-kind";
  input.failureRollbackHarnesses[0].harnessName = "wrong-name";
  input.failureRollbackHarnesses[0].currentServerState = "challenge_submit_public/enabled";
  input.failureRollbackHarnesses[0].publicTokenIssuance = "enabled";
  input.failureRollbackHarnesses[0].networkAccess = "allowed";
  input.failureRollbackHarnesses[0].productionMutation = "allowed";
  input.failureRollbackHarnesses[0].persistentStorageWrites = "allowed";
  input.failureRollbackHarnesses[0].bridgeTransport = "remote_bridge";
  input.failureRollbackHarnesses[0].replayHarness = {} as never;
  input.failureRollbackHarnesses[0].failureCases = [];
  input.failureRollbackHarnesses[0].sourceFiles = [];
  input.failureRollbackHarnesses[0].bindings = {} as never;
  input.failureRollbackHarnesses[0].guards.noPlaintextLifecycleToken = false;

  const statuses = issueStatuses(evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiFailureRollbackHarness(input));
  assert.equal(statuses.includes("failure_rollback_harness_version_mismatch"), true);
  assert.equal(statuses.includes("failure_rollback_harness_kind_mismatch"), true);
  assert.equal(statuses.includes("failure_rollback_harness_name_mismatch"), true);
  assert.equal(statuses.includes("invalid_current_state"), true);
  assert.equal(statuses.includes("public_issuance_enabled"), true);
  assert.equal(statuses.includes("network_or_mutation_allowed"), true);
  assert.equal(statuses.includes("persistent_storage_write_allowed"), true);
  assert.equal(statuses.includes("invalid_bridge_transport"), true);
  assert.equal(statuses.includes("replay_harness_mismatch"), true);
  assert.equal(statuses.includes("failure_case_missing"), true);
  assert.equal(statuses.includes("source_file_missing"), true);
  assert.equal(statuses.includes("binding_missing"), true);
  assert.equal(statuses.includes("failure_rollback_guard_missing"), true);
});

test("token-bootstrap native bridge API failure/rollback harness script is wired and syntax-valid", () => {
  const packageJson = readFileSync(new URL("../package.json", import.meta.url), "utf8");
  assert.equal(packageJson.includes("check:token-bootstrap-native-local-confirmation-bridge-api-failure-rollback-harness"), true);

  const verifyScript = readFileSync(new URL("../scripts/verify.js", import.meta.url), "utf8");
  assert.equal(verifyScript.includes('["run", "check:token-bootstrap-native-local-confirmation-bridge-api-failure-rollback-harness"]'), true);

  const ciWorkflow = readFileSync(new URL("../.github/workflows/verify.yml", import.meta.url), "utf8");
  assert.equal(ciWorkflow.includes("Run token bootstrap native-local-confirmation-bridge-api-failure-rollback-harness preflight"), true);

  const deployScript = readFileSync(new URL("../scripts/deploy.sh", import.meta.url), "utf8");
  assert.equal(deployScript.includes("CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_FAILURE_ROLLBACK_HARNESS"), true);
  assert.equal(deployScript.includes("npm run check:token-bootstrap-native-local-confirmation-bridge-api-failure-rollback-harness"), true);

  const result = spawnSync(process.execPath, ["--check", "scripts/check-token-bootstrap-native-local-confirmation-bridge-api-failure-rollback-harness.js"], {
    cwd: fileURLToPath(new URL("..", import.meta.url)),
    encoding: "utf8",
  });
  assert.equal(result.status, 0, result.stderr);
});

test("token-bootstrap native bridge API failure/rollback harness remains private and local-only", async () => {
  const server = currentPublicSource();
  assert.equal(server.includes("createDeviceLifecycleTokenBootstrapRuntimeRouter"), false);

  const sources = failureRollbackSources();
  assert.equal(sources.includes("fetch("), false);
  assert.equal(sources.includes("submitSignedEnvelope"), false);
  assert.equal(sources.includes("issueLifecycleToken"), false);
  assert.equal(sources.includes("telegramInitData"), false);

  for (const declaration of await failureRollbackHarnessDeclarations()) {
    assert.equal(declaration.publicTokenIssuance, "disabled");
    assert.equal(declaration.networkAccess, "forbidden");
    assert.equal(declaration.productionMutation, "forbidden");
    assert.equal(declaration.persistentStorageWrites, "forbidden");
    assert.equal(declaration.bridgeTransport, "local_in_process_native_bridge");
    assert.equal(declaration.failureCases.some((caseItem) => !caseItem.submitBlocked), false);
    assert.equal(declaration.failureCases.some((caseItem) => !caseItem.tokenIssuanceBlocked), false);
  }
});
