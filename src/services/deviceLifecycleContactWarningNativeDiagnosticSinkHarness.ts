import {
  DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF,
  DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS,
  type DeviceLifecycleContactWarningNativeActionKey,
  type DeviceLifecycleContactWarningNativeActionPlatform,
} from "./deviceLifecycleContactWarningNativeActionHarness.js";
import {
  DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_TELEMETRY_REDACTION_HARNESS_KIND,
  createDeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionFixtureSet,
  createDeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionHarnessReferenceDeclarations,
  type DeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionCase,
  type DeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionEvaluation,
  type DeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionHarnessDeclaration,
} from "./deviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionHarness.js";
import {
  type DeviceLifecycleContactWarningNativeUiScenario,
} from "./deviceLifecycleContactWarningNativeUiStateContract.js";

export const DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_HARNESS_VERSION = 1;
export const DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_HARNESS_KIND =
  "device-lifecycle-contact-warning-native-diagnostic-sink-harness";
export const DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_HARNESS_FIXTURE_KIND =
  "device-lifecycle-contact-warning-native-diagnostic-sink-harness-fixtures";

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkCase {
  caseName: string;
  scenario: DeviceLifecycleContactWarningNativeUiScenario | string;
  action: DeviceLifecycleContactWarningNativeActionKey | string;
  sourceTelemetryCaseName: string;
  sourceFailureCaseName: string;
  telemetryEventName: string;
  sinkEventName: string;
  allowedFields: readonly string[];
  forbiddenFields: readonly string[];
  sinkMode: "local_in_memory_redacted_sink" | string;
  transport: "none" | "network";
  persistence: "none" | "persistent";
  osTelemetry: "forbidden" | "allowed";
  crashReporting: "forbidden" | "allowed";
  consoleOutput: "forbidden" | "allowed";
  fileOutput: "forbidden" | "allowed";
  clipboardOutput: "forbidden" | "allowed";
  debugOutput: "forbidden" | "allowed";
  deterministicShape: boolean;
  redactedInputRequired: boolean;
  boundedValueLengths: boolean;
  noRawIdentifiers: boolean;
  noFailurePayload: boolean;
  noKeyMaterial: boolean;
  noPrivateKeyMaterial: boolean;
  noTelegramAuthArtifact: boolean;
  noOsTelemetryHandles: boolean;
  noProductionMutation: boolean;
  noServerLifecycleMutation: boolean;
  noSilentTrustUpdate: boolean;
}

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkBindings {
  telemetryRedactionHarnessSourceFile: string;
  diagnosticSinkHarnessSourceFile: string;
  sharedDiagnosticSinkHarnessRef: string;
  telemetryRedactionHarnessRef: string;
  diagnosticSinkInterface: string;
  diagnosticSinkContractRef: string;
}

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkGuards {
  telemetryRedactionHarnessRequired: boolean;
  localInMemorySinkOnly: boolean;
  acceptsOnlyRedactedDiagnosticShape: boolean;
  deterministicShapeOnly: boolean;
  boundedValueLengths: boolean;
  noNetworkTelemetry: boolean;
  noPersistentTelemetry: boolean;
  noOsTelemetry: boolean;
  noCrashReportPayload: boolean;
  noConsoleDump: boolean;
  noFileWrite: boolean;
  noClipboardExport: boolean;
  noDebugExport: boolean;
  noRawIdentifiers: boolean;
  noFailurePayload: boolean;
  noKeyMaterial: boolean;
  noPrivateKeyMaterial: boolean;
  noTelegramAuthArtifacts: boolean;
  noProductionMutation: boolean;
  noServerLifecycleMutation: boolean;
  noSilentTrustUpdate: boolean;
}

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkHarnessDeclaration {
  v: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_HARNESS_VERSION;
  kind: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_HARNESS_KIND | string;
  platform: DeviceLifecycleContactWarningNativeActionPlatform | string;
  dependsOnTelemetryRedactionHarness:
    typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_PLATFORM_ADAPTER_TELEMETRY_REDACTION_HARNESS_KIND | string;
  actionFixtureRef: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF | string;
  networkAccess: "forbidden" | "allowed";
  productionMutation: "forbidden" | "allowed";
  persistentStorageWrites: "forbidden" | "allowed";
  telemetryRedactionHarness: DeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionHarnessDeclaration;
  diagnosticSinkCases: readonly DeviceLifecycleContactWarningNativeDiagnosticSinkCase[];
  forbiddenSinkApis: readonly string[];
  sinkSemantics: readonly string[];
  platformDiagnosticSinkAdapters: readonly string[];
  bindings: DeviceLifecycleContactWarningNativeDiagnosticSinkBindings;
  guards: DeviceLifecycleContactWarningNativeDiagnosticSinkGuards;
}

export type DeviceLifecycleContactWarningNativeDiagnosticSinkIssueStatus =
  | "native_platform_adapter_telemetry_redaction_harness_missing"
  | "native_platform_adapter_telemetry_redaction_harness_not_ready"
  | "diagnostic_sink_harness_version_mismatch"
  | "diagnostic_sink_harness_kind_mismatch"
  | "dependency_mismatch"
  | "action_fixture_ref_mismatch"
  | "platform_missing"
  | "unsupported_platform"
  | "duplicate_platform"
  | "network_or_mutation_allowed"
  | "persistent_storage_write_allowed"
  | "telemetry_redaction_harness_mismatch"
  | "diagnostic_sink_case_missing"
  | "diagnostic_sink_case_order_mismatch"
  | "diagnostic_sink_case_mismatch"
  | "diagnostic_sink_policy_mismatch"
  | "diagnostic_sink_sensitive_field_present"
  | "diagnostic_sink_redaction_missing"
  | "forbidden_sink_api_missing"
  | "forbidden_sink_api_allowed"
  | "sink_semantic_missing"
  | "platform_diagnostic_sink_adapter_missing"
  | "binding_missing"
  | "diagnostic_sink_guard_missing";

export type DeviceLifecycleContactWarningNativeDiagnosticSinkComponent =
  | "native-platform-adapter-telemetry-redaction-harness"
  | "native-diagnostic-sink-harness";

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkIssue {
  component: DeviceLifecycleContactWarningNativeDiagnosticSinkComponent;
  status: DeviceLifecycleContactWarningNativeDiagnosticSinkIssueStatus;
  detail: string;
  platform?: DeviceLifecycleContactWarningNativeActionPlatform | string;
  scenario?: DeviceLifecycleContactWarningNativeUiScenario | string;
  action?: DeviceLifecycleContactWarningNativeActionKey | string;
  ref?: string;
}

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkInput {
  diagnosticSinkHarnesses: readonly DeviceLifecycleContactWarningNativeDiagnosticSinkHarnessDeclaration[];
  native_platform_adapter_telemetry_redaction_harness_evaluation?:
    DeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionEvaluation;
}

export type DeviceLifecycleContactWarningNativeDiagnosticSinkEvaluation =
  | {
      status: "native_contact_warning_diagnostic_sink_harness_ready";
      dependency_status: "native_contact_warning_platform_adapter_telemetry_redaction_harness_ready";
      issues: [];
    }
  | {
      status: "not_ready";
      dependency_status: "missing" | "not_ready" | "native_contact_warning_platform_adapter_telemetry_redaction_harness_ready";
      issues: DeviceLifecycleContactWarningNativeDiagnosticSinkIssue[];
    };

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkNegativeCase {
  name: string;
  expected_issue_statuses: readonly DeviceLifecycleContactWarningNativeDiagnosticSinkIssueStatus[];
}

export interface DeviceLifecycleContactWarningNativeDiagnosticSinkFixtureSet {
  v: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_HARNESS_VERSION;
  kind: typeof DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_HARNESS_FIXTURE_KIND;
  required_dependency_status: "native_contact_warning_platform_adapter_telemetry_redaction_harness_ready";
  required_platforms: readonly DeviceLifecycleContactWarningNativeActionPlatform[];
  required_telemetry_cases: readonly DeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionCase[];
  required_diagnostic_sink_cases: readonly DeviceLifecycleContactWarningNativeDiagnosticSinkCase[];
  forbidden_sink_apis: readonly string[];
  denied_sink_fields: readonly string[];
  required_sink_semantics: readonly string[];
  required_platform_diagnostic_sink_adapters:
    Readonly<Record<DeviceLifecycleContactWarningNativeActionPlatform, readonly string[]>>;
  negative_fixture_cases: readonly DeviceLifecycleContactWarningNativeDiagnosticSinkNegativeCase[];
}

const TELEMETRY_FIXTURE_SET = createDeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionFixtureSet();
const REQUIRED_TELEMETRY_CASES = TELEMETRY_FIXTURE_SET.required_telemetry_cases;
const DENIED_SINK_FIELDS = TELEMETRY_FIXTURE_SET.denied_telemetry_fields;

const FORBIDDEN_SINK_APIS = [
  "network_analytics",
  "os_telemetry",
  "crash_reporting_payload",
  "persistent_telemetry",
  "console_dump",
  "file_write",
  "clipboard_export",
  "debug_export",
  "server_lifecycle_mutation",
  "silent_trust_update",
] as const;

const REQUIRED_SINK_SEMANTICS = [
  "contact-warning native diagnostic sink consumes checked telemetry/redaction",
  "diagnostic sink accepts only redacted diagnostic shape",
  "diagnostic sink is local in-memory only",
  "diagnostic sink does not use network telemetry",
  "diagnostic sink does not write persistent telemetry",
  "diagnostic sink does not emit OS telemetry or crash reports",
  "diagnostic sink does not dump console/file/clipboard/debug payloads",
  "diagnostic sink does not expose raw identifiers",
  "diagnostic sink does not expose failure payloads",
  "diagnostic sink does not expose key material or Telegram auth",
  "diagnostic sink cannot mutate server lifecycle state",
] as const;

const REQUIRED_PLATFORM_DIAGNOSTIC_SINK_ADAPTERS: Readonly<Record<
  DeviceLifecycleContactWarningNativeActionPlatform,
  readonly string[]
>> = {
  android: [
    "AndroidContactWarningNativeDiagnosticSinkHarness",
    "AndroidContactWarningInMemoryRedactedDiagnosticSink",
    "AndroidContactWarningDiagnosticSinkShapeValidator",
  ],
  ios: [
    "IosContactWarningNativeDiagnosticSinkHarness",
    "IosContactWarningInMemoryRedactedDiagnosticSink",
    "IosContactWarningDiagnosticSinkShapeValidator",
  ],
  desktop: [
    "DesktopContactWarningNativeDiagnosticSinkHarness",
    "DesktopContactWarningInMemoryRedactedDiagnosticSink",
    "DesktopContactWarningDiagnosticSinkShapeValidator",
  ],
};

const PLATFORM_TELEMETRY_SOURCE_FILES: Record<DeviceLifecycleContactWarningNativeActionPlatform, string> = {
  android: "native/android/contact-warning/contactWarningNativePlatformAdapterTelemetryRedactionHarness.mjs",
  ios: "native/ios/contact-warning/contactWarningNativePlatformAdapterTelemetryRedactionHarness.mjs",
  desktop: "native/desktop/contact-warning/contactWarningNativePlatformAdapterTelemetryRedactionHarness.mjs",
};

const PLATFORM_DIAGNOSTIC_SINK_SOURCE_FILES: Record<DeviceLifecycleContactWarningNativeActionPlatform, string> = {
  android: "native/android/contact-warning/contactWarningNativeDiagnosticSinkHarness.mjs",
  ios: "native/ios/contact-warning/contactWarningNativeDiagnosticSinkHarness.mjs",
  desktop: "native/desktop/contact-warning/contactWarningNativeDiagnosticSinkHarness.mjs",
};

const PLATFORM_DIAGNOSTIC_SINK_INTERFACES: Record<DeviceLifecycleContactWarningNativeActionPlatform, string> = {
  android: "AndroidContactWarningNativeDiagnosticSinkHarness",
  ios: "IosContactWarningNativeDiagnosticSinkHarness",
  desktop: "DesktopContactWarningNativeDiagnosticSinkHarness",
};

function diagnosticSinkCaseFromTelemetry(
  telemetry: DeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionCase,
): DeviceLifecycleContactWarningNativeDiagnosticSinkCase {
  return {
    caseName: `${telemetry.caseName}_sink`,
    scenario: telemetry.scenario,
    action: telemetry.action,
    sourceTelemetryCaseName: telemetry.caseName,
    sourceFailureCaseName: telemetry.sourceFailureCaseName,
    telemetryEventName: telemetry.telemetryEventName,
    sinkEventName: `${telemetry.telemetryEventName}.local_sink`,
    allowedFields: telemetry.safeFields,
    forbiddenFields: DENIED_SINK_FIELDS,
    sinkMode: "local_in_memory_redacted_sink",
    transport: "none",
    persistence: "none",
    osTelemetry: "forbidden",
    crashReporting: "forbidden",
    consoleOutput: "forbidden",
    fileOutput: "forbidden",
    clipboardOutput: "forbidden",
    debugOutput: "forbidden",
    deterministicShape: true,
    redactedInputRequired: true,
    boundedValueLengths: true,
    noRawIdentifiers: true,
    noFailurePayload: true,
    noKeyMaterial: true,
    noPrivateKeyMaterial: true,
    noTelegramAuthArtifact: true,
    noOsTelemetryHandles: true,
    noProductionMutation: true,
    noServerLifecycleMutation: true,
    noSilentTrustUpdate: true,
  };
}

const REQUIRED_DIAGNOSTIC_SINK_CASES: readonly DeviceLifecycleContactWarningNativeDiagnosticSinkCase[] =
  REQUIRED_TELEMETRY_CASES.map(diagnosticSinkCaseFromTelemetry);

function cloneDiagnosticSinkCase(
  sink: DeviceLifecycleContactWarningNativeDiagnosticSinkCase,
): DeviceLifecycleContactWarningNativeDiagnosticSinkCase {
  return {
    ...sink,
    allowedFields: [...sink.allowedFields],
    forbiddenFields: [...sink.forbiddenFields],
  };
}

function telemetryRedactionHarness(
  platform: DeviceLifecycleContactWarningNativeActionPlatform,
): DeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionHarnessDeclaration {
  const declaration = createDeviceLifecycleContactWarningNativePlatformAdapterTelemetryRedactionHarnessReferenceDeclarations()
    .find((candidate) => candidate.platform === platform);
  if (!declaration) {
    throw new Error(`missing contact-warning platform adapter telemetry/redaction declaration: ${platform}`);
  }
  return declaration;
}

function diagnosticSinkBindings(
  platform: DeviceLifecycleContactWarningNativeActionPlatform,
): DeviceLifecycleContactWarningNativeDiagnosticSinkBindings {
  return {
    telemetryRedactionHarnessSourceFile: PLATFORM_TELEMETRY_SOURCE_FILES[platform],
    diagnosticSinkHarnessSourceFile: PLATFORM_DIAGNOSTIC_SINK_SOURCE_FILES[platform],
    sharedDiagnosticSinkHarnessRef: "native/shared/contact-warning/contactWarningNativeDiagnosticSinkHarness.mjs",
    telemetryRedactionHarnessRef: PLATFORM_TELEMETRY_SOURCE_FILES[platform],
    diagnosticSinkInterface: PLATFORM_DIAGNOSTIC_SINK_INTERFACES[platform],
    diagnosticSinkContractRef: "docs/PROTOCOL.md#contact-lifecycle-warnings",
  };
}

function platformDeclaration(
  platform: DeviceLifecycleContactWarningNativeActionPlatform,
): DeviceLifecycleContactWarningNativeDiagnosticSinkHarnessDeclaration {
  return {
    v: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_HARNESS_VERSION,
    kind: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_HARNESS_KIND,
    platform,
    dependsOnTelemetryRedactionHarness:
      "device-lifecycle-contact-warning-native-platform-adapter-telemetry-redaction-harness",
    actionFixtureRef: DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF,
    networkAccess: "forbidden",
    productionMutation: "forbidden",
    persistentStorageWrites: "forbidden",
    telemetryRedactionHarness: telemetryRedactionHarness(platform),
    diagnosticSinkCases: REQUIRED_DIAGNOSTIC_SINK_CASES.map(cloneDiagnosticSinkCase),
    forbiddenSinkApis: FORBIDDEN_SINK_APIS,
    sinkSemantics: REQUIRED_SINK_SEMANTICS,
    platformDiagnosticSinkAdapters: REQUIRED_PLATFORM_DIAGNOSTIC_SINK_ADAPTERS[platform],
    bindings: diagnosticSinkBindings(platform),
    guards: {
      telemetryRedactionHarnessRequired: true,
      localInMemorySinkOnly: true,
      acceptsOnlyRedactedDiagnosticShape: true,
      deterministicShapeOnly: true,
      boundedValueLengths: true,
      noNetworkTelemetry: true,
      noPersistentTelemetry: true,
      noOsTelemetry: true,
      noCrashReportPayload: true,
      noConsoleDump: true,
      noFileWrite: true,
      noClipboardExport: true,
      noDebugExport: true,
      noRawIdentifiers: true,
      noFailurePayload: true,
      noKeyMaterial: true,
      noPrivateKeyMaterial: true,
      noTelegramAuthArtifacts: true,
      noProductionMutation: true,
      noServerLifecycleMutation: true,
      noSilentTrustUpdate: true,
    },
  };
}

export function createDeviceLifecycleContactWarningNativeDiagnosticSinkHarnessReferenceDeclarations():
  DeviceLifecycleContactWarningNativeDiagnosticSinkHarnessDeclaration[] {
  return DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS.map(platformDeclaration);
}

export function createDeviceLifecycleContactWarningNativeDiagnosticSinkFixtureSet():
  DeviceLifecycleContactWarningNativeDiagnosticSinkFixtureSet {
  return {
    v: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_HARNESS_VERSION,
    kind: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_HARNESS_FIXTURE_KIND,
    required_dependency_status: "native_contact_warning_platform_adapter_telemetry_redaction_harness_ready",
    required_platforms: DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS,
    required_telemetry_cases: REQUIRED_TELEMETRY_CASES,
    required_diagnostic_sink_cases: REQUIRED_DIAGNOSTIC_SINK_CASES.map(cloneDiagnosticSinkCase),
    forbidden_sink_apis: FORBIDDEN_SINK_APIS,
    denied_sink_fields: DENIED_SINK_FIELDS,
    required_sink_semantics: REQUIRED_SINK_SEMANTICS,
    required_platform_diagnostic_sink_adapters: REQUIRED_PLATFORM_DIAGNOSTIC_SINK_ADAPTERS,
    negative_fixture_cases: [
      {
        name: "missing-platform-adapter-telemetry-redaction",
        expected_issue_statuses: ["native_platform_adapter_telemetry_redaction_harness_missing"],
      },
      {
        name: "platform-adapter-telemetry-redaction-not-ready",
        expected_issue_statuses: ["native_platform_adapter_telemetry_redaction_harness_not_ready"],
      },
      {
        name: "missing-desktop-diagnostic-sink-harness",
        expected_issue_statuses: ["platform_missing"],
      },
      {
        name: "android-diagnostic-sink-order-drift",
        expected_issue_statuses: ["diagnostic_sink_case_order_mismatch"],
      },
      {
        name: "ios-diagnostic-sink-network-enabled",
        expected_issue_statuses: ["diagnostic_sink_policy_mismatch"],
      },
      {
        name: "desktop-sensitive-field-allowed",
        expected_issue_statuses: ["diagnostic_sink_sensitive_field_present"],
      },
      {
        name: "android-crash-report-enabled",
        expected_issue_statuses: ["diagnostic_sink_policy_mismatch"],
      },
      {
        name: "ios-private-key-redaction-missing",
        expected_issue_statuses: ["diagnostic_sink_redaction_missing"],
      },
      {
        name: "telemetry-redaction-harness-drift",
        expected_issue_statuses: ["telemetry_redaction_harness_mismatch"],
      },
      {
        name: "guard-disabled",
        expected_issue_statuses: ["diagnostic_sink_guard_missing"],
      },
    ],
  };
}

function issue(
  component: DeviceLifecycleContactWarningNativeDiagnosticSinkComponent,
  status: DeviceLifecycleContactWarningNativeDiagnosticSinkIssueStatus,
  detail: string,
  extras: Partial<Omit<DeviceLifecycleContactWarningNativeDiagnosticSinkIssue, "component" | "status" | "detail">> = {},
): DeviceLifecycleContactWarningNativeDiagnosticSinkIssue {
  return { component, status, detail, ...extras };
}

function isNativePlatform(value: string): value is DeviceLifecycleContactWarningNativeActionPlatform {
  return DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS.includes(
    value as DeviceLifecycleContactWarningNativeActionPlatform,
  );
}

function evaluateDependency(
  input: DeviceLifecycleContactWarningNativeDiagnosticSinkInput,
  issues: DeviceLifecycleContactWarningNativeDiagnosticSinkIssue[],
): DeviceLifecycleContactWarningNativeDiagnosticSinkEvaluation["dependency_status"] {
  const dependency = input.native_platform_adapter_telemetry_redaction_harness_evaluation;
  if (!dependency) {
    issues.push(issue(
      "native-platform-adapter-telemetry-redaction-harness",
      "native_platform_adapter_telemetry_redaction_harness_missing",
      "contact-warning native diagnostic sink requires telemetry/redaction evaluation",
    ));
    return "missing";
  }
  if (dependency.status !== "native_contact_warning_platform_adapter_telemetry_redaction_harness_ready") {
    issues.push(issue(
      "native-platform-adapter-telemetry-redaction-harness",
      "native_platform_adapter_telemetry_redaction_harness_not_ready",
      "contact-warning native diagnostic sink requires ready telemetry/redaction harness",
    ));
    return "not_ready";
  }
  return "native_contact_warning_platform_adapter_telemetry_redaction_harness_ready";
}

function diagnosticSinkPolicyIssues(
  sink: DeviceLifecycleContactWarningNativeDiagnosticSinkCase,
): DeviceLifecycleContactWarningNativeDiagnosticSinkIssueStatus[] {
  const statuses = new Set<DeviceLifecycleContactWarningNativeDiagnosticSinkIssueStatus>();
  if (sink.sinkMode !== "local_in_memory_redacted_sink" || sink.transport !== "none" || sink.persistence !== "none") {
    statuses.add("diagnostic_sink_policy_mismatch");
  }
  if (
    sink.osTelemetry !== "forbidden" ||
    sink.crashReporting !== "forbidden" ||
    sink.consoleOutput !== "forbidden" ||
    sink.fileOutput !== "forbidden" ||
    sink.clipboardOutput !== "forbidden" ||
    sink.debugOutput !== "forbidden"
  ) {
    statuses.add("diagnostic_sink_policy_mismatch");
  }
  if (!sink.deterministicShape || !sink.redactedInputRequired || !sink.boundedValueLengths) {
    statuses.add("diagnostic_sink_policy_mismatch");
  }
  if (
    !sink.noRawIdentifiers ||
    !sink.noFailurePayload ||
    !sink.noKeyMaterial ||
    !sink.noPrivateKeyMaterial ||
    !sink.noTelegramAuthArtifact ||
    !sink.noOsTelemetryHandles
  ) {
    statuses.add("diagnostic_sink_redaction_missing");
  }
  if (!sink.noProductionMutation || !sink.noServerLifecycleMutation || !sink.noSilentTrustUpdate) {
    statuses.add("diagnostic_sink_policy_mismatch");
  }
  for (const field of DENIED_SINK_FIELDS) {
    if (sink.allowedFields.includes(field)) {
      statuses.add("diagnostic_sink_sensitive_field_present");
    }
    if (!sink.forbiddenFields.includes(field)) {
      statuses.add("diagnostic_sink_redaction_missing");
    }
  }
  return [...statuses];
}

function evaluateDiagnosticSinkCases(
  declaration: DeviceLifecycleContactWarningNativeDiagnosticSinkHarnessDeclaration,
  issues: DeviceLifecycleContactWarningNativeDiagnosticSinkIssue[],
) {
  for (let index = 0; index < REQUIRED_DIAGNOSTIC_SINK_CASES.length; index += 1) {
    const required = REQUIRED_DIAGNOSTIC_SINK_CASES[index]!;
    const sameSlot = declaration.diagnosticSinkCases[index];
    if (sameSlot && sameSlot.caseName !== required.caseName) {
      issues.push(issue("native-diagnostic-sink-harness", "diagnostic_sink_case_order_mismatch", "contact-warning diagnostic sink case order drifted", {
        platform: declaration.platform,
        scenario: required.scenario,
      }));
    }
    const declared = declaration.diagnosticSinkCases.find((sink) => sink.caseName === required.caseName);
    if (!declared) {
      issues.push(issue("native-diagnostic-sink-harness", "diagnostic_sink_case_missing", "contact-warning diagnostic sink case is missing", {
        platform: declaration.platform,
        scenario: required.scenario,
      }));
      continue;
    }
    if (JSON.stringify(declared) !== JSON.stringify(required)) {
      issues.push(issue("native-diagnostic-sink-harness", "diagnostic_sink_case_mismatch", "contact-warning diagnostic sink case drifted", {
        platform: declaration.platform,
        scenario: required.scenario,
      }));
    }
    for (const status of diagnosticSinkPolicyIssues(declared)) {
      issues.push(issue("native-diagnostic-sink-harness", status, "contact-warning diagnostic sink policy is unsafe", {
        platform: declaration.platform,
        scenario: declared.scenario,
      }));
    }
  }
}

function evaluatePlatformDeclaration(
  declaration: DeviceLifecycleContactWarningNativeDiagnosticSinkHarnessDeclaration,
  issues: DeviceLifecycleContactWarningNativeDiagnosticSinkIssue[],
) {
  if (declaration.v !== DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_HARNESS_VERSION) {
    issues.push(issue("native-diagnostic-sink-harness", "diagnostic_sink_harness_version_mismatch", "contact-warning diagnostic sink harness version mismatch", { platform: declaration.platform }));
  }
  if (declaration.kind !== DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_HARNESS_KIND) {
    issues.push(issue("native-diagnostic-sink-harness", "diagnostic_sink_harness_kind_mismatch", "contact-warning diagnostic sink harness kind mismatch", { platform: declaration.platform }));
  }
  if (declaration.dependsOnTelemetryRedactionHarness !== "device-lifecycle-contact-warning-native-platform-adapter-telemetry-redaction-harness") {
    issues.push(issue("native-diagnostic-sink-harness", "dependency_mismatch", "contact-warning diagnostic sink must depend on telemetry/redaction harness", { platform: declaration.platform }));
  }
  if (declaration.actionFixtureRef !== DEVICE_LIFECYCLE_CONTACT_WARNING_ACTION_FIXTURE_REF) {
    issues.push(issue("native-diagnostic-sink-harness", "action_fixture_ref_mismatch", "contact-warning diagnostic sink must reference the action fixture", { platform: declaration.platform }));
  }
  if (declaration.networkAccess !== "forbidden" || declaration.productionMutation !== "forbidden") {
    issues.push(issue("native-diagnostic-sink-harness", "network_or_mutation_allowed", "contact-warning diagnostic sink must forbid network access and production mutation", { platform: declaration.platform }));
  }
  if (declaration.persistentStorageWrites !== "forbidden") {
    issues.push(issue("native-diagnostic-sink-harness", "persistent_storage_write_allowed", "contact-warning diagnostic sink must forbid persistent storage writes", { platform: declaration.platform }));
  }

  if (isNativePlatform(String(declaration.platform))) {
    const platform = String(declaration.platform) as DeviceLifecycleContactWarningNativeActionPlatform;
    if (JSON.stringify(declaration.telemetryRedactionHarness) !== JSON.stringify(telemetryRedactionHarness(platform))) {
      issues.push(issue("native-diagnostic-sink-harness", "telemetry_redaction_harness_mismatch", "contact-warning diagnostic sink telemetry/redaction harness drifted", { platform }));
    }
    for (const adapter of REQUIRED_PLATFORM_DIAGNOSTIC_SINK_ADAPTERS[platform]) {
      if (!declaration.platformDiagnosticSinkAdapters.includes(adapter)) {
        issues.push(issue("native-diagnostic-sink-harness", "platform_diagnostic_sink_adapter_missing", "contact-warning platform diagnostic sink adapter marker is missing", {
          platform,
          ref: adapter,
        }));
      }
    }
    for (const [key, value] of Object.entries(diagnosticSinkBindings(platform))) {
      if (declaration.bindings[key as keyof DeviceLifecycleContactWarningNativeDiagnosticSinkBindings] !== value) {
        issues.push(issue("native-diagnostic-sink-harness", "binding_missing", "contact-warning platform diagnostic sink binding drifted", {
          platform,
          ref: key,
        }));
      }
    }
  }

  evaluateDiagnosticSinkCases(declaration, issues);

  for (const api of FORBIDDEN_SINK_APIS) {
    if (!declaration.forbiddenSinkApis.includes(api)) {
      issues.push(issue("native-diagnostic-sink-harness", "forbidden_sink_api_missing", "contact-warning forbidden sink API is missing", {
        platform: declaration.platform,
        ref: api,
      }));
    }
  }

  for (const api of declaration.forbiddenSinkApis) {
    if (!(FORBIDDEN_SINK_APIS as readonly string[]).includes(api)) {
      issues.push(issue("native-diagnostic-sink-harness", "forbidden_sink_api_allowed", "contact-warning diagnostic sink contains an unknown forbidden API marker", {
        platform: declaration.platform,
        ref: api,
      }));
    }
  }

  for (const semantic of REQUIRED_SINK_SEMANTICS) {
    if (!declaration.sinkSemantics.includes(semantic)) {
      issues.push(issue("native-diagnostic-sink-harness", "sink_semantic_missing", "contact-warning diagnostic sink semantic is missing", {
        platform: declaration.platform,
        ref: semantic,
      }));
    }
  }

  for (const [guard, value] of Object.entries(declaration.guards)) {
    if (value !== true) {
      issues.push(issue("native-diagnostic-sink-harness", "diagnostic_sink_guard_missing", "contact-warning diagnostic sink guard is disabled", {
        platform: declaration.platform,
        ref: guard,
      }));
    }
  }
}

export function evaluateDeviceLifecycleContactWarningNativeDiagnosticSinkHarness(
  input: DeviceLifecycleContactWarningNativeDiagnosticSinkInput,
): DeviceLifecycleContactWarningNativeDiagnosticSinkEvaluation {
  const issues: DeviceLifecycleContactWarningNativeDiagnosticSinkIssue[] = [];
  const dependencyStatus = evaluateDependency(input, issues);
  const seenPlatforms = new Set<string>();

  for (const declaration of input.diagnosticSinkHarnesses) {
    const platform = String(declaration.platform);
    if (!isNativePlatform(platform)) {
      issues.push(issue("native-diagnostic-sink-harness", "unsupported_platform", "contact-warning diagnostic sink uses an unsupported platform", { platform }));
    } else if (seenPlatforms.has(platform)) {
      issues.push(issue("native-diagnostic-sink-harness", "duplicate_platform", "contact-warning diagnostic sink platform is duplicated", { platform }));
    } else {
      seenPlatforms.add(platform);
    }
    evaluatePlatformDeclaration(declaration, issues);
  }

  for (const platform of DEVICE_LIFECYCLE_CONTACT_WARNING_NATIVE_ACTION_PLATFORMS) {
    if (!seenPlatforms.has(platform)) {
      issues.push(issue("native-diagnostic-sink-harness", "platform_missing", "contact-warning diagnostic sink is missing a required platform", { platform }));
    }
  }

  if (issues.length === 0) {
    return {
      status: "native_contact_warning_diagnostic_sink_harness_ready",
      dependency_status: "native_contact_warning_platform_adapter_telemetry_redaction_harness_ready",
      issues: [],
    };
  }
  return {
    status: "not_ready",
    dependency_status: dependencyStatus,
    issues,
  };
}
