# Shared Device Lifecycle Protocol Core

This document is the Phase 1 guard for shared device lifecycle signing metadata.

Marker: `shared_device_lifecycle_protocol_core_phase_1_gate`

## Scope

`src/shared/deviceLifecycleProtocolCore.ts` is the backend-compiled shared reference for:

- canonical `device-link-approval` payload creation and parsing;
- canonical `device-revoke` payload creation and parsing;
- `device-lifecycle-signing-material` serialization;
- `device-lifecycle-signature` envelope creation, serialization, parsing, and public-key signature verification.

The shared core must match:

- `tests/fixtures/protocol-vectors.v1.json` device lifecycle vectors;
- current Mini App behavior in `mini-app/src/deviceLifecycle.ts`;
- backend validation in `src/services/deviceLifecycleEventValidation.ts`.

## Non-Goals

This Phase 1 guard must not add:

- signing operations or closed-key handling;
- lifecycle event intake or append-only storage;
- ownership checks;
- app-owned lifecycle auth;
- token-bootstrap challenge, submit, issue, or rotate behavior;
- server lifecycle mutation;
- WebSocket fanout;
- public route mounting;
- networking;
- persistent storage;
- Telegram auth consumption.

## Required Check

Run after backend build:

```bash
npm run check:shared-device-lifecycle-protocol-core
```

The check imports `dist/shared/deviceLifecycleProtocolCore.js`, compares canonical payloads, signing material, signed envelopes, signature verification, and rejection behavior against deterministic protocol vectors and backend validation, scans the shared core for forbidden auth/network/token/runtime markers, and confirms the preflight is visible in `package.json`, `scripts/verify.js`, GitHub Actions, and `scripts/deploy.sh`.

## Phase Boundary

This guard extends Phase 1 from `docs/SECURITY_ROADMAP.md`. It is allowed to stabilize public device lifecycle signing metadata. It is not allowed to enable runtime token issuance, public native lifecycle routes, lifecycle event intake, ownership trust, WebSocket fanout, or server-side mutation.
