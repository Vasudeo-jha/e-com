"use client";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { ProductCard } from "@/components/products/product-card";

/** Horizontally scrolling row of product cards (swipe on mobile, arrows on desktop). */
export function ProductCarousel({ products }) {
  return (
    <Carousel opts={{ align: "start", dragFree: true }} className="relative">
      <CarouselContent className="-ml-4 lg:-ml-6">
        {products.map((product) => (
          <CarouselItem
            key={product.id}
            className="basis-[46%] pl-4 sm:basis-1/3 lg:basis-1/4 lg:pl-6 xl:basis-1/5"
          >
            <ProductCard product={product} imageSizes="(min-width: 1280px) 20vw, (min-width: 1024px) 25vw, 46vw" />
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="top-[38%] -left-4 hidden size-10 bg-background shadow-md disabled:hidden md:flex" />
      <CarouselNext className="top-[38%] -right-4 hidden size-10 bg-background shadow-md disabled:hidden md:flex" />
    </Carousel>
  );
}
