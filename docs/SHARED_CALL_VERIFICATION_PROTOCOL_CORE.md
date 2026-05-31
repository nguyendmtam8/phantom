# Shared Call Verification Protocol Core

This document is the Phase 1 guard for shared WebRTC call verification metadata.

Marker: `shared_call_verification_protocol_core_phase_1_gate`

## Scope

`src/shared/callVerificationProtocolCore.ts` is the backend-compiled shared reference for:

- DTLS-SRTP SHA-256 fingerprint extraction from SDP;
- canonical fingerprint normalization and display formatting;
- `phantom-sas-v1` call SAS material serialization;
- order-independent call SAS computation;
- SAS code normalization.

The shared core must match:

- `tests/fixtures/protocol-vectors.v1.json` `callSas` vectors;
- current Mini App behavior in `mini-app/src/webrtc.ts`;
- `docs/PROTOCOL.md` Call SAS rules.

## Non-Goals

This Phase 1 guard must not add:

- `RTCPeerConnection` usage or WebRTC runtime behavior;
- media capture, playback, or device access;
- WebSocket signaling behavior;
- TURN credential behavior;
- auth or Telegram init data handling;
- token-bootstrap behavior;
- lifecycle mutation;
- networking;
- persistent storage.

## Required Check

Run after backend build:

```bash
npm run check:shared-call-verification-protocol-core
```

The check imports `dist/shared/callVerificationProtocolCore.js`, compares DTLS fingerprint parsing and SAS computation against deterministic protocol vectors, scans the shared core for forbidden auth/network/runtime/media/token markers, and confirms the preflight is visible in `package.json`, `scripts/verify.js`, GitHub Actions, and `scripts/deploy.sh`.

## Phase Boundary

This guard extends Phase 1 from `docs/SECURITY_ROADMAP.md`. It is allowed to stabilize public call-verification metadata and deterministic SAS computation. It is not allowed to change WebRTC negotiation, media handling, TURN behavior, WebSocket signaling, auth, token issuance, or public route handling.
