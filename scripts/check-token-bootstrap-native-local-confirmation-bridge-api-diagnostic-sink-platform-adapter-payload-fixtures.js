#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const fixtureFile = "tests/fixtures/native-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-fixtures.v1.json";
const distModule = "dist/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtures.js";

const payloadFixtureModules = [
  "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtures.mjs",
  "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtures.mjs",
  "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtures.mjs",
];

const payloadFixtureSourceFiles = [
  "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtures.mjs",
  ...payloadFixtureModules,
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

async function loadPayloadFixtures(relativePath) {
  const modulePath = projectPath(relativePath);
  if (!fs.existsSync(modulePath)) {
    fail("Token-bootstrap native bridge API diagnostic sink platform adapter payload fixture module is missing.", [relativePath]);
  }
  const module = await import(pathToFileURL(modulePath).href);
  if (typeof module.loadTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtures !== "function") {
    fail("Token-bootstrap native bridge API diagnostic sink platform adapter payload fixtures must export loadTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtures().", [
      relativePath,
    ]);
  }
  const declaration = module.loadTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtures();
  if (!declaration || declaration !== module.TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FIXTURES) {
    fail("Token-bootstrap native bridge API diagnostic sink platform adapter payload fixture loader must return TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FIXTURES.", [
      relativePath,
    ]);
  }
  return declaration;
}

const distModulePath = projectPath(distModule);
if (!fs.existsSync(distModulePath)) {
  fail("Token-bootstrap native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-fixtures check requires compiled dist output.", [
    `Missing ${distModule}`,
    "Run npm run build before npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-fixtures.",
  ]);
}

for (const sourceFile of payloadFixtureSourceFiles) {
  if (!fs.existsSync(projectPath(sourceFile))) {
    fail("Token-bootstrap native bridge API diagnostic sink platform adapter payload fixture source is missing.", [sourceFile]);
  }
}

const {
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtureSet,
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReferenceFixtures,
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtures,
} = await import(pathToFileURL(distModulePath).href);

const fixtureRaw = readText(fixtureFile);
const expectedFixtureRaw = `${JSON.stringify(
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtureSet(),
  null,
  2,
)}\n`;

if (fixtureRaw !== expectedFixtureRaw) {
  fail("Token-bootstrap native bridge API diagnostic sink platform adapter payload fixture set is not canonical.", [
    `${fixtureFile} must match createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtureSet().`,
  ]);
}

const payloadFixtures = [];
for (const payloadFixtureModule of payloadFixtureModules) {
  payloadFixtures.push(await loadPayloadFixtures(payloadFixtureModule));
}

if (JSON.stringify(payloadFixtures) !== JSON.stringify(createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReferenceFixtures())) {
  fail("Token-bootstrap native bridge API diagnostic sink platform adapter payload fixture declarations are not canonical.", [
    "Platform bridge API diagnostic sink platform adapter payload fixture modules must match createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadReferenceFixtures().",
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
  payload_fixture_sources: payloadFixtureSourceFiles.map(readText).join("\n"),
  contract_document_source: readText("docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FIXTURES.md"),
  operations_runbook_source: readText("docs/OPERATIONS_RUNBOOK.md"),
  verify_script_source: readText("scripts/verify.js"),
  ci_workflow_source: readText(".github/workflows/verify.yml"),
  deploy_script_source: readText("scripts/deploy.sh"),
};

const readyInput = {
  payloadFixtures,
  sources: sourceSnapshot,
  native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_scenario_harness_evaluation: {
    status: "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_scenario_harness_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  },
};

assertStatus(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtures(readyInput),
  "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_fixtures_ready",
  "Token-bootstrap native bridge API diagnostic sink platform adapter payload fixtures are not ready while production remains disabled.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtures({
    ...readyInput,
    payloadFixtures: payloadFixtures.filter((declaration) => declaration.platform !== "desktop"),
  }),
  "platform_missing",
  "Native bridge API diagnostic sink platform adapter payload fixtures must reject missing platform declarations.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtures({
    ...readyInput,
    native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_scenario_harness_evaluation: {
      status: "not_ready",
      current_public_mount_state: "challenge_submit_public",
      current_issuance_mode: "disabled",
      target_future_issuance_mode: "enabled",
      issues: [{ component: "bridge-api-diagnostic-sink-platform-adapter-scenario-harness", status: "public_issuance_enabled", detail: "test" }],
    },
  }),
  "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_scenario_harness_not_ready",
  "Native bridge API diagnostic sink platform adapter payload fixtures must depend on scenario harness readiness.",
);

const payloadOrderDrift = clone(payloadFixtures);
payloadOrderDrift[0].payloadTrace = [
  payloadOrderDrift[0].payloadTrace[1],
  payloadOrderDrift[0].payloadTrace[0],
  ...payloadOrderDrift[0].payloadTrace.slice(2),
];
assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtures({
    ...readyInput,
    payloadFixtures: payloadOrderDrift,
  }),
  "payload_trace_order_mismatch",
  "Native bridge API diagnostic sink platform adapter payload fixtures must reject payload trace order drift.",
);

const sensitiveLeak = clone(payloadFixtures);
sensitiveLeak[2].payloadTrace[0].request.canonical.device_id = "forbidden";
assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtures({
    ...readyInput,
    payloadFixtures: sensitiveLeak,
  }),
  "forbidden_payload_field_present",
  "Native bridge API diagnostic sink platform adapter payload fixtures must reject identifier fields.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtures({
    ...readyInput,
    sources: {
      ...sourceSnapshot,
      payload_fixture_sources: `${sourceSnapshot.payload_fixture_sources}
        osTelemetryHandle: "forbidden"
      `,
    },
  }),
  "payload_source_forbidden_marker",
  "Native bridge API diagnostic sink platform adapter payload fixture source must reject OS handle fields.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadFixtures({
    ...readyInput,
    sources: {
      ...sourceSnapshot,
      current_public_server_source: `${sourceSnapshot.current_public_server_source}
        createDeviceLifecycleTokenBootstrapRuntimeRouter({});
      `,
    },
  }),
  "current_public_issuance_marker_forbidden",
  "Current public server must not import runtime token-bootstrap issuance while payload fixtures are checked.",
);

console.log("Token-bootstrap native bridge API diagnostic sink platform adapter payload fixtures check passed.");
