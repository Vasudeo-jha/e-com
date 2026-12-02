import { adminRoutes, routes } from "@/lib/routes";

/**
 * Where to send a user after login/register.
 * Honors ?next= only for same-site paths (blocks open redirects like
 * ?next=https://evil.com or ?next=//evil.com), and never sends a customer to /admin.
 */
export function postLoginRedirect(user, next) {
  const fallback = user?.role === "ADMIN" ? adminRoutes.dashboard : routes.home;
  if (!next || !next.startsWith("/") || next.startsWith("//") || next.startsWith("/\\")) {
    return fallback;
  }
  const isAdminPath = next === adminRoutes.root || next.startsWith(`${adminRoutes.root}/`);
  if (isAdminPath && user?.role !== "ADMIN") return routes.home;
  return next;
}

/** /login?next=<current path> */
export function loginUrl(next) {
  return next ? `${routes.login}?next=${encodeURIComponent(next)}` : routes.login;
}
