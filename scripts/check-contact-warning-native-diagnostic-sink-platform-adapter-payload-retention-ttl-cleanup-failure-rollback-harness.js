#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const fixtureFile =
  "tests/fixtures/device-lifecycle-contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-failure-rollback-harness.v1.json";
const distModule =
  "dist/services/deviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness.js";

const modules = [
  "native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness.mjs",
  "native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness.mjs",
  "native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness.mjs",
];

const sourceFiles = [
  "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness.mjs",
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
  if (evaluation.status !== "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_failure_rollback_harness_ready") {
    fail("Contact-warning TTL cleanup failure/rollback harness is not ready.", formatIssues(evaluation));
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
    fail("Contact-warning TTL cleanup failure/rollback module is missing.", [relativePath]);
  }
  const module = await import(pathToFileURL(modulePath).href);
  if (typeof module.runContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness !== "function") {
    fail("Contact-warning TTL cleanup failure/rollback module must export its runner.", [relativePath]);
  }
  const declaration = module.runContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness();
  if (!declaration || declaration !== module.CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_FAILURE_ROLLBACK_HARNESS) {
    fail("Contact-warning TTL cleanup failure/rollback runner must return the exported declaration.", [relativePath]);
  }
  return declaration;
}

const distModulePath = projectPath(distModule);
if (!fs.existsSync(distModulePath)) {
  fail("Contact-warning TTL cleanup failure/rollback check requires compiled dist output.", [
    `Missing ${distModule}`,
    "Run npm run build before this check.",
  ]);
}

for (const sourceFile of sourceFiles) {
  if (!fs.existsSync(projectPath(sourceFile))) {
    fail("Contact-warning TTL cleanup failure/rollback source is missing.", [sourceFile]);
  }
}

const {
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackFixtureSet,
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarnessReferenceDeclarations,
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness,
} = await import(pathToFileURL(distModulePath).href);

const fixtureRaw = readText(fixtureFile);
const expectedFixtureRaw = `${JSON.stringify(
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackFixtureSet(),
  null,
  2,
)}\n`;
if (fixtureRaw !== expectedFixtureRaw) {
  fail("Contact-warning TTL cleanup failure/rollback fixture is not canonical.", [
    `${fixtureFile} must match createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackFixtureSet().`,
  ]);
}

const declarations = [];
for (const modulePath of modules) {
  declarations.push(await loadHarness(modulePath));
}

if (JSON.stringify(declarations) !== JSON.stringify(createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarnessReferenceDeclarations())) {
  fail("Contact-warning TTL cleanup failure/rollback declarations are not canonical.", [
    "Platform modules must match createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarnessReferenceDeclarations().",
  ]);
}

const sourceSnapshot = {
  retention_ttl_cleanup_failure_rollback_sources: sourceFiles.map(readText).join("\n"),
  current_public_server_source: [readTextIfExists("src/api/server.ts"), readTextIfExists("dist/api/server.js")].join("\n"),
  protocol_document_source: readText("docs/PROTOCOL.md"),
  security_model_source: readText("docs/SECURITY_MODEL.md"),
  verify_script_source: readText("scripts/verify.js"),
  ci_workflow_source: readText(".github/workflows/verify.yml"),
  deploy_script_source: readText("scripts/deploy.sh"),
};

const readyInput = {
  retentionTtlCleanupFailureRollbackHarnesses: declarations,
  sources: sourceSnapshot,
  native_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_expiry_harness_evaluation: {
    status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_expiry_harness_ready",
    dependency_status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_replay_overflow_harness_ready",
    issues: [],
  },
};

assertReady(evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness(readyInput));

assertIssue(
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness({
    ...readyInput,
    retentionTtlCleanupFailureRollbackHarnesses: declarations.filter((declaration) => declaration.platform !== "desktop"),
  }),
  "platform_missing",
  "TTL cleanup failure/rollback must reject missing platform declarations.",
);

assertIssue(
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness({
    ...readyInput,
    native_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_expiry_harness_evaluation: {
      status: "not_ready",
      dependency_status: "not_ready",
      issues: [{ component: "ttl-cleanup-expiry", status: "ttl_cleanup_expiry_case_mismatch", detail: "fixture negative" }],
    },
  }),
  "ttl_cleanup_expiry_harness_not_ready",
  "TTL cleanup failure/rollback must depend on TTL cleanup/expiry readiness.",
);

const orderDrift = clone(declarations);
orderDrift[0].ttlCleanupFailureRollbackCases = [
  orderDrift[0].ttlCleanupFailureRollbackCases[1],
  orderDrift[0].ttlCleanupFailureRollbackCases[0],
  ...orderDrift[0].ttlCleanupFailureRollbackCases.slice(2),
];
assertIssue(
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness({
    ...readyInput,
    retentionTtlCleanupFailureRollbackHarnesses: orderDrift,
  }),
  "failure_case_order_mismatch",
  "TTL cleanup failure/rollback must reject case order drift.",
);

const partialCommit = clone(declarations);
partialCommit[1].ttlCleanupFailureRollbackCases[0].partialCleanupRolledBack = false;
assertIssue(
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness({
    ...readyInput,
    retentionTtlCleanupFailureRollbackHarnesses: partialCommit,
  }),
  "failure_policy_mismatch",
  "TTL cleanup failure/rollback must reject partial cleanup commits.",
);

const restored = clone(declarations);
restored[2].ttlCleanupFailureRollbackCases[0].expiredPayloadNotRestored = false;
assertIssue(
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness({
    ...readyInput,
    retentionTtlCleanupFailureRollbackHarnesses: restored,
  }),
  "failure_policy_mismatch",
  "TTL cleanup failure/rollback must reject expired payload restore.",
);

assertIssue(
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness({
    ...readyInput,
    sources: {
      ...sourceSnapshot,
      retention_ttl_cleanup_failure_rollback_sources: sourceSnapshot.retention_ttl_cleanup_failure_rollback_sources.replaceAll(
        "typed_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_failure_rollback_harness",
        "typed_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup",
      ),
    },
  }),
  "failure_source_marker_missing",
  "TTL cleanup failure/rollback source markers must stay visible.",
);

assertIssue(
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness({
    ...readyInput,
    sources: {
      ...sourceSnapshot,
      retention_ttl_cleanup_failure_rollback_sources: `${sourceSnapshot.retention_ttl_cleanup_failure_rollback_sources}
        timerHandle: "forbidden"
      `,
    },
  }),
  "failure_source_forbidden_marker",
  "TTL cleanup failure/rollback source must reject timer handles.",
);

console.log("Contact-warning native diagnostic sink platform adapter payload retention TTL cleanup failure/rollback harness check passed.");
