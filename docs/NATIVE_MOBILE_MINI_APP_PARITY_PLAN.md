# Native Mobile Mini App Parity Plan

This plan tracks the path from the current Telegram Mini App client to Android
and iOS clients that expose the same product surfaces without weakening the
security model.

The Mini App remains the live working client until app-owned native identity,
secure storage, local confirmation, token bootstrap, REST/WebSocket transport,
message encryption, attachment upload, and WebRTC call gates are reviewed and
enabled. Native screens may preview product flows, but they must not use
Telegram `initData`, send plaintext, persist private key material unsafely, or
open transport gates early.

## Parity Map

| Area | Mini App source | Mobile target | Current state | Next gate |
| --- | --- | --- | --- | --- |
| Home and active sessions | `App.tsx`, `SessionList.tsx` | `/`, product home | Product preview | native session transport |
| Create and join session | `CreateSession.tsx`, `api.ts` | `/session`, session intent/lifecycle | Local intent preview | REST session transport |
| Encrypted chat | `SessionView.tsx`, `crypto.ts`, `messageEnvelope.ts`, `ws.ts` | `/session`, message composer | Shared protocol ready | message transport |
| Attachments and voice notes | `AttachmentBubble.tsx`, `voiceRecorder.ts`, `sanitize.ts` | message composer and shared envelope | Shared protocol preview | attachment upload |
| Identity verification | `Settings.tsx`, `IdentityVerificationPanel.tsx`, `identityQr.ts` | `/identity`, `/contact-detail` | Shared protocol ready | native registration |
| Contact warnings | warning inbox/action modules, `SessionView.tsx` | `/contacts`, `/contact-detail` | Shared protocol ready | native warning adapter |
| Voice/video calls | `VoiceRoom.tsx`, `webrtc.ts`, `turnCache.ts` | `/session` call surface | Native auth/media blocked | media permission and call transport |
| Settings/security | `Settings.tsx`, `settings.ts` | `/security`, `/onboarding` | Product preview | security center review |

The machine-readable companion lives in
`apps/mobile/src/features/mini-app-parity-map.ts`.

## Execution Order

1. Productize the native route shells so every route opens as an app surface
   first and diagnostics stay secondary.
2. Build the first vertical mobile slice: Home -> create/join intent -> local
   chat shell -> encrypted draft staging -> local message timeline ->
   local peer typing/incoming preview -> attachment placeholder preview ->
   transport blockers.
3. Extract and reuse shared client logic for session payloads, message
   envelopes, identity verification, contact warnings, and call SAS.
4. Enable app-owned native identity with secure storage and local confirmation
   before replacing Telegram auth.
5. Wire REST and WebSocket session transport behind app-owned token auth.
6. Wire encrypted message send/receive and attachment upload/download.
7. Wire native media permissions, TURN fetch, WebRTC signaling, and call
   verification.
8. Validate on Android and iOS development builds, then move to internal
   release evidence.

Every step must keep `npm run verify` green before it can be considered ready
for the next gate.

## First Slice Evidence

- The Session setup surface mirrors the Mini App create form fields: type,
  duration, participant count, and verified-required mode.
- `apps/mobile/src/features/session-intent-contract.ts` builds a local
  Mini App compatible create payload with `type`, `ttl_sec`,
  `max_participants`, and `security_mode`.
- Join intent preview keeps only a local invite-code ref until native transport
  is enabled.
- The UI displays the create/join payload preview, but dispatch remains blocked
  by `session_intent_dispatch_disabled`; REST, WebSocket, server mutation, and
  network gates remain false.
- `apps/mobile/src/features/message-composer-readiness.ts` builds a local
  shared-compatible message plaintext envelope and message ciphertext AAD
  preview when a draft is staged. The preview stays local-only; message
  transport, network access, plaintext persistence, attachment upload, and
  production readiness remain false.
- Staged drafts and attachment placeholders are added to a local chat timeline
  with Mini App style decrypted row fields (`_decrypted`, `_attachment`,
  `_decryptFailed`) plus blocked ciphertext/nonce refs. These rows are
  display-only and do not imply server persistence or delivery.
- The chat preview can show local-only peer typing and add a local incoming
  message row from a peer with the same decrypted row shape. No WebSocket event,
  server delivery, presence sync, or network access is enabled by this preview.
- The chat preview also shows a Mini App style identity send-blocker surface
  built from the local composer blockers and verified-required mode. Its local
  verification actions may prepare safety-number, QR, explicit trust-write, and
  warning-resolution gates, but trust writes, warning resolution, network access,
  and message transport remain false.
- The chat preview now includes a Mini App style lifecycle security warning
  panel with local `new_device_linked`, `device_revoked`, and
  `account_reset_required` rows. Warning actions can mark rows seen and prepare
  local review confirmation only; trust writes, warning resolution, server
  lifecycle mutation, raw identifier display, network access, and message
  transport remain disabled.
- The same composer readiness model can build a local attachment placeholder
  with Mini App compatible attachment metadata, message plaintext envelope,
  message ciphertext AAD, attachment ciphertext AAD, and upload payload shape.
  File/image/voice-note previews remain local-only; file access, microphone
  capture, ciphertext upload, network access, and production readiness remain
  false.
