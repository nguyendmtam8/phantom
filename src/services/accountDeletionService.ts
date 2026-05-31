// ============================================================
// Account deletion — required by Apple App Store & Google Play
// ============================================================
//
// Permanently deletes a user's account and ALL associated server data.
// Deleting the `users` row cascades (ON DELETE CASCADE) to app_accounts,
// identity_devices, device_tokens, push_tokens, device_lifecycle_auth_tokens,
// and device_lifecycle_token_bootstrap_challenges. `device_lifecycle_events` is
// keyed by account_id (no user_id FK), so it is removed explicitly in the same
// transaction. Message/session/attachment content is never persisted, so there
// is nothing else to purge server-side.

import { pool } from "../models/db.js";

export async function deleteUserAccount(userId: number, accountId?: string): Promise<void> {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    if (accountId) {
      await client.query("DELETE FROM device_lifecycle_events WHERE account_id = $1", [accountId]);
    }
    await client.query("DELETE FROM users WHERE id = $1", [userId]);
    await client.query("COMMIT");
  } catch (err) {
    await client.query("ROLLBACK");
    throw err;
  } finally {
    client.release();
  }
}
