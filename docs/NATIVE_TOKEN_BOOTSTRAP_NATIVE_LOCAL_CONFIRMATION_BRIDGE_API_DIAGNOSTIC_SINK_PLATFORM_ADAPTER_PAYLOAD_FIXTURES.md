# Native Token Bootstrap Diagnostic Sink Platform Adapter Payload Fixtures

This document defines the `native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_fixtures` layer for Phantom native token bootstrap.

It is a deterministic local-only contract for typed native bridge API diagnostic sink platform adapter payload fixtures. It sits after the checked diagnostic sink platform adapter scenario harness and before any real Android, iOS, or desktop OS diagnostic adapter call path can be considered for runtime use.

## Purpose

The typed native bridge API diagnostic sink platform adapter payload fixtures pin the exact request/response payload shape that a future platform adapter may accept for redacted diagnostic sink events.

They intentionally keep production in `challenge_submit_public/disabled`. They do not mount token issuance, do not send telemetry, do not write files, and do not expose native OS diagnostic handles.

## Dependencies

The layer requires the checked diagnostic sink platform adapter scenario harness:

- `native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_scenario_harness_ready`
- `docs/NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_SCENARIO_HARNESS.md`
- `tests/fixtures/native-token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-scenario-harness.v1.json`
- `npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-scenario-harness`

## Payload Trace

The canonical `diagnostic_sink_platform_adapter_payload_trace` mirrors every scenario trace step with:

- a `redacted_diagnostic_sink_platform_adapter_request`;
- a `redacted_diagnostic_sink_platform_adapter_drop_response`;
- `localOnly: true`;
- `dropWithoutExport: true`;
- `platformOutput: "none"`;
- `challenge_submit_public/disabled`.

Each request is a redacted adapter payload. It may contain only the diagnostic event label, platform label, phase, callback name, case name, severity/status metadata, retry policy, rollback target, redaction version, correlation scope, and explicit allowed/forbidden field lists.

Each response proves drop-without-export behavior. It must not claim network telemetry, crash reporting, console dump, file write, clipboard export, debug export, background upload, production mutation, or public token issuance.

## Sensitive Fields Absent

The payload fixtures require sensitive fields absent from request and response canonical payload objects:

- challenge secrets, challenge nonce/ref, signed envelope, plaintext lifecycle token, lifecycle auth token, token hash;
- signing/device private keys or private key refs;
- Telegram init data, Telegram user id, bot token;
- account/user/device/session identifiers;
- IP address or user-agent;
- OS telemetry, crash-report, console, file, clipboard, or debug handles;
- network, mutation, issuance, or public token issuance requests.

This is the no identifier fields and no OS telemetry handles boundary for diagnostic adapter payloads.

## Guards

Android, iOS, and desktop declarations must keep all guards true:

- scenario harness required;
- typed adapter payloads;
- deterministic payload trace;
- payload trace bound to scenario trace;
- stable payload kinds;
- local in-process only;
- accepts only redacted diagnostic sink events;
- drop-without-export only;
- no platform output;
- no network requests;
- no production mutation;
- no persistent storage writes;
- no token issuance;
- no secrets;
- no identifiers;
- no OS telemetry handles;
- no public token issuance.

## Verification

The deploy-time guard is:

```bash
npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-fixtures
```

It verifies the compiled service, the canonical fixture, the shared and Android/iOS/desktop `.mjs` declarations, the operations runbook markers, CI wiring, verify wiring, deploy wiring, and current public server sources.

The deploy emergency override is:

```bash
CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_FIXTURES=0
```

Use the override only for a documented emergency while production stays `challenge_submit_public/disabled`.
