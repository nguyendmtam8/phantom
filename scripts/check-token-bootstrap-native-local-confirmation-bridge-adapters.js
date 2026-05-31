#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const fixtureFile = "tests/fixtures/native-token-bootstrap-native-local-confirmation-bridge-adapters.v1.json";
const distModule = "dist/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdapters.js";

const bridgeAdapterModules = [
  "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeAdapter.mjs",
  "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeAdapter.mjs",
  "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeAdapter.mjs",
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

async function loadBridgeAdapter(relativePath) {
  const modulePath = projectPath(relativePath);
  if (!fs.existsSync(modulePath)) {
    fail("Token-bootstrap native local-confirmation bridge adapter module is missing.", [relativePath]);
  }
  const module = await import(pathToFileURL(modulePath).href);
  if (typeof module.loadTokenBootstrapNativeLocalConfirmationBridgeAdapter !== "function") {
    fail("Token-bootstrap native local-confirmation bridge adapter must export loadTokenBootstrapNativeLocalConfirmationBridgeAdapter().", [
      relativePath,
    ]);
  }
  const declaration = module.loadTokenBootstrapNativeLocalConfirmationBridgeAdapter();
  if (!declaration || declaration !== module.TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_ADAPTER) {
    fail("Token-bootstrap native local-confirmation bridge adapter loader must return TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_ADAPTER.", [
      relativePath,
    ]);
  }
  return declaration;
}

const distModulePath = projectPath(distModule);
if (!fs.existsSync(distModulePath)) {
  fail("Token-bootstrap native-local-confirmation-bridge-adapters check requires compiled dist output.", [
    `Missing ${distModule}`,
    "Run npm run build before npm run check:token-bootstrap-native-local-confirmation-bridge-adapters.",
  ]);
}

const {
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdaptersFixtureSet,
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeReferenceAdapters,
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdapters,
} = await import(pathToFileURL(distModulePath).href);

const fixtureRaw = readText(fixtureFile);
const expectedFixtureRaw = `${JSON.stringify(
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdaptersFixtureSet(),
  null,
  2,
)}\n`;

if (fixtureRaw !== expectedFixtureRaw) {
  fail("Token-bootstrap native local-confirmation bridge adapters fixture is not canonical.", [
    `${fixtureFile} must match createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdaptersFixtureSet().`,
  ]);
}

const adapters = [];
for (const adapterModule of bridgeAdapterModules) {
  adapters.push(await loadBridgeAdapter(adapterModule));
}

if (JSON.stringify(adapters) !== JSON.stringify(createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeReferenceAdapters())) {
  fail("Token-bootstrap native local-confirmation bridge adapter declarations are not canonical.", [
    "Platform bridge adapter modules must match createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeReferenceAdapters().",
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
  bridge_adapter_sources: bridgeAdapterModules.map(readText).join("\n"),
  contract_document_source: readText("docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_ADAPTERS.md"),
  operations_runbook_source: readText("docs/OPERATIONS_RUNBOOK.md"),
  verify_script_source: readText("scripts/verify.js"),
  ci_workflow_source: readText(".github/workflows/verify.yml"),
  deploy_script_source: readText("scripts/deploy.sh"),
};

const readyInput = {
  adapters,
  sources: sourceSnapshot,
  native_local_confirmation_runtime_package_evaluation: {
    status: "native_local_confirmation_runtime_package_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  },
};

assertStatus(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdapters(readyInput),
  "native_local_confirmation_bridge_adapters_ready",
  "Token-bootstrap native local-confirmation bridge adapters are not ready while production remains disabled.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdapters({
    ...readyInput,
    adapters: adapters.filter((adapter) => adapter.platform !== "desktop"),
  }),
  "platform_missing",
  "Native local-confirmation bridge adapters must reject missing platform adapters.",
);

const runtimeDrift = clone(adapters);
runtimeDrift[0].runtimePackage.kind = "wrong-kind";
assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdapters({
    ...readyInput,
    adapters: runtimeDrift,
  }),
  "runtime_package_mismatch",
  "Native local-confirmation bridge adapters must reject runtime package drift.",
);

const forbiddenCallback = clone(adapters);
forbiddenCallback[0].bridgeCallbacks = [
  ...forbiddenCallback[0].bridgeCallbacks,
  "submit_signed_envelope_bridge",
];
assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdapters({
    ...readyInput,
    adapters: forbiddenCallback,
  }),
  "forbidden_bridge_callback_present",
  "Native local-confirmation bridge adapters must reject submit bridge callbacks.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdapters({
    ...readyInput,
    native_local_confirmation_runtime_package_evaluation: {
      status: "not_ready",
      current_public_mount_state: "challenge_submit_public",
      current_issuance_mode: "disabled",
      target_future_issuance_mode: "enabled",
      issues: [{ component: "runtime-package", status: "public_issuance_enabled", detail: "test" }],
    },
  }),
  "native_local_confirmation_runtime_package_not_ready",
  "Native local-confirmation bridge adapters must depend on runtime package readiness.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdapters({
    ...readyInput,
    sources: {
      ...sourceSnapshot,
      bridge_adapter_sources: `${sourceSnapshot.bridge_adapter_sources}
        fetch("/token-bootstrap")
      `,
    },
  }),
  "bridge_adapter_forbidden_marker",
  "Native local-confirmation bridge adapter source must reject network clients.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeAdapters({
    ...readyInput,
    sources: {
      ...sourceSnapshot,
      current_public_server_source: `${sourceSnapshot.current_public_server_source}
        createDeviceLifecycleTokenBootstrapRuntimeRouter({});
      `,
    },
  }),
  "current_public_issuance_marker_forbidden",
  "Native local-confirmation bridge adapters must reject runtime issuance markers in current public server source.",
);

console.log("Token-bootstrap native-local-confirmation-bridge-adapters check passed.");
