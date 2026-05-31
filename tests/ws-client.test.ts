import { test } from "node:test";
import assert from "node:assert/strict";

const { PhantomWsClient } = await import("../src/shared/wsClient.js");

/** Minimal scriptable WebSocket double. */
class MockWebSocket {
  static OPEN = 1;
  readyState = 0; // CONNECTING
  sent: string[] = [];
  onopen: ((ev: any) => void) | null = null;
  onmessage: ((ev: { data: any }) => void) | null = null;
  onclose: ((ev: { code: number; reason: string }) => void) | null = null;
  onerror: ((ev: any) => void) | null = null;
  constructor(public url: string) { MockWebSocket.last = this; }
  static last: MockWebSocket | null = null;

  open() { this.readyState = 1; this.onopen?.({}); }
  receive(obj: unknown) { this.onmessage?.({ data: JSON.stringify(obj) }); }
  send(data: string) { this.sent.push(data); }
  close() { this.readyState = 3; }
}

function makeClient(token: string | null = "tok_ABCDEFGHIJKLMNOPQRSTUVWXYZ012345") {
  return new PhantomWsClient({
    wsUrl: "wss://phantom.test/ws",
    getAuthToken: () => token,
    WebSocketImpl: MockWebSocket as any,
  });
}

test("sends an app-owned token auth frame on open", () => {
  const client = makeClient();
  client.connect();
  const ws = MockWebSocket.last!;
  assert.equal(ws.url, "wss://phantom.test/ws");
  ws.open();
  assert.equal(ws.sent.length, 1);
  assert.deepEqual(JSON.parse(ws.sent[0]), { type: "auth", token: "tok_ABCDEFGHIJKLMNOPQRSTUVWXYZ012345" });
  client.disconnect();
});

test("queues sends before auth and flushes them after auth_ok", () => {
  const client = makeClient();
  client.connect();
  const ws = MockWebSocket.last!;
  ws.open();
  // Not yet authenticated → queued (auth frame is the only thing sent so far).
  client.joinSession("sess_1");
  assert.equal(ws.sent.length, 1);
  // auth_ok flushes the queue.
  ws.receive({ type: "auth_ok", user: { id: 7, display_name: "Phantom user" } });
  assert.equal(client.connected, true);
  assert.equal(client.user?.id, 7);
  const joins = ws.sent.map((s) => JSON.parse(s)).filter((m) => m.type === "join_session");
  assert.deepEqual(joins, [{ type: "join_session", session_id: "sess_1" }]);
  client.disconnect();
});

test("routes messages to typed and wildcard handlers", () => {
  const client = makeClient();
  client.connect();
  const ws = MockWebSocket.last!;
  ws.open();
  ws.receive({ type: "auth_ok", user: { id: 7, display_name: "u" } });

  const typed: any[] = [];
  const all: any[] = [];
  client.on("message", (m) => typed.push(m));
  client.on("*", (m) => all.push(m.type));

  ws.receive({ type: "message", session_id: "s", message: { id: "m1" } });
  ws.receive({ type: "typing", session_id: "s", user_id: 9 });

  assert.equal(typed.length, 1);
  assert.equal(typed[0].message.id, "m1");
  assert.deepEqual(all, ["message", "typing"]);
  client.disconnect();
});

test("whenAuthenticated resolves with the user", async () => {
  const client = makeClient();
  const p = client.whenAuthenticated();
  client.connect();
  const ws = MockWebSocket.last!;
  ws.open();
  ws.receive({ type: "auth_ok", user: { id: 42, display_name: "Z" } });
  const user = await p;
  assert.equal(user.id, 42);
  client.disconnect();
});

test("does not send an auth frame when no token is available", () => {
  const client = makeClient(null);
  client.connect();
  const ws = MockWebSocket.last!;
  ws.open();
  assert.equal(ws.sent.length, 0);
  client.disconnect();
});
