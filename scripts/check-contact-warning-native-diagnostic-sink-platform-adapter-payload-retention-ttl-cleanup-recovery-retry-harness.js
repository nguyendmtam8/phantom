#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const fixtureFile =
  "tests/fixtures/device-lifecycle-contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-retry-harness.v1.json";
const distModule =
  "dist/services/deviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness.js";

const modules = [
  "native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness.mjs",
  "native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness.mjs",
  "native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness.mjs",
];

const sourceFiles = [
  "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness.mjs",
  ...modules,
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

function statuses(evaluation) {
  return evaluation.issues.map((issue) => issue.status);
}

function formatIssues(evaluation) {
  return evaluation.issues.map((issue) => {
    const scope = [issue.component, issue.platform, issue.ref].filter(Boolean).join("/");
    return `${scope}: ${issue.status}: ${issue.detail}`;
  });
}

function assertReady(evaluation) {
  if (evaluation.status !== "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_retry_harness_ready") {
    fail("Contact-warning TTL cleanup recovery/retry harness is not ready.", formatIssues(evaluation));
  }
}

function assertIssue(evaluation, expected, message) {
  if (!statuses(evaluation).includes(expected)) {
    fail(message, [`Expected ${expected}`, `Actual statuses: ${statuses(evaluation).join(", ") || "none"}`]);
  }
}

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

async function loadHarness(relativePath) {
  const modulePath = projectPath(relativePath);
  if (!fs.existsSync(modulePath)) {
    fail("Contact-warning TTL cleanup recovery/retry module is missing.", [relativePath]);
  }
  const module = await import(pathToFileURL(modulePath).href);
  if (typeof module.runContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness !== "function") {
    fail("Contact-warning TTL cleanup recovery/retry module must export its runner.", [relativePath]);
  }
  const declaration = module.runContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness();
  if (!declaration || declaration !== module.CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_RETRY_HARNESS) {
    fail("Contact-warning TTL cleanup recovery/retry runner must return the exported declaration.", [relativePath]);
  }
  return declaration;
}

const distModulePath = projectPath(distModule);
if (!fs.existsSync(distModulePath)) {
  fail("Contact-warning TTL cleanup recovery/retry check requires compiled dist output.", [
    `Missing ${distModule}`,
    "Run npm run build before this check.",
  ]);
}

for (const sourceFile of sourceFiles) {
  if (!fs.existsSync(projectPath(sourceFile))) {
    fail("Contact-warning TTL cleanup recovery/retry source is missing.", [sourceFile]);
  }
}

const {
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryFixtureSet,
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarnessReferenceDeclarations,
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness,
} = await import(pathToFileURL(distModulePath).href);

const fixtureRaw = readText(fixtureFile);
const expectedFixtureRaw = `${JSON.stringify(
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryFixtureSet(),
  null,
  2,
)}\n`;
if (fixtureRaw !== expectedFixtureRaw) {
  fail("Contact-warning TTL cleanup recovery/retry fixture is not canonical.", [
    `${fixtureFile} must match createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryFixtureSet().`,
  ]);
}

const declarations = [];
for (const modulePath of modules) {
  declarations.push(await loadHarness(modulePath));
}

if (JSON.stringify(declarations) !== JSON.stringify(createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarnessReferenceDeclarations())) {
  fail("Contact-warning TTL cleanup recovery/retry declarations are not canonical.", [
    "Platform modules must match createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarnessReferenceDeclarations().",
  ]);
}

const sourceSnapshot = {
  retention_ttl_cleanup_recovery_retry_sources: sourceFiles.map(readText).join("\n"),
  current_public_server_source: [readTextIfExists("src/api/server.ts"), readTextIfExists("dist/api/server.js")].join("\n"),
  protocol_document_source: readText("docs/PROTOCOL.md"),
  security_model_source: readText("docs/SECURITY_MODEL.md"),
  verify_script_source: readText("scripts/verify.js"),
  ci_workflow_source: readText(".github/workflows/verify.yml"),
  deploy_script_source: readText("scripts/deploy.sh"),
};

const readyInput = {
  retentionTtlCleanupRecoveryRetryHarnesses: declarations,
  sources: sourceSnapshot,
  native_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_failure_rollback_harness_evaluation: {
    status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_failure_rollback_harness_ready",
    dependency_status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_expiry_harness_ready",
    issues: [],
  },
};

assertReady(evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness(readyInput));

assertIssue(
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness({
    ...readyInput,
    retentionTtlCleanupRecoveryRetryHarnesses: declarations.filter((declaration) => declaration.platform !== "desktop"),
  }),
  "platform_missing",
  "TTL cleanup recovery/retry must reject missing platform declarations.",
);

assertIssue(
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness({
    ...readyInput,
    native_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_failure_rollback_harness_evaluation: {
      status: "not_ready",
      dependency_status: "not_ready",
      issues: [{ component: "ttl-cleanup-failure-rollback", status: "failure_policy_mismatch", detail: "fixture negative" }],
    },
  }),
  "ttl_cleanup_failure_rollback_harness_not_ready",
  "TTL cleanup recovery/retry must depend on TTL cleanup failure/rollback readiness.",
);

const orderDrift = clone(declarations);
orderDrift[0].ttlCleanupRecoveryRetryCases = [
  orderDrift[0].ttlCleanupRecoveryRetryCases[1],
  orderDrift[0].ttlCleanupRecoveryRetryCases[0],
  ...orderDrift[0].ttlCleanupRecoveryRetryCases.slice(2),
];
assertIssue(
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness({
    ...readyInput,
    retentionTtlCleanupRecoveryRetryHarnesses: orderDrift,
  }),
  "failure_case_order_mismatch",
  "TTL cleanup recovery/retry must reject case order drift.",
);

const restored = clone(declarations);
restored[1].ttlCleanupRecoveryRetryCases[0].expiredPayloadNotRestored = false;
assertIssue(
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness({
    ...readyInput,
    retentionTtlCleanupRecoveryRetryHarnesses: restored,
  }),
  "failure_policy_mismatch",
  "TTL cleanup recovery/retry must reject expired payload restore.",
);

const replay = clone(declarations);
replay[2].ttlCleanupRecoveryRetryCases[0].noExpiredPayloadReplay = false;
assertIssue(
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness({
    ...readyInput,
    retentionTtlCleanupRecoveryRetryHarnesses: replay,
  }),
  "failure_policy_mismatch",
  "TTL cleanup recovery/retry must reject expired payload replay.",
);

assertIssue(
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness({
    ...readyInput,
    sources: {
      ...sourceSnapshot,
      retention_ttl_cleanup_recovery_retry_sources: sourceSnapshot.retention_ttl_cleanup_recovery_retry_sources.replaceAll(
        "typed_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_retry_harness",
        "typed_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup",
      ),
    },
  }),
  "failure_source_marker_missing",
  "TTL cleanup recovery/retry source markers must stay visible.",
);

assertIssue(
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryRetryHarness({
    ...readyInput,
    sources: {
      ...sourceSnapshot,
      retention_ttl_cleanup_recovery_retry_sources: `${sourceSnapshot.retention_ttl_cleanup_recovery_retry_sources}
        timerHandle: "forbidden"
      `,
    },
  }),
  "failure_source_forbidden_marker",
  "TTL cleanup recovery/retry source must reject timer handles.",
);

console.log("Contact-warning native diagnostic sink platform adapter payload retention TTL cleanup recovery/retry harness check passed.");
