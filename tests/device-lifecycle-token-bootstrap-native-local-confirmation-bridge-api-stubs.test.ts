import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

import {
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReferenceStubs,
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiStubsFixtureSet,
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiStubs,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiStubDeclaration,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiStubsEvaluation,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiStubsFixtureSet,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiStubsSourceSnapshot,
} from "../src/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiStubs.js";

const fixtureRaw = readFileSync(
  new URL("./fixtures/native-token-bootstrap-native-local-confirmation-bridge-api-stubs.v1.json", import.meta.url),
  "utf8",
);
const fixtures = JSON.parse(fixtureRaw) as DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiStubsFixtureSet;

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

function bridgeApiStubSources(): string {
  return [
    readFileSync(new URL("../native/android/token-bootstrap/NativeLocalConfirmationBridgeAdapter.kt", import.meta.url), "utf8"),
    readFileSync(new URL("../native/ios/token-bootstrap/NativeLocalConfirmationBridgeAdapter.swift", import.meta.url), "utf8"),
    readFileSync(new URL("../native/desktop/token-bootstrap/NativeLocalConfirmationBridgeAdapter.ts", import.meta.url), "utf8"),
  ].join("\n");
}

function sourceSnapshot(): DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiStubsSourceSnapshot {
  return {
    current_public_server_source: currentPublicSource(),
    bridge_api_stub_sources: bridgeApiStubSources(),
    contract_document_source: readFileSync(
      new URL("../docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_STUBS.md", import.meta.url),
      "utf8",
    ),
    operations_runbook_source: readFileSync(new URL("../docs/OPERATIONS_RUNBOOK.md", import.meta.url), "utf8"),
    verify_script_source: readFileSync(new URL("../scripts/verify.js", import.meta.url), "utf8"),
    ci_workflow_source: readFileSync(new URL("../.github/workflows/verify.yml", import.meta.url), "utf8"),
    deploy_script_source: readFileSync(new URL("../scripts/deploy.sh", import.meta.url), "utf8"),
  };
}

function readyBridgeAdaptersEvaluation() {
  return {
    status: "native_local_confirmation_bridge_adapters_ready" as const,
    current_public_mount_state: "challenge_submit_public" as const,
    current_issuance_mode: "disabled" as const,
    target_future_issuance_mode: "enabled" as const,
    issues: [],
  };
}

function readyEvaluationInput() {
  return {
    stubs: createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReferenceStubs(),
    sources: sourceSnapshot(),
    native_local_confirmation_bridge_adapters_evaluation: readyBridgeAdaptersEvaluation(),
  };
}

function issueStatuses(evaluation: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiStubsEvaluation): string[] {
  return evaluation.issues.map((issue) => issue.status);
}

function negativeCase(name: string): DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiStubsEvaluation {
  const input = readyEvaluationInput();

  if (name === "bridge-adapters-not-ready") {
    input.native_local_confirmation_bridge_adapters_evaluation = {
      status: "not_ready",
      current_public_mount_state: "challenge_submit_public",
      current_issuance_mode: "disabled",
      target_future_issuance_mode: "enabled",
      issues: [{ component: "bridge-adapters", status: "public_issuance_enabled", detail: "test" }],
    } as never;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiStubs(input);
  }

  if (name === "missing-ios-bridge-api-stub") {
    input.stubs = input.stubs.filter((stub) => stub.platform !== "ios");
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiStubs(input);
  }

  if (name === "android-bridge-adapter-drift") {
    input.stubs = clone(input.stubs);
    input.stubs[0].bridgeAdapter.kind = "wrong-kind";
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiStubs(input);
  }

  if (name === "ios-public-issuance-enabled") {
    input.stubs = clone(input.stubs);
    input.stubs[1].publicTokenIssuance = "enabled";
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiStubs(input);
  }

  if (name === "desktop-persistent-storage-write") {
    input.stubs = clone(input.stubs);
    input.stubs[2].persistentStorageWrites = "allowed";
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiStubs(input);
  }

  if (name === "missing-local-auth-bridge-callback") {
    input.stubs = clone(input.stubs);
    input.stubs[0].bridgeCallbacks = input.stubs[0].bridgeCallbacks.filter(
      (callback) => callback !== "start_platform_local_auth_bridge",
    );
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiStubs(input);
  }

  if (name === "forbidden-submit-bridge-callback") {
    input.stubs = clone(input.stubs);
    input.stubs[0].bridgeCallbacks = [
      ...input.stubs[0].bridgeCallbacks,
      "submit_signed_envelope_bridge" as never,
    ];
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiStubs(input);
  }

  if (name === "missing-bridge-api-stub-source-marker") {
    input.sources.bridge_api_stub_sources = input.sources.bridge_api_stub_sources!.replaceAll(
      "NativeLocalConfirmationBridgeAdapterCallbacks",
      "NativeLocalConfirmationBridgeCallbacks",
    );
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiStubs(input);
  }

  if (name === "forbidden-bridge-api-stub-network-client") {
    input.sources.bridge_api_stub_sources = `${input.sources.bridge_api_stub_sources}
      fetch("/token-bootstrap")
    `;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiStubs(input);
  }

  if (name === "current-public-runtime-marker") {
    input.sources.current_public_server_source = `${input.sources.current_public_server_source}
      createDeviceLifecycleTokenBootstrapRuntimeRouter({});
    `;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiStubs(input);
  }

  throw new Error(`unknown native local-confirmation bridge API stub negative fixture case: ${name}`);
}

test("token-bootstrap native local-confirmation bridge API stubs fixture is canonical", () => {
  assert.equal(
    fixtureRaw,
    `${JSON.stringify(createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiStubsFixtureSet(), null, 2)}\n`,
  );
  assert.deepEqual(fixtures, createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiStubsFixtureSet());
});

test("token-bootstrap native local-confirmation bridge API stubs accept reference declarations", () => {
  assert.deepEqual(evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiStubs(readyEvaluationInput()), {
    status: "native_local_confirmation_bridge_api_stubs_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  });
});

test("token-bootstrap native local-confirmation bridge API stubs bind platform files and checked bridge adapters", () => {
  const stubs = createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReferenceStubs();
  assert.deepEqual(stubs.map((stub) => stub.platform), fixtures.required_platforms);
  for (const stub of stubs) {
    assert.equal(stub.stubMarker, "native_local_confirmation_bridge_api_stub");
    assert.equal(stub.bridgeTransport, "local_in_process_native_bridge");
    assert.equal(stub.bridgeAdapter.adapterMarker, "native_local_confirmation_bridge_adapter");
    assert.equal(stub.bridgeAdapter.currentServerState, "challenge_submit_public/disabled");
    assert.equal(stub.bridgeAdapter.publicTokenIssuance, "disabled");
    assert.equal(stub.sourceFiles.includes(stub.bindings.platformSourceFile), true);
    assert.equal(stub.sourceFiles.includes(stub.bindings.bridgeAdapterRef), true);
    assert.equal(stub.bindings.callbackInterface, "NativeLocalConfirmationBridgeAdapterCallbacks");
  }
});

test("token-bootstrap native local-confirmation bridge API stub sources expose only local callbacks", () => {
  const sources = bridgeApiStubSources();
  for (const marker of fixtures.required_bridge_api_stub_markers) {
    assert.equal(sources.includes(marker), true, marker);
  }
  for (const marker of fixtures.forbidden_bridge_api_stub_markers) {
    assert.equal(sources.includes(marker), false, marker);
  }
});

test("token-bootstrap native local-confirmation bridge API stub negative fixtures preserve issue statuses", () => {
  for (const negative of fixtures.negative_fixture_cases) {
    const statuses = issueStatuses(negativeCase(negative.name));
    for (const expected of negative.expected_issue_statuses) {
      assert.equal(statuses.includes(expected), true, negative.name);
    }
  }
});

test("token-bootstrap native local-confirmation bridge API stubs reject shape drift and weak guards", () => {
  const input = readyEvaluationInput();
  input.stubs = clone(input.stubs);
  input.stubs[0].v = 2 as never;
  input.stubs[0].kind = "wrong-kind";
  input.stubs[0].currentServerState = "challenge_submit_public/enabled";
  input.stubs[0].publicTokenIssuance = "enabled";
  input.stubs[0].networkAccess = "allowed";
  input.stubs[0].productionMutation = "allowed";
  input.stubs[0].persistentStorageWrites = "allowed";
  input.stubs[0].bridgeTransport = "remote_bridge";
  input.stubs[0].bridgeAdapter = {} as never;
  input.stubs[0].surfaces = [];
  input.stubs[0].bridgeCallbacks = [];
  input.stubs[0].sourceFiles = [];
  input.stubs[0].bindings = {} as never;
  input.stubs[0].guards.noSubmitAction = false;

  const statuses = issueStatuses(evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiStubs(input));
  assert.equal(statuses.includes("bridge_api_stub_version_mismatch"), true);
  assert.equal(statuses.includes("bridge_api_stub_kind_mismatch"), true);
  assert.equal(statuses.includes("invalid_current_state"), true);
  assert.equal(statuses.includes("public_issuance_enabled"), true);
  assert.equal(statuses.includes("network_or_mutation_allowed"), true);
  assert.equal(statuses.includes("persistent_storage_write_allowed"), true);
  assert.equal(statuses.includes("invalid_bridge_transport"), true);
  assert.equal(statuses.includes("bridge_adapter_mismatch"), true);
  assert.equal(statuses.includes("surface_missing"), true);
  assert.equal(statuses.includes("bridge_callback_missing"), true);
  assert.equal(statuses.includes("source_file_missing"), true);
  assert.equal(statuses.includes("binding_missing"), true);
  assert.equal(statuses.includes("bridge_api_guard_missing"), true);
});

test("token-bootstrap native local-confirmation bridge API stubs script is wired and syntax-valid", () => {
  const packageJson = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8")) as {
    scripts: Record<string, string>;
  };
  assert.equal(
    packageJson.scripts["check:token-bootstrap-native-local-confirmation-bridge-api-stubs"],
    "node scripts/check-token-bootstrap-native-local-confirmation-bridge-api-stubs.js",
  );

  const scriptUrl = new URL("../scripts/check-token-bootstrap-native-local-confirmation-bridge-api-stubs.js", import.meta.url);
  const scriptPath = fileURLToPath(scriptUrl);
  const syntax = spawnSync(process.execPath, ["--check", scriptPath], { encoding: "utf8" });
  assert.equal(syntax.status, 0, syntax.stderr);

  const scriptSource = readFileSync(scriptUrl, "utf8");
  assert.match(scriptSource, /native-token-bootstrap-native-local-confirmation-bridge-api-stubs\.v1\.json/);
  assert.match(scriptSource, /NativeLocalConfirmationBridgeAdapter\.kt/);
  assert.match(scriptSource, /NativeLocalConfirmationBridgeAdapter\.swift/);
  assert.match(scriptSource, /NativeLocalConfirmationBridgeAdapter\.ts/);
  assert.match(scriptSource, /dist\/services\/deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiStubs\.js/);
});

test("token-bootstrap native local-confirmation bridge API stubs are visible in verify CI and deploy preflights", () => {
  const sources = sourceSnapshot();
  assert.match(
    sources.verify_script_source!,
    /\["run", "check:token-bootstrap-native-local-confirmation-bridge-api-stubs"\]/,
  );
  assert.match(sources.ci_workflow_source!, /Run token bootstrap native-local-confirmation-bridge-api-stubs preflight/);
  assert.match(sources.ci_workflow_source!, /npm run check:token-bootstrap-native-local-confirmation-bridge-api-stubs/);
  assert.match(sources.deploy_script_source!, /CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_STUBS/);
  assert.match(sources.deploy_script_source!, /npm run check:token-bootstrap-native-local-confirmation-bridge-api-stubs/);
});

test("token-bootstrap native local-confirmation bridge API stubs remain private and do not enable issuance", () => {
  const serverSource = readFileSync(new URL("../src/api/server.ts", import.meta.url), "utf8");
  assert.equal(serverSource.includes("/api/me/device-lifecycle/token-bootstrap/native-local-confirmation-bridge-api-stubs"), false);
  assert.equal(serverSource.includes("deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiStubs"), false);

  for (const stub of createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReferenceStubs()) {
    assert.equal(stub.currentServerState, "challenge_submit_public/disabled");
    assert.equal(stub.publicTokenIssuance, "disabled");
    assert.equal(stub.networkAccess, "forbidden");
    assert.equal(stub.productionMutation, "forbidden");
    assert.equal(stub.persistentStorageWrites, "forbidden");
    assert.equal(stub.guards.noSubmitAction, true);
    assert.equal(stub.guards.noNetworkRequests, true);
    assert.equal(stub.guards.noTokenIssuance, true);
    assert.equal(stub.guards.noBackgroundSigning, true);
  }
});
