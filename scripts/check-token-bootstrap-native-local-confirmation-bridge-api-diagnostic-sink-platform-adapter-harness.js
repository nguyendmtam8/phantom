#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const fixtureFile = "tests/fixtures/native-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-harness.v1.json";
const distModule = "dist/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarness.js";

const platformAdapterHarnessModules = [
  "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarness.mjs",
  "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarness.mjs",
  "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarness.mjs",
];

const platformAdapterSourceFiles = [
  "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarness.mjs",
  ...platformAdapterHarnessModules,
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

async function loadPlatformAdapterHarness(relativePath) {
  const modulePath = projectPath(relativePath);
  if (!fs.existsSync(modulePath)) {
    fail("Token-bootstrap native bridge API diagnostic sink platform adapter harness module is missing.", [relativePath]);
  }
  const module = await import(pathToFileURL(modulePath).href);
  if (typeof module.loadTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarness !== "function") {
    fail("Token-bootstrap native bridge API diagnostic sink platform adapter harness must export loadTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarness().", [
      relativePath,
    ]);
  }
  const declaration = module.loadTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarness();
  if (!declaration || declaration !== module.TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_HARNESS) {
    fail("Token-bootstrap native bridge API diagnostic sink platform adapter harness loader must return TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_HARNESS.", [
      relativePath,
    ]);
  }
  return declaration;
}

const distModulePath = projectPath(distModule);
if (!fs.existsSync(distModulePath)) {
  fail("Token-bootstrap native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-harness check requires compiled dist output.", [
    `Missing ${distModule}`,
    "Run npm run build before npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-harness.",
  ]);
}

for (const sourceFile of platformAdapterSourceFiles) {
  if (!fs.existsSync(projectPath(sourceFile))) {
    fail("Token-bootstrap native bridge API diagnostic sink platform adapter harness source is missing.", [sourceFile]);
  }
}

const {
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarnessFixtureSet,
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarnessReferenceDeclarations,
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarness,
} = await import(pathToFileURL(distModulePath).href);

const fixtureRaw = readText(fixtureFile);
const expectedFixtureRaw = `${JSON.stringify(
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarnessFixtureSet(),
  null,
  2,
)}\n`;

if (fixtureRaw !== expectedFixtureRaw) {
  fail("Token-bootstrap native bridge API diagnostic sink platform adapter harness fixture set is not canonical.", [
    `${fixtureFile} must match createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarnessFixtureSet().`,
  ]);
}

const platformAdapterHarnesses = [];
for (const platformAdapterHarnessModule of platformAdapterHarnessModules) {
  platformAdapterHarnesses.push(await loadPlatformAdapterHarness(platformAdapterHarnessModule));
}

if (JSON.stringify(platformAdapterHarnesses) !== JSON.stringify(createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarnessReferenceDeclarations())) {
  fail("Token-bootstrap native bridge API diagnostic sink platform adapter harness declarations are not canonical.", [
    "Platform bridge API diagnostic sink platform adapter harness modules must match createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarnessReferenceDeclarations().",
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
  platform_adapter_sources: platformAdapterSourceFiles.map(readText).join("\n"),
  contract_document_source: readText("docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_HARNESS.md"),
  operations_runbook_source: readText("docs/OPERATIONS_RUNBOOK.md"),
  verify_script_source: readText("scripts/verify.js"),
  ci_workflow_source: readText(".github/workflows/verify.yml"),
  deploy_script_source: readText("scripts/deploy.sh"),
};

const readyInput = {
  platformAdapterHarnesses,
  sources: sourceSnapshot,
  native_local_confirmation_bridge_api_diagnostic_sink_stubs_evaluation: {
    status: "native_local_confirmation_bridge_api_diagnostic_sink_stubs_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  },
};

assertStatus(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarness(readyInput),
  "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_harness_ready",
  "Token-bootstrap native bridge API diagnostic sink platform adapter harness is not ready while production remains disabled.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarness({
    ...readyInput,
    platformAdapterHarnesses: platformAdapterHarnesses.filter((declaration) => declaration.platform !== "desktop"),
  }),
  "platform_missing",
  "Native bridge API diagnostic sink platform adapter harness must reject missing platform declarations.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarness({
    ...readyInput,
    native_local_confirmation_bridge_api_diagnostic_sink_stubs_evaluation: {
      status: "not_ready",
      current_public_mount_state: "challenge_submit_public",
      current_issuance_mode: "disabled",
      target_future_issuance_mode: "enabled",
      issues: [{ component: "bridge-api-diagnostic-sink-stubs", status: "public_issuance_enabled", detail: "test" }],
    },
  }),
  "native_local_confirmation_bridge_api_diagnostic_sink_stubs_not_ready",
  "Native bridge API diagnostic sink platform adapter harness must depend on diagnostic sink stubs readiness.",
);

const orderDrift = clone(platformAdapterHarnesses);
orderDrift[0].adapterCases = [
  orderDrift[0].adapterCases[1],
  orderDrift[0].adapterCases[0],
  ...orderDrift[0].adapterCases.slice(2),
];
assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarness({
    ...readyInput,
    platformAdapterHarnesses: orderDrift,
  }),
  "platform_adapter_case_order_mismatch",
  "Native bridge API diagnostic sink platform adapter harness must reject adapter case order drift.",
);

const networkEnabled = clone(platformAdapterHarnesses);
networkEnabled[1].adapterCases[0].networkTelemetry = "allowed";
assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarness({
    ...readyInput,
    platformAdapterHarnesses: networkEnabled,
  }),
  "platform_adapter_policy_mismatch",
  "Native bridge API diagnostic sink platform adapter harness must reject network telemetry adapters.",
);

const crashEnabled = clone(platformAdapterHarnesses);
crashEnabled[2].adapterCases[0].crashReportingAdapter = "allowed";
assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarness({
    ...readyInput,
    platformAdapterHarnesses: crashEnabled,
  }),
  "platform_adapter_policy_mismatch",
  "Native bridge API diagnostic sink platform adapter harness must reject crash-reporting adapters.",
);

const sensitiveFieldAllowed = clone(platformAdapterHarnesses);
sensitiveFieldAllowed[0].adapterCases[0].allowedFields = [
  ...sensitiveFieldAllowed[0].adapterCases[0].allowedFields,
  "device_id",
];
assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarness({
    ...readyInput,
    platformAdapterHarnesses: sensitiveFieldAllowed,
  }),
  "platform_adapter_sensitive_field_present",
  "Native bridge API diagnostic sink platform adapter harness must reject sensitive allowed fields.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarness({
    ...readyInput,
    sources: {
      ...sourceSnapshot,
      platform_adapter_sources: sourceSnapshot.platform_adapter_sources.replaceAll("typed_bridge_api_diagnostic_sink_platform_adapter_harness", "typed_bridge_diagnostic_sink_adapter"),
    },
  }),
  "platform_adapter_source_marker_missing",
  "Native bridge API diagnostic sink platform adapter harness source markers must stay visible.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarness({
    ...readyInput,
    sources: {
      ...sourceSnapshot,
      platform_adapter_sources: `${sourceSnapshot.platform_adapter_sources}\nSentry.captureException(error)`,
    },
  }),
  "platform_adapter_source_forbidden_marker",
  "Native bridge API diagnostic sink platform adapter harness source must reject debug/crash clients.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterHarness({
    ...readyInput,
    sources: {
      ...sourceSnapshot,
      current_public_server_source: `${sourceSnapshot.current_public_server_source}\ncreateDeviceLifecycleTokenBootstrapRuntimeRouter({});`,
    },
  }),
  "current_public_issuance_marker_forbidden",
  "Current public runtime must remain disabled while diagnostic sink platform adapter harness work lands.",
);

console.log("Token-bootstrap native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-harness check passed.");
