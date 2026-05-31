#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const fixtureFile = "tests/fixtures/native-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-replay-idempotency-harness.v1.json";
const distModule = "dist/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness.js";

const replayHarnessModules = [
  "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness.mjs",
  "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness.mjs",
  "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness.mjs",
];

const replayHarnessSourceFiles = [
  "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness.mjs",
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
    fail("Token-bootstrap native bridge API diagnostic sink platform adapter payload replay/idempotency module is missing.", [relativePath]);
  }
  const module = await import(pathToFileURL(modulePath).href);
  if (typeof module.loadTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness !== "function") {
    fail("Token-bootstrap native bridge API diagnostic sink platform adapter payload replay/idempotency harness must export loadTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness().", [
      relativePath,
    ]);
  }
  const declaration = module.loadTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness();
  if (!declaration || declaration !== module.TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_REPLAY_IDEMPOTENCY_HARNESS) {
    fail("Token-bootstrap native bridge API diagnostic sink platform adapter payload replay/idempotency loader must return TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_REPLAY_IDEMPOTENCY_HARNESS.", [
      relativePath,
    ]);
  }
  return declaration;
}

const distModulePath = projectPath(distModule);
if (!fs.existsSync(distModulePath)) {
  fail("Token-bootstrap native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-replay-idempotency-harness check requires compiled dist output.", [
    `Missing ${distModule}`,
    "Run npm run build before npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-replay-idempotency-harness.",
  ]);
}

for (const sourceFile of replayHarnessSourceFiles) {
  if (!fs.existsSync(projectPath(sourceFile))) {
    fail("Token-bootstrap native bridge API diagnostic sink platform adapter payload replay/idempotency source is missing.", [sourceFile]);
  }
}

const {
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarnessFixtureSet,
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarnessReferenceDeclarations,
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness,
} = await import(pathToFileURL(distModulePath).href);

const fixtureRaw = readText(fixtureFile);
const expectedFixtureRaw = `${JSON.stringify(
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarnessFixtureSet(),
  null,
  2,
)}\n`;

if (fixtureRaw !== expectedFixtureRaw) {
  fail("Token-bootstrap native bridge API diagnostic sink platform adapter payload replay/idempotency fixture set is not canonical.", [
    `${fixtureFile} must match createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarnessFixtureSet().`,
  ]);
}

const replayHarnesses = [];
for (const replayHarnessModule of replayHarnessModules) {
  replayHarnesses.push(await loadReplayHarness(replayHarnessModule));
}

if (JSON.stringify(replayHarnesses) !== JSON.stringify(createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarnessReferenceDeclarations())) {
  fail("Token-bootstrap native bridge API diagnostic sink platform adapter payload replay/idempotency declarations are not canonical.", [
    "Platform replay/idempotency modules must match createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarnessReferenceDeclarations().",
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
  contract_document_source: readText("docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_REPLAY_IDEMPOTENCY_HARNESS.md"),
  operations_runbook_source: readText("docs/OPERATIONS_RUNBOOK.md"),
  verify_script_source: readText("scripts/verify.js"),
  ci_workflow_source: readText(".github/workflows/verify.yml"),
  deploy_script_source: readText("scripts/deploy.sh"),
};

const readyInput = {
  replayHarnesses,
  sources: sourceSnapshot,
  native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_fixtures_evaluation: {
    status: "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_fixtures_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  },
};

assertStatus(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness(readyInput),
  "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_replay_idempotency_harness_ready",
  "Token-bootstrap native bridge API diagnostic sink platform adapter payload replay/idempotency harness is not ready while production remains disabled.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness({
    ...readyInput,
    replayHarnesses: replayHarnesses.filter((declaration) => declaration.platform !== "desktop"),
  }),
  "platform_missing",
  "Diagnostic sink platform adapter payload replay/idempotency harness must reject missing platform declarations.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness({
    ...readyInput,
    native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_fixtures_evaluation: {
      status: "not_ready",
      current_public_mount_state: "challenge_submit_public",
      current_issuance_mode: "disabled",
      target_future_issuance_mode: "enabled",
      issues: [{ component: "bridge-api-diagnostic-sink-platform-adapter-payload-fixtures", status: "public_issuance_enabled", detail: "test" }],
    },
  }),
  "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_fixtures_not_ready",
  "Diagnostic sink platform adapter payload replay/idempotency harness must depend on payload fixture readiness.",
);

const replayOrderDrift = clone(replayHarnesses);
replayOrderDrift[0].replayCases = [
  replayOrderDrift[0].replayCases[1],
  replayOrderDrift[0].replayCases[0],
  ...replayOrderDrift[0].replayCases.slice(2),
];
assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness({
    ...readyInput,
    replayHarnesses: replayOrderDrift,
  }),
  "replay_case_order_mismatch",
  "Diagnostic sink platform adapter payload replay/idempotency harness must reject replay case order drift.",
);

const telemetryReplay = clone(replayHarnesses);
telemetryReplay[1].replayCases[0].noOsTelemetryOnReplay = false;
assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness({
    ...readyInput,
    replayHarnesses: telemetryReplay,
  }),
  "replay_os_telemetry_present",
  "Diagnostic sink platform adapter payload replay/idempotency harness must reject OS telemetry on replay.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness({
    ...readyInput,
    sources: {
      ...sourceSnapshot,
      replay_harness_sources: `${sourceSnapshot.replay_harness_sources}
        osTelemetryHandle: "forbidden"
      `,
    },
  }),
  "replay_source_forbidden_marker",
  "Diagnostic sink platform adapter payload replay/idempotency source must reject OS handle fields.",
);

console.log("Token-bootstrap native bridge API diagnostic sink platform adapter payload replay/idempotency harness check passed.");
