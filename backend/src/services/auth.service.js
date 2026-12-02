import bcrypt from "bcrypt";
import { env } from "../config/env.js";
import { withTransaction } from "../config/db.js";
import * as userRepo from "../repositories/user.repository.js";
import * as tokenRepo from "../repositories/refreshToken.repository.js";
import { ApiError } from "../utils/ApiError.js";
import {
  generateRefreshToken,
  hashToken,
  refreshTokenExpiry,
  signAccessToken,
} from "../utils/tokens.js";

// Compared against when the email is unknown, so a login attempt takes the
// same time whether or not the account exists (no user enumeration by timing).
const DUMMY_HASH = bcrypt.hashSync("dummy-password-for-timing", env.BCRYPT_ROUNDS);

// A refresh token revoked this recently is probably a harmless race between two
// browser tabs refreshing at once, not a stolen token being replayed.
const REUSE_GRACE_MS = 60 * 1000;

const BLOCKED_MESSAGE = "Your account has been blocked. Please contact support.";

/** API shape of a user (camelCase, no secrets). */
export function toUserDto(row) {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    phone: row.phone,
    role: row.role,
    status: row.status,
    createdAt: row.created_at,
  };
}

export async function register({ name, email, phone, password }, meta) {
  if (await userRepo.emailExists(email)) {
    throw ApiError.conflict("An account with this email already exists");
  }
  const passwordHash = await bcrypt.hash(password, env.BCRYPT_ROUNDS);
  // Public sign-up always creates customers; admins come from scripts/create-admin.js.
  const user = await userRepo.create({ name, email, phone, passwordHash, role: "CUSTOMER" });
  const session = await startSession(user, meta);
  return { user: toUserDto(user), session };
}

export async function login({ email, password }, meta) {
  const user = await userRepo.findByEmailWithPassword(email);
  const passwordOk = await bcrypt.compare(password, user?.password_hash ?? DUMMY_HASH);

  if (!user || !passwordOk) {
    throw ApiError.unauthorized("Invalid email or password");
  }
  if (user.status === "BLOCKED") {
    throw ApiError.forbidden(BLOCKED_MESSAGE);
  }

  const session = await startSession(user, meta);
  return { user: toUserDto(user), session };
}

/**
 * Swaps a valid refresh token for a new access + refresh token pair (rotation).
 * Presenting an already-used token outside the grace window is treated as
 * theft: every session of that user is revoked.
 */
export async function refresh(rawToken, meta) {
  if (!rawToken) throw ApiError.unauthorized("Session expired, please log in again");

  // Decide inside the transaction, throw after it commits, so revocations stick.
  const outcome = await withTransaction(async (client) => {
    const stored = await tokenRepo.findByHashForUpdate(hashToken(rawToken), client);
    if (!stored) return { error: "invalid" };

    if (stored.revoked_at) {
      // Logged out, blocked, or already caught as stolen: just reject.
      if (stored.revoked_reason !== "ROTATED") return { error: "invalid" };

      const rotatedAgo = Date.now() - new Date(stored.revoked_at).getTime();
      if (rotatedAgo <= REUSE_GRACE_MS) {
        // Another tab just rotated this token and the browser already has the
        // new cookies: fail this call but don't clear them.
        return { error: "stale" };
      }
      // A token rotated long ago is being replayed: assume it was stolen.
      await tokenRepo.revokeAllForUser(stored.user_id, "REUSE_DETECTED", client);
      return { error: "invalid" };
    }
    if (new Date(stored.expires_at) <= new Date()) return { error: "invalid" };

    const user = await userRepo.findById(stored.user_id, client);
    if (!user) return { error: "invalid" };
    if (user.status === "BLOCKED") {
      await tokenRepo.revokeAllForUser(user.id, "BLOCKED", client);
      return { error: "blocked" };
    }

    await tokenRepo.revoke(stored.id, "ROTATED", client);
    const session = await startSession(user, meta, client);
    return { user, session };
  });

  if (outcome.error === "blocked") throw ApiError.forbidden(BLOCKED_MESSAGE);
  if (outcome.error === "stale") {
    const err = ApiError.unauthorized("Session was refreshed in another tab");
    err.keepCookies = true;
    throw err;
  }
  if (outcome.error) throw ApiError.unauthorized("Session expired, please log in again");
  return { user: toUserDto(outcome.user), session: outcome.session };
}

export async function logout(rawToken) {
  if (rawToken) await tokenRepo.revokeByHash(hashToken(rawToken), "LOGOUT");
}

export async function getCurrentUser(userId) {
  const user = await userRepo.findById(userId);
  if (!user) throw ApiError.unauthorized("Session expired, please log in again");
  if (user.status === "BLOCKED") throw ApiError.forbidden(BLOCKED_MESSAGE);
  return toUserDto(user);
}

async function startSession(user, meta = {}, db) {
  const refreshToken = generateRefreshToken();
  const refreshExpiresAt = refreshTokenExpiry();
  await tokenRepo.create(
    {
      userId: user.id,
      tokenHash: hashToken(refreshToken),
      expiresAt: refreshExpiresAt,
      userAgent: meta.userAgent,
      ipAddress: meta.ipAddress,
    },
    db
  );
  return { accessToken: signAccessToken(user), refreshToken, refreshExpiresAt };
}
