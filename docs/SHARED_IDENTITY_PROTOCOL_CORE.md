# Shared Identity Protocol Core

This document is the Phase 1 guard for shared identity/device protocol behavior.

Marker: `shared_identity_protocol_core_phase_1_gate`

## Scope

`src/shared/identityProtocolCore.ts` is the backend-compiled shared reference for:

- identity/device safety-number material;
- 60-digit safety-number derivation and display grouping;
- `phantom-idv1:` QR verification payload creation, canonical serialization, encoding, parsing, and QR-to-safety-number derivation.

The shared core must match:

- `tests/fixtures/protocol-vectors.v1.json`;
- current Mini App behavior in `mini-app/src/identity.ts` and `mini-app/src/identityQr.ts`;
- canonical native-friendly snake_case account/device party fields.

## Non-Goals

This Phase 1 guard must not add:

- app-owned login;
- token-bootstrap challenge, submit, issue, or rotate behavior;
- lifecycle auth token resolution;
- device lifecycle mutation;
- networking;
- persistent storage;
- Telegram auth consumption.

## Required Check

Run after backend build:

```bash
npm run check:shared-identity-protocol-core
```

The check imports `dist/shared/identityProtocolCore.js`, compares safety-number and QR outputs to the protocol vectors, verifies malformed and non-canonical QR rejection, scans the shared core for forbidden auth/network/runtime markers, and confirms the preflight is visible in `package.json`, `scripts/verify.js`, GitHub Actions, and `scripts/deploy.sh`.

## Phase Boundary

This guard starts Phase 1 from `docs/SECURITY_ROADMAP.md`. It is allowed to stabilize shared public-material protocol references. It is not allowed to enable runtime token issuance, public native lifecycle routes, or server-side trust mutation.
