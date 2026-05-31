import { strict as assert } from "node:assert";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import {
  IdentityDeviceConflictError,
  getAppAccountBoundIdentityDeviceForUserClaimWithClient,
  mapAppAccountConflictToIdentityDeviceConflict,
  resolveIdentityDeviceSigningKeyUpdate,
  type IdentityDeviceQueryClient,
  type IdentityDeviceQueryResult,
  type IdentityDeviceRecord,
} from "../src/services/identityDeviceService.js";
import { AppAccountConflictError } from "../src/services/appAccountService.js";

const vectors = JSON.parse(
  readFileSync(new URL("./fixtures/protocol-vectors.v1.json", import.meta.url), "utf8"),
);
const { alice, bob } = vectors.identityDevice;

interface AppAccountRow {
  user_id: number;
  account_id: string;
  identity_public_key: string;
  disabled_at: string | null;
}

class FakeBoundIdentityDeviceDb implements IdentityDeviceQueryClient {
  readonly calls: Array<{ sql: string; params: unknown[] }> = [];

  constructor(
    private readonly devices: IdentityDeviceRecord[],
    private readonly accounts: AppAccountRow[],
  ) {}

  query(sql: string, params: unknown[]): IdentityDeviceQueryResult {
    this.calls.push({ sql, params });
    const [userId, accountId, deviceId] = params;
    const device = this.devices.find((candidate) => (
      candidate.user_id === userId
      && candidate.account_id === accountId
      && candidate.device_id === deviceId
      && candidate.revoked_at === null
    ));
    const account = device ? this.accounts.find((candidate) => (
      candidate.user_id === device.user_id
      && candidate.account_id === device.account_id
      && candidate.identity_public_key === device.identity_public_key
      && candidate.disabled_at === null
    )) : null;
    return {
      rows: device && account ? [{ ...device }] : [],
      rowCount: device && account ? 1 : 0,
    };
  }
}

function identityDevice(overrides: Partial<IdentityDeviceRecord> = {}): IdentityDeviceRecord {
  return {
    id: 1,
    user_id: 101,
    account_id: alice.accountId,
    device_id: alice.deviceId,
    identity_public_key: alice.identityPublicKey,
    device_public_key: alice.devicePublicKey,
    signing_public_key: alice.signingPublicKey,
    created_at: "2026-05-24T00:00:00.000Z",
    last_seen_at: "2026-05-24T00:00:00.000Z",
    revoked_at: null,
    ...overrides,
  };
}

function appAccount(overrides: Partial<AppAccountRow> = {}): AppAccountRow {
  return {
    user_id: 101,
    account_id: alice.accountId,
    identity_public_key: alice.identityPublicKey,
    disabled_at: null,
    ...overrides,
  };
}

test("identity-device signing key update is idempotent for the same key", () => {
  assert.deepEqual(
    resolveIdentityDeviceSigningKeyUpdate(alice.signingPublicKey, alice.signingPublicKey),
    { kind: "unchanged" },
  );
});

test("identity-device signing key update attaches a key once to legacy devices", () => {
  assert.deepEqual(
    resolveIdentityDeviceSigningKeyUpdate(undefined, alice.signingPublicKey),
    { kind: "attach", signing_public_key: alice.signingPublicKey },
  );
});

test("identity-device signing key update preserves existing key when clients omit it", () => {
  assert.deepEqual(
    resolveIdentityDeviceSigningKeyUpdate(alice.signingPublicKey, undefined),
    { kind: "unchanged" },
  );
});

test("identity-device signing key update rejects silent replacement", () => {
  assert.throws(
    () => resolveIdentityDeviceSigningKeyUpdate(alice.signingPublicKey, bob.signingPublicKey),
    (err) => err instanceof IdentityDeviceConflictError
      && err.code === "identity_device_signing_key_changed",
  );
});

test("identity-device registration maps app account ownership conflicts", () => {
  assert.equal(
    mapAppAccountConflictToIdentityDeviceConflict(
      new AppAccountConflictError("app_account_claimed"),
    ).code,
    "identity_device_account_claimed",
  );

  assert.equal(
    mapAppAccountConflictToIdentityDeviceConflict(
      new AppAccountConflictError("app_account_identity_key_changed"),
    ).code,
    "identity_device_account_identity_key_changed",
  );
});

test("identity-device trusted lookup requires active app account ownership", async () => {
  const db = new FakeBoundIdentityDeviceDb([identityDevice()], [appAccount()]);

  const found = await getAppAccountBoundIdentityDeviceForUserClaimWithClient(
    db,
    101,
    { account_id: alice.accountId, device_id: alice.deviceId },
  );

  assert.equal(found?.device_id, alice.deviceId);
  assert.match(db.calls[0].sql, /JOIN app_accounts/);

  assert.equal(
    await getAppAccountBoundIdentityDeviceForUserClaimWithClient(
      new FakeBoundIdentityDeviceDb([identityDevice()], []),
      101,
      { account_id: alice.accountId, device_id: alice.deviceId },
    ),
    null,
  );

  assert.equal(
    await getAppAccountBoundIdentityDeviceForUserClaimWithClient(
      new FakeBoundIdentityDeviceDb(
        [identityDevice()],
        [appAccount({ disabled_at: "2026-05-24T00:00:00.000Z" })],
      ),
      101,
      { account_id: alice.accountId, device_id: alice.deviceId },
    ),
    null,
  );

  assert.equal(
    await getAppAccountBoundIdentityDeviceForUserClaimWithClient(
      new FakeBoundIdentityDeviceDb(
        [identityDevice()],
        [appAccount({ identity_public_key: bob.identityPublicKey })],
      ),
      101,
      { account_id: alice.accountId, device_id: alice.deviceId },
    ),
    null,
  );
});
