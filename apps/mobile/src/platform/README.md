# Native device layer — wiring the verified shared core

This folder + `src/state/phantom.ts` + `app/connect.tsx` connect the
fully-tested shared core (`src/shared/*` at the repo root, aliased `@shared/*`)
to the device. The shared core (crypto, transport, auth orchestration) is
covered by 35 Node tests; the glue here is type-checked but **needs a device
build to validate at runtime** (network + OS keystore + native RNG).

## What's wired
- `platform/secureStore.ts` — `SecureKvStore` backed by `expo-secure-store`
  (iOS Keychain / Android Keystore). Holds the device token + private keys.
- `platform/cryptoPolyfill.ts` — installs `globalThis.crypto.getRandomValues`
  (required by `@noble`). Import once at app start.
- `state/phantom.ts` — singletons `api`, `ws`, `auth` + `connect()` helper.
- `app/connect.tsx` — first real screen: create identity → register/login →
  authenticated WebSocket.

## Required before a device build
The repo root has `@noble/*` installed (for the test suite). For the app bundle,
install the runtime deps **into apps/mobile** (the `react-native-get-random-values`
native module must autolink here; `@noble/*` must resolve for Metro):

```bash
npm --prefix apps/mobile install @noble/curves @noble/hashes @noble/ciphers react-native-get-random-values
```

(`expo-secure-store` is already a dependency.) A `declare module` shim in
`modules.d.ts` keeps `tsc` green before that install; remove it once installed.

## Configure the backend endpoint
Native has no same-origin, so set the absolute base (Metro inlines `EXPO_PUBLIC_*`):

```bash
# apps/mobile/.env (or EAS env)
EXPO_PUBLIC_API_BASE=http://10.0.2.2:3001     # Android emulator → host
# EXPO_PUBLIC_API_BASE=http://localhost:3001  # iOS simulator
# EXPO_PUBLIC_API_BASE=http://<LAN-IP>:3001   # physical device
# EXPO_PUBLIC_WS_URL is derived from API_BASE unless overridden
```

Run the backend with the native auth routes (`npm start` at repo root; needs
Postgres + Redis). The schema migration makes `users.tg_id` nullable.

## Build + run (NOT Expo Go — needs native modules)
```bash
# EAS dev client (requires EAS account/approval per repo gates):
eas build -p android --profile development
# or local prebuild + run:
npx expo run:android   # / run:ios
```
Then open the `connect` route (deep link `phantom://connect`, or via the dev
menu / set it as the initial route while testing). Tap **Create identity &
connect**: it generates account/device/signing keypairs, registers against
`/api/native/auth/*`, persists the token in the keystore, and authenticates the
WebSocket → status shows **Online**.

For the production app, import `./cryptoPolyfill` at the top of
`app/_layout.tsx` so the RNG is ready before any screen.
