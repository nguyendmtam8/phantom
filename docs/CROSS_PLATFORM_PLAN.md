# Phantom Cross-Platform Plan

Phantom is expected to evolve beyond the current Telegram Mini App into Android, iOS, and desktop clients.

The main rule: do not build native clients as separate products with weaker security. Build them as clients of the same protocol.

## Strategic Direction

The current Telegram Mini App remains useful for early product validation and distribution, but it should gradually become one client among several.

The long-term architecture needs:

- app-owned identity;
- per-device keys;
- secure device linking;
- consistent key verification;
- shared protocol test vectors;
- platform secure storage;
- signed release pipeline;
- metadata-minimized notifications.

## Shared Core Requirements

All clients must support:

- account identity key;
- per-device identity key;
- message encryption and decryption;
- attachment encryption and decryption;
- session join/leave/destroy semantics;
- key exchange;
- key-change warning UI;
- lifecycle contact-warning consumption;
- lifecycle link/revoke signed-envelope consumption;
- safety-number or QR verification;
- call SAS display;
- relay-only call mode;
- secure local storage.

## Android Plan

Key storage:

- Use Android Keystore where possible.
- Keep long-term private keys non-exportable where practical.
- Encrypt local databases and cached attachments.

Networking:

- Use the same REST/WS protocol.
- Avoid putting auth material in URLs.
- Keep notification payloads minimal.

Media:

- Use native WebRTC or a maintained WebRTC binding.
- Support TURN/TURNS.
- Support relay-only mode.
- Show call SAS.

## iOS Plan

Key storage:

- Use Keychain and Secure Enclave where practical.
- Protect local database and attachment cache.

Networking:

- Use the same protocol.
- Keep background networking minimal and auditable.
- Keep push notification payloads metadata-light.

Media:

- Use native WebRTC.
- Support TURNS for restrictive networks.
- Show call SAS.
- Handle call interruption/background behavior carefully.

## Desktop Plan

Key storage:

- Use OS key storage where available.
- Encrypt local app database and caches.
- Support secure logout and device removal.

Distribution:

- Signed auto-updates.
- Reproducible or repeatable builds where possible.
- Platform-specific hardening for Windows, macOS, and Linux.

Media:

- Native WebRTC stack or maintained desktop binding.
- Relay-only mode.
- Call SAS.

## Backend Changes Needed For Native Clients

- App-owned account creation and login.
- Device registration.
- Device linking.
- Device revocation.
- Contact/device key bundles.
- Key transparency or at least auditable key history.
- Push token registration with hashed tokens.
- Notification fanout without plaintext message content.

The current schema contains `identity_devices` for public account/device key registration and `device_tokens` for a future push-token phase, but final native authentication, linking, revocation, and recovery are not implemented yet.

## Current Protocol Foundation

The repository now includes a protocol-level identity/device safety-number reference in `mini-app/src/identity.ts`, QR verification payload reference in `mini-app/src/identityQr.ts`, local trust-history reference in `mini-app/src/identityTrust.ts`, send-policy reference in `mini-app/src/identitySendPolicy.ts`, server-side registration validation in `src/services/identityDeviceValidation.ts`, bridge endpoints at `/api/me/identity-devices`, and deterministic vectors in `tests/fixtures/protocol-vectors.v1.json`.

`src/shared/identityProtocolCore.ts` is now the first backend-compiled shared protocol reference for Phase 1. It matches the current Mini App safety-number and `phantom-idv1:` QR verification behavior against the deterministic protocol vectors without adding auth, storage, networking, token issuance, or lifecycle mutation behavior. `npm run check:shared-identity-protocol-core` keeps that boundary visible in verify, CI, and deploy.

`src/shared/contactWarningProtocolCore.ts` extends Phase 1 with the shared lifecycle `contact_warning` wire-metadata parser, applied API response consumption guard, and UI model reference. It matches Mini App warning consumption, backend warning policy, and `tests/fixtures/protocol-vectors.v1.json` without adding inbox storage, platform action handling, networking, token issuance, or lifecycle mutation behavior. `npm run check:shared-contact-warning-protocol-core` keeps that boundary visible in verify, CI, and deploy.

`src/shared/deviceLifecycleProtocolCore.ts` extends Phase 1 with the shared device lifecycle link/revoke payload, signing-material, signed-envelope, and public signature-verification reference. It matches Mini App lifecycle signing helpers, backend validation, and deterministic protocol vectors without adding event intake, storage, ownership trust, networking, token issuance, fanout, public routes, or lifecycle mutation behavior. `npm run check:shared-device-lifecycle-protocol-core` keeps that boundary visible in verify, CI, and deploy.

`src/shared/messageEnvelopeProtocolCore.ts` extends Phase 1 with the shared message plaintext envelope plus message/attachment AAD reference. It matches Mini App message envelope behavior and deterministic protocol vectors without adding encryption, decryption, key handling, storage, networking, auth, token issuance, or route behavior. `npm run check:shared-message-envelope-protocol-core` keeps that boundary visible in verify, CI, and deploy.

`src/shared/callVerificationProtocolCore.ts` extends Phase 1 with the shared WebRTC call verification reference for DTLS fingerprint extraction/normalization and `phantom-sas-v1` SAS material/computation. It matches Mini App `mini-app/src/webrtc.ts` behavior and deterministic protocol vectors without adding WebRTC runtime objects, media capture, signaling, TURN credential handling, auth, storage, networking, token issuance, or lifecycle mutation behavior. `npm run check:shared-call-verification-protocol-core` keeps that boundary visible in verify, CI, and deploy.

`npm run check:shared-protocol-conformance` is now the Phase 1 aggregate conformance gate. It imports the compiled shared identity, contact-warning, device lifecycle, message envelope, and call verification cores from `dist`, checks them together against deterministic vectors, and runs after the individual shared core gates in verify, CI, and deploy without adding runtime auth, storage, networking, native UI, token issuance, or lifecycle mutation behavior.

`npm run check:protocol-vectors` now runs the canonical protocol-vector suite as its own release gate after aggregate shared conformance. It keeps the Mini App/backend/shared compatibility assertions for identity, contact warnings, device lifecycle signed events, message envelopes, and call SAS visible in verify, CI, and deploy preflights without adding runtime auth, storage, networking, native UI, token issuance, or lifecycle mutation behavior.

`docs/DEVICE_LIFECYCLE.md` defines the lifecycle invariants for future linking, revocation, recovery, and native device management. Treat it as the planning baseline before adding platform-specific device behavior.

This foundation is grouped into:

- Identity and trust: account/device public-key formats, strict P-256 validation, idempotent registration, QR/safety-number verification, local trust history, verified-required send policy, and active-device WebSocket claims.
- Signed lifecycle: canonical link/revoke payloads, signing material, signed envelopes, backend validation, active signing-key ownership evaluation, append-only trusted history, pure state-machine decisions, private transactional mutation, and key-rotation fanout.
- App-owned lifecycle API: bounded request parsing, response/error mapping, per-account rate limiting, hash-only lifecycle token resolution, explicit lifecycle auth headers, and rejection of Telegram bridge auth artifacts.
- Token bootstrap: private signed-intent policy, one-time challenge storage, same-device plaintext-only issue/rotation, encrypted linked-device delivery, private transaction orchestration, API executor wiring, and public disabled auth-preflight that still returns `bootstrap_not_enabled`.
- Native readiness: Android, iOS, desktop, and shared contracts for secure storage, fresh local confirmation, implementation evidence, issuance state, production smoke, native UX, protocol package/adapters, local-confirmation screens, SDK/runtime package boundaries, bridge adapters, bridge API stubs, payload fixtures, replay/idempotency, failure/rollback, telemetry/redaction, diagnostics, retention, TTL cleanup, recovery, backoff, and deterministic jitter.
- Operations gates: CI, `npm run verify`, deploy preflights, production smoke expectations, rollback markers, and deploy-artifact checks keep the disabled production baseline visible before future issuance enablement.

Exact guard docs remain in `NATIVE_TOKEN_BOOTSTRAP_*.md`, grouped in `INDEX.md`. This plan intentionally avoids duplicating every deploy preflight name.

## Development Order

Recommended order:

1. Keep `PROTOCOL.md` and deterministic vectors as the shared contract before adding client behavior.
2. Extract or stabilize shared crypto/protocol reference code for web, Android, iOS, and desktop. This has started with shared identity safety-number/QR verification, lifecycle contact-warning consumption, lifecycle signed-envelope, message envelope, call SAS cores, and an aggregate shared protocol conformance gate.
3. Finish app-owned account/device identity, persistent contact trust history, and recovery/reset warning semantics.
4. Keep signed lifecycle link/revoke mutation behind app-owned auth, signer ownership checks, private mutation, and key-rotation fanout.
5. Implement native client prototypes only after the matching platform storage/local-auth contracts and shared vectors pass.
6. Build Android, iOS, and desktop token-bootstrap UX against the checked secure-storage, local-confirmation, protocol adapter, bridge API, diagnostic, retention, TTL cleanup, recovery, backoff, and jitter contracts.
7. Keep public token-bootstrap issuance disabled until implementation evidence, production smoke, operations, CI, deploy, and rollback gates pass as a reviewed transition.
8. After enabled issuance is reviewed, add production smoke for challenge issue, submit, same-device issue/rotation, linked-device encrypted delivery, replay, rollback, cleanup, log redaction, and no plaintext token material.
9. Continue with Double Ratchet or audited equivalent, stronger group protocol, metadata reduction, signed native releases, and external cryptographic review.

## Native Phase A: Android/iOS App Shells

Native Phase A is now the checked milestone for starting real Android and iOS
client work. It is tracked in `docs/NATIVE_PHASE_A_READINESS.md` and guarded by
`npm run check:native-phase-a-readiness`.

This milestone is `native_phase_a_protocol_compatible_app_shells`: Android and
iOS must exist as protocol-compatible app shells before message sending,
attachment sending, public token-bootstrap issuance, or public store release is
allowed.

Required markers for this phase:

- `android_ios_required`
- `shared_protocol_vectors_required`
- `platform_secure_storage_required`
- `local_device_identity_required`
- `safety_number_or_qr_required`
- `call_sas_required`
- `relay_only_call_mode_required`
- `plaintext_messages_forbidden`
- `plaintext_attachments_forbidden`
- `telegram_auth_for_native_identity_forbidden`
- `public_token_issuance_forbidden`
- `production_release_forbidden`

## Non-Negotiable Rule

No platform client may ship if it sends plaintext messages, plaintext attachments, or unverified long-term key changes to the server.
