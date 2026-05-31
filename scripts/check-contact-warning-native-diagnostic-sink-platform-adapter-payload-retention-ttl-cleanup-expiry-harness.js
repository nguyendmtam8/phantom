#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const fixtureFile =
  "tests/fixtures/device-lifecycle-contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-expiry-harness.v1.json";
const distModule =
  "dist/services/deviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness.js";

const ttlCleanupExpiryModules = [
  "native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness.mjs",
  "native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness.mjs",
  "native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness.mjs",
];

const ttlCleanupExpirySourceFiles = [
  "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness.mjs",
  ...ttlCleanupExpiryModules,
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
    const scope = [issue.component, issue.platform, issue.ref].filter(Boolean).join("/");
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

async function loadTtlCleanupExpiryHarness(relativePath) {
  const modulePath = projectPath(relativePath);
  if (!fs.existsSync(modulePath)) {
    fail("Contact-warning diagnostic sink platform adapter payload retention TTL cleanup/expiry module is missing.", [relativePath]);
  }
  const module = await import(pathToFileURL(modulePath).href);
  if (typeof module.runContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness !== "function") {
    fail("Contact-warning diagnostic sink platform adapter payload retention TTL cleanup/expiry module must export runContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness().", [
      relativePath,
    ]);
  }
  const declaration = module.runContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness();
  if (!declaration || declaration !== module.CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_EXPIRY_HARNESS) {
    fail("Contact-warning diagnostic sink platform adapter payload retention TTL cleanup/expiry loader must return CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_EXPIRY_HARNESS.", [
      relativePath,
    ]);
  }
  return declaration;
}

const distModulePath = projectPath(distModule);
if (!fs.existsSync(distModulePath)) {
  fail("Contact-warning diagnostic sink platform adapter payload retention TTL cleanup/expiry check requires compiled dist output.", [
    `Missing ${distModule}`,
    "Run npm run build before npm run check:contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-expiry-harness.",
  ]);
}

for (const sourceFile of ttlCleanupExpirySourceFiles) {
  if (!fs.existsSync(projectPath(sourceFile))) {
    fail("Contact-warning diagnostic sink platform adapter payload retention TTL cleanup/expiry source is missing.", [sourceFile]);
  }
}

const {
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryFixtureSet,
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarnessReferenceDeclarations,
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness,
} = await import(pathToFileURL(distModulePath).href);

const fixtureRaw = readText(fixtureFile);
const expectedFixtureRaw = `${JSON.stringify(
  createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryFixtureSet(),
  null,
  2,
)}\n`;

if (fixtureRaw !== expectedFixtureRaw) {
  fail("Contact-warning diagnostic sink platform adapter payload retention TTL cleanup/expiry fixture is not canonical.", [
    `${fixtureFile} must match createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryFixtureSet().`,
  ]);
}

const ttlCleanupExpiryHarnesses = [];
for (const ttlCleanupExpiryModule of ttlCleanupExpiryModules) {
  ttlCleanupExpiryHarnesses.push(await loadTtlCleanupExpiryHarness(ttlCleanupExpiryModule));
}

if (
  JSON.stringify(ttlCleanupExpiryHarnesses) !==
  JSON.stringify(createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarnessReferenceDeclarations())
) {
  fail("Contact-warning diagnostic sink platform adapter payload retention TTL cleanup/expiry declarations are not canonical.", [
    "Platform modules must match createDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarnessReferenceDeclarations().",
  ]);
}

const sourceSnapshot = {
  retention_ttl_cleanup_expiry_sources: ttlCleanupExpirySourceFiles.map(readText).join("\n"),
  current_public_server_source: [
    readTextIfExists("src/api/server.ts"),
    readTextIfExists("dist/api/server.js"),
  ].join("\n"),
  protocol_document_source: readText("docs/PROTOCOL.md"),
  security_model_source: readText("docs/SECURITY_MODEL.md"),
  verify_script_source: readText("scripts/verify.js"),
  ci_workflow_source: readText(".github/workflows/verify.yml"),
  deploy_script_source: readText("scripts/deploy.sh"),
};

const readyInput = {
  retentionTtlCleanupExpiryHarnesses: ttlCleanupExpiryHarnesses,
  sources: sourceSnapshot,
  native_diagnostic_sink_platform_adapter_payload_retention_replay_overflow_harness_evaluation: {
    status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_replay_overflow_harness_ready",
    dependency_status: "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_backpressure_harness_ready",
    issues: [],
  },
};

assertStatus(
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness(readyInput),
  "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_expiry_harness_ready",
  "Contact-warning diagnostic sink platform adapter payload retention TTL cleanup/expiry harness is not ready.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness({
    ...readyInput,
    retentionTtlCleanupExpiryHarnesses: ttlCleanupExpiryHarnesses.filter((declaration) => declaration.platform !== "desktop"),
  }),
  "platform_missing",
  "TTL cleanup/expiry harness must reject missing platform declarations.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness({
    ...readyInput,
    native_diagnostic_sink_platform_adapter_payload_retention_replay_overflow_harness_evaluation: {
      status: "not_ready",
      dependency_status: "not_ready",
      issues: [{ component: "native-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness", status: "overflow_case_mismatch", detail: "fixture negative" }],
    },
  }),
  "retention_replay_overflow_harness_not_ready",
  "TTL cleanup/expiry harness must depend on replay/overflow readiness.",
);

const cleanupOrderDrift = clone(ttlCleanupExpiryHarnesses);
cleanupOrderDrift[0].ttlCleanupExpiryCases = [
  cleanupOrderDrift[0].ttlCleanupExpiryCases[1],
  cleanupOrderDrift[0].ttlCleanupExpiryCases[0],
  ...cleanupOrderDrift[0].ttlCleanupExpiryCases.slice(2),
];
assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness({
    ...readyInput,
    retentionTtlCleanupExpiryHarnesses: cleanupOrderDrift,
  }),
  "ttl_cleanup_expiry_case_order_mismatch",
  "TTL cleanup/expiry harness must reject cleanup case order drift.",
);

const cleanupBeforeTtl = clone(ttlCleanupExpiryHarnesses);
cleanupBeforeTtl[1].ttlCleanupExpiryCases[0].cleanupAfterTtlOnly = false;
assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness({
    ...readyInput,
    retentionTtlCleanupExpiryHarnesses: cleanupBeforeTtl,
  }),
  "ttl_cleanup_expiry_case_policy_mismatch",
  "TTL cleanup/expiry harness must reject cleanup before TTL expiry.",
);

const expiredPayloadReplay = clone(ttlCleanupExpiryHarnesses);
expiredPayloadReplay[2].ttlCleanupExpiryCases[0].noExpiredPayloadReplay = false;
assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness({
    ...readyInput,
    retentionTtlCleanupExpiryHarnesses: expiredPayloadReplay,
  }),
  "ttl_cleanup_expiry_case_policy_mismatch",
  "TTL cleanup/expiry harness must reject expired payload replay.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness({
    ...readyInput,
    sources: {
      ...sourceSnapshot,
      retention_ttl_cleanup_expiry_sources: sourceSnapshot.retention_ttl_cleanup_expiry_sources.replaceAll(
        "typed_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_expiry_harness",
        "typed_contact_warning_diagnostic_sink_platform_adapter_payload_retention_replay",
      ),
    },
  }),
  "ttl_cleanup_expiry_source_marker_missing",
  "TTL cleanup/expiry source markers must stay visible.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness({
    ...readyInput,
    sources: {
      ...sourceSnapshot,
      retention_ttl_cleanup_expiry_sources: `${sourceSnapshot.retention_ttl_cleanup_expiry_sources}
        timerHandle: "forbidden"
      `,
    },
  }),
  "ttl_cleanup_expiry_source_forbidden_marker",
  "TTL cleanup/expiry source must reject timer handles.",
);

assertIncludesIssue(
  evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness({
    ...readyInput,
    sources: {
      ...sourceSnapshot,
      current_public_server_source: `${sourceSnapshot.current_public_server_source}
        native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_expiry_harness
      `,
    },
  }),
  "public_server_marker_forbidden",
  "Current public server must not mount contact-warning TTL cleanup/expiry harness.",
);

console.log("Contact-warning native diagnostic sink platform adapter payload retention TTL cleanup/expiry harness check passed.");
