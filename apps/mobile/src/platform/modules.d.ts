// Ambient shim so `tsc` resolves the runtime-only RNG polyfill without forcing
// it into the lockfile here. The package MUST be installed in apps/mobile
// before a device build (see src/platform/README.md) — it has native code and
// installs globalThis.crypto.getRandomValues, which @noble requires.
declare module "react-native-get-random-values";
