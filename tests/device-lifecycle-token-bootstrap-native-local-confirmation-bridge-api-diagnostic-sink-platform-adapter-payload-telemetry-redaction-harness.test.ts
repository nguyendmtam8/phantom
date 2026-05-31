import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

import {
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarnessFixtureSet,
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarnessReferenceDeclarations,
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarnessDeclaration,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarnessEvaluation,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarnessFixtureSet,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarnessSourceSnapshot,
} from "../src/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness.js";

const fixtureRaw = readFileSync(
  new URL("./fixtures/native-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-telemetry-redaction-harness.v1.json", import.meta.url),
  "utf8",
);
const fixtures = JSON.parse(fixtureRaw) as DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarnessFixtureSet;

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
    readFileSync(new URL("../native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness.mjs", import.meta.url), "utf8"),
    readFileSync(new URL("../native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness.mjs", import.meta.url), "utf8"),
    readFileSync(new URL("../native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness.mjs", import.meta.url), "utf8"),
    readFileSync(new URL("../native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness.mjs", import.meta.url), "utf8"),
  ].join("\n");
}

function sourceSnapshot(): DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarnessSourceSnapshot {
  return {
    current_public_server_source: currentPublicSource(),
    telemetry_redaction_sources: telemetryRedactionSources(),
    contract_document_source: readFileSync(
      new URL("../docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_TELEMETRY_REDACTION_HARNESS.md", import.meta.url),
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
    status: "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_failure_rollback_harness_ready" as const,
    current_public_mount_state: "challenge_submit_public" as const,
    current_issuance_mode: "disabled" as const,
    target_future_issuance_mode: "enabled" as const,
    issues: [],
  };
}

async function loadPlatformTelemetryRedactionHarness(
  relativePath: string,
): Promise<DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarnessDeclaration> {
  const module = await import(relativePath);
  assert.equal(typeof module.loadTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness, "function");
  assert.equal(
    module.loadTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness(),
    module.TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_TELEMETRY_REDACTION_HARNESS,
  );
  return module.TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_TELEMETRY_REDACTION_HARNESS as
    DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarnessDeclaration;
}

async function telemetryRedactionHarnesses(): Promise<DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarnessDeclaration[]> {
  return [
    await loadPlatformTelemetryRedactionHarness("../native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness.mjs"),
    await loadPlatformTelemetryRedactionHarness("../native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness.mjs"),
    await loadPlatformTelemetryRedactionHarness("../native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness.mjs"),
  ];
}

async function readyEvaluationInput() {
  return {
    telemetryRedactionHarnesses: await telemetryRedactionHarnesses(),
    sources: sourceSnapshot(),
    native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_failure_rollback_harness_evaluation: readyFailureRollbackHarnessEvaluation(),
  };
}

function issueStatuses(evaluation: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarnessEvaluation): string[] {
  return evaluation.issues.map((issue) => issue.status);
}

async function negativeCase(name: string): Promise<DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarnessEvaluation> {
  const input = await readyEvaluationInput();

  if (name === "payload-failure-rollback-harness-not-ready") {
    input.native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_failure_rollback_harness_evaluation = {
      status: "not_ready",
      current_public_mount_state: "challenge_submit_public",
      current_issuance_mode: "disabled",
      target_future_issuance_mode: "enabled",
      issues: [{ component: "bridge-api-diagnostic-sink-platform-adapter-payload-failure-rollback-harness", status: "public_issuance_enabled", detail: "test" }],
    } as never;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness(input);
  }

  if (name === "missing-desktop-telemetry-redaction-harness") {
    input.telemetryRedactionHarnesses = input.telemetryRedactionHarnesses.filter((declaration) => declaration.platform !== "desktop");
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness(input);
  }

  if (name === "android-telemetry-order-drift") {
    input.telemetryRedactionHarnesses = clone(input.telemetryRedactionHarnesses);
    input.telemetryRedactionHarnesses[0].telemetryCases = [
      input.telemetryRedactionHarnesses[0].telemetryCases[1],
      input.telemetryRedactionHarnesses[0].telemetryCases[0],
      ...input.telemetryRedactionHarnesses[0].telemetryCases.slice(2),
    ];
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness(input);
  }

  if (name === "ios-sensitive-field-allowed") {
    input.telemetryRedactionHarnesses = clone(input.telemetryRedactionHarnesses);
    input.telemetryRedactionHarnesses[1].telemetryCases[0].safeFields = [
      ...input.telemetryRedactionHarnesses[1].telemetryCases[0].safeFields,
      "device_id",
    ];
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness(input);
  }

  if (name === "desktop-export-on-telemetry") {
    input.telemetryRedactionHarnesses = clone(input.telemetryRedactionHarnesses);
    input.telemetryRedactionHarnesses[2].telemetryCases[0].noExport = false;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness(input);
  }

  if (name === "android-os-telemetry-on-telemetry") {
    input.telemetryRedactionHarnesses = clone(input.telemetryRedactionHarnesses);
    input.telemetryRedactionHarnesses[0].telemetryCases[0].noOsTelemetry = false;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness(input);
  }

  if (name === "ios-token-material-redaction-missing") {
    input.telemetryRedactionHarnesses = clone(input.telemetryRedactionHarnesses);
    input.telemetryRedactionHarnesses[1].telemetryCases[0].noTokenMaterial = false;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness(input);
  }

  if (name === "missing-telemetry-source-marker") {
    input.sources.telemetry_redaction_sources = input.sources.telemetry_redaction_sources!.replaceAll(
      "typed_bridge_api_diagnostic_sink_platform_adapter_payload_telemetry_redaction_harness",
      "typed_bridge_api_diagnostic_sink_platform_adapter_payload_telemetry",
    );
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness(input);
  }

  if (name === "forbidden-telemetry-source-os-handle") {
    input.sources.telemetry_redaction_sources = `${input.sources.telemetry_redaction_sources}
      osTelemetryHandle: "forbidden"
    `;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness(input);
  }

  if (name === "current-public-runtime-marker") {
    input.sources.current_public_server_source = `${input.sources.current_public_server_source}
      createDeviceLifecycleTokenBootstrapRuntimeRouter({});
    `;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness(input);
  }

  throw new Error(`unknown diagnostic sink platform adapter payload telemetry/redaction negative case: ${name}`);
}

test("token-bootstrap native bridge API diagnostic sink platform adapter payload telemetry/redaction fixture set is canonical", () => {
  assert.equal(
    fixtureRaw,
    `${JSON.stringify(createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarnessFixtureSet(), null, 2)}\n`,
  );
  assert.deepEqual(fixtures, createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarnessFixtureSet());
});

test("token-bootstrap native bridge API diagnostic sink platform adapter payload telemetry/redaction accepts platform declarations", async () => {
  assert.deepEqual(evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness(await readyEvaluationInput()), {
    status: "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_telemetry_redaction_harness_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  });
});

test("token-bootstrap native bridge API diagnostic sink platform adapter payload telemetry/redaction matches server reference", async () => {
  assert.deepEqual(
    await telemetryRedactionHarnesses(),
    createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarnessReferenceDeclarations(),
  );
});

test("token-bootstrap native bridge API diagnostic sink platform adapter payload telemetry/redaction pins redacted diagnostic payloads", async () => {
  for (const declaration of await telemetryRedactionHarnesses()) {
    assert.equal(declaration.harnessMarker, "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_telemetry_redaction_harness");
    assert.equal(declaration.failureRollbackHarness.harnessMarker, "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_failure_rollback_harness");
    assert.deepEqual(declaration.telemetryCases, fixtures.required_telemetry_cases);
    assert.equal(declaration.telemetryCases.every((caseItem) => caseItem.diagnosticPayloadKind === "redacted_local_diagnostic_payload"), true);
    assert.equal(declaration.telemetryCases.every((caseItem) => caseItem.idempotencyKeyHandling === "redacted_local_hash_only"), true);
    assert.equal(declaration.telemetryCases.every((caseItem) => caseItem.payloadHashHandling === "local_stable_hash_only"), true);
    assert.equal(declaration.telemetryCases.every((caseItem) => caseItem.localOnly && caseItem.deterministicEvent && caseItem.boundedPayload), true);
    assert.equal(declaration.telemetryCases.every((caseItem) => caseItem.noExport && caseItem.noOsTelemetry), true);
    assert.equal(declaration.telemetryCases.every((caseItem) => caseItem.noIdentifierFields && caseItem.noOsHandleFields), true);
    assert.equal(declaration.telemetryCases.every((caseItem) => caseItem.noTokenMaterial && caseItem.noPrivateKeyReference), true);
    assert.equal(JSON.stringify(declaration.telemetryCases).includes("device_id\":\""), false);
    assert.equal(JSON.stringify(declaration.telemetryCases).includes("expectedIdempotencyKey"), false);
  }
});

test("token-bootstrap native bridge API diagnostic sink platform adapter payload telemetry/redaction negative cases preserve issue statuses", async () => {
  for (const negative of fixtures.negative_fixture_cases) {
    const statuses = issueStatuses(await negativeCase(negative.name));
    for (const expected of negative.expected_issue_statuses) {
      assert.equal(statuses.includes(expected), true, negative.name);
    }
  }
});

test("token-bootstrap native bridge API diagnostic sink platform adapter payload telemetry/redaction rejects shape drift and weak guards", async () => {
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
  input.telemetryRedactionHarnesses[0].guards.noPublicTokenIssuance = false;

  const statuses = issueStatuses(evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness(input));
  assert.equal(statuses.includes("telemetry_redaction_harness_version_mismatch"), true);
  assert.equal(statuses.includes("telemetry_redaction_harness_kind_mismatch"), true);
  assert.equal(statuses.includes("telemetry_redaction_harness_name_mismatch"), true);
  assert.equal(statuses.includes("invalid_current_state"), true);
  assert.equal(statuses.includes("public_issuance_enabled"), true);
  assert.equal(statuses.includes("network_or_mutation_allowed"), true);
  assert.equal(statuses.includes("persistent_storage_write_allowed"), true);
  assert.equal(statuses.includes("invalid_bridge_transport"), true);
  assert.equal(statuses.includes("payload_failure_rollback_harness_mismatch"), true);
  assert.equal(statuses.includes("telemetry_case_missing"), true);
  assert.equal(statuses.includes("source_file_missing"), true);
  assert.equal(statuses.includes("binding_missing"), true);
  assert.equal(statuses.includes("telemetry_redaction_guard_missing"), true);
});

test("token-bootstrap native bridge API diagnostic sink platform adapter payload telemetry/redaction script is wired and syntax-valid", () => {
  const packageJson = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8")) as {
    scripts: Record<string, string>;
  };
  assert.equal(
    packageJson.scripts["check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-telemetry-redaction-harness"],
    "node scripts/check-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-telemetry-redaction-harness.js",
  );

  const scriptUrl = new URL("../scripts/check-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-telemetry-redaction-harness.js", import.meta.url);
  const scriptPath = fileURLToPath(scriptUrl);
  const syntax = spawnSync(process.execPath, ["--check", scriptPath], { encoding: "utf8" });
  assert.equal(syntax.status, 0, syntax.stderr);

  const scriptSource = readFileSync(scriptUrl, "utf8");
  assert.match(scriptSource, /native-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-telemetry-redaction-harness\.v1\.json/);
  assert.match(scriptSource, /tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness\.mjs/);
  assert.match(scriptSource, /dist\/services\/deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness\.js/);
});

test("token-bootstrap native bridge API diagnostic sink platform adapter payload telemetry/redaction is visible in verify CI and deploy preflights", () => {
  const sources = sourceSnapshot();
  assert.match(
    sources.verify_script_source!,
    /\["run", "check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-telemetry-redaction-harness"\]/,
  );
  assert.match(sources.ci_workflow_source!, /Run token bootstrap native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-telemetry-redaction-harness preflight/);
  assert.match(sources.ci_workflow_source!, /npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-telemetry-redaction-harness/);
  assert.match(sources.deploy_script_source!, /CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_TELEMETRY_REDACTION_HARNESS/);
  assert.match(sources.deploy_script_source!, /npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-telemetry-redaction-harness/);
});

test("token-bootstrap native bridge API diagnostic sink platform adapter payload telemetry/redaction remains private and disabled", async () => {
  const serverSource = readFileSync(new URL("../src/api/server.ts", import.meta.url), "utf8");
  assert.equal(serverSource.includes("/api/me/device-lifecycle/token-bootstrap/native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-telemetry-redaction-harness"), false);
  assert.equal(serverSource.includes("deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness"), false);

  for (const declaration of await telemetryRedactionHarnesses()) {
    assert.equal(declaration.currentServerState, "challenge_submit_public/disabled");
    assert.equal(declaration.publicTokenIssuance, "disabled");
    assert.equal(declaration.networkAccess, "forbidden");
    assert.equal(declaration.productionMutation, "forbidden");
    assert.equal(declaration.persistentStorageWrites, "forbidden");
    assert.equal(declaration.guards.redactionRequired, true);
    assert.equal(declaration.guards.idempotencyKeysRedacted, true);
    assert.equal(declaration.guards.noPublicTokenIssuance, true);
  }
});
