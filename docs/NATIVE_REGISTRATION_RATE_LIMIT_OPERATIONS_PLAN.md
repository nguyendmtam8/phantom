# Native Registration Rate-Limit Operations Plan

This document pins the checked rate-limit and operations smoke plan for the
future native registration endpoint.

Marker: `native-registration-rate-limit-operations-plan`

## Status

The plan is checked, but runtime remains disabled and unmounted:

```text
disabled_rate_limit_operations_plan
```

The future endpoint remains only a contract marker:

```http
POST /api/native/identity-devices/register
```

This plan does not enable runtime network access, native route mounting, server
registration mutation, Telegram auth dependency, token issuance, plaintext token
return/storage, private-material access, raw identifier diagnostics, persistent
registration logs, or production mutation.

## Rate-Limit Policy

Rate limiting must use Redis before registration mutation work and must
`fail_closed_before_registration_mutation`.

Required fail-closed scopes:

- `per_account_registration_attempt`
- `per_device_registration_attempt`
- `per_token_hash_registration_attempt`
- `per_ip_abuse_floor`

Retry behavior is `retry_after_metadata_only`. Diagnostics are
`redacted_metadata_only`.

## Operations Smoke Plan

The future production smoke plan must include:

- `route_unmounted_until_enablement_gate`
- `missing_auth_rejected`
- `bad_auth_rejected`
- `telegram_auth_artifact_rejected`
- `malformed_request_rejected`
- `rate_limit_returns_429_retry_after`
- `success_without_plaintext_tokens`
- `typed_conflict_responses`
- `no_mutation_when_gate_disabled`
- `redacted_diagnostics_only`

Successful registration smoke must prove `success_without_plaintext_tokens`.
Rate-limit smoke must prove `rate_limit_returns_429_retry_after`.

## Checked Fixture

The canonical fixture is:

```text
tests/fixtures/native-registration-rate-limit-operations-plan.v1.json
```

The release gate is:

```text
npm run check:native-registration-rate-limit-operations-plan
```

This gate checks the fixture, shared app-shell declaration, fail-closed
rate-limit scopes, operations smoke checks, token/plaintext/production
rejection cases, docs/verify wiring, and forbidden runtime mount markers.
