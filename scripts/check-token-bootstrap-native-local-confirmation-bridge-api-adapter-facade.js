#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const fixtureFile = "tests/fixtures/native-token-bootstrap-native-local-confirmation-bridge-api-adapter-facade.v1.json";
const distModule = "dist/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacade.js";

const adapterFacadeModules = [
  "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiAdapterFacade.mjs",
  "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiAdapterFacade.mjs",
  "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiAdapterFacade.mjs",
];

const adapterFacadeSourceFiles = [
  "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiAdapterFacade.mjs",
  ...adapterFacadeModules,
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

async function loadAdapterFacade(relativePath) {
  const modulePath = projectPath(relativePath);
  if (!fs.existsSync(modulePath)) {
    fail("Token-bootstrap native bridge API adapter facade module is missing.", [relativePath]);
  }
  const module = await import(pathToFileURL(modulePath).href);
  if (typeof module.loadTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacade !== "function") {
    fail("Token-bootstrap native bridge API adapter facade must export loadTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacade().", [
      relativePath,
    ]);
  }
  const declaration = module.loadTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacade();
  if (!declaration || declaration !== module.TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_ADAPTER_FACADE) {
    fail("Token-bootstrap native bridge API adapter facade loader must return TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_ADAPTER_FACADE.", [
      relativePath,
    ]);
  }
  return declaration;
}

const distModulePath = projectPath(distModule);
if (!fs.existsSync(distModulePath)) {
  fail("Token-bootstrap native-local-confirmation-bridge-api-adapter-facade check requires compiled dist output.", [
    `Missing ${distModule}`,
    "Run npm run build before npm run check:token-bootstrap-native-local-confirmation-bridge-api-adapter-facade.",
  ]);
}

for (const sourceFile of adapterFacadeSourceFiles) {
  if (!fs.existsSync(projectPath(sourceFile))) {
    fail("Token-bootstrap native bridge API adapter facade source is missing.", [sourceFile]);
  }
}

const {
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacadeFixtureSet,
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacadeReferenceDeclarations,
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacade,
} = await import(pathToFileURL(distModulePath).href);

const fixtureRaw = readText(fixtureFile);
const expectedFixtureRaw = `${JSON.stringify(
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacadeFixtureSet(),
  null,
  2,
)}\n`;

if (fixtureRaw !== expectedFixtureRaw) {
  fail("Token-bootstrap native bridge API adapter facade fixture set is not canonical.", [
    `${fixtureFile} must match createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacadeFixtureSet().`,
  ]);
}

const adapterFacades = [];
for (const adapterFacadeModule of adapterFacadeModules) {
  adapterFacades.push(await loadAdapterFacade(adapterFacadeModule));
}

if (JSON.stringify(adapterFacades) !== JSON.stringify(createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacadeReferenceDeclarations())) {
  fail("Token-bootstrap native bridge API adapter facade declarations are not canonical.", [
    "Platform bridge API adapter facade modules must match createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacadeReferenceDeclarations().",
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
  adapter_facade_sources: adapterFacadeSourceFiles.map(readText).join("\n"),
  contract_document_source: readText("docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_ADAPTER_FACADE.md"),
  operations_runbook_source: readText("docs/OPERATIONS_RUNBOOK.md"),
  verify_script_source: readText("scripts/verify.js"),
  ci_workflow_source: readText(".github/workflows/verify.yml"),
  deploy_script_source: readText("scripts/deploy.sh"),
};

const readyInput = {
  adapterFacades,
  sources: sourceSnapshot,
  native_local_confirmation_bridge_api_payload_fixtures_evaluation: {
    status: "native_local_confirmation_bridge_api_payload_fixtures_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  },
};

assertStatus(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacade(readyInput),
  "native_local_confirmation_bridge_api_adapter_facade_ready",
  "Token-bootstrap native bridge API adapter facade is not ready while production remains disabled.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacade({
    ...readyInput,
    adapterFacades: adapterFacades.filter((declaration) => declaration.platform !== "desktop"),
  }),
  "platform_missing",
  "Native bridge API adapter facade must reject missing platform declarations.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacade({
    ...readyInput,
    native_local_confirmation_bridge_api_payload_fixtures_evaluation: {
      status: "not_ready",
      current_public_mount_state: "challenge_submit_public",
      current_issuance_mode: "disabled",
      target_future_issuance_mode: "enabled",
      issues: [{ component: "bridge-api-payload-fixtures", status: "public_issuance_enabled", detail: "test" }],
    },
  }),
  "native_local_confirmation_bridge_api_payload_fixtures_not_ready",
  "Native bridge API adapter facade must depend on typed payload fixture readiness.",
);

const orderDrift = clone(adapterFacades);
orderDrift[0].callbackBindings = [
  orderDrift[0].callbackBindings[1],
  orderDrift[0].callbackBindings[0],
  ...orderDrift[0].callbackBindings.slice(2),
];
assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacade({
    ...readyInput,
    adapterFacades: orderDrift,
  }),
  "callback_binding_order_mismatch",
  "Native bridge API adapter facade must reject callback order drift.",
);

const payloadKindDrift = clone(adapterFacades);
payloadKindDrift[1].callbackBindings[0].requestPayloadKind = "wrong_request_kind";
assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacade({
    ...readyInput,
    adapterFacades: payloadKindDrift,
  }),
  "callback_payload_kind_mismatch",
  "Native bridge API adapter facade must reject payload kind drift.",
);

const submitFacadeAction = clone(adapterFacades);
submitFacadeAction[2].callbackBindings.push({
  ...submitFacadeAction[2].callbackBindings[0],
  index: 11,
  callback: "submit_signed_envelope_bridge",
  facadeMethod: "submit_signed_envelope",
});
assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacade({
    ...readyInput,
    adapterFacades: submitFacadeAction,
  }),
  "forbidden_facade_action_present",
  "Native bridge API adapter facade must reject submit-capable callbacks.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacade({
    ...readyInput,
    sources: {
      ...sourceSnapshot,
      adapter_facade_sources: sourceSnapshot.adapter_facade_sources.replaceAll("typed_bridge_api_adapter_facade", "typed_adapter_facade"),
    },
  }),
  "adapter_facade_source_marker_missing",
  "Native bridge API adapter facade source markers must stay visible.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacade({
    ...readyInput,
    sources: {
      ...sourceSnapshot,
      adapter_facade_sources: `${sourceSnapshot.adapter_facade_sources}\nfetch(\"/token-bootstrap\")`,
    },
  }),
  "adapter_facade_source_forbidden_marker",
  "Native bridge API adapter facade source must reject network clients.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiAdapterFacade({
    ...readyInput,
    sources: {
      ...sourceSnapshot,
      current_public_server_source: `${sourceSnapshot.current_public_server_source}\ncreateDeviceLifecycleTokenBootstrapRuntimeRouter({});`,
    },
  }),
  "current_public_issuance_marker_forbidden",
  "Current public runtime must remain disabled while adapter facade work lands.",
);

console.log("Token-bootstrap native-local-confirmation-bridge-api-adapter-facade check passed.");
