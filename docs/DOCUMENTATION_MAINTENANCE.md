# Documentation Maintenance

This document explains why Phantom has many documentation files and how to keep them useful. The short answer: not every document is meant to be read linearly. Some files are functional contract artifacts used by tests and deploy-time guards.

## Document Categories

| Category | Files | Purpose | Cleanup Rule |
| --- | --- | --- | --- |
| Entry points | `README.md`, `AGENTS.md` | Fast orientation for humans and agents. | Keep short; link to canonical docs instead of duplicating inventories. |
| Core product docs | `PROJECT_OVERVIEW.md`, `ARCHITECTURE.md`, `IMPLEMENTATION_STATUS.md`, `SECURITY_MODEL.md`, `PROTOCOL.md`, `CROSS_PLATFORM_PLAN.md`, `DEVICE_LIFECYCLE.md` | Explain product shape, architecture, security, protocol, and roadmap. | Keep readable and update when behavior changes. |
| Operations docs | `OPERATIONS_RUNBOOK.md`, `SECRET_ROTATION.md` | Deployment, VPS hardening, smoke checks, log retention, and secret rotation. | Keep exact; several guard checks rely on operational markers. |
| Machine-checked contracts | `SHARED_IDENTITY_PROTOCOL_CORE.md`, `SHARED_CONTACT_WARNING_PROTOCOL_CORE.md`, `SHARED_DEVICE_LIFECYCLE_PROTOCOL_CORE.md`, `SHARED_MESSAGE_ENVELOPE_PROTOCOL_CORE.md`, `SHARED_CALL_VERIFICATION_PROTOCOL_CORE.md`, `SHARED_PROTOCOL_CONFORMANCE.md`, `NATIVE_TOKEN_BOOTSTRAP_*.md`, platform secure-storage/local-auth contracts, lifecycle API docs | Contract text for shared protocol and native lifecycle/token-bootstrap gates. Some scripts read these docs and require marker text. | Do not delete, merge, or heavily rewrite without updating source, fixture, tests, check script, CI, deploy wiring, and `docs/INDEX.md`. |
| Fixtures | `tests/fixtures/*.json` | Canonical deterministic data for protocol, lifecycle, token-bootstrap, and native-client gates. | Treat as source-of-truth snapshots; update through tests and generator helpers. |
| Work logs | `WORK_LOG_*.md` | Audit trail of completed work and verification evidence. | Append concise entries; do not use as a primary spec. |

## Why So Many Native Token-Bootstrap Docs Exist

The token-bootstrap/native-client chain is intentionally split into small gates because enabling lifecycle token issuance is high risk. Each gate proves one narrow property, such as secure storage, local confirmation, disabled public mount state, diagnostic redaction, or payload retention safety.

This is functional for security:

- a future Android/iOS/desktop implementation must pass the same contracts before runtime issuance can be enabled;
- deploy scripts can fail closed when a required contract, fixture, source marker, CI marker, or operations marker is missing;
- reviewers can inspect one small invariant at a time instead of trusting a broad "native client ready" claim.

The cost is document volume. The maintenance rule is to keep the checked contract docs small and marker-focused, while keeping `README.md` and `AGENTS.md` concise.

## Safe Cleanup Policy

Before removing or merging any doc:

1. Search for direct references in `scripts/`, `src/`, `tests/`, `.github/workflows/verify.yml`, and `package.json`.
2. If the doc appears as `contract_document_source`, `operations_runbook_source`, `required_*_markers`, or a fixture requirement, treat it as functional.
3. Move repeated prose into the owning contract or `docs/INDEX.md`, not into `README.md` or `AGENTS.md`.
4. Run the affected named `npm run check:*` command.
5. Run `npm run verify` before deployment or before deleting any machine-checked contract.

## Adding A New Guarded Contract

When adding a new native lifecycle/token-bootstrap guard:

1. Add or update the source service with explicit required markers.
2. Add the canonical fixture under `tests/fixtures/`.
3. Add focused tests.
4. Add a deploy-time `scripts/check-*.js` preflight.
5. Wire the preflight into `package.json`, `scripts/verify.js`, `.github/workflows/verify.yml`, and `scripts/deploy.sh`.
6. Add one contract doc under `docs/`.
7. Add one-line references in `docs/INDEX.md`, `docs/IMPLEMENTATION_STATUS.md`, and the current work log.
8. Add high-level documentation only when the product, security model, protocol, operations, or cross-platform plan actually changes.

## Current Rationalization

As of this pass, `README.md` and `AGENTS.md` are intentionally concise entry points. Detailed inventories belong in `docs/INDEX.md`, and machine-checked native/token-bootstrap docs remain separate until the guard scripts are moved to a structured manifest or another source of truth.

## Consolidation Decisions

- `PROTOCOL.md` should keep protocol shapes, public behavior, crypto rules, storage mapping, WebRTC behavior, and security invariants. It must not duplicate every native token-bootstrap guard paragraph when the same detail already lives in checked contract docs.
- `OPERATIONS_RUNBOOK.md` is intentionally long because many deploy-time checks read it through `operations_runbook_source`; do not compress token-bootstrap operation sections unless the corresponding check scripts are updated and verified.
- `WORK_LOG_*.md` files are evidence logs, not primary specs. They may be long and should remain append-only except for typo-level cleanup.
- `NATIVE_TOKEN_BOOTSTRAP_*.md` files are small contract artifacts. Their count is high because the token-bootstrap enablement path is split into fail-closed gates.
- Future documentation cleanup should prefer replacing repeated prose in overview docs with links to checked contract docs, then proving the change with the relevant `npm run check:*` command and `npm run verify`.

Second pass: DEVICE_LIFECYCLE.md, SECURITY_MODEL.md, IMPLEMENTATION_STATUS.md, CROSS_PLATFORM_PLAN.md, and SECURITY_ROADMAP.md were compacted into readable summaries. The detailed native-token-bootstrap gate chain remains in the checked contract docs and scripts, not duplicated line-by-line in every overview file.
