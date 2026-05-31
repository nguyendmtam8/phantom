#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const fixtureFile = "tests/fixtures/native-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-expiry-harness.v1.json";
const distModule = "dist/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness.js";

const ttlCleanupExpiryHarnessModules = [
  "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness.mjs",
  "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness.mjs",
  "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness.mjs",
];

const ttlCleanupExpiryHarnessSourceFiles = [
  "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness.mjs",
  ...ttlCleanupExpiryHarnessModules,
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

async function loadRetentionTtlCleanupExpiryHarness(relativePath) {
  const modulePath = projectPath(relativePath);
  if (!fs.existsSync(modulePath)) {
    fail("Token-bootstrap native bridge API diagnostic sink platform adapter payload retention TTL cleanup/expiry module is missing.", [relativePath]);
  }
  const module = await import(pathToFileURL(modulePath).href);
  if (typeof module.loadTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness !== "function") {
    fail("Token-bootstrap native bridge API diagnostic sink platform adapter payload retention TTL cleanup/expiry harness must export loadTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness().", [
      relativePath,
    ]);
  }
  const declaration = module.loadTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness();
  if (!declaration || declaration !== module.TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_EXPIRY_HARNESS) {
    fail("Token-bootstrap native bridge API diagnostic sink platform adapter payload retention TTL cleanup/expiry loader must return TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_EXPIRY_HARNESS.", [
      relativePath,
    ]);
  }
  return declaration;
}

const distModulePath = projectPath(distModule);
if (!fs.existsSync(distModulePath)) {
  fail("Token-bootstrap native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-expiry-harness check requires compiled dist output.", [
    `Missing ${distModule}`,
    "Run npm run build before npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-expiry-harness.",
  ]);
}

for (const sourceFile of ttlCleanupExpiryHarnessSourceFiles) {
  if (!fs.existsSync(projectPath(sourceFile))) {
    fail("Token-bootstrap native bridge API diagnostic sink platform adapter payload retention TTL cleanup/expiry source is missing.", [sourceFile]);
  }
}

const {
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarnessFixtureSet,
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarnessReferenceDeclarations,
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness,
} = await import(pathToFileURL(distModulePath).href);

const fixtureRaw = readText(fixtureFile);
const expectedFixtureRaw = `${JSON.stringify(
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarnessFixtureSet(),
  null,
  2,
)}\n`;

if (fixtureRaw !== expectedFixtureRaw) {
  fail("Token-bootstrap native bridge API diagnostic sink platform adapter payload retention TTL cleanup/expiry fixture set is not canonical.", [
    `${fixtureFile} must match createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarnessFixtureSet().`,
  ]);
}

const ttlCleanupExpiryHarnesses = [];
for (const ttlCleanupExpiryHarnessModule of ttlCleanupExpiryHarnessModules) {
  ttlCleanupExpiryHarnesses.push(await loadRetentionTtlCleanupExpiryHarness(ttlCleanupExpiryHarnessModule));
}

if (JSON.stringify(ttlCleanupExpiryHarnesses) !== JSON.stringify(createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarnessReferenceDeclarations())) {
  fail("Token-bootstrap native bridge API diagnostic sink platform adapter payload retention TTL cleanup/expiry declarations are not canonical.", [
    "Platform retention TTL cleanup/expiry modules must match createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarnessReferenceDeclarations().",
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
  retention_ttl_cleanup_expiry_sources: ttlCleanupExpiryHarnessSourceFiles.map(readText).join("\n"),
  contract_document_source: readText("docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_EXPIRY_HARNESS.md"),
  operations_runbook_source: readText("docs/OPERATIONS_RUNBOOK.md"),
  verify_script_source: readText("scripts/verify.js"),
  ci_workflow_source: readText(".github/workflows/verify.yml"),
  deploy_script_source: readText("scripts/deploy.sh"),
};

const readyInput = {
  retentionTtlCleanupExpiryHarnesses: ttlCleanupExpiryHarnesses,
  sources: sourceSnapshot,
  native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_replay_overflow_harness_evaluation: {
    status: "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_replay_overflow_harness_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  },
};

assertStatus(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness(readyInput),
  "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_expiry_harness_ready",
  "Token-bootstrap native bridge API diagnostic sink platform adapter payload retention TTL cleanup/expiry harness is not ready while production remains disabled.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness({
    ...readyInput,
    retentionTtlCleanupExpiryHarnesses: ttlCleanupExpiryHarnesses.filter((declaration) => declaration.platform !== "desktop"),
  }),
  "platform_missing",
  "Diagnostic sink platform adapter payload retention TTL cleanup/expiry harness must reject missing platform declarations.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness({
    ...readyInput,
    native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_replay_overflow_harness_evaluation: {
      status: "not_ready",
      current_public_mount_state: "challenge_submit_public",
      current_issuance_mode: "disabled",
      target_future_issuance_mode: "enabled",
      issues: [{ component: "bridge-api-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness", status: "public_issuance_enabled", detail: "test" }],
    },
  }),
  "retention_replay_overflow_harness_not_ready",
  "Diagnostic sink platform adapter payload retention TTL cleanup/expiry harness must depend on retention replay/overflow readiness.",
);

const cleanupOrderDrift = clone(ttlCleanupExpiryHarnesses);
cleanupOrderDrift[0].ttlCleanupExpiryCases = [
  cleanupOrderDrift[0].ttlCleanupExpiryCases[1],
  cleanupOrderDrift[0].ttlCleanupExpiryCases[0],
  ...cleanupOrderDrift[0].ttlCleanupExpiryCases.slice(2),
];
assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness({
    ...readyInput,
    retentionTtlCleanupExpiryHarnesses: cleanupOrderDrift,
  }),
  "cleanup_case_order_mismatch",
  "Diagnostic sink platform adapter payload retention TTL cleanup/expiry harness must reject cleanup case order drift.",
);

const cleanupBeforeTtl = clone(ttlCleanupExpiryHarnesses);
cleanupBeforeTtl[1].ttlCleanupExpiryCases[0].cleanupAfterTtlOnly = false;
assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness({
    ...readyInput,
    retentionTtlCleanupExpiryHarnesses: cleanupBeforeTtl,
  }),
  "cleanup_case_policy_mismatch",
  "Diagnostic sink platform adapter payload retention TTL cleanup/expiry harness must reject cleanup before TTL expiry.",
);

const expiredPayloadReplay = clone(ttlCleanupExpiryHarnesses);
expiredPayloadReplay[2].ttlCleanupExpiryCases[0].noExpiredPayloadReplay = false;
assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness({
    ...readyInput,
    retentionTtlCleanupExpiryHarnesses: expiredPayloadReplay,
  }),
  "cleanup_case_policy_mismatch",
  "Diagnostic sink platform adapter payload retention TTL cleanup/expiry harness must reject expired payload replay.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness({
    ...readyInput,
    sources: {
      ...sourceSnapshot,
      retention_ttl_cleanup_expiry_sources: sourceSnapshot.retention_ttl_cleanup_expiry_sources.replaceAll(
        "typed_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_expiry_harness",
        "typed_bridge_api_diagnostic_sink_platform_adapter_payload_retention_replay",
      ),
    },
  }),
  "ttl_cleanup_expiry_source_marker_missing",
  "Diagnostic sink platform adapter payload retention TTL cleanup/expiry source markers must stay visible.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness({
    ...readyInput,
    sources: {
      ...sourceSnapshot,
      retention_ttl_cleanup_expiry_sources: `${sourceSnapshot.retention_ttl_cleanup_expiry_sources}
        timerHandle: "forbidden"
      `,
    },
  }),
  "ttl_cleanup_expiry_source_forbidden_marker",
  "Diagnostic sink platform adapter payload retention TTL cleanup/expiry source must reject timer handles.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness({
    ...readyInput,
    sources: {
      ...sourceSnapshot,
      current_public_server_source: `${sourceSnapshot.current_public_server_source}
        createDeviceLifecycleTokenBootstrapRuntimeRouter({});
      `,
    },
  }),
  "current_public_issuance_marker_forbidden",
  "Current public runtime must remain disabled while payload retention TTL cleanup/expiry harness work lands.",
);

console.log("Token-bootstrap native bridge API diagnostic sink platform adapter payload retention TTL cleanup/expiry harness check passed.");
