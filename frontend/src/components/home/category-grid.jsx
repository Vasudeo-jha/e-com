import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/common/section-heading";
import { routes } from "@/lib/routes";

/** "Shop by category" tiles. categories: [{ id, name, slug, image }] */
export function CategoryGrid({ categories }) {
  if (!categories?.length) return null;

  return (
    <section aria-labelledby="shop-by-category">
      <SectionHeading title="Shop by category" subtitle="Find exactly what you're looking for" href={routes.categories} />
      <ul className="grid grid-cols-4 gap-x-3 gap-y-6 sm:gap-x-6 lg:grid-cols-8">
        {categories.map((category) => (
          <li key={category.id}>
            <Link href={routes.category(category.slug)} className="group flex flex-col items-center gap-2.5 text-center">
              <span className="relative aspect-square w-full overflow-hidden rounded-full bg-muted ring-1 ring-border transition-all group-hover:ring-2 group-hover:ring-primary">
                {category.image && (
                  <Image
                    src={category.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 140px, 25vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                )}
              </span>
              <span className="text-xs font-medium sm:text-sm group-hover:text-primary">{category.name}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
