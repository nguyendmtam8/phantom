#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const fixtureFile =
  "tests/fixtures/device-lifecycle-contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-jitter-harness.v1.json";
const distModule =
  "dist/services/deviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness.js";

const modules = [
  "native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness.mjs",
  "native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness.mjs",
  "native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness.mjs",
];

const sourceFiles = [
  "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness.mjs",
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
  if (evaluation.status !== "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_jitter_harness_ready") {
    fail("Contact-warning TTL cleanup recovery/jitter harness is not ready.", formatIssues(evaluation));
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
    fail("Contact-warning TTL cleanup recovery/jitter module is missing.", [relativePath]);
  }
  const module = await import(pathToFileURL(modulePath).href);
  if (typeof module.runContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness !== "function") {
    fail("Contact-warning TTL cleanup recovery/jitter module must export its runner.", [relativePath]);
  }
  const declaration = module.runContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness();
  if (!declaration || declaration !== module.CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_JITTER_HARNESS) {
    fail("Contact-warning TTL cleanup recovery/jitter runner must return the exported declaration.", [relativePath]);
  }
  return declaration;
}

const distModulePath = projectPath(distModule);
if (!fs.existsSync(distModulePath)) {
  fail("Contact-warning TTL cleanup recovery/jitter check requires compiled dist output.", [
    `Missing ${distModule}`,
    "Run npm run build before this check.",
  ]);
}

for (const sourceFile of sourceFiles) {
  if (!fs.existsSync(projectPath(sourceFile))) {
    fail("Contact-warning TTL cleanup recovery/jitter source is missing.", [sourceFile]);
  }
}

const {
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterFixtureSet,
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarnessReferenceDeclarations,
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness,
} = await import(pathToFileURL(distModulePath).href);

const fixtureRaw = readText(fixtureFile);
const expectedFixtureRaw = `${JSON.stringify(
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterFixtureSet(),
  null,
  2,
)}\n`;
if (fixtureRaw !== expectedFixtureRaw) {
  fail("Contact-warning TTL cleanup recovery/jitter fixture is not canonical.", [
    `${fixtureFile} must match createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterFixtureSet().`,
  ]);
}

const declarations = [];
for (const modulePath of modules) {
  declarations.push(await loadHarness(modulePath));
}

if (JSON.stringify(declarations) !== JSON.stringify(createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarnessReferenceDeclarations())) {
  fail("Contact-warning TTL cleanup recovery/jitter declarations are not canonical.", [
    "Platform modules must match createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarnessReferenceDeclarations().",
  ]);
}

const sourceSnapshot = {
  retention_ttl_cleanup_recovery_jitter_sources: sourceFiles.map(readText).join("\n"),
  current_public_server_source: [readTextIfExists("src/api/server.ts"), readTextIfExists("dist/api/server.js")].join("\n"),
  protocol_document_source: readText("docs/PROTOCOL.md"),
  security_model_source: readText("docs/SECURITY_MODEL.md"),
  verify_script_source: readText("scripts/verify.js"),
  ci_workflow_source: readText(".github/workflows/verify.yml"),
  deploy_script_source: readText("scripts/deploy.sh"),
};

const readyInput = {
  retentionTtlCleanupRecoveryJitterHarnesses: declarations,
  sources: sourceSnapshot,
  native_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_backoff_harness_evaluation: {
    status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_backoff_harness_ready",
    dependency_status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_retry_harness_ready",
    issues: [],
  },
};

assertReady(evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness(readyInput));

assertIssue(
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness({
    ...readyInput,
    retentionTtlCleanupRecoveryJitterHarnesses: declarations.filter((declaration) => declaration.platform !== "desktop"),
  }),
  "platform_missing",
  "TTL cleanup recovery/jitter must reject missing platform declarations.",
);

assertIssue(
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness({
    ...readyInput,
    native_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_backoff_harness_evaluation: {
      status: "not_ready",
      dependency_status: "not_ready",
      issues: [{ component: "ttl-cleanup-recovery-backoff", status: "failure_policy_mismatch", detail: "fixture negative" }],
    },
  }),
  "ttl_cleanup_recovery_backoff_harness_not_ready",
  "TTL cleanup recovery/jitter must depend on TTL cleanup recovery/backoff readiness.",
);

const orderDrift = clone(declarations);
orderDrift[0].ttlCleanupRecoveryJitterCases = [
  orderDrift[0].ttlCleanupRecoveryJitterCases[1],
  orderDrift[0].ttlCleanupRecoveryJitterCases[0],
  ...orderDrift[0].ttlCleanupRecoveryJitterCases.slice(2),
];
assertIssue(
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness({
    ...readyInput,
    retentionTtlCleanupRecoveryJitterHarnesses: orderDrift,
  }),
  "failure_case_order_mismatch",
  "TTL cleanup recovery/jitter must reject case order drift.",
);

const timerSpin = clone(declarations);
timerSpin[1].ttlCleanupRecoveryJitterCases[0].noTimerSpin = false;
assertIssue(
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness({
    ...readyInput,
    retentionTtlCleanupRecoveryJitterHarnesses: timerSpin,
  }),
  "failure_policy_mismatch",
  "TTL cleanup recovery/jitter must reject timer spin.",
);

const backoffSchedule = clone(declarations);
backoffSchedule[2].ttlCleanupRecoveryJitterCases[0].backoffScheduleMs = [1, 1, 1];
assertIssue(
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness({
    ...readyInput,
    retentionTtlCleanupRecoveryJitterHarnesses: backoffSchedule,
  }),
  "failure_policy_mismatch",
  "TTL cleanup recovery/jitter must reject unapproved backoff schedules.",
);

const jitterSchedule = clone(declarations);
jitterSchedule[0].ttlCleanupRecoveryJitterCases[0].jitterScheduleMs = [17, 17, 17];
assertIssue(
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness({
    ...readyInput,
    retentionTtlCleanupRecoveryJitterHarnesses: jitterSchedule,
  }),
  "failure_policy_mismatch",
  "TTL cleanup recovery/jitter must reject unapproved jitter schedules.",
);

const randomApi = clone(declarations);
randomApi[1].ttlCleanupRecoveryJitterCases[0].noRandomApi = false;
assertIssue(
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness({
    ...readyInput,
    retentionTtlCleanupRecoveryJitterHarnesses: randomApi,
  }),
  "failure_policy_mismatch",
  "TTL cleanup recovery/jitter must reject random API use.",
);

const exportOnBackoff = clone(declarations);
exportOnBackoff[0].ttlCleanupRecoveryJitterCases[0].noExportOnBackoff = false;
assertIssue(
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness({
    ...readyInput,
    retentionTtlCleanupRecoveryJitterHarnesses: exportOnBackoff,
  }),
  "failure_export_present",
  "TTL cleanup recovery/jitter must reject backoff export.",
);

assertIssue(
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness({
    ...readyInput,
    sources: {
      ...sourceSnapshot,
      retention_ttl_cleanup_recovery_jitter_sources: sourceSnapshot.retention_ttl_cleanup_recovery_jitter_sources.replaceAll(
        "typed_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_jitter_harness",
        "typed_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup",
      ),
    },
  }),
  "failure_source_marker_missing",
  "TTL cleanup recovery/jitter source markers must stay visible.",
);

assertIssue(
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryJitterHarness({
    ...readyInput,
    sources: {
      ...sourceSnapshot,
      retention_ttl_cleanup_recovery_jitter_sources: `${sourceSnapshot.retention_ttl_cleanup_recovery_jitter_sources}
        timerHandle: "forbidden"
      `,
    },
  }),
  "failure_source_forbidden_marker",
  "TTL cleanup recovery/jitter source must reject timer handles.",
);

console.log("Contact-warning native diagnostic sink platform adapter payload retention TTL cleanup recovery/jitter harness check passed.");
