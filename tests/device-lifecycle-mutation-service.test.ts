import { strict as assert } from "node:assert";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import {
  normalizeDeviceLifecycleEventForStorage,
} from "../src/services/deviceLifecycleEventService.js";
import {
  parseDeviceLifecycleSignatureEnvelope,
  type DeviceLifecycleSignatureEnvelope,
} from "../src/services/deviceLifecycleEventValidation.js";
import {
  applyTrustedDeviceLifecycleMutation,
  applyTrustedDeviceLifecycleMutationForUserWithPool,
  type DeviceLifecycleMutationPool,
  type DeviceLifecycleMutationQueryClient,
} from "../src/services/deviceLifecycleMutationService.js";
import type { IdentityDeviceRecord } from "../src/services/identityDeviceService.js";

const vectors = JSON.parse(
  readFileSync(new URL("./fixtures/protocol-vectors.v1.json", import.meta.url), "utf8"),
);
const { alice, bob } = vectors.identityDevice;

async function linkEnvelope(): Promise<DeviceLifecycleSignatureEnvelope> {
  const envelope = await parseDeviceLifecycleSignatureEnvelope(
    vectors.identityDevice.deviceLinkApprovalEnvelopeJson,
  );
  assert.notEqual(envelope, null);
  return envelope!;
}

async function revokeEnvelope(): Promise<DeviceLifecycleSignatureEnvelope> {
  const envelope = await parseDeviceLifecycleSignatureEnvelope(
    vectors.identityDevice.deviceRevokeEventEnvelopeJson,
  );
  assert.notEqual(envelope, null);
  return envelope!;
}

function signerRecord(overrides: Partial<IdentityDeviceRecord> = {}): IdentityDeviceRecord {
  return {
    id: 1,
    user_id: 101,
    account_id: alice.accountId,
    device_id: alice.deviceId,
    identity_public_key: alice.identityPublicKey,
    device_public_key: alice.devicePublicKey,
    signing_public_key: alice.signingPublicKey,
    created_at: "2026-05-22T00:00:00.000Z",
    last_seen_at: "2026-05-22T00:00:00.000Z",
    revoked_at: null,
    ...overrides,
  };
}

function targetRecord(overrides: Partial<IdentityDeviceRecord> = {}): IdentityDeviceRecord {
  return {
    id: 2,
    user_id: 101,
    account_id: alice.accountId,
    device_id: bob.deviceId,
    identity_public_key: alice.identityPublicKey,
    device_public_key: bob.devicePublicKey,
    signing_public_key: bob.signingPublicKey,
    created_at: "2026-05-22T00:00:00.000Z",
    last_seen_at: "2026-05-22T00:00:00.000Z",
    revoked_at: null,
    ...overrides,
  };
}

function storedIntake(envelope: DeviceLifecycleSignatureEnvelope) {
  return {
    status: "stored" as const,
    envelope,
    ownership: {
      status: "trusted" as const,
      signerDevice: signerRecord(),
    },
    event: {
      ...normalizeDeviceLifecycleEventForStorage(envelope),
      id: 1,
      created_at: "2026-05-22T00:00:00.000Z",
    },
  };
}

interface AppAccountRow {
  user_id: number;
  account_id: string;
  identity_public_key: string;
  disabled_at: string | null;
}

class FakeLifecycleDb {
  identityDevices: any[];
  appAccounts: AppAccountRow[];
  events: any[] = [];
  locks: string[] = [];
  clients: FakeLifecycleClient[] = [];
  nextDeviceId = 10;
  nextEventId = 1;
  conflictNextActivation = false;
  conflictNextRevoke = false;
  afterNextRollback: (() => void) | null = null;

  constructor(identityDevices: IdentityDeviceRecord[], appAccounts?: AppAccountRow[]) {
    this.identityDevices = identityDevices.map((device) => ({ ...device }));
    this.appAccounts = (appAccounts ?? identityDevices.map((device) => ({
      user_id: device.user_id,
      account_id: device.account_id,
      identity_public_key: device.identity_public_key,
      disabled_at: null,
    }))).map((account) => ({ ...account }));
  }
}

class FakeLifecycleClient implements DeviceLifecycleMutationQueryClient {
  statements: string[] = [];
  released = false;
  private snapshot: {
    identityDevices: any[];
    appAccounts: AppAccountRow[];
    events: any[];
    nextDeviceId: number;
    nextEventId: number;
  } | null = null;

  constructor(private readonly db: FakeLifecycleDb) {}

  release(): void {
    this.released = true;
  }

  async query(sql: string, params: unknown[] = []): Promise<{ rows: any[] }> {
    const normalized = sql.replace(/\s+/g, " ").trim();
    this.statements.push(normalized);

    if (normalized === "BEGIN") {
      this.snapshot = {
        identityDevices: this.db.identityDevices.map((row) => ({ ...row })),
        appAccounts: this.db.appAccounts.map((row) => ({ ...row })),
        events: this.db.events.map((row) => ({ ...row })),
        nextDeviceId: this.db.nextDeviceId,
        nextEventId: this.db.nextEventId,
      };
      return { rows: [] };
    }

    if (normalized === "COMMIT") {
      this.snapshot = null;
      return { rows: [] };
    }

    if (normalized === "ROLLBACK") {
      if (this.snapshot) {
        this.db.identityDevices = this.snapshot.identityDevices.map((row) => ({ ...row }));
        this.db.appAccounts = this.snapshot.appAccounts.map((row) => ({ ...row }));
        this.db.events = this.snapshot.events.map((row) => ({ ...row }));
        this.db.nextDeviceId = this.snapshot.nextDeviceId;
        this.db.nextEventId = this.snapshot.nextEventId;
        this.snapshot = null;
      }
      const afterRollback = this.db.afterNextRollback;
      this.db.afterNextRollback = null;
      afterRollback?.();
      return { rows: [] };
    }

    if (normalized.startsWith("SELECT pg_advisory_xact_lock")) {
      this.db.locks.push(params[0] as string);
      return { rows: [] };
    }

    if (normalized.includes("FROM identity_devices") && normalized.includes("FOR UPDATE")) {
      const [userId, accountId, deviceId] = params;
      const row = this.db.identityDevices.find((device) => (
        device.user_id === userId
        && device.account_id === accountId
        && device.device_id === deviceId
      ));
      if (normalized.includes("JOIN app_accounts")) {
        const account = row ? this.db.appAccounts.find((candidate) => (
          candidate.user_id === row.user_id
          && candidate.account_id === row.account_id
          && candidate.identity_public_key === row.identity_public_key
          && candidate.disabled_at === null
        )) : null;
        return { rows: row && account ? [{ ...row }] : [] };
      }
      return { rows: row ? [{ ...row }] : [] };
    }

    if (normalized.startsWith("INSERT INTO device_lifecycle_events")) {
      const existing = this.db.events.find((event) => event.event_hash === params[0]);
      if (existing) {
        return { rows: [{ ...existing }] };
      }
      const row = {
        id: this.db.nextEventId++,
        event_hash: params[0],
        account_id: params[1],
        event_kind: params[2],
        target_device_id: params[3],
        signer_account_id: params[4],
        signer_device_id: params[5],
        signing_public_key: params[6],
        payload_json: params[7],
        envelope_json: params[8],
        signature: params[9],
        created_at: "2026-05-22T00:00:00.000Z",
      };
      this.db.events.push(row);
      return { rows: [{ ...row }] };
    }

    if (normalized.startsWith("INSERT INTO identity_devices")) {
      if (this.db.conflictNextActivation) {
        this.db.conflictNextActivation = false;
        return { rows: [] };
      }

      const [userId, accountId, deviceId, identityPublicKey, devicePublicKey, signingPublicKey] = params;
      const existing = this.db.identityDevices.find((device) => (
        (device.user_id === userId && device.device_id === deviceId)
        || (device.account_id === accountId && device.device_id === deviceId)
      ));
      if (existing) return { rows: [] };

      const row = {
        id: this.db.nextDeviceId++,
        user_id: userId,
        account_id: accountId,
        device_id: deviceId,
        identity_public_key: identityPublicKey,
        device_public_key: devicePublicKey,
        signing_public_key: signingPublicKey,
        created_at: "2026-05-22T00:00:00.000Z",
        last_seen_at: "2026-05-22T00:00:00.000Z",
        revoked_at: null,
      };
      this.db.identityDevices.push(row);
      return { rows: [{ ...row }] };
    }

    if (normalized.startsWith("UPDATE identity_devices")) {
      if (this.db.conflictNextRevoke) {
        this.db.conflictNextRevoke = false;
        return { rows: [] };
      }

      const [targetId, revokedAt] = params;
      const row = this.db.identityDevices.find((device) => (
        device.id === targetId && device.revoked_at === null
      ));
      if (!row) return { rows: [] };
      row.revoked_at = revokedAt;
      return { rows: [{ ...row }] };
    }

    throw new Error(`unexpected query: ${normalized}`);
  }
}

class FakeLifecyclePool implements DeviceLifecycleMutationPool {
  constructor(private readonly db: FakeLifecycleDb) {}

  async connect(): Promise<DeviceLifecycleMutationQueryClient> {
    const client = new FakeLifecycleClient(this.db);
    this.db.clients.push(client);
    return client;
  }
}

function statementRan(client: FakeLifecycleClient, prefix: string): boolean {
  return client.statements.some((statement) => statement.startsWith(prefix));
}

test("device lifecycle mutation service applies a trusted link activation", async () => {
  const envelope = await linkEnvelope();
  let activateCalls = 0;
  let revokeCalls = 0;

  const result = await applyTrustedDeviceLifecycleMutation(
    vectors.identityDevice.deviceLinkApprovalEnvelopeJson,
    {
      intakeTrustedEvent: (rawEnvelope) => {
        assert.equal(rawEnvelope, vectors.identityDevice.deviceLinkApprovalEnvelopeJson);
        return storedIntake(envelope);
      },
      loadTargetDevice: () => null,
      activateDevice: (decision, signerDevice) => {
        activateCalls += 1;
        assert.equal(decision.status, "activate_device");
        assert.equal(decision.activation.signing_public_key, bob.signingPublicKey);
        assert.equal(signerDevice.device_id, alice.deviceId);
        return targetRecord();
      },
      revokeDevice: () => {
        revokeCalls += 1;
        throw new Error("revoke should not run for link approval");
      },
    },
  );

  assert.equal(result.status, "device_activated");
  assert.equal(result.status === "device_activated" ? result.decision.keyRotation.reason : "", "device_linked");
  assert.equal(activateCalls, 1);
  assert.equal(revokeCalls, 0);
});

test("device lifecycle mutation service applies a trusted revoke", async () => {
  const envelope = await revokeEnvelope();
  let activateCalls = 0;
  let revokeCalls = 0;

  const result = await applyTrustedDeviceLifecycleMutation(
    vectors.identityDevice.deviceRevokeEventEnvelopeJson,
    {
      intakeTrustedEvent: () => storedIntake(envelope),
      loadTargetDevice: () => targetRecord(),
      activateDevice: () => {
        activateCalls += 1;
        throw new Error("activate should not run for revoke");
      },
      revokeDevice: (decision, targetDevice, signerDevice) => {
        revokeCalls += 1;
        assert.equal(decision.status, "revoke_device");
        assert.equal(targetDevice.device_id, bob.deviceId);
        assert.equal(signerDevice.device_id, alice.deviceId);
        return targetRecord({ revoked_at: decision.revocation.revoked_at });
      },
    },
  );

  assert.equal(result.status, "device_revoked");
  assert.equal(result.status === "device_revoked" ? result.decision.keyRotation.reason : "", "device_revoked");
  assert.equal(activateCalls, 0);
  assert.equal(revokeCalls, 1);
});

test("device lifecycle mutation service does not mutate invalid or untrusted intake", async () => {
  let targetLoads = 0;
  let mutations = 0;

  const result = await applyTrustedDeviceLifecycleMutation("{bad-json", {
    intakeTrustedEvent: () => ({ status: "invalid_envelope" }),
    loadTargetDevice: () => {
      targetLoads += 1;
      return null;
    },
    activateDevice: () => {
      mutations += 1;
      return targetRecord();
    },
    revokeDevice: () => {
      mutations += 1;
      return targetRecord();
    },
  });

  assert.equal(result.status, "invalid_envelope");
  assert.equal(targetLoads, 0);
  assert.equal(mutations, 0);
});

test("device lifecycle mutation service treats matching link approval as replay", async () => {
  const envelope = await linkEnvelope();
  let mutations = 0;

  const result = await applyTrustedDeviceLifecycleMutation(
    vectors.identityDevice.deviceLinkApprovalEnvelopeJson,
    {
      intakeTrustedEvent: () => storedIntake(envelope),
      loadTargetDevice: () => targetRecord(),
      activateDevice: () => {
        mutations += 1;
        return targetRecord();
      },
      revokeDevice: () => {
        mutations += 1;
        return targetRecord();
      },
    },
  );

  assert.equal(result.status, "replay");
  assert.equal(result.status === "replay" ? result.decision.keyRotation.required : true, false);
  assert.equal(mutations, 0);
});

test("device lifecycle mutation service rejects target key mismatch before mutation", async () => {
  const envelope = await linkEnvelope();
  let mutations = 0;

  const result = await applyTrustedDeviceLifecycleMutation(
    vectors.identityDevice.deviceLinkApprovalEnvelopeJson,
    {
      intakeTrustedEvent: () => storedIntake(envelope),
      loadTargetDevice: () => targetRecord({ device_public_key: alice.devicePublicKey }),
      activateDevice: () => {
        mutations += 1;
        return targetRecord();
      },
      revokeDevice: () => {
        mutations += 1;
        return targetRecord();
      },
    },
  );

  assert.equal(result.status, "target_key_mismatch");
  assert.equal(mutations, 0);
});

test("device lifecycle mutation service rejects account identity mismatch before mutation", async () => {
  const envelope = await linkEnvelope();
  let mutations = 0;

  const result = await applyTrustedDeviceLifecycleMutation(
    vectors.identityDevice.deviceLinkApprovalEnvelopeJson,
    {
      intakeTrustedEvent: () => ({
        ...storedIntake(envelope),
        ownership: {
          status: "trusted" as const,
          signerDevice: signerRecord({ identity_public_key: bob.identityPublicKey }),
        },
      }),
      loadTargetDevice: () => null,
      activateDevice: () => {
        mutations += 1;
        return targetRecord();
      },
      revokeDevice: () => {
        mutations += 1;
        return targetRecord();
      },
    },
  );

  assert.equal(result.status, "account_identity_key_mismatch");
  assert.equal(mutations, 0);
});

test("device lifecycle production mutation path activates target transactionally", async () => {
  const db = new FakeLifecycleDb([signerRecord()]);
  const pool = new FakeLifecyclePool(db);

  const result = await applyTrustedDeviceLifecycleMutationForUserWithPool(
    101,
    vectors.identityDevice.deviceLinkApprovalEnvelopeJson,
    pool,
  );

  assert.equal(result.status, "device_activated");
  assert.equal(db.events.length, 1);
  assert.equal(db.identityDevices.length, 2);
  assert.equal(db.identityDevices.some((device) => (
    device.device_id === bob.deviceId
    && device.signing_public_key === bob.signingPublicKey
    && device.revoked_at === null
  )), true);
  assert.deepEqual(db.locks, [`device-lifecycle:101:${alice.accountId}:${bob.deviceId}`]);

  assert.equal(db.clients.length, 1);
  assert.equal(statementRan(db.clients[0], "BEGIN"), true);
  assert.equal(statementRan(db.clients[0], "COMMIT"), true);
  assert.equal(statementRan(db.clients[0], "ROLLBACK"), false);
  assert.equal(db.clients[0].released, true);
});

test("device lifecycle production mutation path requires app-account-bound signer", async () => {
  const db = new FakeLifecycleDb([signerRecord()], []);
  const pool = new FakeLifecyclePool(db);

  const result = await applyTrustedDeviceLifecycleMutationForUserWithPool(
    101,
    vectors.identityDevice.deviceLinkApprovalEnvelopeJson,
    pool,
  );

  assert.equal(result.status, "signer_not_found");
  assert.equal(db.events.length, 0);
  assert.equal(db.identityDevices.length, 1);
  assert.deepEqual(db.locks, []);
  assert.match(db.clients[0].statements.join("\n"), /JOIN app_accounts/);
  assert.equal(statementRan(db.clients[0], "COMMIT"), true);
});

test("device lifecycle production mutation path rolls back and retries activation races as replay", async () => {
  const db = new FakeLifecycleDb([signerRecord()]);
  db.conflictNextActivation = true;
  db.afterNextRollback = () => {
    db.identityDevices.push({ ...targetRecord(), id: 99 });
  };
  const pool = new FakeLifecyclePool(db);

  const result = await applyTrustedDeviceLifecycleMutationForUserWithPool(
    101,
    vectors.identityDevice.deviceLinkApprovalEnvelopeJson,
    pool,
  );

  assert.equal(result.status, "replay");
  assert.equal(db.events.length, 1);
  assert.equal(db.identityDevices.filter((device) => device.device_id === bob.deviceId).length, 1);
  assert.equal(db.clients.length, 2);
  assert.equal(statementRan(db.clients[0], "ROLLBACK"), true);
  assert.equal(statementRan(db.clients[1], "COMMIT"), true);
  assert.equal(db.clients.every((client) => client.released), true);
});

test("device lifecycle production mutation path rolls back and retries revoke races as replay", async () => {
  const db = new FakeLifecycleDb([signerRecord(), targetRecord()]);
  db.conflictNextRevoke = true;
  db.afterNextRollback = () => {
    const target = db.identityDevices.find((device) => device.device_id === bob.deviceId);
    if (target) {
      target.revoked_at = "2026-05-22T00:05:00.000Z";
    }
  };
  const pool = new FakeLifecyclePool(db);

  const result = await applyTrustedDeviceLifecycleMutationForUserWithPool(
    101,
    vectors.identityDevice.deviceRevokeEventEnvelopeJson,
    pool,
  );

  assert.equal(result.status, "replay");
  assert.equal(db.events.length, 1);
  assert.equal(db.identityDevices.find((device) => device.device_id === bob.deviceId)?.revoked_at, "2026-05-22T00:05:00.000Z");
  assert.equal(db.clients.length, 2);
  assert.equal(statementRan(db.clients[0], "ROLLBACK"), true);
  assert.equal(statementRan(db.clients[1], "COMMIT"), true);
  assert.equal(db.clients.every((client) => client.released), true);
});
