import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

import {
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdaptersFixtureSet,
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeReferenceAdapters,
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdapters,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdapterDeclaration,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdaptersEvaluation,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdaptersFixtureSet,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdaptersSourceSnapshot,
} from "../src/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdapters.js";

const fixtureRaw = readFileSync(
  new URL("./fixtures/native-token-bootstrap-native-local-confirmation-bridge-adapters.v1.json", import.meta.url),
  "utf8",
);
const fixtures = JSON.parse(fixtureRaw) as DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdaptersFixtureSet;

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

function bridgeAdapterSources(): string {
  return [
    readFileSync(new URL("../native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeAdapter.mjs", import.meta.url), "utf8"),
    readFileSync(new URL("../native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeAdapter.mjs", import.meta.url), "utf8"),
    readFileSync(new URL("../native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeAdapter.mjs", import.meta.url), "utf8"),
  ].join("\n");
}

function sourceSnapshot(): DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdaptersSourceSnapshot {
  return {
    current_public_server_source: currentPublicSource(),
    bridge_adapter_sources: bridgeAdapterSources(),
    contract_document_source: readFileSync(
      new URL("../docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_ADAPTERS.md", import.meta.url),
      "utf8",
    ),
    operations_runbook_source: readFileSync(new URL("../docs/OPERATIONS_RUNBOOK.md", import.meta.url), "utf8"),
    verify_script_source: readFileSync(new URL("../scripts/verify.js", import.meta.url), "utf8"),
    ci_workflow_source: readFileSync(new URL("../.github/workflows/verify.yml", import.meta.url), "utf8"),
    deploy_script_source: readFileSync(new URL("../scripts/deploy.sh", import.meta.url), "utf8"),
  };
}

function readyRuntimePackageEvaluation() {
  return {
    status: "native_local_confirmation_runtime_package_ready" as const,
    current_public_mount_state: "challenge_submit_public" as const,
    current_issuance_mode: "disabled" as const,
    target_future_issuance_mode: "enabled" as const,
    issues: [],
  };
}

async function loadPlatformBridgeAdapter(
  relativePath: string,
): Promise<DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdapterDeclaration> {
  const module = await import(relativePath);
  assert.equal(typeof module.loadTokenBootstrapNativeLocalConfirmationBridgeAdapter, "function");
  assert.equal(
    module.loadTokenBootstrapNativeLocalConfirmationBridgeAdapter(),
    module.TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_ADAPTER,
  );
  return module.TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_ADAPTER as
    DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdapterDeclaration;
}

async function bridgeAdapters(): Promise<DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdapterDeclaration[]> {
  return [
    await loadPlatformBridgeAdapter("../native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeAdapter.mjs"),
    await loadPlatformBridgeAdapter("../native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeAdapter.mjs"),
    await loadPlatformBridgeAdapter("../native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeAdapter.mjs"),
  ];
}

async function readyEvaluationInput() {
  return {
    adapters: await bridgeAdapters(),
    sources: sourceSnapshot(),
    native_local_confirmation_runtime_package_evaluation: readyRuntimePackageEvaluation(),
  };
}

function issueStatuses(evaluation: DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdaptersEvaluation): string[] {
  return evaluation.issues.map((issue) => issue.status);
}

async function negativeCase(name: string): Promise<DeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdaptersEvaluation> {
  const input = await readyEvaluationInput();

  if (name === "runtime-package-not-ready") {
    input.native_local_confirmation_runtime_package_evaluation = {
      status: "not_ready",
      current_public_mount_state: "challenge_submit_public",
      current_issuance_mode: "disabled",
      target_future_issuance_mode: "enabled",
      issues: [{ component: "runtime-package", status: "public_issuance_enabled", detail: "test" }],
    } as never;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdapters(input);
  }

  if (name === "missing-desktop-bridge-adapter") {
    input.adapters = input.adapters.filter((adapter) => adapter.platform !== "desktop");
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdapters(input);
  }

  if (name === "android-runtime-package-drift") {
    input.adapters = clone(input.adapters);
    input.adapters[0].runtimePackage.kind = "wrong-kind";
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdapters(input);
  }

  if (name === "ios-public-issuance-enabled") {
    input.adapters = clone(input.adapters);
    input.adapters[1].publicTokenIssuance = "enabled";
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdapters(input);
  }

  if (name === "desktop-network-allowed") {
    input.adapters = clone(input.adapters);
    input.adapters[2].networkAccess = "allowed";
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdapters(input);
  }

  if (name === "missing-local-auth-bridge-callback") {
    input.adapters = clone(input.adapters);
    input.adapters[0].bridgeCallbacks = input.adapters[0].bridgeCallbacks.filter(
      (callback) => callback !== "start_platform_local_auth_bridge",
    );
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdapters(input);
  }

  if (name === "forbidden-submit-bridge-callback") {
    input.adapters = clone(input.adapters);
    input.adapters[0].bridgeCallbacks = [
      ...input.adapters[0].bridgeCallbacks,
      "submit_signed_envelope_bridge" as never,
    ];
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdapters(input);
  }

  if (name === "missing-bridge-source-marker") {
    input.sources.bridge_adapter_sources = input.sources.bridge_adapter_sources!.replaceAll(
      "TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_RUNTIME_PACKAGE",
      "TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_PACKAGE",
    );
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdapters(input);
  }

  if (name === "forbidden-bridge-source-network-client") {
    input.sources.bridge_adapter_sources = `${input.sources.bridge_adapter_sources}
      fetch("/token-bootstrap")
    `;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdapters(input);
  }

  if (name === "current-public-runtime-marker") {
    input.sources.current_public_server_source = `${input.sources.current_public_server_source}
      createDeviceLifecycleTokenBootstrapRuntimeRouter({});
    `;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdapters(input);
  }

  throw new Error(`unknown native local-confirmation bridge adapter negative fixture case: ${name}`);
}

test("token-bootstrap native local-confirmation bridge adapter fixture is canonical", () => {
  assert.equal(
    fixtureRaw,
    `${JSON.stringify(createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdaptersFixtureSet(), null, 2)}\n`,
  );
  assert.deepEqual(fixtures, createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdaptersFixtureSet());
});

test("token-bootstrap native local-confirmation bridge adapters accept platform declarations", async () => {
  assert.deepEqual(evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdapters(await readyEvaluationInput()), {
    status: "native_local_confirmation_bridge_adapters_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  });
});

test("token-bootstrap native local-confirmation bridge declarations match server reference", async () => {
  assert.deepEqual(
    await bridgeAdapters(),
    createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeReferenceAdapters(),
  );
});

test("token-bootstrap native local-confirmation bridge adapters bind runtime package and local UI modules", async () => {
  const adapters = await bridgeAdapters();
  assert.deepEqual(adapters.map((adapter) => adapter.platform), fixtures.required_platforms);
  for (const adapter of adapters) {
    assert.equal(adapter.adapterMarker, "native_local_confirmation_bridge_adapter");
    assert.equal(adapter.bridgeTransport, "local_in_process_native_bridge");
    assert.equal(adapter.runtimePackage.publicTokenIssuance, "disabled");
    assert.equal(adapter.platformUiModule.publicTokenIssuance, "disabled");
    assert.equal(adapter.bridgeCallbacks.includes("network_request_bridge" as never), false);
    assert.equal(adapter.bridgeCallbacks.includes("submit_signed_envelope_bridge" as never), false);
    assert.equal(adapter.guards.localConfirmationBeforeSigning, true);
    assert.equal(adapter.guards.noPlaintextRequesterToken, true);
  }
});

test("token-bootstrap native local-confirmation bridge adapter negative fixtures preserve issue statuses", async () => {
  for (const negative of fixtures.negative_fixture_cases) {
    const statuses = issueStatuses(await negativeCase(negative.name));
    for (const expected of negative.expected_issue_statuses) {
      assert.equal(statuses.includes(expected), true, negative.name);
    }
  }
});

test("token-bootstrap native local-confirmation bridge adapters reject shape drift and weak guards", async () => {
  const input = await readyEvaluationInput();
  input.adapters = clone(input.adapters);
  input.adapters[0].v = 2 as never;
  input.adapters[0].kind = "wrong-kind";
  input.adapters[0].currentServerState = "challenge_submit_public/enabled";
  input.adapters[0].publicTokenIssuance = "enabled";
  input.adapters[0].networkAccess = "allowed";
  input.adapters[0].productionMutation = "allowed";
  input.adapters[0].persistentStorageWrites = "allowed";
  input.adapters[0].bridgeTransport = "remote_bridge";
  input.adapters[0].runtimePackage = {} as never;
  input.adapters[0].platformUiModule = {} as never;
  input.adapters[0].surfaces = [];
  input.adapters[0].bridgeCallbacks = [];
  input.adapters[0].sourceFiles = [];
  input.adapters[0].bindings = {} as never;
  input.adapters[0].guards.noSubmitAction = false;

  const statuses = issueStatuses(evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdapters(input));
  assert.equal(statuses.includes("bridge_adapter_version_mismatch"), true);
  assert.equal(statuses.includes("bridge_adapter_kind_mismatch"), true);
  assert.equal(statuses.includes("invalid_current_state"), true);
  assert.equal(statuses.includes("public_issuance_enabled"), true);
  assert.equal(statuses.includes("network_or_mutation_allowed"), true);
  assert.equal(statuses.includes("persistent_storage_write_allowed"), true);
  assert.equal(statuses.includes("invalid_bridge_transport"), true);
  assert.equal(statuses.includes("runtime_package_mismatch"), true);
  assert.equal(statuses.includes("platform_ui_module_mismatch"), true);
  assert.equal(statuses.includes("surface_missing"), true);
  assert.equal(statuses.includes("bridge_callback_missing"), true);
  assert.equal(statuses.includes("source_file_missing"), true);
  assert.equal(statuses.includes("binding_missing"), true);
  assert.equal(statuses.includes("bridge_guard_missing"), true);
});

test("token-bootstrap native local-confirmation bridge adapter script is wired and syntax-valid", () => {
  const packageJson = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8")) as {
    scripts: Record<string, string>;
  };
  assert.equal(
    packageJson.scripts["check:token-bootstrap-native-local-confirmation-bridge-adapters"],
    "node scripts/check-token-bootstrap-native-local-confirmation-bridge-adapters.js",
  );

  const scriptUrl = new URL("../scripts/check-token-bootstrap-native-local-confirmation-bridge-adapters.js", import.meta.url);
  const scriptPath = fileURLToPath(scriptUrl);
  const syntax = spawnSync(process.execPath, ["--check", scriptPath], { encoding: "utf8" });
  assert.equal(syntax.status, 0, syntax.stderr);

  const scriptSource = readFileSync(scriptUrl, "utf8");
  assert.match(scriptSource, /native-token-bootstrap-native-local-confirmation-bridge-adapters\.v1\.json/);
  assert.match(scriptSource, /tokenBootstrapLocalConfirmationBridgeAdapter\.mjs/);
  assert.match(scriptSource, /dist\/services\/deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdapters\.js/);
});

test("token-bootstrap native local-confirmation bridge adapters are visible in verify CI and deploy preflights", () => {
  const sources = sourceSnapshot();
  assert.match(
    sources.verify_script_source!,
    /\["run", "check:token-bootstrap-native-local-confirmation-bridge-adapters"\]/,
  );
  assert.match(sources.ci_workflow_source!, /Run token bootstrap native-local-confirmation-bridge-adapters preflight/);
  assert.match(sources.ci_workflow_source!, /npm run check:token-bootstrap-native-local-confirmation-bridge-adapters/);
  assert.match(sources.deploy_script_source!, /CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_ADAPTERS/);
  assert.match(sources.deploy_script_source!, /npm run check:token-bootstrap-native-local-confirmation-bridge-adapters/);
});

test("token-bootstrap native local-confirmation bridge adapters remain private and do not enable issuance", async () => {
  const serverSource = readFileSync(new URL("../src/api/server.ts", import.meta.url), "utf8");
  assert.equal(serverSource.includes("/api/me/device-lifecycle/token-bootstrap/native-local-confirmation-bridge-adapters"), false);
  assert.equal(serverSource.includes("deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdapters"), false);

  for (const adapter of await bridgeAdapters()) {
    assert.equal(adapter.currentServerState, "challenge_submit_public/disabled");
    assert.equal(adapter.publicTokenIssuance, "disabled");
    assert.equal(adapter.networkAccess, "forbidden");
    assert.equal(adapter.productionMutation, "forbidden");
    assert.equal(adapter.persistentStorageWrites, "forbidden");
    assert.equal(adapter.guards.noSubmitAction, true);
    assert.equal(adapter.guards.noNetworkRequests, true);
    assert.equal(adapter.guards.noTokenIssuance, true);
    assert.equal(adapter.guards.noBackgroundSigning, true);
  }
});
