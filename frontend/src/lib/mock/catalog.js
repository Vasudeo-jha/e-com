// TEMPORARY mock catalog for building the storefront UI.
// Replace each getter with an API call (services/) once the backend
// category/product endpoints exist (Phase 3). Shapes mirror what the API
// will return, so components should not need to change.

const img = (id, w = 800) =>
  `https://images.unsplash.com/${id}?w=${w}&q=75&auto=format&fit=crop`;

export const categories = [
  { id: "c1", name: "Men", slug: "men", image: img("photo-1503341504253-dff4815485f1", 400) },
  { id: "c2", name: "Women", slug: "women", image: img("photo-1490481651871-ab68de25d43d", 400) },
  { id: "c3", name: "Footwear", slug: "footwear", image: img("photo-1560343090-f0409e92791a", 400) },
  { id: "c4", name: "Electronics", slug: "electronics", image: img("photo-1496181133206-80ce9b88a853", 400) },
  { id: "c5", name: "Accessories", slug: "accessories", image: img("photo-1584917865442-de89df76afd3", 400) },
  { id: "c6", name: "Watches", slug: "watches", image: img("photo-1546868871-7041f2a55e12", 400) },
  { id: "c7", name: "Audio", slug: "audio", image: img("photo-1505740420928-5e560c06d30e", 400) },
  { id: "c8", name: "Home & Living", slug: "home-living", image: img("photo-1513694203232-719a280e022f", 400) },
];

const bySlug = Object.fromEntries(categories.map((c) => [c.slug, { name: c.name, slug: c.slug }]));

const products = [
  { id: "p1", name: "Classic Black Crew Tee", slug: "classic-black-crew-tee", category: "men", price: 799, discountPrice: 599, image: "photo-1618354691373-d851c5c3a990", rating: 4.5, reviewCount: 128, sold: 940, isFeatured: true, isNew: false },
  { id: "p2", name: "Graphic Print Tee", slug: "graphic-print-tee", category: "men", price: 899, discountPrice: null, image: "photo-1503341504253-dff4815485f1", rating: 4.2, reviewCount: 64, sold: 410, isFeatured: false, isNew: true },
  { id: "p3", name: "Checked Wool Blend Suit", slug: "checked-wool-blend-suit", category: "men", price: 8999, discountPrice: 6999, image: "photo-1594938298603-c8148c4dae35", rating: 4.7, reviewCount: 39, sold: 120, isFeatured: true, isNew: false },
  { id: "p4", name: "Knit Fringe Poncho", slug: "knit-fringe-poncho", category: "women", price: 1499, discountPrice: 1199, image: "photo-1434389677669-e08b4cac3105", rating: 4.4, reviewCount: 52, sold: 260, isFeatured: true, isNew: true },
  { id: "p5", name: "Everyday Cotton Tee (Pack of 3)", slug: "everyday-cotton-tee-pack-of-3", category: "men", price: 1299, discountPrice: 999, image: "photo-1523381210434-271e8be1f52b", rating: 4.6, reviewCount: 210, sold: 1320, isFeatured: false, isNew: false },
  { id: "p6", name: "Suede Brogue Shoes", slug: "suede-brogue-shoes", category: "footwear", price: 3499, discountPrice: 2799, image: "photo-1560343090-f0409e92791a", rating: 4.3, reviewCount: 47, sold: 180, isFeatured: true, isNew: false },
  { id: "p7", name: "Lightweight Running Sneakers", slug: "lightweight-running-sneakers", category: "footwear", price: 2999, discountPrice: null, image: "photo-1491553895911-0055eca6402d", rating: 4.5, reviewCount: 96, sold: 640, isFeatured: false, isNew: true },
  { id: "p8", name: "Wireless Over-Ear Headphones", slug: "wireless-over-ear-headphones", category: "audio", price: 4999, discountPrice: 3499, image: "photo-1505740420928-5e560c06d30e", rating: 4.6, reviewCount: 312, sold: 1580, isFeatured: true, isNew: false },
  { id: "p9", name: "Studio Wired Headphones", slug: "studio-wired-headphones", category: "audio", price: 2499, discountPrice: null, image: "photo-1583394838336-acd977736f90", rating: 4.1, reviewCount: 41, sold: 220, isFeatured: false, isNew: true },
  { id: "p10", name: "Minimal Smart Watch", slug: "minimal-smart-watch", category: "watches", price: 5999, discountPrice: 4499, image: "photo-1523275335684-37898b6baf30", rating: 4.4, reviewCount: 88, sold: 530, isFeatured: true, isNew: true },
  { id: "p11", name: "Sport Smart Watch", slug: "sport-smart-watch", category: "watches", price: 7999, discountPrice: null, image: "photo-1546868871-7041f2a55e12", rating: 4.5, reviewCount: 143, sold: 870, isFeatured: false, isNew: false },
  { id: "p12", name: "Round Metal Sunglasses", slug: "round-metal-sunglasses", category: "accessories", price: 1299, discountPrice: 899, image: "photo-1511499767150-a48a237f0083", rating: 4.2, reviewCount: 73, sold: 690, isFeatured: false, isNew: true },
  { id: "p13", name: "Leather Top-Handle Bag", slug: "leather-top-handle-bag", category: "accessories", price: 3999, discountPrice: 3199, image: "photo-1584917865442-de89df76afd3", rating: 4.8, reviewCount: 58, sold: 310, isFeatured: true, isNew: false },
  { id: "p14", name: 'Ultrabook 14" Laptop', slug: "ultrabook-14-laptop", category: "electronics", price: 54999, discountPrice: 49999, image: "photo-1496181133206-80ce9b88a853", rating: 4.6, reviewCount: 27, sold: 95, isFeatured: false, isNew: true },
  { id: "p15", name: "Velvet 3-Seater Sofa", slug: "velvet-3-seater-sofa", category: "home-living", price: 24999, discountPrice: 19999, image: "photo-1555041469-a586c61ea9bc", rating: 4.7, reviewCount: 19, sold: 60, isFeatured: true, isNew: false },
  { id: "p16", name: "Accent Lounge Chair", slug: "accent-lounge-chair", category: "home-living", price: 8999, discountPrice: null, image: "photo-1586023492125-27b2c045efd7", rating: 4.3, reviewCount: 22, sold: 140, isFeatured: false, isNew: true },
].map((p) => ({
  ...p,
  image: img(p.image),
  category: bySlug[p.category],
  stockQuantity: 25,
}));

export const heroSlides = [
  {
    id: "h1",
    eyebrow: "New season",
    title: "Style that moves with you",
    subtitle: "Fresh drops in clothing, footwear and accessories — picked for everyday wear.",
    image: img("photo-1483985988355-763728e1935b", 1600),
    cta: { label: "Shop now", href: "/products" },
    secondaryCta: { label: "New arrivals", href: "/products?sort=newest" },
  },
  {
    id: "h2",
    eyebrow: "Up to 40% off",
    title: "The comfort edit",
    subtitle: "Relaxed fits and easy layers at prices you'll love.",
    image: img("photo-1515886657613-9f3515b0c78f", 1600),
    cta: { label: "Shop women", href: "/categories/women" },
    secondaryCta: { label: "Shop men", href: "/categories/men" },
  },
  {
    id: "h3",
    eyebrow: "Tech deals",
    title: "Upgrade your setup",
    subtitle: "Laptops, audio and smart watches with fast, free delivery.",
    image: img("photo-1517336714731-489689fd1ca8", 1600),
    cta: { label: "Shop electronics", href: "/categories/electronics" },
    secondaryCta: { label: "Shop audio", href: "/categories/audio" },
  },
];

export const promoBanners = [
  {
    id: "pr1",
    eyebrow: "Winter edit",
    title: "Layer up for less",
    subtitle: "Knits, denim and more — up to 40% off.",
    image: img("photo-1556905055-8f358a7a47b2", 1200),
    href: "/categories/women",
  },
  {
    id: "pr2",
    eyebrow: "Home & Living",
    title: "Make it feel like home",
    subtitle: "Sofas, chairs and décor that last.",
    image: img("photo-1586023492125-27b2c045efd7", 1200),
    href: "/categories/home-living",
  },
];

export function getFeaturedProducts(limit = 8) {
  return products.filter((p) => p.isFeatured).slice(0, limit);
}

export function getLatestProducts(limit = 10) {
  return products.filter((p) => p.isNew).slice(0, limit);
}

export function getBestSellingProducts(limit = 8) {
  return [...products].sort((a, b) => b.sold - a.sold).slice(0, limit);
}
