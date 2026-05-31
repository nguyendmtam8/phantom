# Native Registration App-Owned Auth Runtime Candidate

This document pins the disabled app-owned auth runtime candidate for the future
native registration endpoint.

Marker: `native-registration-app-owned-auth-runtime-candidate`

## Status

The candidate is checked, but runtime remains disabled and unmounted:

```text
disabled_app_owned_auth_runtime_candidate
```

Future endpoint:

```http
POST /api/native/identity-devices/register
```

The auth scheme is:

```http
Authorization: Phantom-App-Device-V1 <opaque-token>
```

## Auth Policy

The auth context policy is `app_owned_hash_only_auth_context`.

Required checks:

- `authorization_scheme_phantom_app_device_v1`
- `hash_only_token_resolution`
- `active_identity_device_required`
- `active_app_account_required`
- `registration_intent_binding_hash_required`
- `local_confirmation_ref_required`
- `telegram_artifacts_rejected_before_resolver`
- `auth_context_redacted_before_registration`

The ownership policy is
`active_identity_device_and_active_app_account_required`. The failure policy is
`fail_closed_before_registration_mutation`.

## Rejections

Required failure mappings:

- `auth_required`
- `auth_invalid`
- `auth_context_rejected`
- `account_ownership_conflict`
- `account_identity_key_mismatch`
- `device_id_conflict`

The candidate must reject Telegram auth artifacts before resolver work. It must
not return or store plaintext tokens, issue tokens, mount the route, mutate auth
or registration state, expose private material, emit raw identifiers, write
persistent auth logs, or mutate production.

## Checked Fixture

The canonical fixture is:

```text
tests/fixtures/native-registration-app-owned-auth-runtime-candidate.v1.json
```

The release gate is:

```text
npm run check:native-registration-app-owned-auth-runtime-candidate
```

This gate checks the fixture, shared app-shell declaration, required auth
checks, failure mappings, token/plaintext/Telegram rejection cases, docs/verify
wiring, and forbidden runtime mount markers.
