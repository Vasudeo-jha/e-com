import { ApiError } from "../utils/ApiError.js";
import { ACCESS_COOKIE } from "../utils/cookies.js";
import { verifyAccessToken } from "../utils/tokens.js";

/**
 * Requires a valid access token and sets req.user = { id, role }.
 * The token comes from the HTTP-only cookie; an `Authorization: Bearer` header
 * is also accepted (handy for Swagger and API testing).
 * On 401 the frontend calls POST /auth/refresh and retries.
 */
export function authenticate(req, _res, next) {
  const header = req.get("authorization");
  const token = req.cookies?.[ACCESS_COOKIE] || (header?.startsWith("Bearer ") ? header.slice(7) : null);

  if (!token) return next(ApiError.unauthorized());

  try {
    req.user = verifyAccessToken(token);
    next();
  } catch {
    next(ApiError.unauthorized("Session expired, please log in again"));
  }
}

/**
 * Allows the request only if req.user.role is one of `roles`.
 * Use after authenticate:  router.use(authenticate, requireRole("ADMIN"))
 */
export function requireRole(...roles) {
  return (req, _res, next) => {
    if (!req.user) return next(ApiError.unauthorized());
    if (!roles.includes(req.user.role)) return next(ApiError.forbidden());
    next();
  };
}
