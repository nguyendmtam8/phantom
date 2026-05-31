#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

import {
  DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_CHALLENGE_API_PATH,
  DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_RATE_LIMIT_KEY_PREFIX,
  DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_SUBMIT_API_PATH,
} from "../dist/services/deviceLifecycleTokenBootstrapApiContract.js";
import {
  DEVICE_LIFECYCLE_APP_AUTH_HTTP_SCHEME,
} from "../dist/services/deviceLifecycleAppAuth.js";

const BASE_URL = process.env.PHANTOM_SMOKE_BASE_URL || "http://localhost:3001";
const EXPECT_MOUNTED = /^(1|true|mounted)$/i.test(
  process.env.PHANTOM_EXPECT_TOKEN_BOOTSTRAP_MOUNTED || "",
);
const EXPECT_DISABLED = /^(1|true|disabled)$/i.test(
  process.env.PHANTOM_EXPECT_TOKEN_BOOTSTRAP_DISABLED || "",
);
const FAKE_APP_TOKEN = "A".repeat(43);
const TOKEN_BOOTSTRAP_SMOKE_TG_ID = 880000000000002;
const TOKEN_BOOTSTRAP_SMOKE_ACCOUNT_ID = "acct_token_bootstrap_smoke";
const TOKEN_BOOTSTRAP_SMOKE_DEVICE_ID = "dev_token_bootstrap_smoke";
const TOKEN_BOOTSTRAP_SMOKE_IDENTITY_PUBLIC_KEY =
  "BAchzjDVWHcGXmMKI_6KrW4vN1nHtlu9GIZUOsS9NkbrobS8wouQaD6ToEhQ6f2sUykvs3m4gAsujrZRUnjH_2I";
const TOKEN_BOOTSTRAP_SMOKE_DEVICE_PUBLIC_KEY =
  "BGY8DDcNg6NtYBSUMC7vFxfLbY-wiTwOU5bfvhETtXiAJOFVWi4LyZtt0imT-AJihRh9uAYyEcBo0rpt9dHhWIQ";
const TOKEN_BOOTSTRAP_SMOKE_SIGNING_PUBLIC_KEY =
  "BCzgBBPq0Wy58DHJDa1TgWORg45s7yPA0o3OzOrLlT4Kqorl_Gugm5FRLO2TzIeIRvPRve1gjbwUO6Tf0c4M3UM";

function endpointUrl(apiPath) {
  return `${BASE_URL.replace(/\/$/, "")}${apiPath}`;
}

async function postJson(apiPath, headers = {}, body = {}) {
  const res = await fetch(endpointUrl(apiPath), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...headers,
    },
    body: JSON.stringify(body),
  });
  const text = await res.text();
  let json = null;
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
    throw new Error(
      `${label}: expected ${expectedStatus}/${expectedError}, got ${actual.status}/${JSON.stringify(actual.json)}`,
    );
  }
}

function challengeBody() {
  return {
    action: "self-token-issue",
    account_id: TOKEN_BOOTSTRAP_SMOKE_ACCOUNT_ID,
    requester_device_id: TOKEN_BOOTSTRAP_SMOKE_DEVICE_ID,
    target_device_id: TOKEN_BOOTSTRAP_SMOKE_DEVICE_ID,
  };
}

function submitBody() {
  return {
    envelope: "signed-bootstrap-envelope-smoke",
  };
}

function bodyFor(apiPath) {
  return apiPath === DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_CHALLENGE_API_PATH
    ? challengeBody()
    : submitBody();
}

async function requireUnmounted(apiPath, label) {
  requireResponse(
    await postJson(apiPath, {}, bodyFor(apiPath)),
    404,
    "not_found",
    `${label} missing auth while unmounted`,
  );
  requireResponse(
    await postJson(
      apiPath,
      { Authorization: `${DEVICE_LIFECYCLE_APP_AUTH_HTTP_SCHEME} ${FAKE_APP_TOKEN}` },
      bodyFor(apiPath),
    ),
    404,
    "not_found",
    `${label} app auth while unmounted`,
  );
  requireResponse(
    await postJson(
      apiPath,
      {
        Authorization: `${DEVICE_LIFECYCLE_APP_AUTH_HTTP_SCHEME} ${FAKE_APP_TOKEN}`,
        "X-Init-Data": "telegram-smoke",
      },
      bodyFor(apiPath),
    ),
    404,
    "not_found",
    `${label} telegram artifact while unmounted`,
  );
}

async function requireMountedAuthPreflight(apiPath, label) {
  requireResponse(
    await postJson(apiPath, {}, bodyFor(apiPath)),
    401,
    "auth_required",
    `${label} missing auth while mounted`,
  );
  requireResponse(
    await postJson(
      apiPath,
      { Authorization: `${DEVICE_LIFECYCLE_APP_AUTH_HTTP_SCHEME} short` },
      bodyFor(apiPath),
    ),
    401,
    "auth_invalid",
    `${label} bad auth while mounted`,
  );
  requireResponse(
    await postJson(
      apiPath,
      {
        Authorization: `${DEVICE_LIFECYCLE_APP_AUTH_HTTP_SCHEME} ${FAKE_APP_TOKEN}`,
        "X-Init-Data": "telegram-smoke",
      },
      bodyFor(apiPath),
    ),
    401,
    "auth_invalid",
    `${label} telegram artifact while mounted`,
  );
}

async function createTokenBootstrapSmokeDevice() {
  const [{ pool }, { redis }, tokenService, rateLimiter] = await Promise.all([
    import("../dist/models/db.js"),
    import("../dist/models/redis.js"),
    import("../dist/services/deviceLifecycleAppTokenService.js"),
    import("../dist/services/deviceLifecycleRateLimiter.js"),
  ]);

  const userRes = await pool.query(
    `INSERT INTO users (tg_id)
     VALUES ($1)
     ON CONFLICT (tg_id) DO UPDATE SET tg_id = EXCLUDED.tg_id
     RETURNING id`,
    [TOKEN_BOOTSTRAP_SMOKE_TG_ID],
  );
  const userId = Number(userRes.rows[0]?.id);
  if (!Number.isSafeInteger(userId) || userId <= 0) {
    throw new Error("token_bootstrap_smoke_user_create_failed");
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
      TOKEN_BOOTSTRAP_SMOKE_ACCOUNT_ID,
      TOKEN_BOOTSTRAP_SMOKE_DEVICE_ID,
      TOKEN_BOOTSTRAP_SMOKE_IDENTITY_PUBLIC_KEY,
      TOKEN_BOOTSTRAP_SMOKE_DEVICE_PUBLIC_KEY,
      TOKEN_BOOTSTRAP_SMOKE_SIGNING_PUBLIC_KEY,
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
    [userId, TOKEN_BOOTSTRAP_SMOKE_ACCOUNT_ID, TOKEN_BOOTSTRAP_SMOKE_IDENTITY_PUBLIC_KEY],
  );

  const tokenResult = await tokenService.issueDeviceLifecycleAppAuthToken(
    pool,
    {
      userId,
      account_id: TOKEN_BOOTSTRAP_SMOKE_ACCOUNT_ID,
      device_id: TOKEN_BOOTSTRAP_SMOKE_DEVICE_ID,
    },
    { ttlMs: 120_000 },
  );
  if (tokenResult.status !== "issued") {
    throw new Error(`token_bootstrap_smoke_token_issue_failed:${tokenResult.status}`);
  }

  return {
    userId,
    token: tokenResult.token,
    cleanup: async () => {
      const input = {
        userId,
        account_id: TOKEN_BOOTSTRAP_SMOKE_ACCOUNT_ID,
        device_id: TOKEN_BOOTSTRAP_SMOKE_DEVICE_ID,
      };
      await tokenService.revokeDeviceLifecycleAppAuthTokensForDevice(pool, input).catch(() => undefined);
      await pool.query(
        "DELETE FROM device_lifecycle_auth_tokens WHERE user_id = $1 AND account_id = $2 AND device_id = $3",
        [userId, TOKEN_BOOTSTRAP_SMOKE_ACCOUNT_ID, TOKEN_BOOTSTRAP_SMOKE_DEVICE_ID],
      ).catch(() => undefined);
      await pool.query(
        "DELETE FROM identity_devices WHERE user_id = $1 AND account_id = $2 AND device_id = $3",
        [userId, TOKEN_BOOTSTRAP_SMOKE_ACCOUNT_ID, TOKEN_BOOTSTRAP_SMOKE_DEVICE_ID],
      ).catch(() => undefined);
      await pool.query(
        "DELETE FROM app_accounts WHERE user_id = $1 AND account_id = $2",
        [userId, TOKEN_BOOTSTRAP_SMOKE_ACCOUNT_ID],
      ).catch(() => undefined);
      await pool.query(
        "DELETE FROM users WHERE id = $1 AND tg_id = $2",
        [userId, TOKEN_BOOTSTRAP_SMOKE_TG_ID],
      ).catch(() => undefined);
      await redis.del(rateLimiter.deviceLifecycleRateLimitKey(userId)).catch(() => undefined);
      await redis.del(rateLimiter.deviceLifecycleRateLimitKey(
        userId,
        DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_RATE_LIMIT_KEY_PREFIX,
      )).catch(() => undefined);
      await pool.end().catch(() => undefined);
      redis.disconnect();
    },
  };
}

async function requireMountedDisabled(checks) {
  let smoke = null;
  try {
    smoke = await createTokenBootstrapSmokeDevice();
    const authHeader = {
      Authorization: `${DEVICE_LIFECYCLE_APP_AUTH_HTTP_SCHEME} ${smoke.token}`,
    };

    for (const [apiPath, label] of checks) {
      requireResponse(
        await postJson(apiPath, authHeader, bodyFor(apiPath)),
        409,
        "bootstrap_not_enabled",
        `${label} valid auth while disabled`,
      );
    }
  } finally {
    await smoke?.cleanup();
  }
}

function assertServerBundleHasNoTokenBootstrapMount() {
  const serverBundle = path.join(process.cwd(), "dist", "api", "server.js");
  const source = fs.readFileSync(serverBundle, "utf8");
  const forbiddenMarkers = [
    "deviceLifecycleTokenBootstrapRuntimeWiring",
    "createDeviceLifecycleTokenBootstrapRuntimeRouter",
    "/api/me/device-lifecycle/token-bootstrap",
    "token-bootstrap",
  ];
  for (const marker of forbiddenMarkers) {
    if (source.includes(marker)) {
      throw new Error(`server bundle unexpectedly contains token-bootstrap marker: ${marker}`);
    }
  }
}

function assertServerBundleHasNoTokenBootstrapRuntime() {
  const serverBundle = path.join(process.cwd(), "dist", "api", "server.js");
  const source = fs.readFileSync(serverBundle, "utf8");
  const forbiddenMarkers = [
    "deviceLifecycleTokenBootstrapRuntimeWiring",
    "createDeviceLifecycleTokenBootstrapRuntimeRouter",
    "executeDeviceLifecycleTokenBootstrapTransaction",
    "issueDeviceLifecycleAppAuthToken",
    "rotateDeviceLifecycleAppAuthToken",
  ];
  for (const marker of forbiddenMarkers) {
    if (source.includes(marker)) {
      throw new Error(`server bundle unexpectedly contains token-bootstrap runtime marker: ${marker}`);
    }
  }
}

function inferServerBundleTokenBootstrapSmokeMode() {
  const serverBundle = path.join(process.cwd(), "dist", "api", "server.js");
  const source = fs.readFileSync(serverBundle, "utf8");
  if (
    source.includes("deviceLifecycleTokenBootstrapAuthPreflightRuntimeWiring")
    || source.includes("createDeviceLifecycleTokenBootstrapAuthPreflightRuntimeRouter")
  ) {
    assertServerBundleHasNoTokenBootstrapRuntime();
    return "disabled";
  }
  assertServerBundleHasNoTokenBootstrapMount();
  return "unmounted";
}

async function main() {
  const checks = [
    [DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_CHALLENGE_API_PATH, "challenge endpoint"],
    [DEVICE_LIFECYCLE_TOKEN_BOOTSTRAP_SUBMIT_API_PATH, "submit endpoint"],
  ];

  if (EXPECT_DISABLED) {
    assertServerBundleHasNoTokenBootstrapRuntime();
    for (const [apiPath, label] of checks) {
      await requireMountedAuthPreflight(apiPath, label);
    }
    await requireMountedDisabled(checks);
    console.log("ok token bootstrap endpoint smoke passed (mounted disabled)");
    return;
  }

  if (EXPECT_MOUNTED) {
    assertServerBundleHasNoTokenBootstrapRuntime();
    for (const [apiPath, label] of checks) {
      await requireMountedAuthPreflight(apiPath, label);
    }
    console.log("ok token bootstrap endpoint smoke passed (mounted auth preflight)");
    return;
  }

  const inferredMode = inferServerBundleTokenBootstrapSmokeMode();
  if (inferredMode === "disabled") {
    for (const [apiPath, label] of checks) {
      await requireMountedAuthPreflight(apiPath, label);
    }
    await requireMountedDisabled(checks);
    console.log("ok token bootstrap endpoint smoke passed (mounted disabled)");
    return;
  }

  for (const [apiPath, label] of checks) {
    await requireUnmounted(apiPath, label);
  }
  console.log("ok token bootstrap endpoint smoke passed (unmounted)");
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});
