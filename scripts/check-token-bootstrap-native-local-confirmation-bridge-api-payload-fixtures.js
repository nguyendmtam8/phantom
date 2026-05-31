#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const fixtureFile = "tests/fixtures/native-token-bootstrap-native-local-confirmation-bridge-api-payload-fixtures.v1.json";
const distModule = "dist/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtures.js";

const payloadFixtureModules = [
  "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiPayloadFixtures.mjs",
  "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiPayloadFixtures.mjs",
  "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiPayloadFixtures.mjs",
];

const payloadFixtureSourceFiles = [
  "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiPayloadFixtures.mjs",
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
    fail("Token-bootstrap native bridge API payload fixture module is missing.", [relativePath]);
  }
  const module = await import(pathToFileURL(modulePath).href);
  if (typeof module.loadTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtures !== "function") {
    fail("Token-bootstrap native bridge API payload fixtures must export loadTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtures().", [
      relativePath,
    ]);
  }
  const declaration = module.loadTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtures();
  if (!declaration || declaration !== module.TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_PAYLOAD_FIXTURES) {
    fail("Token-bootstrap native bridge API payload fixture loader must return TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_PAYLOAD_FIXTURES.", [
      relativePath,
    ]);
  }
  return declaration;
}

const distModulePath = projectPath(distModule);
if (!fs.existsSync(distModulePath)) {
  fail("Token-bootstrap native-local-confirmation-bridge-api-payload-fixtures check requires compiled dist output.", [
    `Missing ${distModule}`,
    "Run npm run build before npm run check:token-bootstrap-native-local-confirmation-bridge-api-payload-fixtures.",
  ]);
}

for (const sourceFile of payloadFixtureSourceFiles) {
  if (!fs.existsSync(projectPath(sourceFile))) {
    fail("Token-bootstrap native bridge API payload fixture source is missing.", [sourceFile]);
  }
}

const {
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtureSet,
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadReferenceFixtures,
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtures,
} = await import(pathToFileURL(distModulePath).href);

const fixtureRaw = readText(fixtureFile);
const expectedFixtureRaw = `${JSON.stringify(
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtureSet(),
  null,
  2,
)}\n`;

if (fixtureRaw !== expectedFixtureRaw) {
  fail("Token-bootstrap native bridge API payload fixture set is not canonical.", [
    `${fixtureFile} must match createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtureSet().`,
  ]);
}

const payloadFixtures = [];
for (const payloadFixtureModule of payloadFixtureModules) {
  payloadFixtures.push(await loadPayloadFixtures(payloadFixtureModule));
}

if (JSON.stringify(payloadFixtures) !== JSON.stringify(createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadReferenceFixtures())) {
  fail("Token-bootstrap native bridge API payload fixture declarations are not canonical.", [
    "Platform bridge API payload fixture modules must match createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadReferenceFixtures().",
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
  contract_document_source: readText("docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_PAYLOAD_FIXTURES.md"),
  operations_runbook_source: readText("docs/OPERATIONS_RUNBOOK.md"),
  verify_script_source: readText("scripts/verify.js"),
  ci_workflow_source: readText(".github/workflows/verify.yml"),
  deploy_script_source: readText("scripts/deploy.sh"),
};

const readyInput = {
  payloadFixtures,
  sources: sourceSnapshot,
  native_local_confirmation_bridge_api_scenario_harness_evaluation: {
    status: "native_local_confirmation_bridge_api_scenario_harness_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  },
};

assertStatus(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtures(readyInput),
  "native_local_confirmation_bridge_api_payload_fixtures_ready",
  "Token-bootstrap native bridge API payload fixtures are not ready while production remains disabled.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtures({
    ...readyInput,
    payloadFixtures: payloadFixtures.filter((declaration) => declaration.platform !== "desktop"),
  }),
  "platform_missing",
  "Native bridge API payload fixtures must reject missing platform declarations.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtures({
    ...readyInput,
    native_local_confirmation_bridge_api_scenario_harness_evaluation: {
      status: "not_ready",
      current_public_mount_state: "challenge_submit_public",
      current_issuance_mode: "disabled",
      target_future_issuance_mode: "enabled",
      issues: [{ component: "bridge-api-scenario-harness", status: "public_issuance_enabled", detail: "test" }],
    },
  }),
  "native_local_confirmation_bridge_api_scenario_harness_not_ready",
  "Native bridge API payload fixtures must depend on scenario harness readiness.",
);

const payloadOrderDrift = clone(payloadFixtures);
payloadOrderDrift[0].payloadTrace = [
  payloadOrderDrift[0].payloadTrace[1],
  payloadOrderDrift[0].payloadTrace[0],
  ...payloadOrderDrift[0].payloadTrace.slice(2),
];
assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtures({
    ...readyInput,
    payloadFixtures: payloadOrderDrift,
  }),
  "payload_trace_order_mismatch",
  "Native bridge API payload fixtures must reject payload trace order drift.",
);

const sensitiveLeak = clone(payloadFixtures);
sensitiveLeak[2].payloadTrace[8].response.canonical.plaintext_lifecycle_token = "forbidden";
assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtures({
    ...readyInput,
    payloadFixtures: sensitiveLeak,
  }),
  "sensitive_payload_field_present",
  "Native bridge API payload fixtures must reject plaintext lifecycle token fields.",
);

const forbiddenCallback = clone(payloadFixtures);
forbiddenCallback[0].payloadTrace = [
  ...forbiddenCallback[0].payloadTrace,
  {
    index: 11,
    callback: "submit_signed_envelope_bridge",
    phase: "forbidden_submit",
    request: forbiddenCallback[0].payloadTrace[0].request,
    response: forbiddenCallback[0].payloadTrace[0].response,
    localOnly: false,
    sensitiveFieldsAbsent: forbiddenCallback[0].payloadTrace[0].sensitiveFieldsAbsent,
  },
];
assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtures({
    ...readyInput,
    payloadFixtures: forbiddenCallback,
  }),
  "forbidden_payload_action_present",
  "Native bridge API payload fixtures must reject submit callbacks.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtures({
    ...readyInput,
    sources: {
      ...sourceSnapshot,
      payload_fixture_sources: `${sourceSnapshot.payload_fixture_sources}
        writeFileSync("token.txt", "secret")
      `,
    },
  }),
  "payload_source_forbidden_marker",
  "Native bridge API payload fixture source must reject persistent writes.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiPayloadFixtures({
    ...readyInput,
    sources: {
      ...sourceSnapshot,
      current_public_server_source: `${sourceSnapshot.current_public_server_source}
        createDeviceLifecycleTokenBootstrapRuntimeRouter({});
      `,
    },
  }),
  "current_public_issuance_marker_forbidden",
  "Native bridge API payload fixtures must reject runtime issuance markers in current public server source.",
);

console.log("Token-bootstrap native-local-confirmation-bridge-api-payload-fixtures check passed.");
