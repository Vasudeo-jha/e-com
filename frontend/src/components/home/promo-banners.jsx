import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

/** Two side-by-side promotional banners. banners: [{ id, eyebrow, title, subtitle, image, href }] */
export function PromoBanners({ banners }) {
  if (!banners?.length) return null;

  return (
    <section aria-label="Offers" className="grid gap-4 md:grid-cols-2 lg:gap-6">
      {banners.map((banner) => (
        <Link
          key={banner.id}
          href={banner.href}
          className="group relative flex h-64 overflow-hidden rounded-3xl sm:h-80"
        >
          <Image
            src={banner.image}
            alt=""
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/25 to-transparent" />
          <div className="relative mt-auto flex flex-col gap-1.5 p-6 text-white sm:p-8">
            <p className="text-xs font-semibold tracking-widest uppercase text-white/80">{banner.eyebrow}</p>
            <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">{banner.title}</h3>
            <p className="text-sm text-white/85">{banner.subtitle}</p>
            <span className="mt-2 inline-flex items-center gap-1 text-sm font-medium">
              Shop now
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </span>
          </div>
        </Link>
      ))}
    </section>
  );
}
