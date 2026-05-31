# Native Token Bootstrap Diagnostic Sink Platform Adapter Payload Replay/Idempotency Harness

This document defines the `native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_replay_idempotency_harness` layer for Phantom native token bootstrap.

It is a deterministic local-only contract for typed native bridge API diagnostic sink platform adapter payload replay/idempotency harnesses. It sits after the checked diagnostic sink platform adapter payload fixtures and before any real Android, iOS, or desktop diagnostic adapter payload handler can be treated as replay-safe.

## Purpose

The typed native bridge API diagnostic sink platform adapter payload replay/idempotency harness proves duplicate redacted adapter payload handling is safe.

Every duplicate payload must return the same local drop result and must remain replay safe. The handler must not export data, call OS telemetry, mutate production state, issue tokens, write persistent storage, or surface identifiers.

Production stays `challenge_submit_public/disabled`.

## Dependencies

The layer requires the checked diagnostic sink platform adapter payload fixtures:

- `native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_fixtures_ready`
- `docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FIXTURES.md`
- `tests/fixtures/native-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-fixtures.v1.json`
- `npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-fixtures`

## Replay Cases

The canonical replay cases mirror every diagnostic sink platform adapter payload trace step. Each replay case pins:

- source payload trace index;
- request and response payload kinds;
- an idempotency key;
- first result;
- replay result;
- replay policy;
- `drop-without-export`;
- no export on replay;
- no OS telemetry on replay;
- no mutation on replay;
- no issuance on replay;
- no identifier fields;
- no OS telemetry handles;
- no public token issuance.

The idempotency key is deterministic and scoped to the adapter event, request payload kind, and payload trace index.

## Forbidden Replay Actions

Replay declarations must forbid:

- OS network telemetry, crash reporting, console dump, file write, clipboard export, debug export, and background upload calls;
- generic network requests;
- production mutation;
- persistent storage writes;
- mutation or issuance requests;
- public token issuance;
- identifier export;
- OS handle export.

## Verification

The deploy-time guard is:

```bash
npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-replay-idempotency-harness
```

It verifies the compiled service, the canonical fixture, Android/iOS/desktop `.mjs` declarations, the checked payload fixture dependency, operations markers, CI wiring, verify wiring, deploy wiring, and current public server sources.

The deploy emergency override is:

```bash
CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_REPLAY_IDEMPOTENCY_HARNESS=0
```

Use the override only for a documented emergency while production stays `challenge_submit_public/disabled`.
