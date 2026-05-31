# Shared Protocol Conformance

This document is the Phase 1 aggregate guard for shared protocol vector conformance.

Marker: `shared_protocol_conformance_phase_1_gate`

## Scope

`scripts/check-shared-protocol-conformance.js` is the backend-compiled aggregate reference check for the Phase 1 shared protocol core set:

- `src/shared/identityProtocolCore.ts`;
- `src/shared/contactWarningProtocolCore.ts`;
- `src/shared/deviceLifecycleProtocolCore.ts`;
- `src/shared/messageEnvelopeProtocolCore.ts`;
- `src/shared/callVerificationProtocolCore.ts`.

The gate imports the compiled `dist/shared/*ProtocolCore.js` modules after backend build and checks them together against `tests/fixtures/protocol-vectors.v1.json`.

## Required Coverage

The conformance gate must keep these shared primitives aligned with deterministic vectors:

- identity safety-number material, safety-number display, and `phantom-idv1:` QR payloads;
- lifecycle `contact_warning` response consumption and UI model derivation;
- device lifecycle link/revoke payloads, signing material, signed envelopes, and signature parsing;
- message plaintext envelopes plus message/attachment AAD with sender-key epoch binding;
- DTLS fingerprint extraction and `phantom-sas-v1` call SAS computation.

## Non-Goals

This aggregate gate must not add:

- runtime auth behavior;
- lifecycle token issuance or rotation;
- token-bootstrap route exposure;
- lifecycle mutation;
- WebRTC runtime behavior;
- media capture;
- network clients;
- storage writes;
- platform-specific native UI behavior.

## Required Check

Run after backend build:

```bash
npm run check:shared-protocol-conformance
```

The check must run after all individual shared protocol core checks in `scripts/verify.js`, GitHub Actions, and `scripts/deploy.sh`.
