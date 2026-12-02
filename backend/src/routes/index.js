import { Router } from "express";
import { getHealth } from "../controllers/health.controller.js";
import adminRoutes from "./admin/index.js";
import authRoutes from "./auth.routes.js";

// /api/v1 has three kinds of routes. Keep them apart:
//
// 1. PUBLIC    – no login. Read-only store data.
// 2. CUSTOMER  – logged-in user, only their own data. Each router applies
//                `authenticate` itself (router.use(authenticate)).
// 3. ADMIN     – everything under /admin, guarded once in ./admin/index.js.
//                Admin write operations never live in the public routers.
const router = Router();

router.get("/health", getHealth);

// ── 1. Public ──────────────────────────────────────────────────────────
router.use("/auth", authRoutes); // register, login, logout, refresh, me (me needs login)
//   router.use("/categories", categoryRoutes);   // Phase 3  GET /, GET /:slug          (active only)
//   router.use("/products",   productRoutes);    // Phase 3  GET /, GET /:slug, GET /:id/reviews (active only)
//   router.use("/settings",   publicSettings);   // Phase 7  GET / (store name, logo, shipping rules)
//   router.post("/payments/webhook", ...);       // Phase 6  no login; verified by gateway signature

// ── 2. Customer (login required) ──────────────────────────────────────
//   router.use("/cart",       cartRoutes);       // Phase 5
//   router.use("/addresses",  addressRoutes);    // Phase 5
//   router.use("/coupons",    couponRoutes);     // Phase 5  POST /validate
//   router.use("/orders",     orderRoutes);      // Phase 5/6  POST /, GET /my-orders, GET /:id, cancel
//   router.use("/payments",   paymentRoutes);    // Phase 6  POST /create, POST /verify
//   POST /products/:id/reviews                   // Phase 4  (customer who bought it)

// ── 3. Admin (ADMIN role) ──────────────────────────────────────────────
router.use("/admin", adminRoutes);

export default router;
