#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const fixtureFile = "tests/fixtures/native-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-retry-harness.v1.json";
const distModule = "dist/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness.js";

const ttlCleanupRecoveryRetryHarnessModules = [
  "native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness.mjs",
  "native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness.mjs",
  "native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness.mjs",
];

const ttlCleanupRecoveryRetryHarnessSourceFiles = [
  "native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness.mjs",
  ...ttlCleanupRecoveryRetryHarnessModules,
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

async function loadRetentionTtlCleanupRecoveryRetryHarness(relativePath) {
  const modulePath = projectPath(relativePath);
  if (!fs.existsSync(modulePath)) {
    fail("Token-bootstrap native bridge API diagnostic sink platform adapter payload retention TTL cleanup recovery/retry module is missing.", [relativePath]);
  }
  const module = await import(pathToFileURL(modulePath).href);
  if (typeof module.loadTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness !== "function") {
    fail("Token-bootstrap native bridge API diagnostic sink platform adapter payload retention TTL cleanup recovery/retry harness must export loadTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness().", [
      relativePath,
    ]);
  }
  const declaration = module.loadTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness();
  if (!declaration || declaration !== module.TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_RETRY_HARNESS) {
    fail("Token-bootstrap native bridge API diagnostic sink platform adapter payload retention TTL cleanup recovery/retry loader must return TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_RETRY_HARNESS.", [
      relativePath,
    ]);
  }
  return declaration;
}

const distModulePath = projectPath(distModule);
if (!fs.existsSync(distModulePath)) {
  fail("Token-bootstrap native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-retry-harness check requires compiled dist output.", [
    `Missing ${distModule}`,
    "Run npm run build before npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-retry-harness.",
  ]);
}

for (const sourceFile of ttlCleanupRecoveryRetryHarnessSourceFiles) {
  if (!fs.existsSync(projectPath(sourceFile))) {
    fail("Token-bootstrap native bridge API diagnostic sink platform adapter payload retention TTL cleanup recovery/retry source is missing.", [sourceFile]);
  }
}

const {
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarnessFixtureSet,
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarnessReferenceDeclarations,
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness,
} = await import(pathToFileURL(distModulePath).href);

const fixtureRaw = readText(fixtureFile);
const expectedFixtureRaw = `${JSON.stringify(
  createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarnessFixtureSet(),
  null,
  2,
)}\n`;

if (fixtureRaw !== expectedFixtureRaw) {
  fail("Token-bootstrap native bridge API diagnostic sink platform adapter payload retention TTL cleanup recovery/retry fixture set is not canonical.", [
    `${fixtureFile} must match createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarnessFixtureSet().`,
  ]);
}

const ttlCleanupRecoveryRetryHarnesses = [];
for (const ttlCleanupRecoveryRetryHarnessModule of ttlCleanupRecoveryRetryHarnessModules) {
  ttlCleanupRecoveryRetryHarnesses.push(await loadRetentionTtlCleanupRecoveryRetryHarness(ttlCleanupRecoveryRetryHarnessModule));
}

if (JSON.stringify(ttlCleanupRecoveryRetryHarnesses) !== JSON.stringify(createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarnessReferenceDeclarations())) {
  fail("Token-bootstrap native bridge API diagnostic sink platform adapter payload retention TTL cleanup recovery/retry declarations are not canonical.", [
    "Platform retention TTL cleanup recovery/retry modules must match createDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarnessReferenceDeclarations().",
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
  retention_ttl_cleanup_recovery_retry_sources: ttlCleanupRecoveryRetryHarnessSourceFiles.map(readText).join("\n"),
  contract_document_source: readText("docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_RETRY_HARNESS.md"),
  operations_runbook_source: readText("docs/OPERATIONS_RUNBOOK.md"),
  verify_script_source: readText("scripts/verify.js"),
  ci_workflow_source: readText(".github/workflows/verify.yml"),
  deploy_script_source: readText("scripts/deploy.sh"),
};

const readyInput = {
  retentionTtlCleanupRecoveryRetryHarnesses: ttlCleanupRecoveryRetryHarnesses,
  sources: sourceSnapshot,
  native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_failure_rollback_harness_evaluation: {
    status: "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_failure_rollback_harness_ready",
    current_public_mount_state: "challenge_submit_public",
    current_issuance_mode: "disabled",
    target_future_issuance_mode: "enabled",
    issues: [],
  },
};

assertStatus(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness(readyInput),
  "native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_retry_harness_ready",
  "Token-bootstrap native bridge API diagnostic sink platform adapter payload retention TTL cleanup recovery/retry harness is not ready while production remains disabled.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness({
    ...readyInput,
    retentionTtlCleanupRecoveryRetryHarnesses: ttlCleanupRecoveryRetryHarnesses.filter((declaration) => declaration.platform !== "desktop"),
  }),
  "platform_missing",
  "Diagnostic sink platform adapter payload retention TTL cleanup recovery/retry harness must reject missing platform declarations.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness({
    ...readyInput,
    native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_failure_rollback_harness_evaluation: {
      status: "not_ready",
      current_public_mount_state: "challenge_submit_public",
      current_issuance_mode: "disabled",
      target_future_issuance_mode: "enabled",
      issues: [{ component: "bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-failure-rollback-harness", status: "public_issuance_enabled", detail: "test" }],
    },
  }),
  "ttl_cleanup_failure_rollback_harness_not_ready",
  "Diagnostic sink platform adapter payload retention TTL cleanup recovery/retry harness must depend on TTL cleanup failure/rollback readiness.",
);

const cleanupOrderDrift = clone(ttlCleanupRecoveryRetryHarnesses);
cleanupOrderDrift[0].ttlCleanupRecoveryRetryCases = [
  cleanupOrderDrift[0].ttlCleanupRecoveryRetryCases[1],
  cleanupOrderDrift[0].ttlCleanupRecoveryRetryCases[0],
  ...cleanupOrderDrift[0].ttlCleanupRecoveryRetryCases.slice(2),
];
assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness({
    ...readyInput,
    retentionTtlCleanupRecoveryRetryHarnesses: cleanupOrderDrift,
  }),
  "failure_case_order_mismatch",
  "Diagnostic sink platform adapter payload retention TTL cleanup recovery/retry harness must reject cleanup case order drift.",
);

const expiredPayloadRestore = clone(ttlCleanupRecoveryRetryHarnesses);
expiredPayloadRestore[1].ttlCleanupRecoveryRetryCases[0].expiredPayloadNotRestored = false;
assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness({
    ...readyInput,
    retentionTtlCleanupRecoveryRetryHarnesses: expiredPayloadRestore,
  }),
  "failure_policy_mismatch",
  "Diagnostic sink platform adapter payload retention TTL cleanup recovery/retry harness must reject expired payload restore.",
);

const expiredPayloadReplay = clone(ttlCleanupRecoveryRetryHarnesses);
expiredPayloadReplay[2].ttlCleanupRecoveryRetryCases[0].noExpiredPayloadReplay = false;
assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness({
    ...readyInput,
    retentionTtlCleanupRecoveryRetryHarnesses: expiredPayloadReplay,
  }),
  "failure_policy_mismatch",
  "Diagnostic sink platform adapter payload retention TTL cleanup recovery/retry harness must reject expired payload replay.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness({
    ...readyInput,
    sources: {
      ...sourceSnapshot,
      retention_ttl_cleanup_recovery_retry_sources: sourceSnapshot.retention_ttl_cleanup_recovery_retry_sources.replaceAll(
        "typed_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_retry_harness",
        "typed_bridge_api_diagnostic_sink_platform_adapter_payload_retention_replay",
      ),
    },
  }),
  "failure_source_marker_missing",
  "Diagnostic sink platform adapter payload retention TTL cleanup recovery/retry source markers must stay visible.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness({
    ...readyInput,
    sources: {
      ...sourceSnapshot,
      retention_ttl_cleanup_recovery_retry_sources: `${sourceSnapshot.retention_ttl_cleanup_recovery_retry_sources}
        timerHandle: "forbidden"
      `,
    },
  }),
  "failure_source_forbidden_marker",
  "Diagnostic sink platform adapter payload retention TTL cleanup recovery/retry source must reject timer handles.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness({
    ...readyInput,
    sources: {
      ...sourceSnapshot,
      current_public_server_source: `${sourceSnapshot.current_public_server_source}
        createDeviceLifecycleTokenBootstrapRuntimeRouter({});
      `,
    },
  }),
  "current_public_issuance_marker_forbidden",
  "Current public runtime must remain disabled while payload retention TTL cleanup recovery/retry harness work lands.",
);

console.log("Token-bootstrap native bridge API diagnostic sink platform adapter payload retention TTL cleanup recovery/retry harness check passed.");



