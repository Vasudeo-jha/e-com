import { env } from "../config/env.js";
import { ApiError } from "../utils/ApiError.js";

// Map common PostgreSQL error codes to HTTP responses.
// https://www.postgresql.org/docs/current/errcodes-appendix.html
const PG_ERRORS = {
  "23505": { status: 409, message: "A record with this value already exists" }, // unique_violation
  "23503": { status: 409, message: "Related record not found or still in use" }, // foreign_key_violation
  "23514": { status: 400, message: "Value violates a data constraint" },         // check_violation
  "23502": { status: 400, message: "A required field is missing" },              // not_null_violation
  "22P02": { status: 400, message: "Invalid input format" },                     // invalid_text_representation (e.g. bad UUID)
};

export function notFoundHandler(req, _res, next) {
  next(ApiError.notFound(`Route ${req.method} ${req.originalUrl} not found`));
}

// eslint-disable-next-line no-unused-vars
export function errorHandler(err, req, res, _next) {
  let statusCode = 500;
  let message = "Something went wrong";
  let details;

  if (err instanceof ApiError) {
    statusCode = err.statusCode;
    message = err.message;
    details = err.details;
  } else if (err.code && PG_ERRORS[err.code]) {
    statusCode = PG_ERRORS[err.code].status;
    message = PG_ERRORS[err.code].message;
    if (!env.isProduction) details = { constraint: err.constraint, detail: err.detail };
  } else if (err.type === "entity.parse.failed") {
    statusCode = 400;
    message = "Malformed JSON body";
  }

  if (statusCode >= 500) {
    console.error(err);
  }

  const body = { success: false, message };
  if (details) body.details = details;
  if (!env.isProduction && statusCode >= 500) body.stack = err.stack;

  res.status(statusCode).json(body);
}
