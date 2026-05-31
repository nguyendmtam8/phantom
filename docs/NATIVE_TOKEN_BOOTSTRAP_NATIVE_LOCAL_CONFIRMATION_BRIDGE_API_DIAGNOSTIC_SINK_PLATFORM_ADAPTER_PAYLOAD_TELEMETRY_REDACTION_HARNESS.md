# Native Token Bootstrap Local Confirmation Bridge API Diagnostic Sink Platform Adapter Payload Telemetry/Redaction Harness

This document pins `native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_telemetry_redaction_harness`.

The typed native bridge API diagnostic sink platform adapter payload telemetry/redaction harness is a pre-mount guard for Android, iOS, and desktop. It consumes the checked diagnostic sink platform adapter payload failure/rollback harness and proves diagnostic payloads produced from malformed or failed duplicate adapter payload handling are redacted, bounded, deterministic, local-only, and unable to leave the process while production remains `challenge_submit_public/disabled`.

No public token-bootstrap issuance endpoint is enabled by this block.

## Dependency

- Required status: `native_local_confirmation_bridge_api_diagnostic_sink_platform_adapter_payload_failure_rollback_harness_ready`.
- Required source layer: checked diagnostic sink platform adapter payload failure/rollback harness.
- Required runtime state: `challenge_submit_public/disabled`.
- Public token issuance: disabled.

## Telemetry Redaction Cases

Every failure case from the checked payload failure/rollback harness is mirrored as a redacted diagnostic payload case.

Each case pins:

- redacted local diagnostic payload;
- redacted local hash only for idempotency-key handling;
- local stable hash only for payload-hash handling;
- metadata-only no payload export;
- deterministic diagnostic event;
- bounded diagnostic payload;
- redaction required;
- no export;
- no OS telemetry;
- no identifier fields;
- no OS telemetry handles;
- no token material;
- no private-key reference;
- no Telegram auth artifact;
- no mutation;
- no issuance;
- no public token issuance.

## Forbidden Outputs

The harness forbids network requests, background upload, platform telemetry/crash/debug/file/clipboard calls, persistent storage writes, production mutation, diagnostic export, raw payload export, raw idempotency-key export, lifecycle token issuance, and public token issuance.

Sensitive material and identifiers must remain absent from diagnostic payloads: challenge secret/nonce/ref, signed envelope, lifecycle token material, private-key refs, Telegram auth artifacts, account/user/device/session identifiers, IP/user-agent metadata, OS telemetry handles, network requests, mutation requests, issuance requests, and public token issuance fields.

## Verification

Run:

```bash
npm run check:token-bootstrap-native-local-confirmation-bridge-api-diagnostic-sink-platform-adapter-payload-telemetry-redaction-harness
```

The deploy-time check imports compiled `dist/services/deviceLifecycleTokenBootstrapNativeLocalConfirmationBridgeApiDiagnosticSinkPlatformAdapterPayloadTelemetryRedactionHarness.js`, verifies the canonical fixture, imports Android/iOS/desktop runnable `.mjs` telemetry/redaction declarations, requires checked failure/rollback readiness, checks this contract and operations runbook markers, and fails closed if public runtime issuance markers appear in the current public server sources.

Emergency deploy override, for documented incident use only:

```bash
CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_DIAGNOSTIC_SINK_PLATFORM_ADAPTER_PAYLOAD_TELEMETRY_REDACTION_HARNESS=0
```
