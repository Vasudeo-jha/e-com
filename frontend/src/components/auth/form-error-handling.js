import { ApiRequestError } from "@/lib/api";

/**
 * Puts backend validation errors ({ field: "body.email", message }) on the
 * matching form fields. Returns the message to show above the form for
 * anything that isn't tied to a single field.
 */
export function applyServerErrors(error, setError, fieldNames) {
  if (!(error instanceof ApiRequestError)) {
    return "Could not reach the server. Check your connection and try again.";
  }

  let matched = false;
  for (const detail of error.details ?? []) {
    const field = detail.field?.replace(/^body\./, "");
    if (fieldNames.includes(field)) {
      setError(field, { type: "server", message: detail.message });
      matched = true;
    }
  }
  return matched ? null : error.message;
}
