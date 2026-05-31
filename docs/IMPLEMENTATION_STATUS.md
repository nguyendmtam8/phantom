# Phantom Implementation Status

This document records what is currently implemented and what still needs to be built. It avoids numeric security ratings and focuses only on product and engineering state.

## Implemented Backend

- Telegram bot startup and Mini App entry links.
- PostgreSQL schema initialization.
- Minimal user identity table.
- Redis-backed session lifecycle.
- Private app-owned account ownership ledger that binds `account_id` to one internal user and one account `identity_public_key` before final native login exists.
- Lifecycle app-owned auth, hash-only token resolution/storage, token issuance/rotation/revoke policy, signed lifecycle mutation plumbing, key-rotation fanout, and disabled token-bootstrap auth-preflight are implemented as private or guarded backend surfaces. Lifecycle token resolution, token issuance, WebSocket identity-device claims, and trusted lifecycle signer lookup require both an active identity device and an active matching `app_accounts` ownership row.
- Native token-bootstrap readiness is covered by shared, Android, iOS, and desktop contracts plus versioned fixtures for secure storage, local auth, implementation evidence, UX, protocol adapters, bridge APIs, diagnostics, retention, TTL cleanup, recovery, backoff, and jitter.
- Native Phase A readiness is defined for Android/iOS protocol-compatible app shells and checked by `npm run check:native-phase-a-readiness`; it keeps shared protocol vectors, secure storage, local device identity, safety verification, call SAS, relay-only calls, and no-plaintext/no-public-issuance boundaries visible before real mobile app implementation.
- Native Phase A now has a shared app-shell contract, a shared local device identity boundary, a shared protocol-vector runner boundary, shared identity-onboarding/registration-intent/registration-auth-context/registration-transport/safety/call/session/contact-warning/message-composer/attachment/session-detail surfaces, a checked native registration request/response contract fixture, a checked native registration enablement gate, a checked native registration app-owned auth runtime candidate, a checked native registration local-confirmation runtime candidate, a checked native registration rate-limit operations plan, a checked native registration runtime route skeleton, Android and iOS app-shell manifests, Android/iOS secure-storage boundary manifests, Android/iOS identity-onboarding manifests, Android/iOS registration-intent manifests, Android/iOS disabled registration-auth-context manifests, Android/iOS disabled registration-transport manifests, Android/iOS protocol-vector runner manifests, Android/iOS safety verification manifests, Android/iOS call verification manifests, Android/iOS session shell manifests, Android/iOS contact-warning entry manifests, Android/iOS message composer manifests, Android/iOS attachment manifests, Android/iOS session detail manifests, and minimal Kotlin/Swift app-shell, secure-storage, identity-onboarding, registration-intent, disabled registration-auth-context, disabled registration-transport, vector-runner, safety-number/QR verification, call SAS/relay-only, session list/create/join, contact-warning entry, encrypted-message composer, encrypted-attachment picker/preview, and session detail/timeline models. These are planning/runtime-boundary shells only; message sending, attachment sending, app-owned native auth runtime, token issuance, plaintext token return/storage, runtime registration network access, native registration endpoint mounting, server auth/identity/registration mutation, session network mutation, server message mutation, server attachment mutation, network vector execution, media capture, signaling relay, TURN credential fetch, private-material export, sender-key export, raw identifier export, plaintext content storage, plaintext attachment preview export, silent trust updates, server trust mutation, and production release remain disabled or forbidden.
- Phase B now has a checked Expo/React Native mobile scaffold under `apps/mobile`, using Expo Router and an explicit native security boundary. The scaffold is an app-root candidate only; local smoke evidence can track volatile Expo Go route passes, a local dev-client smoke gate can derive planning readiness from that evidence, `apps/mobile/eas.json` declares a future EAS development profile plan, and the Android development build preflight now permits the reviewed `expo-dev-client` dependency boundary without adding EAS/dev-client build scripts. The scaffold contract structurally checks Phantom app identifiers, Expo Router/SecureStore plugins, Expo Metro config extension, remote EAS app version source, internal development channel, Android APK artifact type, and iOS device-build target; `expo-constants` is installed explicitly for the dev-client path. Local Android development build-readiness, EAS upload-hygiene, native Android EAS build handoff, and Android build evidence template gates now check package pins, lockfile, Metro config, app identifiers, plugins, Android development APK profile, absence of EAS/prebuild/Gradle/ADB package scripts, `.easignore` coverage, absence of sensitive upload-context files, fresh local-check commands, optional EAS project binding, the explicit external-approval boundary before any EAS cloud upload/build, and metadata-only post-build evidence that rejects APK paths, download URLs, build logs, secrets, tokens, production drift, install, launch, native runtime, network, token issuance, media capture, and production. Local native proof checklist/platform-matrix/secure-storage-proof/local-auth-proof/media-permission-proof/protocol-vector-runner/review-gate/dev-client-build-gate/EAS-build-plan/Android-build-preflight/Android-EAS-build-handoff/Android-build-evidence-template/build-evidence-review/runtime-launch-readiness/runtime-smoke-readiness/runtime-smoke-evidence-review/runtime-smoke-enablement-gate views now list the future Android/iOS secure-storage/local-auth/media/protocol proof rows, inert Android/iOS EAS command rows, the reviewed Android development APK dependency boundary, the Android EAS account/project-binding/build approval boundary, Android metadata-only post-build evidence refs, display-only APK/IPA metadata review rows, display-only installed-build/Metro/QR/manual URL launch refs, display-only route smoke/blocker/protocol-boundary refs, display-only smoke-evidence route/blocker/protocol/redaction refs, and display-only manual runtime-smoke enablement refs for approval, fresh verify/audit/deploy-artifact checks, rollback review, and no-production-target review with detailed local evidence points, checked Android Keystore/iOS Keychain, BiometricPrompt/LocalAuthentication, Phase A call-verification surface refs, and canonical vector-group coverage while runtime registration network access remains forbidden until native registration enablement advances.
- Session create/list/get/join/leave/destroy APIs.
- Authenticated TURN credential endpoint.
- Encrypted message relay and fetch.
- Encrypted attachment upload/download.
- Wrapped sender-key storage and fetch.
- User public key update.
- Health check with DB/Redis status.
- Warrant canary payload in health response.
- REST rate limiting.
- Mounted app-owned lifecycle route for signed device lifecycle events, protected by hash-only token auth, Redis per-account rate limiting, and explicit WebSocket fanout bridge wiring.
- Applied lifecycle API activation/revoke responses include typed contact-warning metadata for future native UI.
- Security headers and CSP.
- Static frontend serving.

## Implemented WebSocket Features

- Authenticated WebSocket session.
- Session join and leave.
- Presence events.
- Typing events.
- Encrypted message broadcast.
- Key exchange broadcast with app-account-bound identity-device claim lookup.
- Sender-key direct relay to target participant.
- Voice room join and leave.
- Speaking state relay.
- WebRTC offer/answer/ICE/media-state relay.
- WebRTC relay-status diagnostics for non-console live-smoke troubleshooting.
- WebSocket payload validation accepts normal multiline WebRTC SDP for offer/answer signaling while rejecting malformed SDP envelopes.
- Internal `device_key_rotation_required` fanout delivery helper for future lifecycle-triggered sender-key rotation notifications.
- Internal active-session fanout lookup/orchestration that uses the current Redis-backed user-session index.
- Payload size limits.
- WebSocket message rate limits.
- SDP and ICE candidate private-IP filtering through a shared signaling sanitizer.

## Implemented Frontend Features

- Telegram Mini App shell.
- Onboarding flow.
- Session creation.
- Session list.
- Session view.
- Encrypted text messages.
- Encrypted attachment flow.
- Voice message/file/image attachment metadata inside encrypted message bodies.
- Protocol-versioned message plaintext envelopes with legacy plaintext parsing.
- Session info panel.
- Destroy overlay.
- Settings screen.
- Voice room UI.
- Multiple voice/video layouts.
- WebRTC manager.
- In-app WebRTC smoke report with relay-status, offer/answer/ICE, connection, and remote-track diagnostics.
- In-app WebRTC latency diagnostics for connected calls: RTT, audio jitter, audio/video packet loss, video FPS/resolution, connection type, and quality.
- Bounded buffering for early WebRTC ICE candidates until the matching peer connection has a remote description.
- Active Mini App voice/video calls use a call-first layout: the media room owns the remaining viewport, call controls stay visible, and chat opens as an overlay sheet above the controls instead of pushing the video layout.
- Mini App call and session screens expose user-facing state guidance for waiting peers, E2E setup, media connection, reconnect, poor network, camera permission failures, expiring sessions, and expired sessions.
- TURN credential cache.
- Push-to-talk and voice activity settings.
- SAS banner support.
- Russian and English i18n files.
- Strict Mini App parser and active-session handler for `device_key_rotation_required`, deduplicating events before rotating local sender keys.
- Strict Mini App/native-facing parser and UI-action contract for lifecycle `contact_warning` metadata.
- Backend-compiled shared contact-warning protocol core in `src/shared/contactWarningProtocolCore.ts`, matching Mini App warning consumption, backend policy output, and deterministic protocol vectors for future clients.
- Backend-compiled shared message envelope protocol core in `src/shared/messageEnvelopeProtocolCore.ts`, matching Mini App message plaintext and message/attachment AAD behavior against deterministic protocol vectors for future clients.
- Backend-compiled shared call verification protocol core in `src/shared/callVerificationProtocolCore.ts`, matching Mini App DTLS fingerprint extraction and `phantom-sas-v1` SAS behavior against deterministic protocol vectors for future clients.
- Aggregate shared protocol conformance gate checked by `npm run check:shared-protocol-conformance`, covering the Phase 1 shared identity, contact-warning, device lifecycle, message envelope, and call verification cores together against deterministic protocol vectors.
- The canonical `tests/protocol-vectors.test.ts` suite now routes identity, contact-warning, device lifecycle signed-event, message envelope, and call SAS vectors through those shared primitives alongside the existing Mini App/backend helpers.
- `npm run check:protocol-vectors` keeps that canonical Mini App/backend/shared compatibility suite visible as an explicit release gate after aggregate shared protocol conformance.
- Client-side contact-warning inbox helper for account-scoped local persistence, event deduplication, seen/resolved state, and active blocking summaries.
- Platform-neutral lifecycle warning action adapter for verification vs local-trust-removal outcomes.
- Deterministic contact-warning action fixture set for future Android, iOS, and desktop clients.
- Android/iOS/desktop contact-warning native action harness declarations, checked against the shared action fixture and forbidden network/production mutation/private material markers.
- Android/iOS/desktop contact-warning native UI state contract declarations, checked against the native action harness and required verification/confirmation/local-trust-removal/blocked states.
- Android/iOS/desktop contact-warning native scenario reducer declarations, checked against the native UI state contract, canonical reducer traces, and forbidden bypass traces.
- Android/iOS/desktop contact-warning native screen UX harness declarations, checked against the scenario reducer and required warning/detail/verification/confirmation/progress/resolved/blocked surfaces.
- Android/iOS/desktop contact-warning native platform adapter facade declarations, checked against the screen UX harness and required local-only operation bindings for blocker refresh, verification navigation, destructive confirmation, local trust removal, and blocked storage errors.
- Android/iOS/desktop contact-warning native platform adapter scenario harness declarations, checked against the platform adapter facade, deterministic local operation traces, blocked storage-failure behavior, and forbidden bypass traces.
- Android/iOS/desktop contact-warning native platform adapter payload fixture declarations, checked against the scenario harness and typed local operation request/response schemas without raw identifiers, key material, Telegram auth, network handles, server mutation requests, or silent-trust fields.
- Android/iOS/desktop contact-warning native platform adapter replay/idempotency declarations, checked against the payload fixtures so duplicate local operations remain idempotent, local-only, unresolved where required, and unable to trigger network/server mutation/Telegram/private-key/raw-identifier paths.
- Android/iOS/desktop contact-warning native platform adapter failure/rollback declarations, checked against replay/idempotency so malformed replay and local-operation failures roll back without partial warning resolution, partial trust-removal commits, network retry, server mutation, Telegram auth refresh, raw identifiers, private-key access, or failure export.
- Android/iOS/desktop contact-warning native platform adapter telemetry/redaction declarations, checked against failure/rollback so diagnostic events stay local, deterministic, bounded, metadata-only, redacted, and unable to export OS telemetry, persistent logs, network uploads, raw identifiers, Telegram auth, key material, or failure payloads.
- Android/iOS/desktop contact-warning native diagnostic sink declarations, checked against telemetry/redaction so redacted diagnostics stay in local in-memory sinks without OS telemetry, crash reports, console/file/clipboard/debug export, persistent writes, network upload, server mutation, raw identifiers, Telegram auth, key material, or failure payloads.
- Android/iOS/desktop contact-warning native diagnostic sink platform adapter declarations, checked against diagnostic sinks so native platform adapters stay deny-by-default, accept only redacted diagnostic sink events, drop without export, and cannot use network telemetry, OS telemetry, crash reporting, persistent telemetry, console/file/clipboard/debug export, server mutation, silent trust update, raw identifiers, Telegram auth, key material, or failure payloads.
- Android/iOS/desktop contact-warning native diagnostic sink platform adapter scenario declarations, checked against the platform adapter harness so deterministic adapter traces accept only redacted diagnostic sink events, end in drop-without-export, and cannot emit platform output, OS telemetry side effects, network telemetry, crash reporting, persistent telemetry, console/file/clipboard/debug export, server mutation, silent trust update, raw identifiers, Telegram auth, key material, or failure payloads.
- Android/iOS/desktop contact-warning native diagnostic sink platform adapter payload declarations, checked against the scenario harness so typed redacted adapter payloads stay local-only, drop-without-export, free of platform output, OS telemetry handles, raw identifiers, Telegram auth, key material, failure payloads, server mutation, and silent trust updates.
- Android/iOS/desktop contact-warning native diagnostic sink platform adapter payload telemetry/redaction declarations, checked against failure/rollback so failure diagnostics stay deterministic, bounded, metadata-only, redacted to local hash refs, free of export, platform output, OS telemetry, raw identifiers, OS handles, failure payloads, server mutation, and silent trust updates.
- Android/iOS/desktop contact-warning native diagnostic sink platform adapter payload retention/backpressure declarations, checked against telemetry/redaction so redacted diagnostics stay bounded in-memory, volatile-only, cap-enforced, drop-oldest-on-overflow, locally backpressured, free of queue growth beyond cap, persistent writes, export, platform output, OS telemetry, raw identifiers, OS handles, failure payloads, server mutation, and silent trust updates.
- Android/iOS/desktop contact-warning native diagnostic sink platform adapter payload retention replay/overflow declarations, checked against retention/backpressure so repeated buffer-full handling stays deterministic, replay-safe, same-backpressure-result, coalesced, free of signal amplification, queue growth beyond cap, persistent writes, export, platform output, OS telemetry, raw identifiers, OS handles, failure payloads, server mutation, and silent trust updates.
- Android/iOS/desktop contact-warning native diagnostic sink platform adapter payload retention TTL cleanup/expiry declarations, checked against retention replay/overflow so expired redacted diagnostics are removed from the in-memory ring after a pinned TTL with a monotonic local clock, repeated cleanup stays idempotent, expired payload replay is blocked, and cleanup remains free of persistent writes, export, platform output, OS telemetry, raw identifiers, OS handles, failure payloads, server mutation, and silent trust updates.
- Android/iOS/desktop contact-warning native diagnostic sink platform adapter payload retention TTL cleanup failure/rollback declarations, checked against TTL cleanup/expiry so failed or partial cleanup is rejected and rolled back locally, expired payload restore/replay is blocked, queue growth beyond cap is blocked, and failure handling remains free of persistent writes, export, platform output, OS telemetry, raw identifiers, OS handles, failure payloads, server mutation, and silent trust updates.
- Android/iOS/desktop contact-warning native diagnostic sink platform adapter payload retention TTL cleanup recovery/retry declarations, checked against TTL cleanup failure/rollback so retry after failed cleanup occurs only after reloading the TTL cleanup/expiry case, stays deterministic and local, keeps rollback idempotent, blocks expired payload restore/replay, blocks queue growth beyond cap, and remains free of persistent writes, export, platform output, OS telemetry, raw identifiers, OS handles, failure payloads, server mutation, and silent trust updates.
- Android/iOS/desktop contact-warning native diagnostic sink platform adapter payload retention TTL cleanup recovery/backoff declarations, checked against TTL cleanup recovery/retry so bounded local backoff after failed cleanup suppresses retry during backoff, avoids CPU spin, timer spin, signal amplification, expired payload restore/replay, and queue growth beyond cap, and remains free of persistent writes, export, platform output, OS telemetry, raw identifiers, OS handles, failure/backoff payloads, server mutation, and silent trust updates.
- Android/iOS/desktop contact-warning native diagnostic sink platform adapter payload retention TTL cleanup recovery/jitter declarations, checked against TTL cleanup recovery/backoff so deterministic local jitter after bounded cleanup backoff uses only redacted case-index timing, blocks random APIs, wall-clock/device-fingerprint/network timing, identifier-derived jitter, CPU/timer spin, signal amplification, expired payload restore/replay, and queue growth beyond cap, and remains free of persistent writes, export, platform output, OS telemetry, raw identifiers, OS handles, failure/backoff/jitter payloads, server mutation, and silent trust updates.
- Mini App session warning surface for active lifecycle contact warnings, with text and attachment sends blocked for affected peer devices/accounts until matching resolution.
- Mini App QR/safety-number verification resolves matching new-device lifecycle warnings after verified identity-device trust is stored.
- Mini App lifecycle warning actions resolve revoked/lost device warnings only after explicit local trust removal, and resolve account re-verification warnings only after verified trust for that account is stored.

## Implemented Cryptography

- Client-side message encryption.
- Client-side attachment encryption.
- ECDH-based peer key exchange.
- Sender-key style group broadcast.
- Sender-key rotation.
- Sender-key epoch identifiers for wrapped keys, messages, and attachments.
- Message ciphertext AAD binding to session id, message id, sender user id, and plaintext version.
- Attachment ciphertext AAD binding to session id, attachment id, sender user id, and attachment version.
- AES-GCM tamper rejection.
- Attachment encryption/decryption helpers.
- Padding buckets for attachment/message size smoothing.
- Session-level key-change detection and warning when a known peer public key changes.
- Same-session local fingerprint memory so Mini App reloads do not reset key-change protection for the active session.
- Protocol-level identity/device safety-number helper for future app-owned identity.
- Deterministic identity/device QR verification payload helper and strict parser.
- Backend-compiled shared identity protocol core for Phase 1 native/shared work, matching Mini App safety-number and `phantom-idv1:` QR verification behavior against deterministic protocol vectors and checked by `npm run check:shared-identity-protocol-core`.
- Backend-compiled shared lifecycle contact-warning protocol core in `src/shared/contactWarningProtocolCore.ts`, matching Mini App `contact_warning` parser/API consumption/UI model behavior and backend warning policy against deterministic protocol vectors; checked by `npm run check:shared-contact-warning-protocol-core`.
- Backend-compiled shared device lifecycle protocol core in `src/shared/deviceLifecycleProtocolCore.ts`, matching Mini App link/revoke payload, signing-material, signed-envelope, and public signature-verification behavior plus backend validation against deterministic protocol vectors; checked by `npm run check:shared-device-lifecycle-protocol-core`.
- Backend-compiled shared message envelope protocol core in `src/shared/messageEnvelopeProtocolCore.ts`, matching Mini App plaintext envelope and message/attachment AAD behavior against deterministic protocol vectors; checked by `npm run check:shared-message-envelope-protocol-core`.
- Backend-compiled shared call verification protocol core in `src/shared/callVerificationProtocolCore.ts`, matching Mini App DTLS fingerprint extraction, normalization, and `phantom-sas-v1` SAS behavior against deterministic protocol vectors; checked by `npm run check:shared-call-verification-protocol-core`.
- Aggregate shared protocol conformance gate in `scripts/check-shared-protocol-conformance.js`, checking the compiled Phase 1 shared cores together against deterministic vectors; checked by `npm run check:shared-protocol-conformance`.
- Canonical protocol-vector tests now assert the shared identity, contact-warning, device lifecycle signed-event, message envelope, and call verification primitives directly against `tests/fixtures/protocol-vectors.v1.json`.
- Canonical protocol-vector release gate in `scripts/check-protocol-vectors.js`, checked by `npm run check:protocol-vectors`, runs the Mini App/backend/shared vector suite after aggregate shared conformance in verify, CI, and deploy.
- Deterministic device lifecycle signing-material and signed-envelope helpers for future device-link approval and revoke events.
- Server-side identity-device registration bridge with strict raw P-256 public-key validation.
- Server-side signed device lifecycle envelope validator for future device-link/revoke event storage and relay.
- Append-only PostgreSQL storage model and service mapping for future signed lifecycle events.
- Trusted signing-key ownership evaluator for signed lifecycle envelopes, backed by active `identity_devices.signing_public_key` plus active `app_accounts` ownership.
- Internal trusted lifecycle-event intake service that gates append-only storage on envelope validation and signer ownership.
- Pure lifecycle state-machine service for future device activation, revocation, replay/idempotency, target rejection, and key-rotation trigger decisions.
- Pure contact lifecycle warning policy for linked, revoked, lost, reset, and reset-required states without silent trust updates.
- Private lifecycle mutation service that transactionally applies trusted activation/revoke state-machine decisions to `identity_devices` without exposing public native-client endpoints.
- Key-rotation fanout planner and WebSocket delivery helper for lifecycle `device_activated` and `device_revoked` outcomes.
- Active-session lookup and orchestration helpers for lifecycle key-rotation fanout, including typed `session_lookup_failed` and `delivery_failed` handling.
- Mini App key-rotation fanout parser and handler that rejects malformed or metadata-heavy events and rotates local sender keys for the active session.
- Client-side account/device trust-history helper that stores hashes/fingerprints and blocks silent key replacement.
- Mini App settings UI for identity/device QR payload copy/paste, safety-number display, and local verified-device marking.
- Crypto regression tests.
- Deterministic plaintext envelope fixtures.

## Implemented Operations And Hardening

- Production service runs as non-root `phantom` user.
- Production `.env` is `600 phantom:phantom`.
- systemd sandboxing is enabled.
- Deploy script excludes sensitive files and backup artifacts.
- Deploy artifact scanner blocks public frontend artifacts containing sensitive files or markers.
- Production secret hygiene check exists for `.env`, key variables, metadata logging, coturn config permissions, and production compose permissions.
- Production PostgreSQL password rotation helper exists and does not print the new secret.
- New VPS setup now generates a random PostgreSQL password instead of using the old placeholder.
- VPS hardening script is idempotent.
- Production log-retention hardening exists for journald, Phantom app logs, nginx logs, and TURN journal logging.
- Production log-retention smoke check exists and is called by the deploy script.
- nginx sensitive-path hardening script exists and has been applied on production.
- Production nginx sensitive-path smoke check exists.
- Token-bootstrap deploy checks are wired through `npm run verify`, CI, and deploy scripts. They keep production in `challenge_submit_public/disabled`, require `bootstrap_not_enabled` disabled-mode behavior, require reviewed evidence before any enabled issuance transition, and cover native UX/protocol/local-confirmation/bridge/diagnostic/retention gates.
- Scheduled production nginx smoke-check timer installer exists and is called by the deploy script.
- Failed production smoke checks can trigger an optional external alert through systemd `OnFailure`.
- Secret rotation runbook exists.
- Full local verification wrapper exists.
- Deploy script runs the local verification wrapper before syncing to production by default.
- Mini App has a stable build wrapper for Windows and deploy usage.
- Mini App has a stable dev-server wrapper that avoids inherited Vite config leakage.
- coturn setup script exists.
- Runtime metadata logging is disabled by default behind `PHANTOM_METADATA_LOGS`.
- Protocol baseline document covers current REST, WebSocket, crypto, attachment, WebRTC, and call SAS formats.
- PostgreSQL schema includes `app_accounts` for future app-owned account ownership, with existing active bridge devices backfilled by `account_id`.
- PostgreSQL schema includes an `identity_devices` public-key registry for future app-owned account/device clients, including optional separate `signing_public_key` metadata for lifecycle events.
- PostgreSQL schema includes `device_lifecycle_events` for future public signed link/revoke event history.
- Deterministic protocol vectors exist for base64url, P-256 public keys, identity/device safety numbers, identity/device QR verification payloads, ECDH/HKDF sender-key unwrap, AES-GCM message decrypt, protocol-versioned plaintext envelopes, message ciphertext AAD binding, sender-key epoch AAD binding, attachment padding/decrypt, attachment ciphertext AAD binding, device lifecycle contact-warning API/client/action/native-harness/native-ui-state/native-scenario-reducer/native-screen-UX/native-platform-adapter-facade metadata, call SAS, WebRTC signaling sanitization, REST/WS error envelopes, and successful REST/WS happy-path envelopes.
- GitHub Actions verify workflow installs root, Mini App, and mobile dependencies, then runs the shared identity/contact-warning/device-lifecycle/message-envelope/call-verification protocol core preflights, the aggregate shared protocol conformance preflight, visible contact-warning native preflights, native bootstrap gate, mount-readiness, implementation-evidence, issuance-state, disabled-public-state, runtime-issuance-candidate, production-issuance-smoke-plan, native-ux-evidence-plan, native-ux-artifacts, native-ux-harness, native-protocol-package, native-protocol-adapters, native-local-confirmation-prototype, and native-local-confirmation-state-machine preflights before `npm run verify`.

## Recently Improved

Detailed date-by-date evidence lives in the dated `WORK_LOG_*.md` files. This section keeps the readable implementation summary instead of repeating every checked file and fixture.

2026-05-21 baseline hardening:

- REST auth was narrowed to `X-Init-Data`; Telegram auth in URLs was rejected and covered by tests.
- Production hardening moved the service away from `root`, locked down `.env`, added deploy artifact scanning, nginx sensitive-path denial, secret checks, log-retention checks, and the full verification wrapper.
- Protocol foundations were expanded with deterministic crypto, REST/WS, WebRTC signaling, call SAS, message/attachment AAD, sender-key epoch, and plaintext envelope vectors.
- Frontend safety improved through session key-change warnings, local fingerprint memory, QR/safety-number verification surfaces, and verified-required send blockers.

2026-05-22 identity and lifecycle foundation:

- Identity-device registration, soft revoke, WebSocket identity-device claims, trusted signing-key ownership checks, and signed lifecycle intake were added.
- Lifecycle state-machine, private mutation, key-rotation fanout, app-owned lifecycle auth, hash-only lifecycle token resolution, and lifecycle token issuance/rotation/revoke policies were added.
- Native token-bootstrap private policy, challenge storage, encrypted linked-device delivery, transaction orchestration, API contracts, executor wiring, and disabled public auth-preflight boundaries were added.
- Android, iOS, desktop, and cross-platform secure-storage/local-auth readiness contracts and fixtures were added.

2026-05-23 native bootstrap and deploy readiness:

- Production remains in `challenge_submit_public/disabled`: valid public bootstrap challenge/submit requests can be preflighted, but token issuance stays disabled and returns `bootstrap_not_enabled`.
- Native UX, protocol package, local-confirmation, bridge API, diagnostic, retention, TTL cleanup, recovery, backoff, and jitter guard chains were added as checked readiness artifacts for future Android, iOS, and desktop clients.
- CI, verify, deploy scripts, static artifact checks, VPS smoke checks, and documentation maintenance were updated so those guards remain visible before production deploy.
- Documentation was consolidated: overview docs now summarize behavior and link to checked contract docs instead of duplicating every guard paragraph.

2026-05-24 app-owned account foundation:

- Added the private `app_accounts` ownership ledger and connected current identity-device bridge registration to it.
- New registrations cannot silently claim another user's `account_id` or attach a different account identity key to the same `account_id`.
- Bound lifecycle app-token resolution, token issuance, rotation, and private bootstrap transactions to the active `app_accounts` ledger before token trust or token writes can succeed.
- Bound WebSocket identity-device claims and trusted lifecycle signer lookup to the active `app_accounts` ledger before public device material or signed lifecycle events are trusted.
- Bound lifecycle link activation to the same account identity key as the trusted signer; `new_device.identity_public_key` can no longer silently introduce a different account identity key for the same `account_id`.
- Added explicit `account_identity_key_mismatch` lifecycle/API status for link approvals that cross into recovery/reset territory.
- Added a compact disabled account recovery/reset contract: `account-recovery-reset` is reserved, unmounted, rejected by current lifecycle parsing, and blocked from Telegram bridge auth, device-link approval shortcuts, and server-only reset.
- Added a pure contact lifecycle warning policy so linked devices, revoked devices, lost devices, accepted resets, and reset-required/account-identity drift states have deterministic visible-warning and re-verification behavior.
- Wired applied lifecycle API success responses to include `contact_warning` for activation/revoke while replay remains idempotent without warning metadata.
- Added a strict client/native-facing `contact_warning` consumption contract that blocks applied lifecycle success when warning metadata is missing, malformed, mismatched, or allows silent trust updates.
- Added deterministic protocol vectors for lifecycle `contact_warning` API responses, replay/no-warning behavior, blocked client-consumption cases, and platform-neutral UI action models.
- Added a client contact-warning inbox contract so visible lifecycle warnings can persist locally, deduplicate repeated lifecycle API responses, and remain blocking until the matching user-verification action resolves them.
- Wired the Mini App session surface to active contact-warning inbox state so warnings are visible during chat and checked before message or attachment sends.
- Wired the existing identity verification flow to clear only matching new-device lifecycle warnings after a verified peer-device trust record is written.
- Wired local revoked/lost warning resolution so explicit review removes the affected local identity-device trust record before clearing the warning, and wired account-reverification warning resolution to verified QR/safety-number trust for the same account.
- Added checked Android/iOS/desktop native contact-warning guards through action harness, UI state contract, scenario reducer, screen UX harness, platform adapter facade, platform adapter scenario harness, platform adapter payload fixtures, replay/idempotency harness, failure/rollback harness, telemetry/redaction harness, diagnostic sink harness, diagnostic sink platform adapter harness, diagnostic sink platform adapter scenario harness, diagnostic sink platform adapter payload fixtures, diagnostic sink platform adapter payload replay/idempotency harness, and diagnostic sink platform adapter payload failure/rollback harness so future native clients inherit the same local-only warning behavior before runtime enablement.

2026-05-25 phase map and shared protocol core:

- Reframed the roadmap after the completed native readiness guard work: Phase 0 is the maintained bridge hardening baseline, Phase 1 is shared protocol core, Phase 2 is app-owned account login, Phase 3 is device linking/revoke/recovery UX, Phase 4 is native client prototypes, Phase 5 is stronger messaging protocol, Phase 6 is metadata reduction, Phase 7 is supply chain/release discipline, and Phase 8 is external review.
- Added the first Phase 1 shared identity protocol core under `src/shared/identityProtocolCore.ts`, covering safety-number material and `phantom-idv1:` QR payload creation/parsing with no auth, storage, networking, token issuance, or lifecycle mutation behavior.
- Added the shared identity protocol core preflight and wired it into `package.json`, `scripts/verify.js`, GitHub Actions, and `scripts/deploy.sh`.
- Added the Phase 1 shared contact-warning protocol core under `src/shared/contactWarningProtocolCore.ts`, covering lifecycle warning metadata parsing, applied API response consumption, and UI model derivation with no inbox storage, action handling, auth, networking, token issuance, or lifecycle mutation behavior.
- Added the shared contact-warning protocol core preflight and wired it into `package.json`, `scripts/verify.js`, GitHub Actions, and `scripts/deploy.sh`.
- Added the Phase 1 shared device lifecycle protocol core under `src/shared/deviceLifecycleProtocolCore.ts`, covering canonical link/revoke payloads, signing material, signed envelopes, and public signature verification with no event intake, storage, ownership trust, auth, networking, token issuance, fanout, public routes, or lifecycle mutation behavior.
- Added the shared device lifecycle protocol core preflight and wired it into `package.json`, `scripts/verify.js`, GitHub Actions, and `scripts/deploy.sh`.
- Added the Phase 1 shared message envelope protocol core under `src/shared/messageEnvelopeProtocolCore.ts`, covering message plaintext v1 envelopes plus message/attachment AAD serialization and parsing with no encryption/decryption, key handling, storage, auth, networking, token issuance, route behavior, or lifecycle mutation.
- Added the shared message envelope protocol core preflight and wired it into `package.json`, `scripts/verify.js`, GitHub Actions, and `scripts/deploy.sh`.
- Added the Phase 1 shared call verification protocol core under `src/shared/callVerificationProtocolCore.ts`, covering DTLS fingerprint extraction/normalization plus `phantom-sas-v1` SAS serialization and computation with no WebRTC runtime objects, media capture, signaling, TURN credential handling, auth, storage, networking, token issuance, route behavior, or lifecycle mutation.
- Added the shared call verification protocol core preflight and wired it into `package.json`, `scripts/verify.js`, GitHub Actions, and `scripts/deploy.sh`.
- Added the Phase 1 aggregate shared protocol conformance gate under `scripts/check-shared-protocol-conformance.js`, covering the compiled shared identity, contact-warning, device lifecycle, message envelope, and call verification cores together against deterministic protocol vectors.
- Added `docs/SHARED_PROTOCOL_CONFORMANCE.md` and wired the conformance gate into `package.json`, `scripts/verify.js`, GitHub Actions, and `scripts/deploy.sh`.

2026-05-26 canonical protocol-vector shared primitive routing:

- Extended `tests/protocol-vectors.test.ts` so canonical identity, contact-warning, device lifecycle signed-event, message envelope, and call SAS vectors run through Phase 1 shared primitives next to the existing Mini App/backend helpers.
- Added canonical shared device lifecycle signed-event assertions for link approval and revoke payloads, signing material, signature envelopes, and parser verification without changing runtime auth, storage, networking, token-bootstrap issuance, lifecycle mutation, or WebRTC behavior.
- Added `scripts/check-protocol-vectors.js`, `npm run check:protocol-vectors`, and verify/CI/deploy wiring so the canonical Mini App/backend/shared vector suite runs as an explicit release gate after aggregate shared conformance.

## Planned But Not Yet Implemented

- Final app-owned account login independent of Telegram.
- Public mounted token-bootstrap routes and native UX/API for Android, iOS, and desktop clients after the checked native readiness, issuance-state, production smoke, and operations gates pass.
- Full device linking UX and multi-device recovery/reset flows.
- Double Ratchet or mature audited equivalent.
- MLS or stronger group protocol for larger groups.
- Native Android app.
- Native iOS app.
- Desktop app.
- Encrypted local storage for native clients.
- Signed native releases.
- A real production alert destination in `/etc/phantom-alert.env`.
- External cryptographic audit.
