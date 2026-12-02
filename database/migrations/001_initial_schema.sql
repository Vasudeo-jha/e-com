-- =====================================================================
-- 001_initial_schema.sql
-- Initial schema for the single-seller e-commerce store.
-- Conventions:
--   * UUID primary keys (gen_random_uuid() is built into PostgreSQL 13+)
--   * Money is NUMERIC(12,2), never FLOAT
--   * Status/enum columns are VARCHAR + CHECK (easier to extend than ENUM types)
--   * created_at / updated_at are TIMESTAMPTZ; updated_at is maintained by trigger
-- =====================================================================

CREATE EXTENSION IF NOT EXISTS citext;   -- case-insensitive email / coupon code
CREATE EXTENSION IF NOT EXISTS pg_trgm;  -- fast ILIKE '%term%' product search

-- ---------------------------------------------------------------------
-- updated_at trigger function
-- ---------------------------------------------------------------------
CREATE OR REPLACE FUNCTION set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- ---------------------------------------------------------------------
-- users
-- ---------------------------------------------------------------------
CREATE TABLE users (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name          VARCHAR(100) NOT NULL,
  email         CITEXT       NOT NULL UNIQUE,
  phone         VARCHAR(20),
  password_hash TEXT         NOT NULL,
  role          VARCHAR(20)  NOT NULL DEFAULT 'CUSTOMER'
                CHECK (role IN ('ADMIN', 'CUSTOMER')),
  status        VARCHAR(20)  NOT NULL DEFAULT 'ACTIVE'
                CHECK (status IN ('ACTIVE', 'BLOCKED')),
  created_at    TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);
CREATE INDEX idx_users_role ON users (role);
CREATE INDEX idx_users_created_at ON users (created_at DESC);

-- ---------------------------------------------------------------------
-- refresh_tokens  (hashed; enables logout + token revocation/rotation)
-- ---------------------------------------------------------------------
CREATE TABLE refresh_tokens (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     UUID        NOT NULL REFERENCES users (id) ON DELETE CASCADE,
  token_hash  TEXT        NOT NULL UNIQUE,
  user_agent  TEXT,
  ip_address  VARCHAR(45),
  expires_at  TIMESTAMPTZ NOT NULL,
  revoked_at  TIMESTAMPTZ,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX idx_refresh_tokens_user_id ON refresh_tokens (user_id);

-- ---------------------------------------------------------------------
-- addresses
-- ---------------------------------------------------------------------
CREATE TABLE addresses (
  id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id        UUID         NOT NULL REFERENCES users (id) ON DELETE CASCADE,
  full_name      VARCHAR(100) NOT NULL,
  phone          VARCHAR(20)  NOT NULL,
  address_line_1 VARCHAR(255) NOT NULL,
  address_line_2 VARCHAR(255),
  city           VARCHAR(100) NOT NULL,
  state          VARCHAR(100) NOT NULL,
  postal_code    VARCHAR(20)  NOT NULL,
  country        VARCHAR(100) NOT NULL DEFAULT 'India',
  address_type   VARCHAR(20)  NOT NULL DEFAULT 'HOME'
                 CHECK (address_type IN ('HOME', 'WORK', 'OTHER')),
  is_default     BOOLEAN      NOT NULL DEFAULT FALSE,
  created_at     TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
  updated_at     TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);
CREATE INDEX idx_addresses_user_id ON addresses (user_id);
-- at most one default address per user
CREATE UNIQUE INDEX uq_addresses_one_default ON addresses (user_id) WHERE is_default;

-- ---------------------------------------------------------------------
-- categories  (self-referencing for subcategories)
-- ---------------------------------------------------------------------
CREATE TABLE categories (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name            VARCHAR(100) NOT NULL,
  slug            VARCHAR(120) NOT NULL UNIQUE,
  description     TEXT,
  image_url       TEXT,
  image_public_id TEXT,                          -- Cloudinary id, for deletion
  parent_id       UUID REFERENCES categories (id) ON DELETE SET NULL,
  sort_order      INTEGER      NOT NULL DEFAULT 0,
  status          VARCHAR(20)  NOT NULL DEFAULT 'ACTIVE'
                  CHECK (status IN ('ACTIVE', 'INACTIVE')),
  created_at      TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
  CHECK (parent_id IS NULL OR parent_id <> id)
);
CREATE INDEX idx_categories_parent_id ON categories (parent_id);
CREATE INDEX idx_categories_status ON categories (status);

-- ---------------------------------------------------------------------
-- products
--   Stock rule: if has_variants = TRUE, stock lives on product_variants;
--   otherwise products.stock_quantity is the source of truth.
-- ---------------------------------------------------------------------
CREATE TABLE products (
  id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id    UUID          NOT NULL REFERENCES categories (id) ON DELETE RESTRICT,
  name           VARCHAR(200)  NOT NULL,
  slug           VARCHAR(220)  NOT NULL UNIQUE,
  description    TEXT,
  sku            VARCHAR(64)   NOT NULL UNIQUE,
  price          NUMERIC(12,2) NOT NULL CHECK (price >= 0),
  discount_price NUMERIC(12,2) CHECK (discount_price IS NULL
                                      OR (discount_price >= 0 AND discount_price < price)),
  stock_quantity INTEGER       NOT NULL DEFAULT 0 CHECK (stock_quantity >= 0),
  has_variants   BOOLEAN       NOT NULL DEFAULT FALSE,
  status         VARCHAR(20)   NOT NULL DEFAULT 'DRAFT'
                 CHECK (status IN ('DRAFT', 'ACTIVE', 'INACTIVE')),
  is_featured    BOOLEAN       NOT NULL DEFAULT FALSE,
  sold_count     INTEGER       NOT NULL DEFAULT 0 CHECK (sold_count >= 0), -- for "best selling"
  created_at     TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
  updated_at     TIMESTAMPTZ   NOT NULL DEFAULT NOW()
);
CREATE INDEX idx_products_category_id ON products (category_id);
CREATE INDEX idx_products_status ON products (status);
CREATE INDEX idx_products_price ON products (price);
CREATE INDEX idx_products_created_at ON products (created_at DESC);
CREATE INDEX idx_products_sold_count ON products (sold_count DESC);
CREATE INDEX idx_products_featured ON products (is_featured) WHERE is_featured;
CREATE INDEX idx_products_name_trgm ON products USING GIN (name gin_trgm_ops);

-- ---------------------------------------------------------------------
-- product_images
-- ---------------------------------------------------------------------
CREATE TABLE product_images (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id  UUID        NOT NULL REFERENCES products (id) ON DELETE CASCADE,
  image_url   TEXT        NOT NULL,
  public_id   TEXT        NOT NULL,
  is_primary  BOOLEAN     NOT NULL DEFAULT FALSE,
  sort_order  INTEGER     NOT NULL DEFAULT 0,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX idx_product_images_product_id ON product_images (product_id, sort_order);
CREATE UNIQUE INDEX uq_product_images_one_primary ON product_images (product_id) WHERE is_primary;

-- ---------------------------------------------------------------------
-- product_variants  (optional size/color combinations)
-- ---------------------------------------------------------------------
CREATE TABLE product_variants (
  id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id     UUID          NOT NULL REFERENCES products (id) ON DELETE CASCADE,
  size           VARCHAR(50),
  color          VARCHAR(50),
  sku            VARCHAR(64)   NOT NULL UNIQUE,
  price_override NUMERIC(12,2) CHECK (price_override IS NULL OR price_override >= 0),
  stock_quantity INTEGER       NOT NULL DEFAULT 0 CHECK (stock_quantity >= 0),
  is_active      BOOLEAN       NOT NULL DEFAULT TRUE,
  created_at     TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
  updated_at     TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
  CHECK (size IS NOT NULL OR color IS NOT NULL),
  UNIQUE NULLS NOT DISTINCT (product_id, size, color)
);
CREATE INDEX idx_product_variants_product_id ON product_variants (product_id);

-- ---------------------------------------------------------------------
-- carts / cart_items
-- ---------------------------------------------------------------------
CREATE TABLE carts (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     UUID        NOT NULL UNIQUE REFERENCES users (id) ON DELETE CASCADE,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE cart_items (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  cart_id     UUID        NOT NULL REFERENCES carts (id) ON DELETE CASCADE,
  product_id  UUID        NOT NULL REFERENCES products (id) ON DELETE CASCADE,
  variant_id  UUID        REFERENCES product_variants (id) ON DELETE CASCADE,
  quantity    INTEGER     NOT NULL CHECK (quantity > 0),
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  -- same product + same variant (incl. "no variant") only once per cart
  UNIQUE NULLS NOT DISTINCT (cart_id, product_id, variant_id)
);
CREATE INDEX idx_cart_items_cart_id ON cart_items (cart_id);

-- ---------------------------------------------------------------------
-- coupons  (defined before orders, which reference them)
-- ---------------------------------------------------------------------
CREATE TABLE coupons (
  id                   UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code                 CITEXT        NOT NULL UNIQUE,
  description          TEXT,
  discount_type        VARCHAR(20)   NOT NULL CHECK (discount_type IN ('PERCENTAGE', 'FIXED')),
  discount_value       NUMERIC(12,2) NOT NULL CHECK (discount_value > 0),
  minimum_order_amount NUMERIC(12,2) NOT NULL DEFAULT 0 CHECK (minimum_order_amount >= 0),
  maximum_discount     NUMERIC(12,2) CHECK (maximum_discount IS NULL OR maximum_discount > 0),
  usage_limit          INTEGER       CHECK (usage_limit IS NULL OR usage_limit > 0),
  per_user_limit       INTEGER       NOT NULL DEFAULT 1 CHECK (per_user_limit > 0),
  used_count           INTEGER       NOT NULL DEFAULT 0 CHECK (used_count >= 0),
  start_date           TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
  expiry_date          TIMESTAMPTZ,
  status               VARCHAR(20)   NOT NULL DEFAULT 'ACTIVE'
                       CHECK (status IN ('ACTIVE', 'INACTIVE')),
  created_at           TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
  updated_at           TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
  CHECK (discount_type <> 'PERCENTAGE' OR discount_value <= 100),
  CHECK (expiry_date IS NULL OR expiry_date > start_date),
  CHECK (usage_limit IS NULL OR used_count <= usage_limit)
);
CREATE INDEX idx_coupons_status ON coupons (status);

-- ---------------------------------------------------------------------
-- orders
-- ---------------------------------------------------------------------
CREATE SEQUENCE order_number_seq START 1001;

CREATE TABLE orders (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  -- e.g. ORD-20261201-001001 ; sequence guarantees no collisions
  order_number     VARCHAR(30)   NOT NULL UNIQUE
                   DEFAULT ('ORD-' || TO_CHAR(NOW(), 'YYYYMMDD') || '-'
                            || LPAD(NEXTVAL('order_number_seq')::TEXT, 6, '0')),
  user_id          UUID          NOT NULL REFERENCES users (id) ON DELETE RESTRICT,
  address_id       UUID          REFERENCES addresses (id) ON DELETE SET NULL,
  shipping_address JSONB         NOT NULL,             -- snapshot at order time
  coupon_id        UUID          REFERENCES coupons (id) ON DELETE SET NULL,
  coupon_code      VARCHAR(50),                         -- snapshot
  subtotal         NUMERIC(12,2) NOT NULL CHECK (subtotal >= 0),
  discount_amount  NUMERIC(12,2) NOT NULL DEFAULT 0 CHECK (discount_amount >= 0),
  shipping_charge  NUMERIC(12,2) NOT NULL DEFAULT 0 CHECK (shipping_charge >= 0),
  tax_amount       NUMERIC(12,2) NOT NULL DEFAULT 0 CHECK (tax_amount >= 0),
  total_amount     NUMERIC(12,2) NOT NULL CHECK (total_amount >= 0),
  payment_method   VARCHAR(20)   NOT NULL CHECK (payment_method IN ('COD', 'ONLINE')),
  payment_status   VARCHAR(20)   NOT NULL DEFAULT 'PENDING'
                   CHECK (payment_status IN ('PENDING', 'PAID', 'FAILED', 'REFUNDED')),
  order_status     VARCHAR(20)   NOT NULL DEFAULT 'PENDING'
                   CHECK (order_status IN ('PENDING', 'CONFIRMED', 'PROCESSING', 'SHIPPED',
                                           'DELIVERED', 'CANCELLED', 'RETURNED')),
  notes            TEXT,
  cancel_reason    TEXT,
  cancelled_at     TIMESTAMPTZ,
  delivered_at     TIMESTAMPTZ,
  created_at       TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
  updated_at       TIMESTAMPTZ   NOT NULL DEFAULT NOW()
);
CREATE INDEX idx_orders_user_id ON orders (user_id, created_at DESC);
CREATE INDEX idx_orders_order_status ON orders (order_status);
CREATE INDEX idx_orders_payment_status ON orders (payment_status);
CREATE INDEX idx_orders_created_at ON orders (created_at DESC);

-- ---------------------------------------------------------------------
-- order_items  (snapshots keep history accurate after product edits)
-- ---------------------------------------------------------------------
CREATE TABLE order_items (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id        UUID          NOT NULL REFERENCES orders (id) ON DELETE CASCADE,
  product_id      UUID          REFERENCES products (id) ON DELETE SET NULL,
  variant_id      UUID          REFERENCES product_variants (id) ON DELETE SET NULL,
  product_name    VARCHAR(200)  NOT NULL,
  product_sku     VARCHAR(64)   NOT NULL,
  product_image   TEXT,
  variant_details JSONB,                               -- e.g. {"size":"M","color":"Black"}
  quantity        INTEGER       NOT NULL CHECK (quantity > 0),
  unit_price      NUMERIC(12,2) NOT NULL CHECK (unit_price >= 0),
  total_price     NUMERIC(12,2) NOT NULL CHECK (total_price >= 0),
  created_at      TIMESTAMPTZ   NOT NULL DEFAULT NOW()
);
CREATE INDEX idx_order_items_order_id ON order_items (order_id);
CREATE INDEX idx_order_items_product_id ON order_items (product_id);

-- ---------------------------------------------------------------------
-- payments  (one order can have several attempts)
-- ---------------------------------------------------------------------
CREATE TABLE payments (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id          UUID          NOT NULL REFERENCES orders (id) ON DELETE RESTRICT,
  payment_provider  VARCHAR(30)   NOT NULL CHECK (payment_provider IN ('RAZORPAY', 'COD')),
  provider_order_id VARCHAR(100)  UNIQUE,              -- e.g. Razorpay order_xxx
  transaction_id    VARCHAR(100)  UNIQUE,              -- e.g. Razorpay pay_xxx; blocks double-processing
  amount            NUMERIC(12,2) NOT NULL CHECK (amount >= 0),
  payment_method    VARCHAR(30),                       -- card / upi / netbanking / cod
  payment_status    VARCHAR(20)   NOT NULL DEFAULT 'CREATED'
                    CHECK (payment_status IN ('CREATED', 'PENDING', 'SUCCESS', 'FAILED', 'REFUNDED')),
  gateway_response  JSONB,
  paid_at           TIMESTAMPTZ,
  created_at        TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
  updated_at        TIMESTAMPTZ   NOT NULL DEFAULT NOW()
);
CREATE INDEX idx_payments_order_id ON payments (order_id);

-- ---------------------------------------------------------------------
-- coupon_usages
-- ---------------------------------------------------------------------
CREATE TABLE coupon_usages (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  coupon_id   UUID        NOT NULL REFERENCES coupons (id) ON DELETE CASCADE,
  user_id     UUID        NOT NULL REFERENCES users (id) ON DELETE CASCADE,
  order_id    UUID        NOT NULL UNIQUE REFERENCES orders (id) ON DELETE CASCADE,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX idx_coupon_usages_coupon_user ON coupon_usages (coupon_id, user_id);

-- ---------------------------------------------------------------------
-- reviews  (one review per user per product)
-- ---------------------------------------------------------------------
CREATE TABLE reviews (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id  UUID        NOT NULL REFERENCES products (id) ON DELETE CASCADE,
  user_id     UUID        NOT NULL REFERENCES users (id) ON DELETE CASCADE,
  order_id    UUID        REFERENCES orders (id) ON DELETE SET NULL,
  rating      SMALLINT    NOT NULL CHECK (rating BETWEEN 1 AND 5),
  comment     TEXT,
  status      VARCHAR(20) NOT NULL DEFAULT 'PENDING'
              CHECK (status IN ('PENDING', 'APPROVED', 'REJECTED')),
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (product_id, user_id)
);
CREATE INDEX idx_reviews_product_status ON reviews (product_id, status);

-- ---------------------------------------------------------------------
-- store_settings  (single-row table)
-- ---------------------------------------------------------------------
CREATE TABLE store_settings (
  id                      SMALLINT PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  store_name              VARCHAR(100)  NOT NULL DEFAULT 'My Store',
  logo_url                TEXT,
  logo_public_id          TEXT,
  contact_email           VARCHAR(255),
  contact_phone           VARCHAR(20),
  contact_address         TEXT,
  currency                VARCHAR(3)    NOT NULL DEFAULT 'INR',
  shipping_charge         NUMERIC(12,2) NOT NULL DEFAULT 0 CHECK (shipping_charge >= 0),
  free_shipping_threshold NUMERIC(12,2) CHECK (free_shipping_threshold IS NULL OR free_shipping_threshold >= 0),
  minimum_order_amount    NUMERIC(12,2) NOT NULL DEFAULT 0 CHECK (minimum_order_amount >= 0),
  tax_percentage          NUMERIC(5,2)  NOT NULL DEFAULT 0 CHECK (tax_percentage BETWEEN 0 AND 100),
  tax_inclusive           BOOLEAN       NOT NULL DEFAULT TRUE,  -- prices already include tax?
  social_links            JSONB         NOT NULL DEFAULT '{}'::jsonb,
  updated_at              TIMESTAMPTZ   NOT NULL DEFAULT NOW()
);
INSERT INTO store_settings (id) VALUES (1);

-- ---------------------------------------------------------------------
-- updated_at triggers
-- ---------------------------------------------------------------------
DO $$
DECLARE t TEXT;
BEGIN
  FOREACH t IN ARRAY ARRAY[
    'users', 'addresses', 'categories', 'products', 'product_variants',
    'carts', 'cart_items', 'coupons', 'orders', 'payments', 'reviews', 'store_settings'
  ] LOOP
    EXECUTE format(
      'CREATE TRIGGER trg_%1$s_updated_at BEFORE UPDATE ON %1$I
       FOR EACH ROW EXECUTE FUNCTION set_updated_at()', t);
  END LOOP;
END $$;
