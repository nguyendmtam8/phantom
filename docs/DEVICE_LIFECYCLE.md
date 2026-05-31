# Device Lifecycle

This document defines the account/device lifecycle direction for Phantom native clients. It complements `PROTOCOL.md`, `SECURITY_MODEL.md`, and `CROSS_PLATFORM_PLAN.md`.

The current Telegram Mini App bridge already has a public `identity_devices` registry and soft revoke support. That is not yet the final account system. Native clients must keep the same security direction while replacing Telegram-only identity with app-owned authentication and secure storage.

## Current Bridge State

Implemented today:

- `identity_devices` stores public account/device key material only.
- `GET /api/me/identity-devices` lists active devices for the current Telegram-authenticated bridge account.
- `POST /api/me/identity-devices` registers an active device and rejects silent identity/device/signing key replacement.
- Existing bridge devices may omit `signing_public_key`; a device without one may attach it once later.
- `DELETE /api/me/identity-devices/:device_id` soft-revokes an active device by setting `revoked_at`.
- WebSocket `key_exchange.identity_device` accepts only active device rows owned by the authenticated user and backed by active `app_accounts` ownership.
- Mini App Settings can copy/paste or camera-scan `phantom-idv1:` QR payloads and mark a peer device verified in local storage.

Not implemented yet:

- App-owned account login independent of Telegram.
- Secure device-linking approval between existing and new devices.
- Cross-device propagation of local trust decisions.
- Recovery that preserves privacy without giving the server private keys.
- Public endpoint-triggered session/group key rotation after device join or revoke.

## Device States

Future clients should treat device lifecycle as explicit state, not just row presence.

- `pending_link`: a device generated keys but has not been approved by an existing trusted device.
- `active`: a device is approved, visible, and allowed to claim identity in sessions.
- `revoked`: a device must not be used for new sessions, key exchange claims, or push delivery.
- `lost`: a user-declared state for recovery flows where the old device may be unavailable.
- `replaced`: a UX label for "new active device after old device revoke"; it must not silently reuse old keys.

The current bridge only represents `active` and `revoked`.
It now also has a private `app_accounts` ledger that binds each `account_id` to one internal user and one account `identity_public_key`. Current bridge device registration must satisfy that ownership check before a device can be added or refreshed.
It now also has an append-only `device_lifecycle_events` storage model for future signed public lifecycle events. That table records history, not trust by itself.
It also has an internal lifecycle-event intake service that validates signed envelopes, requires trusted app-account-bound signer ownership, and stores accepted events without mutating active device state.
It now also has a pure lifecycle state-machine service that can decide activation, revocation, replay/idempotency, target rejection, and future key-rotation triggers without mutating active device state.
It now also has a private mutation service that can transactionally apply trusted activation/revoke decisions to `identity_devices`, but no public native lifecycle endpoint exposes that service yet.
It now also has a test-backed native lifecycle API contract for request bounds, response/error mapping, replay semantics, rate-limit metadata, and key-rotation fanout gating.
It now also has a lifecycle API executor that composes request preflight, private mutation, active-session fanout orchestration, and response mapping behind dependency injection.
It now also has an app-owned lifecycle auth service that accepts only explicit lifecycle authorization headers, rejects Telegram auth artifacts, and delegates token/device proof to a private hash-only resolver.
It now also has a `device_lifecycle_auth_tokens` storage model and resolver service for opaque lifecycle auth tokens. The server stores only SHA-256 token hashes, rejects expired/revoked tokens, and requires the token to map to an active matching `identity_devices` row plus an active matching `app_accounts` ownership row.
It now also has a private token issuance/rotation/revoke policy for lifecycle auth tokens. Issuance requires an active identity device with a `signing_public_key` and an active `app_accounts` ownership binding for the same account identity key, stores only the token hash, enforces bounded TTLs, and keeps at most one unrevoked token per device.
It now also has a native token-bootstrap foundation for future Android, iOS, and desktop clients. The private path covers signed bootstrap intents, one-time challenge binding, fresh local confirmation, same-device plaintext-only token issue/rotation, encrypted linked-device delivery, challenge storage, private transaction orchestration, API contracts, and disabled public auth-preflight. Runtime token issuance is not enabled.
It now also has a checked native-readiness chain. The exact gate documents live in the `NATIVE_TOKEN_BOOTSTRAP_*.md` files and the grouped reading order lives in `INDEX.md`; the lifecycle invariant is that platform storage, local auth, native UX, protocol adapters, bridge API callbacks, diagnostics, retention, TTL cleanup, recovery, backoff, and deterministic jitter remain local, redacted, bounded, and unable to mutate production state or issue tokens while production is disabled.
It now also has an Android secure-storage adapter contract. The Android fixture requires AndroidKeyStore-backed lifecycle token storage, Keystore-generated non-exportable private keys, local-auth-gated secret use, backup exclusion, and no secret material in telemetry, crash reports, clipboard, or debug export.
It now also has a mounted lifecycle route with app-owned auth, per-account rate limiting, and executor wiring.
It now also has a Redis-backed per-account lifecycle API rate limiter service wired before executor work.
It now also has a runtime wiring harness that composes the hash-only token resolver, app-owned authenticator, Redis rate limiter, internal lifecycle executor, and caller-provided fanout broadcast without importing `wsServer.ts`.
It now also has a test-backed key-rotation fanout path that plans `device_key_rotation_required` session events, looks up active affected sessions through the server-owned Redis user-session index, can deliver events through the WebSocket session fanout layer, and has Mini App handling that rotates local sender keys for the active session. External device link/revoke requests still require a valid app-owned lifecycle auth token; token-bootstrap challenge/submit paths are visible only in disabled auth-preflight mode, and native UX/token issuance are not exposed yet.
Applied lifecycle API activation/revoke responses now also include typed `contact_warning` metadata derived from the shared warning policy, so future native clients must surface the new-device/revoke/lost warning rather than treating the mutation as silent state.
It now also has a strict Mini App/native-facing `contact_warning` consumption contract that rejects applied lifecycle success without matching warning metadata, rejects warning metadata on replay, and emits platform-neutral UI action keys for future Android, iOS, and desktop clients.
It now also has a client-side contact-warning inbox contract that persists only public warning metadata, deduplicates lifecycle events, tracks seen vs resolved state, and keeps blocking active until the matching verification/removal/review/reverification action is completed.
It now also has a platform-neutral client action adapter for lifecycle warning actions. The Mini App uses that adapter so new-device/account-reverification actions open verification and remain seen-only until verified trust is stored, while revoked/lost-device actions require explicit confirmation, remove local identity-device trust for the affected account/device, and only then resolve the local warning.
The contact-warning action adapter has a checked fixture set in `tests/fixtures/device-lifecycle-contact-warning-actions.v1.json`; future Android, iOS, and desktop clients should match those action plans and scenario traces before implementing platform UI.
It also has Android/iOS/desktop native action harness declarations in `native/{android,ios,desktop}/contact-warning/` and a deploy-time check, so future native clients must prove they consume the shared fixture without network access, production mutation, Telegram auth artifacts, private-key material, or silent trust updates.
The native contact-warning UI state contract now pins the required Android/iOS/desktop states and transitions over that action harness: warning visible, verification surface, confirmation prompt, local trust removal pending, resolved, blocked error, and unchanged notice.
The native contact-warning scenario reducer now pins deterministic Android/iOS/desktop traces over the UI state contract, including seen-only verification, confirmation-required revoked/lost review, local-trust removal or missing-trust proof before resolution, blocked storage failure, and rejected bypass traces.
The native contact-warning screen UX harness now pins future Android/iOS/desktop surfaces over that reducer: warning inbox/detail, verification, destructive confirmation, local-trust progress, resolved notice, and blocked storage-error surfaces.
The native contact-warning platform adapter facade now pins how Android/iOS/desktop clients bind those surfaces to local platform operations: read the warning inbox, refresh send blockers, navigate to verification seen-only, request destructive confirmation, remove local trust, and resolve only after trust is removed or proven missing.
The native contact-warning platform adapter scenario harness now pins deterministic local operation traces over that facade: verification remains seen-only, destructive review confirms before local trust removal, resolution requires removed or missing local trust proof, storage failures remain blocked, and bypass traces cannot use network, server lifecycle mutation, Telegram auth, private-key material, or silent trust updates.
The native contact-warning platform adapter payload fixtures now pin typed local operation request/response shapes over those traces. The payloads use local opaque refs only and explicitly deny raw account/device/user/session identifiers, public or private key material, Telegram auth, lifecycle tokens, network request handles, server mutation requests, and silent-trust update fields.
The native contact-warning platform adapter replay/idempotency harness now pins duplicate local operation handling over those payload fixtures. Replays keep verification seen-only, preserve confirmation-required states, keep resolved warnings closed, keep storage failures blocked, and forbid network retry, server lifecycle mutation retry, Telegram auth refresh, private-key reread, raw identifier lookup, silent trust updates, and automatic resolution after failure.
The native contact-warning platform adapter failure/rollback harness now pins malformed replay and local-operation failure handling over that replay/idempotency layer. Failures roll back locally without partial warning resolution or partial trust-removal commits, preserve blocking or already-resolved states, keep storage failures blocked, and forbid network retry, server lifecycle mutation, Telegram auth refresh, private-key reread, raw identifier lookup, failure export, and background upload.
The native contact-warning platform adapter telemetry/redaction harness now pins local diagnostic events over that failure/rollback layer. Diagnostics are deterministic, bounded, metadata-only, and redacted to local hash refs; they cannot export raw identifiers, failure payloads, Telegram auth, key material, OS telemetry handles, console/crash/file/clipboard payloads, network requests, persistent writes, server lifecycle mutations, or silent trust updates.
The native contact-warning diagnostic sink harness now pins the destination for those redacted diagnostics. Android/iOS/desktop sinks accept only the checked redacted diagnostic shape, keep events in local in-memory sinks, and forbid OS telemetry, crash reports, console/file/clipboard/debug export, persistent writes, network upload, server lifecycle mutation, raw identifiers, failure payloads, Telegram auth, and key material.

The native contact-warning diagnostic sink platform adapter harness pins the platform adapter boundary above those sinks. Android/iOS/desktop adapters are deny-by-default, accept only redacted diagnostic sink events, drop without export, and forbid network telemetry adapters, OS telemetry adapters, crash-reporting adapters, persistent telemetry adapters, console/file/clipboard/debug export, server lifecycle mutation, silent trust updates, raw identifiers, failure payloads, Telegram auth, and key material.

The native contact-warning diagnostic sink platform adapter scenario harness pins deterministic adapter trace behavior above that adapter boundary. Android/iOS/desktop traces accept only redacted diagnostic sink events, end in drop-without-export, keep platform output absent, and forbid OS telemetry side effects, network telemetry adapters, crash-reporting adapters, persistent telemetry adapters, console/file/clipboard/debug export, server lifecycle mutation, silent trust updates, raw identifiers, failure payloads, Telegram auth, and key material.
The native contact-warning diagnostic sink platform adapter payload fixtures pin typed local request/response payloads above the scenario harness. Android/iOS/desktop payload traces remain redacted, local-only, drop-without-export, and deny raw identifiers, failure payloads, Telegram auth, public/private key material, OS telemetry handles, platform output, server lifecycle mutation, and silent trust updates.
The native contact-warning diagnostic sink platform adapter payload replay/idempotency harness pins duplicate redacted payload handling above the checked payload fixtures. Android/iOS/desktop duplicate payload traces must keep stable local idempotency keys, replay-safe drop-without-export outcomes, no export or platform output on replay, no OS telemetry on replay, no raw identifiers, no OS telemetry handles, no server lifecycle mutation, and no silent trust update.
The native contact-warning diagnostic sink platform adapter payload failure/rollback harness pins malformed duplicate payload and failed duplicate drop behavior above the checked replay/idempotency harness. Android/iOS/desktop failure traces must reject malformed payloads, roll back failed duplicate drops, keep rollback required and idempotent, preserve the same idempotency key, stay drop-without-export, and forbid export, platform output, OS telemetry, raw identifiers, OS handles, server lifecycle mutation, and silent trust updates on failure.
The native contact-warning diagnostic sink platform adapter payload telemetry/redaction harness pins redacted failure diagnostics above the checked failure/rollback harness. Android/iOS/desktop diagnostic payload traces must stay deterministic, bounded, metadata-only, redacted to local hash refs, and forbid export, platform output, OS telemetry, raw identifiers, OS handles, failure payloads, server lifecycle mutation, and silent trust updates.
The native contact-warning diagnostic sink platform adapter payload retention/backpressure harness pins bounded local diagnostic retention above the checked telemetry/redaction harness. Android/iOS/desktop retained diagnostics must stay volatile and in-memory only, enforce a retention cap, drop oldest on overflow, emit a deterministic local backpressure signal, avoid queue growth beyond cap, and forbid persistent writes, export, platform output, OS telemetry, raw identifiers, OS handles, failure payloads, server lifecycle mutation, and silent trust updates.
The native contact-warning diagnostic sink platform adapter payload retention replay/overflow harness pins repeated buffer-full handling above the checked retention/backpressure harness. Android/iOS/desktop replayed overflow traces must keep the same backpressure result, coalesce repeated overflow signals, stay replay-safe and deterministic, prevent signal amplification and queue growth beyond cap, and forbid export, platform output, OS telemetry, raw identifiers, OS handles, failure payloads, server lifecycle mutation, and silent trust updates.
The native contact-warning diagnostic sink platform adapter payload retention TTL cleanup/expiry harness pins expired-payload cleanup above the checked retention replay/overflow harness. Android/iOS/desktop cleanup traces must use a pinned TTL and monotonic local clock, remove expired diagnostics from the in-memory ring only, keep repeated cleanup idempotent, prevent expired payload replay, avoid queue growth beyond cap, and forbid persistent writes, export, platform output, OS telemetry, raw identifiers, OS handles, failure payloads, server lifecycle mutation, and silent trust updates.
The native contact-warning diagnostic sink platform adapter payload retention TTL cleanup failure/rollback harness pins failed cleanup behavior above the checked TTL cleanup/expiry harness. Android/iOS/desktop failure traces must reject and roll back partial cleanup locally, keep rollback idempotent, prevent expired payload restore or replay, avoid queue growth beyond cap, and forbid persistent writes, export, platform output, OS telemetry, raw identifiers, OS handles, failure payloads, server lifecycle mutation, and silent trust updates.
The native contact-warning diagnostic sink platform adapter payload retention TTL cleanup recovery/retry harness pins retry after failed cleanup above the checked failure/rollback harness. Android/iOS/desktop recovery traces must retry only after reloading the TTL cleanup/expiry case, remain deterministic and local, keep rollback idempotent, prevent expired payload restore or replay, avoid queue growth beyond cap, and forbid persistent writes, export, platform output, OS telemetry, raw identifiers, OS handles, failure payloads, server lifecycle mutation, and silent trust updates.
The native contact-warning diagnostic sink platform adapter payload retention TTL cleanup recovery/backoff harness pins bounded backoff after failed cleanup recovery/retry. Android/iOS/desktop backoff traces must use bounded local backoff without timer spin, suppress retry during backoff, prevent CPU spin, timer spin, signal amplification, expired payload restore or replay, and queue growth beyond cap, and forbid persistent writes, export, platform output, OS telemetry, raw identifiers, OS handles, failure/backoff payloads, server lifecycle mutation, and silent trust updates.
The Mini App session view now surfaces active contact-warning inbox items and checks the same active inbox before text or attachment sends.
The Mini App QR/safety-number verification path now resolves matching `new_device_linked` inbox items only after a verified identity-device trust record is stored for the same account/device. The same verified trust event resolves matching account-reverification warnings for that account.

## Invariants

These rules must hold across web, Android, iOS, and desktop:

- Private account identity keys and private device keys never leave the device where they were created.
- The server may store public keys, revocation records, and delivery metadata, but never trust secrets.
- Re-registering a device id with changed keys must not silently overwrite the active key material.
- An account id must stay bound to one internal user and one account identity public key.
- Device linking must add a new device under the existing account identity key; a link approval whose `new_device.identity_public_key` differs from the active signer's account identity key is rejected as `account_identity_key_mismatch`.
- `signing_public_key` is separate from `identity_public_key` and `device_public_key`; signed lifecycle events must use the registered signing key for the active signer device.
- Revoked devices and devices without active app-account ownership must be excluded from WebSocket identity-device claims.
- Contact trust records must not be silently updated when account or device keys change.
- Contact lifecycle warnings must be visible for linked, revoked, lost, reset, and reset-required states.
- High-security sessions must block sends until all recipient devices are verified.
- Active lifecycle contact warnings must keep blocking affected peer-device or account sends until the matching trusted resolution action is completed.
- Device join and revoke must trigger a future key-rotation event for affected sessions or groups.
- Native lifecycle HTTP auth must be app-owned; Telegram bridge auth must not be sufficient for device lifecycle mutation.
- Recovery must not allow the server alone to impersonate an account or approve a device.

## Future Linking Flow

Recommended flow for native v1:

1. New device creates account/device keypairs locally in platform secure storage.
2. New device displays a linking QR or short code containing public device material and a nonce.
3. Existing trusted device scans or enters the code.
4. Existing trusted device verifies user intent and signs an approval over the new device public material, nonce, signer identity, account id, and protocol version.
5. Server stores the new device as `active` only after receiving the approval and confirming that the approval keeps the same account identity key for the account ledger. A different account identity key belongs to the recovery/reset flow, not to device linking.
6. All other devices and contacts see a visible "new device linked" event and require explicit verification before trusting the new device in high-security sends.
7. Affected sessions/groups rotate sender keys or group secrets before sending new high-security content.

## Future Lifecycle Token Bootstrap Flow

Recommended flow for native v1:

1. A signing-capable active device asks the server for a one-time lifecycle token-bootstrap challenge.
2. The client requires an explicit local user confirmation, such as platform local auth or an equivalent in-app confirmation.
3. The client signs a canonical `device-lifecycle-token-bootstrap` intent with its registered `signing_public_key`.
4. The server validates signer ownership, account-ledger ownership, challenge freshness, challenge binding, confirmation freshness, target device state, and delivery policy before calling the private token service.
5. Same-device issue/rotation may return the plaintext lifecycle token only to that same authenticated device connection.
6. Linked-device token issue must not return plaintext to the approving device. The token must be encrypted for the target device key before delivery.
7. The challenge is consumed exactly once; replays, stale confirmations, revoked devices, signing-key mismatch, and plaintext linked-device delivery are rejected.

The current code implements the private bootstrap/lifecycle layers, mounted lifecycle route, disabled public auth-preflight, native readiness guards, deploy-time checks, and tests. The detailed checked guard list lives in `INDEX.md` and the matching `NATIVE_TOKEN_BOOTSTRAP_*.md` contract docs; this lifecycle overview keeps the behavior invariant: native UX/API and runtime token issuance remain disabled until reviewed platform implementation evidence and production smoke gates pass.
`PROTOCOL.md` now defines the first canonical `device-lifecycle-signing-material` shape, signed envelope shape, P-256 ECDSA signature encoding, and deterministic test vectors with a separate signing key.
Device-link approval payloads include the new device's separate `signing_public_key`, so an approved native device can later sign revoke/link lifecycle events without reusing its identity or ECDH device key.
The Mini App protocol helper and the backend validator both verify signature correctness against supplied public key material. The backend additionally requires trusted signing-key ownership against an active `identity_devices` row with matching `signing_public_key` and active `app_accounts` ownership, resolves lifecycle auth tokens through active `app_accounts` ownership, stores trusted history append-only, plans activation/revoke decisions, applies private mutations transactionally, and triggers key-rotation fanout only through the app-owned lifecycle route.

## Future Revocation Flow

Recommended flow for native v1:

1. User selects a device and confirms revoke on an active trusted device.
2. Client sends an authenticated revoke request.
3. Server marks the device `revoked` and returns the revocation timestamp.
4. Other devices receive or fetch the revoke event.
5. Clients stop accepting identity claims from the revoked device.
6. Affected sessions/groups rotate keys.
7. Contacts see a clear key/device change warning if the revoked device later reappears with new keys.

The current bridge already performs step 3 for its own active rows, but it does not yet broadcast revocation events or rotate session keys.

The shared contact-warning policy already distinguishes normal revocation from lost-device revocation: `lost` is critical, both remove trust for that device, and both require key-rotation fanout before a future lifecycle API can report applied success.

## Future Recovery Flow

Recovery must be explicit and conservative.

Current implementation status:

- `account-recovery-reset` is reserved in `src/services/deviceLifecycleAccountRecoveryContract.ts`.
- The reserved kind is disabled and unmounted; the current lifecycle parser rejects it and the public server does not mount a recovery/reset route.
- Recovery/reset must not use Telegram bridge auth, `device-link-approval`, or server-only reset logic.
- The shared contact-warning policy maps future accepted reset to forced account re-verification and maps current `account_identity_key_mismatch` to reset-required without accepting a lifecycle mutation.

Acceptable recovery directions:

- User keeps a recovery key or phrase that can authorize a new device without server-held plaintext secrets.
- Existing active device approves a replacement device.
- Account reset creates a visibly new account identity and forces contacts to re-verify.

Not acceptable:

- Server-side private-key escrow.
- Silent device replacement.
- Reusing a revoked device id with new keys without a visible reset/recovery event.
- Accepting `account-recovery-reset` before native UX, contact re-verification, recovery credential, and production smoke gates exist.

## Test Requirements

Before native clients rely on this lifecycle, add deterministic vectors for:

- Device-link approval payload canonicalization. Initial unsigned payload vectors exist.
- Approval signature verification. Initial P-256 ECDSA signing material, signature, and envelope vectors exist.
- Revoke event canonicalization. Initial event vectors exist.
- Revoke event signature verification. Initial P-256 ECDSA signing material, signature, and envelope vectors exist.
- Backend validation before lifecycle event storage or relay. Initial validator coverage exists.
- Append-only storage metadata for signed lifecycle events. Initial schema and service coverage exist.
- Trusted signer ownership checks for active app-account-bound signer rows, missing rows, revoked rows, missing account ownership, missing signing keys, signing-key mismatch, and signer/payload mismatch. Initial evaluator and production mutation coverage exists.
- Internal lifecycle event intake coverage exists for valid storage, invalid envelopes, untrusted ownership, and signer/payload mismatch.
- Lifecycle state-machine coverage exists for missing linked devices, replayed link approvals, key replacement attempts, revoked link targets, active revocation, already revoked replay, missing revoke targets, and payload/target mismatch.
- Private mutation service coverage exists for trusted activation, trusted revocation, invalid intake, replay no-op, and target key mismatch no-op.
- Private transaction/retry coverage exists for activation and revoke races where the first attempt rolls back and the second attempt re-evaluates the now-current target state as replay.
- Future native lifecycle API contract coverage exists for bounded envelope request normalization, accepted mutation responses, idempotent replay responses, typed lifecycle error HTTP mapping, retry metadata, and non-leakage of internal database ids.
- Private lifecycle runtime wiring coverage exists for token-auth composition, Redis rate limiting before executor work, Telegram artifact fail-closed behavior before token lookup, router creation, and no server/WebSocket side-effect imports.
- Key-rotation fanout contract coverage exists for active-session planning after linked/revoked devices, replay/rejection no-op behavior, mismatched fanout rejection, and API `503 key_rotation_unavailable` gating.
- Contact warning behavior after linked, revoked, lost, reset, and reset-required states. Pure-policy, API response, client consumption, deterministic protocol-vector, and client warning-inbox coverage exists.
- Runtime WebSocket delivery of session/group key-rotation triggers after device join or revoke.

Every platform client must pass the same vectors before becoming a primary client.
