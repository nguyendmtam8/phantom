#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const fixtureFile = "tests/fixtures/native-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-stubs.v1.json";
const distModule = "dist/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkStubs.js";

const diagnosticSinkStubModules = [
  "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkStubs.mjs",
  "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkStubs.mjs",
  "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkStubs.mjs",
];

const diagnosticSinkSourceFiles = [
  "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkStubs.mjs",
  ...diagnosticSinkStubModules,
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

async function loadDiagnosticSinkStubs(relativePath) {
  const modulePath = projectPath(relativePath);
  if (!fs.existsSync(modulePath)) {
    fail("Token-bootstrap native bridge API diagnostic sink stubs module is missing.", [relativePath]);
  }
  const module = await import(pathToFileURL(modulePath).href);
  if (typeof module.loadTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkStubs !== "function") {
    fail("Token-bootstrap native bridge API diagnostic sink stubs must export loadTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkStubs().", [
      relativePath,
    ]);
  }
  const declaration = module.loadTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkStubs();
  if (!declaration || declaration !== module.TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_STUBS) {
    fail("Token-bootstrap native bridge API diagnostic sink stubs loader must return TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_STUBS.", [
      relativePath,
    ]);
  }
  return declaration;
}

const distModulePath = projectPath(distModule);
if (!fs.existsSync(distModulePath)) {
  fail("Token-bootstrap native-local-confirmation-bridge-api-diagnostic-sink-stubs check requires compiled dist output.", [
    `Missing ${distModule}`,
    "Run npm run build before npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-stubs.",
  ]);
}

for (const sourceFile of diagnosticSinkSourceFiles) {
  if (!fs.existsSync(projectPath(sourceFile))) {
    fail("Token-bootstrap native bridge API diagnostic sink stubs source is missing.", [sourceFile]);
  }
}

const {
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkStubsFixtureSet,
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkStubsReferenceDeclarations,
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkStubs,
} = await import(pathToFileURL(distModulePath).href);

const fixtureRaw = readText(fixtureFile);
const expectedFixtureRaw = `${JSON.stringify(
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkStubsFixtureSet(),
  null,
  2,
)}\n`;

if (fixtureRaw !== expectedFixtureRaw) {
  fail("Token-bootstrap native bridge API diagnostic sink stubs fixture set is not canonical.", [
    `${fixtureFile} must match createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkStubsFixtureSet().`,
  ]);
}

const diagnosticSinkStubs = [];
for (const diagnosticSinkStubModule of diagnosticSinkStubModules) {
  diagnosticSinkStubs.push(await loadDiagnosticSinkStubs(diagnosticSinkStubModule));
}

if (JSON.stringify(diagnosticSinkStubs) !== JSON.stringify(createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkStubsReferenceDeclarations())) {
  fail("Token-bootstrap native bridge API diagnostic sink stubs declarations are not canonical.", [
    "Platform bridge API diagnostic sink stubs modules must match createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkStubsReferenceDeclarations().",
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
  diagnostic_sink_sources: diagnosticSinkSourceFiles.map(readText).join("\n"),
  contract_document_source: readText("docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_STUBS.md"),
  operations_runbook_source: readText("docs/OPERATIONS_RUNBOOK.md"),
  verify_script_source: readText("scripts/verify.js"),
  ci_workflow_source: readText(".github/workflows/verify.yml"),
  deploy_script_source: readText("scripts/deploy.sh"),
};

const readyInput = {
  diagnosticSinkStubs,
  sources: sourceSnapshot,
  native_local_confirmation_bridge_api_telemetry_redaction_harness_evaluation: {
    status: "native_local_confirmation_bridge_api_telemetry_redaction_harness_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  },
};

assertStatus(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkStubs(readyInput),
  "native_local_confirmation_bridge_api_diagnostic_sink_stubs_ready",
  "Token-bootstrap native bridge API diagnostic sink stubs are not ready while production remains disabled.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkStubs({
    ...readyInput,
    diagnosticSinkStubs: diagnosticSinkStubs.filter((declaration) => declaration.platform !== "desktop"),
  }),
  "platform_missing",
  "Native bridge API diagnostic sink stubs must reject missing platform declarations.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkStubs({
    ...readyInput,
    native_local_confirmation_bridge_api_telemetry_redaction_harness_evaluation: {
      status: "not_ready",
      current_public_mount_state: "challenge_submit_public",
      current_issuance_mode: "disabled",
      target_future_issuance_mode: "enabled",
      issues: [{ component: "bridge-api-telemetry-redaction-harness", status: "public_issuance_enabled", detail: "test" }],
    },
  }),
  "native_local_confirmation_bridge_api_telemetry_redaction_harness_not_ready",
  "Native bridge API diagnostic sink stubs must depend on telemetry/redaction harness readiness.",
);

const orderDrift = clone(diagnosticSinkStubs);
orderDrift[0].diagnosticSinkCases = [
  orderDrift[0].diagnosticSinkCases[1],
  orderDrift[0].diagnosticSinkCases[0],
  ...orderDrift[0].diagnosticSinkCases.slice(2),
];
assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkStubs({
    ...readyInput,
    diagnosticSinkStubs: orderDrift,
  }),
  "diagnostic_sink_case_order_mismatch",
  "Native bridge API diagnostic sink stubs must reject sink case order drift.",
);

const networkEnabled = clone(diagnosticSinkStubs);
networkEnabled[1].diagnosticSinkCases[0].transport = "network";
assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkStubs({
    ...readyInput,
    diagnosticSinkStubs: networkEnabled,
  }),
  "diagnostic_sink_policy_mismatch",
  "Native bridge API diagnostic sink stubs must reject network telemetry sinks.",
);

const sensitiveFieldAllowed = clone(diagnosticSinkStubs);
sensitiveFieldAllowed[2].diagnosticSinkCases[0].allowedFields = [
  ...sensitiveFieldAllowed[2].diagnosticSinkCases[0].allowedFields,
  "device_id",
];
assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkStubs({
    ...readyInput,
    diagnosticSinkStubs: sensitiveFieldAllowed,
  }),
  "diagnostic_sink_sensitive_field_present",
  "Native bridge API diagnostic sink stubs must reject sensitive allowed fields.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkStubs({
    ...readyInput,
    sources: {
      ...sourceSnapshot,
      diagnostic_sink_sources: sourceSnapshot.diagnostic_sink_sources.replaceAll("typed_bridge_api_diagnostic_sink_stubs", "typed_bridge_diagnostic_sink"),
    },
  }),
  "diagnostic_sink_source_marker_missing",
  "Native bridge API diagnostic sink source markers must stay visible.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkStubs({
    ...readyInput,
    sources: {
      ...sourceSnapshot,
      diagnostic_sink_sources: `${sourceSnapshot.diagnostic_sink_sources}\nSentry.captureException(error)`,
    },
  }),
  "diagnostic_sink_source_forbidden_marker",
  "Native bridge API diagnostic sink source must reject crash-report clients.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkStubs({
    ...readyInput,
    sources: {
      ...sourceSnapshot,
      current_public_server_source: `${sourceSnapshot.current_public_server_source}\ncreateDeviceLifecycleTokenBootstrapRuntimeRouter({});`,
    },
  }),
  "current_public_issuance_marker_forbidden",
  "Current public runtime must remain disabled while diagnostic sink stubs work lands.",
);

console.log("Token-bootstrap native-local-confirmation-bridge-api-diagnostic-sink-stubs check passed.");
