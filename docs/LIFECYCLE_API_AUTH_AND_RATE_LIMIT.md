# Lifecycle API Auth And Rate-Limit Plan

This document defines the guardrails for the future native lifecycle endpoint:

```http
POST /api/me/device-lifecycle/events
```

Current status: lifecycle routes are mounted with app-owned auth, private hash-only token resolver/storage, private token issuance/rotation/revoke policy, token-bootstrap policy, private token-bootstrap challenge storage, encrypted target-device token delivery primitives, private token-bootstrap transaction orchestration, token-bootstrap API contract/response mapping, route factory, private token-bootstrap API executor, disabled token-bootstrap auth-preflight runtime wiring, lifecycle route factory, Redis-backed rate limiter service, runtime wiring harness, explicit WebSocket fanout bridge, native client readiness fixtures, Android/iOS/desktop secure-storage/local-auth fixtures, a cross-platform native token-bootstrap gate, a runtime issuance candidate guard, a production issuance smoke plan guard, native UX evidence/artifact/harness guards, a shared native protocol package guard, platform-local native protocol adapter guards, local-confirmation screen/SDK/UI-module guards, a shared native local-confirmation runtime package guard, native local-confirmation bridge adapter guards, native bridge API stub/scenario-harness guards, typed native bridge API payload fixture guards, typed native bridge API adapter facade guards, typed native bridge API replay/idempotency harness guards, typed native bridge API failure/rollback harness guards, typed native bridge API telemetry/redaction harness guards, typed native bridge API diagnostic sink stub guards, and typed native bridge API diagnostic sink platform adapter harness guards. Public token-bootstrap challenge/submit paths are visible only in disabled auth-preflight mode: valid requests still return `bootstrap_not_enabled`, and native UX plus token issuance are not exposed yet.

The same disabled state now also includes typed native bridge API diagnostic sink platform adapter scenario harness, payload fixture, payload replay/idempotency, payload failure/rollback, payload telemetry/redaction, payload retention/backpressure, payload retention replay/overflow, payload retention TTL cleanup/expiry, payload retention TTL cleanup failure/rollback, TTL cleanup recovery/retry, TTL cleanup recovery/backoff, and TTL cleanup recovery/jitter guards so future native diagnostic adapter calls, payloads, duplicate handling, malformed payload handling, failed duplicate rollback, diagnostic payload telemetry, diagnostic payload retention, repeated buffer-full handling, expired-payload cleanup, cleanup failure, partial cleanup retry, rollback, recovery retry, bounded backoff, and deterministic jitter must stay deterministic, idempotent, local-only, redacted, metadata-only, bounded, volatile in-memory, drop-without-export, free of identifier/OS-handle/token/private-key/Telegram-auth fields, without CPU spin, timer spin, signal amplification, random APIs, wall-clock/device fingerprint timing, network timing signals, identifier-derived jitter, expired-payload restore, expired-payload replay, or queue growth beyond cap, and unable to use OS telemetry, crash, console, file, clipboard, debug, network, persistence, mutation, or issuance paths.

## Purpose

The lifecycle endpoint will eventually accept signed device-link approval and device-revoke envelopes from Android, iOS, desktop, and future app-owned web clients. It must not be exposed through the current Telegram bridge auth.

The signed envelope proves that a lifecycle event was signed by a registered lifecycle signing key. HTTP auth and rate limiting are separate protections:

- HTTP auth decides which app account is allowed to call the endpoint.
- The signed envelope proves the lifecycle signer and payload are trusted.
- Rate limiting protects the mutation and fanout path before expensive verification or database work runs.

## Auth Requirements

Future endpoint auth must be app-owned account/device auth.

Required properties:

- Do not accept Telegram `X-Init-Data` as sufficient auth for this endpoint.
- Do not accept Telegram `init_data` in query strings.
- Do not infer the account from the signed envelope before HTTP auth succeeds.
- Resolve auth to the internal PostgreSQL `users.id` before mutation work.
- Bind auth to an active app-owned device session or token.
- Store only hashes of opaque lifecycle auth tokens server-side; plaintext tokens must remain client-held auth material.
- Issue lifecycle auth tokens only for active identity devices with a registered `signing_public_key`.
- Keep at most one unrevoked lifecycle auth token per device.
- Reject revoked devices and expired sessions.
- Fail closed as `auth_required` or `auth_invalid`; do not continue to rate-limit or mutation work after auth failure.
- Keep private auth material out of logs, responses, `static/`, `dist/` web roots, and deploy bundles.

The route-layer auth context currently uses the scheme label:

```text
phantom-app-owned-device-v1
```

That label is a contract marker for route tests and future wiring. It is not a complete token format.

## Auth Service Skeleton

The app-owned auth service lives in:

```text
src/services/deviceLifecycleAppAuth.ts
```

It exports:

- `parseDeviceLifecycleAppAuthorization(req)`
- `authenticateDeviceLifecycleAppRequest(req, resolver, options)`
- `createDeviceLifecycleAppAuthenticator(resolver, options)`

Runtime behavior:

- Accepts only the explicit HTTP authorization scheme:

```http
Authorization: Phantom-App-Device-V1 <opaque-token>
```

- Rejects missing app-owned auth as `auth_required`.
- Rejects malformed auth, duplicate auth headers, unsupported schemes, short/oversized tokens, unsafe token characters, Telegram `X-Init-Data`, and Telegram `init_data` query artifacts as `auth_invalid`.
- Calls the injected resolver only after strict header parsing succeeds.
- The resolver must prove the token maps to an active app-owned device session.
- Resolver output is normalized to `{ userId, accountId, deviceId, scheme }`.
- Unsafe user ids, unsafe account/device ids, revoked sessions, expired sessions, and invalid expiry values fail closed as `auth_invalid`.

The auth service delegates token proof to a resolver. The current production route uses the private resolver/storage layer through runtime wiring.

## Token Issuance Policy

The private token service lives in:

```text
src/services/deviceLifecycleAppTokenService.ts
```

Runtime behavior:

- Generates opaque random tokens with 32 bytes of entropy.
- Returns the plaintext token only once to the caller of the private issuance service.
- Stores only the SHA-256 token hash in PostgreSQL.
- Requires an active `identity_devices` row for the same internal `user_id`, `account_id`, and `device_id`.
- Requires `identity_devices.signing_public_key` to be present, so legacy bridge-only devices do not receive lifecycle API tokens.
- Uses bounded TTL policy: minimum 60 seconds, default 7 days, maximum 30 days.
- Revokes existing unrevoked tokens for that device when issuing or rotating a token.
- Retries token-hash collisions without exposing plaintext token material to SQL.
- Provides explicit revoke helpers for a single token and for all tokens of a device.
- Does not import or mount `src/api/server.ts`.

## Token Resolver Storage

The private token resolver lives in:

```text
src/services/deviceLifecycleAppTokenResolver.ts
```

The PostgreSQL table is:

```text
device_lifecycle_auth_tokens
```

Runtime behavior:

- Stores only lowercase SHA-256 token hashes in `token_hash`.
- Resolves opaque `Phantom-App-Device-V1` tokens by hashing the presented token before database lookup.
- Requires the token row to be unrevoked and unexpired.
- Requires a matching active `identity_devices` row for the same `user_id`, `account_id`, and `device_id`.
- Rejects missing identity-device rows and revoked identity devices.
- Normalizes returned auth context to internal `users.id`, `account_id`, and `device_id`.
- Touches `last_used_at` only after a successful active-device resolution.
- Does not import or mount `src/api/server.ts`.

## Token Bootstrap Policy

The future native token-bootstrap policy lives in:

```text
src/services/deviceLifecycleTokenBootstrapPolicy.ts
```

Runtime behavior:

- Validates canonical signed `device-lifecycle-token-bootstrap` envelopes.
- Requires the signer to match `payload.account_id` and `payload.requester_device_id`.
- Requires the signer to be an active identity-device row with the same registered `signing_public_key`.
- Requires a matching, unconsumed, unexpired one-time server challenge bound to action, account, requester device, target device, challenge id, and nonce.
- Requires fresh local user confirmation after the challenge was issued and within the allowed confirmation window.
- Requires an active signing-capable target device.
- Allows plaintext token return only for `self-token-issue` and `self-token-rotate`, only when requester and target are the same device and delivery is `same-device-tls`.
- Requires `linked-device-token-issue` to use `target-device-encrypted` delivery and a delivery public key matching the target device public key.
- Does not mount a public bootstrap endpoint and does not call the private token service by itself.

## Token Bootstrap Challenge Storage

The private challenge service lives in:

```text
src/services/deviceLifecycleTokenBootstrapChallengeService.ts
```

The PostgreSQL table is:

```text
device_lifecycle_token_bootstrap_challenges
```

Runtime behavior:

- Issues bounded one-time challenge ids and nonces.
- Stores `user_id`, `account_id`, `requester_device_id`, `target_device_id`, and `action` with each challenge.
- Enforces TTL policy: minimum 30 seconds, default 5 minutes, maximum 10 minutes.
- Loads challenge rows with `FOR UPDATE` before policy evaluation.
- Rejects missing, used, expired, or payload-mismatched challenges with typed statuses.
- Consumes a challenge exactly once by setting `consumed_at`.
- Exposes consume through caller-provided DB clients so a future endpoint can consume the challenge in the same transaction as token issue/rotation.
- Does not mount a public route and does not call token issuance by itself.

## Encrypted Token Delivery Envelope

The encrypted target-device delivery primitive lives in:

```text
src/services/deviceLifecycleTokenDeliveryEnvelope.ts
```

Runtime behavior:

- Applies only to future `linked-device-token-issue`.
- Uses a server-ephemeral P-256 ECDH keypair for each envelope.
- Derives the AES-256-GCM key with HKDF-SHA-256.
- Binds AES-GCM AAD to `action`, `account_id`, `requester_device_id`, `target_device_id`, `target_device_public_key`, `challenge.id`, and `challenge.nonce`.
- Encrypts a canonical plaintext lifecycle-token object for the target device.
- Rejects tampered context, wrong target private keys, malformed/non-canonical envelopes, and plaintext account/device mismatches.
- Does not mount a public route; public route wiring and native UX are still separate future work.

## Token Bootstrap Transaction Service

The private transaction orchestrator lives in:

```text
src/services/deviceLifecycleTokenBootstrapTransactionService.ts
```

Runtime behavior:

- Starts a database transaction and locks the target bootstrap scope.
- Loads signer and target `identity_devices` rows with `FOR UPDATE`.
- Loads the one-time token-bootstrap challenge with `FOR UPDATE`.
- Evaluates the trusted bootstrap policy before token issue.
- Consumes the challenge, then issues or rotates the hash-only lifecycle token.
- Returns plaintext token material only for allowed same-device issue/rotation.
- Returns encrypted target-device delivery for allowed linked-device issue and never exposes linked-device plaintext in the result.
- Rolls back if token issue/rotation or token encryption fails after challenge consume.
- Does not mount a public route and is not imported by `src/api/server.ts`.

## Token Bootstrap API Contract (Unmounted)

The unmounted future public contract lives in:

```text
src/services/deviceLifecycleTokenBootstrapApiContract.ts
```

Future paths:

```http
POST /api/me/device-lifecycle/token-bootstrap/challenges
POST /api/me/device-lifecycle/token-bootstrap
```

Runtime contract:

- Uses bounded JSON request normalization with a 16 KB body cap.
- Challenge requests accept only `self-token-issue`, `self-token-rotate`, or `linked-device-token-issue` scopes with safe account/requester/target ids.
- Same-device issue/rotation requires requester and target device ids to match.
- Linked-device issue requires requester and target device ids to differ.
- Submit requests accept only a bounded signed bootstrap envelope wrapper.
- Success responses return a public challenge, same-device plaintext token material, or linked-device encrypted token delivery.
- Linked-device success responses do not expose plaintext lifecycle tokens.
- Typed errors map to stable HTTP statuses, with `retry_after_sec` included only for `rate_limited`.
- The contract is not imported or mounted by `src/api/server.ts`.

## Token Bootstrap Route Factory (Unmounted)

The unmounted route factory lives in:

```text
src/api/deviceLifecycleTokenBootstrapRoutes.ts
```

Runtime boundary:

- Defines handlers for the future challenge and submit paths, but is not mounted by `src/api/server.ts`.
- Requires app-owned auth to succeed before rate limiting.
- Requires authenticated auth context to include a safe internal user id, account id, and device id.
- Runs the injected rate limiter before request normalization or private service dispatch.
- Maps rate-limit rejections to `429 rate_limited` with `Retry-After`.
- Fails closed as `internal_error` when the rate-limit store or injected service throws.
- Challenge requests must match the authenticated account id and requester device id before challenge issue is called.
- Submit requests pass the normalized envelope plus authenticated account/device context to the injected executor.
- The route factory is dependency-injected so tests can prove behavior without importing production DB, Redis, or `server.ts`.

## Token Bootstrap API Executor (Unmounted)

The private token-bootstrap executor lives in:

```text
src/services/deviceLifecycleTokenBootstrapApiExecutor.ts
```

Runtime boundary:

- Repeats authenticated user/account/device normalization even though the route factory already performs it.
- Rejects missing auth as `auth_required` and unsafe or incomplete auth as `auth_invalid`.
- Applies typed rate-limit decisions before challenge issue or signed-envelope parsing.
- Requires challenge requests to match the authenticated account id and requester device id.
- Issues challenges through an injected service and fails closed if the issued challenge does not match the authenticated request.
- Parses signed bootstrap submit envelopes with `parseDeviceLifecycleTokenBootstrapSignatureEnvelope`.
- Rejects malformed, non-canonical, or invalid-signature submit envelopes as `invalid_envelope`.
- Requires submit payload `account_id` and `requester_device_id` to match the authenticated account/device before transaction work.
- Calls the private token-bootstrap transaction service through dependency injection or a lazy runtime wrapper.
- Maps transaction results through the unmounted API contract and fails closed if a success result is scoped to a different user/account/target device.
- Does not import or mount `src/api/server.ts`.

## Token Bootstrap Runtime Wiring (Unmounted)

The unmounted token-bootstrap runtime wiring lives in:

```text
src/api/deviceLifecycleTokenBootstrapRuntimeWiring.ts
```

Runtime boundary:

- Creates production-shaped route dependencies for the unmounted token-bootstrap runtime route factory.
- Reuses the app-owned lifecycle authenticator and hash-only token resolver.
- Uses a token-bootstrap-specific Redis rate-limit key prefix:

```text
device_lifecycle_token_bootstrap_api_rate:v1:user:
```

- Defaults to the token-bootstrap contract limit of 5 requests per 60 seconds.
- Dispatches challenge requests to the private token-bootstrap API executor.
- Dispatches submit requests to the private token-bootstrap API executor.
- Lazy-loads production challenge issue and transaction services through the executor runtime wrappers.
- Supports injected token client, Redis, auth options, resolver options, rate-limit options, and executor overrides for tests.
- Does not import or mount `src/api/server.ts` or `src/api/wsServer.ts`.

## Native Token Bootstrap Client Contract

The native client readiness contract lives in:

```text
src/services/deviceLifecycleTokenBootstrapNativeClientContract.ts
```

The detailed platform document is:

```text
docs/NATIVE_TOKEN_BOOTSTRAP_CONTRACT.md
```

Runtime boundary:

- Defines reference declarations for Android, iOS, and desktop token-bootstrap clients.
- Requires secure storage declarations for `lifecycle_auth_token`, `signing_private_key`, and `device_private_key`.
- Rejects plaintext-at-rest, exportable, cloud-synced, backed-up, or non-device-unlock-bound secret storage.
- Requires local confirmation to be challenge-bound, fresh, locally user-present, signed only after confirmation, and rejected when attempted remotely or in the background.
- Requires signed payload coverage for action, account, requester, target, challenge, delivery, and `user_confirmation` fields.
- Requires linked-device token issue to use encrypted target-device delivery and forbids requester-visible plaintext lifecycle tokens.
- Requires the target device to decrypt and validate the delivery envelope before storing the recovered token in secure storage.
- Provides canonical versioned fixtures through `tests/fixtures/native-token-bootstrap-client-contract.v1.json` and `createDeviceLifecycleTokenBootstrapNativeClientContractFixtureSet()`.
- Does not import or mount `src/api/server.ts`.

Runtime token-bootstrap issuance must stay unmounted until native clients pass this contract with platform implementation tests. Disabled auth-preflight exposure may remain mounted only while valid requests return `bootstrap_not_enabled`.

## Android Secure Storage Adapter Contract

The Android platform storage contract lives in:

```text
src/services/deviceLifecycleAndroidSecureStorageContract.ts
```

The detailed platform document is:

```text
docs/ANDROID_SECURE_STORAGE_CONTRACT.md
```

Runtime boundary:

- Requires platform `android` and Android API level 23 or newer.
- Requires `AndroidKeyStore` as the provider.
- Requires hardware-backed keys and StrongBox when available.
- Requires signing and device private keys to be generated inside Android Keystore and non-exportable.
- Requires lifecycle auth tokens to use Keystore-encrypted storage, not plaintext shared preferences.
- Requires all lifecycle secrets to be device-unlock-bound, user-auth-gated, and invalidated by biometric enrollment changes.
- Requires cloud and adb backup exclusion.
- Rejects secret material in logs, crash reports, clipboard export, or debug export.
- Provides canonical versioned fixtures through `tests/fixtures/android-secure-storage-adapter.v1.json` and `createDeviceLifecycleAndroidSecureStorageFixtureSet()`.
- Does not import or mount `src/api/server.ts`.

Runtime token-bootstrap issuance must stay disabled for Android until the real Android implementation passes this adapter contract.

## Android Local Auth Signing/Decrypt Adapter Contract

The Android local-auth key-use contract lives in:

```text
src/services/deviceLifecycleAndroidLocalAuthSigningContract.ts
```

The detailed platform document is:

```text
docs/ANDROID_LOCAL_AUTH_SIGNING_CONTRACT.md
```

Runtime boundary:

- Requires platform `android` and a ready Android secure-storage adapter.
- Requires `token_bootstrap_signing` to use `signing_private_key`.
- Requires `linked_device_token_decrypt` to use `device_private_key`.
- Requires Android `BiometricPrompt` or device-credential fallback for both operations.
- Requires per-use local user presence with a zero-second auth validity window.
- Rejects background use, remote approval, and previous-auth reuse.
- Requires server-challenge binding and visible action/account/requester/target context before private-key use.
- Requires token-bootstrap signing only after local auth succeeds and produces `native-local-auth`.
- Requires linked-device token decrypt only after local auth succeeds, delivery-context validation before storage, and secure storage after decrypt.
- Provides canonical versioned fixtures through `tests/fixtures/android-local-auth-signing-adapter.v1.json` and `createDeviceLifecycleAndroidLocalAuthSigningFixtureSet()`.
- Does not import or mount `src/api/server.ts`.

Runtime token-bootstrap issuance must stay disabled for Android until the real Android implementation passes this key-use contract.

## iOS Secure Storage And Local Auth Adapter Contract

The iOS platform contract lives in:

```text
src/services/deviceLifecycleIosSecureStorageLocalAuthContract.ts
```

The detailed platform document is:

```text
docs/IOS_SECURE_STORAGE_LOCAL_AUTH_CONTRACT.md
```

Runtime boundary:

- Requires platform `ios` and iOS 15 or newer.
- Requires `AppleKeychain` as the provider.
- Requires Secure Enclave for private keys when available.
- Requires private keys to be generated on-device and non-exportable.
- Requires lifecycle tokens to use Keychain generic-password storage.
- Requires private keys to use Secure Enclave-backed private-key storage when available.
- Requires Keychain entries to be `WhenUnlockedThisDeviceOnly`, non-synchronizable, and excluded from backup/migration.
- Rejects secret material in logs, crash reports, clipboard export, or debug export.
- Requires token-bootstrap signing to use `signing_private_key` only after fresh per-use LocalAuthentication.
- Requires linked-device token decrypt to use `device_private_key` only after fresh per-use LocalAuthentication.
- Requires server-challenge binding and visible action/account/requester/target context before private-key use.
- Provides canonical versioned fixtures through `tests/fixtures/ios-secure-storage-local-auth-adapter.v1.json` and `createDeviceLifecycleIosSecureStorageLocalAuthFixtureSet()`.
- Does not import or mount `src/api/server.ts`.

Runtime token-bootstrap issuance must stay disabled for iOS until the real iOS implementation passes this storage/key-use contract.

## Desktop Secure Storage And Local Auth Adapter Contract

The desktop platform contract lives in:

```text
src/services/deviceLifecycleDesktopSecureStorageLocalAuthContract.ts
```

The detailed platform document is:

```text
docs/DESKTOP_SECURE_STORAGE_LOCAL_AUTH_CONTRACT.md
```

Runtime boundary:

- Requires platform `desktop` with Windows, macOS, and Linux support.
- Requires Windows Credential Manager for lifecycle tokens.
- Requires Windows DPAPI/CNG non-exportable key storage when available for private keys.
- Requires macOS Keychain for lifecycle tokens.
- Requires macOS Secure Enclave when available for private keys.
- Requires Linux Secret Service/libsecret for lifecycle secrets.
- Rejects plaintext filesystem fallback, cloud sync, roaming profile sync, filesystem backup, secret-bearing telemetry, clipboard export, and debug export.
- Requires token-bootstrap signing to use `signing_private_key` only after fresh local confirmation.
- Requires linked-device token decrypt to use `device_private_key` only after fresh local confirmation.
- Requires server-challenge binding and visible action/account/requester/target context before private-key use.
- Provides canonical versioned fixtures through `tests/fixtures/desktop-secure-storage-local-auth-adapter.v1.json` and `createDeviceLifecycleDesktopSecureStorageLocalAuthFixtureSet()`.
- Does not import or mount `src/api/server.ts`.

Runtime token-bootstrap issuance must stay disabled for desktop until the real desktop implementation passes this storage/key-use contract.

## Cross-Platform Native Token-Bootstrap Gate

The combined pre-mount gate lives in:

```text
src/services/deviceLifecycleTokenBootstrapCrossPlatformGate.ts
```

The detailed gate document is:

```text
docs/NATIVE_TOKEN_BOOTSTRAP_CROSS_PLATFORM_GATE.md
```

Runtime boundary:

- Requires the shared native client fixture set.
- Requires Android secure-storage and Android local-auth fixture sets.
- Requires iOS secure-storage/local-auth fixture set.
- Requires desktop secure-storage/local-auth fixture set.
- Rejects fixture-kind drift and missing negative compatibility cases.
- Rejects negative fixture expected-status drift.
- Rejects platform adapters that embed the wrong shared native platform contract.
- Rejects Android local-auth adapters detached from the Android secure-storage ready fixture.
- Detects public `server.ts` token-bootstrap runtime issuance references before reviewed exposure.
- Provides canonical versioned fixtures through `tests/fixtures/native-token-bootstrap-cross-platform-gate.v1.json` and `createDeviceLifecycleTokenBootstrapCrossPlatformGateFixtureSet()`.
- Provides a deploy-time compiled gate check through `scripts/check-native-bootstrap-gate.js` and `npm run check:native-bootstrap-gate`.
- Does not import or mount `src/api/server.ts`.

Runtime token-bootstrap issuance routes must stay unmounted while `evaluateDeviceLifecycleTokenBootstrapCrossPlatformGate(...)` reports `not_ready`. The current disabled auth-preflight mount is covered by the disabled-public-state and mount-readiness checks.

## Rate Limit Requirements

The planned lifecycle endpoint limit is:

```text
10 requests / 60 seconds / authenticated account
```

Required properties:

- Run after app-owned auth succeeds and before executor/mutation work.
- Key by stable authenticated account/user id, not by IP alone.
- Return `429` with `retry_after_sec` in the JSON body and `Retry-After` in the HTTP header.
- If the rate-limit store is unavailable, fail closed before mutation work.
- Use Redis-backed counters for production mounting so rate limits survive process restarts and multiple Node workers. The reusable service now lives in `src/services/deviceLifecycleRateLimiter.ts`.
- Keep the existing general Express API limiter as a coarse outer guard only; it is not enough for this endpoint.

## Rate Limiter Service

The reusable limiter lives in:

```text
src/services/deviceLifecycleRateLimiter.ts
```

It exports:

- `checkDeviceLifecycleRateLimitForUser(redis, user, options)`
- `createRedisDeviceLifecycleRateLimiter(redis, options)`
- `deviceLifecycleRateLimitKey(userId, keyPrefix)`

Runtime behavior:

- The Redis key is scoped by internal authenticated user id.
- First request in a window uses `SET key 1 EX <window> NX`.
- Existing windows use Redis `INCR`.
- If Redis reports no TTL on an existing counter, the service restores expiry and returns a bounded retry window.
- Redis/store failures are propagated so the route fails closed before executor/mutation work.
- The service does not import or mount `src/api/server.ts`.

## Route Factory

The route factory lives in:

```text
src/api/deviceLifecycleRoutes.ts
```

It exports:

- `DEVICE_LIFECYCLE_APP_AUTH_SCHEME`
- `handleDeviceLifecycleEventRequest`
- `createDeviceLifecycleEventRouter`

The factory is dependency-injected:

- `authenticateAppDevice(req)` returns an app-owned auth result.
- `checkRateLimit(req, authUser)` returns a per-account rate-limit decision.
- `execute(request)` calls the internal lifecycle API executor.

This shape lets tests prove route behavior without importing `src/api/server.ts`.

## Runtime Wiring Harness

The runtime wiring harness lives in:

```text
src/api/deviceLifecycleRuntimeWiring.ts
```

It composes the production-shaped dependencies for the route factory:

- hash-only token resolution through `createRuntimeDeviceLifecycleAppAuthTokenResolver`;
- app-owned request authentication through `createDeviceLifecycleAppAuthenticator`;
- Redis-backed per-user rate limiting through `createRedisDeviceLifecycleRateLimiter`;
- internal lifecycle API execution through `executeDeviceLifecycleApiRequestWithRuntimeServices`;
- caller-provided key-rotation fanout broadcast.

The harness does not import `src/api/server.ts` or `src/api/wsServer.ts`. `src/api/server.ts` mounts the harness and passes a broadcast dependency from `src/api/deviceLifecycleFanoutBridge.ts`; `src/api/wsServer.ts` registers the real WebSocket broadcast function with that bridge. If the WebSocket side has not registered yet, fanout fails closed instead of silently reporting lifecycle success without key-rotation delivery.

## Mount Status

The route is mounted in `src/api/server.ts` before the generic API `404` fallback. Required completed mount guards:

- App-owned auth service exists and is tested independently of Telegram auth.
- Auth resolves to internal `users.id` and rejects revoked/expired app-owned devices through the private resolver/storage layer.
- Private token issuance/revoke policy, bootstrap policy, private challenge storage, encrypted token-delivery primitives, private transaction orchestration, token-bootstrap API contract, unmounted runtime route factory, private token-bootstrap API executor, unmounted token-bootstrap runtime issuance wiring, mounted disabled auth-preflight routes, runtime issuance candidate guard, production issuance smoke plan guard, native UX evidence plan guard, shared runtime package guard, native bridge adapter guard, bridge API stub guard, deterministic bridge API scenario harness guard, typed bridge API payload fixture guard, typed bridge API adapter facade guard, typed bridge API replay/idempotency harness guard, typed bridge API failure/rollback harness guard, typed bridge API telemetry/redaction harness guard, typed bridge API diagnostic sink stub guard, and typed bridge API diagnostic sink platform adapter harness guard exist, but no native UX or runtime token issuance is exposed yet.
- Typed bridge API diagnostic sink platform adapter scenario harness, payload fixture, payload replay/idempotency, payload failure/rollback, payload telemetry/redaction, payload retention/backpressure, payload retention replay/overflow, payload retention TTL cleanup/expiry, payload retention TTL cleanup failure/rollback, TTL cleanup recovery/retry, TTL cleanup recovery/backoff, and TTL cleanup recovery/jitter guards also exist, but no native UX or runtime token issuance is exposed yet.
- Redis-backed per-account lifecycle rate limiter exists and is wired before executor work.
- Route factory tests pass for auth failure, invalid auth, rate limits, rate-limit store failure, executor success, and executor failure.
- Runtime wiring harness tests pass for token auth, Redis rate limiting, executor dispatch, Telegram artifact rejection before token lookup, and no `wsServer.ts` side-effect imports.
- Server mount tests verify the route is before the generic API `404` fallback and uses the explicit fanout bridge.

Production smoke checks must prove:

- no auth returns `401 auth_required`;
- bad auth returns `401 auth_invalid`;
- Telegram `X-Init-Data` returns `401 auth_invalid`;
- malformed body with a valid lifecycle token returns `400 bad_payload`;
- repeated valid-token requests hit `429 rate_limited` and `Retry-After`;
- no Telegram auth path can mutate native lifecycle state.

The production smoke helper is:

```bash
npm run smoke:lifecycle-endpoint
```

It creates a temporary signing-capable identity device, issues a short-lived private lifecycle token, performs the checks above, and deletes the smoke user/device/token rows plus the Redis rate-limit key. It must not print the plaintext token.

## Token Bootstrap Mount Review Checklist

Token-bootstrap token issuance must remain disabled until this checklist is explicitly reviewed:

- Native account/session auth is app-owned and does not rely on Telegram bridge auth.
- First-token issuance and token rotation flows are specified, including which authenticated native session can request a bootstrap challenge.
- Native clients store lifecycle tokens, signing private keys, and target-device private keys only in platform secure storage.
- Native clients pass `evaluateDeviceLifecycleTokenBootstrapNativeClientContract(...)` for their platform declaration.
- Native clients pass the versioned fixture file in `tests/fixtures/native-token-bootstrap-client-contract.v1.json`.
- Android clients pass `tests/fixtures/android-secure-storage-adapter.v1.json`.
- Android clients pass `tests/fixtures/android-local-auth-signing-adapter.v1.json`.
- iOS clients pass `tests/fixtures/ios-secure-storage-local-auth-adapter.v1.json`.
- Desktop clients pass `tests/fixtures/desktop-secure-storage-local-auth-adapter.v1.json`.
- The combined gate passes `tests/fixtures/native-token-bootstrap-cross-platform-gate.v1.json`.
- The local-confirmation UX is implemented and signs only after the server challenge is shown/accepted.
- Linked-device token issue encrypts only for the target device and never returns plaintext token material to the requester.
- Challenge TTL, one-time consume, transaction rollback, and replay semantics are reviewed against the native UX.
- Redis rate limiting uses the token-bootstrap-specific key prefix and fails closed before executor work.
- Production logs do not print plaintext lifecycle tokens, signed envelope bodies, private keys, or local-confirmation nonces.
- `npm run check:token-bootstrap-production-issuance-smoke-plan` passes and future `smoke:token-bootstrap-issuance` coverage is reviewed before any enabled issuance transition.
- `npm run check:token-bootstrap-native-ux-evidence-plan` passes with Android/iOS/desktop local confirmation UX, linked-device token decrypt UX, recovery/rollback UX, and release-test artifacts before any enabled issuance transition.
- `npm run check:token-bootstrap-native-ux-artifacts` passes with checked Android/iOS/desktop artifact files before any enabled issuance transition.
- `npm run check:token-bootstrap-native-ux-harness` passes with runnable Android/iOS/desktop `.mjs` declarations before any enabled issuance transition.
- `npm run check:token-bootstrap-native-protocol-package` passes with a single shared native token-bootstrap protocol package before any enabled issuance transition.
- `npm run check:token-bootstrap-native-protocol-adapters` passes with Android/iOS/desktop platform-local protocol adapters before any enabled issuance transition.
- `npm run check:token-bootstrap-native-local-confirmation-prototype` passes with Android/iOS/desktop local-confirmation prototype screen/SDK harness declarations before any enabled issuance transition.
- `npm run check:token-bootstrap-native-local-confirmation-state-machine` passes with a shared native SDK state-machine harness before any enabled issuance transition.
- `npm run check:token-bootstrap-native-local-confirmation-reducer` passes with a shared native SDK reducer/scenario harness before any enabled issuance transition.
- `npm run check:token-bootstrap-android-local-confirmation-screen` passes with an Android local-confirmation screen prototype before any enabled issuance transition.
- `npm run check:token-bootstrap-ios-local-confirmation-screen` passes with an iOS local-confirmation screen prototype before any enabled issuance transition.
- `npm run check:token-bootstrap-desktop-local-confirmation-screen` passes with a desktop local-confirmation screen prototype before any enabled issuance transition.
- `npm run check:token-bootstrap-native-local-confirmation-sdk-boundary` passes with a shared native local-confirmation SDK boundary before any enabled issuance transition.
- `npm run check:token-bootstrap-android-local-confirmation-ui-module` passes with an Android native local-confirmation UI module stub before any enabled issuance transition.
- `npm run check:token-bootstrap-ios-local-confirmation-ui-module` passes with an iOS native local-confirmation UI module stub before any enabled issuance transition.
- `npm run check:token-bootstrap-desktop-local-confirmation-ui-module` passes with a desktop native local-confirmation UI module stub before any enabled issuance transition.
- `npm run check:token-bootstrap-native-local-confirmation-runtime-package` passes with a shared native local-confirmation runtime package boundary before any enabled issuance transition.
- `npm run check:token-bootstrap-native-local-confirmation-bridge-adapters` passes with Android/iOS/desktop native local-confirmation bridge adapter declarations before any enabled issuance transition.
- `npm run check:token-bootstrap-native-local-confirmation-bridge-api-stubs` passes with Android/iOS/desktop native bridge API stub files behind the checked bridge adapter contract before any enabled issuance transition.
- `npm run check:token-bootstrap-native-local-confirmation-bridge-api-scenario-harness` passes with deterministic Android/iOS/desktop native bridge API callback traces behind the checked bridge API stubs before any enabled issuance transition.
- `npm run check:token-bootstrap-native-local-confirmation-bridge-api-payload-fixtures` passes with typed Android/iOS/desktop native bridge API callback payload fixtures behind the checked scenario harness before any enabled issuance transition.
- `npm run check:token-bootstrap-native-local-confirmation-bridge-api-adapter-facade` passes with typed Android/iOS/desktop native bridge API adapter facades behind the checked payload fixtures before any enabled issuance transition.
- `npm run check:token-bootstrap-native-local-confirmation-bridge-api-replay-idempotency-harness` passes with typed Android/iOS/desktop native bridge API replay/idempotency harnesses behind the checked adapter facade before any enabled issuance transition.
- `npm run check:token-bootstrap-native-local-confirmation-bridge-api-failure-rollback-harness` passes with typed Android/iOS/desktop native bridge API failure/rollback harnesses behind the checked replay/idempotency harness before any enabled issuance transition.
- `npm run check:token-bootstrap-native-local-confirmation-bridge-api-telemetry-redaction-harness` passes with typed Android/iOS/desktop native bridge API telemetry/redaction evidence harnesses behind the checked failure/rollback harness before any enabled issuance transition.
- Movement beyond the current disabled auth-preflight mount is added before the generic API `404` fallback only after route/auth/rate/executor tests and smoke expectations are updated.
- The mounted route is deployed with `npm run smoke:token-bootstrap-endpoint` in mounted-disabled mode.

The token-bootstrap smoke helper is:

```bash
npm run smoke:token-bootstrap-endpoint
```

Default mode auto-detects unmounted rollback or current mounted-disabled state. In mounted-disabled state it requires valid app-owned challenge/submit requests to return `bootstrap_not_enabled`.

To force disabled mount smoke, run:

```bash
PHANTOM_EXPECT_TOKEN_BOOTSTRAP_DISABLED=1 npm run smoke:token-bootstrap-endpoint
```

Mounted-disabled mode checks both token-bootstrap paths reject missing auth, malformed app auth, and Telegram `X-Init-Data` artifacts before bootstrap work, then proves valid app-owned auth still returns `bootstrap_not_enabled`.

## Remaining Public-Client Work

Do not treat the mounted endpoint as complete native-client lifecycle UX until:

- runtime token-bootstrap issuance mounting is reviewed;
- public token issue/rotation UX/API are designed and reviewed;
- native clients store lifecycle tokens and signing keys in platform secure storage;
- account/device linking UX is implemented;
- recovery/reset behavior is specified;
- client-visible device/link/revoke notifications are wired beyond the current key-rotation fanout.

## Current Test Coverage

`tests/device-lifecycle-routes.test.ts` verifies the route layer:

- endpoint constants stay explicit;
- auth failures stop before rate-limit or executor work;
- thrown/unsafe auth fails closed;
- rate-limit rejection stops before executor work;
- rate-limit store failure fails closed;
- authenticated app-owned requests pass only bounded route context to the executor;
- unexpected executor failures map to stable `internal_error`.

`tests/device-lifecycle-app-auth.test.ts` verifies the app-owned auth skeleton:

- only `Authorization: Phantom-App-Device-V1 <token>` is accepted;
- Telegram `X-Init-Data` and query `init_data` are rejected before resolver work;
- active resolver sessions map to route auth context;
- unresolved, expired, revoked, unsafe, and invalid-expiry sessions fail closed;
- the authenticator composes with the route factory and Redis-backed limiter.

`tests/device-lifecycle-rate-limiter.test.ts` verifies the Redis-backed limiter:

- stable per-user Redis keys;
- configured account windows;
- per-user isolation;
- reset after TTL expiry;
- missing-TTL healing;
- fail-closed Redis error propagation;
- compatibility with `handleDeviceLifecycleEventRequest`.

`tests/device-lifecycle-app-token-resolver.test.ts` verifies the private token resolver:

- plaintext tokens are hashed before database lookup and never passed as SQL parameters;
- active token plus active identity-device resolves to app-owned auth context;
- missing, malformed, revoked, expired, unsafe, and stale-touch rows fail closed;
- missing or revoked identity-device ownership fails closed;
- the resolver composes with `authenticateDeviceLifecycleAppRequest`.

`tests/device-lifecycle-app-token-service.test.ts` verifies the private token service:

- tokens are issued only for active signing-capable identity devices;
- plaintext token material is returned once and never passed as a SQL parameter;
- old device tokens are revoked on rotation;
- revoke-by-token and revoke-by-device are hash-only and scoped;
- bad TTLs, bad users, one-active-token conflicts, and token-hash collisions are handled safely.

`tests/device-lifecycle-token-bootstrap-policy.test.ts` verifies the future native token-bootstrap policy:

- canonical signed bootstrap envelopes verify before policy evaluation;
- same-device issue requires a fresh challenge, fresh local confirmation, active signer, and same-device delivery;
- linked-device issue requires encrypted target-device delivery and never allows plaintext token return to the requester;
- untrusted signers, signer/payload mismatch, signing-key mismatch, missing/used/expired/mismatched challenges, stale confirmation, revoked targets, missing targets, and target key/delivery mismatch are rejected.

`tests/device-lifecycle-token-bootstrap-challenge-service.test.ts` verifies the private challenge service:

- bounded challenge issue with action/account/requester/target binding;
- unsafe users, TTLs, and generated challenge ids are rejected;
- challenge loads use `FOR UPDATE`;
- matching challenges consume once and set `consumed_at`;
- missing, mismatched, expired, and already-used challenge consume attempts are rejected;
- stored challenges feed bootstrap policy evaluation before one-time consume.

`tests/device-lifecycle-token-delivery.test.ts` verifies the encrypted delivery envelope:

- deterministic server-ephemeral ECDH/HKDF/AES-GCM encryption and target-device decryption;
- AAD binding to challenge/account/requester/target/action and target public key;
- malformed envelope, wrong target key, and tampered-context rejection;
- bootstrap payload to delivery-context extraction for linked-device issue only.

`tests/device-lifecycle-token-bootstrap-transaction-service.test.ts` verifies the private transaction service:

- same-device issue and rotation consume challenges and return plaintext only on same-device delivery;
- linked-device issue stores a target-device token and returns encrypted delivery without plaintext in the result;
- token issue failures after challenge consume roll back the transaction;
- untrusted bootstrap policy results stop before challenge consume or token issue;
- `src/api/server.ts` does not import the private transaction service.

`tests/device-lifecycle-token-bootstrap-api-contract.test.ts` verifies the token-bootstrap API contract:

- future challenge and submit paths remain explicit;
- request bodies are bounded and reject malformed scopes;
- public challenge responses do not leak consume/internal fields;
- same-device success may return plaintext only to the same target device;
- linked-device success returns only encrypted token delivery and no plaintext token;
- typed errors map to stable HTTP statuses and retry metadata;
- `src/api/server.ts` does not import or mount token-bootstrap routes.

`tests/device-lifecycle-token-bootstrap-routes.test.ts` verifies the unmounted token-bootstrap runtime route factory:

- future challenge and submit paths remain explicit;
- auth failures stop before rate-limit or issuer/executor work;
- incomplete or unsafe auth context fails closed;
- rate limits stop before body normalization or private service dispatch;
- challenge requests are bound to the authenticated account/requester device;
- submit requests pass normalized envelopes with authenticated account/device context;
- unexpected issuer/executor failures map to stable `internal_error`;
- `src/api/server.ts` does not import or mount token-bootstrap routes.

`tests/device-lifecycle-token-bootstrap-api-executor.test.ts` verifies the private token-bootstrap executor:

- missing, unsafe, or rate-limited auth stops before private service work;
- challenge requests are bound to the authenticated account/requester device;
- issued challenges are mapped only when they match the authenticated request;
- malformed signed submit envelopes stop before transaction work;
- signed submit payloads are bound to the authenticated account/requester device;
- typed transaction rejections map through the API contract;
- unexpected transaction failures or mismatched success scopes fail closed;
- `src/api/server.ts` does not import or mount the token-bootstrap executor or paths.

`tests/device-lifecycle-token-bootstrap-runtime-wiring.test.ts` verifies the unmounted token-bootstrap runtime wiring:

- route dependencies compose hash-only app token auth, Redis rate limiting, and challenge executor dispatch;
- submit requests dispatch with authenticated account/device context;
- Telegram auth artifacts fail closed before token lookup or executor work;
- Redis rate limits stop executor work and return `Retry-After`;
- the runtime router can be created without mounting in `server.ts`;
- the wiring source has no `server.ts` or WebSocket side-effect imports;
- `src/api/server.ts` does not import or mount token-bootstrap runtime wiring or paths.

`tests/device-lifecycle-android-local-auth-signing-contract.test.ts` verifies the Android local-auth signing/decrypt contract:

- canonical fixture generation for `tests/fixtures/android-local-auth-signing-adapter.v1.json`;
- ready Android declarations evaluate cleanly;
- silent token-bootstrap signing is rejected;
- linked-device decrypt without context validation is rejected;
- weak secure storage rejects the key-use adapter;
- `src/api/server.ts` does not import or mount the contract.

`tests/device-lifecycle-ios-secure-storage-local-auth-contract.test.ts` verifies the iOS secure-storage/local-auth contract:

- canonical fixture generation for `tests/fixtures/ios-secure-storage-local-auth-adapter.v1.json`;
- ready iOS declarations evaluate cleanly;
- iCloud-synced or migrated token storage is rejected;
- exportable private keys and weak Keychain policy are rejected;
- silent token-bootstrap signing is rejected;
- linked-device decrypt without context validation is rejected;
- `src/api/server.ts` does not import or mount the contract.

`tests/device-lifecycle-desktop-secure-storage-local-auth-contract.test.ts` verifies the desktop secure-storage/local-auth contract:

- canonical fixture generation for `tests/fixtures/desktop-secure-storage-local-auth-adapter.v1.json`;
- ready Windows/macOS/Linux declarations evaluate cleanly;
- plaintext Windows token storage is rejected;
- exportable private keys and weak OS key policy are rejected;
- silent Windows token-bootstrap signing is rejected;
- Linux linked-device decrypt without context validation is rejected;
- unsupported platform and missing OS policy are rejected;
- `src/api/server.ts` does not import or mount the contract.

`tests/device-lifecycle-token-bootstrap-cross-platform-gate.test.ts` verifies the combined native bootstrap gate:

- canonical fixture generation for `tests/fixtures/native-token-bootstrap-cross-platform-gate.v1.json`;
- the current shared, Android, iOS, and desktop fixture set evaluates as ready;
- missing platform fixtures fail closed;
- negative fixture issue-status drift is rejected;
- platform/native contract drift is rejected;
- detached Android local-auth secure-storage dependencies are rejected;
- public token-bootstrap runtime issuance references are detected;
- `src/api/server.ts` does not import or mount the gate service.

`tests/native-bootstrap-gate-script.test.ts` verifies the deploy-time native bootstrap gate check:

- `npm run check:native-bootstrap-gate` is wired to `scripts/check-native-bootstrap-gate.js`;
- the script is Node syntax-valid;
- `npm run verify` runs it after backend build;
- the script checks compiled `dist`, the canonical cross-platform gate fixture, and public source plus dist server runtime issuance references.

`tests/device-lifecycle-runtime-wiring.test.ts` verifies the private runtime wiring harness:

- route dependencies compose token auth, Redis rate limiting, and executor dispatch;
- Telegram auth artifacts fail closed before token lookup, rate-limit, or executor work;
- Redis rate limits stop executor work and return `Retry-After`;
- the router can be created without mounting in `server.ts`;
- the wiring source has no `server.ts` or WebSocket side-effect imports.

`tests/device-lifecycle-server-mount.test.ts` verifies the mounted server boundary:

- the fanout bridge fails closed until WebSocket broadcast is registered;
- the bridge delegates only to the registered broadcaster;
- `server.ts` mounts the lifecycle route before the generic API `404` fallback;
- `server.ts` uses the fanout bridge instead of importing WebSocket fanout directly.
