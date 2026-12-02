import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { discountPercent, formatPrice } from "@/lib/format";
import { routes } from "@/lib/routes";
import { AddToCartButton } from "./add-to-cart-button";

/**
 * Product tile used in grids and carousels.
 * product: { id, name, slug, image, price, discountPrice, category: {name}, rating, reviewCount, stockQuantity, isNew }
 */
export function ProductCard({ product, imageSizes = "(min-width: 1024px) 25vw, 50vw" }) {
  const off = discountPercent(product.price, product.discountPrice);
  const outOfStock = product.stockQuantity === 0;
  const href = routes.product(product.slug);

  return (
    <article className="group relative flex flex-col gap-3">
      <div className="relative aspect-4/5 overflow-hidden rounded-2xl bg-muted">
        <Link href={href} aria-label={product.name} className="absolute inset-0">
          {product.image && (
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes={imageSizes}
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          )}
        </Link>

        <div className="pointer-events-none absolute top-3 left-3 flex flex-col gap-1.5">
          {off > 0 && <Badge>{off}% off</Badge>}
          {product.isNew && <Badge variant="secondary" className="shadow-xs">New</Badge>}
          {outOfStock && <Badge variant="destructive" className="bg-background">Sold out</Badge>}
        </div>

        {!outOfStock && (
          <div className="absolute inset-x-3 bottom-3 transition-all duration-300 lg:translate-y-2 lg:opacity-0 lg:group-focus-within:translate-y-0 lg:group-focus-within:opacity-100 lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
            <AddToCartButton product={product} />
          </div>
        )}
      </div>

      <div className="flex flex-col gap-1 px-0.5">
        {product.category && (
          <p className="text-xs text-muted-foreground uppercase tracking-wide">{product.category.name}</p>
        )}
        <h3 className="line-clamp-1 text-sm font-medium sm:text-base">
          <Link href={href} className="hover:text-primary">
            {product.name}
          </Link>
        </h3>
        {product.rating > 0 && (
          <p className="flex items-center gap-1 text-xs text-muted-foreground">
            <Star className="size-3.5 fill-amber-400 text-amber-400" aria-hidden />
            <span className="font-medium text-foreground">{product.rating.toFixed(1)}</span>
            <span>({product.reviewCount})</span>
          </p>
        )}
        <p className="flex flex-wrap items-baseline gap-x-2">
          <span className="text-base font-semibold">
            {formatPrice(off > 0 ? product.discountPrice : product.price)}
          </span>
          {off > 0 && (
            <span className="text-sm text-muted-foreground line-through">{formatPrice(product.price)}</span>
          )}
        </p>
      </div>
    </article>
  );
}
