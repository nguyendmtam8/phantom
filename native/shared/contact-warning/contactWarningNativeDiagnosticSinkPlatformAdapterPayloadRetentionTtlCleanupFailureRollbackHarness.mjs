import {
  CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_EXPIRY_CASES,
} from "./contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness.mjs";

export const CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_FAILURE_ROLLBACK_HARNESS_MARKER =
  "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_failure_rollback_harness";

export const CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_FAILURE_ROLLBACK_HARNESS_SOURCE_MARKERS = [
  "native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_failure_rollback_harness",
  "CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_FAILURE_ROLLBACK_HARNESS",
  "typed_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_failure_rollback_harness",
  "diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_failure_rollback_cases",
  "retention_ttl_cleanup_expiry_harness_required",
  "ttl_cleanup_expiry_failure_or_partial_cleanup_error",
  "cleanup_rejected_and_rolled_back_locally",
  "rollback_required",
  "rollback_idempotent",
  "partial_cleanup_rolled_back",
  "expired_payload_not_restored",
  "no_expired_payload_replay",
  "no_queue_growth_beyond_cap",
  "no_persistent_storage_writes",
  "no_export_on_failure",
  "no_platform_output_on_failure",
  "no_os_telemetry_on_failure",
  "no_server_lifecycle_mutation",
  "no_silent_trust_update",
];

const REDACTED_FAILURE_ROLLBACK_FIELDS =
  CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_EXPIRY_CASES[0].sensitiveFieldsAbsent;

function failureRollbackCase(source) {
  return {
    caseName: `ttl_cleanup_failure_rollback_${source.caseName}`,
    stepIndex: source.stepIndex,
    scenario: source.scenario,
    action: source.action,
    sourceTtlCleanupExpiryCaseName: source.caseName,
    sourceReplayOverflowCaseName: source.sourceReplayOverflowCaseName,
    sourceRetentionCaseName: source.sourceRetentionCaseName,
    sourceTelemetryCaseName: source.sourceTelemetryCaseName,
    sourceFailureCaseName: source.sourceFailureCaseName,
    sourceReplayCaseName: source.sourceReplayCaseName,
    sourcePayloadTraceStepIndex: source.sourcePayloadTraceStepIndex,
    adapterEventName: source.adapterEventName,
    scenarioEventName: source.scenarioEventName,
    diagnosticPayloadKind: source.diagnosticPayloadKind,
    retentionSlotKey: source.retentionSlotKey,
    retentionQueueName: "contact_warning_redacted_diagnostic_payload_local_ring",
    maxRetainedPayloads: 32,
    retentionTtlMs: 300000,
    ttlClock: "monotonic_local_clock",
    cleanupFailureTrigger: "ttl_cleanup_expiry_failure_or_partial_cleanup_error",
    failureResult: "cleanup_rejected_and_rolled_back_locally",
    rollbackPolicy: "drop_expired_without_export_and_preserve_ring_cap",
    retryPolicy: "retry_only_after_reloading_ttl_expiry_case",
    cleanupIdempotencyScope: "retention_slot_payload_hash_and_expiry_time",
    localOnly: true,
    boundedInMemory: true,
    volatileRetentionOnly: true,
    deterministicTtlCleanupFailureRollback: true,
    ttlPinned: true,
    cleanupFailureRejected: true,
    rollbackRequired: true,
    rollbackIdempotent: true,
    partialCleanupRolledBack: true,
    expiredPayloadNotRestored: true,
    noExpiredPayloadReplay: true,
    noQueueGrowthBeyondCap: true,
    dropWithoutExport: true,
    noPersistentStorageWrites: true,
    noExportOnFailure: true,
    noPlatformOutputOnFailure: true,
    noOsTelemetryOnFailure: true,
    noNetworkOnFailure: true,
    noProductionMutationOnFailure: true,
    noServerLifecycleMutationOnFailure: true,
    noSilentTrustUpdateOnFailure: true,
    noIdentifierFieldsOnFailure: true,
    noFailurePayloads: true,
    noSecrets: true,
    noOsHandleFieldsOnFailure: true,
    noTelegramAuthArtifact: true,
    sensitiveFieldsAbsent: REDACTED_FAILURE_ROLLBACK_FIELDS,
  };
}

export const CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_FAILURE_ROLLBACK_CASES =
  CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_EXPIRY_CASES.map(failureRollbackCase);

const FORBIDDEN_FAILURE_ROLLBACK_ACTIONS = [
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
  "expired_payload_restore",
  "partial_cleanup_commit",
  "unbounded_queue_growth",
  "queue_growth_after_failure",
  "timer_handle_export",
  "background_cleanup_worker",
];

const REQUIRED_SOURCE_FILES = [
  "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness.mjs",
  "native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness.mjs",
  "native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness.mjs",
  "native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness.mjs",
  "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness.mjs",
  "native/android/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness.mjs",
  "native/ios/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness.mjs",
  "native/desktop/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness.mjs",
];

const PLATFORM_TTL_CLEANUP_FAILURE_ROLLBACK_INTERFACES = {
  android: "AndroidContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness",
  ios: "IosContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness",
  desktop: "DesktopContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness",
};

export function createContactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness(
  platform,
  ttlCleanupExpiryHarness,
) {
  const ttlCleanupExpiryHarnessSourceFile =
    `native/${platform}/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness.mjs`;
  const ttlCleanupFailureRollbackHarnessSourceFile =
    `native/${platform}/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness.mjs`;

  return {
    v: 1,
    kind: "device-lifecycle-contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-failure-rollback-harness",
    platform,
    harnessName:
      `phantom-${platform}-contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-failure-rollback-harness`,
    harnessMarker: CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_FAILURE_ROLLBACK_HARNESS_MARKER,
    dependsOnTtlCleanupExpiryHarness:
      "device-lifecycle-contact-warning-native-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-expiry-harness",
    actionFixtureRef: "tests/fixtures/device-lifecycle-contact-warning-actions.v1.json",
    networkAccess: "forbidden",
    productionMutation: "forbidden",
    persistentStorageWrites: "forbidden",
    bridgeTransport: "local_in_process_native_bridge",
    ttlCleanupExpiryHarness,
    ttlCleanupFailureRollbackCases: CONTACT_WARNING_NATIVE_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_FAILURE_ROLLBACK_CASES,
    forbiddenFailureRollbackActions: FORBIDDEN_FAILURE_ROLLBACK_ACTIONS,
    forbiddenFailureRollbackFields: REDACTED_FAILURE_ROLLBACK_FIELDS,
    sourceFiles: REQUIRED_SOURCE_FILES,
    bindings: {
      ttlCleanupExpiryHarnessSourceFile,
      ttlCleanupFailureRollbackHarnessSourceFile,
      sharedTtlCleanupFailureRollbackHarnessRef:
        "native/shared/contact-warning/contactWarningNativeDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupFailureRollbackHarness.mjs",
      ttlCleanupExpiryHarnessRef: ttlCleanupExpiryHarnessSourceFile,
      payloadRetentionTtlCleanupFailureRollbackInterface:
        PLATFORM_TTL_CLEANUP_FAILURE_ROLLBACK_INTERFACES[platform],
      rollbackContractRef: "docs/PROTOCOL.md#contact-lifecycle-warnings",
    },
    guards: {
      ttlCleanupExpiryHarnessRequired: true,
      failureCasesMirrorTtlCleanupExpiryCases: true,
      deterministicTtlCleanupFailureRollback: true,
      retentionTtlPinned: true,
      localInProcessOnly: true,
      boundedInMemory: true,
      volatileRetentionOnly: true,
      cleanupFailureRejected: true,
      rollbackRequired: true,
      rollbackIdempotent: true,
      partialCleanupRolledBack: true,
      expiredPayloadNotRestored: true,
      noExpiredPayloadReplay: true,
      noQueueGrowthBeyondCap: true,
      noPersistentStorageWrites: true,
      noExportOnFailure: true,
      noPlatformOutputOnFailure: true,
      noOsTelemetryOnFailure: true,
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
