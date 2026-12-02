import { ApiError } from "../utils/ApiError.js";

/**
 * Validate req.body / req.query / req.params with Zod schemas.
 *   router.post("/", validate({ body: createCategorySchema }), controller.create)
 * Parsed (coerced/defaulted) values are stored on req.validated.
 */
export function validate(schemas) {
  return (req, _res, next) => {
    req.validated = {};
    for (const key of ["params", "query", "body"]) {
      if (!schemas[key]) continue;
      const result = schemas[key].safeParse(req[key]);
      if (!result.success) {
        const details = result.error.issues.map((issue) => ({
          field: [key, ...issue.path].join("."),
          message: issue.message,
        }));
        return next(ApiError.badRequest("Validation failed", details));
      }
      req.validated[key] = result.data;
    }
    next();
  };
}
