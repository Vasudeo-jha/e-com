import * as authService from "../services/auth.service.js";
import { sendSuccess } from "../utils/response.js";
import { REFRESH_COOKIE, clearAuthCookies, setAuthCookies } from "../utils/cookies.js";

function clientMeta(req) {
  return { userAgent: req.get("user-agent"), ipAddress: req.ip };
}

export async function register(req, res) {
  const { user, session } = await authService.register(req.validated.body, clientMeta(req));
  setAuthCookies(res, session);
  sendSuccess(res, { statusCode: 201, message: "Account created", data: { user } });
}

export async function login(req, res) {
  const { user, session } = await authService.login(req.validated.body, clientMeta(req));
  setAuthCookies(res, session);
  sendSuccess(res, { message: "Logged in", data: { user } });
}

export async function refresh(req, res) {
  try {
    const { user, session } = await authService.refresh(req.cookies[REFRESH_COOKIE], clientMeta(req));
    setAuthCookies(res, session);
    sendSuccess(res, { message: "Session refreshed", data: { user } });
  } catch (err) {
    // An invalid/expired session ends in the browser too. Server errors (5xx)
    // keep the cookies so a temporary outage doesn't log everyone out.
    if ((err.statusCode === 401 || err.statusCode === 403) && !err.keepCookies) clearAuthCookies(res);
    throw err;
  }
}

export async function logout(req, res) {
  await authService.logout(req.cookies[REFRESH_COOKIE]);
  clearAuthCookies(res);
  sendSuccess(res, { message: "Logged out" });
}

export async function me(req, res) {
  const user = await authService.getCurrentUser(req.user.id);
  sendSuccess(res, { data: { user } });
}
