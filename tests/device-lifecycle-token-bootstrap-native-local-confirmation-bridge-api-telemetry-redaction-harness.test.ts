import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

import {
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarnessFixtureSet,
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarnessReferenceDeclarations,
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarness,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarnessDeclaration,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarnessEvaluation,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarnessFixtureSet,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarnessSourceSnapshot,
} from "../src/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarness.js";

const fixtureRaw = readFileSync(
  new URL("./fixtures/native-token-bootstrap-native-local-confirmation-bridge-api-telemetry-redaction-harness.v1.json", import.meta.url),
  "utf8",
);
const fixtures = JSON.parse(fixtureRaw) as DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarnessFixtureSet;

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

function telemetryRedactionSources(): string {
  return [
    readFileSync(new URL("../native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiTelemetryRedactionHarness.mjs", import.meta.url), "utf8"),
    readFileSync(new URL("../native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiTelemetryRedactionHarness.mjs", import.meta.url), "utf8"),
    readFileSync(new URL("../native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiTelemetryRedactionHarness.mjs", import.meta.url), "utf8"),
    readFileSync(new URL("../native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiTelemetryRedactionHarness.mjs", import.meta.url), "utf8"),
  ].join("\n");
}

function sourceSnapshot(): DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarnessSourceSnapshot {
  return {
    current_public_server_source: currentPublicSource(),
    telemetry_redaction_sources: telemetryRedactionSources(),
    contract_document_source: readFileSync(
      new URL("../docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_TELEMETRY_REDACTION_HARNESS.md", import.meta.url),
      "utf8",
    ),
    operations_runbook_source: readFileSync(new URL("../docs/OPERATIONS_RUNBOOK.md", import.meta.url), "utf8"),
    verify_script_source: readFileSync(new URL("../scripts/verify.js", import.meta.url), "utf8"),
    ci_workflow_source: readFileSync(new URL("../.github/workflows/verify.yml", import.meta.url), "utf8"),
    deploy_script_source: readFileSync(new URL("../scripts/deploy.sh", import.meta.url), "utf8"),
  };
}

function readyFailureRollbackHarnessEvaluation() {
  return {
    status: "native_local_confirmation_bridge_api_failure_rollback_harness_ready" as const,
    current_public_mount_state: "challenge_submit_public" as const,
    current_issuance_mode: "disabled" as const,
    target_future_issuance_mode: "enabled" as const,
    issues: [],
  };
}

async function loadPlatformTelemetryRedactionHarness(
  relativePath: string,
): Promise<DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarnessDeclaration> {
  const module = await import(relativePath);
  assert.equal(typeof module.loadTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarness, "function");
  assert.equal(
    module.loadTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarness(),
    module.TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_TELEMETRY_REDACTION_HARNESS,
  );
  return module.TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_TELEMETRY_REDACTION_HARNESS as
    DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarnessDeclaration;
}

async function telemetryRedactionHarnessDeclarations(): Promise<DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarnessDeclaration[]> {
  return [
    await loadPlatformTelemetryRedactionHarness("../native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiTelemetryRedactionHarness.mjs"),
    await loadPlatformTelemetryRedactionHarness("../native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiTelemetryRedactionHarness.mjs"),
    await loadPlatformTelemetryRedactionHarness("../native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiTelemetryRedactionHarness.mjs"),
  ];
}

async function readyEvaluationInput() {
  return {
    telemetryRedactionHarnesses: await telemetryRedactionHarnessDeclarations(),
    sources: sourceSnapshot(),
    native_local_confirmation_bridge_api_failure_rollback_harness_evaluation: readyFailureRollbackHarnessEvaluation(),
  };
}

function issueStatuses(evaluation: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarnessEvaluation): string[] {
  return evaluation.issues.map((issue) => issue.status);
}

async function negativeCase(name: string): Promise<DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarnessEvaluation> {
  const input = await readyEvaluationInput();

  if (name === "failure-harness-not-ready") {
    input.native_local_confirmation_bridge_api_failure_rollback_harness_evaluation = {
      status: "not_ready",
      current_public_mount_state: "challenge_submit_public",
      current_issuance_mode: "disabled",
      target_future_issuance_mode: "enabled",
      issues: [{ component: "bridge-api-failure-rollback-harness", status: "public_issuance_enabled", detail: "test" }],
    } as never;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarness(input);
  }

  if (name === "missing-desktop-telemetry-redaction-harness") {
    input.telemetryRedactionHarnesses = input.telemetryRedactionHarnesses.filter((declaration) => declaration.platform !== "desktop");
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarness(input);
  }

  if (name === "android-telemetry-case-order-drift") {
    input.telemetryRedactionHarnesses = clone(input.telemetryRedactionHarnesses);
    input.telemetryRedactionHarnesses[0].telemetryCases = [
      input.telemetryRedactionHarnesses[0].telemetryCases[1],
      input.telemetryRedactionHarnesses[0].telemetryCases[0],
      ...input.telemetryRedactionHarnesses[0].telemetryCases.slice(2),
    ];
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarness(input);
  }

  if (name === "ios-sensitive-field-allowed") {
    input.telemetryRedactionHarnesses = clone(input.telemetryRedactionHarnesses);
    input.telemetryRedactionHarnesses[1].telemetryCases[0].allowedFields = [
      ...input.telemetryRedactionHarnesses[1].telemetryCases[0].allowedFields,
      "device_id",
    ];
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarness(input);
  }

  if (name === "desktop-token-material-redaction-missing") {
    input.telemetryRedactionHarnesses = clone(input.telemetryRedactionHarnesses);
    input.telemetryRedactionHarnesses[2].telemetryCases[0].noTokenMaterial = false;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarness(input);
  }

  if (name === "missing-telemetry-source-marker") {
    input.sources.telemetry_redaction_sources = input.sources.telemetry_redaction_sources!.replaceAll(
      "typed_bridge_api_telemetry_redaction_harness",
      "typed_bridge_api_telemetry_harness",
    );
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarness(input);
  }

  if (name === "forbidden-telemetry-source-network") {
    input.sources.telemetry_redaction_sources = `${input.sources.telemetry_redaction_sources}
      fetch("/api/me/device-lifecycle/token-bootstrap/challenge")
    `;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarness(input);
  }

  if (name === "current-public-runtime-marker") {
    input.sources.current_public_server_source = `${input.sources.current_public_server_source}
      createDeviceLifecycleTokenBootstrapRuntimeRouter({});
    `;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarness(input);
  }

  throw new Error(`unknown native bridge API telemetry/redaction harness negative case: ${name}`);
}

test("token-bootstrap native bridge API telemetry/redaction harness fixture set is canonical", () => {
  assert.equal(
    fixtureRaw,
    `${JSON.stringify(createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarnessFixtureSet(), null, 2)}\n`,
  );
  assert.deepEqual(fixtures, createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarnessFixtureSet());
});

test("token-bootstrap native bridge API telemetry/redaction harness accepts platform declarations", async () => {
  assert.deepEqual(evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarness(await readyEvaluationInput()), {
    status: "native_local_confirmation_bridge_api_telemetry_redaction_harness_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  });
});

test("token-bootstrap native bridge API telemetry/redaction harness matches server reference", async () => {
  assert.deepEqual(
    await telemetryRedactionHarnessDeclarations(),
    createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarnessReferenceDeclarations(),
  );
});

test("token-bootstrap native bridge API telemetry/redaction harness pins safe diagnostic fields", async () => {
  for (const declaration of await telemetryRedactionHarnessDeclarations()) {
    assert.equal(declaration.harnessMarker, "native_local_confirmation_bridge_api_telemetry_redaction_harness");
    assert.deepEqual(declaration.telemetryCases, fixtures.required_telemetry_cases);
    assert.equal(declaration.telemetryCases.every((caseItem) => caseItem.localOnly && caseItem.deterministicEvent), true);
    assert.equal(declaration.telemetryCases.every((caseItem) => caseItem.noNetworkTelemetry && caseItem.noPersistentTelemetry), true);
    assert.equal(declaration.telemetryCases.every((caseItem) => caseItem.noChallengeSecret && caseItem.noTokenMaterial), true);
    assert.equal(declaration.telemetryCases.every((caseItem) => caseItem.noPrivateKeyReference && caseItem.noTelegramAuthArtifact), true);
    assert.equal(declaration.telemetryCases.every((caseItem) => caseItem.noDeviceIdentifyingMetadata && caseItem.boundedValueLengths), true);
    assert.equal(declaration.telemetryCases[0].telemetryEventName, "token_bootstrap.challenge_read_failure");
    assert.equal(declaration.telemetryCases[10].caseName, "rollback_after_failure_diagnostic");
    assert.equal(JSON.stringify(declaration.telemetryCases).includes("device_id\":\""), false);
  }
});

test("token-bootstrap native bridge API telemetry/redaction harness negative cases preserve issue statuses", async () => {
  for (const negative of fixtures.negative_fixture_cases) {
    const statuses = issueStatuses(await negativeCase(negative.name));
    for (const expected of negative.expected_issue_statuses) {
      assert.equal(statuses.includes(expected), true, negative.name);
    }
  }
});

test("token-bootstrap native bridge API telemetry/redaction harness rejects shape drift and weak guards", async () => {
  const input = await readyEvaluationInput();
  input.telemetryRedactionHarnesses = clone(input.telemetryRedactionHarnesses);
  input.telemetryRedactionHarnesses[0].v = 2 as never;
  input.telemetryRedactionHarnesses[0].kind = "wrong-kind";
  input.telemetryRedactionHarnesses[0].harnessName = "wrong-name";
  input.telemetryRedactionHarnesses[0].currentServerState = "challenge_submit_public/enabled";
  input.telemetryRedactionHarnesses[0].publicTokenIssuance = "enabled";
  input.telemetryRedactionHarnesses[0].networkAccess = "allowed";
  input.telemetryRedactionHarnesses[0].productionMutation = "allowed";
  input.telemetryRedactionHarnesses[0].persistentStorageWrites = "allowed";
  input.telemetryRedactionHarnesses[0].bridgeTransport = "remote_bridge";
  input.telemetryRedactionHarnesses[0].failureRollbackHarness = {} as never;
  input.telemetryRedactionHarnesses[0].telemetryCases = [];
  input.telemetryRedactionHarnesses[0].sourceFiles = [];
  input.telemetryRedactionHarnesses[0].bindings = {} as never;
  input.telemetryRedactionHarnesses[0].guards.telegramAuthRedacted = false;

  const statuses = issueStatuses(evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarness(input));
  assert.equal(statuses.includes("telemetry_redaction_harness_version_mismatch"), true);
  assert.equal(statuses.includes("telemetry_redaction_harness_kind_mismatch"), true);
  assert.equal(statuses.includes("telemetry_redaction_harness_name_mismatch"), true);
  assert.equal(statuses.includes("invalid_current_state"), true);
  assert.equal(statuses.includes("public_issuance_enabled"), true);
  assert.equal(statuses.includes("network_or_mutation_allowed"), true);
  assert.equal(statuses.includes("persistent_storage_write_allowed"), true);
  assert.equal(statuses.includes("invalid_bridge_transport"), true);
  assert.equal(statuses.includes("failure_rollback_harness_mismatch"), true);
  assert.equal(statuses.includes("telemetry_case_missing"), true);
  assert.equal(statuses.includes("source_file_missing"), true);
  assert.equal(statuses.includes("binding_missing"), true);
  assert.equal(statuses.includes("telemetry_redaction_guard_missing"), true);
});

test("token-bootstrap native bridge API telemetry/redaction harness script is wired and syntax-valid", () => {
  const packageJson = readFileSync(new URL("../package.json", import.meta.url), "utf8");
  assert.equal(packageJson.includes("check:token-bootstrap-native-local-confirmation-bridge-api-telemetry-redaction-harness"), true);

  const verifyScript = readFileSync(new URL("../scripts/verify.js", import.meta.url), "utf8");
  assert.equal(verifyScript.includes('["run", "check:token-bootstrap-native-local-confirmation-bridge-api-telemetry-redaction-harness"]'), true);

  const ciWorkflow = readFileSync(new URL("../.github/workflows/verify.yml", import.meta.url), "utf8");
  assert.equal(ciWorkflow.includes("Run token bootstrap native-local-confirmation-bridge-api-telemetry-redaction-harness preflight"), true);

  const deployScript = readFileSync(new URL("../scripts/deploy.sh", import.meta.url), "utf8");
  assert.equal(deployScript.includes("CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_TELEMETRY_REDACTION_HARNESS"), true);
  assert.equal(deployScript.includes("npm run check:token-bootstrap-native-local-confirmation-bridge-api-telemetry-redaction-harness"), true);

  const result = spawnSync(process.execPath, ["--check", "scripts/check-token-bootstrap-native-local-confirmation-bridge-api-telemetry-redaction-harness.js"], {
    cwd: fileURLToPath(new URL("..", import.meta.url)),
    encoding: "utf8",
  });
  assert.equal(result.status, 0, result.stderr);
});

test("token-bootstrap native bridge API telemetry/redaction harness remains private and local-only", async () => {
  const server = currentPublicSource();
  assert.equal(server.includes("createDeviceLifecycleTokenBootstrapRuntimeRouter"), false);

  const sources = telemetryRedactionSources();
  assert.equal(sources.includes("fetch("), false);
  assert.equal(sources.includes("telegramInitData"), false);
  assert.equal(sources.includes("deviceId:"), false);
  assert.equal(sources.includes("challengeSecret:"), false);

  for (const declaration of await telemetryRedactionHarnessDeclarations()) {
    assert.equal(declaration.publicTokenIssuance, "disabled");
    assert.equal(declaration.networkAccess, "forbidden");
    assert.equal(declaration.productionMutation, "forbidden");
    assert.equal(declaration.persistentStorageWrites, "forbidden");
    assert.equal(declaration.bridgeTransport, "local_in_process_native_bridge");
    assert.equal(declaration.telemetryCases.some((caseItem) => !caseItem.noTokenMaterial), false);
    assert.equal(declaration.telemetryCases.some((caseItem) => !caseItem.noDeviceIdentifyingMetadata), false);
  }
});
