#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const fixtureFile =
  "tests/fixtures/device-lifecycle-contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-backoff-harness.v1.json";
const distModule =
  "dist/services/deviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness.js";

const modules = [
  "native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness.mjs",
  "native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness.mjs",
  "native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness.mjs",
];

const sourceFiles = [
  "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness.mjs",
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
  if (evaluation.status !== "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_backoff_harness_ready") {
    fail("Contact-warning TTL cleanup recovery/backoff harness is not ready.", formatIssues(evaluation));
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
    fail("Contact-warning TTL cleanup recovery/backoff module is missing.", [relativePath]);
  }
  const module = await import(pathToFileURL(modulePath).href);
  if (typeof module.runContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness !== "function") {
    fail("Contact-warning TTL cleanup recovery/backoff module must export its runner.", [relativePath]);
  }
  const declaration = module.runContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness();
  if (!declaration || declaration !== module.CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_BACKOFF_HARNESS) {
    fail("Contact-warning TTL cleanup recovery/backoff runner must return the exported declaration.", [relativePath]);
  }
  return declaration;
}

const distModulePath = projectPath(distModule);
if (!fs.existsSync(distModulePath)) {
  fail("Contact-warning TTL cleanup recovery/backoff check requires compiled dist output.", [
    `Missing ${distModule}`,
    "Run npm run build before this check.",
  ]);
}

for (const sourceFile of sourceFiles) {
  if (!fs.existsSync(projectPath(sourceFile))) {
    fail("Contact-warning TTL cleanup recovery/backoff source is missing.", [sourceFile]);
  }
}

const {
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffFixtureSet,
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarnessReferenceDeclarations,
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness,
} = await import(pathToFileURL(distModulePath).href);

const fixtureRaw = readText(fixtureFile);
const expectedFixtureRaw = `${JSON.stringify(
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffFixtureSet(),
  null,
  2,
)}\n`;
if (fixtureRaw !== expectedFixtureRaw) {
  fail("Contact-warning TTL cleanup recovery/backoff fixture is not canonical.", [
    `${fixtureFile} must match createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffFixtureSet().`,
  ]);
}

const declarations = [];
for (const modulePath of modules) {
  declarations.push(await loadHarness(modulePath));
}

if (JSON.stringify(declarations) !== JSON.stringify(createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarnessReferenceDeclarations())) {
  fail("Contact-warning TTL cleanup recovery/backoff declarations are not canonical.", [
    "Platform modules must match createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarnessReferenceDeclarations().",
  ]);
}

const sourceSnapshot = {
  retention_ttl_cleanup_recovery_backoff_sources: sourceFiles.map(readText).join("\n"),
  current_public_server_source: [readTextIfExists("src/api/server.ts"), readTextIfExists("dist/api/server.js")].join("\n"),
  protocol_document_source: readText("docs/PROTOCOL.md"),
  security_model_source: readText("docs/SECURITY_MODEL.md"),
  verify_script_source: readText("scripts/verify.js"),
  ci_workflow_source: readText(".github/workflows/verify.yml"),
  deploy_script_source: readText("scripts/deploy.sh"),
};

const readyInput = {
  retentionTtlCleanupRecoveryBackoffHarnesses: declarations,
  sources: sourceSnapshot,
  native_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_retry_harness_evaluation: {
    status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_retry_harness_ready",
    dependency_status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_failure_rollback_harness_ready",
    issues: [],
  },
};

assertReady(evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness(readyInput));

assertIssue(
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness({
    ...readyInput,
    retentionTtlCleanupRecoveryBackoffHarnesses: declarations.filter((declaration) => declaration.platform !== "desktop"),
  }),
  "platform_missing",
  "TTL cleanup recovery/backoff must reject missing platform declarations.",
);

assertIssue(
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness({
    ...readyInput,
    native_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_retry_harness_evaluation: {
      status: "not_ready",
      dependency_status: "not_ready",
      issues: [{ component: "ttl-cleanup-recovery-retry", status: "failure_policy_mismatch", detail: "fixture negative" }],
    },
  }),
  "ttl_cleanup_recovery_retry_harness_not_ready",
  "TTL cleanup recovery/backoff must depend on TTL cleanup recovery/retry readiness.",
);

const orderDrift = clone(declarations);
orderDrift[0].ttlCleanupRecoveryBackoffCases = [
  orderDrift[0].ttlCleanupRecoveryBackoffCases[1],
  orderDrift[0].ttlCleanupRecoveryBackoffCases[0],
  ...orderDrift[0].ttlCleanupRecoveryBackoffCases.slice(2),
];
assertIssue(
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness({
    ...readyInput,
    retentionTtlCleanupRecoveryBackoffHarnesses: orderDrift,
  }),
  "failure_case_order_mismatch",
  "TTL cleanup recovery/backoff must reject case order drift.",
);

const timerSpin = clone(declarations);
timerSpin[1].ttlCleanupRecoveryBackoffCases[0].noTimerSpin = false;
assertIssue(
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness({
    ...readyInput,
    retentionTtlCleanupRecoveryBackoffHarnesses: timerSpin,
  }),
  "failure_policy_mismatch",
  "TTL cleanup recovery/backoff must reject timer spin.",
);

const backoffSchedule = clone(declarations);
backoffSchedule[2].ttlCleanupRecoveryBackoffCases[0].backoffScheduleMs = [1, 1, 1];
assertIssue(
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness({
    ...readyInput,
    retentionTtlCleanupRecoveryBackoffHarnesses: backoffSchedule,
  }),
  "failure_policy_mismatch",
  "TTL cleanup recovery/backoff must reject unapproved backoff schedules.",
);

const exportOnBackoff = clone(declarations);
exportOnBackoff[0].ttlCleanupRecoveryBackoffCases[0].noExportOnBackoff = false;
assertIssue(
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness({
    ...readyInput,
    retentionTtlCleanupRecoveryBackoffHarnesses: exportOnBackoff,
  }),
  "failure_export_present",
  "TTL cleanup recovery/backoff must reject backoff export.",
);

assertIssue(
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness({
    ...readyInput,
    sources: {
      ...sourceSnapshot,
      retention_ttl_cleanup_recovery_backoff_sources: sourceSnapshot.retention_ttl_cleanup_recovery_backoff_sources.replaceAll(
        "typed_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_backoff_harness",
        "typed_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup",
      ),
    },
  }),
  "failure_source_marker_missing",
  "TTL cleanup recovery/backoff source markers must stay visible.",
);

assertIssue(
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness({
    ...readyInput,
    sources: {
      ...sourceSnapshot,
      retention_ttl_cleanup_recovery_backoff_sources: `${sourceSnapshot.retention_ttl_cleanup_recovery_backoff_sources}
        timerHandle: "forbidden"
      `,
    },
  }),
  "failure_source_forbidden_marker",
  "TTL cleanup recovery/backoff source must reject timer handles.",
);

console.log("Contact-warning native diagnostic sink platform adapter payload retention TTL cleanup recovery/backoff harness check passed.");
