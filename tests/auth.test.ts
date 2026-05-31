import { test } from "node:test";
import assert from "node:assert/strict";
import crypto from "node:crypto";

process.env.BOT_TOKEN = "123456:test-token";
process.env.NODE_ENV = "test";
process.env.TURN_SHARED_SECRET = "test-turn-secret-not-used-by-auth";

const { normalizeDbUserRow, requireAuth, validateInitData } = await import("../src/services/authService.js");

function signedInitData(user: unknown, authDateSec = Math.floor(Date.now() / 1000)): string {
  const params = new URLSearchParams({
    auth_date: String(authDateSec),
    query_id: "AAE-test",
    user: JSON.stringify(user),
  });
  const checkString = [...params.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([k, v]) => `${k}=${v}`)
    .join("\n");
  const secretKey = crypto.createHmac("sha256", "WebAppData").update(process.env.BOT_TOKEN!).digest();
  const hash = crypto.createHmac("sha256", secretKey).update(checkString).digest("hex");
  params.set("hash", hash);
  return params.toString();
}

function mockResponse() {
  return {
    statusCode: 200,
    body: undefined as unknown,
    status(code: number) {
      this.statusCode = code;
      return this;
    },
    json(payload: unknown) {
      this.body = payload;
      return this;
    },
  };
}

test("requireAuth accepts Telegram initData from X-Init-Data header", () => {
  const req: any = {
    headers: { "x-init-data": signedInitData({ id: 42, username: "alice", first_name: "Alice" }) },
    query: {},
  };
  const res: any = mockResponse();
  let called = false;

  requireAuth(req, res, () => {
    called = true;
  });

  assert.equal(called, true);
  assert.equal(req.tgUser.userId, 42);
  assert.equal(res.statusCode, 200);
});

test("requireAuth rejects initData passed through query string", () => {
  const req: any = {
    headers: {},
    query: { init_data: signedInitData({ id: 42, username: "alice", first_name: "Alice" }) },
  };
  const res: any = mockResponse();
  let called = false;

  requireAuth(req, res, () => {
    called = true;
  });

  assert.equal(called, false);
  assert.equal(res.statusCode, 401);
  assert.deepEqual(res.body, { ok: false, error: "auth_required" });
});

test("requireAuth rejects invalid Telegram initData with canonical envelope", () => {
  const initData = signedInitData({ id: 42, username: "alice", first_name: "Alice" })
    .replace(/hash=[^&]+/, `hash=${"0".repeat(64)}`);
  const req: any = {
    headers: { "x-init-data": initData },
    query: {},
  };
  const res: any = mockResponse();
  let called = false;

  requireAuth(req, res, () => {
    called = true;
  });

  assert.equal(called, false);
  assert.equal(res.statusCode, 401);
  assert.deepEqual(res.body, { ok: false, error: "auth_invalid" });
});

test("validateInitData rejects non-numeric Telegram user ids", () => {
  const initData = signedInitData({ id: "42", username: "alice", first_name: "Alice" });
  assert.equal(validateInitData(initData), null);
});

test("validateInitData rejects Telegram initData from too far in the future", () => {
  const futureAuthDate = Math.floor(Date.now() / 1000) + 3600;
  const initData = signedInitData(
    { id: 42, username: "alice", first_name: "Alice" },
    futureAuthDate,
  );

  assert.equal(validateInitData(initData), null);
});

test("normalizeDbUserRow converts PostgreSQL bigint strings to safe numbers", () => {
  const dbUser = normalizeDbUserRow({
    id: "123",
    tg_id: "42",
    public_key: null,
    created_at: new Date("2026-05-22T00:00:00.000Z"),
  });

  assert.equal(dbUser.id, 123);
  assert.equal(dbUser.tg_id, 42);
  assert.equal(typeof dbUser.id, "number");
  assert.equal(typeof dbUser.tg_id, "number");
  assert.equal(dbUser.public_key, null);
  assert.equal(dbUser.created_at, "2026-05-22T00:00:00.000Z");
});
