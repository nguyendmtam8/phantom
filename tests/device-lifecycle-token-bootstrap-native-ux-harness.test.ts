import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

import {
  createDeviceLifecycleTokenBootstrapNativeUxHarnessFixtureSet,
  createDeviceLifecycleTokenBootstrapNativeUxReferenceHarnesses,
  evaluateDeviceLifecycleTokenBootstrapNativeUxHarness,
  type DeviceLifecycleTokenBootstrapNativeUxHarnessDeclaration,
  type DeviceLifecycleTokenBootstrapNativeUxHarnessEvaluation,
  type DeviceLifecycleTokenBootstrapNativeUxHarnessFixtureSet,
  type DeviceLifecycleTokenBootstrapNativeUxHarnessSourceSnapshot,
} from "../src/services/deviceLifecycleTokenBootstrapNativeUxHarness.js";

const harnessFixtureRaw = readFileSync(
  new URL("./fixtures/native-token-bootstrap-native-ux-harness.v1.json", import.meta.url),
  "utf8",
);
const harnessFixtures = JSON.parse(harnessFixtureRaw) as DeviceLifecycleTokenBootstrapNativeUxHarnessFixtureSet;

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

function sourceSnapshot(): DeviceLifecycleTokenBootstrapNativeUxHarnessSourceSnapshot {
  return {
    current_public_server_source: currentPublicSource(),
    contract_document_source: readFileSync(
      new URL("../docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_UX_HARNESS.md", import.meta.url),
      "utf8",
    ),
    operations_runbook_source: readFileSync(new URL("../docs/OPERATIONS_RUNBOOK.md", import.meta.url), "utf8"),
    verify_script_source: readFileSync(new URL("../scripts/verify.js", import.meta.url), "utf8"),
    ci_workflow_source: readFileSync(new URL("../.github/workflows/verify.yml", import.meta.url), "utf8"),
    deploy_script_source: readFileSync(new URL("../scripts/deploy.sh", import.meta.url), "utf8"),
  };
}

function readyNativeUxArtifactsEvaluation() {
  return {
    status: "native_ux_artifacts_ready" as const,
    current_public_mount_state: "challenge_submit_public" as const,
    current_issuance_mode: "disabled" as const,
    target_future_issuance_mode: "enabled" as const,
    issues: [],
  };
}

async function platformHarnesses(): Promise<DeviceLifecycleTokenBootstrapNativeUxHarnessDeclaration[]> {
  const modules = await Promise.all([
    import("../native/android/token-bootstrap/tokenBootstrapUxHarness.mjs"),
    import("../native/ios/token-bootstrap/tokenBootstrapUxHarness.mjs"),
    import("../native/desktop/token-bootstrap/tokenBootstrapUxHarness.mjs"),
  ]);

  return modules.map((module) => {
    assert.equal(typeof module.runTokenBootstrapNativeUxHarness, "function");
    assert.equal(module.runTokenBootstrapNativeUxHarness(), module.TOKEN_BOOTSTRAP_NATIVE_UX_HARNESS);
    return module.TOKEN_BOOTSTRAP_NATIVE_UX_HARNESS as DeviceLifecycleTokenBootstrapNativeUxHarnessDeclaration;
  });
}

async function readyEvaluationInput() {
  return {
    harnesses: await platformHarnesses(),
    sources: sourceSnapshot(),
    native_ux_artifacts_evaluation: readyNativeUxArtifactsEvaluation(),
  };
}

function issueStatuses(evaluation: DeviceLifecycleTokenBootstrapNativeUxHarnessEvaluation): string[] {
  return evaluation.issues.map((issue) => issue.status);
}

async function negativeHarnessCase(name: string): Promise<DeviceLifecycleTokenBootstrapNativeUxHarnessEvaluation> {
  const input = await readyEvaluationInput();

  if (name === "missing-desktop-harness") {
    input.harnesses = input.harnesses.filter((harness) => harness.platform !== "desktop");
    return evaluateDeviceLifecycleTokenBootstrapNativeUxHarness(input);
  }

  if (name === "android-background-approval") {
    input.harnesses = input.harnesses.map((harness) => harness.platform === "android"
      ? {
          ...harness,
          localConfirmation: {
            ...harness.localConfirmation,
            noBackgroundApproval: false,
          },
        }
      : harness);
    return evaluateDeviceLifecycleTokenBootstrapNativeUxHarness(input);
  }

  if (name === "ios-public-issuance-enabled") {
    input.harnesses = input.harnesses.map((harness) => harness.platform === "ios"
      ? {
          ...harness,
          publicTokenIssuance: "enabled",
        }
      : harness);
    return evaluateDeviceLifecycleTokenBootstrapNativeUxHarness(input);
  }

  if (name === "desktop-network-mutation") {
    input.harnesses = input.harnesses.map((harness) => harness.platform === "desktop"
      ? {
          ...harness,
          networkAccess: "allowed",
          productionMutation: "allowed",
        }
      : harness);
    return evaluateDeviceLifecycleTokenBootstrapNativeUxHarness(input);
  }

  if (name === "current-public-runtime-marker") {
    input.sources.current_public_server_source = `${input.sources.current_public_server_source}
      createDeviceLifecycleTokenBootstrapRuntimeRouter({});
    `;
    return evaluateDeviceLifecycleTokenBootstrapNativeUxHarness(input);
  }

  throw new Error(`unknown negative native UX harness fixture case: ${name}`);
}

test("token-bootstrap native UX harness fixture is canonical", () => {
  assert.equal(
    harnessFixtureRaw,
    `${JSON.stringify(createDeviceLifecycleTokenBootstrapNativeUxHarnessFixtureSet(), null, 2)}\n`,
  );
  assert.deepEqual(harnessFixtures, createDeviceLifecycleTokenBootstrapNativeUxHarnessFixtureSet());
});

test("token-bootstrap native UX harness accepts runnable Android, iOS, and desktop declarations", async () => {
  assert.deepEqual(evaluateDeviceLifecycleTokenBootstrapNativeUxHarness(await readyEvaluationInput()), {
    status: "native_ux_harness_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  });
});

test("token-bootstrap native UX harness reference declarations match platform modules", async () => {
  assert.deepEqual(await platformHarnesses(), createDeviceLifecycleTokenBootstrapNativeUxReferenceHarnesses());
});

test("token-bootstrap native UX harness preserves negative fixture issue statuses", async () => {
  for (const negative of harnessFixtures.negative_fixture_cases) {
    const statuses = issueStatuses(await negativeHarnessCase(negative.name));
    for (const expected of negative.expected_issue_statuses) {
      assert.equal(statuses.includes(expected), true, negative.name);
    }
  }
});

test("token-bootstrap native UX harness rejects shape drift, missing categories, and missing platform signals", async () => {
  const input = await readyEvaluationInput();
  input.harnesses = clone(input.harnesses);
  input.harnesses[0]!.v = 2 as never;
  input.harnesses[0]!.kind = "wrong-kind";
  input.harnesses[0]!.artifact = "wrong-artifact";
  input.harnesses[0]!.currentServerState = "challenge_submit_public/enabled";
  input.harnesses[0]!.categories = [
    "local_confirmation_ux",
    "linked_device_decrypt_ux",
    "release_artifacts",
  ];
  input.harnesses[0]!.platformSignals = [
    "Android Keystore",
  ];

  const statuses = issueStatuses(evaluateDeviceLifecycleTokenBootstrapNativeUxHarness(input));
  assert.equal(statuses.includes("harness_version_mismatch"), true);
  assert.equal(statuses.includes("harness_kind_mismatch"), true);
  assert.equal(statuses.includes("artifact_marker_mismatch"), true);
  assert.equal(statuses.includes("invalid_current_state"), true);
  assert.equal(statuses.includes("category_missing"), true);
  assert.equal(statuses.includes("platform_signal_missing"), true);
});

test("token-bootstrap native UX harness rejects weak linked decrypt, rollback, and release claims", async () => {
  const input = await readyEvaluationInput();
  input.harnesses = input.harnesses.map((harness) => harness.platform === "desktop"
    ? {
        ...harness,
        linkedDeviceDecrypt: {
          ...harness.linkedDeviceDecrypt,
          requesterPlaintextToken: "allowed",
        },
        recoveryRollback: {
          ...harness.recoveryRollback,
          rollbackTargetState: "challenge_submit_public/enabled",
        },
        releaseArtifacts: {
          ...harness.releaseArtifacts,
          debugTokenExport: "allowed",
        },
      }
    : harness);

  const statuses = issueStatuses(evaluateDeviceLifecycleTokenBootstrapNativeUxHarness(input));
  assert.equal(statuses.includes("linked_device_decrypt_requirement_missing"), true);
  assert.equal(statuses.includes("recovery_rollback_requirement_missing"), true);
  assert.equal(statuses.includes("release_artifacts_requirement_missing"), true);
});

test("token-bootstrap native UX harness script is wired and syntax-valid", () => {
  const packageJson = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
  assert.equal(
    packageJson.scripts["check:token-bootstrap-native-ux-harness"],
    "node scripts/check-token-bootstrap-native-ux-harness.js",
  );

  const scriptUrl = new URL("../scripts/check-token-bootstrap-native-ux-harness.js", import.meta.url);
  const checked = spawnSync(process.execPath, ["--check", fileURLToPath(scriptUrl)], {
    encoding: "utf8",
  });
  assert.equal(checked.status, 0, checked.stderr);

  const scriptSource = readFileSync(scriptUrl, "utf8");
  assert.match(scriptSource, /dist\/services\/deviceLifecycleTokenBootstrapNativeUxHarness\.js/);
  assert.match(scriptSource, /native-token-bootstrap-native-ux-harness\.v1\.json/);
  assert.match(scriptSource, /tokenBootstrapUxHarness\.mjs/);
  assert.match(scriptSource, /native_ux_harness_ready/);
});

test("token-bootstrap native UX harness is visible in verify, CI, and deploy preflights", () => {
  const sources = sourceSnapshot();
  const artifactIndex = sources.verify_script_source!.indexOf(
    '["run", "check:token-bootstrap-native-ux-artifacts"]',
  );
  const harnessIndex = sources.verify_script_source!.indexOf(
    '["run", "check:token-bootstrap-native-ux-harness"]',
  );
  const miniAppIndex = sources.verify_script_source!.indexOf('"scripts/build-mini-app.js"');

  assert.notEqual(artifactIndex, -1);
  assert.notEqual(harnessIndex, -1);
  assert.notEqual(miniAppIndex, -1);
  assert.equal(artifactIndex < harnessIndex, true);
  assert.equal(harnessIndex < miniAppIndex, true);

  assert.match(sources.ci_workflow_source!, /Run token bootstrap native-ux-harness preflight/);
  assert.match(sources.ci_workflow_source!, /npm run check:token-bootstrap-native-ux-harness/);
  assert.match(sources.deploy_script_source!, /CHECK_TOKEN_BOOTSTRAP_NATIVE_UX_HARNESS/);
  assert.match(sources.deploy_script_source!, /Checking token-bootstrap native UX harness/);
});

test("token-bootstrap native UX harness remains private and does not enable issuance", () => {
  const serverSource = currentPublicSource();
  assert.equal(serverSource.includes("deviceLifecycleTokenBootstrapNativeUxHarness"), false);
  assert.equal(serverSource.includes("createDeviceLifecycleTokenBootstrapNativeUxHarnessFixtureSet"), false);
  assert.equal(serverSource.includes("/api/me/device-lifecycle/token-bootstrap/native-ux-harness"), false);
  assert.equal(serverSource.includes("createDeviceLifecycleTokenBootstrapRuntimeRouter"), false);
});
