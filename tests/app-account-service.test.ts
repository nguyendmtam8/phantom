import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

import {
  AppAccountConflictError,
  ensureAppAccountForIdentityDevice,
  evaluateAppAccountOwnership,
  type AppAccountQueryClient,
  type AppAccountQueryResult,
  type AppAccountRecord,
} from "../src/services/appAccountService.js";

const vectors = JSON.parse(readFileSync("tests/fixtures/protocol-vectors.v1.json", "utf8"));
const { alice, bob } = vectors.identityDevice;

function accountRow(overrides: Partial<AppAccountRecord> = {}): AppAccountRecord {
  return {
    id: 7,
    user_id: 101,
    account_id: alice.accountId,
    identity_public_key: alice.identityPublicKey,
    created_at: "2026-05-24T00:00:00.000Z",
    last_seen_at: "2026-05-24T00:00:00.000Z",
    disabled_at: null,
    ...overrides,
  };
}

class FakeAppAccountDb implements AppAccountQueryClient {
  readonly calls: Array<{ sql: string; params: unknown[] }> = [];
  private nextId = 100;

  constructor(private rows: AppAccountRecord[] = []) {}

  query(sql: string, params: unknown[]): AppAccountQueryResult {
    this.calls.push({ sql, params });
    const trimmed = sql.trimStart();

    if (trimmed.startsWith("SELECT")) {
      if (sql.includes("WHERE account_id = $1")) {
        return {
          rows: this.rows.filter((row) => row.account_id === params[0]),
          rowCount: this.rows.filter((row) => row.account_id === params[0]).length,
        };
      }
      if (sql.includes("WHERE user_id = $1")) {
        return {
          rows: this.rows.filter((row) => row.user_id === params[0] && row.disabled_at === null),
          rowCount: this.rows.filter((row) => row.user_id === params[0] && row.disabled_at === null).length,
        };
      }
    }

    if (trimmed.startsWith("UPDATE")) {
      const row = this.rows.find((candidate) => candidate.id === params[0]);
      if (!row) return { rows: [], rowCount: 0 };
      row.last_seen_at = "2026-05-24T00:01:00.000Z";
      return { rows: [row], rowCount: 1 };
    }

    if (trimmed.startsWith("INSERT")) {
      if (this.rows.some((row) => row.account_id === params[1])) {
        throw Object.assign(new Error("duplicate"), { code: "23505" });
      }
      const row = accountRow({
        id: this.nextId++,
        user_id: params[0] as number,
        account_id: params[1] as string,
        identity_public_key: params[2] as string,
      });
      this.rows.push(row);
      return { rows: [row], rowCount: 1 };
    }

    throw new Error(`unexpected SQL: ${sql}`);
  }
}

test("app account ownership accepts first registration and idempotent refresh", () => {
  assert.deepEqual(
    evaluateAppAccountOwnership(
      101,
      { account_id: alice.accountId, identity_public_key: alice.identityPublicKey },
      null,
    ),
    { kind: "create" },
  );

  assert.deepEqual(
    evaluateAppAccountOwnership(
      101,
      { account_id: alice.accountId, identity_public_key: alice.identityPublicKey },
      accountRow(),
    ),
    { kind: "refresh", id: 7 },
  );
});

test("app account ownership rejects cross-user account claims", () => {
  assert.throws(
    () => evaluateAppAccountOwnership(
      202,
      { account_id: alice.accountId, identity_public_key: alice.identityPublicKey },
      accountRow(),
    ),
    (err) => err instanceof AppAccountConflictError && err.code === "app_account_claimed",
  );
});

test("app account ownership rejects account identity key drift", () => {
  assert.throws(
    () => evaluateAppAccountOwnership(
      101,
      { account_id: alice.accountId, identity_public_key: bob.identityPublicKey },
      accountRow(),
    ),
    (err) => err instanceof AppAccountConflictError && err.code === "app_account_identity_key_changed",
  );
});

test("app account service creates a ledger row and refreshes existing ownership", async () => {
  const db = new FakeAppAccountDb();
  const created = await ensureAppAccountForIdentityDevice(
    101,
    { account_id: alice.accountId, identity_public_key: alice.identityPublicKey },
    db,
  );

  assert.equal(created.user_id, 101);
  assert.equal(created.account_id, alice.accountId);
  assert.equal(created.identity_public_key, alice.identityPublicKey);

  const refreshed = await ensureAppAccountForIdentityDevice(
    101,
    { account_id: alice.accountId, identity_public_key: alice.identityPublicKey },
    db,
  );

  assert.equal(refreshed.id, created.id);
  assert.equal(refreshed.last_seen_at, "2026-05-24T00:01:00.000Z");
  assert.equal(db.calls.some((call) => call.sql.includes("INSERT INTO app_accounts")), true);
  assert.equal(db.calls.some((call) => call.sql.includes("UPDATE app_accounts")), true);
});

test("database schema includes app-owned account ownership ledger", () => {
  const schema = readFileSync("src/models/schema.sql", "utf8");

  assert.match(schema, /CREATE TABLE IF NOT EXISTS app_accounts/);
  assert.match(schema, /account_id TEXT UNIQUE NOT NULL/);
  assert.match(schema, /identity_public_key TEXT NOT NULL/);
  assert.match(schema, /idx_app_accounts_user_active/);
  assert.match(schema, /INSERT INTO app_accounts/);
  assert.match(schema, /SELECT DISTINCT ON \(account_id\)/);
});
