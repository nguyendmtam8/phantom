import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

import {
  createDeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackFixtureSet,
  createDeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackHarnessReferenceDeclarations,
  evaluateDeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackHarness,
  type DeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackEvaluation,
  type DeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackFixtureSet,
  type DeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackHarnessDeclaration,
} from "../src/services/deviceLifecycleContactWarningNativePlatformAdapterFailureRollbackHarness.js";

const failureFixtureRaw = readFileSync(
  new URL("./fixtures/device-lifecycle-contact-warning-native-platform-adapter-failure-rollback-harness.v1.json", import.meta.url),
  "utf8",
);
const failureFixtures = JSON.parse(failureFixtureRaw) as
  DeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackFixtureSet;

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

function readyReplayEvaluation() {
  return {
    status: "native_contact_warning_platform_adapter_replay_idempotency_harness_ready" as const,
    dependency_status: "native_contact_warning_platform_adapter_payload_fixtures_ready" as const,
    issues: [],
  };
}

async function loadFailure(path: string): Promise<DeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackHarnessDeclaration> {
  const module = await import(path);
  assert.equal(typeof module.runContactWarningNativePlatformAdapterFailureRollbackHarness, "function");
  assert.equal(
    module.runContactWarningNativePlatformAdapterFailureRollbackHarness(),
    module.CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_FAILURE_ROLLBACK_HARNESS,
  );
  return module.CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_FAILURE_ROLLBACK_HARNESS as
    DeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackHarnessDeclaration;
}

async function failures(): Promise<DeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackHarnessDeclaration[]> {
  return [
    await loadFailure("../native/android/contact-warning/contactWarningNativePlatformAdapterFailureRollbackHarness.mjs"),
    await loadFailure("../native/ios/contact-warning/contactWarningNativePlatformAdapterFailureRollbackHarness.mjs"),
    await loadFailure("../native/desktop/contact-warning/contactWarningNativePlatformAdapterFailureRollbackHarness.mjs"),
  ];
}

async function readyInput() {
  return {
    failureRollbackHarnesses: await failures(),
    native_platform_adapter_replay_idempotency_harness_evaluation: readyReplayEvaluation(),
  };
}

function issueStatuses(evaluation: DeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackEvaluation): string[] {
  return evaluation.issues.map((issue) => issue.status);
}

async function negativeFailureCase(
  name: string,
): Promise<DeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackEvaluation> {
  const input = await readyInput();

  if (name === "missing-platform-adapter-replay-idempotency") {
    return evaluateDeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackHarness({
      failureRollbackHarnesses: input.failureRollbackHarnesses,
    });
  }

  if (name === "platform-adapter-replay-idempotency-not-ready") {
    return evaluateDeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackHarness({
      failureRollbackHarnesses: input.failureRollbackHarnesses,
      native_platform_adapter_replay_idempotency_harness_evaluation: {
        status: "not_ready",
        dependency_status: "not_ready",
        issues: [{
          component: "platform-adapter-replay-idempotency-harness",
          status: "replay_case_mismatch",
          detail: "fixture negative",
        }],
      },
    });
  }

  if (name === "missing-desktop-failure-rollback-harness") {
    return evaluateDeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackHarness({
      ...input,
      failureRollbackHarnesses: input.failureRollbackHarnesses.filter((declaration) => declaration.platform !== "desktop"),
    });
  }

  if (name === "android-replay-harness-drift") {
    const failureRollbackHarnesses = clone(input.failureRollbackHarnesses);
    failureRollbackHarnesses[0]!.replayHarness.kind = "wrong-kind";
    return evaluateDeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackHarness({
      ...input,
      failureRollbackHarnesses,
    });
  }

  if (name === "missing-failure-case") {
    const failureRollbackHarnesses = clone(input.failureRollbackHarnesses);
    failureRollbackHarnesses[0]!.failureCases = failureRollbackHarnesses[0]!.failureCases.slice(1);
    return evaluateDeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackHarness({
      ...input,
      failureRollbackHarnesses,
    });
  }

  if (name === "verification-failure-resolves") {
    const failureRollbackHarnesses = clone(input.failureRollbackHarnesses);
    const failure = failureRollbackHarnesses[1]!.failureCases.find((candidate) =>
      candidate.scenario === "verify_new_device_seen_only"
    )!;
    failure.failureFinalState.warningResolved = true;
    failure.failureFinalState.blocksSend = false;
    failure.seenOnlyDoesNotResolve = false;
    return evaluateDeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackHarness({
      ...input,
      failureRollbackHarnesses,
    });
  }

  if (name === "storage-failure-rolls-open") {
    const failureRollbackHarnesses = clone(input.failureRollbackHarnesses);
    const failure = failureRollbackHarnesses[2]!.failureCases.find((candidate) =>
      candidate.scenario === "revoked_device_storage_failure_blocks"
    )!;
    failure.failureFinalState.warningResolved = true;
    failure.failureFinalState.blocksSend = false;
    failure.storageFailureStaysBlocked = false;
    return evaluateDeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackHarness({
      ...input,
      failureRollbackHarnesses,
    });
  }

  if (name === "forbidden-failure-action-missing") {
    const failureRollbackHarnesses = clone(input.failureRollbackHarnesses);
    failureRollbackHarnesses[0]!.forbiddenFailureActions = failureRollbackHarnesses[0]!.forbiddenFailureActions
      .filter((action) => action !== "network_retry");
    return evaluateDeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackHarness({
      ...input,
      failureRollbackHarnesses,
    });
  }

  if (name === "guard-disabled") {
    const failureRollbackHarnesses = clone(input.failureRollbackHarnesses);
    failureRollbackHarnesses[0]!.guards.noPartialWarningResolve = false;
    return evaluateDeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackHarness({
      ...input,
      failureRollbackHarnesses,
    });
  }

  throw new Error(`unknown failure/rollback negative case: ${name}`);
}

test("contact-warning native platform adapter failure/rollback fixture is canonical", () => {
  assert.equal(
    failureFixtureRaw,
    `${JSON.stringify(createDeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackFixtureSet(), null, 2)}\n`,
  );
  assert.deepEqual(failureFixtures, createDeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackFixtureSet());
});

test("contact-warning native platform adapter failure/rollback accepts Android, iOS, and desktop declarations", async () => {
  assert.deepEqual(
    evaluateDeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackHarness(await readyInput()),
    {
      status: "native_contact_warning_platform_adapter_failure_rollback_harness_ready",
      dependency_status: "native_contact_warning_platform_adapter_replay_idempotency_harness_ready",
      issues: [],
    },
  );
});

test("contact-warning native platform adapter failure/rollback references match platform modules", async () => {
  assert.deepEqual(
    await failures(),
    createDeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackHarnessReferenceDeclarations(),
  );
});

test("contact-warning native platform adapter failure/rollback preserves rollback invariants", async () => {
  for (const declaration of await failures()) {
    for (const failure of declaration.failureCases) {
      assert.equal(failure.localOnly, true);
      assert.equal(failure.rollbackRequired, true);
      assert.equal(failure.rollbackIdempotent, true);
      assert.equal(failure.malformedReplayRejected, true);
      assert.equal(failure.failedLocalOperationRollsBack, true);
      assert.equal(failure.noNetworkOnFailure, true);
      assert.equal(failure.noServerLifecycleMutationOnFailure, true);
      assert.equal(failure.noSilentTrustUpdateOnFailure, true);
      assert.equal(failure.sensitiveFieldsAbsent.includes("failure_partial_warning_resolve"), true);
      if (failure.firstFinalState.verificationSeenOnly) {
        assert.equal(failure.failureFinalState.warningResolved, false);
        assert.equal(failure.failureFinalState.blocksSend, true);
      }
      if (failure.firstFinalState.storageFailureBlocked) {
        assert.equal(failure.failureFinalState.warningResolved, false);
        assert.equal(failure.failureFinalState.blocksSend, true);
      }
      if (failure.firstFinalState.warningResolved) {
        assert.equal(failure.failureFinalState.uiState, "warning_resolved");
        assert.equal(failure.failureFinalState.blocksSend, false);
      }
    }
  }
});

test("contact-warning native platform adapter failure/rollback preserves negative fixture issue statuses", async () => {
  for (const negative of failureFixtures.negative_fixture_cases) {
    const statuses = issueStatuses(await negativeFailureCase(negative.name));
    for (const expected of negative.expected_issue_statuses) {
      assert.equal(statuses.includes(expected), true, negative.name);
    }
  }
});

test("contact-warning native platform adapter failure/rollback rejects shape drift and unsafe declarations", async () => {
  const input = await readyInput();
  const failureRollbackHarnesses = clone(input.failureRollbackHarnesses);
  failureRollbackHarnesses[0]!.v = 2 as never;
  failureRollbackHarnesses[0]!.kind = "wrong-kind";
  failureRollbackHarnesses[0]!.dependsOnReplayIdempotencyHarness = "wrong-dependency";
  failureRollbackHarnesses[0]!.actionFixtureRef = "wrong-fixture";
  failureRollbackHarnesses[0]!.networkAccess = "allowed";
  failureRollbackHarnesses[0]!.telegramInitData = "allowed";
  failureRollbackHarnesses[0]!.privateKeyMaterial = "allowed";
  failureRollbackHarnesses[0]!.replayHarness.kind = "wrong-kind";
  failureRollbackHarnesses[0]!.failureCases = failureRollbackHarnesses[0]!.failureCases.slice(1);
  failureRollbackHarnesses[0]!.failureCases[0]!.expectedIdempotencyKey = "wrong-key";
  failureRollbackHarnesses[0]!.failureCases[0]!.noNetworkOnFailure = false;
  failureRollbackHarnesses[0]!.failureCases[0]!.sensitiveFieldsAbsent =
    failureRollbackHarnesses[0]!.failureCases[0]!.sensitiveFieldsAbsent.filter((field) => field !== "account_id");
  failureRollbackHarnesses[0]!.forbiddenFailureActions = [];
  failureRollbackHarnesses[0]!.failureSemantics = [];
  failureRollbackHarnesses[0]!.platformFailureRollbackAdapters = [];
  failureRollbackHarnesses[0]!.bindings.rollbackContractRef = "wrong-ref";
  failureRollbackHarnesses[0]!.guards.noRawIdentifiers = false;

  const statuses = issueStatuses(evaluateDeviceLifecycleContactWarningNativePlatformAdapterFailureRollbackHarness({
    ...input,
    failureRollbackHarnesses,
  }));

  assert.equal(statuses.includes("failure_rollback_harness_version_mismatch"), true);
  assert.equal(statuses.includes("failure_rollback_harness_kind_mismatch"), true);
  assert.equal(statuses.includes("dependency_mismatch"), true);
  assert.equal(statuses.includes("action_fixture_ref_mismatch"), true);
  assert.equal(statuses.includes("network_or_mutation_allowed"), true);
  assert.equal(statuses.includes("telegram_init_data_allowed"), true);
  assert.equal(statuses.includes("private_key_material_allowed"), true);
  assert.equal(statuses.includes("replay_harness_mismatch"), true);
  assert.equal(statuses.includes("failure_case_missing"), true);
  assert.equal(statuses.includes("idempotency_key_mismatch"), true);
  assert.equal(statuses.includes("rollback_policy_mismatch"), true);
  assert.equal(statuses.includes("failure_identifier_present"), true);
  assert.equal(statuses.includes("forbidden_failure_action_missing"), true);
  assert.equal(statuses.includes("failure_semantic_missing"), true);
  assert.equal(statuses.includes("platform_failure_rollback_adapter_missing"), true);
  assert.equal(statuses.includes("binding_missing"), true);
  assert.equal(statuses.includes("failure_rollback_guard_missing"), true);
});

test("contact-warning native platform adapter failure/rollback script is wired and syntax-valid", () => {
  const packageJson = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
  assert.equal(
    packageJson.scripts["check:contact-warning-native-platform-adapter-failure-rollback-harness"],
    "node scripts/check-contact-warning-native-platform-adapter-failure-rollback-harness.js",
  );

  const scriptUrl = new URL("../scripts/check-contact-warning-native-platform-adapter-failure-rollback-harness.js", import.meta.url);
  const checked = spawnSync(process.execPath, ["--check", fileURLToPath(scriptUrl)], {
    encoding: "utf8",
  });
  assert.equal(checked.status, 0, checked.stderr);

  const scriptSource = readFileSync(scriptUrl, "utf8");
  assert.match(scriptSource, /dist\/services\/deviceLifecycleContactWarningNativePlatformAdapterFailureRollbackHarness\.js/);
  assert.match(scriptSource, /device-lifecycle-contact-warning-native-platform-adapter-failure-rollback-harness\.v1\.json/);
  assert.match(scriptSource, /contactWarningNativePlatformAdapterFailureRollbackHarness\.mjs/);
  assert.match(scriptSource, /native_contact_warning_platform_adapter_failure_rollback_harness_ready/);
});

test("contact-warning native platform adapter failure/rollback is visible in verify, CI, deploy, and remains unmounted", () => {
  const verifySource = readFileSync(new URL("../scripts/verify.js", import.meta.url), "utf8");
  const ciSource = readFileSync(new URL("../.github/workflows/verify.yml", import.meta.url), "utf8");
  const deploySource = readFileSync(new URL("../scripts/deploy.sh", import.meta.url), "utf8");
  const serverSource = readFileSync(new URL("../src/api/server.ts", import.meta.url), "utf8");

  const replayIndex = verifySource.indexOf('["run", "check:contact-warning-native-platform-adapter-replay-idempotency-harness"]');
  const failureIndex = verifySource.indexOf('["run", "check:contact-warning-native-platform-adapter-failure-rollback-harness"]');
  const nativeBootstrapGateIndex = verifySource.indexOf('["run", "check:native-bootstrap-gate"]');
  assert.notEqual(replayIndex, -1);
  assert.notEqual(failureIndex, -1);
  assert.notEqual(nativeBootstrapGateIndex, -1);
  assert.equal(replayIndex < failureIndex, true);
  assert.equal(failureIndex < nativeBootstrapGateIndex, true);

  assert.match(ciSource, /Run contact-warning native-platform-adapter-failure-rollback-harness preflight/);
  assert.match(ciSource, /npm run check:contact-warning-native-platform-adapter-failure-rollback-harness/);
  assert.match(deploySource, /CHECK_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_FAILURE_ROLLBACK_HARNESS/);
  assert.match(deploySource, /Checking contact-warning native platform adapter failure\/rollback harness/);
  assert.equal(serverSource.includes("contact-warning-native-platform-adapter-failure-rollback-harness"), false);
  assert.equal(serverSource.includes("deviceLifecycleContactWarningNativePlatformAdapterFailureRollbackHarness"), false);
});
