# Native Mobile Expo Go Smoke Checklist

Marker: `native-mobile-expo-go-smoke-checklist`

This checklist is the manual Expo Go preview pass for the current Android/iOS
bridge shell. It validates product flow and layout only. It must not be used as
evidence that native registration, token issuance, message transport,
attachment upload, or call transport is enabled.

## Preflight

Run these checks before opening Expo Go:

```text
npm --prefix apps/mobile run typecheck
npm run build
npm run check:native-mobile-expo-scaffold-contract
```

The installed Expo Go app must be compatible with SDK 54. The mobile scaffold
contract pins the SDK 54 dependency set; if Expo Go reports an SDK mismatch,
fix the project pins and rerun the contract check before phone testing.

Then start the preview from `apps/mobile`:

```text
npm run start:expo-go
```

Open `/smoke-checklist` from the root screen and use it as the in-app companion
for the route checks below. The in-app checklist is local-only, includes Root,
Diagnostics, Identity, Contacts, Contact Detail, Session, Security, and
Onboarding cards, and must keep network, token issuance, message transport,
call transport, and production readiness disabled. Load Phone Smoke Evidence
inside the route before the manual pass. Evidence rows are volatile in-memory
only: they may track route opened, blocked gates confirmed, and visual pass,
but they must not persist, export diagnostics, capture screenshots, upload
results, expose raw identifiers, access private-key material, or enable native
registration. The same route shows a Dev Client Gate derived from this evidence;
it may become ready for development-client planning only after all route rows
are visually passed and all blocked gates are confirmed. It still must not start
development builds, execute native code, enable media capture, issue tokens, or
enable network access. `apps/mobile/eas.json` may declare the future EAS
development profile, and the Android build preflight may prepare
`expo-dev-client` as the reviewed dependency boundary. The mobile package must
not add `eas build` scripts or `expo start --dev-client` scripts during this
Expo Go smoke phase.

## Route Pass

1. Root
   Confirm the product-first Phantom messenger home appears first: PHANTOM top
   bar, secure-session and Contacts actions, Active Sessions, Quick Actions
   for Session, Contacts, Identity, and Onboarding, plus Security and Developer
   diagnostics links near the bottom. Confirm raw runtime gates do not dominate
   the home screen, and network, native registration, token issuance,
   message/call transport, and production readiness remain closed.

2. Diagnostics
   Open Diagnostics from the root screen. Load First-Run Review. Confirm raw
   runtime gates, First-Run Path, App Areas, and Smoke Checklist links remain
   visible there instead of dominating the product home. Reviewed rows still
   keep Session blocked, and network, native registration, token issuance,
   message/call transport, and production readiness remain false.

3. Identity
   Prepare Device Profile, then mark device label, local device ref, public
   identity preview, and verification preview. Confirm key generation, private
   key material, token issuance, registration, network access, and production
   readiness remain blocked/off. Confirm the screen opens with a local device
   profile card and compact first-run controls, not a tall raw-boolean debug
   panel.

4. Contacts
   Load Local Preview. Select verified, verified-required, and warning contacts.
   Confirm the first usable surface is a Mini App style contact list with
   avatar initials, unread counts, compact blockers, and obvious Verify/Warn
   actions. Confirm Contacts Flow and Safety Gates stay below the product list,
   then bind local detail and session refs. Confirm server ids remain hidden,
   trust mutation is false, session intent dispatch is false, REST/WebSocket
   transport is false, and network access is false.

5. Contact Detail
   Prepare Navigation Flow and bind a detail contact ref. Review safety-number,
   QR, warning seen, and warning review states. Confirm Verification Flow stays
   above detailed readiness data, the first card shows the contact and compact
   verification actions, warning seen does not resolve trust, local review does
   not mutate server lifecycle state, and no raw identifiers become visible.

6. Session
   Review the Mini App parity setup controls for session type, TTL,
   participant count, and verified-required mode. Prepare Create Intent or
   Prepare Join Intent, then confirm the displayed Mini App API shape preview
   contains a create payload with type, ttl_sec, max_participants, and
   security_mode while dispatch remains blocked. Confirm Local Session UI.
   Confirm the Overview surface shows Session Flow first, Session Gates remain
   compact, and Lifecycle Readiness plus Intent Contract remain visible below.
   Switch to Chat and confirm the first view is Mini App style participant header,
   identity send-blocker surface, lifecycle security warning panel, message
   bubbles, E2E status, and composer before technical fields. Open verification
   preview and mark local review gates, then confirm safety-number/QR/trust
   gate planning appears while trust writes, warning resolution, network, and
   transport remain false. Tap warning actions in the lifecycle panel and
   confirm rows become seen/local-review-only while trust writes, warning
   resolution, server lifecycle mutation, network access, and message transport
   remain false. Stage a
   local draft and confirm Message plaintext envelope plus Message ciphertext
   AAD previews appear, a local chat row is added to the timeline, and plaintext
   persistence plus transport remain false.
   Show Peer Typing, then Stage Peer Message, and confirm the typing indicator
   and incoming peer message row appear while WebSocket, presence sync, delivery,
   persistence, and transport remain false.
   Prepare file, image, or voice attachment placeholders and confirm the
   attachment ciphertext AAD, upload path, and upload payload preview appear
   while a local attachment row appears in the timeline and file access,
   microphone capture, upload, persistence, and transport remain false. Switch
   to Call and confirm the first view is a call tile plus
   compact control row before readiness fields; prepare local call placeholders.
   Confirm all send, attachment, media, TURN, SDP, ICE, call, REST/WebSocket,
   invite, dispatch, network, and server mutation gates remain disabled.

7. Security
   Run the SecureStore probe with non-secret preview data, prepare storage
   readiness, prepare Dev Client Readiness, and review Security Center
   blockers. Confirm Security Flow stays above detailed posture data, the first
   card shows compact security-center actions, lifecycle tokens are absent,
   private keys are inaccessible, diagnostics stay redacted/local, development
   client build start remains false, native code execution remains false, media
   capture remains false, and native registration, token-bootstrap, network
   access, and production readiness remain false. Load Native Proof Checklist
   and confirm it only plans proof rows; it must not start dependency
   installation from the app UI, enable EAS build scripts, enable dev-client start scripts, start native
   builds, execute native code, enable network, or start media capture.
   Load Native Proof Platform Matrix and confirm Android/iOS proof rows stay
   local planning rows for secure storage, local auth, media permissions, and
   protocol boundary. Confirm the detailed evidence points for Keystore,
   Keychain, BiometricPrompt, LocalAuthentication, camera/microphone permission
   prompts, no-plaintext regression, and shared protocol vector device-runner
   planning stay visible as local rows only. Confirm it does not start
   dependency installation from the app UI, enable EAS/dev-client scripts, start native builds,
   execute native code, open permission prompts, show local-auth prompts, write
   storage secrets, persist evidence, export diagnostics, enable native
   registration, issue tokens, expose private-key material, enable network
   access, start media capture, or mark production ready.
   Confirm Native Proof Review Gate stays derived from the checklist and
   Android/iOS evidence plus secure-storage proof, local-auth proof, media
   permission proof, and protocol vector runner coverage: it may report planning
   readiness after every local row, storage proof row, local-auth proof row,
   media permission proof row, and vector runner group is planned, but
   development-client build start remains disabled. Load Native Protocol Vector
   Runner and confirm
   Android/iOS coverage is pinned to the canonical protocol groups while
   Kotlin/Swift harness execution, fixture reads, network, auth refresh, tokens,
   private material, plaintext sends, diagnostics export, and production
   mutation remain disabled. Load Native Secure Storage Proof and confirm
   Android Keystore/iOS Keychain rows are tied to the checked contract fixtures
   while native storage adapter invocation, platform storage access, canary
   writes, secret writes, lifecycle token storage, private-key generation,
   local-auth prompts, evidence persistence, diagnostics export, network,
   plaintext at rest, backup/sync, token issuance, and production readiness
   remain disabled. Load Native Local Auth Proof and confirm Android
   BiometricPrompt/iOS LocalAuthentication rows are tied to the checked contract
   fixtures while native prompts, native local-auth runtime invocation, signing,
   linked-device decrypt, private-key access, result persistence, diagnostics
   export, network, token bootstrap, token issuance, background or remote
   triggers, and production readiness remain disabled. Load Native Media
   Permission Proof and confirm Android/iOS camera and microphone rows are tied
   to the checked call-verification surfaces while permission prompts, camera
   capture, microphone capture, local media streams, WebRTC peer connections,
   TURN fetch, SDP exchange, ICE exchange, call transport, diagnostics export,
   network, auth refresh, token issuance, plaintext sends, and production
   readiness remain disabled.

8. Onboarding
   Confirm Secure Storage, Confirm Local Presence, and Prepare Public Intent.
   Confirm Onboarding Flow stays above detailed confirmation and registration
   intent data, the first card shows the current setup step with a compact
   primary action, system biometric prompt stays false, signing stays false,
   request dispatch stays false, token issuance stays false, Telegram auth
   stays false, server mutation stays false, network access stays false, and
   the flow stops at blocked-until-enablement.

## Pass Criteria

- No route crashes, overflows, or loses its primary actions during normal phone
  scrolling.
- The root route reads as a Mini App style product home, not as a debug table.
- Contacts and Session keep product surfaces first, with diagnostics and safety
  gates below them.
- Diagnostics presents route cards as obvious tap targets with a visible Open
  affordance, not as passive text.
- The Session overview is readable without treating the whole app as a debug
  table.
- The in-app Smoke Checklist route is reachable from the root screen and every
  route card opens the matching local preview screen with blocked-gate chips
  visible before testers leave the checklist.
- Phone Smoke Evidence can be loaded, route-opened, blocked-gate confirmed,
  and visually passed without persistent writes, export, screenshots, raw
  identifiers, private-key access, network access, token issuance, native
  registration, or production readiness.
- Dev Client Gate remains pending until every Phone Smoke Evidence row is
  visually passed after blocked-gate confirmation; when ready, it allows
  planning evidence only and still keeps build start, native code execution,
  network, token issuance, media capture, and production readiness disabled.
- The EAS development profile plan is present for later native proof work, and
  the Android development build preflight may prepare only the reviewed
  `expo-dev-client` dependency boundary. No EAS build script or dev-client
  start script is enabled from the preview package.
- Native Proof Checklist can be loaded and planned locally without installing
  dev-client dependencies, enabling EAS/dev-client scripts, starting native
  builds, executing native code, enabling native registration, issuing tokens,
  exposing private-key material, enabling network access, starting media
  capture, or marking production ready.
- Native Proof Platform Matrix can be loaded and planned locally for Android
  and iOS without installing dev-client dependencies, enabling EAS/dev-client
  scripts, starting native builds, executing native code, opening permission
  prompts, showing local-auth prompts, writing storage secrets, persisting
  evidence, exporting diagnostics, enabling native registration, issuing tokens,
  exposing private-key material, enabling network access, starting media
  capture, or marking production ready.
- Native Protocol Vector Runner can be loaded and planned locally for Android
  and iOS against the canonical protocol-vector groups without invoking native
  harnesses, reading fixture files from the device, persisting evidence,
  exporting diagnostics, enabling network access, refreshing auth, issuing
  tokens, accessing private material, sending plaintext messages or
  attachments, or performing production mutation.
- Native Secure Storage Proof can be loaded and planned locally for Android
  Keystore and iOS Keychain/Secure Enclave evidence without invoking native
  storage adapters, executing Kotlin/Swift source, accessing platform secure
  storage, writing non-secret canaries, writing secrets, storing lifecycle
  tokens, generating private keys, showing local-auth prompts, persisting
  evidence, exporting diagnostics, enabling network access, allowing plaintext
  at rest, allowing cloud backup/sync, issuing tokens, or marking production
  ready.
- Native Local Auth Proof can be loaded and planned locally for Android
  BiometricPrompt and iOS LocalAuthentication evidence without showing native
  prompts, invoking native local-auth runtime, executing Kotlin/Swift source,
  signing, decrypting linked-device material, accessing private-key material,
  persisting local-auth results, persisting evidence, exporting diagnostics,
  enabling network access, enabling token bootstrap, issuing tokens, allowing
  background or remote triggers, or marking production ready.
- Native Media Permission Proof can be loaded and planned locally for
  Android/iOS camera and microphone permission evidence without showing native
  permission prompts, starting camera or microphone capture, creating local
  media streams, creating WebRTC peer connections, enabling call transport,
  fetching TURN credentials, exchanging SDP or ICE, executing native source,
  persisting evidence, exporting diagnostics, enabling network access,
  refreshing auth, issuing tokens, accessing private-key material, sending
  plaintext messages or attachments, or marking production ready.
- Native Proof Review Gate may become planning-ready only after the checklist,
  all Android/iOS evidence rows, all Android/iOS secure-storage proof rows, all
  Android/iOS local-auth proof rows, all Android/iOS media permission proof
  rows, and all Android/iOS protocol-vector runner groups are planned; it must keep
  development-client build start, native code execution, native registration,
  token issuance, private-key access, permission prompts, local-auth prompts,
  storage secret writes, persistent evidence, diagnostics export, network
  access, media capture, and production readiness disabled.
- Native Dev Client Build Gate may become build-planning-ready only after the
  dev-client plan, Android/iOS development profiles, native probe plans, and
  Native Proof Review Gate are ready; it must keep app-side dependency install
  actions, EAS build scripts, dev-client start scripts, native build
  start, native code execution, native registration, token issuance,
  private-key access, permission prompts, local-auth prompts, storage secret
  writes, persistent evidence, diagnostics export, network access, media
  capture, and production readiness disabled.
- Native Dev Client EAS Build Plan may show Android/iOS development build
  command rows for local review only after the Native Dev Client Build Gate is
  planning-ready; it must keep command copy, command execution, package
  mutation, EAS build scripts, dev-client start scripts, local/cloud build
  execution, submit/install steps, native runtime, network access, token
  issuance, media capture, and production readiness disabled.
- Native Android Development Build Preflight may show the reviewed
  `expo-dev-client` dependency boundary and Android development APK command
  refs after the EAS build plan is planning-ready; it must keep EAS command
  execution, command copy, app-side package mutation, EAS build scripts,
  dev-client start scripts, local/cloud build execution, submit/install steps,
  dev-client launch, native runtime, network access, token issuance,
  private-key access, media capture, and production readiness disabled.
- Native Android development build readiness must pass locally before any
  external EAS build is approved. The readiness gate checks package pins,
  lockfile, Metro config, app identifiers, plugins, the Android development APK
  profile, and absence of EAS/prebuild/Gradle/ADB package scripts while still
  treating project binding and cloud upload/build as explicit operator actions.
- Native Android EAS upload hygiene must pass locally before any external EAS
  build is approved. The hygiene gate requires `.easignore` coverage for local
  dependency folders, Expo runtime state, env files, private keys, signing
  files, Firebase config, logs, generated native folders, and packaged mobile
  artifacts, then scans the mobile upload context for sensitive files.
- Native Dev Client Build Evidence Review may show display-only Android APK
  and iOS IPA metadata rows after the EAS build plan is planning-ready; it must
  keep artifact import, artifact path persistence, build-log import/upload,
  device install, dev-client launch, QR launch, native runtime, command
  execution, package mutation, network access, token issuance, media capture,
  and production readiness disabled.
- Native Dev Client Runtime Launch Readiness may show display-only installed
  build refs, Metro development-server URL refs, QR launch refs, and manual URL
  launch refs after build evidence review is ready; it must keep app install,
  Metro start, dev-client launch, QR/manual URL launch, native runtime, network
  access, message/call transport, token issuance, private-key access, media
  capture, persistent evidence, diagnostics export, and production readiness
  disabled.
- Native Dev Client Runtime Smoke Readiness may show display-only Android/iOS
  route smoke refs, blocker refs, and protocol-boundary refs after runtime
  launch readiness is ready; it must keep smoke execution, evidence
  persistence, screenshot capture, device-log reads, app install, Metro start,
  dev-client launch, native runtime, network access, message/call transport,
  token issuance, private-key access, media capture, and production readiness
  disabled.
- Native Dev Client Runtime Smoke Evidence Review may show display-only
  Android/iOS route-outcome refs, blocker-outcome refs, protocol-boundary
  outcome refs, and redaction refs after runtime smoke readiness is ready; it
  must keep evidence collection, evidence persistence, screenshot capture,
  device-log reads, crash-report reads, route/blocker/protocol outcome imports,
  app install, Metro start, dev-client launch, native runtime, network access,
  message/call transport, token issuance, private-key access, media capture,
  diagnostics export, and production readiness disabled.
- Native Dev Client Runtime Smoke Enablement Gate may show display-only
  Android/iOS manual enablement refs for operator approval, fresh runtime-smoke
  evidence review, fresh `npm run verify`, fresh `npm audit --omit=dev`,
  deploy-artifact checks, rollback review, and no-production-target review after
  runtime smoke evidence review is ready; it must keep runtime smoke enablement,
  smoke execution, evidence collection, evidence persistence, app install, Metro
  start, dev-client launch, native runtime, network access, message/call
  transport, token issuance, private-key access, media capture, diagnostics
  export, and production readiness disabled.
- Every screen keeps blockers visible; no smoke action silently enables a
  runtime gate.
- No Telegram identity, server id, plaintext token, production secret, raw
  identifier, message plaintext, attachment plaintext, media capture, or network
  transport is introduced.
