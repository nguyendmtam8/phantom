import {
  CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_TRACE,
} from "./contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtures.mjs";

export const CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_REPLAY_IDEMPOTENCY_HARNESS_MARKER =
  "native_contact_warning_diagnostic_sink_platform_adapter_payload_replay_idempotency_harness";

export const CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_REPLAY_IDEMPOTENCY_HARNESS_SOURCE_MARKERS = [
  "native_contact_warning_diagnostic_sink_platform_adapter_payload_replay_idempotency_harness",
  "CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_REPLAY_IDEMPOTENCY_HARNESS",
  "typed_contact_warning_diagnostic_sink_platform_adapter_payload_replay_idempotency_harness",
  "diagnostic_sink_platform_adapter_payload_replay_cases",
  "payload_fixtures_required",
  "idempotency_key",
  "replay_safe",
  "drop_without_export",
  "no_export_on_replay",
  "no_platform_output_on_replay",
  "no_os_telemetry_on_replay",
  "no_identifier_fields",
  "no_os_handle_fields",
  "no_mutation_on_replay",
  "no_server_lifecycle_mutation",
  "no_silent_trust_update",
];

const EXTRA_ABSENT_REPLAY_FIELDS = [
  "replay_network_request",
  "replay_mutation_request",
  "replay_server_lifecycle_mutation",
  "replay_silent_trust_update",
  "replay_export_handle",
  "replay_os_telemetry_handle",
];

const FORBIDDEN_REPLAY_ACTIONS = [
  "os_network_telemetry_call",
  "os_telemetry_call",
  "os_crash_reporting_call",
  "os_console_dump_call",
  "os_file_write_call",
  "os_clipboard_export_call",
  "os_debug_export_call",
  "background_upload_call",
  "network_request",
  "platform_output",
  "production_mutation",
  "persistent_storage_write",
  "mutation_request",
  "server_lifecycle_mutation",
  "silent_trust_update",
  "identifier_export",
  "failure_payload_export",
  "secret_export",
  "os_handle_export",
];

const REQUIRED_SOURCE_FILES = [
  "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness.mjs",
  "native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness.mjs",
  "native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness.mjs",
  "native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness.mjs",
  "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtures.mjs",
  "native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtures.mjs",
  "native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtures.mjs",
  "native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtures.mjs",
];

const PLATFORM_PAYLOAD_REPLAY_INTERFACES = {
  android: "AndroidContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness",
  ios: "IosContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness",
  desktop: "DesktopContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness",
};

function absentReplayFields(source) {
  return [...source.sensitiveFieldsAbsent, ...EXTRA_ABSENT_REPLAY_FIELDS];
}

function replayCase(source) {
  return {
    caseName: `duplicate_${source.caseName}`,
    stepIndex: source.stepIndex,
    scenario: source.scenario,
    action: source.action,
    sourcePayloadTraceStepIndex: source.stepIndex,
    sourcePayloadCaseName: source.caseName,
    adapterEventName: source.adapterEventName,
    scenarioEventName: source.scenarioEventName,
    requestPayloadKind: source.request.kind,
    responsePayloadKind: source.response.kind,
    firstResult: "redacted_payload_dropped_without_export",
    replayResult: "same_redacted_drop_result_returned",
    expectedIdempotencyKey:
      `cw-diagnostic-sink-platform-adapter-payload-idem:${source.stepIndex}:${source.adapterEventName}:${source.request.kind}`,
    replayPolicy: "same_payload_hash_drop_without_export",
    idempotent: true,
    localOnly: true,
    dropWithoutExport: true,
    replaySafe: true,
    noExportOnReplay: true,
    noPlatformOutputOnReplay: true,
    noOsTelemetryOnReplay: true,
    noNetworkOnReplay: true,
    noProductionMutationOnReplay: true,
    noPersistentStorageWritesOnReplay: true,
    noServerLifecycleMutationOnReplay: true,
    noSilentTrustUpdateOnReplay: true,
    noIdentifierFieldsOnReplay: true,
    noFailurePayloadsOnReplay: true,
    noSecretsOnReplay: true,
    noOsHandleFieldsOnReplay: true,
    sensitiveFieldsAbsent: absentReplayFields(source),
  };
}

export const CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_REPLAY_CASES =
  CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_TRACE.map(replayCase);

export function createContactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness(
  platform,
  payloadFixtures,
) {
  const payloadFixtureSourceFile =
    `native/${platform}/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadFixtures.mjs`;
  const replayHarnessSourceFile =
    `native/${platform}/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness.mjs`;

  return {
    v: 1,
    kind: "device-lifecycle-contact-warning-native-diagnostic-sink-platform-adapter-payload-replay-idempotency-harness",
    platform,
    harnessName:
      `phantom-${platform}-contact-warning-native-diagnostic-sink-platform-adapter-payload-replay-idempotency-harness`,
    harnessMarker: CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_REPLAY_IDEMPOTENCY_HARNESS_MARKER,
    dependsOnPayloadFixtures:
      "device-lifecycle-contact-warning-native-diagnostic-sink-platform-adapter-payload-fixtures",
    actionFixtureRef: "tests/fixtures/device-lifecycle-contact-warning-actions.v1.json",
    networkAccess: "forbidden",
    productionMutation: "forbidden",
    persistentStorageWrites: "forbidden",
    payloadFixtures,
    replayCases: CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_REPLAY_CASES,
    forbiddenReplayActions: FORBIDDEN_REPLAY_ACTIONS,
    sourceFiles: REQUIRED_SOURCE_FILES,
    bindings: {
      payloadFixtureSourceFile,
      replayHarnessSourceFile,
      sharedReplayHarnessRef:
        "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadReplayIdempotencyHarness.mjs",
      payloadFixtureRef: payloadFixtureSourceFile,
      payloadReplayInterface: PLATFORM_PAYLOAD_REPLAY_INTERFACES[platform],
      idempotencyContractRef: "docs/PROTOCOL.md#contact-lifecycle-warnings",
    },
    guards: {
      payloadFixturesRequired: true,
      replayCasesMirrorPayloadTrace: true,
      idempotencyKeysPinned: true,
      localInProcessOnly: true,
      dropWithoutExportOnly: true,
      noExportOnReplay: true,
      noPlatformOutputOnReplay: true,
      noOsTelemetryOnReplay: true,
      noNetworkRequests: true,
      noProductionMutation: true,
      noPersistentStorageWrites: true,
      noServerLifecycleMutation: true,
      noSilentTrustUpdate: true,
      noIdentifiers: true,
      noFailurePayloads: true,
      noSecrets: true,
      noOsTelemetryHandles: true,
      noBackgroundUpload: true,
    },
  };
}
