"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { cn } from "@/lib/utils";

const AUTOPLAY_MS = 6000;

/**
 * Full-width promotional slider. Auto-advances every 6s, pauses on hover,
 * and stays still for users who prefer reduced motion.
 * slides: [{ id, eyebrow, title, subtitle, image, cta: {label, href}, secondaryCta? }]
 */
export function HeroCarousel({ slides }) {
  const [api, setApi] = useState(null);
  const [selected, setSelected] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!api) return;
    const onSelect = () => setSelected(api.selectedScrollSnap());
    api.on("select", onSelect);
    return () => api.off("select", onSelect);
  }, [api]);

  useEffect(() => {
    if (!api || paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => api.scrollNext(), AUTOPLAY_MS);
    return () => clearInterval(timer);
  }, [api, paused]);

  return (
    <section
      aria-label="Promotions"
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <Carousel setApi={setApi} opts={{ loop: true }}>
        <CarouselContent>
          {slides.map((slide, index) => (
            <CarouselItem key={slide.id}>
              <div className="relative h-[440px] overflow-hidden rounded-3xl sm:h-[500px] lg:h-[560px]">
                <Image
                  src={slide.image}
                  alt=""
                  fill
                  preload={index === 0}
                  sizes="(min-width: 1280px) 1280px, 100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/75 via-black/35 to-black/10 sm:bg-linear-to-r sm:from-black/70 sm:via-black/30 sm:to-transparent" />
                <div className="relative flex h-full max-w-xl flex-col justify-end gap-4 p-6 text-white sm:justify-center sm:p-12 lg:p-16">
                  <Badge className="w-fit bg-white/15 text-white backdrop-blur">{slide.eyebrow}</Badge>
                  <h2 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
                    {slide.title}
                  </h2>
                  <p className="max-w-md text-base text-white/85 sm:text-lg">{slide.subtitle}</p>
                  <div className="mt-2 flex flex-wrap gap-3">
                    <Button size="lg" className="h-11 rounded-full px-6" nativeButton={false} render={<Link href={slide.cta.href} />}>
                      {slide.cta.label}
                      <ArrowRight data-icon="inline-end" />
                    </Button>
                    {slide.secondaryCta && (
                      <Button
                        size="lg"
                        variant="outline"
                        className="h-11 rounded-full border-white/40 bg-white/10 px-6 text-white backdrop-blur hover:bg-white/20 hover:text-white"
                        nativeButton={false}
                        render={<Link href={slide.secondaryCta.href} />}
                      >
                        {slide.secondaryCta.label}
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="left-4 hidden size-10 border-white/30 bg-white/15 text-white backdrop-blur hover:bg-white/30 hover:text-white md:flex" />
        <CarouselNext className="right-4 hidden size-10 border-white/30 bg-white/15 text-white backdrop-blur hover:bg-white/30 hover:text-white md:flex" />
      </Carousel>

      <div className="absolute inset-x-0 bottom-4 flex justify-center gap-2 sm:bottom-6">
        {slides.map((slide, index) => (
          <button
            key={slide.id}
            type="button"
            aria-label={`Go to slide ${index + 1}`}
            aria-current={selected === index}
            onClick={() => api?.scrollTo(index)}
            className={cn(
              "h-1.5 rounded-full bg-white/50 transition-all hover:bg-white/80",
              selected === index ? "w-8 bg-white" : "w-1.5"
            )}
          />
        ))}
      </div>
    </section>
  );
}
