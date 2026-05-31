import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

import {
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationPrototypeFixtureSet,
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationReferencePrototypes,
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationPrototype,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationPrototypeDeclaration,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationPrototypeEvaluation,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationPrototypeFixtureSet,
  type DeviceLifecycleTokenBootstrapNativeLocalConfirmationPrototypeSourceSnapshot,
} from "../src/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationPrototype.js";

const fixtureRaw = readFileSync(
  new URL("./fixtures/native-token-bootstrap-native-local-confirmation-prototype.v1.json", import.meta.url),
  "utf8",
);
const fixtures = JSON.parse(fixtureRaw) as DeviceLifecycleTokenBootstrapNativeLocalConfirmationPrototypeFixtureSet;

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

function sourceSnapshot(): DeviceLifecycleTokenBootstrapNativeLocalConfirmationPrototypeSourceSnapshot {
  return {
    current_public_server_source: currentPublicSource(),
    contract_document_source: readFileSync(
      new URL("../docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_PROTOTYPE.md", import.meta.url),
      "utf8",
    ),
    operations_runbook_source: readFileSync(new URL("../docs/OPERATIONS_RUNBOOK.md", import.meta.url), "utf8"),
    verify_script_source: readFileSync(new URL("../scripts/verify.js", import.meta.url), "utf8"),
    ci_workflow_source: readFileSync(new URL("../.github/workflows/verify.yml", import.meta.url), "utf8"),
    deploy_script_source: readFileSync(new URL("../scripts/deploy.sh", import.meta.url), "utf8"),
  };
}

function readyNativeProtocolAdaptersEvaluation() {
  return {
    status: "native_protocol_adapters_ready" as const,
    current_public_mount_state: "challenge_submit_public" as const,
    current_issuance_mode: "disabled" as const,
    target_future_issuance_mode: "enabled" as const,
    issues: [],
  };
}

async function platformPrototypes(): Promise<DeviceLifecycleTokenBootstrapNativeLocalConfirmationPrototypeDeclaration[]> {
  const modules = await Promise.all([
    import("../native/android/token-bootstrap/tokenBootstrapLocalConfirmationPrototype.mjs"),
    import("../native/ios/token-bootstrap/tokenBootstrapLocalConfirmationPrototype.mjs"),
    import("../native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationPrototype.mjs"),
  ]);

  return modules.map((module) => {
    assert.equal(typeof module.loadTokenBootstrapNativeLocalConfirmationPrototype, "function");
    assert.equal(
      module.loadTokenBootstrapNativeLocalConfirmationPrototype(),
      module.TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_PROTOTYPE,
    );
    return module.TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_PROTOTYPE as DeviceLifecycleTokenBootstrapNativeLocalConfirmationPrototypeDeclaration;
  });
}

async function readyEvaluationInput() {
  return {
    prototypes: await platformPrototypes(),
    sources: sourceSnapshot(),
    native_protocol_adapters_evaluation: readyNativeProtocolAdaptersEvaluation(),
  };
}

function issueStatuses(evaluation: DeviceLifecycleTokenBootstrapNativeLocalConfirmationPrototypeEvaluation): string[] {
  return evaluation.issues.map((issue) => issue.status);
}

async function negativeCase(name: string): Promise<DeviceLifecycleTokenBootstrapNativeLocalConfirmationPrototypeEvaluation> {
  const input = await readyEvaluationInput();

  if (name === "missing-ios-prototype") {
    input.prototypes = input.prototypes.filter((prototype) => prototype.platform !== "ios");
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationPrototype(input);
  }

  if (name === "android-background-signing") {
    input.prototypes = input.prototypes.map((prototype) => prototype.platform === "android"
      ? {
          ...prototype,
          signingGate: {
            ...prototype.signingGate,
            noBackgroundSigning: false,
          },
        }
      : prototype);
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationPrototype(input);
  }

  if (name === "ios-public-issuance-enabled") {
    input.prototypes = input.prototypes.map((prototype) => prototype.platform === "ios"
      ? {
          ...prototype,
          publicTokenIssuance: "enabled",
        }
      : prototype);
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationPrototype(input);
  }

  if (name === "desktop-telemetry-leak") {
    input.prototypes = input.prototypes.map((prototype) => prototype.platform === "desktop"
      ? {
          ...prototype,
          telemetry: {
            ...prototype.telemetry,
            noSignatureMaterialInTelemetry: false,
          },
        }
      : prototype);
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationPrototype(input);
  }

  if (name === "native-protocol-adapters-not-ready") {
    input.native_protocol_adapters_evaluation = {
      status: "not_ready",
      current_public_mount_state: "challenge_submit_public",
      current_issuance_mode: "disabled",
      target_future_issuance_mode: "enabled",
      issues: [{ component: "protocol-adapters", status: "public_issuance_enabled", detail: "test" }],
    };
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationPrototype(input);
  }

  if (name === "current-public-runtime-marker") {
    input.sources.current_public_server_source = `${input.sources.current_public_server_source}
      createDeviceLifecycleTokenBootstrapRuntimeRouter({});
    `;
    return evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationPrototype(input);
  }

  throw new Error(`unknown negative native local confirmation prototype fixture case: ${name}`);
}

test("token-bootstrap native local-confirmation prototype fixture is canonical", () => {
  assert.equal(
    fixtureRaw,
    `${JSON.stringify(createDeviceLifecycleTokenBootstrapNativeLocalConfirmationPrototypeFixtureSet(), null, 2)}\n`,
  );
  assert.deepEqual(fixtures, createDeviceLifecycleTokenBootstrapNativeLocalConfirmationPrototypeFixtureSet());
});

test("token-bootstrap native local-confirmation prototypes accept platform declarations", async () => {
  assert.deepEqual(evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationPrototype(await readyEvaluationInput()), {
    status: "native_local_confirmation_prototype_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  });
});

test("token-bootstrap native local-confirmation prototypes match server references", async () => {
  assert.deepEqual(
    await platformPrototypes(),
    createDeviceLifecycleTokenBootstrapNativeLocalConfirmationReferencePrototypes(),
  );
});

test("token-bootstrap native local-confirmation prototype negative fixtures preserve issue statuses", async () => {
  for (const negative of fixtures.negative_fixture_cases) {
    const statuses = issueStatuses(await negativeCase(negative.name));
    for (const expected of negative.expected_issue_statuses) {
      assert.equal(statuses.includes(expected), true, negative.name);
    }
  }
});

test("token-bootstrap native local-confirmation prototypes reject shape drift and weak policies", async () => {
  const input = await readyEvaluationInput();
  input.prototypes = clone(input.prototypes);
  input.prototypes[0]!.v = 2 as never;
  input.prototypes[0]!.kind = "wrong-kind";
  input.prototypes[0]!.currentServerState = "challenge_submit_public/enabled";
  input.prototypes[0]!.networkAccess = "allowed";
  input.prototypes[0]!.productionMutation = "allowed";
  input.prototypes[0]!.persistentStorageWrites = "allowed";
  input.prototypes[0]!.screenStates = input.prototypes[0]!.screenStates.filter((state) => state !== "platform_local_auth_prompt");
  input.prototypes[0]!.sdkStates = input.prototypes[0]!.sdkStates.filter((state) => state !== "awaiting_local_confirmation");
  input.prototypes[0]!.localConfirmation = {
    ...input.prototypes[0]!.localConfirmation,
    requiresPlatformLocalAuth: false,
  };
  input.prototypes[0]!.signingGate = {
    ...input.prototypes[0]!.signingGate,
    noAutoApprove: false,
  };
  input.prototypes[0]!.telemetry = {
    ...input.prototypes[0]!.telemetry,
    noChallengeBodyInTelemetry: false,
  };
  input.prototypes[0]!.rollback = {
    ...input.prototypes[0]!.rollback,
    rollbackTargetState: "challenge_submit_public/enabled",
  };

  assert.deepEqual(issueStatuses(evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationPrototype(input)), [
    "prototype_version_mismatch",
    "prototype_kind_mismatch",
    "invalid_current_state",
    "network_or_mutation_allowed",
    "persistent_storage_write_allowed",
    "screen_state_missing",
    "sdk_state_missing",
    "local_confirmation_policy_missing",
    "signing_gate_missing",
    "telemetry_redaction_missing",
    "rollback_policy_missing",
  ]);
});

test("token-bootstrap native local-confirmation prototypes reject dependency and platform drift", async () => {
  const input = await readyEvaluationInput();
  input.native_protocol_adapters_evaluation = undefined;
  input.prototypes = clone(input.prototypes);
  input.prototypes = [
    ...input.prototypes,
    { ...input.prototypes[0]!, platform: "android" },
    { ...input.prototypes[0]!, platform: "bridge" },
  ];
  input.prototypes[1]!.protocolAdapter = input.prototypes[0]!.protocolAdapter;

  const statuses = issueStatuses(evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationPrototype(input));
  assert.equal(statuses.includes("native_protocol_adapters_missing"), true);
  assert.equal(statuses.includes("duplicate_platform"), true);
  assert.equal(statuses.includes("unsupported_platform"), true);
  assert.equal(statuses.includes("adapter_mismatch"), true);
});

test("token-bootstrap native local-confirmation prototype script is wired and syntax-valid", () => {
  const packageJson = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8")) as {
    scripts: Record<string, string>;
  };
  assert.equal(
    packageJson.scripts["check:token-bootstrap-native-local-confirmation-prototype"],
    "node scripts/check-token-bootstrap-native-local-confirmation-prototype.js",
  );

  const scriptUrl = new URL("../scripts/check-token-bootstrap-native-local-confirmation-prototype.js", import.meta.url);
  const scriptPath = fileURLToPath(scriptUrl);
  const syntax = spawnSync(process.execPath, ["--check", scriptPath], { encoding: "utf8" });
  assert.equal(syntax.status, 0, syntax.stderr);

  const scriptSource = readFileSync(scriptUrl, "utf8");
  assert.match(scriptSource, /native-token-bootstrap-native-local-confirmation-prototype\.v1\.json/);
  assert.match(scriptSource, /native\/android\/token-bootstrap\/tokenBootstrapLocalConfirmationPrototype\.mjs/);
  assert.match(scriptSource, /dist\/services\/deviceLifecycleTokenBootstrapNativeLocalConfirmationPrototype\.js/);
});

test("token-bootstrap native local-confirmation prototype is visible in verify, CI, and deploy preflights", () => {
  const sources = sourceSnapshot();
  assert.match(
    sources.verify_script_source!,
    /\["run", "check:token-bootstrap-native-local-confirmation-prototype"\]/,
  );
  assert.match(sources.ci_workflow_source!, /Run token bootstrap native-local-confirmation-prototype preflight/);
  assert.match(sources.ci_workflow_source!, /npm run check:token-bootstrap-native-local-confirmation-prototype/);
  assert.match(sources.deploy_script_source!, /CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_PROTOTYPE/);
  assert.match(sources.deploy_script_source!, /npm run check:token-bootstrap-native-local-confirmation-prototype/);
});

test("token-bootstrap native local-confirmation prototypes remain private and do not enable issuance", () => {
  const serverSource = readFileSync(new URL("../src/api/server.ts", import.meta.url), "utf8");
  assert.equal(serverSource.includes("/api/me/device-lifecycle/token-bootstrap/native-local-confirmation-prototype"), false);
  assert.equal(serverSource.includes("deviceLifecycleTokenBootstrapNativeLocalConfirmationPrototype"), false);

  for (const prototype of createDeviceLifecycleTokenBootstrapNativeLocalConfirmationReferencePrototypes()) {
    assert.equal(prototype.currentServerState, "challenge_submit_public/disabled");
    assert.equal(prototype.publicTokenIssuance, "disabled");
    assert.equal(prototype.networkAccess, "forbidden");
    assert.equal(prototype.productionMutation, "forbidden");
    assert.equal(prototype.persistentStorageWrites, "forbidden");
    assert.equal(prototype.signingGate.noBackgroundSigning, true);
    assert.equal(prototype.signingGate.noPublicTokenIssuance, true);
  }
});
