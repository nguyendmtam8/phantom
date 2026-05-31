#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const fixtureFile = "tests/fixtures/native-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-failure-rollback-harness.v1.json";
const distModule = "dist/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness.js";

const failureRollbackHarnessModules = [
  "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness.mjs",
  "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness.mjs",
  "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness.mjs",
];

const failureRollbackHarnessSourceFiles = [
  "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness.mjs",
  ...failureRollbackHarnessModules,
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

async function loadFailureRollbackHarness(relativePath) {
  const modulePath = projectPath(relativePath);
  if (!fs.existsSync(modulePath)) {
    fail("Token-bootstrap native bridge API diagnostic sink platform adapter payload failure/rollback module is missing.", [relativePath]);
  }
  const module = await import(pathToFileURL(modulePath).href);
  if (typeof module.loadTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness !== "function") {
    fail("Token-bootstrap native bridge API diagnostic sink platform adapter payload failure/rollback harness must export loadTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness().", [
      relativePath,
    ]);
  }
  const declaration = module.loadTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness();
  if (!declaration || declaration !== module.TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FAILURE_ROLLBACK_HARNESS) {
    fail("Token-bootstrap native bridge API diagnostic sink platform adapter payload failure/rollback loader must return TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FAILURE_ROLLBACK_HARNESS.", [
      relativePath,
    ]);
  }
  return declaration;
}

const distModulePath = projectPath(distModule);
if (!fs.existsSync(distModulePath)) {
  fail("Token-bootstrap native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-failure-rollback-harness check requires compiled dist output.", [
    `Missing ${distModule}`,
    "Run npm run build before npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-failure-rollback-harness.",
  ]);
}

for (const sourceFile of failureRollbackHarnessSourceFiles) {
  if (!fs.existsSync(projectPath(sourceFile))) {
    fail("Token-bootstrap native bridge API diagnostic sink platform adapter payload failure/rollback source is missing.", [sourceFile]);
  }
}

const {
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarnessFixtureSet,
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarnessReferenceDeclarations,
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness,
} = await import(pathToFileURL(distModulePath).href);

const fixtureRaw = readText(fixtureFile);
const expectedFixtureRaw = `${JSON.stringify(
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarnessFixtureSet(),
  null,
  2,
)}\n`;

if (fixtureRaw !== expectedFixtureRaw) {
  fail("Token-bootstrap native bridge API diagnostic sink platform adapter payload failure/rollback fixture set is not canonical.", [
    `${fixtureFile} must match createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarnessFixtureSet().`,
  ]);
}

const failureRollbackHarnesses = [];
for (const failureRollbackHarnessModule of failureRollbackHarnessModules) {
  failureRollbackHarnesses.push(await loadFailureRollbackHarness(failureRollbackHarnessModule));
}

if (JSON.stringify(failureRollbackHarnesses) !== JSON.stringify(createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarnessReferenceDeclarations())) {
  fail("Token-bootstrap native bridge API diagnostic sink platform adapter payload failure/rollback declarations are not canonical.", [
    "Platform failure/rollback modules must match createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarnessReferenceDeclarations().",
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
  failure_rollback_sources: failureRollbackHarnessSourceFiles.map(readText).join("\n"),
  contract_document_source: readText("docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FAILURE_ROLLBACK_HARNESS.md"),
  operations_runbook_source: readText("docs/OPERATIONS_RUNBOOK.md"),
  verify_script_source: readText("scripts/verify.js"),
  ci_workflow_source: readText(".github/workflows/verify.yml"),
  deploy_script_source: readText("scripts/deploy.sh"),
};

const readyInput = {
  failureRollbackHarnesses,
  sources: sourceSnapshot,
  native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_replay_idempotency_harness_evaluation: {
    status: "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_replay_idempotency_harness_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  },
};

assertStatus(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness(readyInput),
  "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_failure_rollback_harness_ready",
  "Token-bootstrap native bridge API diagnostic sink platform adapter payload failure/rollback harness is not ready while production remains disabled.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness({
    ...readyInput,
    failureRollbackHarnesses: failureRollbackHarnesses.filter((declaration) => declaration.platform !== "desktop"),
  }),
  "platform_missing",
  "Diagnostic sink platform adapter payload failure/rollback harness must reject missing platform declarations.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness({
    ...readyInput,
    native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_replay_idempotency_harness_evaluation: {
      status: "not_ready",
      current_public_mount_state: "challenge_submit_public",
      current_issuance_mode: "disabled",
      target_future_issuance_mode: "enabled",
      issues: [{ component: "bridge-api-diagnostic-sink-platform-adapter-payload-replay-idempotency-harness", status: "public_issuance_enabled", detail: "test" }],
    },
  }),
  "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_replay_idempotency_harness_not_ready",
  "Diagnostic sink platform adapter payload failure/rollback harness must depend on payload replay/idempotency readiness.",
);

const failureOrderDrift = clone(failureRollbackHarnesses);
failureOrderDrift[0].failureCases = [
  failureOrderDrift[0].failureCases[1],
  failureOrderDrift[0].failureCases[0],
  ...failureOrderDrift[0].failureCases.slice(2),
];
assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness({
    ...readyInput,
    failureRollbackHarnesses: failureOrderDrift,
  }),
  "failure_case_order_mismatch",
  "Diagnostic sink platform adapter payload failure/rollback harness must reject failure case order drift.",
);

const telemetryFailure = clone(failureRollbackHarnesses);
telemetryFailure[1].failureCases[0].noOsTelemetryOnFailure = false;
assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness({
    ...readyInput,
    failureRollbackHarnesses: telemetryFailure,
  }),
  "failure_os_telemetry_present",
  "Diagnostic sink platform adapter payload failure/rollback harness must reject OS telemetry on failure.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFailureRollbackHarness({
    ...readyInput,
    sources: {
      ...sourceSnapshot,
      failure_rollback_sources: `${sourceSnapshot.failure_rollback_sources}
        osTelemetryHandle: "forbidden"
      `,
    },
  }),
  "failure_source_forbidden_marker",
  "Diagnostic sink platform adapter payload failure/rollback source must reject OS handle fields.",
);

console.log("Token-bootstrap native bridge API diagnostic sink platform adapter payload failure/rollback harness check passed.");
