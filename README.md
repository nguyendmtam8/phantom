# Phantom

**Private communication for everyone, everywhere.**

Phantom is a free and open-source, end-to-end encrypted communication platform.
It is built on a simple belief: privacy is a human right, not a premium feature.
Anyone, in any country, should be able to talk, share, and call without being
watched, profiled, logged, or sold — and without surrendering a phone number or
a real-world identity to do it.

This repository is the open foundation of that project. It is intended to be
inspected, audited, and improved by anyone. Security that you cannot verify is
not security.

---

## What Phantom is

Phantom is a secure messenger built around **ephemeral, self-destructing
sessions**. There are no permanent inboxes, no message archives sitting on a
server waiting to leak. A session exists for as long as you need it, then it is
gone — messages, keys, and metadata.

Core capabilities implemented today:

- **End-to-end encryption** for text and attachments, with per-sender key epochs
  and additional-authenticated-data binding so ciphertext cannot be silently
  reused or re-attributed.
- **Self-destructing sessions** with a live countdown; when a session ends, its
  contents are wiped and a "no traces" teardown is shown.
- **Encrypted voice and video calls** over WebRTC (DTLS-SRTP), with STUN/TURN
  relay support and a relay-only mode for stronger IP privacy.
- **Short Authentication String (SAS) verification** for calls, so participants
  can confirm out-of-band that no one is in the middle.
- **Device identity verification** via QR codes and safety numbers, a local
  trust history, and key-change warnings when a contact's keys rotate.
- **No phone number, no email required** on the native client — identity is
  device-owned, created locally on first launch.
- **Bilingual interface** — English (primary) and Russian (first alternative),
  with the architecture in place to add more languages.

What Phantom is **not**: it is not an advertising platform, it does not build a
social graph of who you talk to, and it does not require you to trust a single
company's promise. The protocol and the clients are open.

## How it is built

| Layer | Technology |
|-------|------------|
| Native client | React Native + Expo (Android today; iOS and desktop planned) |
| Reference client | Telegram Mini App (the original bridge client) |
| Backend API | Node.js + Express |
| Realtime / signaling | WebSocket |
| Ephemeral state | Redis |
| Identity records | PostgreSQL |
| Calls | WebRTC with STUN/TURN (coturn) |
| Push (Android) | Firebase Cloud Messaging (contentless) |

The cryptographic and protocol logic is factored into **shared protocol cores**
(identity, message envelope, contact-warning, device-lifecycle, and call
verification) that are checked against deterministic test vectors, so every
current and future client speaks the exact same wire format and verifies the
same way.

## Project status

Phantom is in **active development**. The backend and a native Android client
are functional; iOS and desktop clients are on the roadmap. This is pre-1.0
software — see the disclaimer below before relying on it for high-risk
communication.

## Repository layout

```
src/              Backend: REST API, WebSocket signaling, services, models
apps/mobile/      Native client (React Native + Expo)
mini-app/         Telegram Mini App (reference client)
native/           Shared native protocol/runtime modules
scripts/          Build, verification, deploy, and hardening scripts
tests/            Backend and protocol-conformance tests
docs/             Architecture, security model, protocol, and contracts
```

## Getting started

### Prerequisites

- Node.js 20+
- PostgreSQL and Redis (for the backend)
- For the mobile client: the Expo toolchain (`npx expo`)

### Backend

```bash
npm install
cp .env.example .env      # then fill in your own values
npm run build
npm start
```

### Mobile client

```bash
cd apps/mobile
npm install
npx expo start
```

The mobile client reads its backend URL from its own configuration — point it at
your backend instance.

### Verification gate

The project ships an extensive local verification gate that runs tests, builds,
protocol-conformance checks, and deploy-artifact hygiene checks:

```bash
npm run verify
```

## Configuration

All runtime configuration is supplied through environment variables. Copy
`.env.example` to `.env` and provide your own values. **Never commit a real
`.env`** — it is git-ignored by default. At minimum, production deployments must
set a unique `TURN_SHARED_SECRET` (matching your coturn `static-auth-secret`)
and real database credentials; a deploy-time secret-hygiene gate refuses to ship
with the development placeholders.

### Firebase (Android push)

Android push notifications use Firebase Cloud Messaging. The Firebase client
config (`apps/mobile/google-services.json`) and the server-side service-account
key are **not** included in this repository — bring your own:

1. Create a Firebase project and an Android app.
2. Download `google-services.json` into `apps/mobile/`.
3. Provide the service-account JSON to the backend via the `FCM_SERVICE_ACCOUNT`
   environment variable.

Push is a silent no-op until these are configured.

## Security and responsible disclosure

Phantom's security model, assumptions, and known gaps are documented in
[`docs/SECURITY_MODEL.md`](docs/SECURITY_MODEL.md) and the protocol baseline in
[`docs/PROTOCOL.md`](docs/PROTOCOL.md).

If you discover a vulnerability, please report it privately to
**admin@wedo4u.app** rather than opening a public issue, and allow reasonable
time for a fix before any disclosure.

## Contributing

Contributions are welcome. Before starting, read
[`AGENTS.md`](AGENTS.md) (the operating rules for the codebase) and
[`docs/INDEX.md`](docs/INDEX.md) for the documentation map. Please keep changes
within Phantom's security invariants: never weaken encryption, identity
verification, lifecycle authentication, local-confirmation, or key storage.

## Disclaimer

Phantom is provided "as is," without warranty of any kind. It is pre-1.0 software
and has not undergone an independent third-party security audit. Do not rely on
it as your sole protection in a life-or-death situation. Strong tools still
require careful operational security on the part of the user.

## License

Phantom is licensed under the **GNU Affero General Public License v3.0**
(AGPL-3.0). In short: you are free to use, study, modify, and share it, but if
you run a modified version as a network service, you must make your source
available to its users. See the [LICENSE](LICENSE) file for the full terms.
