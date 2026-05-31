# Native Token Bootstrap Native Local Confirmation Bridge API Diagnostic Sink Platform Adapter Payload Retention Replay/Overflow Harness

This document defines the typed native bridge API diagnostic sink platform adapter payload retention replay/overflow harness for Android, iOS, and desktop while production token-bootstrap issuance remains disabled.

The guard is named `native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_replay_overflow_harness`.

It is a typed native bridge API diagnostic sink platform adapter payload retention replay/overflow harness behind the checked diagnostic sink platform adapter payload retention/backpressure harness. It does not mount a public endpoint, does not expose native token issuance, and keeps production in `challenge_submit_public/disabled`.

## Source Files

- `src/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness.ts`
- `native/shared/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness.mjs`
- `native/android/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness.mjs`
- `native/ios/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness.mjs`
- `native/desktop/token-bootstrap/tokenBootstrapLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionReplayOverflowHarness.mjs`
- `tests/fixtures/native-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness.v1.json`
- `tests/device-lifecycle-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness.test.ts`
- `scripts/check-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness.js`

## Replay Overflow Cases

Every replay/overflow case mirrors a checked retention/backpressure case.

Each case must prove:

- repeat overflow handling is deterministic;
- buffer full events inside the replay window produce the same backpressure result;
- `overflowReplayCount` is pinned to `3`;
- `bufferFullReplayWindowMs` is pinned to `300000`;
- retention stays in the `redacted_diagnostic_payload_local_ring`;
- the buffer remains capped at 8 payloads;
- each payload remains capped at 1024 bytes;
- retention TTL remains 300000 ms;
- overflow policy remains `drop_newest_without_export`;
- repeated overflow returns `dropped_locally_with_backpressure_signal`;
- the backpressure signal remains `deterministic_backpressure_signal`;
- the drop reason remains `diagnostic_payload_buffer_full`;
- the amplification policy remains `coalesce_repeated_overflow_signal`;
- replay idempotency scope remains `retention_queue_and_payload_hash`;
- there is no signal amplification;
- there is no queue growth beyond cap;
- there are no persistent storage writes;
- there is no export;
- there is no OS telemetry;
- there is no network request;
- there is no production mutation;
- there is no token issuance;
- there is no public token issuance.

## Sensitive Field Exclusions

Replay/overflow payload handling must remain redacted and must not include:

- challenge secrets, refs, or nonces;
- signed envelopes;
- plaintext lifecycle tokens or token hashes;
- signing private keys or device private keys;
- Telegram init data, Telegram user IDs, or bot tokens;
- account, user, device, session, IP, or user-agent identifiers;
- OS telemetry handles, crash handles, console handles, file handles, clipboard handles, or debug handles;
- network, mutation, issuance, or public token issuance fields.

## Deployment Gate

Run:

```bash
npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-replay-overflow-harness
```

The check imports compiled `dist`, imports Android/iOS/desktop `.mjs` declarations, verifies the canonical fixture, checks `README`/CI/deploy wiring through source markers, and rejects runtime issuance references in the current public server source.

Emergency skip is allowed only for a documented emergency:

```bash
CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_REPLAY_OVERFLOW_HARNESS=0
```

Skipping this check must not be treated as permission to mount runtime issuance.
