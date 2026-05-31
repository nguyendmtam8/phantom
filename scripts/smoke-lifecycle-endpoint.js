import { pool } from "../dist/models/db.js";
import { redis } from "../dist/models/redis.js";
import {
  issueDeviceLifecycleAppAuthToken,
  revokeDeviceLifecycleAppAuthTokensForDevice,
} from "../dist/services/deviceLifecycleAppTokenService.js";
import {
  DEVICE_LIFECYCLE_APP_AUTH_HTTP_SCHEME,
} from "../dist/services/deviceLifecycleAppAuth.js";
import {
  deviceLifecycleRateLimitKey,
} from "../dist/services/deviceLifecycleRateLimiter.js";

const BASE_URL = process.env.PHANTOM_SMOKE_BASE_URL || "http://localhost:3001";
const TG_ID = 880000000000001;
const ACCOUNT_ID = "acct_lifecycle_smoke";
const DEVICE_ID = "dev_lifecycle_smoke";
const IDENTITY_PUBLIC_KEY = "BAchzjDVWHcGXmMKI_6KrW4vN1nHtlu9GIZUOsS9NkbrobS8wouQaD6ToEhQ6f2sUykvs3m4gAsujrZRUnjH_2I";
const DEVICE_PUBLIC_KEY = "BGY8DDcNg6NtYBSUMC7vFxfLbY-wiTwOU5bfvhETtXiAJOFVWi4LyZtt0imT-AJihRh9uAYyEcBo0rpt9dHhWIQ";
const SIGNING_PUBLIC_KEY = "BCzgBBPq0Wy58DHJDa1TgWORg45s7yPA0o3OzOrLlT4Kqorl_Gugm5FRLO2TzIeIRvPRve1gjbwUO6Tf0c4M3UM";

function endpointUrl() {
  return `${BASE_URL.replace(/\/$/, "")}/api/me/device-lifecycle/events`;
}

async function postLifecycle(headers = {}, body = {}) {
  const res = await fetch(endpointUrl(), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...headers,
    },
    body: JSON.stringify(body),
  });
  const text = await res.text();
  let json;
  try {
    json = text ? JSON.parse(text) : null;
  } catch {
    json = null;
  }
  return {
    status: res.status,
    json,
    retryAfter: res.headers.get("retry-after"),
  };
}

function requireResponse(actual, expectedStatus, expectedError, label) {
  if (
    actual.status !== expectedStatus
    || !actual.json
    || actual.json.ok !== false
    || actual.json.error !== expectedError
  ) {
    throw new Error(`${label}: expected ${expectedStatus}/${expectedError}, got ${actual.status}/${JSON.stringify(actual.json)}`);
  }
}

async function createSmokeDevice() {
  const userRes = await pool.query(
    `INSERT INTO users (tg_id)
     VALUES ($1)
     ON CONFLICT (tg_id) DO UPDATE SET tg_id = EXCLUDED.tg_id
     RETURNING id`,
    [TG_ID],
  );
  const userId = Number(userRes.rows[0]?.id);
  if (!Number.isSafeInteger(userId) || userId <= 0) {
    throw new Error("smoke_user_create_failed");
  }

  await pool.query(
    `INSERT INTO identity_devices
       (user_id, account_id, device_id, identity_public_key, device_public_key, signing_public_key, revoked_at, last_seen_at)
     VALUES ($1, $2, $3, $4, $5, $6, NULL, NOW())
     ON CONFLICT (user_id, device_id) DO UPDATE
       SET account_id = EXCLUDED.account_id,
           identity_public_key = EXCLUDED.identity_public_key,
           device_public_key = EXCLUDED.device_public_key,
           signing_public_key = EXCLUDED.signing_public_key,
           revoked_at = NULL,
           last_seen_at = NOW()`,
    [
      userId,
      ACCOUNT_ID,
      DEVICE_ID,
      IDENTITY_PUBLIC_KEY,
      DEVICE_PUBLIC_KEY,
      SIGNING_PUBLIC_KEY,
    ],
  );

  await pool.query(
    `INSERT INTO app_accounts (user_id, account_id, identity_public_key, disabled_at, last_seen_at)
     VALUES ($1, $2, $3, NULL, NOW())
     ON CONFLICT (account_id) DO UPDATE
       SET user_id = EXCLUDED.user_id,
           identity_public_key = EXCLUDED.identity_public_key,
           disabled_at = NULL,
           last_seen_at = NOW()`,
    [userId, ACCOUNT_ID, IDENTITY_PUBLIC_KEY],
  );

  return userId;
}

async function cleanupSmokeDevice(userId) {
  const input = { userId, account_id: ACCOUNT_ID, device_id: DEVICE_ID };
  await revokeDeviceLifecycleAppAuthTokensForDevice(pool, input).catch(() => undefined);
  await pool.query(
    "DELETE FROM device_lifecycle_auth_tokens WHERE user_id = $1 AND account_id = $2 AND device_id = $3",
    [userId, ACCOUNT_ID, DEVICE_ID],
  ).catch(() => undefined);
  await pool.query(
    "DELETE FROM identity_devices WHERE user_id = $1 AND account_id = $2 AND device_id = $3",
    [userId, ACCOUNT_ID, DEVICE_ID],
  ).catch(() => undefined);
  await pool.query(
    "DELETE FROM app_accounts WHERE user_id = $1 AND account_id = $2",
    [userId, ACCOUNT_ID],
  ).catch(() => undefined);
  await pool.query(
    "DELETE FROM users WHERE id = $1 AND tg_id = $2",
    [userId, TG_ID],
  ).catch(() => undefined);
  await redis.del(deviceLifecycleRateLimitKey(userId)).catch(() => undefined);
}

async function main() {
  let userId = null;
  try {
    userId = await createSmokeDevice();
    const tokenResult = await issueDeviceLifecycleAppAuthToken(
      pool,
      { userId, account_id: ACCOUNT_ID, device_id: DEVICE_ID },
      { ttlMs: 120_000 },
    );
    if (tokenResult.status !== "issued") {
      throw new Error(`smoke_token_issue_failed:${tokenResult.status}`);
    }

    const authHeader = {
      Authorization: `${DEVICE_LIFECYCLE_APP_AUTH_HTTP_SCHEME} ${tokenResult.token}`,
    };

    requireResponse(await postLifecycle(), 401, "auth_required", "missing auth");
    requireResponse(
      await postLifecycle({ Authorization: `${DEVICE_LIFECYCLE_APP_AUTH_HTTP_SCHEME} short` }),
      401,
      "auth_invalid",
      "bad auth",
    );
    requireResponse(
      await postLifecycle({ ...authHeader, "X-Init-Data": "telegram-smoke" }),
      401,
      "auth_invalid",
      "telegram artifact",
    );

    await redis.del(deviceLifecycleRateLimitKey(userId));
    requireResponse(await postLifecycle(authHeader, {}), 400, "bad_payload", "malformed body");

    await redis.del(deviceLifecycleRateLimitKey(userId));
    let limited = null;
    for (let i = 0; i < 11; i += 1) {
      const response = await postLifecycle(authHeader, {});
      if (response.status === 429) {
        limited = response;
        break;
      }
    }
    requireResponse(limited ?? { status: 0, json: null }, 429, "rate_limited", "rate limit");
    if (!limited.retryAfter) {
      throw new Error("rate limit: missing Retry-After");
    }

    console.log("ok lifecycle endpoint smoke passed");
  } finally {
    if (userId !== null) {
      await cleanupSmokeDevice(userId);
    }
    await pool.end().catch(() => undefined);
    redis.disconnect();
  }
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});
