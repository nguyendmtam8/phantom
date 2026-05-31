# Native Registration Request/Response Contract

This document pins the checked Native Phase A request/response envelope for
future app-owned native device registration.

Marker: `native-registration-request-response-contract`

## Status

The contract is disabled and unmounted. It does not enable a native registration
route, runtime network access, token issuance, server registration mutation, or
production native registration.

The current compatibility bridge remains:

```http
POST /api/me/identity-devices
```

That bridge still uses Telegram `X-Init-Data` while the Mini App is the active
client. The future native endpoint is only a contract marker:

```http
POST /api/native/identity-devices/register
```

## Request Policy

The request policy is
`public_registration_intent_plus_hash_only_auth_context`.

The future native request may contain only:

- a public registration intent package;
- a hash-only app-owned auth context reference;
- a request id;
- client platform metadata;
- protocol version metadata.

It must not contain Telegram `init_data`, plaintext lifecycle tokens, private
keys, raw database user ids, or raw diagnostic identifiers.

## Response Policy

The response policy is `success_without_tokens_and_typed_errors`.

Successful responses must not return lifecycle tokens. Registration success may
return only redacted account/device refs and typed status metadata.

Conflict and failure responses are typed:

- `account_ownership_conflict`
- `account_identity_key_mismatch`
- `device_id_conflict`
- `invalid_registration_intent`
- `auth_context_rejected`
- `rate_limited`
- `service_unavailable`

Retry behavior is `retry_after_metadata_only`, and diagnostics are
`redacted_metadata_only`.

## Checked Fixture

The canonical fixture is:

```text
tests/fixtures/native-registration-request-response-contract.v1.json
```

The release gate is:

```text
npm run check:native-registration-request-response-contract
```

This gate checks the fixture, shared declaration, negative token/plaintext
cases, missing conflict mappings, and forbidden runtime mount markers.
