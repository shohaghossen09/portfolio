"use client";

import { useState } from "react";
import { products } from "@/lib/data";
import { useScrollAnimation } from "@/hooks/use-animations";
import { Star, ShoppingCart, ExternalLink, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

// ---------------------------------------------------------------------------
// Props
// ---------------------------------------------------------------------------
interface ProductsPageProps {
  onNavigate: (page: string) => void;
}

// ---------------------------------------------------------------------------
// Helper – render star rating
// ---------------------------------------------------------------------------
function StarRating({ rating, count }: { rating: number; count: number }) {
  const fullStars = Math.floor(rating);
  const hasHalf = rating - fullStars >= 0.5;

  return (
    <div className="flex items-center gap-1.5">
      <div className="flex items-center gap-0.5">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={`size-3.5 ${
              i < fullStars
                ? "fill-warm text-warm"
                : i === fullStars && hasHalf
                  ? "fill-warm/50 text-warm"
                  : "fill-none text-muted-foreground/30"
            }`}
          />
        ))}
      </div>
      <span className="text-xs text-muted-foreground">
        {rating} ({count})
      </span>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------
export default function ProductsPage({ onNavigate }: ProductsPageProps) {
  const featuredProduct = products[0];
  const remainingProducts = products.slice(1);

  // Scroll-animation refs
  const [headerRef, headerVisible] = useScrollAnimation(0.15);
  const [featuredRef, featuredVisible] = useScrollAnimation(0.1);
  const [gridRef, gridVisible] = useScrollAnimation(0.08);
  const [ctaRef, ctaVisible] = useScrollAnimation(0.15);

  return (
    <div className="min-h-screen">
      {/* ================================================================= */}
      {/* 1. Header                                                        */}
      {/* ================================================================= */}
      <section
        ref={headerRef}
        className="py-24 md:py-32 text-center transition-all duration-700"
        style={{
          opacity: headerVisible ? 1 : 0,
          transform: headerVisible ? "translateY(0)" : "translateY(30px)",
        }}
      >
        <Badge variant="outline" className="mb-6 text-xs tracking-widest uppercase">
          Digital Products
        </Badge>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl text-editorial">
          Products
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground text-balance">
          Carefully crafted digital products and resources designed to accelerate
          your workflow. From UI kits to production-ready templates, everything
          is built with the same attention to detail as my client work.
        </p>
      </section>

      {/* ================================================================= */}
      {/* 2. Featured Product                                               */}
      {/* ================================================================= */}
      <section className="pb-24 md:pb-32">
        <div
          ref={featuredRef}
          className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 transition-all duration-700"
          style={{
            opacity: featuredVisible ? 1 : 0,
            transform: featuredVisible ? "translateY(0)" : "translateY(30px)",
          }}
        >
          <div className="mb-12">
            <Badge variant="outline" className="mb-4 text-xs tracking-widest uppercase">
              Featured
            </Badge>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-editorial">
              Featured Product
            </h2>
          </div>

          {/* Featured card — side by side */}
          <div className="overflow-hidden rounded-2xl border border-border/60 bg-card transition-all duration-500 hover:shadow-xl hover:border-warm/30">
            <div className="grid gap-0 lg:grid-cols-2">
              {/* Image */}
              <div className="relative overflow-hidden">
                <div className="aspect-[4/3] lg:aspect-auto lg:h-full">
                  <img
                    src={featuredProduct.image}
                    alt={featuredProduct.title}
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
                <div className="absolute top-4 left-4">
                  <Badge className="bg-warm text-warm-foreground border-warm">
                    Featured
                  </Badge>
                </div>
              </div>

              {/* Details */}
              <div className="flex flex-col justify-center p-8 md:p-10 lg:p-12">
                <Badge variant="secondary" className="mb-4 w-fit text-xs">
                  {featuredProduct.category}
                </Badge>
                <h3 className="text-2xl font-bold tracking-tight sm:text-3xl text-editorial">
                  {featuredProduct.title}
                </h3>

                <div className="mt-3">
                  <StarRating rating={featuredProduct.rating} count={featuredProduct.reviews} />
                </div>

                <p className="mt-4 text-muted-foreground leading-relaxed">
                  {featuredProduct.description}
                </p>

                <div className="mt-6">
                  <ul className="grid grid-cols-2 gap-2">
                    {featuredProduct.features.map((feat) => (
                      <li key={feat} className="flex items-center gap-2 text-sm">
                        <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-earth/10">
                          <svg
                            className="size-3 text-earth"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={3}
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                        </span>
                        <span className="text-foreground/80">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Separator className="my-6" />

                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <span className="text-3xl font-bold tracking-tight text-warm">
                      ${featuredProduct.price}
                    </span>
                    <span className="ml-1 text-sm text-muted-foreground">one-time</span>
                  </div>
                  <Button
                    className="bg-warm text-warm-foreground hover:bg-warm/90"
                    onClick={() => onNavigate("contact")}
                  >
                    <ShoppingCart className="mr-2 size-4" />
                    Get Product
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 3. Product Grid                                                  */}
      {/* ================================================================= */}
      <section className="border-t border-border/60 bg-muted/30 py-24 md:py-32">
        <div
          ref={gridRef}
          className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 transition-all duration-700"
          style={{
            opacity: gridVisible ? 1 : 0,
            transform: gridVisible ? "translateY(0)" : "translateY(30px)",
          }}
        >
          <div className="mb-16 text-center">
            <Badge variant="outline" className="mb-4 text-xs tracking-widest uppercase">
              Collection
            </Badge>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-editorial">
              All Products
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
              Browse the full collection of digital products, templates, and
              resources built for modern creators and developers.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {remainingProducts.map((product, i) => (
              <div
                key={product.id}
                className="group overflow-hidden rounded-xl border border-border/60 bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-warm/40"
                style={{
                  opacity: gridVisible ? 1 : 0,
                  transform: gridVisible ? "translateY(0)" : "translateY(24px)",
                  transitionDelay: `${i * 100}ms`,
                  transitionProperty: "opacity, transform, box-shadow, border-color",
                  transitionDuration: "500ms",
                }}
              >
                {/* Image */}
                <div className="relative overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="aspect-[3/2] w-full object-cover rounded-xl m-0 transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3">
                    <Badge variant="secondary" className="text-[11px] backdrop-blur-sm bg-background/80">
                      {product.category}
                    </Badge>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  {/* Title & Price */}
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-lg font-semibold tracking-tight leading-tight">
                      {product.title}
                    </h3>
                    <span className="shrink-0 text-lg font-bold text-warm">
                      {product.price === "0" ? "Free" : `$${product.price}`}
                    </span>
                  </div>

                  {/* Rating */}
                  <div className="mt-2">
                    <StarRating rating={product.rating} count={product.reviews} />
                  </div>

                  {/* Description */}
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground line-clamp-2">
                    {product.description}
                  </p>

                  {/* Features */}
                  <ul className="mt-4 space-y-1.5">
                    {product.features.map((feat) => (
                      <li key={feat} className="flex items-center gap-2 text-xs text-foreground/70">
                        <span className="flex size-4 shrink-0 items-center justify-center rounded-full bg-earth/10">
                          <svg
                            className="size-2.5 text-earth"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={3}
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                        </span>
                        {feat}
                      </li>
                    ))}
                  </ul>

                  <Separator className="my-4" />

                  {/* CTA */}
                  <Button
                    variant="outline"
                    className="w-full group-hover:bg-warm group-hover:text-warm-foreground group-hover:border-warm transition-colors"
                    onClick={() => onNavigate("contact")}
                  >
                    <ShoppingCart className="mr-2 size-4" />
                    Get Product
                    <ExternalLink className="ml-1.5 size-3 opacity-50" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 4. CTA Section                                                   */}
      {/* ================================================================= */}
      <section className="py-24 md:py-32">
        <div
          ref={ctaRef}
          className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center transition-all duration-700"
          style={{
            opacity: ctaVisible ? 1 : 0,
            transform: ctaVisible ? "translateY(0)" : "translateY(30px)",
          }}
        >
          <div className="rounded-2xl border border-border/60 bg-card p-10 md:p-16">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-editorial">
              Looking for something custom?
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-muted-foreground leading-relaxed">
              Need a tailored solution or a bespoke digital product built
              specifically for your project? I&apos;d love to hear about your
              vision and bring it to life.
            </p>
            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Button
                className="bg-warm text-warm-foreground hover:bg-warm/90"
                onClick={() => onNavigate("contact")}
              >
                Start a Conversation
                <ArrowRight className="ml-2 size-4" />
              </Button>
              <Button
                variant="ghost"
                onClick={() => onNavigate("portfolio")}
              >
                View My Work
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
