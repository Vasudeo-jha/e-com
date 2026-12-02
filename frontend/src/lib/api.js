const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api/v1";

export class ApiRequestError extends Error {
  constructor(message, status, details) {
    super(message);
    this.name = "ApiRequestError";
    this.status = status;
    this.details = details;
  }
}

// Auth endpoints never trigger an automatic refresh (a 401 there is the answer).
const NO_REFRESH_PATHS = ["/auth/login", "/auth/register", "/auth/refresh", "/auth/logout"];

let refreshInFlight = null;
let onSessionExpired = () => {};

/** Called once when a request fails because the session can't be renewed. */
export function setSessionExpiredHandler(handler) {
  onSessionExpired = handler;
}

/**
 * Thin wrapper over native fetch.
 * - Sends/receives JSON (or FormData for file uploads)
 * - Includes HTTP-only auth cookies
 * - Unwraps the backend envelope { success, message, data, meta }
 * - On 401, renews the session once via POST /auth/refresh and retries
 * - Throws ApiRequestError on non-2xx responses
 *
 *   const { data, meta } = await api("/products", { params: { page: 1 } });
 *   await api("/cart/items", { method: "POST", body: { productId, quantity } });
 */
export async function api(path, options = {}) {
  let res = await send(path, options);

  if (res.status === 401 && !NO_REFRESH_PATHS.includes(path)) {
    await refreshSession();
    // Retry even if the refresh failed: another tab may have just renewed the
    // session, in which case the browser already holds fresh cookies.
    res = await send(path, options);
    if (res.status === 401) onSessionExpired();
  }

  return unwrap(res);
}

function send(path, { body, params, headers, ...options }) {
  const url = new URL(`${BASE_URL}${path}`);
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== "") {
        url.searchParams.set(key, value);
      }
    });
  }

  const isFormData = typeof FormData !== "undefined" && body instanceof FormData;

  return fetch(url, {
    credentials: "include",
    ...options,
    headers: {
      ...(isFormData ? {} : { "Content-Type": "application/json" }),
      ...headers,
    },
    body: body === undefined ? undefined : isFormData ? body : JSON.stringify(body),
  });
}

// Many requests can hit 401 at once; they all wait for a single refresh call.
function refreshSession() {
  refreshInFlight ??= fetch(`${BASE_URL}/auth/refresh`, { method: "POST", credentials: "include" })
    .then((res) => res.ok)
    .catch(() => false)
    .finally(() => {
      refreshInFlight = null;
    });
  return refreshInFlight;
}

async function unwrap(res) {
  const json = await res.json().catch(() => null);

  if (!res.ok || json?.success === false) {
    throw new ApiRequestError(
      json?.message || `Request failed with status ${res.status}`,
      res.status,
      json?.details
    );
  }

  return { data: json?.data, meta: json?.meta, message: json?.message };
}
