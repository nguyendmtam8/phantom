# Phantom Security And Platform Roadmap

This roadmap describes how Phantom should evolve from the current Telegram Mini App implementation toward a stronger secure messenger with Android, iOS, and desktop clients.

The goal is not to copy Signal cosmetically. The goal is to move toward Signal-like properties: verified identity keys, strong forward secrecy, post-compromise recovery, minimal metadata, auditable clients, and safe deployment discipline.

## Phase 0: Baseline Hardening

Status: complete for the current Telegram Mini App bridge baseline; keep maintaining it as new surfaces are added.

Completed:

- Production baseline hardening is in place: non-root service user, locked-down production `.env`, systemd sandboxing, deploy artifact scanner, nginx sensitive-path denial, production secret checks, log-retention checks, and full verify/deploy preflights.
- Telegram Mini App auth was narrowed so REST uses `X-Init-Data` and rejects query-string Telegram auth.
- Protocol foundations exist for deterministic crypto vectors, REST/WS envelopes, WebRTC signaling sanitization, call SAS, message/attachment AAD, sender-key epochs, identity/device safety numbers, QR verification, and plaintext envelope compatibility.
- Identity-device bridge support exists with strict P-256 validation, soft revoke, no silent key replacement, optional separate `signing_public_key`, WebSocket identity-device claims, local trust history, QR verification UI, verified-required send blockers, and key-change warnings.
- Signed lifecycle foundations exist: canonical link/revoke payloads, separate signing keys, backend envelope validation, active signer ownership checks, append-only trusted intake, state-machine decisions, private transactional mutation, lifecycle API contract/executor, app-owned auth, hash-only lifecycle token resolver, token issuance/rotation/revoke policy, and key-rotation fanout.
- Native token-bootstrap foundations exist privately: signed intent policy, one-time challenge storage, encrypted linked-device delivery, private transaction orchestration, API contracts, executor/runtime wiring, and disabled public auth-preflight that cannot issue or rotate lifecycle tokens.
- Android, iOS, desktop, and shared native readiness contracts exist for secure storage, local auth, implementation evidence, issuance state, disabled public state, runtime issuance candidate checks, production smoke planning, UX evidence/artifacts/harnesses, protocol package/adapters, local-confirmation screens, SDK/runtime boundaries, bridge adapters, bridge API stubs, payload fixtures, replay/idempotency, failure/rollback, telemetry/redaction, diagnostics, retention, TTL cleanup, recovery, backoff, and deterministic jitter.
- CI, `npm run verify`, deploy scripts, and documentation maintenance keep those guards visible before production deploy. Exact guard files and command names are listed in `docs/INDEX.md`, the `NATIVE_TOKEN_BOOTSTRAP_*.md` contracts, and `scripts/verify.js`.

## Phase 1: Shared Protocol Core

Status: started.

Goal: move protocol-critical identity/device behavior out of client-only assumptions and into shared, deterministic reference boundaries before adding native app behavior.

Completed:

- A backend-compiled shared identity protocol core now matches the Mini App identity/device safety-number and `phantom-idv1:` QR payload behavior against `tests/fixtures/protocol-vectors.v1.json`.
- `npm run check:shared-identity-protocol-core` now keeps that shared core boundary visible in local verify, CI, and deploy preflights.
- `src/shared/contactWarningProtocolCore.ts` now provides a backend-compiled shared lifecycle `contact_warning` parser, API consumption guard, and UI model reference that matches Mini App behavior, backend warning policy, and deterministic protocol vectors.
- `npm run check:shared-contact-warning-protocol-core` keeps that warning metadata boundary visible in local verify, CI, and deploy preflights.
- `src/shared/deviceLifecycleProtocolCore.ts` now provides a backend-compiled shared device lifecycle payload, signing-material, signed-envelope, and public signature-verification reference that matches Mini App behavior, backend validation, and deterministic protocol vectors.
- `npm run check:shared-device-lifecycle-protocol-core` keeps that lifecycle signing metadata boundary visible in local verify, CI, and deploy preflights.
- `src/shared/messageEnvelopeProtocolCore.ts` now provides a backend-compiled shared message plaintext envelope and message/attachment AAD reference that matches Mini App behavior and deterministic protocol vectors.
- `npm run check:shared-message-envelope-protocol-core` keeps that message/attachment metadata boundary visible in local verify, CI, and deploy preflights.
- `src/shared/callVerificationProtocolCore.ts` now provides a backend-compiled shared WebRTC call verification reference for DTLS fingerprint extraction/normalization and `phantom-sas-v1` SAS computation that matches Mini App behavior and deterministic protocol vectors.
- `npm run check:shared-call-verification-protocol-core` keeps that call-verification metadata boundary visible in local verify, CI, and deploy preflights.
- `npm run check:shared-protocol-conformance` now imports all Phase 1 shared cores from compiled `dist` and checks identity, contact-warning, lifecycle signing, message envelope, and call SAS vectors as one aggregate conformance boundary.
- `npm run check:protocol-vectors` now runs the canonical Mini App/backend/shared vector suite as a separate release gate immediately after aggregate shared conformance.

Next:

- Gradually route web, Android, iOS, desktop, and backend tests through the aggregate shared conformance boundary, canonical protocol-vector gate, and individual shared protocol primitives for identity safety numbers, QR verification, lifecycle warning consumption, lifecycle signing metadata, message/attachment envelopes, and call SAS verification.
- Keep protocol vectors as the compatibility source of truth before platform-specific behavior changes.
- Avoid enabling token-bootstrap issuance or new native lifecycle mutation routes in this phase.

## Phase 2: App-Owned Account Login

Status: planned.

Goal: replace Telegram-only identity bootstrap with an app-owned account login path while preserving the private `app_accounts` ownership ledger and the no-silent-key-drift invariant.

Deliverables:

- Account creation/login protocol independent of Telegram.
- Device-bound credentials that do not expose private keys or lifecycle tokens to the server.
- Migration/bridge behavior that keeps Telegram Mini App users safely mapped while native login is introduced.

## Phase 3: Device Linking, Revocation, And Recovery UX

Status: planned.

Goal: expose device link/revoke/recovery flows only after shared protocol core and app-owned login are ready.

Deliverables:

- Secure device-link approval UX with local confirmation.
- Public lifecycle mutation paths protected by app-owned device auth.
- Visible contact warnings and key-rotation fanout for link, revoke, lost-device, and recovery/reset states.
- Recovery/reset that forces re-verification and never relies on server-only account takeover.

## Phase 4: Native Client Prototypes

Status: planned.

Goal: build Android, iOS, and desktop clients as protocol-compatible Phantom clients, not as weaker separate products.

Deliverables:

- Platform secure storage for identity, device, signing, sender, and lifecycle-token material.
- Local confirmation before sensitive signing/decrypt operations.
- Native contact-warning UX that matches checked reducer/action fixtures.
- Shared protocol vector conformance in platform CI before runtime enablement.

## Phase 5: Stronger Messaging Protocol

Status: planned.

Goal: move from the current sender-key-style encrypted relay baseline toward stronger forward secrecy and post-compromise recovery.

Deliverables:

- Double Ratchet or a mature audited equivalent for one-to-one messaging.
- Stronger group protocol, such as MLS or another reviewed design, for larger groups.
- Membership-change key rotation that is compatible with device lifecycle events.

## Phase 6: Metadata Reduction

Signal-level security is not only encryption. Metadata matters.

Targets:

- Minimize server logs.
- Avoid logging initData, invite codes, IP addresses where not needed, SDP, ICE candidates, message IDs tied to users, or attachment IDs.
- Keep retention bounded for app, nginx, TURN journal, and journal logs; review Redis and Docker container log behavior after infrastructure changes.
- Add privacy-preserving operational metrics.
- Review whether Postgres stores more identity/account data than needed.

## Phase 7: Supply Chain And Release Discipline

Deliverables:

- CI pipeline for tests, builds, audit, and deploy-artifact checks.
- Deploy-time verification preflight.
- Dependency pinning and scheduled dependency review.
- Reproducible or at least repeatable release builds.
- Signed native app releases.
- Separate staging and production environments.
- Documented secret rotation procedure and production secret hygiene checks.

## Phase 8: External Review

Before claiming Signal-level security, require independent review.

Review targets:

- Cryptographic protocol.
- Native key storage.
- Web/Mini App security model.
- Server authorization and metadata handling.
- Deployment and incident response.

Until this is done, describe Phantom as a hardened secure messenger in progress, not as Signal-equivalent.
