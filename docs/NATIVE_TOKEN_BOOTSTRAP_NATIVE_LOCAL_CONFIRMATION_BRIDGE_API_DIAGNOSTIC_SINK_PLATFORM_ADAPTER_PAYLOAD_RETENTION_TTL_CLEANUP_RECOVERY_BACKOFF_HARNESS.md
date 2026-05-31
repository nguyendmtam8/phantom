# Native Token Bootstrap Native Local Confirmation Bridge API Diagnostic Sink Platform Adapter Payload Retention TTL Cleanup Recovery/Backoff Harness

This document defines the typed native bridge API diagnostic sink platform adapter payload retention TTL cleanup recovery/backoff harness for Android, iOS, and desktop while production token-bootstrap issuance remains disabled.

The guard is named `native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_backoff_harness`.

It is a typed native bridge API diagnostic sink platform adapter payload retention TTL cleanup recovery/backoff harness behind the checked diagnostic sink platform adapter payload retention TTL cleanup recovery/retry harness. It does not mount a public endpoint, does not expose native token issuance, and keeps production in `challenge_submit_public/disabled`.

## Source Files

- `src/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness.ts`
- `native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness.mjs`
- `native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness.mjs`
- `native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness.mjs`
- `native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupRecoveryBackoffHarness.mjs`
- `tests/fixtures/native-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-backoff-harness.v1.json`
- `tests/device-lifecycle-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-backoff-harness.test.ts`
- `scripts/check-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-backoff-harness.js`

## TTL Cleanup Recovery/Backoff Cases

Every TTL cleanup recovery/backoff case mirrors a checked TTL cleanup recovery/retry case.

Each case must prove:

- retention stays in the `redacted_diagnostic_payload_local_ring`;
- the buffer remains capped at 8 payloads;
- each payload remains capped at 1024 bytes;
- retention TTL remains 300000 ms;
- cleanup uses `monotonic_local_clock`;
- retry after TTL cleanup recovery/retry is rejected locally;
- bounded backoff after TTL cleanup recovery/retry uses `[250, 1000, 5000]` ms and a maximum of 3 attempts;
- bounded local backoff without timer spin is the only retry policy;
- retry suppressed during backoff;
- cleanup rejected and rolled back locally is the only failure result;
- rollback target remains `challenge_submit_public/disabled`;
- rollback policy stays drop-without-export and preserves the ring cap;
- retry is allowed only after reloading the checked TTL expiry case;
- rollback required;
- rollback idempotent;
- expired payload not restored;
- no expired payload replay;
- no queue growth beyond cap;
- no CPU spin;
- no timer spin;
- no signal amplification;
- no persistent storage writes;
- no export on failure;
- no export on backoff;
- no OS telemetry on failure;
- no OS telemetry on backoff;
- no network request;
- no production mutation;
- no token issuance;
- no public token issuance.

Markers that must stay visible in declarations include `retry_after_ttl_cleanup_recovery_retry`, `bounded_backoff_after_ttl_cleanup_recovery_retry`, `bounded_local_backoff_without_timer_spin`, `retry_suppressed_during_backoff`, `cleanup_rejected_and_rolled_back_locally`, `rollback_required`, `rollback_idempotent`, `expired_payload_not_restored`, `no_expired_payload_replay`, `no_queue_growth_beyond_cap`, `no_cpu_spin`, `no_timer_spin`, `no_signal_amplification`, `no_export_on_failure`, `no_export_on_backoff`, `no_os_telemetry_on_failure`, and `no_os_telemetry_on_backoff`.

## Sensitive Field Exclusions

TTL cleanup recovery/backoff handling must remain redacted and must not include:

- challenge secrets, refs, or nonces;
- signed envelopes;
- plaintext lifecycle tokens or token hashes;
- signing private keys or device private keys;
- Telegram init data, Telegram user IDs, or bot tokens;
- account, user, device, session, IP, or user-agent identifiers;
- OS telemetry handles, crash handles, console handles, file handles, clipboard handles, or debug handles;
- timer handles, cleanup thread handles, network, mutation, issuance, or public token issuance fields.

## Deployment Gate

Run:

```bash
npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-recovery-backoff-harness
```

The check imports compiled `dist`, imports Android/iOS/desktop `.mjs` declarations, verifies the canonical fixture, checks CI/deploy wiring through source markers, and rejects runtime issuance references in the current public server source.

Emergency skip is allowed only for a documented emergency:

```bash
CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_RECOVERY_BACKOFF_HARNESS=0
```

Skipping this check must not be treated as permission to mount runtime issuance.



