# Vendored shared core

These files are **byte-identical copies** of the repo-root `src/shared/*` client
chain, vendored here so `apps/mobile` is self-contained and uploadable to EAS
(no `file:../..` dependency, no Metro `watchFolders` reaching the repo root).

Vendored set (the client transitive closure — all free of Node builtins):

- `apiClient.ts`, `wsClient.ts` — DI'd REST/WS transport (no imports)
- `nativeAuthMessage.ts` — pure signing-message builder (no imports)
- `phantomCrypto.ts` — noble ECDH/HKDF/AES-GCM/ECDSA/Padmé (`@noble/*` only)
- `authManager.ts` — keygen → challenge → sign → register/login → persist
- `sessionCrypto.ts` — group sender-key manager
- `messageEnvelopeProtocolCore.ts` — message plaintext + ciphertext-AAD wire format
- `contactWarningProtocolCore.ts` — **adapted** (not a pure copy): the `IDENTITY_SAFE_ID_PATTERN` import is inlined and a type-only cast added so it's native-clean; re-sync by hand, not the loop below

## Source of truth + sync rule

The **repo-root `src/shared/*`** copies are the source of truth — they are what
the 35 protocol/crypto tests validate against `tests/fixtures/protocol-vectors.v1.json`.
These vendored copies MUST stay byte-identical, or the native wire format will
silently drift from the Mini App.

To re-sync after editing the root copies:

```sh
# from repo root
for f in apiClient wsClient authManager sessionCrypto phantomCrypto nativeAuthMessage messageEnvelopeProtocolCore; do
  cp -f "src/shared/$f.ts" "apps/mobile/src/shared/$f.ts"
done
```

The Node-builtin / `src/services`-reaching cores (`identityProtocolCore`,
`callVerificationProtocolCore`, `deviceLifecycleProtocolCore`,
`contactWarningProtocolCore`) are intentionally **not** vendored — they are not
part of the client chain and would break the Metro bundle.
