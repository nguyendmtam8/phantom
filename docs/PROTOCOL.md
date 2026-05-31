# Phantom Protocol Baseline

This document records the current Phantom wire formats and the target shape for a stable cross-platform protocol. It is a baseline specification for the current Telegram Mini App implementation, not a final audited Signal-level cryptographic specification.

## Status

- Current protocol status: implementation baseline.
- Current client surface: Telegram Mini App.
- Planned compatible clients: Android, iOS, desktop, and web.
- Current auth bootstrap: Telegram WebApp initData.
- Future auth target: app-owned identity and device model independent of Telegram.

## Compatibility Invariants

These rules must stay true for every future client:

- The server must never receive message plaintext.
- The server must never receive attachment plaintext or attachment metadata.
- REST auth credentials must not be accepted in URLs.
- WebSocket clients must authenticate before any session operation.
- Message and attachment ciphertext must be authenticated encryption output.
- Native clients must use secure platform storage for long-term private keys.
- Any protocol change that affects ciphertext, keys, sessions, attachments, or call verification must be reflected here before implementation.
- Android, iOS, desktop, and web clients must pass the same protocol test vectors before being treated as compatible.

## Encoding Rules

- REST and WebSocket payloads use JSON.
- Binary values on the wire use unpadded base64url unless explicitly stated otherwise.
- Timestamps in `Session` use Unix seconds.
- Timestamps in `EncryptedMessage` use Unix milliseconds.
- `session_id` currently has the form `sess_<time>_<random>`.
- `attachment_id` currently has the form `att_<time>_<random>`.
- Telegram `tg_id` and internal `user_id` are distinct:
  - `tg_id` is the Telegram user id.
  - `user_id` is the PostgreSQL internal user id.

## REST Authentication

Current REST auth uses Telegram WebApp initData in a header:

```http
X-Init-Data: <telegram-webapp-init-data>
```

Validation rules:

- `X-Init-Data` is required for authenticated REST endpoints.
- Query-string `init_data` is rejected.
- Header size limit is 8 KB.
- Telegram HMAC hash is verified using `BOT_TOKEN`.
- `auth_date` must be present and fresh.
- `TELEGRAM_AUTH_MAX_AGE_SEC` is capped to a maximum of 86400 seconds.
- Telegram user id must be a positive safe integer.

REST auth failures:

```json
{ "ok": false, "error": "auth_required" }
```

```json
{ "ok": false, "error": "auth_invalid" }
```

## REST Response Envelope

Successful authenticated endpoints return:

```json
{ "ok": true }
```

Endpoint-specific data is added next to `ok`, for example:

```json
{ "ok": true, "session": {} }
```

Errors return:

```json
{ "ok": false, "error": "machine_readable_error" }
```

Common errors include:

- `auth_required`
- `auth_invalid`
- `not_found`
- `not_participant`
- `session_not_found`
- `invite_invalid`
- `session_full`
- `session_expired`
- `bad_payload`
- `bad_key`
- `bad_public_key`
- `too_large`
- `limit_reached`
- `rate_limited`
- `internal_error`

## REST Endpoints

Health:

```http
GET /api/health
```

Response:

```json
{
  "ok": true,
  "service": "phantom",
  "timestamp": "2026-05-21T16:14:09.147Z",
  "checks": { "db": true, "redis": true },
  "canary": {
    "statement": "...",
    "asOf": "2026-05-21",
    "expectedNextUpdate": "2026-08-21"
  }
}
```

TURN credentials:

```http
GET /api/turn-credentials
```

Response:

```json
{
  "ok": true,
  "iceServers": [
    { "urls": "stun:stun.l.google.com:19302" },
    { "urls": "stun:stun1.l.google.com:19302" },
    {
      "urls": [
        "turn:host:3478?transport=udp",
        "turn:host:3478?transport=tcp",
        "turns:domain:5349?transport=tcp"
      ],
      "username": "expiry:phantom:telegramUserId",
      "credential": "base64-hmac-sha1"
    }
  ],
  "ttl": 900
}
```

Sessions:

```http
POST /api/sessions
GET /api/sessions
GET /api/sessions/:id
POST /api/sessions/join/:inviteCode
POST /api/sessions/:id/leave
DELETE /api/sessions/:id
```

Create session request:

```json
{
  "type": "chat",
  "ttl_sec": 3600,
  "max_participants": 2,
  "security_mode": "standard"
}
```

`security_mode` is optional. Supported values:

- `standard`: default compatibility mode.
- `verified_required`: high-security mode; the live composer blocks sending until every recipient has a verified app-owned identity device.

Session object:

```json
{
  "id": "sess_mabc1234_deadbeef",
  "creator_id": 1,
  "creator_tg_id": 123456789,
  "invite_code": "base64url-random",
  "participants": [
    {
      "user_id": 1,
      "tg_id": 123456789,
      "display_name": "Alice",
      "joined_at": 1770000000,
      "public_key": "optional-session-public-key"
    }
  ],
  "type": "chat",
  "max_participants": 2,
  "ttl_sec": 3600,
  "created_at": 1770000000,
  "expires_at": 1770003600,
  "status": "active",
  "security_mode": "standard"
}
```

Session limits:

- Default TTL: `SESSION_DEFAULT_TTL_SEC`, default `3600`.
- Max TTL: `SESSION_MAX_TTL_SEC`, default `86400`.
- Max participants: `SESSION_MAX_PARTICIPANTS`, default `8`.
- Empty sessions are destroyed.
- Session destruction removes Redis session, invite, message, key, attachment, and voice keys.

Messages:

```http
GET /api/sessions/:id/messages
```

Response:

```json
{
  "ok": true,
  "messages": [
    {
      "id": "uuid-or-client-id",
      "session_id": "sess_...",
      "from_user_id": 1,
      "from_display_name": "Alice",
      "ciphertext": "base64url",
      "nonce": "base64url",
      "sender_key_epoch": 7,
      "reply_to": "optional-message-id",
      "timestamp": 1770000000000
    }
  ]
}
```

Message storage:

- Redis only.
- Max stored messages per session: 500.
- Server stores ciphertext and nonce only, not plaintext.
- Message TTL follows session TTL.

Attachments:

```http
POST /api/sessions/:id/attachments
GET /api/sessions/:id/attachments/:attId
```

Upload request:

```json
{
  "id": "att_mabc1234_deadbeef",
  "ciphertext": "base64url",
  "iv": "base64url"
}
```

Upload response:

```json
{ "ok": true, "id": "att_mabc1234_deadbeef" }
```

Download response:

```json
{
  "ok": true,
  "attachment": {
    "ciphertext": "base64url",
    "iv": "base64url"
  }
}
```

Attachment rules:

- Server stores only encrypted blob ciphertext and IV.
- New clients generate `id` before encryption so it can be included in attachment ciphertext AAD.
- The server still supports omitted `id` for legacy clients and generates an id in that case.
- Client-supplied attachment ids must match the safe `att_...` id shape and are stored with no-overwrite semantics.
- Server must not receive filename, MIME type, duration, attachment kind, or plaintext size as metadata.
- Current server ciphertext limit: 8 MB.
- Current client plaintext limit: 6 MB.
- Current per-session attachment count limit: 50.
- Attachment TTL follows session TTL.

Keys:

```http
POST /api/sessions/:id/keys
GET /api/sessions/:id/keys
PUT /api/me/public-key
```

Current `POST /api/sessions/:id/keys` request:

```json
{ "encrypted_key": "opaque-client-defined-string" }
```

Current `GET /api/sessions/:id/keys` response:

```json
{ "ok": true, "keys": { "1": "opaque-client-defined-string" } }
```

Current `PUT /api/me/public-key` request:

```json
{ "public_key": "base64url-raw-p256-public-key" }
```

Note: the live Mini App primarily uses WebSocket `key_exchange` and `sender_key` for current group messaging. REST key endpoints are legacy or bridge surfaces and must be redesigned before native clients become primary.

## WebSocket Transport

Endpoint:

```text
/ws
```

Current constraints:

- Max WebSocket payload: 128 KB.
- Rate limit: 200 messages per 10 seconds per connection.
- Auth timeout: 10 seconds.
- Heartbeat timeout: 90 seconds.
- Client ping interval: 25 seconds.
- Server heartbeat scan interval: 30 seconds.
- Per-message compression is disabled.

Close codes used by server:

- `4001 auth_timeout`
- `4002 auth_failed`
- `4008 rate_limited`
- `4009 payload_too_large`

## WebSocket Authentication

First client message must be:

```json
{ "type": "auth", "init_data": "<telegram-webapp-init-data>" }
```

Success:

```json
{
  "type": "auth_ok",
  "user": {
    "id": 1,
    "tg_id": 123456789,
    "display_name": "Alice"
  }
}
```

Failure:

```json
{ "type": "auth_error", "error": "invalid_init_data" }
```

No session message is accepted before `auth_ok`.

## WebSocket Session Messages

Client to server:

```json
{ "type": "join_session", "session_id": "sess_..." }
```

```json
{ "type": "leave_session", "session_id": "sess_..." }
```

```json
{
  "type": "message",
  "session_id": "sess_...",
  "payload": {
    "id": "client-message-id",
    "ciphertext": "base64url",
    "nonce": "base64url",
    "reply_to": "optional-message-id"
  }
}
```

```json
{ "type": "typing", "session_id": "sess_..." }
```

```json
{ "type": "ping" }
```

Server to client:

```json
{ "type": "session_joined", "session_id": "sess_...", "session": {} }
```

```json
{ "type": "session_error", "error": "not_participant" }
```

```json
{ "type": "message", "session_id": "sess_...", "message": {} }
```

```json
{
  "type": "typing",
  "session_id": "sess_...",
  "user_id": 2,
  "display_name": "Bob"
}
```

```json
{
  "type": "presence",
  "session_id": "sess_...",
  "user_id": 2,
  "display_name": "Bob",
  "online": true
}
```

```json
{ "type": "participant_joined", "session_id": "sess_...", "participant": {} }
```

```json
{ "type": "participant_left", "session_id": "sess_...", "user_id": 2 }
```

```json
{ "type": "session_destroyed", "session_id": "sess_...", "reason": "creator_closed" }
```

```json
{ "type": "pong" }
```

## Current Crypto Protocol

Current crypto construction:

- Session ECDH: P-256.
- Public key format: raw P-256 public key, base64url encoded.
- Wrap key derivation: ECDH shared bits, HKDF-SHA-256.
- HKDF info: `phantom-e2e-v1`.
- HKDF salt: 32 zero bytes.
- Derived wrap key: AES-256-GCM, non-extractable.
- Sender key: 32 random bytes per participant per session.
- Sender key wrapping: AES-256-GCM under peer-specific ECDH wrap key.
- Message encryption: AES-256-GCM under sender key.
- Message encryption uses AES-GCM additional authenticated data for new messages.
- Attachment encryption: AES-256-GCM under sender key, after Padme-style padding.
- IV/nonce: 96-bit random IV for each encryption.
- GCM tag length: 128 bits.
- Encoding: ciphertext and IV are base64url.

Current gaps to fix before high-security native clients:

- No formal Double Ratchet yet.
- Sender key membership-change semantics are not yet strong enough for final high-security group claims.
- Session ECDH key-change warnings are session-local only.
- Account/device trust history is only partially wired into the Mini App; final contact UI, native device linking, and full cross-platform enforcement are still pending.
- Safety-number/QR verification is not mandatory.

## App-Owned Identity And Device Safety Numbers

This section defines the first protocol-level reference for future app-owned identity. It is not yet production authentication and it does not replace the current Telegram Mini App bootstrap.

Key types:

- Account identity public key: raw P-256 public key, base64url encoded.
- Device public key: raw P-256 public key, base64url encoded.
- Account id and device id: 1-128 URL-safe characters.

Current reference helper:

- `mini-app/src/identity.ts`
- `mini-app/src/identityTrust.ts`
- `src/services/identityDeviceValidation.ts`
- `src/services/deviceLifecycleEventValidation.ts`
- `src/services/deviceLifecycleEventService.ts`

Normalized party shape:

```json
{
  "account_id": "acct_...",
  "device_id": "dev_...",
  "identity_public_key": "base64url-raw-p256-public-key",
  "device_public_key": "base64url-raw-p256-public-key",
  "signing_public_key": "optional-base64url-raw-p256-public-key"
}
```

Server bridge endpoints:

```http
GET /api/me/identity-devices
POST /api/me/identity-devices
DELETE /api/me/identity-devices/:device_id
```

Current auth:

- These endpoints still use Telegram `X-Init-Data` auth while the Mini App is the active client.
- They are a compatibility bridge for future app-owned identity, not the final native-client login model.
- Registration now also touches the private `app_accounts` ledger. That ledger binds each `account_id` to one internal user and one account `identity_public_key` before native login is exposed.

Registration request:

```json
{
  "account_id": "acct_...",
  "device_id": "dev_...",
  "identity_public_key": "base64url-raw-p256-public-key",
  "device_public_key": "base64url-raw-p256-public-key"
}
```

Successful registration response:

```json
{
  "ok": true,
  "device": {
    "account_id": "acct_...",
    "device_id": "dev_...",
    "identity_public_key": "base64url-raw-p256-public-key",
    "device_public_key": "base64url-raw-p256-public-key",
    "signing_public_key": "optional-base64url-raw-p256-public-key",
    "created_at": "2026-05-21T00:00:00.000Z",
    "last_seen_at": "2026-05-21T00:00:00.000Z"
  }
}
```

List response:

```json
{ "ok": true, "devices": [] }
```

Registration rules:

- `account_id` and `device_id` must match `^[A-Za-z0-9_-]{1,128}$`.
- Public keys must be canonical raw P-256 public keys, base64url encoded, 87 characters.
- `signing_public_key` is optional for existing bridge clients. When present, it is a separate public P-256 ECDSA verification key for signed lifecycle events.
- Re-registering the same `user_id + device_id` with identical keys is idempotent and updates `last_seen_at`.
- If an existing active device has no `signing_public_key`, registration may attach it once without rotating identity or device keys.
- If an existing active device already has a `signing_public_key`, replacing it returns `identity_device_signing_key_changed`.
- Re-registering an existing active device with changed account or key material returns a conflict instead of silently overwriting trust material.
- Registering a different user's claimed `account_id` returns `identity_device_account_claimed`.
- Registering a second device under the same `account_id` with a different account `identity_public_key` returns `identity_device_account_identity_key_changed`.
- Response bodies do not expose internal database ids or Telegram ids.

Current registration errors:

```json
{ "ok": false, "error": "bad_account_id" }
{ "ok": false, "error": "bad_device_id" }
{ "ok": false, "error": "bad_identity_public_key" }
{ "ok": false, "error": "bad_device_public_key" }
{ "ok": false, "error": "bad_signing_public_key" }
{ "ok": false, "error": "identity_device_account_changed" }
{ "ok": false, "error": "identity_device_account_claimed" }
{ "ok": false, "error": "identity_device_account_identity_key_changed" }
{ "ok": false, "error": "identity_device_key_changed" }
{ "ok": false, "error": "identity_device_signing_key_changed" }
{ "ok": false, "error": "identity_device_claimed" }
```

Device revoke:

- `DELETE /api/me/identity-devices/:device_id` marks the active row with `revoked_at`.
- Revoked devices disappear from `GET /api/me/identity-devices`.
- Revoked devices cannot be used in `key_exchange.identity_device` because WebSocket lookup only accepts active rows.
- Revocation is a soft revoke, not physical row deletion; the server keeps public-key history needed to avoid silent key replacement.
- Missing, unsafe, or already revoked devices return:

```json
{ "ok": false, "error": "bad_device_id" }
{ "ok": false, "error": "identity_device_not_found" }
```

Device lifecycle vectors:

- `mini-app/src/deviceLifecycle.ts` defines canonical payload helpers for future device-link approval and revoke events.
- `src/shared/deviceLifecycleProtocolCore.ts` is the Phase 1 backend-compiled shared reference for canonical link/revoke payloads, lifecycle signing material, signed envelopes, and public signature verification.
- `npm run check:shared-device-lifecycle-protocol-core` checks that shared reference against deterministic vectors, Mini App-compatible behavior, backend validation output, forbidden auth/network/token/runtime markers, and release-gate wiring.
- `src/services/deviceLifecycleEventValidation.ts` validates the same signed lifecycle envelopes on the backend before future storage or relay endpoints accept them.
- `src/services/deviceLifecycleEventService.ts` maps accepted envelopes to append-only storage metadata with an `event_hash` derived from the exact canonical envelope JSON.
- `src/services/deviceLifecycleOwnership.ts` checks whether the envelope signer is an active trusted identity-device row with the same registered `signing_public_key`.
- `src/services/deviceLifecycleEventIntake.ts` is the internal intake boundary that validates the signed envelope, verifies trusted signer ownership, then stores trusted events in append-only history.
- `src/services/deviceLifecycleStateMachine.ts` is a pure decision layer for trusted envelopes. It plans activation, revocation, replay/idempotency, target rejection, and key-rotation triggers, but does not mutate PostgreSQL.
- `src/services/deviceLifecycleMutationService.ts` is the private transaction boundary that consumes trusted intake plus state-machine decisions and applies approved `identity_devices` activation/revoke mutations. It is reachable from REST only through the mounted app-owned lifecycle route.
- `src/services/deviceLifecycleApiContract.ts` defines the native lifecycle API request/response contract, normalization, error mapping, replay response, rate-limit metadata, and key-rotation gate.
- `src/services/deviceLifecycleApiExecutor.ts` composes the lifecycle API execution flow: authenticated user preflight, optional rate-limit preflight, bounded body normalization, private mutation, fanout orchestration for applied changes, and stable API response mapping.
- `src/services/deviceLifecycleAppAuth.ts` defines the app-owned HTTP auth service for lifecycle API calls. It accepts only explicit `Authorization: Phantom-App-Device-V1 <token>` headers and rejects Telegram auth artifacts before resolver work.
- `src/services/deviceLifecycleAppTokenResolver.ts` defines the private hash-only token resolver for that auth skeleton. It stores only SHA-256 token hashes, rejects expired/revoked token rows, and requires a matching active `identity_devices` row plus an active matching `app_accounts` ownership row for the authenticated account/device.
- `src/services/deviceLifecycleAppTokenService.ts` defines the private token issuance/rotation/revoke policy. It issues opaque tokens only to active signing-capable identity devices that still satisfy the active `app_accounts` ownership binding, stores only hashes, enforces bounded TTLs, and keeps one unrevoked token per device.
- `src/api/deviceLifecycleRoutes.ts` defines the route factory for app-owned auth, per-account rate limiting, and executor dispatch.
- `src/services/deviceLifecycleRateLimiter.ts` defines the Redis-backed per-account lifecycle rate limiter wired into the lifecycle route before mutation work.
- `src/api/deviceLifecycleRuntimeWiring.ts` defines runtime wiring for the native lifecycle route. It composes app-token resolution, app-owned auth, Redis rate limiting, internal executor dispatch, and a caller-provided fanout broadcast without importing `server.ts` or `wsServer.ts`.
- `src/api/deviceLifecycleFanoutBridge.ts` lets `server.ts` mount the route without importing `wsServer.ts`; `wsServer.ts` registers the real session broadcast function after attaching to the HTTP server.
- `src/services/deviceLifecycleKeyRotationFanout.ts` defines the key-rotation fanout plan, API readiness checks, and delivery helper for `device_key_rotation_required` session events.
- `src/services/deviceLifecycleKeyRotationFanoutRuntime.ts` is the production lookup wrapper that derives candidate sessions through `getUserSessions`, which reads the Redis `user_sessions:<userId>` index and prunes stale references.
- `src/api/wsServer.ts` exposes `broadcastDeviceLifecycleKeyRotationFanout` for internal per-session WebSocket delivery.
- `mini-app/src/deviceKeyRotationFanout.ts` strictly parses and deduplicates `device_key_rotation_required` before the Mini App rotates local sender keys for the active session.
- `tests/fixtures/protocol-vectors.v1.json` includes deterministic `deviceLinkApprovalJson`, `deviceRevokeEventJson`, signing material, ECDSA signatures, and signed envelopes.
- The v1 signature algorithm label is `ECDSA-P256-SHA256`.
- The signed bytes are UTF-8 of canonical JSON with domain separation:

```json
{
  "v": 1,
  "kind": "device-lifecycle-signing-material",
  "algorithm": "ECDSA-P256-SHA256",
  "signer": {
    "account_id": "acct_...",
    "device_id": "dev_...",
    "signing_public_key": "base64url-raw-p256-public-key"
  },
  "payload": {}
}
```

- Signed envelopes serialize exactly:

```json
{
  "v": 1,
  "kind": "device-lifecycle-signature",
  "algorithm": "ECDSA-P256-SHA256",
  "signer": {
    "account_id": "acct_...",
    "device_id": "dev_...",
    "signing_public_key": "base64url-raw-p256-public-key"
  },
  "payload": {},
  "signature": "base64url-raw-p256-ecdsa-rs"
}
```

- `signature` is raw P-256 ECDSA `r || s`, 64 bytes, unpadded base64url.
- Parsers reject unknown envelope fields, non-canonical nested payloads, unsafe ids, malformed signing public keys, malformed signatures, and signatures that do not verify over the exact signing material.
- `device-link-approval` payloads include `new_device.signing_public_key`; native clients must not approve a device that cannot later sign lifecycle events with a separate registered signing key.
- `device-link-approval.new_device.identity_public_key` is the account identity public key for `payload.account_id`, not an arbitrary per-device identity reset. The backend state machine rejects link approval when the active signer row's account identity key does not match `new_device.identity_public_key`.
- Current vectors use separate deterministic P-256 ECDSA signing-key material. The private JWK in the fixture is a test vector only, not a production secret.
- Production native clients should treat signing keys as app-owned non-extractable long-term keys and must bind `signing_public_key` to the trusted account/device registry before accepting an approval or revoke event.
- Ownership status is typed as `trusted`, `signer_not_found`, `signing_key_missing`, `signing_key_mismatch`, or `signer_payload_mismatch`.
- For `device-link-approval`, the signer must match `payload.account_id` and `payload.approving_device_id`.
- Link activation also requires the signer account ledger key to match the new device's account identity key; a different account identity key must be handled as explicit account recovery/reset, not silent device linking.
- For `device-revoke`, the signer must belong to `payload.account_id`.
- Internal intake status is typed as `stored`, `invalid_envelope`, or the ownership rejection status.
- Lifecycle state decisions are typed as `activate_device`, `revoke_device`, `replay`, `target_not_found`, `target_revoked`, `target_key_mismatch`, `account_identity_key_mismatch`, or `target_payload_mismatch`.
- `account_identity_key_mismatch` is the explicit device-link vs account-reset boundary: a link approval tried to use a different account identity key for the same `account_id`, so the server rejects it as a recovery/reset candidate rather than treating it as a normal device link.
- `activate_device` and `revoke_device` decisions include a required future key-rotation plan with reason `device_linked` or `device_revoked`.
- Private lifecycle mutation results are typed as `device_activated`, `device_revoked`, an intake rejection status, or a state-machine no-op/rejection status.
- The mutation service runs inside a PostgreSQL transaction, locks the signer row, uses an advisory transaction lock for the target device, stores the trusted envelope, evaluates current target state, and only then inserts an active device or sets `revoked_at`.
- If an insert/update conflict happens after state evaluation, the private mutation entrypoint rolls back and retries once; a concurrent identical activation or revoke should then re-evaluate as `replay`.
- `device_lifecycle_events` stores public signed event history only. Presence in this table must not by itself activate a new device or trust a revoke; future public endpoints must enter through the private mutation service and still add reviewed API auth, replay/race handling, and key-rotation behavior.

Account recovery/reset boundary:

- `account-recovery-reset` is reserved as a future lifecycle payload kind but is not supported by the current signed lifecycle parser, mounted lifecycle endpoint, or mutation service.
- `src/services/deviceLifecycleAccountRecoveryContract.ts` keeps the current recovery/reset state explicit: disabled, unmounted, no runtime mutation, no Telegram bridge auth, no device-link-approval shortcut, and no server-only reset.
- Before this kind can be accepted, all recovery gates must be satisfied: app-owned account auth, a non-server-held recovery credential, fresh local confirmation, native secure-storage evidence, visible account-reset UX, contact re-verification fanout, key-rotation fanout, and production recovery smoke.

Contact lifecycle warnings:

- `src/services/deviceLifecycleContactWarningPolicy.ts` defines the current shared contact-warning policy for lifecycle outcomes before native clients implement their own UI.
- `tests/fixtures/protocol-vectors.v1.json` includes deterministic `deviceLifecycleContactWarning` fixtures for applied activation, applied revoke, replay, blocked client consumption, and UI action models.
- `mini-app/src/deviceLifecycleContactWarningInbox.ts` defines the client-side warning inbox contract: local account-scoped persistence, event deduplication, seen state, explicit resolution state, and active blocking summary.
- The Mini App session view surfaces active warning inbox items and checks them before text or attachment sends. A matching active device warning blocks sends to that peer device; an account-level warning blocks sends to that account.
- A successful `activate_device` maps to a visible `new_device_linked` notice: existing account trust is preserved, but the new device must be explicitly verified before high-security sends to that device.
- A successful `revoke_device` maps to `device_revoked`; revoke reason `lost` escalates to critical `device_lost`. In both cases the revoked device is blocked and key-rotation fanout is required.
- A future accepted account reset maps to critical `account_reset`: contacts must re-verify the account before sends resume under verified-required semantics.
- Current `account_identity_key_mismatch` maps only to `account_reset_required`: it is a critical blocked condition with no accepted lifecycle mutation and no silent contact-trust update.
- The policy always requires a visible contact notice and sets `may_silently_update_trust` to false.
- Native contact-warning platform adapter diagnostics must consume the checked failure/rollback harness and emit only local metadata-only telemetry cases. They may carry scenario/action/status/rollback-state labels and local idempotency hash refs, but must not carry raw account/device/user/session identifiers, failure payloads, Telegram auth artifacts, public/private key material, OS telemetry handles, console/crash/file/clipboard/debug payloads, network request handles, persistent log writes, server lifecycle mutation requests, or silent-trust update markers.
- Native contact-warning diagnostic sinks must consume the checked telemetry/redaction harness and accept only that redacted diagnostic shape. Sink implementations are local in-memory only and must not call OS telemetry, crash reporting, console/file/clipboard/debug export, persistent telemetry, network analytics, server lifecycle mutation, or silent-trust update paths.
- `native_contact_warning_diagnostic_sink_platform_adapter_harness` pins the contact-warning native diagnostic sink platform adapter layer. Every adapter must be a deny-by-default platform adapter that accepts only redacted diagnostic sink events and drops them without export. The adapter contract requires no network telemetry adapter, no OS telemetry adapter, no crash-reporting adapter, no persistent telemetry adapter, no console dump adapter, no file write adapter, no clipboard export adapter, no debug export adapter, no server lifecycle mutation, no silent trust update, and no raw identifier, failure payload, Telegram auth, or key-material fields.
- `native_contact_warning_diagnostic_sink_platform_adapter_scenario_harness` pins the contact-warning native diagnostic sink platform adapter scenario layer. Every deterministic adapter trace accepts only redacted diagnostic sink events and must end in drop-without-export with no platform output, no OS telemetry side effects, no network telemetry adapter, no crash-reporting adapter, no persistent telemetry adapter, no console dump adapter, no file write adapter, no clipboard export adapter, no debug export adapter, no server lifecycle mutation, no silent trust update, and no raw identifier, failure payload, Telegram auth, or key-material fields.
- `native_contact_warning_diagnostic_sink_platform_adapter_payload_fixtures` pins typed native contact-warning diagnostic sink platform adapter payload fixtures over the checked diagnostic sink platform adapter scenario harness. Every redacted adapter payload must have sensitive fields absent, no identifier fields, no OS telemetry handles, drop-without-export, no platform output, and no server lifecycle mutation.
- `native_contact_warning_diagnostic_sink_platform_adapter_payload_replay_idempotency_harness` pins a typed native contact-warning diagnostic sink platform adapter payload replay/idempotency harness over the checked diagnostic sink platform adapter payload fixtures. Duplicate redacted adapter payload handling must use a stable idempotency key, remain replay safe and drop-without-export, and keep no export on replay, no platform output on replay, no OS telemetry on replay, no identifier fields, no OS telemetry handles, no mutation on replay, no server lifecycle mutation on replay, and no silent trust update on replay.
- `native_contact_warning_diagnostic_sink_platform_adapter_payload_failure_rollback_harness` pins a typed native contact-warning diagnostic sink platform adapter payload failure/rollback harness over the checked diagnostic sink platform adapter payload replay/idempotency harness. Malformed duplicate payloads and failed duplicate drops must keep the same idempotency key, be malformed payload rejected, perform failed duplicate rollback, stay rollback required and rollback idempotent, remain drop-without-export, and keep no export on failure, no platform output on failure, no OS telemetry on failure, no identifier fields, no OS telemetry handles, no mutation on failure, no server lifecycle mutation on failure, and no silent trust update on failure.
- `native_contact_warning_diagnostic_sink_platform_adapter_payload_telemetry_redaction_harness` pins a typed native contact-warning diagnostic sink platform adapter payload telemetry/redaction harness over the checked diagnostic sink platform adapter payload failure/rollback harness. Failure diagnostics must stay as a redacted local diagnostic payload with a redacted local hash ref, local stable payload hash, metadata-only diagnostic envelope, deterministic diagnostic event, bounded diagnostic payload, and redaction required; they must keep no export, no platform output, no OS telemetry, no identifier fields, no OS telemetry handles, no failure payloads, no server lifecycle mutation, and no silent trust update.
- `native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_backpressure_harness` pins a typed native contact-warning diagnostic sink platform adapter payload retention/backpressure harness over the checked diagnostic sink platform adapter payload telemetry/redaction harness. Redacted diagnostics must use bounded in-memory retention with volatile retention only, retention cap enforced, drop oldest on overflow, dropped locally with backpressure signal, deterministic backpressure signal, and no queue growth beyond cap; retention must keep no persistent storage writes, no export on retention, no platform output on retention, no OS telemetry on retention, no server lifecycle mutation on retention, and no silent trust update on retention.
- `native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_replay_overflow_harness` pins a typed native contact-warning diagnostic sink platform adapter payload retention replay/overflow harness over the checked diagnostic sink platform adapter payload retention/backpressure harness. Repeated overflow handling must stay repeated overflow deterministic, keep the same backpressure result, coalesce repeated overflow signal, prevent no signal amplification and no queue growth beyond cap, and keep no export on overflow replay, no platform output on overflow replay, no OS telemetry on overflow replay, no server lifecycle mutation on overflow replay, and no silent trust update on overflow replay.
- `native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_expiry_harness` pins a typed contact-warning diagnostic sink platform adapter payload retention TTL cleanup/expiry harness over the checked retention replay/overflow harness. Expired redacted diagnostics must be removed from the in-memory ring only after the pinned TTL using a monotonic local clock; repeated cleanup must be idempotent, expired payload replay must be forbidden, and cleanup must keep no persistent storage writes, no export on cleanup, no platform output on cleanup, no OS telemetry on cleanup, no server lifecycle mutation on cleanup, and no silent trust update on cleanup.
- `native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_failure_rollback_harness` pins a typed contact-warning diagnostic sink platform adapter payload retention TTL cleanup failure/rollback harness over the checked TTL cleanup/expiry harness. Failed or partial cleanup must be rejected and rolled back locally, partial cleanup commits must not survive, expired payloads must not be restored or replayed, queue growth beyond cap must remain impossible, and failure handling must keep no persistent storage writes, no export on failure, no platform output on failure, no OS telemetry on failure, no server lifecycle mutation on failure, and no silent trust update on failure.
- `native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_retry_harness` pins a typed contact-warning diagnostic sink platform adapter payload retention TTL cleanup recovery/retry harness over the checked TTL cleanup failure/rollback harness. Retry after failed cleanup must occur only after reloading the TTL cleanup/expiry case, remain deterministic and local, keep rollback idempotent, prevent expired payload restore or replay, avoid queue growth beyond cap, and keep no persistent storage writes, no export on failure, no platform output on failure, no OS telemetry on failure, no server lifecycle mutation on failure, and no silent trust update on failure.
- `native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_backoff_harness` pins a typed contact-warning diagnostic sink platform adapter payload retention TTL cleanup recovery/backoff harness over the checked TTL cleanup recovery/retry harness. Bounded backoff after TTL cleanup recovery/retry must use a monotonic local clock, suppress retry during backoff, avoid CPU spin, timer spin, signal amplification, and queue growth beyond cap, and keep no persistent storage writes, no export on failure or backoff, no platform output on failure or backoff, no OS telemetry on failure or backoff, no server lifecycle mutation on failure or backoff, and no silent trust update on failure or backoff.
- `native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_jitter_harness` pins a typed contact-warning diagnostic sink platform adapter payload retention TTL cleanup recovery/jitter harness over the checked TTL cleanup recovery/backoff harness. Deterministic jitter after TTL cleanup recovery/backoff must use `[0, 31, 83]` ms with max 125 ms, use redacted retention case index only, avoid random APIs, wall-clock fingerprinting, device fingerprint timing, network timing signals, identifier-derived jitter, CPU spin, timer spin, signal amplification, expired payload restore/replay, and queue growth beyond cap, and keep no persistent storage writes, no export on failure or backoff, no platform output on failure or backoff, no OS telemetry on failure or backoff, no server lifecycle mutation on failure or backoff, and no silent trust update on failure or backoff.

Lifecycle key-rotation fanout:

- Applied lifecycle mutations with `device_activated` or `device_revoked` require a fanout-ready key-rotation plan before a future public API can return success.
- `replay`, invalid envelopes, ownership rejections, and state-machine rejections do not require key-rotation fanout.
- The fanout planner considers active sessions for the affected internal user account and ignores duplicate sessions, destroying sessions, and sessions where that user is not a participant.
- The runtime lookup path must use the server-owned user-session index for the affected internal `user_id`; future public APIs must not accept a client-provided session list for lifecycle fanout.
- Session lookup failures are typed as `session_lookup_failed`; delivery failures are typed as `delivery_failed`. Both map future API success gating to `key_rotation_unavailable` with HTTP 503.
- A successful fanout plan is an internal server plan with public per-session events only; public API responses expose `event_hash`, `target_device_id`, `key_rotation`, and typed `contact_warning` metadata.
- If a required fanout plan is missing, mismatched, not configured, or delivery is unavailable, the future API response maps to `key_rotation_unavailable` with HTTP 503.
- The server event shape is delivered through the WebSocket fanout bridge when a mounted lifecycle request applies a device activation or revocation and active affected sessions exist:

```json
{
  "type": "device_key_rotation_required",
  "v": 1,
  "session_id": "sess_...",
  "event_hash": "sha256-hex",
  "account_id": "acct_...",
  "device_id": "dev_...",
  "reason": "device_linked",
  "issued_at": "2026-05-22T01:00:00.000Z"
}
```

Supported `reason` values:

- `device_linked`
- `device_revoked`

The event intentionally excludes database ids, Telegram ids, display names, private keys, sender keys, and ciphertext.

The Mini App accepts this event only when:

- the top-level shape has no unknown fields;
- `v` is `1`;
- ids are URL-safe bounded ids;
- `event_hash` is lowercase 64-character SHA-256 hex;
- `reason` is one of the supported lifecycle key-rotation reasons;
- `issued_at` is a canonical UTC ISO timestamp;
- `session_id` matches the active session.

Accepted events are deduplicated by `session_id`, `event_hash`, `account_id`, `device_id`, and `reason`, then the current client rotates and redistributes its local sender key. This is a conservative notification path; it does not give the server plaintext, private keys, or direct device-trust mutation authority.

Future native lifecycle API contract:

```http
POST /api/me/device-lifecycle/events
```

Status: lifecycle events are mounted in Express with app-owned auth, private hash-only token resolver/storage, private token issuance/rotation/revoke policy, lifecycle route factory, Redis-backed rate limiter service, runtime wiring, and explicit WebSocket fanout bridge. Token-bootstrap challenge/submit routes are mounted only in disabled auth-preflight mode: app-owned auth and rate limiting run, valid requests return `bootstrap_not_enabled`, and runtime challenge issue, submit executor, token issue, token rotation, and transaction paths remain unmounted. Native UX and token issuance are not exposed yet.

Executor status: mounted through runtime wiring. `executeDeviceLifecycleApiRequest` is dependency-injected for tests; `executeDeviceLifecycleApiRequestWithRuntimeServices` lazily loads production mutation/fanout dependencies and receives an explicit broadcast function from the route wiring.

Route factory status: mounted. `src/api/deviceLifecycleRoutes.ts` defines a dependency-injected Express route factory for app-owned auth, per-account rate limiting, and executor dispatch. `src/api/server.ts` mounts it before the generic API `404` fallback through `src/api/deviceLifecycleRuntimeWiring.ts`.

Rate limiter status: wired. `src/services/deviceLifecycleRateLimiter.ts` provides `createRedisDeviceLifecycleRateLimiter`, which keys by authenticated internal user id, uses Redis `SET ... EX ... NX` for the first request in a window, uses `INCR` for existing windows, restores missing TTLs defensively, and propagates Redis failures so the route can fail closed before mutation work.

Auth status: wired to the mounted route. `src/services/deviceLifecycleAppAuth.ts` provides `createDeviceLifecycleAppAuthenticator`, which accepts only:

```http
Authorization: Phantom-App-Device-V1 <opaque-token>
```

The skeleton rejects missing auth, malformed auth, duplicate authorization headers, unsupported schemes, short or oversized tokens, unsafe token characters, Telegram `X-Init-Data`, and Telegram `init_data` query artifacts before resolver work. The injected resolver must prove the token maps to an active app-owned device session and internal `users.id`; unsafe ids, expired sessions, revoked sessions, and invalid expiry values fail closed as `auth_invalid`.

Token resolver status: wired to the mounted route. `src/services/deviceLifecycleAppTokenResolver.ts` hashes the presented opaque token with SHA-256, looks up `device_lifecycle_auth_tokens.token_hash`, rejects revoked or expired token rows, joins to `identity_devices` and `app_accounts`, and returns auth context only when the account/device row is active, app-account ownership is active, and both match the token. Plaintext lifecycle auth tokens are not stored.

Token issuance status: implemented but private. `src/services/deviceLifecycleAppTokenService.ts` generates opaque 32-byte-random tokens, returns plaintext only once to its caller, inserts only the token hash, requires an active identity device with `signing_public_key`, revokes old unrevoked device tokens during issue/rotation, enforces bounded TTLs, and provides token/device revoke helpers. No public token issuance route exists yet.

Token bootstrap status: private policy, challenge storage, encrypted delivery, private transaction orchestration, API contract, disabled public auth-preflight, and native readiness guards are implemented. Public challenge/submit paths are visible only in disabled auth-preflight mode and return `bootstrap_not_enabled`; runtime token issuance is not enabled.

Canonical detail now lives in the checked contract docs instead of being duplicated here:

- `NATIVE_TOKEN_BOOTSTRAP_CONTRACT.md` for native secure-storage, local-confirmation, signed bootstrap payloads, and linked-device encrypted delivery requirements.
- `NATIVE_TOKEN_BOOTSTRAP_MOUNT_READINESS.md`, `NATIVE_TOKEN_BOOTSTRAP_ISSUANCE_STATE.md`, and `NATIVE_TOKEN_BOOTSTRAP_DISABLED_PUBLIC_STATE.md` for the current disabled public mount and future enablement gates.
- `NATIVE_TOKEN_BOOTSTRAP_RUNTIME_ISSUANCE_CANDIDATE.md`, `NATIVE_TOKEN_BOOTSTRAP_PRODUCTION_ISSUANCE_SMOKE.md`, and `NATIVE_TOKEN_BOOTSTRAP_NATIVE_UX_EVIDENCE.md` for the future enabled-issuance review path.
- `NATIVE_TOKEN_BOOTSTRAP_NATIVE_UX_ARTIFACTS.md`, `NATIVE_TOKEN_BOOTSTRAP_NATIVE_UX_HARNESS.md`, `NATIVE_TOKEN_BOOTSTRAP_NATIVE_PROTOCOL_PACKAGE.md`, and `NATIVE_TOKEN_BOOTSTRAP_NATIVE_PROTOCOL_ADAPTERS.md` for checked native UX/protocol readiness.
- `NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_*.md` and `NATIVE_TOKEN_BOOTSTRAP_NATIVE_LOCAL_CONFIRMATION_BRIDGE_API_*.md` for the guarded local-confirmation, bridge API, diagnostic sink, payload retention, TTL cleanup, recovery, backoff, and deterministic jitter contracts.

Protocol invariants that must remain true while token-bootstrap issuance is disabled:

- app-owned auth must run before token-bootstrap rate limiting or body dispatch;
- Telegram bridge auth must not be accepted for native lifecycle token issuance;
- plaintext lifecycle tokens must never be returned for linked-device token issue;
- token-bootstrap challenge consume and token issue/rotation must remain private unless an enabled issuance transition passes the checked review gates;
- diagnostic/telemetry paths must remain redacted, local-only, bounded, and unable to export identifiers, token material, private-key references, Telegram auth artifacts, OS handles, mutation requests, issuance requests, or public token issuance;
- production public state remains `challenge_submit_public/disabled` until the runtime issuance candidate, production smoke, native UX evidence/artifacts/harness, shared native protocol package, platform protocol adapters, operations, CI, and deploy markers all pass.

Token delivery AAD:

```json
{
  "v": 1,
  "kind": "device-lifecycle-token-delivery-aad",
  "encryption": "ECDH-P256-AES-GCM-SHA256",
  "action": "linked-device-token-issue",
  "account_id": "acct_...",
  "requester_device_id": "dev_approver",
  "target_device_id": "dev_target",
  "target_device_public_key": "base64url-raw-p256-public-key",
  "challenge": {
    "id": "challenge_...",
    "nonce": "base64url_nonce"
  }
}
```

Token delivery envelope:

```json
{
  "v": 1,
  "kind": "device-lifecycle-token-delivery",
  "encryption": "ECDH-P256-AES-GCM-SHA256",
  "action": "linked-device-token-issue",
  "account_id": "acct_...",
  "requester_device_id": "dev_approver",
  "target_device_id": "dev_target",
  "target_device_public_key": "base64url-raw-p256-public-key",
  "challenge": {
    "id": "challenge_...",
    "nonce": "base64url_nonce"
  },
  "ephemeral_public_key": "base64url-raw-p256-public-key",
  "iv": "base64url-12-byte-iv",
  "ciphertext": "base64url-aes-gcm-ciphertext"
}
```

Token delivery plaintext, visible only after target-device decryption:

```json
{
  "v": 1,
  "kind": "device-lifecycle-app-token",
  "token": "opaque-token",
  "account_id": "acct_...",
  "device_id": "dev_target",
  "issued_at": "2026-05-22T00:02:00.000Z",
  "expires_at": "2026-05-29T00:02:00.000Z"
}
```

Bootstrap signed envelope:

```json
{
  "v": 1,
  "kind": "device-lifecycle-token-bootstrap-signature",
  "algorithm": "ECDSA-P256-SHA256",
  "signer": {
    "account_id": "acct_...",
    "device_id": "dev_...",
    "signing_public_key": "base64url-raw-p256-public-key"
  },
  "payload": {
    "v": 1,
    "kind": "device-lifecycle-token-bootstrap",
    "action": "self-token-issue",
    "account_id": "acct_...",
    "requester_device_id": "dev_...",
    "target_device_id": "dev_...",
    "challenge": {
      "id": "challenge_...",
      "nonce": "base64url_nonce"
    },
    "delivery": {
      "kind": "same-device-tls",
      "target_device_id": "dev_..."
    },
    "user_confirmation": {
      "kind": "native-local-auth",
      "confirmed_at": "2026-05-22T00:01:30.000Z",
      "nonce": "base64url_nonce"
    }
  },
  "signature": "base64url-raw-p256-ecdsa-rs"
}
```

Supported bootstrap actions:

- `self-token-issue`
- `self-token-rotate`
- `linked-device-token-issue`

Delivery policy:

- `self-token-issue` and `self-token-rotate` require `requester_device_id === target_device_id` and `delivery.kind === "same-device-tls"`. Only this path may receive plaintext token material, and only on the same device connection.
- `linked-device-token-issue` requires `requester_device_id !== target_device_id`, an active target identity-device row with `signing_public_key`, and `delivery.kind === "target-device-encrypted"`. The delivery public key must match the target device public key and the future route must not return plaintext token material to the requester.

Bootstrap rejection statuses are typed as `signer_payload_mismatch`, `signer_not_found`, `signing_key_missing`, `signing_key_mismatch`, `challenge_not_found`, `challenge_mismatch`, `challenge_expired`, `challenge_already_used`, `confirmation_stale`, `target_not_found`, `target_revoked`, `target_payload_mismatch`, `target_signing_key_missing`, or `delivery_policy_mismatch`.

Native UX/API and runtime token-bootstrap issuance are still future work. The public challenge/submit paths may remain visible only in disabled auth-preflight mode, public lifecycle token issuance remains unavailable, and any future enablement must pass the runtime issuance candidate plan, production issuance smoke plan, native UX evidence plan, native UX artifact-set guard, native UX harness guard, native protocol package guard, and native protocol adapter guards first.

Runtime wiring status: mounted through `src/api/server.ts`. `src/api/deviceLifecycleRuntimeWiring.ts` creates route dependencies from the runtime token resolver, app-owned authenticator, Redis-backed limiter, internal lifecycle API executor, and an explicit broadcast dependency. `src/api/deviceLifecycleFanoutBridge.ts` fails closed if WebSocket fanout is unavailable.

Request:

```json
{ "envelope": "<canonical device-lifecycle-signature JSON>" }
```

Request rules:

- Body must be a JSON object with a non-empty string `envelope`.
- Maximum envelope size is 16 KB in UTF-8 bytes.
- Rate limit is 10 accepted requests per 60 seconds per authenticated account before mutation work runs.
- The authenticated app-owned account must match the mutation user; Telegram bridge auth is not sufficient for the final native endpoint.
- The route layer must use app-owned auth, not Telegram `X-Init-Data`, before rate-limit or executor work runs.
- The executor returns `auth_required`, `auth_invalid`, `rate_limited`, and `bad_payload` before mutation work runs.
- Mutation rejections and replay responses do not run fanout; applied device activation/revoke results must pass fanout orchestration before API success is returned.
- Unexpected mutation errors map to `internal_error`. Unexpected fanout errors after an applied mutation map to `key_rotation_unavailable`.

Required preconditions before the endpoint may be exposed:

- `app_owned_account_auth`
- `authenticated_account_matches_mutation_user`
- `bounded_json_body`
- `per_account_rate_limit`
- `hash_only_active_device_token_resolver`
- `private_token_issuance_policy`
- `encrypted_target_token_delivery`
- `canonical_signed_lifecycle_envelope`
- `trusted_signer_ownership`
- `transactional_state_mutation`
- `key_rotation_fanout_gate`
- `contact_warning_policy`

Successful response:

```json
{
  "ok": true,
  "status": "device_activated",
  "event_hash": "sha256-hex",
  "target_device_id": "dev_...",
  "key_rotation": {
    "required": true,
    "reason": "device_linked",
    "account_id": "acct_...",
    "device_id": "dev_..."
  },
  "contact_warning": {
    "status": "visible_warning",
    "warning": "new_device_linked",
    "severity": "notice",
    "account_id": "acct_...",
    "device_id": "dev_...",
    "trust_action": "require_new_device_verification",
    "send_action": "block_new_device_until_verified",
    "requires_contact_notice": true,
    "requires_contact_reverification": false,
    "requires_key_rotation_fanout": true,
    "accepted_lifecycle_mutation": true,
    "may_silently_update_trust": false
  }
}
```

Accepted statuses:

- `device_activated`
- `device_revoked`
- `replay`

`replay` is a successful idempotent response with `key_rotation.required: false` and no `contact_warning`.
Applied activation/revoke success responses must include a visible `contact_warning`; if that warning cannot be derived, success fails closed as `internal_error`.
Success responses must not expose database row ids, internal `user_id`, Telegram ids, or private key material.

Client contact-warning consumption:

- `mini-app/src/deviceLifecycleContactWarning.ts` is the strict client/native-facing parser and UI-action contract for `contact_warning`.
- `src/shared/contactWarningProtocolCore.ts` is the Phase 1 backend-compiled shared reference for the same warning wire metadata, applied API response consumption, and platform-neutral UI model derivation.
- `npm run check:shared-contact-warning-protocol-core` checks that shared reference against deterministic vectors, Mini App-compatible behavior, backend warning policy output, forbidden auth/network/token markers, and release-gate wiring.
- Applied `device_activated` responses without matching `new_device_linked` metadata are blocked by the client contract.
- Applied `device_revoked` responses without matching `device_revoked` or `device_lost` metadata are blocked by the client contract.
- `replay` must not include `contact_warning`; if it does, the client contract blocks it as unexpected lifecycle warning metadata.
- Warnings with unknown fields, unsafe ids, missing `requires_contact_notice: true`, `may_silently_update_trust` other than `false`, or semantic mismatches are rejected.
- The client contract produces platform-neutral UI action keys: `verify_new_device`, `stop_using_revoked_device`, `review_lost_device`, or `reverify_account`.
- Backend API response tests and Mini App consumption tests compare against the same deterministic `deviceLifecycleContactWarning` protocol vectors.
- The client warning inbox stores only public warning metadata and UI action state. Marking a warning as seen does not clear blocking state; resolution requires the matching action (`verified_new_device`, `removed_revoked_device`, `reviewed_lost_device`, or `reverified_account`).
- `mini-app/src/deviceLifecycleContactWarningActions.ts` is the platform-neutral action adapter for Mini App and future native clients. It maps warning inbox items to either `open_verification` or `remove_local_trust`, marks seen state through the inbox contract, requires confirmation before trust removal, and returns typed `verification_required`, `confirmation_required`, `resolved`, `unchanged`, or `blocked` outcomes.
- `mini-app/src/deviceLifecycleContactWarningActionFixtures.ts` and `tests/fixtures/device-lifecycle-contact-warning-actions.v1.json` pin the canonical action-adapter plans and scenario traces for future Android, iOS, and desktop clients.
- `src/services/deviceLifecycleContactWarningNativeActionHarness.ts`, `native/{android,ios,desktop}/contact-warning/contactWarningNativeActionHarness.mjs`, and `tests/fixtures/device-lifecycle-contact-warning-native-action-harness.v1.json` prove each future native client consumes the same action fixture, forbids network/production mutation, forbids Telegram `init_data` and private-key material, and preserves explicit-confirmation/local-trust-removal semantics.
- `src/services/deviceLifecycleContactWarningNativeUiStateContract.ts`, `native/{android,ios,desktop}/contact-warning/contactWarningNativeUiStateContract.mjs`, and `tests/fixtures/device-lifecycle-contact-warning-native-ui-state-contract.v1.json` pin native UI states and transitions over the action harness: verification actions open verification and stay seen-only, destructive review actions require confirmation before local trust removal, trust-removal failures surface `blocked`, and all paths stay local-only.
- `src/services/deviceLifecycleContactWarningNativeScenarioReducer.ts`, `native/{android,ios,desktop}/contact-warning/contactWarningNativeScenarioReducer.mjs`, and `tests/fixtures/device-lifecycle-contact-warning-native-scenario-reducer.v1.json` pin the pure native reducer traces over the UI state contract: verification remains unresolved, destructive warnings require confirmation plus local trust removal or missing-trust proof, storage failures stay blocked, and forbidden bypass traces are rejected.
- `src/services/deviceLifecycleContactWarningNativeScreenUxHarness.ts`, `native/{android,ios,desktop}/contact-warning/contactWarningNativeScreenUxHarness.mjs`, and `tests/fixtures/device-lifecycle-contact-warning-native-screen-ux-harness.v1.json` pin the future Android/iOS/desktop screen UX over the reducer: warnings are visible before action, sends remain blocked while unresolved, verification opens a verification surface without resolving, destructive review shows confirmation and local-trust progress, and storage failure stays on a blocked error surface.
- `src/services/deviceLifecycleContactWarningNativePlatformAdapterFacade.ts`, `native/{android,ios,desktop}/contact-warning/contactWarningNativePlatformAdapterFacade.mjs`, and `tests/fixtures/device-lifecycle-contact-warning-native-platform-adapter-facade.v1.json` pin the future Android/iOS/desktop platform adapter facade over the screen UX: adapters remain local-only, refresh send blockers, keep verification seen-only, require confirmation before local trust removal, resolve only after local trust is removed or proven missing, and never perform server lifecycle mutation.
- `src/services/deviceLifecycleContactWarningNativePlatformAdapterScenarioHarness.ts`, `native/{android,ios,desktop}/contact-warning/contactWarningNativePlatformAdapterScenarioHarness.mjs`, and `tests/fixtures/device-lifecycle-contact-warning-native-platform-adapter-scenario-harness.v1.json` pin deterministic local operation traces over the platform adapter facade: verification cannot resolve trust, destructive review cannot remove trust before confirmation, resolution requires removed/missing local trust proof, storage failure stays blocked, and bypass traces cannot use network, server lifecycle mutation, Telegram auth, private-key material, or silent trust updates.
- `src/services/deviceLifecycleContactWarningNativePlatformAdapterPayloadFixtures.ts`, `native/{android,ios,desktop}/contact-warning/contactWarningNativePlatformAdapterPayloadFixtures.mjs`, and `tests/fixtures/device-lifecycle-contact-warning-native-platform-adapter-payload-fixtures.v1.json` pin typed local request/response payloads for every platform adapter operation and bind them to the checked scenario traces. These payloads use local opaque refs only and deny raw account/device/user/session identifiers, public/private key material, Telegram auth artifacts, lifecycle tokens, network request handles, server mutation requests, and silent-trust update fields.
- `src/services/deviceLifecycleContactWarningNativePlatformAdapterReplayIdempotencyHarness.ts`, `native/{android,ios,desktop}/contact-warning/contactWarningNativePlatformAdapterReplayIdempotencyHarness.mjs`, and `tests/fixtures/device-lifecycle-contact-warning-native-platform-adapter-replay-idempotency-harness.v1.json` pin duplicate local operation handling over the payload fixtures: replay is idempotent and local-only, verification stays seen-only, confirmation stays required, resolved warnings do not reopen, storage failures stay blocked, and replay cannot use network retry, server lifecycle mutation retry, Telegram auth refresh, private-key reread, raw identifier lookup, automatic failure resolution, or silent trust update.
- `src/services/deviceLifecycleContactWarningNativePlatformAdapterFailureRollbackHarness.ts`, `native/{android,ios,desktop}/contact-warning/contactWarningNativePlatformAdapterFailureRollbackHarness.mjs`, and `tests/fixtures/device-lifecycle-contact-warning-native-platform-adapter-failure-rollback-harness.v1.json` pin malformed replay and local-operation failure handling over the replay/idempotency harness: failures are local-only, rollback-required, rollback-idempotent, and cannot partially resolve warnings, partially commit trust removal, reopen resolved warnings, clear storage failures, export failure payloads, retry network/server mutation, refresh Telegram auth, reread private keys, or look up raw identifiers.
- The warning action adapter treats `verify_new_device` and `reverify_account` as verification-surface actions. The action itself only marks the warning as seen; actual resolution happens after verified identity trust is stored.
- The warning action adapter may resolve `stop_using_revoked_device` or `review_lost_device` only after explicit user confirmation and local `identityTrust` removal for the affected account/device. It does not mutate server lifecycle state.
- The Mini App QR/safety-number verification path resolves matching `new_device_linked` warnings through `verified_new_device` after `identityTrust` stores a verified peer-device record. It also resolves matching account re-verification warnings through `reverified_account` after verified trust for that account is stored. Unrelated QR verification, changed keys, malformed QR payloads, or seen-only warning review do not clear the warning.

Error mapping:

- `bad_payload`, `invalid_envelope`, `signer_payload_mismatch`: HTTP 400.
- `auth_required`, `auth_invalid`: HTTP 401.
- `signer_not_found`, `signing_key_mismatch`: HTTP 403.
- `target_not_found`: HTTP 404.
- `signing_key_missing`, `target_revoked`, `target_key_mismatch`, `account_identity_key_mismatch`, `target_payload_mismatch`: HTTP 409.
- `rate_limited`: HTTP 429 with optional `retry_after_sec`.
- `key_rotation_unavailable`: HTTP 503.
- `internal_error`: HTTP 500.

Safety-number material:

Current shared references:

- `src/shared/identityProtocolCore.ts` - backend-compiled Phase 1 protocol core for Node/shared tests.
- `mini-app/src/identity.ts` - current Mini App client behavior.
- `npm run check:shared-identity-protocol-core` - preflight that checks the shared core against protocol vectors and release-gate wiring.

1. Normalize both parties.
2. Sort by `account_id`, `device_id`, `identity_public_key`, then `device_public_key`.
3. Serialize exactly:

```json
{
  "v": 1,
  "kind": "identity-device-safety-number",
  "parties": []
}
```

4. Hash the serialized JSON with SHA-256.
5. Convert the hash to a 60-digit decimal number by taking `hash mod 10^60`.
6. Render as 12 groups of 5 digits for user comparison.

Security meaning:

- A changed account identity key or device public key changes the safety number.
- The format is order-independent so both peers derive the same number.
- This is a protocol vector foundation for Android, iOS, and desktop clients.

Identity verification QR payload:

Current reference helpers:

- `src/shared/identityProtocolCore.ts`
- `mini-app/src/identityQr.ts`
- `npm run check:shared-identity-protocol-core`

QR string format:

```text
phantom-idv1:<base64url-unpadded-canonical-json>
```

Canonical decoded JSON:

```json
{
  "v": 1,
  "kind": "identity-device-verification",
  "account_id": "acct_alice",
  "device_id": "dev_phone",
  "identity_public_key": "base64url-raw-p256-public-key",
  "device_public_key": "base64url-raw-p256-public-key",
  "identity_fingerprint": "ABCD ...",
  "device_fingerprint": "1234 ...",
  "identity_public_key_sha256": "64-hex-sha256",
  "device_public_key_sha256": "64-hex-sha256"
}
```

QR payload rules:

- The QR payload describes one account/device party only.
- A scanner combines the QR party with its own local account/device party and derives the same 60-digit safety number described above.
- The base64url segment is unpadded RFC 4648 URL-safe encoding.
- Decoded canonical JSON is capped at 2048 bytes.
- Field order is part of the v1 canonical format.
- Parsers reject unknown fields, missing fields, non-canonical field order, malformed ids, malformed P-256 public keys, and mismatched fingerprints or SHA-256 hashes.
- The payload contains public key material and derived public-key metadata only.
- The payload must not contain private keys, Telegram auth data, server session ids, trust timestamps, or `verified_at`.

Current non-goals:

- No final app-owned account authentication yet.
- No device linking or revocation yet.
- No server-side trust database; trust decisions remain client-side.
- Client-side account/device trust history and QR parsing have a Settings UI surface, but this is not yet final contact verification or message-send enforcement.
- Safety-number or QR verification is not yet mandatory.

## Client-Side Account/Device Trust History

Current reference helper:

- `mini-app/src/identityTrust.ts`

Storage key format:

```text
phantom_identity_device_trust_v1:<owner_account_id>:<peer_account_id>:<peer_device_id>
```

Stored record shape:

```json
{
  "v": 1,
  "owner_account_id": "acct_local",
  "account_id": "acct_peer",
  "device_id": "dev_peer",
  "identity_fingerprint": "ABCD ...",
  "device_fingerprint": "1234 ...",
  "identity_public_key_sha256": "64-hex-sha256",
  "device_public_key_sha256": "64-hex-sha256",
  "first_seen_at": 1770000000000,
  "last_seen_at": 1770000000000,
  "verified_at": 1770000000000
}
```

Trust-history rules:

- Records are scoped by local owner account id, peer account id, and peer device id.
- The stored record intentionally does not include raw public keys.
- First-seen and last-seen timestamps are local-device metadata.
- `verified_at` is set only after an explicit verification action, such as comparing a safety number or QR payload.
- Re-seeing the same identity/device key updates `last_seen_at` and preserves `first_seen_at`.
- Seeing a changed account identity key returns `identity_key_changed` and does not overwrite the stored trust record.
- Seeing a changed device key returns `device_key_changed` and does not overwrite the stored trust record.

Current Mini App UI surface:

- `mini-app/src/identityVerificationModel.ts`
- `mini-app/src/components/IdentityVerificationPanel.tsx`

The Settings panel can list identity devices registered for the current Telegram-authenticated bridge account, copy the selected device's `phantom-idv1:` QR payload, accept a peer QR payload, display the 60-digit safety number, and store a local verified trust record after explicit user action.
Where supported by the WebView/browser, the panel can also use `BarcodeDetector` plus `getUserMedia` to scan the same `phantom-idv1:` payload from the camera. Unsupported or denied camera access falls back to copy/paste input and does not change trust semantics.

Current UI limits:

- It does not generate long-term app-owned private keys inside Telegram WebView storage.
- Camera scanning depends on browser/WebView QR-detection support; copy/paste remains the compatibility path.
- The Settings UI is still not final contact verification UX for native clients.

## Identity Send Policy

Reference helper:

- `mini-app/src/identitySendPolicy.ts`

Tests:

- `tests/identity-send-policy.test.ts`

Policy modes:

- `standard`: existing compatibility mode for current Mini App sessions.
- `verified_required`: high-security mode for sessions or messages that require verified app-owned peer devices.

Peer identity states:

- `verified`: the peer account/device keys match local trust history and have `verified_at`.
- `known_unverified`: the peer account/device keys match local trust history but were not explicitly verified.
- `untrusted`: the peer account/device keys have not been seen on this local device.
- `missing`: the sender cannot map the recipient to an app-owned account/device identity.
- `changed`: local trust history exists, but the account identity key or device key changed.
- `invalid`: malformed account/device identity material or unsafe ids.

Decision rules:

- `changed` and `invalid` block sending in every policy mode.
- In `standard` mode, `untrusted`, `known_unverified`, `missing`, and no-peer identity are warnings, not hard blocks.
- In `verified_required` mode, every recipient peer must be `verified`.
- In `verified_required` mode, `untrusted`, `known_unverified`, `missing`, and no-peer identity block sending.

Current enforcement limit:

- The live Mini App composer currently evaluates the policy in `standard` mode when a local app-owned identity device is available.
- In `standard` mode, changed or invalid trusted peer device material blocks sending; missing or unverified identity-device material remains a warning and does not break legacy sessions.
- `verified_required` is exposed when creating a session and is applied by the live composer.
- When `verified_required` blocks, the Mini App shows the blocking peer/device state (`missing`, `untrusted`, `known_unverified`, `changed`, or `invalid`) and links back to the verification surface.

## Key Exchange Flow

1. Client joins WebSocket session.
2. Client creates a fresh P-256 ECDH keypair for that session.
3. Client sends:

```json
{
  "type": "key_exchange",
  "session_id": "sess_...",
  "public_key": "base64url-raw-p256-public-key",
  "identity_device": {
    "account_id": "acct_...",
    "device_id": "dev_..."
  }
}
```

`identity_device` is optional for compatibility with current Mini App sessions. If present, it is only a claim by id. The client must not send identity public keys through this WebSocket field.

Server handling:

- If `identity_device` is omitted, the server relays the legacy key-exchange envelope without identity-device material.
- If `identity_device` is present, the server looks up an active `identity_devices` row for the authenticated user, `account_id`, and `device_id`, and requires a matching active `app_accounts` ownership row for the same account identity key.
- If no active app-account-bound row belongs to that user, the server returns `session_error: identity_device_not_found` and does not relay that key exchange.
- If the row exists, the server relays the public identity-device record from PostgreSQL, including optional `signing_public_key`, not key material supplied inside the WebSocket message.

4. Server relays to other joined clients:

```json
{
  "type": "key_exchanged",
  "session_id": "sess_...",
  "user_id": 2,
  "display_name": "Bob",
  "public_key": "base64url-raw-p256-public-key",
  "identity_device": {
    "account_id": "acct_bob",
    "device_id": "dev_laptop",
    "identity_public_key": "base64url-raw-p256-public-key",
    "device_public_key": "base64url-raw-p256-public-key",
    "signing_public_key": "optional-base64url-raw-p256-public-key",
    "created_at": "2026-05-22T00:00:00.000Z",
    "last_seen_at": "2026-05-22T00:00:00.000Z"
  }
}
```

`identity_device` in `key_exchanged` remains optional. A receiver treats missing or malformed identity-device material as `missing` for send-policy decisions rather than silently considering the peer verified.

5. Receiver checks the public key against the already-known key for that peer in the current session, then imports it and derives an ECDH wrap key.
6. Sender wraps its current sender key for that peer:

```json
{
  "type": "sender_key",
  "session_id": "sess_...",
  "target_user_id": 2,
  "wrapped_key": "base64url-aes-gcm-ciphertext",
  "iv": "base64url",
  "sender_key_epoch": 7
}
```

7. Server relays only to the target user:

```json
{
  "type": "sender_key",
  "session_id": "sess_...",
  "from_user_id": 1,
  "wrapped_key": "base64url-aes-gcm-ciphertext",
  "iv": "base64url",
  "sender_key_epoch": 7
}
```

Key-change behavior:

- The first public key seen for a peer in a session is accepted as the session key.
- Repeated delivery of the same public key is accepted and may re-send the sender key after reconnect.
- If the same peer later sends a different public key, the Mini App blocks replacement, does not call `addPeer`, does not re-wrap the sender key to the new key, and displays a key-change warning.
- The Mini App also stores the peer public-key fingerprint in device-local storage scoped by `session_id`, local user id, and peer user id. This lets the warning survive a Mini App reload inside the same active session without treating ephemeral session ECDH keys as permanent account identity keys.
- This does not replace the future app-owned account/device identity model or persistent cross-session trust history.

Sender-key limits:

- `wrapped_key` max length: 1024 chars.
- `iv` max length: 64 chars.
- `sender_key_epoch` is optional for legacy clients and required for new Mini App ciphertext.
- New clients generate a random initial sender-key epoch id for a session runtime and increment it on each sender-key rotation.
- Receiver keeps up to 5 sender-key epochs per peer for history decryption.
- When ciphertext includes `sender_key_epoch`, receivers select only matching keys instead of trial-decrypting the full key history.
- Current client rotates sender key every 50 sent messages or after 10 minutes if messages were sent since last rotation.

## Encrypted Message Plaintext

The server-visible message is ciphertext. The current client plaintext before encryption is versioned JSON:

```json
{
  "v": 1,
  "kind": "message",
  "body": "hello",
  "attachment": {
    "id": "att_mabc1234_deadbeef",
    "iv": "base64url",
    "aad_v": 1,
    "sender_key_epoch": 7,
    "meta": {
      "kind": "voice",
      "name": "optional",
      "mime": "optional",
      "size": 1234,
      "duration_ms": 1000
    }
  }
}
```

Rules:

- `body` is always a string.
- `v` is currently `1`.
- `kind` is currently `message`.
- `attachment` is optional.
- Attachment metadata exists only inside encrypted message plaintext.
- New AAD-bound attachments include `attachment.aad_v: 1`; receivers must not use legacy no-AAD decrypt fallback for those attachments.
- Attachment-only messages may use an empty `body`.
- New clients serialize plaintext through `mini-app/src/messageEnvelope.ts`.
- `src/shared/messageEnvelopeProtocolCore.ts` is the Phase 1 backend-compiled shared reference for message plaintext v1 envelopes plus message/attachment AAD serialization and parsing.
- `npm run check:shared-message-envelope-protocol-core` checks that shared reference against deterministic vectors, Mini App-compatible behavior, forbidden auth/network/token/runtime markers, and release-gate wiring.
- Current clients still accept the previous JSON shape `{ "body": "...", "attachment": ... }` as `legacy-json`.
- Current clients still accept legacy raw-text plaintext as a backward compatibility fallback.

Message ciphertext AAD:

New message ciphertext is encrypted with AES-GCM additional authenticated data:

```json
{
  "v": 1,
  "kind": "message-aad",
  "session_id": "sess_mabc1234_deadbeef",
  "message_id": "client-message-id",
  "sender_user_id": 1,
  "sender_key_epoch": 7,
  "plaintext_v": 1
}
```

Rules:

- `session_id` is the session that contains the message.
- `message_id` is the client-generated message id sent in the WebSocket payload.
- `sender_user_id` is the internal PostgreSQL user id of the sender.
- `sender_key_epoch` binds new ciphertext to the exact sender key epoch.
- `plaintext_v` binds the ciphertext to the plaintext envelope version.
- Receivers derive the same AAD from the relayed or stored message metadata before decryption.
- Current clients try AAD-bound message decrypt first, then fall back to legacy no-AAD decrypt only for existing history without `sender_key_epoch`.

Attachment ciphertext AAD:

New attachment binary ciphertext is encrypted with AES-GCM additional authenticated data:

```json
{
  "v": 1,
  "kind": "attachment-aad",
  "session_id": "sess_mabc1234_deadbeef",
  "attachment_id": "att_mabc1234_deadbeef",
  "sender_user_id": 1,
  "sender_key_epoch": 7,
  "attachment_v": 1
}
```

Rules:

- `session_id` is the session that contains the attachment.
- `attachment_id` is generated by the client before upload and sent to the server with the ciphertext.
- `sender_user_id` is the internal PostgreSQL user id of the sender.
- `sender_key_epoch` binds new attachment ciphertext to the exact sender key epoch.
- `attachment_v` binds the ciphertext to the attachment AAD version.
- Receivers derive the same AAD from encrypted message plaintext plus message sender metadata before decrypting the downloaded blob.
- Existing attachments without `aad_v: 1` are tried with AAD first and then with a legacy no-AAD fallback.

## Attachment Padding

Attachment binary plaintext is padded before encryption:

```text
[4 bytes big-endian original length][raw plaintext][zero padding]
```

Padding target:

- Current implementation uses Padme-style length bucketing.
- The receiver reads the first 4 bytes and strips trailing padding.
- If the encoded original length exceeds the padded payload length, decryption fails.

## Public Key Fingerprints

Current key fingerprint:

- Export raw P-256 public key.
- SHA-256 hash.
- Take first 16 bytes.
- Render as 8 groups of 4 uppercase hex chars:

```text
A1B2 C3D4 E5F6 0011 2233 4455 6677 8899
```

Current use:

- Displayed for user comparison.

Target v1 change:

- Use the identity/device safety-number format above for persistent account/device verification.
- Use the `phantom-idv1:` QR verification payload above for scanned device verification.
- Store verified fingerprints per contact/device.

## WebRTC Voice And Video Protocol

Voice room client messages:

```json
{ "type": "voice_join", "session_id": "sess_..." }
```

```json
{ "type": "voice_leave", "session_id": "sess_..." }
```

```json
{ "type": "speaking_state", "session_id": "sess_...", "speaking": true }
```

Voice room server messages:

```json
{
  "type": "voice_joined",
  "session_id": "sess_...",
  "user_id": 1,
  "peers": [
    {
      "user_id": 2,
      "display_name": "Bob",
      "muted": false,
      "video_enabled": false
    }
  ]
}
```

```json
{
  "type": "voice_peer_joined",
  "session_id": "sess_...",
  "user_id": 2,
  "display_name": "Bob"
}
```

```json
{ "type": "voice_peer_left", "session_id": "sess_...", "user_id": 2 }
```

```json
{
  "type": "speaking_state",
  "session_id": "sess_...",
  "user_id": 2,
  "speaking": true
}
```

WebRTC signaling client messages:

```json
{
  "type": "rtc_offer",
  "session_id": "sess_...",
  "target_user_id": 2,
  "sdp": "sdp"
}
```

```json
{
  "type": "rtc_answer",
  "session_id": "sess_...",
  "target_user_id": 2,
  "sdp": "sdp"
}
```

```json
{
  "type": "rtc_ice",
  "session_id": "sess_...",
  "target_user_id": 2,
  "candidate": {
    "candidate": "candidate-line",
    "sdpMid": "0",
    "sdpMLineIndex": 0,
    "usernameFragment": "optional"
  }
}
```

```json
{
  "type": "rtc_media_state",
  "session_id": "sess_...",
  "audio": true,
  "video": false
}
```

WebRTC signaling server messages:

```json
{ "type": "rtc_offer", "session_id": "sess_...", "from_user_id": 1, "sdp": "sdp" }
```

```json
{ "type": "rtc_answer", "session_id": "sess_...", "from_user_id": 1, "sdp": "sdp" }
```

```json
{ "type": "rtc_ice", "session_id": "sess_...", "from_user_id": 1, "candidate": {} }
```

```json
{
  "type": "rtc_media_state",
  "session_id": "sess_...",
  "user_id": 1,
  "audio": true,
  "video": false
}
```

Current media behavior:

- Media encryption is DTLS-SRTP from WebRTC.
- Topology is peer-to-peer mesh.
- TURN credentials are short-lived HMAC credentials.
- TURN credentials are prefetched and cached to reduce call start latency.
- Relay-only mode uses `iceTransportPolicy: "relay"` to hide peer public IPs at the cost of latency and TURN bandwidth.
- Default mode uses `iceTransportPolicy: "all"` for lower latency.
- Private host ICE candidates are filtered by the server.
- Server keeps relay and server-reflexive candidates.
- Filtering covers private IPv4, loopback, link-local, CGNAT, IPv6 loopback, IPv6 unique-local, IPv6 link-local, and IPv4-mapped private addresses.
- Filtered private candidate addresses are not logged.
- Max SDP size: 64000 chars.
- Max ICE candidate string size: 4096 chars.

Current low-latency media tuning:

- Audio constraints: echo cancellation, noise suppression, auto gain control, 48 kHz, mono.
- Video constraints: ideal/max 640x480, ideal 15 fps, max 20 fps.
- Preferred audio codec ordering: Opus first.
- Preferred video codec ordering: VP8 first.
- Opus SDP tuning: `minptime=10`, `useinbandfec=1`, `usedtx=1`, `stereo=0`.
- Audio sender bitrate cap: 48000 bps.
- Video sender bitrate cap: 500000 bps.
- Video degradation preference: maintain framerate.
- `iceCandidatePoolSize`: 4.
- Receiver latency hints: `playoutDelayHint=0`, `jitterBufferTarget=30` when supported.
- Speaking detection interval: 100 ms.
- Stats interval: 3000 ms.

## Call SAS

Current call SAS is used to detect signaling-server MITM when users compare it out of band.

Current shared references:

- `mini-app/src/webrtc.ts` extracts local/remote DTLS fingerprints and computes the Mini App call SAS shown to users.
- `src/shared/callVerificationProtocolCore.ts` is the Phase 1 backend-compiled shared reference for DTLS fingerprint extraction/normalization, display formatting, `phantom-sas-v1` SAS material serialization, and SAS computation.
- `npm run check:shared-call-verification-protocol-core` checks that shared reference against deterministic vectors, Mini App source markers, forbidden WebRTC runtime/auth/network/token markers, docs, verify, CI, and deploy wiring.
- `npm run check:shared-protocol-conformance` checks the call SAS vector together with identity, lifecycle warning, device lifecycle signed-envelope, and message/attachment envelope vectors through the compiled shared cores.
- `npm run check:protocol-vectors` runs the canonical `tests/protocol-vectors.test.ts` suite as a release gate after shared conformance so Mini App, backend, and shared primitive compatibility vectors stay first-class.

Inputs:

- `phantom-sas-v1`
- local DTLS-SRTP fingerprint
- remote DTLS-SRTP fingerprint
- `session_id`

Computation:

1. Normalize fingerprints by removing colons and uppercasing.
2. Sort the two fingerprints so both peers derive the same string.
3. Hash:

```text
phantom-sas-v1|fingerprintA|fingerprintB|session_id
```

4. SHA-256.
5. Take the first 32-bit big-endian integer.
6. Render `n % 10000000` as a 7-digit decimal split as `XXX-XXXX`.

Target v1 change:

- Bind SAS to app-owned identity/device keys as well as DTLS fingerprints.
- Display warnings if SAS changes during a call.

## Storage Mapping

Redis keys:

- `session:<session_id>` stores the session object.
- `invite:<invite_code>` maps invite code to session id.
- `user_sessions:<user_id>` stores active session ids for a user.
- `session:<session_id>:messages` stores encrypted messages.
- `session:<session_id>:keys` stores opaque REST key values.
- `session:<session_id>:attachments` stores attachment ids.
- `session:<session_id>:att:<attachment_id>` stores encrypted attachment blobs.

PostgreSQL:

- `users.tg_id`
- `users.public_key`
- `users.created_at`
- `app_accounts.user_id`
- `app_accounts.account_id`
- `app_accounts.identity_public_key`
- `app_accounts.created_at`
- `app_accounts.last_seen_at`
- `app_accounts.disabled_at`
- `identity_devices.user_id`
- `identity_devices.account_id`
- `identity_devices.device_id`
- `identity_devices.identity_public_key`
- `identity_devices.device_public_key`
- `identity_devices.signing_public_key`
- `identity_devices.created_at`
- `identity_devices.last_seen_at`
- `identity_devices.revoked_at`
- `device_lifecycle_events.event_hash`
- `device_lifecycle_events.account_id`
- `device_lifecycle_events.event_kind`
- `device_lifecycle_events.target_device_id`
- `device_lifecycle_events.signer_account_id`
- `device_lifecycle_events.signer_device_id`
- `device_lifecycle_events.signing_public_key`
- `device_lifecycle_events.payload_json`
- `device_lifecycle_events.envelope_json`
- `device_lifecycle_events.signature`
- `device_lifecycle_events.created_at`
- `device_lifecycle_auth_tokens.user_id`
- `device_lifecycle_auth_tokens.account_id`
- `device_lifecycle_auth_tokens.device_id`
- `device_lifecycle_auth_tokens.token_hash`
- `device_lifecycle_auth_tokens.created_at`
- `device_lifecycle_auth_tokens.expires_at`
- `device_lifecycle_auth_tokens.revoked_at`
- `device_lifecycle_auth_tokens.last_used_at`

PostgreSQL must not store message plaintext, attachment plaintext, or call media.
PostgreSQL must not store plaintext lifecycle app auth tokens; only SHA-256 token hashes are allowed in `device_lifecycle_auth_tokens`.

## Required Future v1 Work

Before Android, iOS, and desktop clients become primary:

- Define `protocol_version` for REST payloads, WS payloads, plaintext envelopes, and crypto AAD.
- Finish app-owned account/device authentication independent of Telegram. The server now has an `app_accounts` ownership ledger, but no final native login is exposed yet.
- Define identity key, signed prekey, one-time prekey, device key, and key bundle formats.
- Add deterministic crypto test vectors.
- Add device linking and device removal protocol.
- Add persistent account/device-level key-change warnings.
- Add mandatory safety-number or QR verification for high-security sessions.
- Define membership-change sender-key rotation rules.
- Define offline message behavior.
- Define sealed-sender or metadata-reduction strategy.
- Define backup and account recovery behavior.
- Decide whether to adopt Double Ratchet, MLS, or a mature audited library.
- Specify SFU media E2EE before using server-forwarded group calls.

## Test Vector Plan

Current repository vectors:

- Fixture: `tests/fixtures/protocol-vectors.v1.json`.
- Verification: `tests/protocol-vectors.test.ts`, `tests/ws-signaling.test.ts`, and `tests/protocol-envelopes.test.ts`.
- Current coverage:
  - base64url encoding and decoding;
  - P-256 public key import/export;
  - public key fingerprint rendering;
  - ECDH/HKDF wrap-key compatibility through sender-key unwrap;
  - AES-GCM text message decrypt;
  - protocol-versioned message plaintext envelope serialization and legacy parsing;
  - message ciphertext AAD binding to session id, message id, sender user id, and plaintext version;
  - attachment padding and unpadding;
  - attachment AES-GCM decrypt;
  - call SAS computation and DTLS fingerprint extraction;
  - SDP private host candidate filtering;
  - ICE candidate filtering;
  - malformed WebRTC target/media/candidate rejection guards;
  - REST error envelope shape;
  - WebSocket auth/session error envelope shape;
  - WebSocket auth-before-operation rejection;
  - malformed WebSocket top-level JSON payload rejection;
  - typed-field validation for supported WebSocket client messages;
  - successful canonical REST response envelope fixtures;
  - successful canonical WebSocket event envelope fixtures;
  - representative REST/WS happy-path fixtures for sessions, messages, attachments, keys, TURN credentials, auth, presence, voice, and WebRTC events.

The repository should add deterministic vectors for:

- sender-key rotation history;
- AAD-bound attachment fixtures after the v1 crypto update.

Compatibility rule: a new client implementation is not protocol-compatible until it passes these vectors.

Phase 1 shared conformance rule: the compiled shared identity, contact-warning, device lifecycle, message envelope, and call verification cores must pass `npm run check:shared-protocol-conformance`, and the canonical Mini App/backend/shared vector suite must pass `npm run check:protocol-vectors`, before a deploy that claims shared protocol compatibility.
