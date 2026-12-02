import { query } from "../config/db.js";

// revoked_reason: ROTATED (swapped for a new token on refresh), LOGOUT,
// REUSE_DETECTED (an old token was replayed, so every session was ended), BLOCKED.

export async function create({ userId, tokenHash, expiresAt, userAgent, ipAddress }, db = { query }) {
  await db.query(
    `INSERT INTO refresh_tokens (user_id, token_hash, expires_at, user_agent, ip_address)
     VALUES ($1, $2, $3, $4, $5)`,
    [userId, tokenHash, expiresAt, userAgent?.slice(0, 500) ?? null, ipAddress ?? null]
  );
}

/** Locks the row so two concurrent refreshes with the same token can't both succeed. */
export async function findByHashForUpdate(tokenHash, db) {
  const { rows } = await db.query(
    `SELECT id, user_id, expires_at, revoked_at, revoked_reason
     FROM refresh_tokens WHERE token_hash = $1
     FOR UPDATE`,
    [tokenHash]
  );
  return rows[0] ?? null;
}

export async function revoke(id, reason, db = { query }) {
  await db.query(
    `UPDATE refresh_tokens SET revoked_at = NOW(), revoked_reason = $2
     WHERE id = $1 AND revoked_at IS NULL`,
    [id, reason]
  );
}

export async function revokeByHash(tokenHash, reason) {
  await query(
    `UPDATE refresh_tokens SET revoked_at = NOW(), revoked_reason = $2
     WHERE token_hash = $1 AND revoked_at IS NULL`,
    [tokenHash, reason]
  );
}

/** Ends every active session of the user. */
export async function revokeAllForUser(userId, reason, db = { query }) {
  await db.query(
    `UPDATE refresh_tokens SET revoked_at = NOW(), revoked_reason = $2
     WHERE user_id = $1 AND revoked_at IS NULL`,
    [userId, reason]
  );
}
