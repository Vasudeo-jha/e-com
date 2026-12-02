import { NextResponse } from "next/server";
import {
  ADMIN_PREFIX,
  CUSTOMER_ONLY_PREFIXES,
  GUEST_ONLY_PATHS,
  adminRoutes,
  routes,
} from "@/lib/routes";

// Fast, optimistic redirects before a protected page renders. This is for a
// better experience only: the JWT signature is NOT verified here (the secret
// stays on the backend), so a forged cookie can at most reach an empty admin
// shell. The backend checks every API call, and RequireAuth re-checks with
// /auth/me on the client.

const ACCESS_COOKIE = "access_token";
const REFRESH_COOKIE = "refresh_token";

export function proxy(request) {
  const { pathname, search } = request.nextUrl;
  const role = readRole(request.cookies.get(ACCESS_COOKIE)?.value);
  // An expired access token with a refresh cookie is still a session: the
  // client will renew it on its first API call.
  const hasSession = !!role || request.cookies.has(REFRESH_COOKIE);

  const isAdminPath = matches(pathname, ADMIN_PREFIX);
  const isCustomerOnly = CUSTOMER_ONLY_PREFIXES.some((prefix) => matches(pathname, prefix));

  if ((isAdminPath || isCustomerOnly) && !hasSession) {
    const url = new URL(routes.login, request.url);
    url.searchParams.set("next", pathname + search);
    return NextResponse.redirect(url);
  }

  if (isAdminPath && role && role !== "ADMIN") {
    return NextResponse.redirect(new URL(routes.home, request.url));
  }

  if (GUEST_ONLY_PATHS.includes(pathname) && role) {
    const home = role === "ADMIN" ? adminRoutes.dashboard : routes.home;
    return NextResponse.redirect(new URL(home, request.url));
  }

  return NextResponse.next();
}

// Matchers must be literal values (they are read at build time).
// Keep in sync with ADMIN_PREFIX / CUSTOMER_ONLY_PREFIXES / GUEST_ONLY_PATHS in lib/routes.js.
export const config = {
  matcher: [
    "/admin",
    "/admin/:path*",
    "/checkout/:path*",
    "/orders/:path*",
    "/account/:path*",
    "/login",
    "/register",
  ],
};

function matches(pathname, prefix) {
  return pathname === prefix || pathname.startsWith(`${prefix}/`);
}

/** Role from an unexpired access token, without verifying the signature. */
function readRole(token) {
  if (!token) return null;
  try {
    const payload = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
    const claims = JSON.parse(atob(payload));
    if (typeof claims.exp !== "number" || claims.exp * 1000 <= Date.now()) return null;
    return claims.role ?? null;
  } catch {
    return null;
  }
}
