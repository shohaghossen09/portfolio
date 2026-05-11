"use client";

import { testimonials } from "@/lib/data";
import { useScrollAnimation } from "@/hooks/use-animations";
import { Star, Quote, ArrowRight } from "lucide-react";

interface TestimonialsPageProps {
  onNavigate: (page: string) => void;
}

/* ------------------------------------------------------------------ */
/*  Star Rating                                                        */
/* ------------------------------------------------------------------ */
function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`h-4 w-4 ${
            i < rating
              ? "fill-amber-400 text-amber-400"
              : "fill-none text-stone-200"
          }`}
          strokeWidth={1.5}
        />
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Section Label                                                      */
/* ------------------------------------------------------------------ */
function SectionLabel({
  icon: Icon,
  label,
}: {
  icon: React.ElementType;
  label: string;
}) {
  const [ref, isVisible] = useScrollAnimation(0.2);

  return (
    <div
      ref={ref}
      className={`mb-16 flex items-center gap-3 transition-all duration-700 ${
        isVisible
          ? "translate-y-0 opacity-100"
          : "translate-y-6 opacity-0"
      }`}
    >
      <Icon className="h-5 w-5 text-stone-500" strokeWidth={1.5} />
      <span className="text-xs font-semibold uppercase tracking-[0.25em] text-stone-400">
        {label}
      </span>
      <div className="ml-4 h-px flex-1 bg-stone-200" />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Header Heading                                                     */
/* ------------------------------------------------------------------ */
function HeaderHeading() {
  const [ref, isVisible] = useScrollAnimation(0.1);

  return (
    <div
      ref={ref}
      className={`transition-all duration-1000 ${
        isVisible
          ? "translate-y-0 opacity-100"
          : "translate-y-8 opacity-0"
      }`}
    >
      <h1 className="mb-4 text-4xl font-light tracking-tight text-stone-900 md:text-5xl lg:text-6xl">
        Client Feedback
      </h1>
      <p className="max-w-2xl text-base leading-relaxed text-stone-500 md:text-lg">
        I measure success by the impact my work has on clients and their users.
        Here&apos;s what the people I&apos;ve worked with have to say about our
        collaborations.
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Testimonial Card                                                   */
/* ------------------------------------------------------------------ */
function TestimonialCard({
  testimonial,
  index,
  wide = false,
}: {
  testimonial: (typeof testimonials)[number];
  index: number;
  wide?: boolean;
}) {
  const [ref, isVisible] = useScrollAnimation(0.12);

  return (
    <div
      ref={ref}
      className={`group relative flex flex-col justify-between rounded-lg border border-stone-200 bg-white p-6 transition-all duration-700 hover:border-stone-300 hover:shadow-lg hover:shadow-stone-900/5 hover:-translate-y-1 md:p-8 ${
        wide ? "md:col-span-2" : ""
      } ${
        isVisible
          ? "translate-y-0 opacity-100"
          : "translate-y-6 opacity-0"
      }`}
      style={{ transitionDelay: `${index * 120}ms` }}
    >
      {/* Warm accent bar */}
      <div className="absolute left-0 top-0 h-full w-[3px] rounded-l-lg bg-gradient-to-b from-amber-500 to-amber-600 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      {/* Top section: icon + stars */}
      <div className="mb-5 flex items-start justify-between">
        <Quote className="h-8 w-8 shrink-0 text-stone-200" strokeWidth={1.2} />
        <StarRating rating={testimonial.rating} />
      </div>

      {/* Quote text */}
      <blockquote className="mb-8 flex-1 text-base leading-relaxed text-stone-600 md:text-lg">
        &ldquo;{testimonial.content}&rdquo;
      </blockquote>

      {/* Divider */}
      <div className="mb-5 h-px w-full bg-stone-100" />

      {/* Author */}
      <div className="flex items-center gap-4">
        <img
          src={testimonial.avatar}
          alt={testimonial.name}
          className="h-12 w-12 rounded-full object-cover ring-2 ring-stone-100"
        />
        <div>
          <p className="text-sm font-semibold text-stone-800">
            {testimonial.name}
          </p>
          <p className="mt-0.5 text-xs text-stone-500">{testimonial.role}</p>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  CTA Section                                                        */
/* ------------------------------------------------------------------ */
function CtaSection({ onNavigate }: { onNavigate: (page: string) => void }) {
  const [ref, isVisible] = useScrollAnimation(0.2);

  return (
    <div
      ref={ref}
      className={`flex flex-col items-center text-center transition-all duration-1000 ${
        isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
      }`}
    >
      <h2 className="mb-4 text-2xl font-light tracking-tight text-stone-800 md:text-3xl">
        Ready to work together?
      </h2>
      <p className="mb-10 max-w-md text-sm leading-relaxed text-stone-500">
        Every great project starts with a conversation. Let&apos;s discuss your
        vision and create something remarkable.
      </p>
      <button
        onClick={() => onNavigate("contact")}
        className="group inline-flex items-center gap-3 rounded-full border border-stone-900 bg-stone-900 px-10 py-4 text-sm font-medium tracking-wide text-white transition-all duration-300 hover:bg-stone-800 hover:shadow-lg hover:shadow-stone-900/20"
      >
        Get in Touch
        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
      </button>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Main Testimonials Page Component                                   */
/* ------------------------------------------------------------------ */
export default function TestimonialsPage({ onNavigate }: TestimonialsPageProps) {
  return (
    <section id="testimonials" className="min-h-screen bg-white">
      {/* ============================================================ */}
      {/*  1. HEADER                                                   */}
      {/* ============================================================ */}
      <div className="px-6 pb-16 pt-28 md:px-16 lg:px-24 xl:px-32">
        <div className="mx-auto max-w-6xl">
          <SectionLabel icon={Quote} label="Testimonials" />
          <HeaderHeading />
        </div>
      </div>

      {/* ============================================================ */}
      {/*  2. TESTIMONIAL GRID                                         */}
      {/* ============================================================ */}
      <div className="px-6 pb-28 md:px-16 lg:px-24 xl:px-32">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
            {testimonials.map((testimonial, i) => (
              <TestimonialCard
                key={testimonial.id}
                testimonial={testimonial}
                index={i}
                wide={i === 0 || i === 3}
              />
            ))}
          </div>
        </div>
      </div>

      {/* thin divider */}
      <div className="mx-auto h-px max-w-6xl bg-stone-200" />

      {/* ============================================================ */}
      {/*  3. CTA                                                      */}
      {/* ============================================================ */}
      <div className="px-6 py-28 md:px-16 lg:px-24 xl:px-32">
        <div className="mx-auto max-w-6xl">
          <CtaSection onNavigate={onNavigate} />
        </div>
      </div>
    </section>
  );
}
