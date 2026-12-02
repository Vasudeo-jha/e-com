// OpenAPI paths for /auth. Merged into openapi.js.
const json = (schema, example) => ({
  "application/json": { schema, ...(example ? { example } : {}) },
});
const userResponse = (description) => ({
  description,
  content: json({
    type: "object",
    properties: {
      success: { type: "boolean", example: true },
      message: { type: "string" },
      data: { type: "object", properties: { user: { $ref: "#/components/schemas/User" } } },
    },
  }),
});
const error = (description) => ({ description, content: json({ $ref: "#/components/schemas/Error" }) });

export const authPaths = {
  "/auth/register": {
    post: {
      tags: ["Auth"],
      summary: "Create a customer account and log in",
      description: "Sets HTTP-only `access_token` and `refresh_token` cookies.",
      requestBody: {
        required: true,
        content: json(
          {
            type: "object",
            required: ["name", "email", "password"],
            properties: {
              name: { type: "string", minLength: 2, maxLength: 100 },
              email: { type: "string", format: "email" },
              phone: { type: "string" },
              password: { type: "string", minLength: 8, description: "At least 8 characters, a letter and a number" },
            },
          },
          { name: "Asha Verma", email: "asha@example.com", phone: "+91 98765 43210", password: "secret123" }
        ),
      },
      responses: {
        201: userResponse("Account created"),
        400: error("Validation failed"),
        409: error("Email already registered"),
        429: error("Too many sign-ups"),
      },
    },
  },
  "/auth/login": {
    post: {
      tags: ["Auth"],
      summary: "Log in (customers and admin)",
      description: "Sets HTTP-only `access_token` and `refresh_token` cookies.",
      requestBody: {
        required: true,
        content: json(
          {
            type: "object",
            required: ["email", "password"],
            properties: { email: { type: "string", format: "email" }, password: { type: "string" } },
          },
          { email: "asha@example.com", password: "secret123" }
        ),
      },
      responses: {
        200: userResponse("Logged in"),
        400: error("Validation failed"),
        401: error("Invalid email or password"),
        403: error("Account blocked"),
        429: error("Too many failed attempts"),
      },
    },
  },
  "/auth/refresh": {
    post: {
      tags: ["Auth"],
      summary: "Get a new access token",
      description:
        "Uses the `refresh_token` cookie. The refresh token is rotated (a new one is set). Reusing an old token logs the user out everywhere.",
      responses: { 200: userResponse("Session refreshed"), 401: error("Session expired"), 403: error("Account blocked") },
    },
  },
  "/auth/logout": {
    post: {
      tags: ["Auth"],
      summary: "Log out",
      description: "Revokes the refresh token and clears both cookies. Always succeeds.",
      responses: { 200: { description: "Logged out" } },
    },
  },
  "/auth/me": {
    get: {
      tags: ["Auth"],
      summary: "Current user",
      security: [{ cookieAuth: [] }, { bearerAuth: [] }],
      responses: { 200: userResponse("The logged-in user"), 401: error("Not logged in"), 403: error("Account blocked") },
    },
  },
};

export const authComponents = {
  securitySchemes: {
    cookieAuth: { type: "apiKey", in: "cookie", name: "access_token" },
    bearerAuth: { type: "http", scheme: "bearer", bearerFormat: "JWT" },
  },
  schemas: {
    User: {
      type: "object",
      properties: {
        id: { type: "string", format: "uuid" },
        name: { type: "string" },
        email: { type: "string", format: "email" },
        phone: { type: ["string", "null"] },
        role: { type: "string", enum: ["ADMIN", "CUSTOMER"] },
        status: { type: "string", enum: ["ACTIVE", "BLOCKED"] },
        createdAt: { type: "string", format: "date-time" },
      },
    },
  },
};
