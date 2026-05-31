# Shared Message Envelope Protocol Core

This document is the Phase 1 guard for shared message and attachment envelope metadata.

Marker: `shared_message_envelope_protocol_core_phase_1_gate`

## Scope

`src/shared/messageEnvelopeProtocolCore.ts` is the backend-compiled shared reference for:

- canonical message plaintext v1 envelope creation and parsing;
- legacy JSON and legacy raw-text message parsing compatibility;
- canonical message ciphertext AAD serialization and parsing;
- canonical attachment ciphertext AAD serialization and parsing;
- sender-key epoch binding inside message and attachment AAD metadata.

The shared core must match:

- `tests/fixtures/protocol-vectors.v1.json` message and attachment vectors;
- current Mini App behavior in `mini-app/src/messageEnvelope.ts`;
- `docs/PROTOCOL.md` message/attachment AAD and plaintext envelope rules.

## Non-Goals

This Phase 1 guard must not add:

- encryption, decryption, key generation, or closed-key handling;
- message or attachment storage;
- attachment id generation;
- REST or WebSocket route behavior;
- auth or Telegram init data handling;
- token-bootstrap behavior;
- lifecycle mutation;
- networking;
- persistent storage.

## Required Check

Run after backend build:

```bash
npm run check:shared-message-envelope-protocol-core
```

The check imports `dist/shared/messageEnvelopeProtocolCore.js`, compares canonical plaintext envelopes and message/attachment AAD against deterministic protocol vectors, scans the shared core for forbidden auth/network/token/runtime markers, and confirms the preflight is visible in `package.json`, `scripts/verify.js`, GitHub Actions, and `scripts/deploy.sh`.

## Phase Boundary

This guard extends Phase 1 from `docs/SECURITY_ROADMAP.md`. It is allowed to stabilize public message/attachment envelope metadata and AAD strings. It is not allowed to change runtime encryption behavior, message storage, attachment storage, auth, token issuance, or public route handling.
