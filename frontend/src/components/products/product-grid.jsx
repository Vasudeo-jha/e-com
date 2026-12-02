import { ProductCard } from "./product-card";

/** Responsive product grid: 2 columns on mobile, 3 on tablet, 4 on desktop. */
export function ProductGrid({ products }) {
  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
      {products.map((product) => (
        <li key={product.id}>
          <ProductCard product={product} />
        </li>
      ))}
    </ul>
  );
}
