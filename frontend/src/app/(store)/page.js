import { SectionHeading } from "@/components/common/section-heading";
import { CategoryGrid } from "@/components/home/category-grid";
import { FeatureStrip } from "@/components/home/feature-strip";
import { HeroCarousel } from "@/components/home/hero-carousel";
import { ProductCarousel } from "@/components/home/product-carousel";
import { PromoBanners } from "@/components/home/promo-banners";
import { ProductGrid } from "@/components/products/product-grid";
import {
  categories,
  getBestSellingProducts,
  getFeaturedProducts,
  getLatestProducts,
  heroSlides,
  promoBanners,
} from "@/lib/mock/catalog";
import { routes } from "@/lib/routes";

export default function HomePage() {
  const featured = getFeaturedProducts(8);
  const latest = getLatestProducts(10);
  const bestSellers = getBestSellingProducts(8);

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-14 px-4 py-6 sm:gap-20 sm:py-8">
      <div className="flex flex-col gap-6">
        <HeroCarousel slides={heroSlides} />
        <FeatureStrip />
      </div>

      <CategoryGrid categories={categories} />

      <section aria-labelledby="featured-heading">
        <SectionHeading title="Featured products" subtitle="Hand-picked favourites from our store" href={`${routes.products}?featured=true`} />
        <ProductGrid products={featured} />
      </section>

      <PromoBanners banners={promoBanners} />

      <section aria-labelledby="latest-heading">
        <SectionHeading title="New arrivals" subtitle="The latest additions to the store" href={`${routes.products}?sort=newest`} />
        <ProductCarousel products={latest} />
      </section>

      <section aria-labelledby="best-heading">
        <SectionHeading title="Best sellers" subtitle="What everyone is buying right now" href={`${routes.products}?sort=popular`} />
        <ProductGrid products={bestSellers} />
      </section>
    </div>
  );
}
