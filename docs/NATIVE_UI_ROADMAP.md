# Native UI Port Roadmap

Goal: bring the React Native app (`apps/mobile`) to full **Mini App parity** on top of
the already-shipped foundation (app-owned auth, transport, E2E crypto) and the **live
Railway backend** (`https://phantom-api-production-05e7.up.railway.app`).

Source of truth for the area→target mapping: `apps/mobile/src/features/mini-app-parity-map.ts`.

## Invariants carried through every screen
- **Ciphertext-only to the server** — the server never sees plaintext.
- **Byte-identical E2E wire format** — validated against `tests/fixtures/protocol-vectors.v1.json`.
- **Blocking key-change warnings** — a verified contact's key change must block before send.

## Gate rule
The current preview screens are locked by `nativeMobileExpoScaffoldContract` (string-presence
markers on `app/*.tsx` + `src/features/*`). Build real screens so they **keep the required
marker strings** (they are mostly real-home concepts: `PhantomTopBar`, `SessionCard`,
`Active Sessions`, `SummaryStrip`, `SectionHeader`, `Primary Flow`, `Diagnostics`,
`nativeSecurityBoundary`). The scaffold contract + its ~30 gates are retired **deliberately**
at the ★ milestone once the real shell covers the basics. Keep `npm run verify` green throughout.

## Phase 0 — DONE
App-owned identity → device registration → token auth → authenticated WebSocket → E2E crypto
primitives → live backend. Proof: `app/connect.tsx`.

## Phases (dependency order)

| Phase | Native screen(s) | Mini App source | Backend contract | Shared core | New native deps | Effort |
|---|---|---|---|---|---|---|
| 1. Real shell + sessions list | Home (active sessions) | `App.tsx`, `SessionList.tsx` | `GET /api/sessions` + native auth ✅ | authManager, apiClient ✅ | — | M |
| 2. Create / join session | Create (chat/call, TTL), Join by invite | `CreateSession.tsx`, `api.ts` | `POST /api/sessions`, `join/:code`, `leave`, `DELETE` | apiClient ✅ | — | M |
| 3. Encrypted chat + composer ⭐ | SessionView (messages + composer, typing) | `SessionView.tsx`, `crypto.ts`, `messageEnvelope.ts`, `ws.ts` | WS `message`/`typing`/`sender_key`; `GET/POST messages`, `keys` | sessionCrypto ✅, phantomCrypto ✅, messageEnvelopeProtocolCore (native-clean → vendor), wsClient ✅ | — | L |
| 4. Attachments | image/file/voice bubbles + pickers | `AttachmentBubble.tsx`, `voiceRecorder.ts`, `sanitize.ts` | `POST messages` (attachment), `GET attachments` | messageEnvelope | expo-image-picker, expo-document-picker, expo-audio, expo-image-manipulator | L |
| 5. Identity + safety number + QR | Verification panel, blocking key-change warning | `IdentityVerificationPanel.tsx`, `identity*.ts`, `keyChangeWarning.ts` | `/api/me/identity-devices`, `public-key` | identityProtocolCore (uses node:crypto → adapt to noble) | expo-camera | M–L |
| 6. Contact-warning inbox | warning inbox + actions | `deviceLifecycleContactWarning*.ts` | device-lifecycle routes | contactWarningProtocolCore + `native/shared/contact-warning` adapters | — | M |
| 7. Voice & video calls | VoiceRoom + SAS banner | `VoiceRoom.tsx`, `webrtc.ts`, `turnCache.ts` | WS `voice_*`/`rtc_*`; `GET /api/turn-credentials` | callVerificationProtocolCore (node:crypto → adapt), sessionCrypto (SAS) | react-native-webrtc (dev build ✅), media permissions | XL |
| 8. Settings + security center | Settings, onboarding polish | `Settings.tsx`, `settings.ts`, `Onboarding.tsx` | — | — | — | M |
| ★ Retire scaffold gate | real home replaces preview; retire contract + ~30 gates | — | — | — | — | M |

## Cross-cutting
- EN/RU i18n (`mini-app/src/i18n/{en,ru}.ts`).
- Dark / orange design language already set in `app/connect.tsx`.
- **TURN secret sync** (coturn `static-auth-secret` on the VPS) gates Phase 7 calls.

## Recommended path
Phases 1 → 2 → 3 = a usable secure chat on the live backend (first real milestone). Then 4–6,
then 7 (calls; needs TURN sync), then 8, then ★ retire the scaffold gate.
