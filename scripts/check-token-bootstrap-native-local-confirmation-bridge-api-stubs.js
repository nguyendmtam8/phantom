#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const fixtureFile = "tests/fixtures/native-token-bootstrap-native-local-confirmation-bridge-api-stubs.v1.json";
const distModule = "dist/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiStubs.js";

const nativeStubSourceFiles = [
  "native/android/token-bootstrap/NativeLocalConfirmationBridgeAdapter.kt",
  "native/ios/token-bootstrap/NativeLocalConfirmationBridgeAdapter.swift",
  "native/desktop/token-bootstrap/NativeLocalConfirmationBridgeAdapter.ts",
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
      issue.surface,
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

const distModulePath = projectPath(distModule);
if (!fs.existsSync(distModulePath)) {
  fail("Token-bootstrap native-local-confirmation-bridge-api-stubs check requires compiled dist output.", [
    `Missing ${distModule}`,
    "Run npm run build before npm run check:token-bootstrap-native-local-confirmation-bridge-api-stubs.",
  ]);
}

for (const sourceFile of nativeStubSourceFiles) {
  if (!fs.existsSync(projectPath(sourceFile))) {
    fail("Token-bootstrap native local-confirmation bridge API stub source is missing.", [sourceFile]);
  }
}

const {
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReferenceStubs,
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiStubsFixtureSet,
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiStubs,
} = await import(pathToFileURL(distModulePath).href);

const fixtureRaw = readText(fixtureFile);
const expectedFixtureRaw = `${JSON.stringify(
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiStubsFixtureSet(),
  null,
  2,
)}\n`;

if (fixtureRaw !== expectedFixtureRaw) {
  fail("Token-bootstrap native local-confirmation bridge API stubs fixture is not canonical.", [
    `${fixtureFile} must match createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiStubsFixtureSet().`,
  ]);
}

const stubs = createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiReferenceStubs();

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
  bridge_api_stub_sources: nativeStubSourceFiles.map(readText).join("\n"),
  contract_document_source: readText("docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_STUBS.md"),
  operations_runbook_source: readText("docs/OPERATIONS_RUNBOOK.md"),
  verify_script_source: readText("scripts/verify.js"),
  ci_workflow_source: readText(".github/workflows/verify.yml"),
  deploy_script_source: readText("scripts/deploy.sh"),
};

const readyInput = {
  stubs,
  sources: sourceSnapshot,
  native_local_confirmation_bridge_adapters_evaluation: {
    status: "native_local_confirmation_bridge_adapters_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  },
};

assertStatus(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiStubs(readyInput),
  "native_local_confirmation_bridge_api_stubs_ready",
  "Token-bootstrap native local-confirmation bridge API stubs are not ready while production remains disabled.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiStubs({
    ...readyInput,
    stubs: stubs.filter((stub) => stub.platform !== "ios"),
  }),
  "platform_missing",
  "Native local-confirmation bridge API stubs must reject missing platform stubs.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiStubs({
    ...readyInput,
    native_local_confirmation_bridge_adapters_evaluation: {
      status: "not_ready",
      current_public_mount_state: "challenge_submit_public",
      current_issuance_mode: "disabled",
      target_future_issuance_mode: "enabled",
      issues: [{ component: "bridge-adapters", status: "public_issuance_enabled", detail: "test" }],
    },
  }),
  "native_local_confirmation_bridge_adapters_not_ready",
  "Native local-confirmation bridge API stubs must depend on bridge adapter readiness.",
);

const bridgeAdapterDrift = clone(stubs);
bridgeAdapterDrift[0].bridgeAdapter.kind = "wrong-kind";
assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiStubs({
    ...readyInput,
    stubs: bridgeAdapterDrift,
  }),
  "bridge_adapter_mismatch",
  "Native local-confirmation bridge API stubs must reject bridge adapter contract drift.",
);

const forbiddenCallback = clone(stubs);
forbiddenCallback[0].bridgeCallbacks = [
  ...forbiddenCallback[0].bridgeCallbacks,
  "submit_signed_envelope_bridge",
];
assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiStubs({
    ...readyInput,
    stubs: forbiddenCallback,
  }),
  "forbidden_bridge_callback_present",
  "Native local-confirmation bridge API stubs must reject submit bridge callbacks.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiStubs({
    ...readyInput,
    sources: {
      ...sourceSnapshot,
      bridge_api_stub_sources: `${sourceSnapshot.bridge_api_stub_sources}
        fetch("/token-bootstrap")
      `,
    },
  }),
  "bridge_api_stub_forbidden_marker",
  "Native local-confirmation bridge API stub source must reject network clients.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiStubs({
    ...readyInput,
    sources: {
      ...sourceSnapshot,
      current_public_server_source: `${sourceSnapshot.current_public_server_source}
        createDeviceLifecycleTokenBootstrapRuntimeRouter({});
      `,
    },
  }),
  "current_public_issuance_marker_forbidden",
  "Native local-confirmation bridge API stubs must reject runtime issuance markers in current public server source.",
);

console.log("Token-bootstrap native-local-confirmation-bridge-api-stubs check passed.");
