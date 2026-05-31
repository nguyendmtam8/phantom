# Native Token Bootstrap Native Local Confirmation Bridge API Diagnostic Sink Platform Adapter Payload Retention TTL Cleanup/Expiry Harness

This document defines the typed native bridge API diagnostic sink platform adapter payload retention TTL cleanup/expiry harness for Android, iOS, and desktop while production token-bootstrap issuance remains disabled.

The guard is named `native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_expiry_harness`.

It is a typed native bridge API diagnostic sink platform adapter payload retention TTL cleanup/expiry harness behind the checked diagnostic sink platform adapter payload retention replay/overflow harness. It does not mount a public endpoint, does not expose native token issuance, and keeps production in `challenge_submit_public/disabled`.

## Source Files

- `src/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness.ts`
- `native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness.mjs`
- `native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness.mjs`
- `native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness.mjs`
- `native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionTtlCleanupExpiryHarness.mjs`
- `tests/fixtures/native-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-expiry-harness.v1.json`
- `tests/device-lifecycle-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-expiry-harness.test.ts`
- `scripts/check-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-expiry-harness.js`

## TTL Cleanup/Expiry Cases

Every TTL cleanup/expiry case mirrors a checked retention replay/overflow case.

Each case must prove:

- retention stays in the `redacted_diagnostic_payload_local_ring`;
- the buffer remains capped at 8 payloads;
- each payload remains capped at 1024 bytes;
- retention TTL remains 300000 ms;
- cleanup uses a monotonic local clock;
- TTL expired local cleanup is the only cleanup trigger;
- expired payloads are removed from the in-memory ring;
- expired payload handling returns `expired_locally_without_export`;
- cleanup returns `removed_from_in_memory_ring`;
- repeated cleanup returns `no_op_expired_payload_absent`;
- cleanup idempotency scope remains `retention_queue_payload_hash_and_expiry_time`;
- cleanup never replays an expired payload;
- cleanup is repeated cleanup idempotent;
- there is no queue growth beyond cap;
- there are no persistent storage writes;
- there is no export;
- there is no OS telemetry;
- there is no network request;
- there is no production mutation;
- there is no token issuance;
- there is no public token issuance.

Markers that must stay visible in declarations include `monotonic_local_clock`, `ttl_expired_local_cleanup`, `expired_locally_without_export`, `removed_from_in_memory_ring`, `repeated_cleanup_idempotent`, `no_expired_payload_replay`, and `retention_ttl_pinned`.

In prose, this is monotonic local clock based TTL expired local cleanup: expired locally without export, removed from in-memory ring, repeated cleanup idempotent, and no expired payload replay.

## Sensitive Field Exclusions

TTL cleanup/expiry payload handling must remain redacted and must not include:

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
npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-ttl-cleanup-expiry-harness
```

The check imports compiled `dist`, imports Android/iOS/desktop `.mjs` declarations, verifies the canonical fixture, checks `README`/CI/deploy wiring through source markers, and rejects runtime issuance references in the current public server source.

Emergency skip is allowed only for a documented emergency:

```bash
CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_TTL_CLEANUP_EXPIRY_HARNESS=0
```

Skipping this check must not be treated as permission to mount runtime issuance.
