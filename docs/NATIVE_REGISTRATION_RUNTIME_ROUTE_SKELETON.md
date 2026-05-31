# Native Registration Runtime Route Skeleton

This document pins the disabled runtime route skeleton for the future native
registration endpoint.

Marker: `native-registration-runtime-route-skeleton`

## Status

The skeleton is checked, but the route remains disabled and unmounted:

```text
disabled_runtime_route_skeleton
```

Future endpoint:

```http
POST /api/native/identity-devices/register
```

The route factory policy is `factory_shape_only_no_mount`. The handler policy
is `fail_closed_before_registration_mutation`. The disabled response policy is
`disabled_503_without_token_or_mutation`.

## Handler Stages

The future handler shape is allowed only as a checked disabled skeleton. It must
preserve these stages before any future mutation can be considered:

- `reject_when_runtime_disabled`
- `validate_request_envelope_before_auth`
- `reject_telegram_auth_artifacts`
- `resolve_app_owned_auth_context_hash_only`
- `verify_local_confirmation_ref`
- `check_rate_limit_scopes_fail_closed`
- `check_enablement_gate_before_mutation`
- `perform_no_registration_mutation`
- `return_disabled_response_without_tokens`
- `emit_redacted_diagnostics_only`

The skeleton deliberately keeps `perform_no_registration_mutation` as the only
current mutation-stage behavior. There is no registration writer, no token
issuer, and no mounted Express route.

## Failure Mappings

Required disabled/fail-closed mappings:

- `native_registration_disabled`
- `invalid_registration_request`
- `telegram_auth_rejected`
- `auth_context_rejected`
- `local_confirmation_required`
- `rate_limited_retryable`
- `enablement_gate_not_ready`
- `mutation_adapter_absent`

Retry metadata is allowed only for the checked rate-limit case. Disabled
responses must not return `token` or `plaintext_token`.

## Checked Fixture

The canonical fixture is:

```text
tests/fixtures/native-registration-runtime-route-skeleton.v1.json
```

The release gate is:

```text
npm run check:native-registration-runtime-route-skeleton
```

This gate checks the fixture, shared app-shell declaration, required disabled
handler stages, failure mappings, docs/verify wiring, and forbidden runtime
mount markers.
