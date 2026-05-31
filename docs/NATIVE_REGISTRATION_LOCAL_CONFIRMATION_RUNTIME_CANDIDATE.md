# Native Registration Local-Confirmation Runtime Candidate

This document pins the disabled local-confirmation runtime candidate for the
future native registration endpoint.

Marker: `native-registration-local-confirmation-runtime-candidate`

## Status

The candidate is checked, but runtime remains disabled and unmounted:

```text
disabled_local_confirmation_runtime_candidate
```

Future endpoint:

```http
POST /api/native/identity-devices/register
```

## Confirmation Policy

The confirmation policy is `local_user_present_single_use_confirmation`.

Required checks:

- `local_user_presence_required`
- `confirmation_bound_to_registration_intent_hash`
- `confirmation_bound_to_auth_context_hash`
- `fresh_confirmation_window_required`
- `single_use_confirmation_ref`
- `background_confirmation_forbidden`
- `remote_confirmation_forbidden`
- `confirmation_diagnostics_redacted`

Evidence marker: `background_remote_bypass_rejected`

The binding policy is
`bind_confirmation_to_registration_intent_and_auth_context`. The freshness
policy is `fresh_confirmation_window_required`. The failure policy is
`fail_closed_before_registration_mutation`.

## Rejections

Required failure mappings:

- `local_confirmation_required`
- `local_confirmation_stale`
- `local_confirmation_mismatch`
- `local_confirmation_replayed`
- `local_confirmation_cancelled`
- `local_confirmation_unavailable`

The candidate must reject background and remote confirmation. It must not issue
tokens, return or store plaintext tokens, mount the route, mutate registration
state, expose private material, emit raw identifiers, write persistent
confirmation logs, or mutate production.

## Checked Fixture

The canonical fixture is:

```text
tests/fixtures/native-registration-local-confirmation-runtime-candidate.v1.json
```

The release gate is:

```text
npm run check:native-registration-local-confirmation-runtime-candidate
```

This gate checks the fixture, shared app-shell declaration, required
confirmation checks, failure mappings, background/remote rejection cases,
docs/verify wiring, and forbidden runtime mount markers.
