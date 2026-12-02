import { Router } from "express";
import { authenticate, requireRole } from "../../middleware/auth.js";

// Every admin endpoint lives under /api/v1/admin and is mounted here.
// The guard below runs once for the whole router, so a new admin route can
// never be added without authentication + the ADMIN role.
const router = Router();

router.use(authenticate, requireRole("ADMIN"));

// Added phase by phase (files in this folder):
//   router.use("/categories", adminCategoryRoutes);  // Phase 3  POST / PUT /:id / DELETE /:id
//   router.use("/products",   adminProductRoutes);   // Phase 3  list (all statuses), POST, PUT /:id, DELETE /:id,
//                                                     //          PATCH /:id/status, POST /:id/images
//   router.use("/orders",     adminOrderRoutes);     // Phase 6  GET /, GET /:id, PATCH /:id/status
//   router.use("/customers",  adminCustomerRoutes);  // Phase 7  GET /, GET /:id
//   router.use("/coupons",    adminCouponRoutes);    // Phase 7  GET /, POST /, PUT /:id, DELETE /:id
//   router.use("/dashboard",  adminDashboardRoutes); // Phase 7  GET /stats, GET /sales
//   router.use("/settings",   adminSettingsRoutes);  // Phase 7  GET /, PUT /

export default router;
