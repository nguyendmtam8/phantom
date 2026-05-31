#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const fixtureFile = "tests/fixtures/native-token-bootstrap-native-local-confirmation-bridge-api-replay-idempotency-harness.v1.json";
const distModule = "dist/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarness.js";

const replayHarnessModules = [
  "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiReplayIdempotencyHarness.mjs",
  "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiReplayIdempotencyHarness.mjs",
  "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiReplayIdempotencyHarness.mjs",
];

const replayHarnessSourceFiles = [
  "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiReplayIdempotencyHarness.mjs",
  ...replayHarnessModules,
];

function projectPath(relativePath) {
  return path.join(root, relativePath);
}

function readText(relativePath) {
  return fs.readFileSync(projectPath(relativePath), "utf8");
}

function readTextIfExists(relativePath) {
  const fullPath = projectPath(relativePath);
  return fs.existsSync(fullPath) ? fs.readFileSync(fullPath, "utf8") : "";
}

function fail(message, details = []) {
  console.error(message);
  for (const detail of details) {
    console.error(`- ${detail}`);
  }
  process.exit(1);
}

function issueStatuses(evaluation) {
  return evaluation.issues.map((issue) => issue.status);
}

function formatIssues(evaluation) {
  return evaluation.issues.map((issue) => {
    const scope = [
      issue.component,
      issue.platform,
      issue.ref,
    ].filter(Boolean).join("/");
    return `${scope}: ${issue.status}: ${issue.detail}`;
  });
}

function assertStatus(evaluation, expectedStatus, message) {
  if (evaluation.status !== expectedStatus) {
    fail(message, formatIssues(evaluation));
  }
}

function assertIncludesIssue(evaluation, expectedIssueStatus, message) {
  if (!issueStatuses(evaluation).includes(expectedIssueStatus)) {
    fail(message, [
      `Expected ${expectedIssueStatus}`,
      `Actual statuses: ${issueStatuses(evaluation).join(", ") || "none"}`,
    ]);
  }
}

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

async function loadReplayHarness(relativePath) {
  const modulePath = projectPath(relativePath);
  if (!fs.existsSync(modulePath)) {
    fail("Token-bootstrap native bridge API replay/idempotency harness module is missing.", [relativePath]);
  }
  const module = await import(pathToFileURL(modulePath).href);
  if (typeof module.loadTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarness !== "function") {
    fail("Token-bootstrap native bridge API replay/idempotency harness must export loadTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarness().", [
      relativePath,
    ]);
  }
  const declaration = module.loadTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarness();
  if (!declaration || declaration !== module.TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_REPLAY_IDEMPOTENCY_HARNESS) {
    fail("Token-bootstrap native bridge API replay/idempotency harness loader must return TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_REPLAY_IDEMPOTENCY_HARNESS.", [
      relativePath,
    ]);
  }
  return declaration;
}

const distModulePath = projectPath(distModule);
if (!fs.existsSync(distModulePath)) {
  fail("Token-bootstrap native-local-confirmation-bridge-api-replay-idempotency-harness check requires compiled dist output.", [
    `Missing ${distModule}`,
    "Run npm run build before npm run check:token-bootstrap-native-local-confirmation-bridge-api-replay-idempotency-harness.",
  ]);
}

for (const sourceFile of replayHarnessSourceFiles) {
  if (!fs.existsSync(projectPath(sourceFile))) {
    fail("Token-bootstrap native bridge API replay/idempotency harness source is missing.", [sourceFile]);
  }
}

const {
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarnessFixtureSet,
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarnessReferenceDeclarations,
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarness,
} = await import(pathToFileURL(distModulePath).href);

const fixtureRaw = readText(fixtureFile);
const expectedFixtureRaw = `${JSON.stringify(
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarnessFixtureSet(),
  null,
  2,
)}\n`;

if (fixtureRaw !== expectedFixtureRaw) {
  fail("Token-bootstrap native bridge API replay/idempotency harness fixture set is not canonical.", [
    `${fixtureFile} must match createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarnessFixtureSet().`,
  ]);
}

const replayHarnesses = [];
for (const replayHarnessModule of replayHarnessModules) {
  replayHarnesses.push(await loadReplayHarness(replayHarnessModule));
}

if (JSON.stringify(replayHarnesses) !== JSON.stringify(createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarnessReferenceDeclarations())) {
  fail("Token-bootstrap native bridge API replay/idempotency harness declarations are not canonical.", [
    "Platform bridge API replay/idempotency harness modules must match createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarnessReferenceDeclarations().",
  ]);
}

const sourceSnapshot = {
  current_public_server_source: [
    readTextIfExists("src/api/server.ts"),
    readTextIfExists("dist/api/server.js"),
    readTextIfExists("src/api/deviceLifecycleTokenBootstrapAuthPreflightRuntimeWiring.ts"),
    readTextIfExists("dist/api/deviceLifecycleTokenBootstrapAuthPreflightRuntimeWiring.js"),
    readTextIfExists("src/api/deviceLifecycleTokenBootstrapAuthPreflightRoutes.ts"),
    readTextIfExists("dist/api/deviceLifecycleTokenBootstrapAuthPreflightRoutes.js"),
    readTextIfExists("src/services/deviceLifecycleTokenBootstrapApiContract.ts"),
    readTextIfExists("dist/services/deviceLifecycleTokenBootstrapApiContract.js"),
  ].join("\n"),
  replay_harness_sources: replayHarnessSourceFiles.map(readText).join("\n"),
  contract_document_source: readText("docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_REPLAY_IDEMPOTENCY_HARNESS.md"),
  operations_runbook_source: readText("docs/OPERATIONS_RUNBOOK.md"),
  verify_script_source: readText("scripts/verify.js"),
  ci_workflow_source: readText(".github/workflows/verify.yml"),
  deploy_script_source: readText("scripts/deploy.sh"),
};

const readyInput = {
  replayHarnesses,
  sources: sourceSnapshot,
  native_local_confirmation_bridge_api_adapter_facade_evaluation: {
    status: "native_local_confirmation_bridge_api_adapter_facade_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  },
};

assertStatus(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarness(readyInput),
  "native_local_confirmation_bridge_api_replay_idempotency_harness_ready",
  "Token-bootstrap native bridge API replay/idempotency harness is not ready while production remains disabled.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarness({
    ...readyInput,
    replayHarnesses: replayHarnesses.filter((declaration) => declaration.platform !== "desktop"),
  }),
  "platform_missing",
  "Native bridge API replay/idempotency harness must reject missing platform declarations.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarness({
    ...readyInput,
    native_local_confirmation_bridge_api_adapter_facade_evaluation: {
      status: "not_ready",
      current_public_mount_state: "challenge_submit_public",
      current_issuance_mode: "disabled",
      target_future_issuance_mode: "enabled",
      issues: [{ component: "bridge-api-adapter-facade", status: "public_issuance_enabled", detail: "test" }],
    },
  }),
  "native_local_confirmation_bridge_api_adapter_facade_not_ready",
  "Native bridge API replay/idempotency harness must depend on typed adapter facade readiness.",
);

const orderDrift = clone(replayHarnesses);
orderDrift[0].replayCases = [
  orderDrift[0].replayCases[1],
  orderDrift[0].replayCases[0],
  ...orderDrift[0].replayCases.slice(2),
];
assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarness({
    ...readyInput,
    replayHarnesses: orderDrift,
  }),
  "replay_case_order_mismatch",
  "Native bridge API replay/idempotency harness must reject replay case order drift.",
);

const idempotencyKeyDrift = clone(replayHarnesses);
idempotencyKeyDrift[1].replayCases[0].expectedIdempotencyKey = "tb-idem:drifted";
assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarness({
    ...readyInput,
    replayHarnesses: idempotencyKeyDrift,
  }),
  "idempotency_key_mismatch",
  "Native bridge API replay/idempotency harness must reject idempotency key drift.",
);

const submitOnReplay = clone(replayHarnesses);
submitOnReplay[2].replayCases[6].noSubmitOnReplay = false;
assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarness({
    ...readyInput,
    replayHarnesses: submitOnReplay,
  }),
  "replay_submit_present",
  "Native bridge API replay/idempotency harness must reject replay submit behavior.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarness({
    ...readyInput,
    sources: {
      ...sourceSnapshot,
      replay_harness_sources: sourceSnapshot.replay_harness_sources.replaceAll("typed_bridge_api_replay_idempotency_harness", "typed_bridge_replay_harness"),
    },
  }),
  "replay_source_marker_missing",
  "Native bridge API replay/idempotency harness source markers must stay visible.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarness({
    ...readyInput,
    sources: {
      ...sourceSnapshot,
      replay_harness_sources: `${sourceSnapshot.replay_harness_sources}\nfetch("/token-bootstrap")`,
    },
  }),
  "replay_source_forbidden_marker",
  "Native bridge API replay/idempotency harness source must reject network clients.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReplayIdempotencyHarness({
    ...readyInput,
    sources: {
      ...sourceSnapshot,
      current_public_server_source: `${sourceSnapshot.current_public_server_source}\ncreateDeviceLifecycleTokenBootstrapRuntimeRouter({});`,
    },
  }),
  "current_public_issuance_marker_forbidden",
  "Current public runtime must remain disabled while replay/idempotency harness work lands.",
);

console.log("Token-bootstrap native-local-confirmation-bridge-api-replay-idempotency-harness check passed.");
