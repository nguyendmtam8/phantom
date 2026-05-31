// ============================================================
// Push Token Service — FCM registration tokens (PostgreSQL)
// ============================================================
//
// Stores opaque FCM registration tokens per user. The token is globally unique:
// when the SAME physical device re-registers (e.g. after the user logs into a
// different account on it), ON CONFLICT(token) reassigns the row to the new
// user so a token is never delivered to two accounts at once.

import { pool } from "../models/db.js";

/** Upsert (create-or-reassign) a device's push token for a user. */
export async function upsertPushToken(
  userId: number,
  token: string,
  platform: string,
): Promise<void> {
  await pool.query(
    `INSERT INTO push_tokens (user_id, token, platform)
         VALUES ($1, $2, $3)
     ON CONFLICT (token) DO UPDATE
        SET user_id = EXCLUDED.user_id,
            platform = EXCLUDED.platform,
            updated_at = NOW()`,
    [userId, token, platform],
  );
}

/** All distinct push tokens registered for the given user ids. */
export async function getPushTokensForUsers(userIds: number[]): Promise<string[]> {
  if (userIds.length === 0) return [];
  const result = await pool.query<{ token: string }>(
    "SELECT token FROM push_tokens WHERE user_id = ANY($1::bigint[])",
    [userIds],
  );
  return result.rows.map((row) => row.token);
}

/** Remove every push token belonging to a user (best-effort cleanup). */
export async function removePushTokensForUser(userId: number): Promise<void> {
  await pool.query("DELETE FROM push_tokens WHERE user_id = $1", [userId]);
}

/** Remove a single push token by its value (used to prune dead FCM tokens). */
export async function removePushToken(token: string): Promise<void> {
  await pool.query("DELETE FROM push_tokens WHERE token = $1", [token]);
}
