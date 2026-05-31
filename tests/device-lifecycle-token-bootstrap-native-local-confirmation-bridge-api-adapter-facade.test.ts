import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

import {
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacadeFixtureSet,
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacadeReferenceDeclarations,
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacade,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacadeDeclaration,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacadeEvaluation,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacadeFixtureSet,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacadeSourceSnapshot,
} from "../src/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacade.js";

const fixtureRaw = readFileSync(
  new URL("./fixtures/native-token-bootstrap-native-local-confirmation-bridge-api-adapter-facade.v1.json", import.meta.url),
  "utf8",
);
const fixtures = JSON.parse(fixtureRaw) as DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacadeFixtureSet;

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

function adapterFacadeSources(): string {
  return [
    readFileSync(new URL("../native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiAdapterFacade.mjs", import.meta.url), "utf8"),
    readFileSync(new URL("../native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiAdapterFacade.mjs", import.meta.url), "utf8"),
    readFileSync(new URL("../native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiAdapterFacade.mjs", import.meta.url), "utf8"),
    readFileSync(new URL("../native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiAdapterFacade.mjs", import.meta.url), "utf8"),
  ].join("\n");
}

function sourceSnapshot(): DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacadeSourceSnapshot {
  return {
    current_public_server_source: currentPublicSource(),
    adapter_facade_sources: adapterFacadeSources(),
    contract_document_source: readFileSync(
      new URL("../docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_ADAPTER_FACADE.md", import.meta.url),
      "utf8",
    ),
    operations_runbook_source: readFileSync(new URL("../docs/OPERATIONS_RUNBOOK.md", import.meta.url), "utf8"),
    verify_script_source: readFileSync(new URL("../scripts/verify.js", import.meta.url), "utf8"),
    ci_workflow_source: readFileSync(new URL("../.github/workflows/verify.yml", import.meta.url), "utf8"),
    deploy_script_source: readFileSync(new URL("../scripts/deploy.sh", import.meta.url), "utf8"),
  };
}

function readyPayloadFixturesEvaluation() {
  return {
    status: "native_local_confirmation_bridge_api_payload_fixtures_ready" as const,
    current_public_mount_state: "challenge_submit_public" as const,
    current_issuance_mode: "disabled" as const,
    target_future_issuance_mode: "enabled" as const,
    issues: [],
  };
}

async function loadPlatformAdapterFacade(
  relativePath: string,
): Promise<DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacadeDeclaration> {
  const module = await import(relativePath);
  assert.equal(typeof module.loadTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacade, "function");
  assert.equal(
    module.loadTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacade(),
    module.TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_ADAPTER_FACADE,
  );
  return module.TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_ADAPTER_FACADE as
    DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacadeDeclaration;
}

async function adapterFacadeDeclarations(): Promise<DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacadeDeclaration[]> {
  return [
    await loadPlatformAdapterFacade("../native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiAdapterFacade.mjs"),
    await loadPlatformAdapterFacade("../native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiAdapterFacade.mjs"),
    await loadPlatformAdapterFacade("../native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiAdapterFacade.mjs"),
  ];
}

async function readyEvaluationInput() {
  return {
    adapterFacades: await adapterFacadeDeclarations(),
    sources: sourceSnapshot(),
    native_local_confirmation_bridge_api_payload_fixtures_evaluation: readyPayloadFixturesEvaluation(),
  };
}

function issueStatuses(evaluation: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacadeEvaluation): string[] {
  return evaluation.issues.map((issue) => issue.status);
}

async function negativeCase(name: string): Promise<DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacadeEvaluation> {
  const input = await readyEvaluationInput();

  if (name === "payload-fixtures-not-ready") {
    input.native_local_confirmation_bridge_api_payload_fixtures_evaluation = {
      status: "not_ready",
      current_public_mount_state: "challenge_submit_public",
      current_issuance_mode: "disabled",
      target_future_issuance_mode: "enabled",
      issues: [{ component: "bridge-api-payload-fixtures", status: "public_issuance_enabled", detail: "test" }],
    } as never;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacade(input);
  }

  if (name === "missing-desktop-adapter-facade") {
    input.adapterFacades = input.adapterFacades.filter((declaration) => declaration.platform !== "desktop");
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacade(input);
  }

  if (name === "android-callback-order-drift") {
    input.adapterFacades = clone(input.adapterFacades);
    input.adapterFacades[0].callbackBindings = [
      input.adapterFacades[0].callbackBindings[1],
      input.adapterFacades[0].callbackBindings[0],
      ...input.adapterFacades[0].callbackBindings.slice(2),
    ];
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacade(input);
  }

  if (name === "ios-payload-kind-drift") {
    input.adapterFacades = clone(input.adapterFacades);
    input.adapterFacades[1].callbackBindings[0].requestPayloadKind = "wrong_request_kind";
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacade(input);
  }

  if (name === "desktop-submit-facade-action") {
    input.adapterFacades = clone(input.adapterFacades);
    input.adapterFacades[2].callbackBindings = [
      ...input.adapterFacades[2].callbackBindings,
      {
        ...input.adapterFacades[2].callbackBindings[0],
        index: 11,
        callback: "submit_signed_envelope_bridge",
        facadeMethod: "submit_signed_envelope",
      },
    ];
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacade(input);
  }

  if (name === "missing-adapter-source-marker") {
    input.sources.adapter_facade_sources = input.sources.adapter_facade_sources!.replaceAll(
      "typed_bridge_api_adapter_facade",
      "typed_adapter_facade",
    );
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacade(input);
  }

  if (name === "forbidden-adapter-source-network") {
    input.sources.adapter_facade_sources = `${input.sources.adapter_facade_sources}
      fetch("/api/me/device-lifecycle/token-bootstrap/challenge")
    `;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacade(input);
  }

  if (name === "current-public-runtime-marker") {
    input.sources.current_public_server_source = `${input.sources.current_public_server_source}
      createDeviceLifecycleTokenBootstrapRuntimeRouter({});
    `;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacade(input);
  }

  throw new Error(`unknown native bridge API adapter facade negative case: ${name}`);
}

test("token-bootstrap native bridge API adapter facade fixture set is canonical", () => {
  assert.equal(
    fixtureRaw,
    `${JSON.stringify(createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacadeFixtureSet(), null, 2)}\n`,
  );
  assert.deepEqual(fixtures, createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacadeFixtureSet());
});

test("token-bootstrap native bridge API adapter facade accepts platform declarations", async () => {
  assert.deepEqual(evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacade(await readyEvaluationInput()), {
    status: "native_local_confirmation_bridge_api_adapter_facade_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  });
});

test("token-bootstrap native bridge API adapter facade matches server reference", async () => {
  assert.deepEqual(
    await adapterFacadeDeclarations(),
    createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacadeReferenceDeclarations(),
  );
});

test("token-bootstrap native bridge API adapter facade preserves local typed callbacks", async () => {
  for (const declaration of await adapterFacadeDeclarations()) {
    assert.equal(declaration.facadeMarker, "native_local_confirmation_bridge_api_adapter_facade");
    assert.deepEqual(declaration.callbackBindings, fixtures.required_callback_bindings);
    assert.equal(declaration.callbackBindings.every((binding) => binding.localOnly), true);
    assert.equal(declaration.callbackBindings[0].facadeMethod, "loadChallengeReadonly");
    assert.equal(declaration.callbackBindings[7].responsePayloadKind, "local_only_signed_envelope_preview_response");
    assert.equal(declaration.callbackBindings[8].requestPayloadKind, "encrypted_delivery_preview_request");
    assert.equal(JSON.stringify(declaration.callbackBindings).includes("plaintext_lifecycle_token\":\""), false);
  }
});

test("token-bootstrap native bridge API adapter facade negative cases preserve issue statuses", async () => {
  for (const negative of fixtures.negative_fixture_cases) {
    const statuses = issueStatuses(await negativeCase(negative.name));
    for (const expected of negative.expected_issue_statuses) {
      assert.equal(statuses.includes(expected), true, negative.name);
    }
  }
});

test("token-bootstrap native bridge API adapter facade rejects shape drift and weak guards", async () => {
  const input = await readyEvaluationInput();
  input.adapterFacades = clone(input.adapterFacades);
  input.adapterFacades[0].v = 2 as never;
  input.adapterFacades[0].kind = "wrong-kind";
  input.adapterFacades[0].facadeName = "wrong-name";
  input.adapterFacades[0].currentServerState = "challenge_submit_public/enabled";
  input.adapterFacades[0].publicTokenIssuance = "enabled";
  input.adapterFacades[0].networkAccess = "allowed";
  input.adapterFacades[0].productionMutation = "allowed";
  input.adapterFacades[0].persistentStorageWrites = "allowed";
  input.adapterFacades[0].bridgeTransport = "remote_bridge";
  input.adapterFacades[0].payloadFixtures = {} as never;
  input.adapterFacades[0].callbackBindings = [];
  input.adapterFacades[0].sourceFiles = [];
  input.adapterFacades[0].bindings = {} as never;
  input.adapterFacades[0].guards.noPlaintextLifecycleToken = false;

  const statuses = issueStatuses(evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacade(input));
  assert.equal(statuses.includes("adapter_facade_version_mismatch"), true);
  assert.equal(statuses.includes("adapter_facade_kind_mismatch"), true);
  assert.equal(statuses.includes("adapter_facade_name_mismatch"), true);
  assert.equal(statuses.includes("invalid_current_state"), true);
  assert.equal(statuses.includes("public_issuance_enabled"), true);
  assert.equal(statuses.includes("network_or_mutation_allowed"), true);
  assert.equal(statuses.includes("persistent_storage_write_allowed"), true);
  assert.equal(statuses.includes("invalid_bridge_transport"), true);
  assert.equal(statuses.includes("payload_fixtures_mismatch"), true);
  assert.equal(statuses.includes("callback_binding_missing"), true);
  assert.equal(statuses.includes("source_file_missing"), true);
  assert.equal(statuses.includes("binding_missing"), true);
  assert.equal(statuses.includes("adapter_facade_guard_missing"), true);
});

test("token-bootstrap native bridge API adapter facade script is wired and syntax-valid", () => {
  const packageJson = readFileSync(new URL("../package.json", import.meta.url), "utf8");
  assert.equal(packageJson.includes("check:token-bootstrap-native-local-confirmation-bridge-api-adapter-facade"), true);

  const verifyScript = readFileSync(new URL("../scripts/verify.js", import.meta.url), "utf8");
  assert.equal(verifyScript.includes('["run", "check:token-bootstrap-native-local-confirmation-bridge-api-adapter-facade"]'), true);

  const ciWorkflow = readFileSync(new URL("../.github/workflows/verify.yml", import.meta.url), "utf8");
  assert.equal(ciWorkflow.includes("Run token bootstrap native-local-confirmation-bridge-api-adapter-facade preflight"), true);

  const deployScript = readFileSync(new URL("../scripts/deploy.sh", import.meta.url), "utf8");
  assert.equal(deployScript.includes("CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_ADAPTER_FACADE"), true);
  assert.equal(deployScript.includes("npm run check:token-bootstrap-native-local-confirmation-bridge-api-adapter-facade"), true);

  const result = spawnSync(process.execPath, ["--check", "scripts/check-token-bootstrap-native-local-confirmation-bridge-api-adapter-facade.js"], {
    cwd: fileURLToPath(new URL("..", import.meta.url)),
    encoding: "utf8",
  });
  assert.equal(result.status, 0, result.stderr);
});

test("token-bootstrap native bridge API adapter facade remains private and local-only", async () => {
  const server = currentPublicSource();
  assert.equal(server.includes("createDeviceLifecycleTokenBootstrapRuntimeRouter"), false);

  const sources = adapterFacadeSources();
  assert.equal(sources.includes("fetch("), false);
  assert.equal(sources.includes("submitSignedEnvelope"), false);
  assert.equal(sources.includes("issueLifecycleToken"), false);
  assert.equal(sources.includes("telegramInitData"), false);

  for (const declaration of await adapterFacadeDeclarations()) {
    assert.equal(declaration.publicTokenIssuance, "disabled");
    assert.equal(declaration.networkAccess, "forbidden");
    assert.equal(declaration.productionMutation, "forbidden");
    assert.equal(declaration.persistentStorageWrites, "forbidden");
    assert.equal(declaration.bridgeTransport, "local_in_process_native_bridge");
    assert.equal(declaration.facadeEntrypoints.includes("submit_signed_envelope"), false);
  }
});
