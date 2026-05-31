import {
  CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_REPLAY_OVERFLOW_CASES,
} from "./contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness.mjs";

export const CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_EXPIRY_HARNESS_MARKER =
  "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_expiry_harness";

export const CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_EXPIRY_HARNESS_SOURCE_MARKERS = [
  "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_expiry_harness",
  "CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_EXPIRY_HARNESS",
  "typed_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_expiry_harness",
  "diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_expiry_cases",
  "retention_replay_overflow_harness_required",
  "monotonic_local_clock",
  "ttl_expired_local_cleanup",
  "drop_expired_without_export",
  "expired_locally_without_export",
  "removed_from_in_memory_ring",
  "no_op_expired_payload_absent",
  "retention_slot_payload_hash_and_expiry_time",
  "retention_ttl_pinned",
  "cleanup_after_ttl_only",
  "expired_payload_removed",
  "repeated_cleanup_idempotent",
  "no_expired_payload_replay",
  "no_queue_growth_beyond_cap",
  "no_export_on_cleanup",
  "no_platform_output_on_cleanup",
  "no_os_telemetry_on_cleanup",
  "no_server_lifecycle_mutation",
  "no_silent_trust_update",
];

const REDACTED_TTL_CLEANUP_EXPIRY_FIELDS =
  CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_REPLAY_OVERFLOW_CASES[0].sensitiveFieldsAbsent;

function ttlCleanupExpiryCase(source) {
  return {
    caseName: `ttl_cleanup_expiry_${source.caseName}`,
    stepIndex: source.stepIndex,
    scenario: source.scenario,
    action: source.action,
    sourceReplayOverflowCaseName: source.caseName,
    sourceRetentionCaseName: source.sourceRetentionCaseName,
    sourceTelemetryCaseName: source.sourceTelemetryCaseName,
    sourceFailureCaseName: source.sourceFailureCaseName,
    sourceReplayCaseName: source.sourceReplayCaseName,
    sourcePayloadTraceStepIndex: source.sourcePayloadTraceStepIndex,
    adapterEventName: source.adapterEventName,
    scenarioEventName: source.scenarioEventName,
    diagnosticPayloadKind: source.diagnosticPayloadKind,
    diagnosticEventName: `${source.diagnosticEventName}.ttl_cleanup_expiry`,
    retentionSlotKey: source.retentionSlotKey,
    retentionQueueName: "contact_warning_redacted_diagnostic_payload_local_ring",
    maxRetainedPayloads: 32,
    retentionTtlMs: 300000,
    ttlClock: "monotonic_local_clock",
    ttlExpiryTrigger: "ttl_expired_local_cleanup",
    cleanupPolicy: "drop_expired_without_export",
    expiredPayloadResult: "expired_locally_without_export",
    cleanupResult: "removed_from_in_memory_ring",
    repeatedCleanupResult: "no_op_expired_payload_absent",
    cleanupIdempotencyScope: "retention_slot_payload_hash_and_expiry_time",
    cleanupWindowMs: 300000,
    localOnly: true,
    boundedInMemory: true,
    volatileRetentionOnly: true,
    deterministicTtlCleanupExpiry: true,
    ttlPinned: true,
    cleanupAfterTtlOnly: true,
    expiredPayloadRemoved: true,
    repeatedCleanupIdempotent: true,
    noExpiredPayloadReplay: true,
    noQueueGrowthBeyondCap: true,
    dropWithoutExport: true,
    noPersistentStorageWrites: true,
    noExportOnCleanup: true,
    noPlatformOutputOnCleanup: true,
    noOsTelemetryOnCleanup: true,
    noNetworkOnCleanup: true,
    noProductionMutationOnCleanup: true,
    noServerLifecycleMutationOnCleanup: true,
    noSilentTrustUpdateOnCleanup: true,
    noIdentifierFields: true,
    noFailurePayloads: true,
    noSecrets: true,
    noOsHandleFields: true,
    noTelegramAuthArtifact: true,
    sensitiveFieldsAbsent: REDACTED_TTL_CLEANUP_EXPIRY_FIELDS,
  };
}

export const CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_EXPIRY_CASES =
  CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_REPLAY_OVERFLOW_CASES.map(ttlCleanupExpiryCase);

const FORBIDDEN_TTL_CLEANUP_EXPIRY_ACTIONS = [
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
  "database_write",
  "file_write",
  "mutation_request",
  "server_lifecycle_mutation",
  "silent_trust_update",
  "identifier_export",
  "os_handle_export",
  "payload_export",
  "diagnostic_export",
  "failure_payload_export",
  "secret_export",
  "raw_payload_export",
  "unbounded_queue_growth",
  "signal_amplification",
  "log_amplification",
  "timer_handle_export",
  "background_cleanup_worker",
];

const REQUIRED_SOURCE_FILES = [
  "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness.mjs",
  "native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness.mjs",
  "native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness.mjs",
  "native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness.mjs",
  "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness.mjs",
  "native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness.mjs",
  "native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness.mjs",
  "native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness.mjs",
];

const PLATFORM_PAYLOAD_TTL_CLEANUP_EXPIRY_INTERFACES = {
  android: "AndroidContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness",
  ios: "IosContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness",
  desktop: "DesktopContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness",
};

export function createContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness(
  platform,
  retentionReplayOverflowHarness,
) {
  const retentionReplayOverflowHarnessSourceFile =
    `native/${platform}/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness.mjs`;
  const retentionTtlCleanupExpiryHarnessSourceFile =
    `native/${platform}/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness.mjs`;

  return {
    v: 1,
    kind: "device-lifecycle-contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-expiry-harness",
    platform,
    harnessName:
      `phantom-${platform}-contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-expiry-harness`,
    harnessMarker: CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_EXPIRY_HARNESS_MARKER,
    dependsOnRetentionReplayOverflowHarness:
      "device-lifecycle-contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness",
    actionFixtureRef: "tests/fixtures/device-lifecycle-contact-warning-actions.v1.json",
    networkAccess: "forbidden",
    productionMutation: "forbidden",
    persistentStorageWrites: "forbidden",
    bridgeTransport: "local_in_process_native_bridge",
    retentionReplayOverflowHarness,
    ttlCleanupExpiryCases: CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_EXPIRY_CASES,
    forbiddenTtlCleanupExpiryActions: FORBIDDEN_TTL_CLEANUP_EXPIRY_ACTIONS,
    forbiddenTtlCleanupExpiryFields: REDACTED_TTL_CLEANUP_EXPIRY_FIELDS,
    sourceFiles: REQUIRED_SOURCE_FILES,
    bindings: {
      retentionReplayOverflowHarnessSourceFile,
      retentionTtlCleanupExpiryHarnessSourceFile,
      sharedRetentionTtlCleanupExpiryHarnessRef:
        "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness.mjs",
      retentionReplayOverflowHarnessRef: retentionReplayOverflowHarnessSourceFile,
      payloadRetentionTtlCleanupExpiryInterface: PLATFORM_PAYLOAD_TTL_CLEANUP_EXPIRY_INTERFACES[platform],
      ttlCleanupExpiryContractRef: "docs/PROTOCOL.md#contact-lifecycle-warnings",
    },
    guards: {
      retentionReplayOverflowHarnessRequired: true,
      cleanupCasesMirrorReplayOverflowCases: true,
      deterministicTtlCleanupExpiry: true,
      retentionTtlPinned: true,
      cleanupAfterTtlOnly: true,
      expiredPayloadRemoved: true,
      repeatedCleanupIdempotent: true,
      noExpiredPayloadReplay: true,
      noQueueGrowthBeyondCap: true,
      localInProcessOnly: true,
      boundedInMemory: true,
      volatileRetentionOnly: true,
      noPersistentStorageWrites: true,
      noExport: true,
      noPlatformOutput: true,
      noOsTelemetry: true,
      noNetworkRequests: true,
      noProductionMutation: true,
      noServerLifecycleMutation: true,
      noSilentTrustUpdate: true,
      noIdentifiers: true,
      noOsTelemetryHandles: true,
      noFailurePayloads: true,
      noSecrets: true,
      noTelegramAuthArtifacts: true,
      noBackgroundUpload: true,
    },
  };
}
