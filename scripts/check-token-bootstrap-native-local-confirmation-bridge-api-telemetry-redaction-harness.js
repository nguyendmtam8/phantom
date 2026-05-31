#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const fixtureFile = "tests/fixtures/native-token-bootstrap-native-local-confirmation-bridge-api-telemetry-redaction-harness.v1.json";
const distModule = "dist/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarness.js";

const telemetryRedactionHarnessModules = [
  "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiTelemetryRedactionHarness.mjs",
  "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiTelemetryRedactionHarness.mjs",
  "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiTelemetryRedactionHarness.mjs",
];

const telemetryRedactionHarnessSourceFiles = [
  "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiTelemetryRedactionHarness.mjs",
  ...telemetryRedactionHarnessModules,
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

async function loadTelemetryRedactionHarness(relativePath) {
  const modulePath = projectPath(relativePath);
  if (!fs.existsSync(modulePath)) {
    fail("Token-bootstrap native bridge API telemetry/redaction harness module is missing.", [relativePath]);
  }
  const module = await import(pathToFileURL(modulePath).href);
  if (typeof module.loadTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarness !== "function") {
    fail("Token-bootstrap native bridge API telemetry/redaction harness must export loadTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarness().", [
      relativePath,
    ]);
  }
  const declaration = module.loadTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarness();
  if (!declaration || declaration !== module.TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_TELEMETRY_REDACTION_HARNESS) {
    fail("Token-bootstrap native bridge API telemetry/redaction harness loader must return TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_TELEMETRY_REDACTION_HARNESS.", [
      relativePath,
    ]);
  }
  return declaration;
}

const distModulePath = projectPath(distModule);
if (!fs.existsSync(distModulePath)) {
  fail("Token-bootstrap native-local-confirmation-bridge-api-telemetry-redaction-harness check requires compiled dist output.", [
    `Missing ${distModule}`,
    "Run npm run build before npm run check:token-bootstrap-native-local-confirmation-bridge-api-telemetry-redaction-harness.",
  ]);
}

for (const sourceFile of telemetryRedactionHarnessSourceFiles) {
  if (!fs.existsSync(projectPath(sourceFile))) {
    fail("Token-bootstrap native bridge API telemetry/redaction harness source is missing.", [sourceFile]);
  }
}

const {
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarnessFixtureSet,
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarnessReferenceDeclarations,
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarness,
} = await import(pathToFileURL(distModulePath).href);

const fixtureRaw = readText(fixtureFile);
const expectedFixtureRaw = `${JSON.stringify(
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarnessFixtureSet(),
  null,
  2,
)}\n`;

if (fixtureRaw !== expectedFixtureRaw) {
  fail("Token-bootstrap native bridge API telemetry/redaction harness fixture set is not canonical.", [
    `${fixtureFile} must match createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarnessFixtureSet().`,
  ]);
}

const telemetryRedactionHarnesses = [];
for (const telemetryRedactionHarnessModule of telemetryRedactionHarnessModules) {
  telemetryRedactionHarnesses.push(await loadTelemetryRedactionHarness(telemetryRedactionHarnessModule));
}

if (JSON.stringify(telemetryRedactionHarnesses) !== JSON.stringify(createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarnessReferenceDeclarations())) {
  fail("Token-bootstrap native bridge API telemetry/redaction harness declarations are not canonical.", [
    "Platform bridge API telemetry/redaction harness modules must match createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarnessReferenceDeclarations().",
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
  telemetry_redaction_sources: telemetryRedactionHarnessSourceFiles.map(readText).join("\n"),
  contract_document_source: readText("docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_TELEMETRY_REDACTION_HARNESS.md"),
  operations_runbook_source: readText("docs/OPERATIONS_RUNBOOK.md"),
  verify_script_source: readText("scripts/verify.js"),
  ci_workflow_source: readText(".github/workflows/verify.yml"),
  deploy_script_source: readText("scripts/deploy.sh"),
};

const readyInput = {
  telemetryRedactionHarnesses,
  sources: sourceSnapshot,
  native_local_confirmation_bridge_api_failure_rollback_harness_evaluation: {
    status: "native_local_confirmation_bridge_api_failure_rollback_harness_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  },
};

assertStatus(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarness(readyInput),
  "native_local_confirmation_bridge_api_telemetry_redaction_harness_ready",
  "Token-bootstrap native bridge API telemetry/redaction harness is not ready while production remains disabled.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarness({
    ...readyInput,
    telemetryRedactionHarnesses: telemetryRedactionHarnesses.filter((declaration) => declaration.platform !== "desktop"),
  }),
  "platform_missing",
  "Native bridge API telemetry/redaction harness must reject missing platform declarations.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarness({
    ...readyInput,
    native_local_confirmation_bridge_api_failure_rollback_harness_evaluation: {
      status: "not_ready",
      current_public_mount_state: "challenge_submit_public",
      current_issuance_mode: "disabled",
      target_future_issuance_mode: "enabled",
      issues: [{ component: "bridge-api-failure-rollback-harness", status: "public_issuance_enabled", detail: "test" }],
    },
  }),
  "native_local_confirmation_bridge_api_failure_rollback_harness_not_ready",
  "Native bridge API telemetry/redaction harness must depend on failure/rollback harness readiness.",
);

const orderDrift = clone(telemetryRedactionHarnesses);
orderDrift[0].telemetryCases = [
  orderDrift[0].telemetryCases[1],
  orderDrift[0].telemetryCases[0],
  ...orderDrift[0].telemetryCases.slice(2),
];
assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarness({
    ...readyInput,
    telemetryRedactionHarnesses: orderDrift,
  }),
  "telemetry_case_order_mismatch",
  "Native bridge API telemetry/redaction harness must reject telemetry case order drift.",
);

const sensitiveFieldAllowed = clone(telemetryRedactionHarnesses);
sensitiveFieldAllowed[1].telemetryCases[0].allowedFields = [
  ...sensitiveFieldAllowed[1].telemetryCases[0].allowedFields,
  "device_id",
];
assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarness({
    ...readyInput,
    telemetryRedactionHarnesses: sensitiveFieldAllowed,
  }),
  "telemetry_sensitive_field_present",
  "Native bridge API telemetry/redaction harness must reject sensitive allowed telemetry fields.",
);

const tokenMaterialMissing = clone(telemetryRedactionHarnesses);
tokenMaterialMissing[2].telemetryCases[0].noTokenMaterial = false;
assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarness({
    ...readyInput,
    telemetryRedactionHarnesses: tokenMaterialMissing,
  }),
  "telemetry_redaction_missing",
  "Native bridge API telemetry/redaction harness must reject missing token-material redaction.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarness({
    ...readyInput,
    sources: {
      ...sourceSnapshot,
      telemetry_redaction_sources: sourceSnapshot.telemetry_redaction_sources.replaceAll("typed_bridge_api_telemetry_redaction_harness", "typed_bridge_api_telemetry_harness"),
    },
  }),
  "telemetry_source_marker_missing",
  "Native bridge API telemetry/redaction harness source markers must stay visible.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarness({
    ...readyInput,
    sources: {
      ...sourceSnapshot,
      telemetry_redaction_sources: `${sourceSnapshot.telemetry_redaction_sources}\nfetch("/token-bootstrap")`,
    },
  }),
  "telemetry_source_forbidden_marker",
  "Native bridge API telemetry/redaction harness source must reject network clients.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiTelemetryRedactionHarness({
    ...readyInput,
    sources: {
      ...sourceSnapshot,
      current_public_server_source: `${sourceSnapshot.current_public_server_source}\ncreateDeviceLifecycleTokenBootstrapRuntimeRouter({});`,
    },
  }),
  "current_public_issuance_marker_forbidden",
  "Current public runtime must remain disabled while telemetry/redaction harness work lands.",
);

console.log("Token-bootstrap native-local-confirmation-bridge-api-telemetry-redaction-harness check passed.");
