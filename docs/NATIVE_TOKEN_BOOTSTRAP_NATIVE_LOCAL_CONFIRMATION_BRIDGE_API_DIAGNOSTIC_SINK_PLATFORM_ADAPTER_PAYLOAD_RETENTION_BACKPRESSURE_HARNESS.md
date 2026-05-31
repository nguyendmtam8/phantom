# Native Token Bootstrap Local Confirmation Bridge API Diagnostic Sink Platform Adapter Payload Retention/Backpressure Harness

This document pins `native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_retention_backpressure_harness`.

The typed native bridge API diagnostic sink platform adapter payload retention/backpressure harness is a pre-mount guard for Android, iOS, and desktop. It consumes the checked diagnostic sink platform adapter payload telemetry/redaction harness and proves redacted local diagnostic payloads stay bounded in memory with deterministic overflow handling while production remains `challenge_submit_public/disabled`.

No public token-bootstrap issuance endpoint is enabled by this block.

## Dependency

- Required status: `native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_telemetry_redaction_harness_ready`.
- Required source layer: checked diagnostic sink platform adapter payload telemetry/redaction harness.
- Required runtime state: `challenge_submit_public/disabled`.
- Public token issuance: disabled.

## Retention Backpressure Cases

Every telemetry/redaction case from the checked payload telemetry/redaction harness is mirrored as a retention/backpressure case.

Each case pins:

- volatile in-memory process-only retention;
- redacted diagnostic payload local ring;
- max buffered payloads: 8;
- max payload bytes: 1024;
- retention TTL: 300000 ms;
- drop newest without export;
- deterministic backpressure signal;
- bounded in-memory retention;
- no persistent storage writes;
- no export;
- no OS telemetry;
- no network request;
- no mutation;
- no issuance;
- no public token issuance.

## Forbidden Outputs

The harness forbids network requests, background upload, platform telemetry/crash/debug/file/clipboard calls, persistent storage writes, database writes, file writes, production mutation, diagnostic export, raw payload export, unbounded queue growth, lifecycle token issuance, and public token issuance.

Sensitive material and identifiers must remain absent from retained or dropped diagnostics: challenge secret/nonce/ref, signed envelope, lifecycle token material, private-key refs, Telegram auth artifacts, account/user/device/session identifiers, IP/user-agent metadata, OS telemetry handles, network requests, mutation requests, issuance requests, and public token issuance fields.

## Verification

Run:

```bash
npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-retention-backpressure-harness
```

The deploy-time check imports compiled `dist/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadRetentionBackpressureHarness.js`, verifies the canonical fixture, imports Android/iOS/desktop runnable `.mjs` retention/backpressure declarations, requires checked telemetry/redaction readiness, checks this contract and operations runbook markers, and fails closed if public runtime issuance markers appear in the current public server sources.

Emergency deploy override, for documented incident use only:

```bash
CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_RETENTION_BACKPRESSURE_HARNESS=0
```
