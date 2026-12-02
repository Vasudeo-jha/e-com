import { rateLimit } from "express-rate-limit";
import { ApiError } from "../utils/ApiError.js";

function limiter({ windowMinutes, limit, message, skipSuccessfulRequests = false }) {
  return rateLimit({
    windowMs: windowMinutes * 60 * 1000,
    limit,
    skipSuccessfulRequests,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    handler: (_req, _res, next) => next(new ApiError(429, message)),
  });
}

// Failed logins only: 10 per 15 minutes per IP (slows down password guessing).
export const loginLimiter = limiter({
  windowMinutes: 15,
  limit: 10,
  skipSuccessfulRequests: true,
  message: "Too many login attempts. Please try again in 15 minutes.",
});

// 10 new accounts per hour per IP.
export const registerLimiter = limiter({
  windowMinutes: 60,
  limit: 10,
  message: "Too many sign-ups from this network. Please try again later.",
});
