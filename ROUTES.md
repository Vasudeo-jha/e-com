# Routes

Customer pages and admin pages are kept separate on both the frontend and the backend.
Add new pages and endpoints in the section they belong to. Don't mix them.

## Frontend (Next.js, `frontend/src/app`)

Build every link with the helpers in `frontend/src/lib/routes.js` (`routes.*` and `adminRoutes.*`).
Don't type paths by hand.

| Area | Folder | Layout | Who can open it |
|---|---|---|---|
| Customer website | `(store)/` | Store header + footer | Everyone. Checkout, orders and account need a logged-in user |
| Login / register | `(auth)/` | Centered card, no header | Guests |
| Admin dashboard | `admin/` | Sidebar + top bar | `ADMIN` role only |

`(store)` and `(auth)` are route groups. The brackets don't show up in the URL.

### Customer website: `(store)/`

| URL | Page | Phase | Access |
|---|---|---|---|
| `/` | Home | 4 (built with mock data) | Public |
| `/products` | Product listing, search, filters | 4 | Public |
| `/products/[slug]` | Product details | 4 | Public |
| `/categories` | All categories | 4 | Public |
| `/categories/[slug]` | Products in a category | 4 | Public |
| `/cart` | Cart | 5 | Public (guest cart) |
| `/checkout` | Checkout | 5 | Customer |
| `/orders` | My orders | 6 | Customer |
| `/orders/[id]` | Order details | 6 | Customer (own orders only) |
| `/account` | Profile (read-only) | 2 (done) | Customer |
| `/account/addresses` | Saved addresses | 5 | Customer |
| `/login`, `/register` | In `(auth)/` | 2 (done) | Guests |

### Admin: `admin/`

| URL | Page | Phase |
|---|---|---|
| `/admin` | Redirects to `/admin/dashboard` | — |
| `/admin/dashboard` | Stats and sales charts | 7 |
| `/admin/products` | Product list | 3 |
| `/admin/products/new` | Add product | 3 |
| `/admin/products/[id]/edit` | Edit product | 3 |
| `/admin/categories` | Category management | 3 |
| `/admin/orders` | All orders | 6 |
| `/admin/orders/[id]` | Order details and status update | 6 |
| `/admin/customers` | Customers | 7 |
| `/admin/customers/[id]` | Customer details and order history | 7 |
| `/admin/coupons` | Coupons | 7 |
| `/admin/settings` | Store settings | 7 |

### Page protection (done in Phase 2)

`src/proxy.js` redirects:
- guests away from `CUSTOMER_ONLY_PREFIXES` and from `/admin`, to the login page;
- non-admins away from `/admin`;
- logged-in users away from `/login` and `/register`.

The prefix lists live in `routes.js`, and the `matcher` in `proxy.js` must list the same paths.
The `RequireAuth` component checks again on the client, using `/auth/me`.
This redirect is only for a better experience. The real check is on the backend.

## Backend (Express, `/api/v1`)

| Kind | Where it's mounted | Guard |
|---|---|---|
| Public | `src/routes/index.js` | None. Read-only, returns active items only |
| Customer | `src/routes/index.js` | `authenticate` inside each router. Users only see their own data |
| Admin | `src/routes/admin/index.js` at `/api/v1/admin` | `authenticate` + `requireRole("ADMIN")`, applied once to the whole admin router |

`authenticate` reads the `access_token` cookie (or an `Authorization: Bearer` header), so Swagger and API tests work too.


### Public

| Method | Path | Phase |
|---|---|---|
| GET | `/health` | 1 (done) |
| POST | `/auth/register`, `/auth/login`, `/auth/logout`, `/auth/refresh` | 2 (done) |
| GET | `/auth/me` (needs login) | 2 (done) |
| GET | `/categories`, `/categories/:slug` | 3 |
| GET | `/products`, `/products/:slug` | 3 |
| GET | `/products/:id/reviews` | 4 |
| POST | `/payments/webhook` (verified by the gateway signature) | 6 |

### Customer (login required)

| Method | Path | Phase |
|---|---|---|
| GET / POST / PUT / DELETE | `/cart`, `/cart/items`, `/cart/items/:id` | 5 |
| GET / POST / PUT / DELETE | `/addresses`, `/addresses/:id` | 5 |
| POST | `/coupons/validate` | 5 |
| POST | `/orders` | 5 |
| GET | `/orders/my-orders`, `/orders/:id` | 6 |
| POST | `/payments/create`, `/payments/verify` | 6 |
| POST | `/products/:id/reviews` | 4 |

### Admin (`/api/v1/admin`, ADMIN role)

| Method | Path | Phase |
|---|---|---|
| GET / POST / PUT / DELETE | `/admin/categories`, `/admin/categories/:id` | 3 |
| GET / POST / PUT / DELETE | `/admin/products`, `/admin/products/:id` | 3 |
| PATCH | `/admin/products/:id/status` | 3 |
| POST | `/admin/products/:id/images` | 3 |
| GET | `/admin/orders`, `/admin/orders/:id` | 6 |
| PATCH | `/admin/orders/:id/status` | 6 |
| GET | `/admin/customers`, `/admin/customers/:id` | 7 |
| GET / POST / PUT / DELETE | `/admin/coupons`, `/admin/coupons/:id` | 7 |
| GET | `/admin/dashboard/stats`, `/admin/dashboard/sales` | 7 |
| GET / PUT | `/admin/settings` | 7 |

### Changes from the original spec

- **Category and product write APIs moved under `/admin`.**
  The spec had `POST/PUT/DELETE /categories` and `/products` next to the public `GET`s.
  They are now `/admin/categories...` and `/admin/products...`.
  This way the public routers only read, and every admin action passes through one guard.
- **`GET /admin/products` added.**
  The admin list must show draft and inactive products too. The public list doesn't.
- **`/admin/settings` added** for the Store Settings screen.
