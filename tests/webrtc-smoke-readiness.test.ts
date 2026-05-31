import { readFileSync } from "node:fs";
import { test } from "node:test";
import assert from "node:assert/strict";

function read(relativePath: string): string {
  return readFileSync(new URL(`../${relativePath}`, import.meta.url), "utf8");
}

test("Mini App WebSocket queues signaling until Telegram auth completes", () => {
  const wsSource = read("mini-app/src/ws.ts");
  const diagnosticsSource = read("mini-app/src/webrtcDiagnostics.ts");

  assert.match(diagnosticsSource, /__PHANTOM_WEBRTC_SMOKE__/);
  assert.match(diagnosticsSource, /snapshot: \(\) => events\.slice\(\)/);
  assert.match(wsSource, /private pendingMessages: any\[\] = \[\];/);
  assert.match(wsSource, /const isAuthMessage = msg\?\.type === "auth";/);
  assert.match(wsSource, /this\.pendingMessages\.push\(msg\);/);
  assert.match(wsSource, /recordWebRtcSmokeEvent\("ws", "queued_before_auth"/);
  assert.match(wsSource, /recordWebRtcSmokeEvent\("ws", "session_error"/);
  assert.match(wsSource, /if \(type === "auth_ok"\)/);
  assert.match(wsSource, /this\.flushPendingMessages\(\);/);
});

test("Mini App exposes in-app WebRTC diagnostics for non-console users", () => {
  const diagnosticsSource = read("mini-app/src/webrtcDiagnostics.ts");
  const voiceRoomSource = read("mini-app/src/components/VoiceRoom.tsx");

  assert.match(diagnosticsSource, /export function createWebRtcSmokeReport/);
  assert.match(diagnosticsSource, /function hasVoicePeer/);
  assert.match(diagnosticsSource, /event\.event === "voice_joined"/);
  assert.match(diagnosticsSource, /remoteAudio: hasRemoteTrack\(snapshot, "audio"\)/);
  assert.match(diagnosticsSource, /remoteVideo: hasRemoteTrack\(snapshot, "video"\)/);
  assert.match(diagnosticsSource, /relayDelivered: hasRelayDelivered\(snapshot\)/);
  assert.match(diagnosticsSource, /relayDropped: hasRelayDropped\(snapshot\)/);
  assert.match(diagnosticsSource, /function latestLatencyStats/);
  assert.match(diagnosticsSource, /latency,/);
  assert.match(diagnosticsSource, /latestRttMs/);
  assert.match(diagnosticsSource, /verdict: "ready" \| "incomplete"/);
  assert.match(voiceRoomSource, /createWebRtcSmokeReport/);
  assert.match(voiceRoomSource, /navigator\.clipboard\?\.writeText/);
  assert.match(voiceRoomSource, /COPY CALL DIAGNOSTICS/);
  assert.match(voiceRoomSource, /voice-diagnostics-payload/);
});

test("Mini App WebRTC uses one deterministic first-offer initiator", () => {
  const webrtcSource = read("mini-app/src/webrtc.ts");

  assert.match(webrtcSource, /private shouldInitiateWith\(peerUserId: number\): boolean \{/);
  assert.match(webrtcSource, /return this\.myUserId > peerUserId;/);
  assert.match(webrtcSource, /const FALLBACK_OFFER_DELAY_MS = 2500;/);
  assert.match(webrtcSource, /const MAX_PENDING_ICE_PER_PEER = 50;/);
  assert.match(webrtcSource, /private pendingIceCandidates = new Map<number, RTCIceCandidateInit\[\]>\(\);/);
  assert.match(webrtcSource, /private scheduleOfferFallback\(userId: number, displayName: string\): void \{/);
  assert.match(webrtcSource, /private queueIceCandidate\(peerUserId: number, candidate: RTCIceCandidateInit\): void \{/);
  assert.match(webrtcSource, /private async flushPendingIce\(peerUserId: number, pc: RTCPeerConnection\): Promise<void> \{/);
  assert.match(webrtcSource, /recordWebRtcSmokeEvent\("voice", "queue_ice"/);
  assert.match(webrtcSource, /recordWebRtcSmokeEvent\("voice", "apply_queued_ice"/);
  assert.match(webrtcSource, /await this\.flushPendingIce\(msg\.from_user_id, pc\);/);
  assert.match(webrtcSource, /await this\.flushPendingIce\(msg\.from_user_id, peer\.pc\);/);
  assert.match(webrtcSource, /recordWebRtcSmokeEvent\("voice", "receiver_waiting_for_offer"/);
  assert.match(webrtcSource, /recordWebRtcSmokeEvent\("voice", "fallback_connect_initiator"/);
  assert.match(webrtcSource, /if \(this\.shouldInitiateWith\(p\.user_id\)\) \{/);
  assert.match(webrtcSource, /this\.connectToPeer\(p\.user_id, p\.display_name\);/);
  assert.match(webrtcSource, /this\.scheduleOfferFallback\(p\.user_id, p\.display_name\);/);
  assert.match(webrtcSource, /if \(this\.shouldInitiateWith\(msg\.user_id\)\) \{/);
  assert.match(webrtcSource, /this\.connectToPeer\(msg\.user_id, msg\.display_name\);/);
  assert.match(webrtcSource, /this\.scheduleOfferFallback\(msg\.user_id, msg\.display_name\);/);
  assert.match(webrtcSource, /ws\.on\("rtc_relay_status"/);
  assert.match(webrtcSource, /recordWebRtcSmokeEvent\("voice", "rtc_relay_status"/);
  assert.match(webrtcSource, /recordWebRtcSmokeEvent\("voice", "remote_track"/);
  assert.match(webrtcSource, /recordWebRtcSmokeEvent\("voice", "connection_state"/);
  assert.match(webrtcSource, /recordWebRtcSmokeEvent\("voice", "latency_stats"/);
  assert.match(webrtcSource, /audioJitterMs/);
  assert.match(webrtcSource, /videoFps/);
});

test("Mini App keeps voice controls visible when video layout collapses", () => {
  const stylesSource = read("mini-app/src/styles.css");
  const discordLayoutSource = read("mini-app/src/components/voice-layouts/DiscordLayout.tsx");
  const zoomLayoutSource = read("mini-app/src/components/voice-layouts/ZoomLayout.tsx");

  assert.match(stylesSource, /\.chat-container\s*\{[\s\S]*min-height: 0;[\s\S]*overflow: hidden;/);
  assert.match(stylesSource, /\.chat-messages\s*\{[\s\S]*min-height: 0;[\s\S]*overflow-y: auto;/);
  assert.match(stylesSource, /\.voice-room\s*\{[\s\S]*display: flex;[\s\S]*max-height: min\(56dvh, 520px\);/);
  assert.match(stylesSource, /\.voice-controls\s*\{[\s\S]*flex: 0 0 auto;/);
  assert.match(stylesSource, /\.voice-layout\s*\{[\s\S]*flex: 1 1 auto;[\s\S]*min-height: 0;[\s\S]*overflow: auto;/);
  assert.match(stylesSource, /\.voice-layout-compact-video \.voice-discord-tile/);
  assert.match(stylesSource, /max-height: min\(34dvh, 280px\);/);
  assert.match(discordLayoutSource, /voice-layout-compact-video/);
  assert.match(zoomLayoutSource, /voice-layout-compact-video/);
});

test("Mini App opens chat during calls as an overlay instead of pushing video controls", () => {
  const sessionViewSource = read("mini-app/src/components/SessionView.tsx");
  const voiceRoomSource = read("mini-app/src/components/VoiceRoom.tsx");
  const stylesSource = read("mini-app/src/styles.css");
  const enSource = read("mini-app/src/i18n/en.ts");
  const ruSource = read("mini-app/src/i18n/ru.ts");

  assert.match(sessionViewSource, /const \[callChatOpen, setCallChatOpen\]/);
  assert.match(sessionViewSource, /const \[callChatSeenCount, setCallChatSeenCount\]/);
  assert.match(sessionViewSource, /chat-container-call-mode/);
  assert.match(sessionViewSource, /<div className="call-stage">/);
  assert.match(sessionViewSource, /onOpenChat=\{\(\) => setCallChatOpen\(true\)\}/);
  assert.match(sessionViewSource, /call-chat-overlay/);
  assert.match(sessionViewSource, /call-chat-sheet/);
  assert.match(sessionViewSource, /\{!voiceActive && messagesPane\}/);
  assert.match(sessionViewSource, /\{!voiceActive && \(/);
  assert.match(voiceRoomSource, /onOpenChat\?: \(\) => void/);
  assert.match(voiceRoomSource, /IconChat/);
  assert.match(stylesSource, /\.chat-container-call-mode/);
  assert.match(stylesSource, /\.call-stage \.voice-room[\s\S]*max-height: none;/);
  assert.match(stylesSource, /\.call-chat-overlay/);
  assert.match(stylesSource, /\.call-chat-sheet/);
  assert.match(enSource, /"session\.open_call_chat"/);
  assert.match(ruSource, /"session\.open_call_chat"/);
});

test("Mini App exposes human call state guidance", () => {
  const voiceRoomSource = read("mini-app/src/components/VoiceRoom.tsx");
  const stylesSource = read("mini-app/src/styles.css");
  const enSource = read("mini-app/src/i18n/en.ts");
  const ruSource = read("mini-app/src/i18n/ru.ts");

  assert.match(voiceRoomSource, /const callNotice = \(\(\) => \{/);
  assert.match(voiceRoomSource, /voice\.notice\.waiting_peer/);
  assert.match(voiceRoomSource, /voice\.notice\.establishing_media/);
  assert.match(voiceRoomSource, /voice\.notice\.reconnecting/);
  assert.match(voiceRoomSource, /voice\.notice\.poor_network/);
  assert.match(voiceRoomSource, /voice\.camera_permission_error/);
  assert.match(voiceRoomSource, /className=\{`voice-call-notice \$\{callNotice\.tone\}`\}/);
  assert.match(stylesSource, /\.voice-call-notice/);
  assert.match(enSource, /"voice\.notice\.ready"/);
  assert.match(ruSource, /"voice\.notice\.ready"/);
});

test("Mini App exposes user-facing session state guidance", () => {
  const sessionViewSource = read("mini-app/src/components/SessionView.tsx");
  const stylesSource = read("mini-app/src/styles.css");
  const enSource = read("mini-app/src/i18n/en.ts");
  const ruSource = read("mini-app/src/i18n/ru.ts");

  assert.match(sessionViewSource, /const \[peerEverJoined, setPeerEverJoined\]/);
  assert.match(sessionViewSource, /const \[nowSec, setNowSec\]/);
  assert.match(sessionViewSource, /const sessionNotice = \(\(\) => \{/);
  assert.match(sessionViewSource, /session\.notice\.waiting_peer/);
  assert.match(sessionViewSource, /session\.notice\.peer_left/);
  assert.match(sessionViewSource, /session\.notice\.e2e_pending/);
  assert.match(sessionViewSource, /session\.notice\.expiring/);
  assert.match(sessionViewSource, /session\.notice\.expired/);
  assert.match(sessionViewSource, /className=\{`session-state-banner \$\{sessionNotice\.tone\}`\}/);
  assert.match(sessionViewSource, /disabled=\{!canUseComposer\}/);
  assert.match(stylesSource, /\.session-state-banner/);
  assert.match(enSource, /"session\.notice\.ready"/);
  assert.match(ruSource, /"session\.notice\.ready"/);
});

test("Mini App message and attachment send path remains E2E-only", () => {
  const sessionViewSource = read("mini-app/src/components/SessionView.tsx");

  assert.match(sessionViewSource, /if \(!cryptoRef\.current\.isReady\)/);
  assert.match(sessionViewSource, /setComposerError\(t\("session\.send_error_e2e"\)\)/);
  assert.match(sessionViewSource, /serializeMessageCiphertextAad\(\{/);
  assert.match(sessionViewSource, /cryptoRef\.current\.encryptBroadcast/);
  assert.match(sessionViewSource, /ws\.sendMessage\(sessionId, \{/);
  const sendPayload = sessionViewSource.slice(
    sessionViewSource.indexOf("ws.sendMessage(sessionId, {"),
    sessionViewSource.indexOf("});", sessionViewSource.indexOf("ws.sendMessage(sessionId, {")) + 3,
  );
  assert.doesNotMatch(sendPayload, /body:/);
  assert.match(sessionViewSource, /serializeAttachmentCiphertextAad\(\{/);
  assert.match(sessionViewSource, /cryptoRef\.current\.encryptBytesBroadcast\(bytes, attachmentAad\)/);
  assert.match(sessionViewSource, /api\.uploadAttachment\(sessionId, \{\s*id: attachmentId,\s*ciphertext: enc\.ciphertext,\s*iv: enc\.iv,\s*\}\)/);
  assert.match(sessionViewSource, /Meta travels inside the E2E-encrypted MessageBody only/);
  assert.match(sessionViewSource, /stripImageMetadata\(file, file\.type\)/);
});

test("session join and Telegram framing remain smoke-ready", () => {
  const sessionSource = read("src/services/sessionService.ts");
  const serverSource = read("src/api/server.ts");
  const wsServerSource = read("src/api/wsServer.ts");

  assert.match(sessionSource, /await redis\.watch\(key\);/);
  assert.match(sessionSource, /\.multi\(\)\s*\.set\(key, JSON\.stringify\(session\), "EX", ttl\)\s*\.sadd\(USER_SESSIONS_PREFIX \+ userId, sessionId\)\s*\.expire\(USER_SESSIONS_PREFIX \+ userId, ttl\)\s*\.exec\(\);/s);
  assert.match(serverSource, /frame-ancestors https:\/\/web\.telegram\.org https:\/\/\*\.telegram\.org 'self'/);
  assert.doesNotMatch(serverSource, /setHeader\("X-Frame-Options"/);
  assert.match(wsServerSource, /function clientHasSessionOrVoice/);
  assert.match(wsServerSource, /client\.sessionIds\.has\(sessionId\) \|\| client\.voiceSessionId === sessionId/);
  assert.match(wsServerSource, /function sendRtcRelayStatus/);
  assert.match(wsServerSource, /type: "rtc_relay_status"/);
  assert.match(wsServerSource, /"target_not_connected"/);
  assert.match(wsServerSource, /"target_not_in_session"/);
  assert.match(wsServerSource, /"candidate_dropped"/);
  assert.match(wsServerSource, /"invalid_sdp"/);
  assert.match(wsServerSource, /if \(clientHasSessionOrVoice\(targetClient, msg\.session_id\)\) \{/);
});

test("WebSocket validation accepts multiline SDP offer and answer payloads", () => {
  const validationSource = read("src/api/wsPayloadValidation.ts");
  const validationTestSource = read("tests/ws-payload-validation.test.ts");

  assert.match(validationSource, /function isSdpPayload/);
  assert.match(validationSource, /&& !\/\[\\0\]\/\.test\(value\)/);
  assert.match(validationSource, /&& isSdpPayload\(\(msg as AnyRecord\)\.sdp\)/);
  assert.match(validationTestSource, /rtc_offer[\s\S]*sdp: "v=0\\r\\no=- 1 2 IN IP4 127\.0\.0\.1\\r\\n"/);
  assert.match(validationTestSource, /rtc_answer[\s\S]*sdp: "v=0\\no=- 1 2 IN IP4 127\.0\.0\.1\\n"/);
});
