#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const fixtureFile = "tests/fixtures/native-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness.v1.json";
const distModule = "dist/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness.js";

const replayOverflowHarnessModules = [
  "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness.mjs",
  "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness.mjs",
  "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness.mjs",
];

const replayOverflowHarnessSourceFiles = [
  "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness.mjs",
  ...replayOverflowHarnessModules,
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

async function loadRetentionReplayOverflowHarness(relativePath) {
  const modulePath = projectPath(relativePath);
  if (!fs.existsSync(modulePath)) {
    fail("Token-bootstrap native bridge API diagnostic sink platform adapter payload retention replay/overflow module is missing.", [relativePath]);
  }
  const module = await import(pathToFileURL(modulePath).href);
  if (typeof module.loadTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness !== "function") {
    fail("Token-bootstrap native bridge API diagnostic sink platform adapter payload retention replay/overflow harness must export loadTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness().", [
      relativePath,
    ]);
  }
  const declaration = module.loadTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness();
  if (!declaration || declaration !== module.TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_REPLAY_OVERFLOW_HARNESS) {
    fail("Token-bootstrap native bridge API diagnostic sink platform adapter payload retention replay/overflow loader must return TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_REPLAY_OVERFLOW_HARNESS.", [
      relativePath,
    ]);
  }
  return declaration;
}

const distModulePath = projectPath(distModule);
if (!fs.existsSync(distModulePath)) {
  fail("Token-bootstrap native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness check requires compiled dist output.", [
    `Missing ${distModule}`,
    "Run npm run build before npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness.",
  ]);
}

for (const sourceFile of replayOverflowHarnessSourceFiles) {
  if (!fs.existsSync(projectPath(sourceFile))) {
    fail("Token-bootstrap native bridge API diagnostic sink platform adapter payload retention replay/overflow source is missing.", [sourceFile]);
  }
}

const {
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessFixtureSet,
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessReferenceDeclarations,
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness,
} = await import(pathToFileURL(distModulePath).href);

const fixtureRaw = readText(fixtureFile);
const expectedFixtureRaw = `${JSON.stringify(
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessFixtureSet(),
  null,
  2,
)}\n`;

if (fixtureRaw !== expectedFixtureRaw) {
  fail("Token-bootstrap native bridge API diagnostic sink platform adapter payload retention replay/overflow fixture set is not canonical.", [
    `${fixtureFile} must match createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessFixtureSet().`,
  ]);
}

const replayOverflowHarnesses = [];
for (const replayOverflowHarnessModule of replayOverflowHarnessModules) {
  replayOverflowHarnesses.push(await loadRetentionReplayOverflowHarness(replayOverflowHarnessModule));
}

if (JSON.stringify(replayOverflowHarnesses) !== JSON.stringify(createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessReferenceDeclarations())) {
  fail("Token-bootstrap native bridge API diagnostic sink platform adapter payload retention replay/overflow declarations are not canonical.", [
    "Platform retention replay/overflow modules must match createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarnessReferenceDeclarations().",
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
  retention_replay_overflow_sources: replayOverflowHarnessSourceFiles.map(readText).join("\n"),
  contract_document_source: readText("docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_REPLAY_OVERFLOW_HARNESS.md"),
  operations_runbook_source: readText("docs/OPERATIONS_RUNBOOK.md"),
  verify_script_source: readText("scripts/verify.js"),
  ci_workflow_source: readText(".github/workflows/verify.yml"),
  deploy_script_source: readText("scripts/deploy.sh"),
};

const readyInput = {
  retentionReplayOverflowHarnesses: replayOverflowHarnesses,
  sources: sourceSnapshot,
  native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_backpressure_harness_evaluation: {
    status: "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_backpressure_harness_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  },
};

assertStatus(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness(readyInput),
  "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_replay_overflow_harness_ready",
  "Token-bootstrap native bridge API diagnostic sink platform adapter payload retention replay/overflow harness is not ready while production remains disabled.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness({
    ...readyInput,
    retentionReplayOverflowHarnesses: replayOverflowHarnesses.filter((declaration) => declaration.platform !== "desktop"),
  }),
  "platform_missing",
  "Diagnostic sink platform adapter payload retention replay/overflow harness must reject missing platform declarations.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness({
    ...readyInput,
    native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_backpressure_harness_evaluation: {
      status: "not_ready",
      current_public_mount_state: "challenge_submit_public",
      current_issuance_mode: "disabled",
      target_future_issuance_mode: "enabled",
      issues: [{ component: "bridge-api-diagnostic-sink-platform-adapter-payload-retention-backpressure-harness", status: "public_issuance_enabled", detail: "test" }],
    },
  }),
  "retention_backpressure_harness_not_ready",
  "Diagnostic sink platform adapter payload retention replay/overflow harness must depend on retention/backpressure readiness.",
);

const overflowOrderDrift = clone(replayOverflowHarnesses);
overflowOrderDrift[0].replayOverflowCases = [
  overflowOrderDrift[0].replayOverflowCases[1],
  overflowOrderDrift[0].replayOverflowCases[0],
  ...overflowOrderDrift[0].replayOverflowCases.slice(2),
];
assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness({
    ...readyInput,
    retentionReplayOverflowHarnesses: overflowOrderDrift,
  }),
  "overflow_case_order_mismatch",
  "Diagnostic sink platform adapter payload retention replay/overflow harness must reject overflow case order drift.",
);

const signalAmplification = clone(replayOverflowHarnesses);
signalAmplification[1].replayOverflowCases[0].noSignalAmplification = false;
assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness({
    ...readyInput,
    retentionReplayOverflowHarnesses: signalAmplification,
  }),
  "overflow_amplification_present",
  "Diagnostic sink platform adapter payload retention replay/overflow harness must reject signal amplification.",
);

const queueGrowth = clone(replayOverflowHarnesses);
queueGrowth[2].replayOverflowCases[0].noQueueGrowthBeyondCap = false;
assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness({
    ...readyInput,
    retentionReplayOverflowHarnesses: queueGrowth,
  }),
  "overflow_case_policy_mismatch",
  "Diagnostic sink platform adapter payload retention replay/overflow harness must reject queue growth beyond cap.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness({
    ...readyInput,
    sources: {
      ...sourceSnapshot,
      retention_replay_overflow_sources: sourceSnapshot.retention_replay_overflow_sources.replaceAll(
        "typed_bridge_api_diagnostic_sink_platform_adapter_payload_retention_replay_overflow_harness",
        "typed_bridge_api_diagnostic_sink_platform_adapter_payload_retention_replay",
      ),
    },
  }),
  "replay_overflow_source_marker_missing",
  "Diagnostic sink platform adapter payload retention replay/overflow source markers must stay visible.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness({
    ...readyInput,
    sources: {
      ...sourceSnapshot,
      retention_replay_overflow_sources: `${sourceSnapshot.retention_replay_overflow_sources}
        replayLogFile: "forbidden"
      `,
    },
  }),
  "replay_overflow_source_forbidden_marker",
  "Diagnostic sink platform adapter payload retention replay/overflow source must reject replay logs.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness({
    ...readyInput,
    sources: {
      ...sourceSnapshot,
      current_public_server_source: `${sourceSnapshot.current_public_server_source}
        createDeviceLifecycleTokenBootstrapRuntimeRouter({});
      `,
    },
  }),
  "current_public_issuance_marker_forbidden",
  "Current public runtime must remain disabled while payload retention replay/overflow harness work lands.",
);

console.log("Token-bootstrap native bridge API diagnostic sink platform adapter payload retention replay/overflow harness check passed.");
