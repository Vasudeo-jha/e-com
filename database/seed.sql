-- =====================================================================
-- seed.sql  — sample data for local development (safe to re-run)
-- Admin account: create it with  npm run create-admin -- --email ... --name ... --password ...
-- =====================================================================

INSERT INTO categories (name, slug, description, sort_order) VALUES
  ('Clothing',       'clothing',       'Apparel for men and women', 1),
  ('Electronics',    'electronics',    'Gadgets and devices',       2),
  ('Accessories',    'accessories',    'Bags, watches and more',    3),
  ('Home & Living',  'home-living',    'Decor and essentials',      4)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO categories (name, slug, parent_id, sort_order)
SELECT v.name, v.slug, p.id, v.sort_order
FROM (VALUES
  ('Men''s Clothing',   'mens-clothing',          'clothing',    1),
  ('Women''s Clothing', 'womens-clothing',        'clothing',    2),
  ('Mobiles',           'mobiles',                'electronics', 1),
  ('Mobile Accessories','electronics-accessories','electronics', 2)
) AS v(name, slug, parent_slug, sort_order)
JOIN categories p ON p.slug = v.parent_slug
ON CONFLICT (slug) DO NOTHING;

UPDATE store_settings
SET store_name = 'My Store',
    shipping_charge = 50,
    free_shipping_threshold = 999,
    tax_percentage = 18,
    tax_inclusive = TRUE
WHERE id = 1;
