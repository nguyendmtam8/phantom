# Phantom Live Tester Guide

Use this checklist when validating the current Telegram Mini App with two real users. Testers do not need browser console access.

## Before Testing

- Both users fully close and reopen the Telegram Mini App before starting.
- Both users use different Telegram accounts.
- Both users join the same fresh session link.
- If microphone or camera prompts appear, allow access.

## Session Smoke

1. User A creates a session and sends the invite link to User B.
2. User B joins the same session.
3. Confirm both users see the other participant as online.
4. Send one text message each way.
5. Send one voice message each way.
6. Send one image or small file each way.
7. Confirm the session status banner reaches `SESSION READY` or the Russian equivalent.
8. Wait until the timer changes once to confirm the session timer is live.

Expected result: messages and attachments appear on both devices, no plaintext or attachment metadata is sent outside the encrypted message path, and the composer stays disabled if E2E is not ready or the session has expired.

## Call Smoke

1. Both users tap join voice.
2. Confirm the call status reaches ready/connected.
3. User A mutes and unmutes microphone.
4. User B mutes and unmutes microphone.
5. User A enables camera.
6. User B enables camera.
7. User A disables camera while User B remains in the call.
8. User B disables camera while User A remains in the call.
9. Confirm the mic/camera/sound/leave buttons remain visible in every one-video and no-video state.
10. Confirm both users can leave the call.

Expected result: remote audio/video works, call controls remain visible, and reconnect/poor-network states are shown in the call panel instead of silently failing.

## Diagnostics

If support asks for diagnostics:

1. Tap the copy diagnostics button in the call controls.
2. Paste the copied JSON into the support chat.
3. Send reports from both users.

The report should show `connected`, `remoteAudio`, `remoteVideo` when video is enabled, and `latency_stats` with RTT, audio jitter, packet loss, video FPS, and connection type. The report must not include SDP, raw ICE candidates, Telegram auth payloads, tokens, private keys, or media.

## Failure Notes

- If one user does not see the other user, record which session link was used and whether the online status changed.
- If audio/video does not connect, send diagnostics from both clients.
- If camera cannot turn on, check Telegram/WebView camera permission and send the visible call status text.
- If only calls fail outside one local network, prioritize TURN/ICE relay checks.
