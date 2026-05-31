#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const fixtureFile = "tests/fixtures/native-token-bootstrap-native-protocol-adapters.v1.json";
const distAdaptersModule = "dist/services/deviceLifecycleTokenBootstrapNativeProtocolAdapters.js";

const adapterModules = [
  "native/android/token-bootstrap/tokenBootstrapProtocolAdapter.mjs",
  "native/ios/token-bootstrap/tokenBootstrapProtocolAdapter.mjs",
  "native/desktop/token-bootstrap/tokenBootstrapProtocolAdapter.mjs",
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

async function loadAdapter(relativePath) {
  const modulePath = projectPath(relativePath);
  if (!fs.existsSync(modulePath)) {
    fail("Token-bootstrap native protocol adapter module is missing.", [relativePath]);
  }
  const module = await import(pathToFileURL(modulePath).href);
  if (typeof module.loadTokenBootstrapNativeProtocolAdapter !== "function") {
    fail("Token-bootstrap native protocol adapter module must export loadTokenBootstrapNativeProtocolAdapter().", [
      relativePath,
    ]);
  }
  const declaration = module.loadTokenBootstrapNativeProtocolAdapter();
  if (!declaration || declaration !== module.TOKEN_BOOTSTRAP_NATIVE_PROTOCOL_ADAPTER) {
    fail("Token-bootstrap native protocol adapter loader must return TOKEN_BOOTSTRAP_NATIVE_PROTOCOL_ADAPTER.", [
      relativePath,
    ]);
  }
  return declaration;
}

const distModulePath = projectPath(distAdaptersModule);
if (!fs.existsSync(distModulePath)) {
  fail("Token-bootstrap native-protocol-adapters check requires compiled dist output.", [
    `Missing ${distAdaptersModule}`,
    "Run npm run build before npm run check:token-bootstrap-native-protocol-adapters.",
  ]);
}

const {
  createDeviceLifecycleTokenBootstrapNativeProtocolAdaptersFixtureSet,
  createDeviceLifecycleTokenBootstrapNativeProtocolReferenceAdapters,
  evaluateDeviceLifecycleTokenBootstrapNativeProtocolAdapters,
} = await import(pathToFileURL(distModulePath).href);

const fixtureRaw = readText(fixtureFile);
const expectedFixtureRaw = `${JSON.stringify(
  createDeviceLifecycleTokenBootstrapNativeProtocolAdaptersFixtureSet(),
  null,
  2,
)}\n`;

if (fixtureRaw !== expectedFixtureRaw) {
  fail("Token-bootstrap native-protocol-adapters fixture is not canonical.", [
    `${fixtureFile} must match createDeviceLifecycleTokenBootstrapNativeProtocolAdaptersFixtureSet().`,
  ]);
}

const adapters = [];
for (const adapterModule of adapterModules) {
  adapters.push(await loadAdapter(adapterModule));
}

if (JSON.stringify(adapters) !== JSON.stringify(createDeviceLifecycleTokenBootstrapNativeProtocolReferenceAdapters())) {
  fail("Token-bootstrap native protocol adapter declarations are not canonical.", [
    "Platform adapter modules must match createDeviceLifecycleTokenBootstrapNativeProtocolReferenceAdapters().",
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
  contract_document_source: readText("docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_PROTOCOL_ADAPTERS.md"),
  operations_runbook_source: readText("docs/OPERATIONS_RUNBOOK.md"),
  verify_script_source: readText("scripts/verify.js"),
  ci_workflow_source: readText(".github/workflows/verify.yml"),
  deploy_script_source: readText("scripts/deploy.sh"),
};

const readyInput = {
  adapters,
  sources: sourceSnapshot,
  native_protocol_package_evaluation: {
    status: "native_protocol_package_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  },
};

assertStatus(
  evaluateDeviceLifecycleTokenBootstrapNativeProtocolAdapters(readyInput),
  "native_protocol_adapters_ready",
  "Token-bootstrap native protocol adapters are not ready while production remains disabled.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeProtocolAdapters({
    ...readyInput,
    adapters: adapters.filter((adapter) => adapter.platform !== "desktop"),
  }),
  "platform_missing",
  "Native protocol adapters must reject missing platform adapters.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeProtocolAdapters({
    ...readyInput,
    native_protocol_package_evaluation: {
      status: "not_ready",
      current_public_mount_state: "challenge_submit_public",
      current_issuance_mode: "disabled",
      target_future_issuance_mode: "enabled",
      issues: [{ component: "protocol-package", status: "public_issuance_enabled", detail: "test" }],
    },
  }),
  "native_protocol_package_not_ready",
  "Native protocol adapters must depend on the shared native protocol package readiness.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeProtocolAdapters({
    ...readyInput,
    adapters: adapters.map((adapter) => adapter.platform === "ios"
      ? { ...adapter, publicTokenIssuance: "enabled" }
      : adapter),
  }),
  "public_issuance_enabled",
  "Native protocol adapters must reject enabled public token issuance declarations.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeProtocolAdapters({
    ...readyInput,
    sources: {
      ...sourceSnapshot,
      current_public_server_source: `${sourceSnapshot.current_public_server_source}
        createDeviceLifecycleTokenBootstrapRuntimeRouter({});
      `,
    },
  }),
  "current_public_issuance_marker_forbidden",
  "Native protocol adapters must reject runtime issuance markers in current public server source.",
);

console.log("Token-bootstrap native-protocol-adapters check passed.");
