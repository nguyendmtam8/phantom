import { test } from "node:test";
import assert from "node:assert/strict";

import {
  decodeWsJsonPayload,
  restError,
  restOk,
  wsAuthError,
  wsPreAuthResponse,
  wsSessionError,
} from "../src/api/protocolEnvelopes.js";
import type { WsClientMessage } from "../src/types.js";

test("protocol envelopes: REST success responses use canonical ok:true shape", () => {
  assert.deepEqual(restOk(), { ok: true });
  assert.deepEqual(restOk({ id: "att_vector_001" }), { ok: true, id: "att_vector_001" });
  assert.deepEqual(restOk({ messages: [] }), { ok: true, messages: [] });
});

test("protocol envelopes: REST errors use canonical ok:false shape", () => {
  assert.deepEqual(restError("auth_required"), { ok: false, error: "auth_required" });
  assert.deepEqual(restError("auth_invalid"), { ok: false, error: "auth_invalid" });
});

test("protocol envelopes: WebSocket errors use canonical type/error shape", () => {
  assert.deepEqual(wsAuthError("not_authenticated"), {
    type: "auth_error",
    error: "not_authenticated",
  });
  assert.deepEqual(wsSessionError("rate_limited"), {
    type: "session_error",
    error: "rate_limited",
  });
});

test("protocol envelopes: WebSocket JSON decoder rejects malformed top-level payloads", () => {
  assert.deepEqual(decodeWsJsonPayload("{"), { ok: false, error: "bad_payload" });
  assert.deepEqual(decodeWsJsonPayload("null"), { ok: false, error: "bad_payload" });
  assert.deepEqual(decodeWsJsonPayload("[]"), { ok: false, error: "bad_payload" });
  assert.deepEqual(decodeWsJsonPayload('"ping"'), { ok: false, error: "bad_payload" });
  assert.deepEqual(decodeWsJsonPayload(JSON.stringify({ type: "ping" })), {
    ok: true,
    msg: { type: "ping" },
  });
});

test("protocol envelopes: pre-auth WebSocket only allows auth message", () => {
  const preAuthMessages: Array<Pick<WsClientMessage, "type">> = [
    { type: "ping" },
    { type: "join_session" },
    { type: "leave_session" },
    { type: "message" },
    { type: "typing" },
    { type: "key_exchange" },
    { type: "sender_key" },
    { type: "voice_join" },
    { type: "voice_leave" },
    { type: "speaking_state" },
    { type: "rtc_offer" },
    { type: "rtc_answer" },
    { type: "rtc_ice" },
    { type: "rtc_media_state" },
  ];

  for (const msg of preAuthMessages) {
    assert.deepEqual(wsPreAuthResponse(msg), {
      type: "auth_error",
      error: "not_authenticated",
    }, msg.type);
  }

  assert.equal(wsPreAuthResponse({ type: "auth" }), null);
  assert.deepEqual(wsPreAuthResponse({}), { type: "auth_error", error: "not_authenticated" });
  assert.deepEqual(wsPreAuthResponse(null), { type: "auth_error", error: "not_authenticated" });
});
