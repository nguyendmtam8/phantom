#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const fixtureFile = "tests/fixtures/native-token-bootstrap-native-local-confirmation-bridge-api-scenario-harness.v1.json";
const distModule = "dist/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarness.js";

const scenarioHarnessModules = [
  "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiScenarioHarness.mjs",
  "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiScenarioHarness.mjs",
  "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiScenarioHarness.mjs",
];

const scenarioHarnessSourceFiles = [
  "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiScenarioHarness.mjs",
  ...scenarioHarnessModules,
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

async function loadScenarioHarness(relativePath) {
  const modulePath = projectPath(relativePath);
  if (!fs.existsSync(modulePath)) {
    fail("Token-bootstrap native local-confirmation bridge API scenario harness module is missing.", [relativePath]);
  }
  const module = await import(pathToFileURL(modulePath).href);
  if (typeof module.loadTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarness !== "function") {
    fail("Token-bootstrap native local-confirmation bridge API scenario harness must export loadTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarness().", [
      relativePath,
    ]);
  }
  const declaration = module.loadTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarness();
  if (!declaration || declaration !== module.TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_SCENARIO_HARNESS) {
    fail("Token-bootstrap native local-confirmation bridge API scenario harness loader must return TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_SCENARIO_HARNESS.", [
      relativePath,
    ]);
  }
  return declaration;
}

const distModulePath = projectPath(distModule);
if (!fs.existsSync(distModulePath)) {
  fail("Token-bootstrap native-local-confirmation-bridge-api-scenario-harness check requires compiled dist output.", [
    `Missing ${distModule}`,
    "Run npm run build before npm run check:token-bootstrap-native-local-confirmation-bridge-api-scenario-harness.",
  ]);
}

for (const sourceFile of scenarioHarnessSourceFiles) {
  if (!fs.existsSync(projectPath(sourceFile))) {
    fail("Token-bootstrap native local-confirmation bridge API scenario harness source is missing.", [sourceFile]);
  }
}

const {
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarnessFixtureSet,
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioReferenceHarnesses,
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarness,
} = await import(pathToFileURL(distModulePath).href);

const fixtureRaw = readText(fixtureFile);
const expectedFixtureRaw = `${JSON.stringify(
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarnessFixtureSet(),
  null,
  2,
)}\n`;

if (fixtureRaw !== expectedFixtureRaw) {
  fail("Token-bootstrap native local-confirmation bridge API scenario harness fixture is not canonical.", [
    `${fixtureFile} must match createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarnessFixtureSet().`,
  ]);
}

const harnesses = [];
for (const harnessModule of scenarioHarnessModules) {
  harnesses.push(await loadScenarioHarness(harnessModule));
}

if (JSON.stringify(harnesses) !== JSON.stringify(createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioReferenceHarnesses())) {
  fail("Token-bootstrap native local-confirmation bridge API scenario harness declarations are not canonical.", [
    "Platform bridge API scenario harness modules must match createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioReferenceHarnesses().",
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
  scenario_harness_sources: scenarioHarnessSourceFiles.map(readText).join("\n"),
  contract_document_source: readText("docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_SCENARIO_HARNESS.md"),
  operations_runbook_source: readText("docs/OPERATIONS_RUNBOOK.md"),
  verify_script_source: readText("scripts/verify.js"),
  ci_workflow_source: readText(".github/workflows/verify.yml"),
  deploy_script_source: readText("scripts/deploy.sh"),
};

const readyInput = {
  harnesses,
  sources: sourceSnapshot,
  native_local_confirmation_bridge_api_stubs_evaluation: {
    status: "native_local_confirmation_bridge_api_stubs_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  },
};

assertStatus(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarness(readyInput),
  "native_local_confirmation_bridge_api_scenario_harness_ready",
  "Token-bootstrap native local-confirmation bridge API scenario harness is not ready while production remains disabled.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarness({
    ...readyInput,
    harnesses: harnesses.filter((harness) => harness.platform !== "ios"),
  }),
  "platform_missing",
  "Native local-confirmation bridge API scenario harness must reject missing platform harnesses.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarness({
    ...readyInput,
    native_local_confirmation_bridge_api_stubs_evaluation: {
      status: "not_ready",
      current_public_mount_state: "challenge_submit_public",
      current_issuance_mode: "disabled",
      target_future_issuance_mode: "enabled",
      issues: [{ component: "bridge-api-stubs", status: "public_issuance_enabled", detail: "test" }],
    },
  }),
  "native_local_confirmation_bridge_api_stubs_not_ready",
  "Native local-confirmation bridge API scenario harness must depend on bridge API stub readiness.",
);

const stubDrift = clone(harnesses);
stubDrift[0].bridgeApiStub.kind = "wrong-kind";
assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarness({
    ...readyInput,
    harnesses: stubDrift,
  }),
  "bridge_api_stub_mismatch",
  "Native local-confirmation bridge API scenario harness must reject bridge API stub drift.",
);

const traceDrift = clone(harnesses);
traceDrift[1].callbackTrace = [
  traceDrift[1].callbackTrace[1],
  traceDrift[1].callbackTrace[0],
  ...traceDrift[1].callbackTrace.slice(2),
];
assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarness({
    ...readyInput,
    harnesses: traceDrift,
  }),
  "callback_trace_order_mismatch",
  "Native local-confirmation bridge API scenario harness must reject callback trace order drift.",
);

const forbiddenCallback = clone(harnesses);
forbiddenCallback[0].callbackTrace = [
  ...forbiddenCallback[0].callbackTrace,
  {
    index: 11,
    callback: "submit_signed_envelope_bridge",
    phase: "forbidden_submit",
    outcome: "forbidden",
    localOnly: false,
  },
];
assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarness({
    ...readyInput,
    harnesses: forbiddenCallback,
  }),
  "forbidden_bridge_callback_present",
  "Native local-confirmation bridge API scenario harness must reject submit callbacks.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarness({
    ...readyInput,
    sources: {
      ...sourceSnapshot,
      scenario_harness_sources: `${sourceSnapshot.scenario_harness_sources}
        fetch("/token-bootstrap")
      `,
    },
  }),
  "scenario_source_forbidden_marker",
  "Native local-confirmation bridge API scenario harness source must reject network clients.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiScenarioHarness({
    ...readyInput,
    sources: {
      ...sourceSnapshot,
      current_public_server_source: `${sourceSnapshot.current_public_server_source}
        createDeviceLifecycleTokenBootstrapRuntimeRouter({});
      `,
    },
  }),
  "current_public_issuance_marker_forbidden",
  "Native local-confirmation bridge API scenario harness must reject runtime issuance markers in current public server source.",
);

console.log("Token-bootstrap native-local-confirmation-bridge-api-scenario-harness check passed.");
