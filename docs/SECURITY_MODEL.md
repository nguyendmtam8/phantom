# Phantom Security Model

This document describes the current security properties, assumptions, and known gaps of Phantom.

## Assets To Protect

- Message plaintext.
- Attachment plaintext.
- Voice/video media content.
- Session membership.
- User identity keys.
- Sender keys and wrapped keys.
- Telegram bot token.
- Database and Redis credentials.
- TURN shared secret.
- Invite links and invite codes.
- Metadata such as IP addresses, timing, session membership, and call participation.

## Current Protections

Client-side content encryption:

- Text messages are encrypted before being sent to the server.
- Attachments are encrypted before upload.
- New message ciphertext is bound with AES-GCM AAD to session/message/sender/version context.
- New attachment ciphertext is bound with AES-GCM AAD to session/attachment/sender/version context.
- New message and attachment ciphertext is also bound to the sender-key epoch id, so decrypt uses the exact key epoch after rotation.
- The server stores ciphertext and IV/nonce values.
- Tests cover round trips, tamper rejection, sender-key rotation, attachments, and padding buckets.
- Protocol-level identity/device safety-number helpers and vectors exist for future app-owned identity, but are not production authentication yet.
- Deterministic QR verification payload helpers exist for exchanging public account/device verification material across future clients.
- A backend-compiled shared identity protocol core now matches Mini App safety-number and `phantom-idv1:` QR verification behavior against deterministic vectors, giving Phase 1 native/shared work a public-material-only reference that adds no auth, storage, networking, token issuance, or lifecycle mutation path. The `check:shared-identity-protocol-core` preflight keeps that contract visible in verify, CI, and deploy.
- `src/shared/contactWarningProtocolCore.ts` now gives Phase 1 native/shared work a public-metadata-only lifecycle `contact_warning` parser, API consumption guard, and UI model reference. It matches Mini App warning consumption, backend policy, and deterministic vectors without inbox storage, action handling, auth, networking, token issuance, or lifecycle mutation behavior. The `check:shared-contact-warning-protocol-core` preflight keeps that contract visible in verify, CI, and deploy.
- `src/shared/deviceLifecycleProtocolCore.ts` now gives Phase 1 native/shared work a public-metadata-only device lifecycle signing reference for canonical link/revoke payloads, signing material, signed envelopes, and public signature verification. It matches Mini App lifecycle signing helpers, backend validation, and deterministic vectors without event intake, storage, ownership trust, auth, networking, token issuance, fanout, routes, or lifecycle mutation behavior. The `check:shared-device-lifecycle-protocol-core` preflight keeps that contract visible in verify, CI, and deploy.
- `src/shared/messageEnvelopeProtocolCore.ts` now gives Phase 1 native/shared work a public-format-only message plaintext envelope and message/attachment AAD reference. It matches Mini App message envelope behavior and deterministic vectors without encryption/decryption, key handling, storage, auth, networking, token issuance, routes, or lifecycle mutation behavior. The `check:shared-message-envelope-protocol-core` preflight keeps that contract visible in verify, CI, and deploy.
- `src/shared/callVerificationProtocolCore.ts` now gives Phase 1 native/shared work a public-call-metadata-only DTLS fingerprint and `phantom-sas-v1` SAS reference. It matches Mini App call SAS behavior and deterministic vectors without WebRTC runtime objects, media capture, signaling, TURN credential handling, auth, storage, networking, token issuance, routes, or lifecycle mutation behavior. The `check:shared-call-verification-protocol-core` preflight keeps that contract visible in verify, CI, and deploy.
- `check:shared-protocol-conformance` now checks those Phase 1 shared cores together from compiled `dist` against deterministic vectors. It adds no auth, storage, networking, native UI, token issuance, route exposure, or lifecycle mutation behavior.
- `check:protocol-vectors` now runs the canonical Mini App/backend/shared compatibility vector suite as its own release gate after shared conformance. It adds no runtime auth, storage, networking, native UI, token issuance, route exposure, WebRTC signaling, or lifecycle mutation behavior.
- A private `app_accounts` ownership ledger now binds each public `account_id` to one internal user and one account `identity_public_key` before final native login is exposed.
- Server-side identity-device registration now validates raw P-256 public keys and rejects silent identity, device, or signing-key replacement for the same active device id.
- Signed lifecycle envelopes now have a backend ownership evaluator that requires a separate registered `signing_public_key` on an active signer device whose account ownership also matches active `app_accounts` before the event can be treated as trusted.
- The internal lifecycle-event intake path stores only envelopes that pass signature validation and trusted signer ownership; rejected events do not enter append-only history.
- A pure lifecycle state machine can now plan trusted device activation, revocation, replay/idempotency, target rejection, and future key-rotation triggers without mutating active device state.
- A private lifecycle mutation service can now apply trusted activation/revoke decisions inside a transaction after intake, signer ownership, append-only storage, target locking, and state-machine evaluation.
- A future native lifecycle API contract now maps bounded signed-envelope requests, accepted/rejected mutation statuses, replay success, rate-limit metadata, and key-rotation gating without exposing the public endpoint yet.
- A lifecycle API executor now composes request preflight, private mutation, fanout gating, and response mapping behind dependency injection.
- The app-owned lifecycle auth service rejects Telegram auth artifacts and only delegates explicit lifecycle authorization headers to a resolver.
- A private lifecycle app token resolver now stores only SHA-256 hashes of opaque tokens, rejects expired or revoked token rows, and requires both a matching active `identity_devices` row and an active matching `app_accounts` ownership row before returning app-owned route auth context.
- A private lifecycle app token issuance service now issues tokens only for active signing-capable identity devices whose account ownership still matches `app_accounts`, revokes old device tokens on rotation, enforces bounded TTLs, and keeps one unrevoked lifecycle token per device.
- A native lifecycle token-bootstrap policy now defines the security checks required before future public token issuance: signed bootstrap intent from a registered signing device, one-time challenge binding, fresh local user confirmation, same-device-only plaintext token delivery, and encrypted target-device delivery for linked-device token issue.
- A private lifecycle token-bootstrap challenge service now stores one-time PostgreSQL challenge rows with TTL, action/account/requester/target binding, row-locked load, and consume-through-client semantics so future token issue/rotation can consume the challenge inside the same transaction.
- An encrypted lifecycle token delivery envelope now defines the primitive required for future linked-device token issue: server-ephemeral P-256 ECDH, HKDF-SHA-256, AES-GCM, canonical envelope parsing, and AAD binding to action/account/requester/target/target public key/challenge.
- A private lifecycle token-bootstrap transaction service now composes policy evaluation, challenge consume, hash-only token issue/rotation, encrypted linked-device delivery, and rollback when token issue or encryption fails. It is not mounted as a public API.
- An unmounted lifecycle token-bootstrap API contract now defines future challenge/submit paths, bounded request normalization, response/error mapping, rate-limit retry metadata, same-device plaintext-token responses, and linked-device encrypted-token responses without exposing public routes.
- An unmounted lifecycle token-bootstrap route factory now defines the future HTTP boundary: app-owned auth before rate limiting, fail-closed rate-limit handling, challenge requests bound to the authenticated account/requester device, bounded submit envelope dispatch, and no `server.ts` mount.
- A private lifecycle token-bootstrap API executor now repeats critical authenticated account/device binding, parses signed bootstrap submit envelopes, dispatches to private challenge/transaction services, maps typed results, and remains unmounted.
- Unmounted lifecycle token-bootstrap runtime wiring now composes app-owned token auth, hash-only token resolution, Redis per-user rate limiting, private executor dispatch, and lazy production service wrappers without exposing runtime token issuance.
- Native token-bootstrap readiness is now represented by shared, Android, iOS, and desktop contracts for secure storage, fresh local confirmation, encrypted linked-device delivery, implementation evidence, UX artifacts, protocol adapters, bridge APIs, diagnostics, retention, TTL cleanup, recovery, backoff, and deterministic jitter.
- Deploy and CI gates run those contracts against compiled code, fixtures, docs, and native declarations through the named checks wired into `scripts/verify.js`; the complete command list belongs there and in the matching contract docs, not in this overview.
- Public token-bootstrap challenge/submit remains `challenge_submit_public/disabled`; valid disabled-mode requests return `bootstrap_not_enabled` and cannot issue challenges, submit bootstrap envelopes, issue lifecycle tokens, rotate lifecycle tokens, or execute token-bootstrap transactions.
- Native bridge diagnostics and retention paths are required to stay local-only, redacted, bounded, volatile where required, denied-by-default for OS telemetry/export, and unable to mutate production state or issue tokens.
- The source of truth for the expanded native gate chain is `docs/INDEX.md`, `docs/DOCUMENTATION_MAINTENANCE.md`, the checked `NATIVE_TOKEN_BOOTSTRAP_*.md` files, and `scripts/verify.js`.
- The mounted lifecycle route defines the app-owned auth and per-account rate-limit boundary before executor or mutation work.
- A Redis-backed per-account lifecycle API rate limiter is wired into that route boundary and fails closed on Redis/store errors.
- A lifecycle runtime wiring harness composes token resolution, app-owned auth, Redis rate limiting, internal lifecycle execution, and explicit fanout broadcast without importing `wsServer.ts`; the fanout bridge fails closed until WebSocket delivery is registered.
- The key-rotation fanout path now defines `device_key_rotation_required`, blocks applied lifecycle API success if required fanout is missing or unavailable, derives active affected sessions from the server-owned Redis user-session index, can deliver internal WebSocket session events, and has Mini App handling that rotates local sender keys.
- Client-side account/device trust-history helper stores SHA-256 public-key hashes and display fingerprints, not raw public keys, and refuses silent stored-key overwrite.
- The Mini App settings surface can copy/paste identity-device QR payloads, show the derived safety number, and mark a peer device verified in local storage.
- Camera QR scanning is supported where the WebView exposes `BarcodeDetector`; the scanner only fills the same strict `phantom-idv1:` verification payload used by copy/paste.
- Identity devices can be soft-revoked through the current Telegram-auth bridge; revoked devices are excluded from active lists and WebSocket identity-device claims.
- WebSocket key exchange can now carry an optional identity-device claim by id; the server only relays the full public record after checking that the active device belongs to the authenticated user and still satisfies active `app_accounts` ownership.
- High-security sessions show a detailed send blocker that names the peer device state still preventing verified sending.

Ephemeral storage:

- Sessions are Redis-backed and TTL-bound.
- Messages are Redis-backed and bounded by session lifetime and message limits.
- Attachments are Redis-backed and tied to session TTL.
- PostgreSQL does not store message content.

Authentication:

- REST endpoints require Telegram Mini App initData through the `X-Init-Data` header.
- REST no longer accepts `init_data` from query strings.
- WebSocket requires an initial auth message before accepting session operations.
- WebSocket client messages are typed-field validated before reaching runtime handlers.
- Telegram initData hashes are verified using the bot token.
- Telegram auth age is limited by `TELEGRAM_AUTH_MAX_AGE_SEC`.
- `/api/me/identity-devices` is currently protected by Telegram auth as a bridge only; clients must still verify safety numbers or QR payloads before trusting published keys.
- `/api/me/device-lifecycle/events` must not use Telegram bridge auth. It accepts only `Authorization: Phantom-App-Device-V1 <token>`, rejects Telegram auth artifacts, resolves tokens through the private hash-only active-device resolver, and runs Redis rate limiting before internal execution.
- `signing_public_key` is public metadata. Private lifecycle signing keys must stay only on client devices.

Transport and calls:

- WebRTC media uses DTLS-SRTP.
- TURN credentials are generated through HMAC and expire.
- TURNS support exists for restrictive networks.
- Relay-only mode can reduce peer IP exposure.
- SDP/ICE filtering reduces private IP leakage and avoids logging filtered private candidate addresses.
- SAS/fingerprint comparison exists for call MITM detection when users compare codes.
- The Mini App detects changed public keys for already-known session peers, blocks silent replacement, and displays a warning.
- The Mini App stores same-session peer public-key fingerprints in local device storage so a reload of the active session does not erase key-change memory.

Deployment:

- Production app service runs as a dedicated non-root user.
- Production `.env` is mode `600`.
- `/etc/turnserver.conf` is treated as a secret-bearing file because it contains the TURN HMAC shared secret.
- systemd sandboxing is enabled.
- Deploy excludes known dangerous file classes.
- Deploy artifact scanner checks public frontend artifacts.
- nginx denies sensitive path classes before requests reach the app.
- Scheduled production nginx smoke checks can trigger an external alert if they fail.
- Token-bootstrap deploy checks prove current production remains `challenge_submit_public/disabled`, valid disabled-mode challenge/submit requests return `bootstrap_not_enabled`, and future runtime issuance cannot be enabled without reviewed implementation evidence, production smoke, native UX/protocol, bridge API, diagnostic, retention, TTL cleanup, recovery, backoff, and deterministic jitter gates.
- Native bridge diagnostic and retention gates prove checked platform paths stay local, redacted, bounded, and unable to export identifiers, OS telemetry, token material, private-key refs, mutation requests, issuance requests, or public token issuance.
- App metadata logs are disabled by default; `PHANTOM_METADATA_LOGS` is reserved for short incident debugging windows.
- Production log retention is bounded for journald, Phantom app logs, nginx logs, and TURN journal logging.

## Trust Assumptions

- Telegram is trusted for the current Mini App identity bootstrap.
- The Telegram client environment is trusted enough to deliver initData to the Mini App.
- The browser/WebView crypto implementation is trusted.
- The server is trusted for availability, membership checks, signaling, and ciphertext relay.
- The server is not trusted with message or attachment plaintext.
- Users must compare SAS/safety codes for stronger call MITM protection.

## Known Gaps

- Telegram identity is not a complete Signal-like identity model.
- Current protocol is not yet a formally specified or audited Double Ratchet implementation.
- Sender-key behavior needs stronger membership-change semantics before high-security group claims.
- Native clients do not exist yet.
- Public mounted token-bootstrap routes, native-client linking/revoke UX, recovery, and full lifecycle orchestration do not exist yet.
- The lifecycle mutation path is exposed only through the mounted app-owned lifecycle REST route. Without a valid lifecycle auth token for an active signing-capable device whose `account_id` still matches the active `app_accounts` ledger, requests fail before mutation work.
- Key-change warnings are currently enforced for session public keys; account/device trust history is available in Settings, WebSocket key exchange can carry a server-checked participant-to-device binding, and the live composer blocks sends when a locally trusted peer device key has changed.
- Safety-number or QR verification is mandatory for sending in sessions created with `security_mode: verified_required`.
- Metadata minimization is incomplete.
- WebRTC mesh does not scale well to large groups.
- SFU media E2EE is not designed yet.
- External audit has not been performed.

## Security Invariants

These invariants are the short security contract. The detailed checked native-token-bootstrap gate chain lives in `docs/INDEX.md`, the matching `NATIVE_TOKEN_BOOTSTRAP_*.md` contract files, and `scripts/verify.js`.

- Message plaintext, attachment plaintext, private identity keys, private device keys, signing private keys, and lifecycle auth tokens must never be stored or logged by the server in plaintext.
- Public deploy artifacts must never contain `.env`, `.env.*`, SQL dumps, TURN configs, archives, backup folders, private logs, plaintext tokens, or private-key material.
- Telegram Mini App REST auth must stay in `X-Init-Data`; native lifecycle auth must be app-owned and must not accept Telegram bridge artifacts.
- Production must keep the dedicated `phantom` service user, `600` production `.env`, systemd sandboxing, bounded logs, and metadata logging disabled by default.
- An `account_id` must not be claimable by multiple internal users, and its account `identity_public_key` must not drift across devices.
- Signed device-link approval must not use `new_device.identity_public_key` to rotate or replace the account identity key; the lifecycle state machine returns `account_identity_key_mismatch` when the signer account identity key and payload account identity key differ.
- Account recovery/reset is reserved but disabled and unmounted; it must not be accepted through the current lifecycle parser, Telegram bridge auth, `device-link-approval`, or server-only reset logic.
- Contact lifecycle warnings must never silently update trust: linked devices require visible new-device verification, revoked or lost devices remove device trust, and reset/reset-required states force account re-verification.
- Applied lifecycle API activation/revoke success must carry typed `contact_warning` metadata; failure to derive that metadata must not be returned as silent success.
- Clients must reject applied lifecycle success if `contact_warning` is missing, mismatched, malformed, or claims that trust may be silently updated.
- Native contact-warning reducers must stay pure and local: verification actions remain seen-only until verified trust exists, revoked/lost actions require explicit confirmation plus local trust removal or missing-trust proof, storage failures stay blocked, and bypass traces must be rejected.
- Native contact-warning screen UX must keep warning/detail surfaces visible before action, keep sends blocked while unresolved, route verification to verification surfaces without resolving trust, show confirmation and local-trust progress for destructive review, and keep storage failures on a blocked error surface.
- Native contact-warning platform adapter facades must stay local-only: they may read public warning inbox metadata, refresh local send blockers, navigate to verification, request explicit confirmation, remove local trust, or resolve the local warning only after trust removal/missing proof, but they must not perform network calls or server lifecycle mutations.
- Native contact-warning platform adapter scenario harnesses must replay only deterministic local operation traces: verification cannot resolve trust, destructive review cannot remove trust before confirmation, resolution requires removed/missing trust proof, storage failures stay blocked, and forbidden bypass traces must remain rejected.
- Native contact-warning platform adapter payload fixtures must expose only typed local operation payloads: no raw account/device/user/session/network identifiers, no public or private key material, no Telegram auth artifacts, no lifecycle tokens, no network request handles, no server mutation requests, and no silent-trust update fields.
- Native contact-warning platform adapter replay/idempotency harnesses must keep duplicate local operations idempotent: seen-only verification remains unresolved, confirmation remains required, resolved warnings do not reopen, storage failures stay blocked, and replay cannot trigger network calls, server lifecycle mutation, Telegram auth refresh, private-key access, raw identifiers, or silent trust updates.
- Native contact-warning platform adapter failure/rollback harnesses must reject malformed replay payloads and failed local operations without partial commits: unresolved warnings stay blocking, resolved warnings stay resolved without reopen, storage failures stay blocked, and failures cannot perform network retry, server mutation, Telegram auth refresh, private-key reread, raw identifier lookup, failure export, or silent trust updates.
- Native contact-warning platform adapter telemetry/redaction harnesses must keep failure diagnostics local, deterministic, bounded, metadata-only, and redacted: no raw identifiers, no failure payload export, no Telegram auth, no key material, no OS telemetry/crash/console/file/clipboard/debug handles, no network upload, no persistent writes, no server mutation, and no silent trust updates.
- Native contact-warning diagnostic sink harnesses must accept only checked redacted diagnostic shapes and keep them in local in-memory sinks: no OS telemetry, no crash-report payload, no console/file/clipboard/debug export, no persistent telemetry, no network upload, no server lifecycle mutation, no raw identifiers, no failure payloads, no Telegram auth, and no key material.
- Native contact-warning diagnostic sink platform adapters (`native_contact_warning_diagnostic_sink_platform_adapter_harness`) must use a deny-by-default platform adapter that accepts only redacted diagnostic sink events and drops them without export: no network telemetry adapter, no OS telemetry adapter, no crash-reporting adapter, no persistent telemetry adapter, no console dump adapter, no file write adapter, no clipboard export adapter, no debug export adapter, no server lifecycle mutation, no silent trust update, no raw identifiers, no failure payloads, no Telegram auth, and no key material.
- Native contact-warning diagnostic sink platform adapter scenario harnesses (`native_contact_warning_diagnostic_sink_platform_adapter_scenario_harness`) must keep every deterministic adapter trace as drop-without-export over redacted diagnostic sink events only: no platform output, no OS telemetry side effects, no network telemetry adapter, no crash-reporting adapter, no persistent telemetry adapter, no console/file/clipboard/debug export, no server lifecycle mutation, no silent trust update, no raw identifiers, no failure payloads, no Telegram auth, and no key material.
- Native contact-warning diagnostic sink platform adapter payload fixtures (`native_contact_warning_diagnostic_sink_platform_adapter_payload_fixtures`) must keep typed adapter payloads bound to the checked diagnostic sink platform adapter scenario harness. Every redacted adapter payload must keep sensitive fields absent, drop-without-export, no server lifecycle mutation, no platform output, no raw identifiers, no failure payloads, no Telegram auth, no key material, and no OS telemetry handles.
- Native contact-warning diagnostic sink platform adapter payload replay/idempotency harnesses (`native_contact_warning_diagnostic_sink_platform_adapter_payload_replay_idempotency_harness`) must keep duplicate redacted payload handling bound to the checked diagnostic sink platform adapter payload fixtures. Every replay must use a stable idempotency key, stay replay safe and drop-without-export, and keep no export on replay, no OS telemetry on replay, no server lifecycle mutation, no silent trust update, no raw identifiers, no failure payloads, no Telegram auth, no key material, and no OS telemetry handles.
- Native contact-warning diagnostic sink platform adapter payload failure/rollback harnesses (`native_contact_warning_diagnostic_sink_platform_adapter_payload_failure_rollback_harness`) must keep malformed duplicate payload and failed duplicate drop handling bound to the checked diagnostic sink platform adapter payload replay/idempotency harness. Failures must use the same idempotency key, be malformed payload rejected, perform failed duplicate rollback, stay rollback required and rollback idempotent, stay drop-without-export, and keep no export on failure, no OS telemetry on failure, no server lifecycle mutation, no silent trust update, no raw identifiers, no failure payloads, no Telegram auth, no key material, and no OS telemetry handles.
- Native contact-warning diagnostic sink platform adapter payload telemetry/redaction harnesses (`native_contact_warning_diagnostic_sink_platform_adapter_payload_telemetry_redaction_harness`) must keep failure diagnostics bound to the checked diagnostic sink platform adapter payload failure/rollback harness. Diagnostics must remain a redacted local diagnostic payload with a redacted local hash ref, metadata-only diagnostic envelope, deterministic diagnostic event, bounded diagnostic payload, no export, no platform output, no OS telemetry, no server lifecycle mutation, and no silent trust update.
- Native contact-warning diagnostic sink platform adapter payload retention/backpressure harnesses (`native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_backpressure_harness`) must keep redacted diagnostics bound to the checked diagnostic sink platform adapter payload telemetry/redaction harness. Retention must remain bounded in-memory retention with volatile retention only, retention cap enforced, drop oldest on overflow, dropped locally with backpressure signal, deterministic backpressure signal, no persistent storage writes, no export on retention, no platform output on retention, no OS telemetry on retention, no server lifecycle mutation on retention, and no silent trust update on retention.
- Native contact-warning diagnostic sink platform adapter payload retention replay/overflow harnesses (`native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_replay_overflow_harness`) must keep repeated overflow handling bound to the checked diagnostic sink platform adapter payload retention/backpressure harness. Replayed overflow must stay repeated overflow deterministic, preserve the same backpressure result, coalesce repeated overflow signal, prevent no signal amplification and no queue growth beyond cap, and keep no export on overflow replay, no platform output on overflow replay, no OS telemetry on overflow replay, no server lifecycle mutation on overflow replay, and no silent trust update on overflow replay.
- Native contact-warning diagnostic sink platform adapter payload retention TTL cleanup/expiry harnesses (`native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_expiry_harness`) must keep expired redacted diagnostics bound to the checked retention replay/overflow harness. Cleanup must use a pinned TTL and monotonic local clock, remove expired payloads from the local in-memory ring, be repeated-cleanup idempotent, prevent expired payload replay and queue growth beyond cap, and keep no persistent storage writes, no export on cleanup, no platform output on cleanup, no OS telemetry on cleanup, no server lifecycle mutation on cleanup, and no silent trust update on cleanup.
- Native contact-warning diagnostic sink platform adapter payload retention TTL cleanup failure/rollback harnesses (`native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_failure_rollback_harness`) must keep failed or partial cleanup bound to the checked TTL cleanup/expiry harness. Failure handling must reject and roll back partial cleanup locally, prevent expired payload restore and replay, avoid queue growth beyond cap, and keep no persistent storage writes, no export on failure, no platform output on failure, no OS telemetry on failure, no server lifecycle mutation on failure, and no silent trust update on failure.
- Native contact-warning diagnostic sink platform adapter payload retention TTL cleanup recovery/retry harnesses (`native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_retry_harness`) must keep retry after failed cleanup bound to the checked TTL cleanup failure/rollback harness. Recovery must retry only after reloading the TTL cleanup/expiry case, remain deterministic and local, keep rollback idempotent, prevent expired payload restore and replay, avoid queue growth beyond cap, and keep no persistent storage writes, no export on failure, no platform output on failure, no OS telemetry on failure, no server lifecycle mutation on failure, and no silent trust update on failure.
- Native contact-warning diagnostic sink platform adapter payload retention TTL cleanup recovery/backoff harnesses (`native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_backoff_harness`) must keep bounded backoff after failed cleanup bound to the checked TTL cleanup recovery/retry harness. TTL cleanup recovery/backoff must use bounded local backoff without timer spin, suppress retry during backoff, prevent CPU spin, timer spin, signal amplification, expired payload restore/replay, and queue growth beyond cap, and keep no persistent storage writes, no export on failure/backoff, no platform output on failure/backoff, no OS telemetry on failure/backoff, no server lifecycle mutation on failure/backoff, and no silent trust update on failure/backoff.
- Native contact-warning diagnostic sink platform adapter payload retention TTL cleanup recovery/jitter harnesses (`native_contact_warning_diagnostic_sink_platform_adapter_payload_retention_ttl_cleanup_recovery_jitter_harness`) must keep deterministic jitter after failed cleanup backoff bound to the checked TTL cleanup recovery/backoff harness. TTL cleanup recovery/jitter must use deterministic local jitter without fingerprintable timing, redacted retention case index only, `[0, 31, 83]` ms jitter with max 125 ms, suppress retry during backoff, prevent random API use, wall-clock fingerprinting, device fingerprint timing, network timing signals, identifier-derived jitter, CPU spin, timer spin, signal amplification, expired payload restore/replay, and queue growth beyond cap, and keep no persistent storage writes, no export on failure/backoff, no platform output on failure/backoff, no OS telemetry on failure/backoff, no server lifecycle mutation on failure/backoff, and no silent trust update on failure/backoff.
- Lifecycle auth tokens must not resolve or be issued unless the token device also satisfies the active `app_accounts` ownership binding for the same account identity key.
- `identity_devices.signing_public_key` is separate from identity and ECDH device keys; trusted signed lifecycle events require an active signer row with the matching signing key and active `app_accounts` ownership.
- Device lifecycle history is append-only evidence, not proof of trust by itself; trust comes from envelope validation, signer ownership, state-machine evaluation, private mutation, and fanout gating.
- Token-bootstrap public challenge/submit routes remain `challenge_submit_public/disabled`; valid disabled-mode requests must return `bootstrap_not_enabled` and must not issue challenges, submit envelopes, issue tokens, rotate tokens, or execute token-bootstrap transactions.
- Linked-device lifecycle token delivery must never return a plaintext token to the approving/requester device; linked-device delivery must be encrypted for the target device key.
- Android, iOS, and desktop clients must pass shared protocol vectors plus platform secure-storage, local-auth, UX, protocol adapter, bridge API, diagnostic, retention, TTL cleanup, recovery, backoff, and jitter gates before enabled token issuance is reviewed.
- Native bridge diagnostics must stay local, redacted, bounded, volatile where required, and unable to export identifiers, OS telemetry handles, token material, private-key refs, mutation requests, issuance requests, or public token issuance.
- Clients must preserve key-change warnings, verification state, verified-required send blockers, and the no-plaintext-message/no-plaintext-attachment rule across web, Android, iOS, and desktop.
- Secret rotation must finish with production secret hygiene checks, health checks, and deploy-artifact checks.

## Immediate Hardening Backlog

- Configure a real production alert destination for failed nginx deny-rule smoke checks.
- Run and monitor production secret hygiene checks after each deploy or secret change.
- Expand protocol test vectors beyond the current crypto/SAS/signaling fixture set.
