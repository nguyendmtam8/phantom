# Native Token Bootstrap Native Local Confirmation Bridge API Payload Fixtures

This document defines the `native_local_confirmation_bridge_api_payload_fixtures` layer for Phantom native token bootstrap.

It is a deterministic local-only contract for typed callback payload fixtures. It sits after the deterministic native bridge API scenario harness and before any real Android, iOS, or desktop bridge implementation can be treated as ready.

## Purpose

The previous scenario harness proves callback trace order. This layer proves payload shape for each callback in that trace:

- read-only challenge load request/response;
- screen event request and screen state response;
- SDK event request and SDK state response;
- platform local-auth request/response;
- local-only signing preview request/response;
- encrypted-delivery preview request/response;
- rollback request/response.

The payload trace is checked against `tests/fixtures/native-token-bootstrap-native-local-confirmation-bridge-api-payload-fixtures.v1.json`.

## Dependency

The payload fixture guard requires the checked scenario harness:

```text
native_local_confirmation_bridge_api_scenario_harness_ready
```

The scenario harness itself depends on checked bridge API stubs, so this layer inherits the bridge-adapter and bridge-stub constraints.

## Payload Trace

The payload trace is deterministic and platform-neutral. Android, iOS, and desktop declarations must expose the same callback order and the same `payload_kind` values.

Required callback payload sequence:

1. `load_challenge_readonly_bridge`
2. `reduce_screen_event_bridge`
3. `reduce_sdk_event_bridge`
4. `start_platform_local_auth_bridge`
5. `reduce_screen_event_bridge`
6. `reduce_sdk_event_bridge`
7. `reduce_screen_event_bridge`
8. `build_signed_envelope_local_only_bridge`
9. `prepare_encrypted_delivery_preview_bridge`
10. `rollback_to_disabled_bridge`

## Security Rules

The payload fixtures keep production at `challenge_submit_public/disabled`.

The guard requires:

- no plaintext lifecycle token;
- no private key material;
- no Telegram bridge auth;
- no network access;
- no production mutation;
- no persistent storage writes;
- no public token issuance;
- no submit action.

Private signing keys and lifecycle tokens must stay inside future platform secure storage. These fixtures may reference stable local handles, hashes, or previews only.

## Verification

Run:

```bash
npm run check:token-bootstrap-native-local-confirmation-bridge-api-payload-fixtures
```

Emergency deploy override, only for a documented incident:

```bash
CHECK_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_PAYLOAD_FIXTURES=0
```

This guard does not enable `smoke:token-bootstrap-issuance` and does not expose a public token issuance path.
