# Desktop Secure Storage And Local Auth Contract

This document defines the desktop storage and local-confirmation adapter requirements for lifecycle token bootstrap on Windows, macOS, and Linux.

Current status: implemented as a test-backed contract and fixture set in `src/services/deviceLifecycleDesktopSecureStorageLocalAuthContract.ts`. It does not mount a public endpoint, does not create a desktop app, and does not issue tokens.

## Scope

This contract is the desktop-specific layer under `docs/NATIVE_TOKEN_BOOTSTRAP_CONTRACT.md`.

It defines how a desktop client must store and use:

- `lifecycle_auth_token`;
- `signing_private_key`;
- `device_private_key`.

It also defines when a desktop client may use those private keys:

- `signing_private_key` may sign a token-bootstrap envelope only after fresh local user presence;
- `device_private_key` may decrypt linked-device token delivery only after fresh local user presence;
- both operations must bind the server challenge and visible action/account/requester/target context.

## Required Desktop Baseline

The adapter must declare:

- platform: `desktop`;
- support for Windows, macOS, and Linux;
- Windows Credential Manager for lifecycle tokens;
- Windows DPAPI/CNG non-exportable key storage when available for private keys;
- macOS Keychain for lifecycle tokens;
- macOS Secure Enclave when available for private keys;
- Linux Secret Service/libsecret for lifecycle secrets;
- no plaintext filesystem fallback;
- current OS user scoping;
- no auto-unlock without a local user session.

## Secret Storage

Expected storage backends:

- Windows lifecycle token: `windows-credential-manager`;
- Windows private keys: `windows-dpapi-cng-nonexportable-key`;
- macOS lifecycle token: `macos-keychain`;
- macOS private keys: `macos-secure-enclave-when-available`;
- Linux lifecycle token and private keys: `linux-secret-service-libsecret`.

All secret classes on every desktop OS must:

- use scoped Phantom desktop labels;
- never be plaintext at rest;
- never be exportable from app storage;
- never sync through cloud storage;
- be excluded from filesystem/system backups;
- never be logged in plaintext;
- be scoped to the current OS user;
- require an unlocked local user session;
- require local confirmation before use.

## Backup, Sync, And Telemetry

The desktop adapter must ensure:

- cloud sync is not allowed for lifecycle secrets;
- roaming profile sync is not allowed for lifecycle secrets;
- filesystem backup is not allowed for lifecycle secrets;
- logs never include lifecycle tokens, private keys, challenge nonces, signed envelopes, or decrypted token payloads;
- crash reports do not contain secret material;
- clipboard export of lifecycle auth tokens and private keys is forbidden;
- debug export of lifecycle auth tokens and private keys is forbidden.

## Token-Bootstrap Signing

The `token_bootstrap_signing` operation must exist for Windows, macOS, and Linux.

Required local confirmation prompts:

- Windows: `WindowsHelloOrCredentialUI`;
- macOS: `LocalAuthentication`;
- Linux: `PolkitOrExplicitConfirm`.

The operation must:

- use `signing_private_key`;
- require local user presence before private-key use;
- require per-use authentication or explicit local confirmation;
- use a zero-second auth reuse window;
- require an unlocked local user session;
- bind the server challenge;
- show action, account, requester device, and target device context before approval;
- include a confirmation nonce in the prompt or confirmation context;
- sign only after local confirmation succeeds.

Windows and macOS signing should produce `native-local-auth`; Linux may produce `explicit-confirm` when native biometric/passkey local auth is unavailable, but the confirmation must still be local, visible, fresh, and challenge-bound.

## Linked-Device Token Decrypt

The `linked_device_token_decrypt` operation must exist for Windows, macOS, and Linux.

The operation must:

- use `device_private_key`;
- require local user presence before private-key use;
- require per-use authentication or explicit local confirmation;
- use a zero-second auth reuse window;
- require an unlocked local user session;
- bind the server challenge;
- show action, account, requester device, and target device context before decrypt;
- decrypt only after local confirmation succeeds;
- validate delivery context before storing the token;
- store the recovered lifecycle token only in OS secure storage.

The requester device must still never see a linked-device plaintext lifecycle token.

## Fixtures

Versioned desktop fixtures live in:

```text
tests/fixtures/desktop-secure-storage-local-auth-adapter.v1.json
```

The fixture file contains:

- one ready desktop secure-storage/local-auth declaration covering Windows, macOS, and Linux;
- a plaintext Windows token storage rejection case;
- an exportable private-key rejection case;
- a silent Windows token-bootstrap signing rejection case;
- a Linux linked-device decrypt-without-context-validation rejection case;
- an unsupported platform/policy rejection case;
- expected typed issue statuses for each negative case.

The fixture file must stay byte-for-byte canonical with:

```text
createDeviceLifecycleDesktopSecureStorageLocalAuthFixtureSet()
```

Tests live in:

```text
tests/device-lifecycle-desktop-secure-storage-local-auth-contract.test.ts
```

## Public Mount Gate

Token-bootstrap token issuance must remain disabled until the desktop client:

- passes `tests/fixtures/native-token-bootstrap-client-contract.v1.json`;
- passes `tests/fixtures/desktop-secure-storage-local-auth-adapter.v1.json`;
- passes `tests/fixtures/native-token-bootstrap-cross-platform-gate.v1.json`;
- has implementation tests for Windows Credential Manager and DPAPI/CNG behavior;
- has implementation tests for macOS Keychain and Secure Enclave behavior where available;
- has implementation tests for Linux Secret Service/libsecret behavior;
- has implementation tests proving lifecycle signing and linked-device decrypt require fresh local user presence at key-use time;
- has backup, sync, logging, crash-report, clipboard, and debug-export checks for secret material.
