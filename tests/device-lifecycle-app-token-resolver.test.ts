import { test } from "node:test";
import assert from "node:assert/strict";

import {
  authenticateDeviceLifecycleAppRequest,
  DEVICE_LIFECYCLE_APP_AUTH_HTTP_SCHEME,
} from "../src/services/deviceLifecycleAppAuth.js";
import {
  createDeviceLifecycleAppAuthTokenResolver,
  hashDeviceLifecycleAppAuthToken,
  resolveDeviceLifecycleAppAuthToken,
  type DeviceLifecycleAppTokenQueryClient,
  type DeviceLifecycleAppTokenQueryResult,
} from "../src/services/deviceLifecycleAppTokenResolver.js";

const TOKEN = "A".repeat(43);
const TOKEN_HASH = hashDeviceLifecycleAppAuthToken(TOKEN);
const NOW = 1_770_000_000_000;
const IDENTITY_KEY = "I".repeat(87);

interface QueryCall {
  sql: string;
  params: unknown[];
}

class FakeTokenDb implements DeviceLifecycleAppTokenQueryClient {
  readonly calls: QueryCall[] = [];

  constructor(
    private readonly rows: Array<Record<string, unknown>>,
    private readonly updateRowCount = 1,
  ) {}

  query(sql: string, params: unknown[]): DeviceLifecycleAppTokenQueryResult {
    this.calls.push({ sql, params });
    if (sql.trimStart().startsWith("UPDATE")) {
      return { rows: [], rowCount: this.updateRowCount };
    }
    return { rows: this.rows, rowCount: this.rows.length };
  }
}

function activeRow(overrides: Record<string, unknown> = {}): Record<string, unknown> {
  return {
    user_id: "101",
    account_id: "acct_alice",
    device_id: "dev_alice_phone",
    expires_at: new Date(NOW + 60_000),
    revoked_at: null,
    identity_device_id: "7",
    device_revoked_at: null,
    device_identity_public_key: IDENTITY_KEY,
    app_account_id: "3",
    app_account_user_id: "101",
    app_account_account_id: "acct_alice",
    app_account_identity_public_key: IDENTITY_KEY,
    app_account_disabled_at: null,
    ...overrides,
  };
}

function authReq(token = TOKEN) {
  return {
    headers: {
      authorization: `${DEVICE_LIFECYCLE_APP_AUTH_HTTP_SCHEME} ${token}`,
    },
    query: {},
  };
}

function allQueryParams(db: FakeTokenDb): unknown[] {
  return db.calls.flatMap((call) => call.params);
}

test("device lifecycle app token resolver hashes tokens and never queries with plaintext", async () => {
  const db = new FakeTokenDb([activeRow()]);
  const result = await resolveDeviceLifecycleAppAuthToken(db, TOKEN, { nowMs: NOW });

  assert.deepEqual(result, {
    ok: true,
    session: {
      userId: 101,
      accountId: "acct_alice",
      deviceId: "dev_alice_phone",
      expiresAtMs: NOW + 60_000,
      revokedAt: null,
    },
  });
  assert.equal(db.calls.length, 2);
  assert.equal(db.calls[0].params[0], TOKEN_HASH);
  assert.equal(db.calls[1].params[0], TOKEN_HASH);
  assert.equal(allQueryParams(db).includes(TOKEN), false);
  assert.match(db.calls[0].sql, /device_lifecycle_auth_tokens/);
  assert.match(db.calls[0].sql, /identity_devices/);
  assert.match(db.calls[0].sql, /app_accounts/);
});

test("device lifecycle app token resolver can skip last-used writes for read-only checks", async () => {
  const db = new FakeTokenDb([activeRow()]);
  const result = await resolveDeviceLifecycleAppAuthToken(db, TOKEN, {
    nowMs: NOW,
    recordLastUsed: false,
  });

  assert.equal(result.ok, true);
  assert.equal(db.calls.length, 1);
});

test("device lifecycle app token resolver rejects missing, malformed, revoked, and expired tokens", async () => {
  const malformedDb = new FakeTokenDb([activeRow()]);
  assert.deepEqual(
    await resolveDeviceLifecycleAppAuthToken(malformedDb, "short", { nowMs: NOW }),
    { ok: false },
  );
  assert.equal(malformedDb.calls.length, 0);

  assert.deepEqual(
    await resolveDeviceLifecycleAppAuthToken(new FakeTokenDb([]), TOKEN, { nowMs: NOW }),
    { ok: false },
  );

  assert.deepEqual(
    await resolveDeviceLifecycleAppAuthToken(
      new FakeTokenDb([activeRow({ revoked_at: "2026-05-22T00:00:00.000Z" })]),
      TOKEN,
      { nowMs: NOW },
    ),
    { ok: false },
  );

  assert.deepEqual(
    await resolveDeviceLifecycleAppAuthToken(
      new FakeTokenDb([activeRow({ expires_at: new Date(NOW) })]),
      TOKEN,
      { nowMs: NOW },
    ),
    { ok: false },
  );
});

test("device lifecycle app token resolver requires an active matching identity device", async () => {
  assert.deepEqual(
    await resolveDeviceLifecycleAppAuthToken(
      new FakeTokenDb([activeRow({ identity_device_id: null })]),
      TOKEN,
      { nowMs: NOW },
    ),
    { ok: false },
  );

  assert.deepEqual(
    await resolveDeviceLifecycleAppAuthToken(
      new FakeTokenDb([activeRow({ device_revoked_at: "2026-05-22T00:00:00.000Z" })]),
      TOKEN,
      { nowMs: NOW },
    ),
    { ok: false },
  );
});

test("device lifecycle app token resolver requires an active matching app account", async () => {
  assert.deepEqual(
    await resolveDeviceLifecycleAppAuthToken(
      new FakeTokenDb([activeRow({ app_account_id: null })]),
      TOKEN,
      { nowMs: NOW },
    ),
    { ok: false },
  );

  assert.deepEqual(
    await resolveDeviceLifecycleAppAuthToken(
      new FakeTokenDb([activeRow({ app_account_disabled_at: "2026-05-24T00:00:00.000Z" })]),
      TOKEN,
      { nowMs: NOW },
    ),
    { ok: false },
  );

  assert.deepEqual(
    await resolveDeviceLifecycleAppAuthToken(
      new FakeTokenDb([activeRow({ app_account_user_id: "202" })]),
      TOKEN,
      { nowMs: NOW },
    ),
    { ok: false },
  );

  assert.deepEqual(
    await resolveDeviceLifecycleAppAuthToken(
      new FakeTokenDb([activeRow({ app_account_account_id: "acct_bob" })]),
      TOKEN,
      { nowMs: NOW },
    ),
    { ok: false },
  );

  assert.deepEqual(
    await resolveDeviceLifecycleAppAuthToken(
      new FakeTokenDb([activeRow({ app_account_identity_public_key: "J".repeat(87) })]),
      TOKEN,
      { nowMs: NOW },
    ),
    { ok: false },
  );
});

test("device lifecycle app token resolver fails closed on unsafe stored rows and stale touches", async () => {
  assert.deepEqual(
    await resolveDeviceLifecycleAppAuthToken(
      new FakeTokenDb([activeRow({ user_id: "not-a-number" })]),
      TOKEN,
      { nowMs: NOW },
    ),
    { ok: false },
  );

  assert.deepEqual(
    await resolveDeviceLifecycleAppAuthToken(
      new FakeTokenDb([activeRow({ account_id: "acct alice" })]),
      TOKEN,
      { nowMs: NOW },
    ),
    { ok: false },
  );

  assert.deepEqual(
    await resolveDeviceLifecycleAppAuthToken(
      new FakeTokenDb([activeRow({ expires_at: "not-a-date" })]),
      TOKEN,
      { nowMs: NOW },
    ),
    { ok: false },
  );

  assert.deepEqual(
    await resolveDeviceLifecycleAppAuthToken(
      new FakeTokenDb([activeRow({ identity_device_id: "not-a-number" })]),
      TOKEN,
      { nowMs: NOW },
    ),
    { ok: false },
  );

  assert.deepEqual(
    await resolveDeviceLifecycleAppAuthToken(
      new FakeTokenDb([activeRow({ device_identity_public_key: "not-a-key" })]),
      TOKEN,
      { nowMs: NOW },
    ),
    { ok: false },
  );

  assert.deepEqual(
    await resolveDeviceLifecycleAppAuthToken(
      new FakeTokenDb([activeRow()], 0),
      TOKEN,
      { nowMs: NOW },
    ),
    { ok: false },
  );
});

test("device lifecycle app token resolver is compatible with app auth", async () => {
  const db = new FakeTokenDb([activeRow()]);
  const resolver = createDeviceLifecycleAppAuthTokenResolver(db, { nowMs: NOW });

  assert.deepEqual(
    await authenticateDeviceLifecycleAppRequest(authReq(), resolver, { nowMs: NOW }),
    {
      ok: true,
      user: {
        userId: 101,
        accountId: "acct_alice",
        deviceId: "dev_alice_phone",
        scheme: "phantom-app-owned-device-v1",
      },
    },
  );
  assert.equal(allQueryParams(db).includes(TOKEN), false);
});
