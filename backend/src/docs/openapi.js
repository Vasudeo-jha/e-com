import { env } from "../config/env.js";
import { authComponents, authPaths } from "./auth.paths.js";

// OpenAPI spec. Each phase adds its paths/schemas here.
export const openapiSpec = {
  openapi: "3.1.0",
  info: {
    title: "E-Commerce API",
    version: "1.0.0",
    description: "REST API for the single-seller e-commerce store.",
  },
  servers: [{ url: `http://localhost:${env.PORT}/api/v1`, description: "Local" }],
  tags: [{ name: "System" }, { name: "Auth" }],
  paths: {
    "/health": {
      get: {
        tags: ["System"],
        summary: "Health check (API + database)",
        responses: {
          200: {
            description: "Service is healthy",
            content: {
              "application/json": {
                example: {
                  success: true,
                  message: "Service is healthy",
                  data: { status: "ok", database: "connected", dbTime: "2026-12-01T10:00:00.000Z" },
                },
              },
            },
          },
        },
      },
    },
    ...authPaths,
  },
  components: {
    securitySchemes: authComponents.securitySchemes,
    schemas: {
      ...authComponents.schemas,
      Error: {
        type: "object",
        properties: {
          success: { type: "boolean", example: false },
          message: { type: "string" },
          details: {},
        },
      },
    },
  },
};
