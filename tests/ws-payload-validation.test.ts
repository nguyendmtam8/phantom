import { test } from "node:test";
import assert from "node:assert/strict";

import { validateWsClientMessage } from "../src/api/wsPayloadValidation.js";

function assertValid(msg: { type?: unknown }) {
  const result = validateWsClientMessage(msg);
  assert.equal(result.ok, true, JSON.stringify(msg));
}

function assertInvalid(msg: { type?: unknown }, error: "bad_payload" | "unknown_type" = "bad_payload") {
  assert.deepEqual(validateWsClientMessage(msg), { ok: false, error }, JSON.stringify(msg));
}

test("WS payload validation accepts the supported client message shapes", () => {
  const sessionId = "sess_test_123";
  const targetUserId = 42;

  for (const msg of [
    { type: "auth", init_data: "query_id=AAE&user=%7B%22id%22%3A42%7D&hash=abc" },
    { type: "ping" },
    { type: "join_session", session_id: sessionId },
    { type: "leave_session", session_id: sessionId },
    {
      type: "message",
      session_id: sessionId,
      payload: { id: "msg_1", ciphertext: "ciphertext", nonce: "nonce", sender_key_epoch: 7, reply_to: "msg_0" },
    },
    { type: "typing", session_id: sessionId },
    { type: "key_exchange", session_id: sessionId, public_key: "public-key" },
    {
      type: "key_exchange",
      session_id: sessionId,
      public_key: "public-key",
      identity_device: { account_id: "acct_alice", device_id: "dev_phone" },
    },
    { type: "sender_key", session_id: sessionId, target_user_id: targetUserId, wrapped_key: "wrapped", iv: "iv", sender_key_epoch: 7 },
    { type: "voice_join", session_id: sessionId },
    { type: "voice_leave", session_id: sessionId },
    { type: "speaking_state", session_id: sessionId, speaking: true },
    { type: "rtc_offer", session_id: sessionId, target_user_id: targetUserId, sdp: "v=0\r\no=- 1 2 IN IP4 127.0.0.1\r\n" },
    { type: "rtc_answer", session_id: sessionId, target_user_id: targetUserId, sdp: "v=0\no=- 1 2 IN IP4 127.0.0.1\n" },
    {
      type: "rtc_ice",
      session_id: sessionId,
      target_user_id: targetUserId,
      candidate: {
        candidate: "candidate:1 1 udp 2122260223 203.0.113.10 54400 typ host",
        sdpMid: "0",
        sdpMLineIndex: 0,
        usernameFragment: "ufrag",
      },
    },
    { type: "rtc_ice", session_id: sessionId, target_user_id: targetUserId, candidate: { candidate: "" } },
    { type: "rtc_media_state", session_id: sessionId, audio: true, video: false },
  ]) {
    assertValid(msg);
  }
});

test("WS payload validation rejects unknown or missing message types", () => {
  assertInvalid({}, "bad_payload");
  assertInvalid({ type: 1 }, "bad_payload");
  assertInvalid({ type: "unknown_message" }, "unknown_type");
});

test("WS payload validation rejects malformed common fields", () => {
  assertInvalid({ type: "auth", init_data: "" });
  assertInvalid({ type: "auth", init_data: "x".repeat(8 * 1024 + 1) });
  assertInvalid({ type: "join_session", session_id: "" });
  assertInvalid({ type: "join_session", session_id: "sess\nbad" });
  assertInvalid({ type: "typing", session_id: "x".repeat(129) });
});

test("WS payload validation rejects malformed message and sender-key fields", () => {
  assertInvalid({ type: "message", session_id: "sess", payload: null });
  assertInvalid({ type: "message", session_id: "sess", payload: { id: "m", ciphertext: "", nonce: "n" } });
  assertInvalid({ type: "message", session_id: "sess", payload: { id: "m", ciphertext: "c", nonce: "n\nbad" } });
  assertInvalid({ type: "message", session_id: "sess", payload: { id: "m", ciphertext: "c", nonce: "n", sender_key_epoch: -1 } });
  assertInvalid({ type: "message", session_id: "sess", payload: { id: "m", ciphertext: "c", nonce: "n", sender_key_epoch: 1.5 } });
  assertInvalid({ type: "message", session_id: "sess", payload: { id: "m", ciphertext: "c", nonce: "n", reply_to: "" } });
  assertInvalid({ type: "key_exchange", session_id: "sess", public_key: "x".repeat(201) });
  assertInvalid({ type: "key_exchange", session_id: "sess", public_key: "pk", identity_device: { account_id: "../acct", device_id: "dev" } });
  assertInvalid({ type: "key_exchange", session_id: "sess", public_key: "pk", identity_device: { account_id: "acct", device_id: "" } });
  assertInvalid({ type: "key_exchange", session_id: "sess", public_key: "pk", identity_device: "acct/dev" });
  assertInvalid({ type: "sender_key", session_id: "sess", target_user_id: 0, wrapped_key: "w", iv: "i" });
  assertInvalid({ type: "sender_key", session_id: "sess", target_user_id: 1, wrapped_key: "", iv: "i" });
  assertInvalid({ type: "sender_key", session_id: "sess", target_user_id: 1, wrapped_key: "w", iv: "" });
  assertInvalid({ type: "sender_key", session_id: "sess", target_user_id: 1, wrapped_key: "w", iv: "i", sender_key_epoch: -1 });
  assertInvalid({ type: "sender_key", session_id: "sess", target_user_id: 1, wrapped_key: "w", iv: "i", sender_key_epoch: 1.5 });
});

test("WS payload validation rejects malformed voice and RTC fields", () => {
  assertInvalid({ type: "speaking_state", session_id: "sess", speaking: "true" });
  assertInvalid({ type: "rtc_offer", session_id: "sess", target_user_id: 1, sdp: "" });
  assertInvalid({ type: "rtc_offer", session_id: "sess", target_user_id: 1, sdp: "v=0\0" });
  assertInvalid({ type: "rtc_answer", session_id: "sess", target_user_id: 1.5, sdp: "v=0" });
  assertInvalid({ type: "rtc_ice", session_id: "sess", target_user_id: 1, candidate: null });
  assertInvalid({ type: "rtc_ice", session_id: "sess", target_user_id: 1, candidate: { candidate: "not-a-candidate" } });
  assertInvalid({ type: "rtc_ice", session_id: "sess", target_user_id: 1, candidate: { candidate: "candidate:1 1 udp 1 203.0.113.1 1 typ host\nx" } });
  assertInvalid({ type: "rtc_ice", session_id: "sess", target_user_id: 1, candidate: { candidate: "candidate:1 1 udp 1 203.0.113.1 1 typ host", sdpMLineIndex: 17 } });
  assertInvalid({ type: "rtc_media_state", session_id: "sess", audio: true, video: "false" });
});
