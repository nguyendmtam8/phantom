# Phantom Project Overview

Phantom is a secure messenger project focused on ephemeral private sessions, encrypted messages, encrypted attachments, and low-latency audio/video calls.

The current implementation uses Telegram as the entry point:

- Telegram bot starts the user flow and shares session links.
- Telegram Mini App provides the current frontend.
- Express provides REST API endpoints.
- WebSocket provides realtime session and call signaling.
- Redis stores ephemeral session state and ciphertext.
- PostgreSQL stores minimal identity/account records.
- WebRTC provides audio/video calls.
- coturn provides TURN/TURNS relay capability.

## Product Goal

The long-term goal is a cross-platform secure messenger:

- Android app.
- iOS app.
- Desktop app.
- Web or Mini App bridge where useful.

The native clients must be based on a shared protocol and shared security model, not on duplicated platform-specific shortcuts.

## Current User Flow

1. A user opens the Telegram bot.
2. The bot opens the Mini App.
3. The Mini App authenticates through Telegram WebApp initData.
4. The user creates or joins a session.
5. Session state is stored in Redis with TTL.
6. Messages and attachments are encrypted in the client before being sent.
7. The server stores and relays ciphertext only.
8. Realtime events go through WebSocket.
9. Audio/video calls use WebRTC peer connections and server-side signaling.

## Current Product Features

- Create secure sessions.
- Join sessions through invite links.
- List active sessions.
- Leave or destroy sessions.
- Send encrypted text messages.
- Send encrypted attachments.
- Send encrypted voice/file/image attachment payloads.
- Exchange session keys through WebSocket relay.
- Use voice rooms with presence and speaking state.
- Enable camera and use WebRTC video.
- Use multiple call layouts in the Mini App UI.
- Show call quality/stats signals.
- Use TURN credentials fetched from the API.
- Use high-privacy relay-only mode where configured in the client settings.
- Register future account/device public-key bundles through a strict Telegram-auth bridge endpoint.
- Keep a private app-owned account ledger that prevents cross-user `account_id` claims and account identity-key drift before native login is exposed.
- Maintain canonical signed device lifecycle vectors for future device linking and revocation.
- Keep public signed device lifecycle event history append-only for future native-client synchronization.
- Verify signed lifecycle event ownership against active registered device signing keys before any future endpoint mutates device state.
- Keep lifecycle-event intake, state-machine planning, and private active-device mutation internal until reviewed native lifecycle APIs and key-rotation fanout are added.
- Define the future native lifecycle API contract, including bounded requests, status/error mapping, replay behavior, rate-limit metadata, and key-rotation fanout gating, before mounting any public endpoint.
- Exercise the future lifecycle API execution path internally, including preflight, private mutation, active-session fanout, and response mapping, without exposing the public endpoint.
- Mount the lifecycle route only through app-owned token auth, hash-only token resolution, per-account Redis rate limiting, and explicit WebSocket fanout bridge wiring.
- Define the future native lifecycle token-bootstrap path through small checked gates: private challenge storage, encrypted target-device delivery, private transaction orchestration, disabled public auth-preflight, native readiness fixtures, implementation evidence, issuance-state guards, production smoke planning, and native UX/protocol harnesses. Public token-bootstrap challenge/submit paths are visible only in disabled auth-preflight mode; token issuance UX/API remains non-exposed until the checked native readiness and operations gates pass.
- Define, internally look up active sessions for, and deliver the `device_key_rotation_required` fanout event, with Mini App sender-key rotation handling and API success gating, before native clients rely on runtime device link/revoke endpoints.

## Current Non-Goals

The current codebase is not yet a Signal-equivalent system.

Not yet complete:

- final app-owned login independent of Telegram;
- final multi-device linking, revocation, and recovery model;
- mature Double Ratchet or MLS protocol;
- native Android/iOS/Desktop clients;
- independent cryptographic audit;
- reproducible release builds;
- full metadata-minimization program;
- mature push notification model;
- large-group SFU with media E2EE.

These are tracked in `SECURITY_ROADMAP.md` and `CROSS_PLATFORM_PLAN.md`.
Device linking, revocation, recovery, and native lifecycle invariants are tracked in `DEVICE_LIFECYCLE.md`.
