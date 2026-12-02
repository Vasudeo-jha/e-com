// Every page URL in the app, in one place. Build links with these helpers
// instead of hand-writing paths, so renaming a route is a one-line change.
//
//   <Link href={routes.product(product.slug)}>…</Link>
//   <Link href={adminRoutes.editProduct(product.id)}>Edit</Link>
//
// Folder map (src/app):
//   (store)/  customer website  → header + footer layout
//   (auth)/   login / register  → minimal centered layout
//   admin/    admin dashboard   → sidebar layout, ADMIN role only

// ── Customer website ────────────────────────────────────────────────
export const routes = {
  home: "/",
  products: "/products",
  product: (slug) => `/products/${slug}`,
  categories: "/categories",
  category: (slug) => `/categories/${slug}`,
  search: (query) => `/products?search=${encodeURIComponent(query)}`,
  cart: "/cart",
  checkout: "/checkout",
  orders: "/orders",
  order: (id) => `/orders/${id}`,
  account: "/account",
  addresses: "/account/addresses",
  login: "/login",
  register: "/register",
  // Info pages linked from the footer (built later).
  shipping: "/shipping",
  returns: "/returns",
  contact: "/contact",
};

// ── Admin dashboard ─────────────────────────────────────────────────
export const adminRoutes = {
  root: "/admin",
  dashboard: "/admin/dashboard",
  products: "/admin/products",
  newProduct: "/admin/products/new",
  editProduct: (id) => `/admin/products/${id}/edit`,
  categories: "/admin/categories",
  orders: "/admin/orders",
  order: (id) => `/admin/orders/${id}`,
  customers: "/admin/customers",
  customer: (id) => `/admin/customers/${id}`,
  coupons: "/admin/coupons",
  settings: "/admin/settings",
};

// ── Access rules (enforced in Phase 2 by src/proxy.js + the backend) ─
// Logged-in customers only; guests are sent to /login?next=<path>.
export const CUSTOMER_ONLY_PREFIXES = [routes.checkout, routes.orders, routes.account];
// ADMIN role only; everyone else is sent to /login (or home if logged in).
export const ADMIN_PREFIX = adminRoutes.root;
// Logged-in users are sent away from these (back to home or /admin).
export const GUEST_ONLY_PATHS = [routes.login, routes.register];
