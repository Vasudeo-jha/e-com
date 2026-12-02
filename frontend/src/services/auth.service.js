import { api, ApiRequestError } from "@/lib/api";

// Calls to /api/v1/auth. Components use the hooks in hooks/use-auth.js instead.

export async function login({ email, password }) {
  const { data } = await api("/auth/login", { method: "POST", body: { email, password } });
  return data.user;
}

export async function register({ name, email, phone, password }) {
  const { data } = await api("/auth/register", {
    method: "POST",
    body: { name, email, phone: phone || undefined, password },
  });
  return data.user;
}

export async function logout() {
  await api("/auth/logout", { method: "POST" });
}

/** The logged-in user, or null for guests. */
export async function getCurrentUser() {
  try {
    const { data } = await api("/auth/me");
    return data.user;
  } catch (err) {
    if (err instanceof ApiRequestError && (err.status === 401 || err.status === 403)) return null;
    throw err;
  }
}
