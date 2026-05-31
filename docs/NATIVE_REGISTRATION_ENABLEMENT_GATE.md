# Native Registration Enablement Gate

This document pins the checked gate that must pass before a future native
registration runtime endpoint can be considered.

Marker: `native-registration-enablement-gate`

## Status

The gate is ready as a planning guard, but runtime remains disabled:

```text
native_registration_enablement_gate_ready_but_runtime_disabled
```

The future endpoint remains unmounted:

```http
POST /api/native/identity-devices/register
```

Public endpoint enablement is `forbidden_until_gate_ready`. This gate does not
enable runtime network access, native route mounting, server registration
mutation, token issuance, plaintext token return/storage, Telegram auth
dependency, private-material access, raw identifier diagnostics, persistent
registration logs, or production mutation.

## Required Dependencies

The gate requires these dependency statuses before any future runtime candidate
work:

- Native Phase A readiness: `planning_gate_ready`
- Registration intent surface: `local_registration_intent_package_only`
- Registration auth context surface: `disabled_auth_context_contract`
- Registration transport adapter: `disabled_guarded_adapter`
- Registration request/response contract: `disabled_request_response_contract`
- App-owned auth: `disabled_app_owned_auth_runtime_candidate`
- Local confirmation: `disabled_local_confirmation_runtime_candidate`
- Rate-limit plan: `disabled_rate_limit_operations_plan`
- Operations smoke plan: `disabled_rate_limit_operations_plan`
- Runtime route skeleton: `disabled_runtime_route_skeleton`

The rate-limit operations plan is checked separately by
`native-registration-rate-limit-operations-plan`.
The app-owned auth runtime candidate is checked separately by
`native-registration-app-owned-auth-runtime-candidate`.
The local-confirmation runtime candidate is checked separately by
`native-registration-local-confirmation-runtime-candidate`.
The runtime route skeleton is checked separately by
`native-registration-runtime-route-skeleton`.

## Required Evidence

The checked fixture requires these evidence markers:

- `native_phase_a_readiness_gate_passed`
- `registration_request_response_contract_gate_passed`
- `app_owned_auth_context_gate_passed`
- `local_confirmation_gate_passed`
- `rate_limit_plan_checked`
- `operations_smoke_plan_checked`
- `runtime_route_skeleton_checked`
- `runtime_mount_absent`
- `verify_wiring_present`
- `docs_wiring_present`

## Checked Fixture

The canonical fixture is:

```text
tests/fixtures/native-registration-enablement-gate.v1.json
```

The release gate is:

```text
npm run check:native-registration-enablement-gate
```

This gate checks the fixture, shared app-shell declaration, dependency snapshot,
evidence markers, token/plaintext/production rejection cases, and forbidden
runtime mount markers.
