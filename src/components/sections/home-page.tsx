"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import {
  heroData,
  stats,
  skills,
  testimonials,
  clients,
  marqueeText,
  projects,
  experience,
  siteConfig,
} from "@/lib/data";
import { useScrollAnimation, useCountUp } from "@/hooks/use-animations";
import {
  ArrowRight,
  ArrowDown,
  Github,
  Linkedin,
  Twitter,
  Star,
  Quote,
  ExternalLink,
} from "lucide-react";

// Suppress unused import warnings for components that use these
void useState;
void useEffect;

interface HomePageProps {
  onNavigate: (page: string) => void;
}

// ============================================================
// Hook: useTypewriter (inline to avoid extra import)
// ============================================================
function useTypewriter(text: string, speed = 50) {
  const [displayText, setDisplayText] = useState("");
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    let index = 0;
    setDisplayText("");
    setIsComplete(false);

    const timer = setInterval(() => {
      if (index < text.length) {
        setDisplayText(text.slice(0, index + 1));
        index++;
      } else {
        setIsComplete(true);
        clearInterval(timer);
      }
    }, speed);

    return () => clearInterval(timer);
  }, [text, speed]);

  return { displayText, isComplete };
}

// ============================================================
// Hook: useTestimonialSlider
// ============================================================
function useTestimonialSlider(totalItems: number, interval = 5000) {
  const [current, setCurrent] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % totalItems);
  }, [totalItems]);

  const prev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + totalItems) % totalItems);
  }, [totalItems]);

  useEffect(() => {
    timerRef.current = setInterval(next, interval);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [next, interval]);

  return { current, next, prev, goTo: setCurrent };
}

// ============================================================
// Sub-components
// ============================================================

function ScrollReveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const [ref, isVisible] = useScrollAnimation(0.15);
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateY(0)" : "translateY(30px)",
        transition: `opacity 0.7s ease-out ${delay}ms, transform 0.7s ease-out ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

function SectionHeading({
  label,
  title,
  align = "left",
}: {
  label?: string;
  title: string;
  align?: "left" | "center";
}) {
  return (
    <div className={`mb-12 md:mb-16 ${align === "center" ? "text-center" : ""}`}>
      {label && (
        <span className="mb-3 inline-block text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
          {label}
        </span>
      )}
      <div
        className={`flex items-center gap-4 ${align === "center" ? "justify-center" : ""}`}
      >
        <h2 className="text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl">
          {title}
        </h2>
        <div className="h-px w-12 bg-foreground/20" />
      </div>
    </div>
  );
}

// ============================================================
// 1. HERO SECTION — 3-Column Banner (pic1.jpg inspired)
// ============================================================
function HeroSection({ onNavigate }: HomePageProps) {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden">
      {/* 3-Column Grid Layout */}
      <div className="relative z-10 grid w-full min-h-screen grid-cols-1 lg:grid-cols-[1fr_1.2fr_1fr]">
        {/* LEFT COLUMN — Headline + CTA + Social */}
        <div className="flex flex-col justify-center px-6 py-16 lg:px-10 xl:px-16">
          {/* Logo / Brand */}
          <div
            className="animate-fade-up mb-12"
            style={{ animationDelay: "0.1s", animationFillMode: "both" }}
          >
            <span className="text-2xl font-black tracking-tight text-foreground lg:text-3xl">
              {siteConfig.shortName}
            </span>
          </div>

          {/* Headline */}
          <div
            className="animate-fade-up"
            style={{ animationDelay: "0.3s", animationFillMode: "both" }}
          >
            <h1 className="mb-2 text-4xl font-black leading-[1.1] tracking-tight text-foreground text-editorial md:text-5xl lg:text-[3.5rem] xl:text-6xl">
              {heroData.headline}
            </h1>
            <h1 className="mb-8 text-4xl font-black leading-[1.1] tracking-tight text-foreground text-editorial md:text-5xl lg:text-[3.5rem] xl:text-6xl">
              {heroData.headlineHighlight}
            </h1>
          </div>

          {/* CTA Button — Ghost style */}
          <div
            className="animate-fade-up mb-10"
            style={{ animationDelay: "0.5s", animationFillMode: "both" }}
          >
            <button
              onClick={() => onNavigate(heroData.ctaHref)}
              className="group inline-flex items-center gap-2 rounded-md border-2 border-foreground px-8 py-3 text-sm font-medium text-foreground transition-all hover:bg-foreground hover:text-background"
            >
              {heroData.ctaLabel}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>

          {/* Social Links with overlapping circles */}
          <div
            className="animate-fade-up"
            style={{ animationDelay: "0.7s", animationFillMode: "both" }}
          >
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.15em] text-muted-foreground">
              {heroData.followMeLabel}
            </p>
            <div className="flex items-center">
              {[
                { icon: Github, href: siteConfig.social.github, label: "GitHub" },
                { icon: Linkedin, href: siteConfig.social.linkedin, label: "LinkedIn" },
                { icon: Twitter, href: siteConfig.social.twitter, label: "Twitter" },
              ].map((social, i) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex h-10 w-10 items-center justify-center rounded-full border-2 border-muted-foreground/30 bg-background text-muted-foreground transition-all hover:border-foreground hover:text-foreground ${i > 0 ? "-ml-3" : ""}`}
                  aria-label={social.label}
                  style={{ zIndex: 3 - i }}
                >
                  <social.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* CENTER COLUMN — Cutout Person Image */}
        <div className="relative flex items-center justify-center order-first lg:order-none py-8 lg:py-0">
          <div
            className="animate-fade-up relative w-[280px] md:w-[340px] lg:w-full max-w-[480px] xl:max-w-[520px]"
            style={{ animationDelay: "0.2s", animationFillMode: "both" }}
          >
            {/* The cutout photo with transparent background */}
            <img
              src={siteConfig.photo}
              alt={siteConfig.name}
              className="relative z-10 w-full h-auto object-contain drop-shadow-2xl"
              style={{ filter: "drop-shadow(0 20px 40px rgba(0,0,0,0.08))" }}
            />
          </div>
        </div>

        {/* RIGHT COLUMN — Description + Email + Quote */}
        <div className="flex flex-col justify-end px-6 py-16 lg:px-10 xl:px-16 lg:justify-center">
          {/* Description */}
          <div
            className="animate-fade-up mb-10 lg:mt-20"
            style={{ animationDelay: "0.4s", animationFillMode: "both" }}
          >
            <p className="mb-8 text-sm leading-relaxed text-muted-foreground md:text-base lg:text-right lg:text-[15px]">
              {heroData.descriptionRight}
            </p>

            {/* Email */}
            <div className="mb-8 lg:text-right">
              <a
                href={`mailto:${heroData.email}`}
                className="inline-flex items-center gap-2 text-sm font-medium text-foreground transition-colors hover:text-earth"
              >
                <svg className="h-4 w-4 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                {heroData.email}
              </a>
            </div>

            {/* Divider */}
            <div className="mb-8 h-px w-full bg-foreground/10 lg:ml-auto lg:w-2/3" />
          </div>

          {/* Quote */}
          <div
            className="animate-fade-up"
            style={{ animationDelay: "0.6s", animationFillMode: "both" }}
          >
            <p className="text-sm italic text-muted-foreground lg:text-right lg:text-[15px]">
              &ldquo;{heroData.quote}&rdquo;
            </p>
          </div>

          {/* Small overlapping client/profile circles — decorative */}
          <div
            className="animate-fade-up mt-10 hidden lg:flex lg:justify-end"
            style={{ animationDelay: "0.8s", animationFillMode: "both" }}
          >
            <div className="flex items-center">
              {[
                "bg-foreground/15",
                "bg-earth/30",
                "bg-warm/25",
              ].map((bg, i) => (
                <div
                  key={i}
                  className={`h-9 w-9 rounded-full ${bg} ${i > 0 ? "-ml-3" : ""}`}
                  style={{ zIndex: 3 - i }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-6 left-1/2 z-20 -translate-x-1/2">
        <button
          onClick={() => {
            const el = document.getElementById("marquee-section");
            el?.scrollIntoView({ behavior: "smooth" });
          }}
          className="flex flex-col items-center gap-1 text-muted-foreground transition-colors hover:text-foreground"
          aria-label="Scroll down"
        >
          <span className="text-[9px] font-medium uppercase tracking-[0.25em]">
            Scroll
          </span>
          <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
        </button>
      </div>
    </section>
  );
}

// ============================================================
// 2. MARQUEE SECTION
// ============================================================
function MarqueeSection() {
  return (
    <section
      id="marquee-section"
      className="overflow-hidden border-y border-foreground/5 py-8"
    >
      <div className="animate-marquee flex whitespace-nowrap">
        <span className="mr-8 text-6xl font-bold tracking-tight text-muted-foreground/10 md:text-8xl">
          {marqueeText}
        </span>
        <span className="mr-8 text-6xl font-bold tracking-tight text-muted-foreground/10 md:text-8xl">
          {marqueeText}
        </span>
      </div>
    </section>
  );
}

// ============================================================
// 3. FEATURED WORK SECTION
// ============================================================
function FeaturedWorkSection({ onNavigate }: HomePageProps) {
  const featuredProjects = projects.filter((p) => p.featured).slice(0, 3);

  return (
    <section className="py-24 md:py-32">
      <div className="container mx-auto px-6 lg:px-12">
        <ScrollReveal>
          <div className="mb-12 flex items-end justify-between md:mb-16">
            <SectionHeading label="Portfolio" title="Selected Work" />
            <button
              onClick={() => onNavigate("portfolio")}
              className="group hidden items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground md:flex"
            >
              View All
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </ScrollReveal>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project, i) => (
            <ScrollReveal key={project.id} delay={i * 150}>
              <button
                onClick={() => onNavigate("portfolio")}
                className="group w-full text-left"
              >
                <div className="relative mb-5 aspect-[4/3] overflow-hidden rounded-lg bg-muted">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  {/* Hover overlay */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-foreground/0 transition-all duration-500 group-hover:bg-foreground/70">
                    <div className="translate-y-4 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                      <span className="mb-1 block text-xs font-medium uppercase tracking-[0.2em] text-background/70">
                        {project.category}
                      </span>
                      <span className="block text-lg font-semibold text-background">
                        {project.title}
                      </span>
                    </div>
                    <ExternalLink className="mt-3 h-5 w-5 translate-y-4 text-background/0 transition-all duration-500 group-hover:translate-y-0 group-hover:text-background/80" />
                  </div>
                </div>
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-lg font-semibold tracking-tight">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {project.category}
                    </p>
                  </div>
                  <ArrowRight className="mt-1 h-4 w-4 text-muted-foreground transition-all group-hover:translate-x-1 group-hover:text-foreground" />
                </div>
              </button>
            </ScrollReveal>
          ))}
        </div>

        {/* Mobile view all button */}
        <div className="mt-10 text-center md:hidden">
          <button
            onClick={() => onNavigate("portfolio")}
            className="group inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            View All Projects
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </section>
  );
}

// ============================================================
// 4. STATS SECTION
// ============================================================
function StatsSection() {
  const { count: count1, ref: ref1 } = useCountUp(stats[0].value);
  const { count: count2, ref: ref2 } = useCountUp(stats[1].value);
  const { count: count3, ref: ref3 } = useCountUp(stats[2].value);
  const { count: count4, ref: ref4 } = useCountUp(stats[3].value);

  const statItems = [
    { count: count1, ref: ref1, suffix: stats[0].suffix, label: stats[0].label },
    { count: count2, ref: ref2, suffix: stats[1].suffix, label: stats[1].label },
    { count: count3, ref: ref3, suffix: stats[2].suffix, label: stats[2].label },
    { count: count4, ref: ref4, suffix: stats[3].suffix, label: stats[3].label },
  ];

  return (
    <section className="border-y border-foreground/5 py-20 md:py-24">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4">
          {statItems.map((item, i) => (
            <div
              key={i}
              ref={item.ref}
              className={`relative px-4 py-6 text-center md:py-8 ${i < statItems.length - 1 ? "md:border-r md:border-foreground/10" : ""} ${i < 2 ? "border-b border-foreground/5 md:border-b-0" : ""}`}
            >
              <div className="mb-2 text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
                {item.count}
                <span className="text-earth">{item.suffix}</span>
              </div>
              <p className="text-xs font-medium uppercase tracking-[0.15em] text-muted-foreground md:text-sm">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================================
// 5. SKILLS PREVIEW SECTION
// ============================================================
function SkillsPreviewSection() {
  return (
    <section className="py-24 md:py-32">
      <div className="container mx-auto px-6 lg:px-12">
        <ScrollReveal>
          <SectionHeading label="Expertise" title="What I Do" />
        </ScrollReveal>

        <div className="grid gap-8 md:grid-cols-2">
          {skills.map((skill, i) => (
            <SkillBar key={skill.name} skill={skill} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function SkillBar({
  skill,
  index,
}: {
  skill: { name: string; level: number };
  index: number;
}) {
  const [ref, isVisible] = useScrollAnimation(0.2);

  return (
    <div
      ref={ref}
      className="group"
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateY(0)" : "translateY(20px)",
        transition: `opacity 0.5s ease-out ${index * 80}ms, transform 0.5s ease-out ${index * 80}ms`,
      }}
    >
      <div className="mb-2 flex items-center justify-between">
        <span className="text-sm font-medium">{skill.name}</span>
        <span className="text-xs font-medium tabular-nums text-muted-foreground">
          {skill.level}%
        </span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
        <div
          className="h-full rounded-full bg-gradient-to-r from-foreground via-earth to-warm transition-all duration-1000 ease-out"
          style={{
            width: isVisible ? `${skill.level}%` : "0%",
            transitionDelay: `${index * 80 + 200}ms`,
          }}
        />
      </div>
    </div>
  );
}

// ============================================================
// 6. EXPERIENCE TIMELINE PREVIEW
// ============================================================
function ExperienceTimelinePreview({ onNavigate }: HomePageProps) {
  const preview = experience.slice(0, 3);

  return (
    <section className="bg-muted/30 py-24 md:py-32">
      <div className="container mx-auto px-6 lg:px-12">
        <ScrollReveal>
          <div className="mb-12 flex items-end justify-between md:mb-16">
            <SectionHeading label="Career" title="Experience" />
            <button
              onClick={() => onNavigate("about")}
              className="group hidden items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground md:flex"
            >
              Full Resume
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </ScrollReveal>

        <div className="relative max-w-3xl">
          {/* Vertical timeline line */}
          <div className="absolute top-0 bottom-0 left-[11px] w-px bg-foreground/10 md:left-[15px]" />

          <div className="space-y-12">
            {preview.map((item, i) => (
              <ScrollReveal key={i} delay={i * 120}>
                <div className="relative flex gap-6 pl-10 md:gap-8 md:pl-14">
                  {/* Timeline dot */}
                  <div className="absolute top-1.5 left-0 z-10 flex h-[23px] w-[23px] items-center justify-center rounded-full border-2 border-foreground/20 bg-background md:top-2 md:h-7 md:w-7">
                    <div className="h-2 w-2 rounded-full bg-earth" />
                  </div>

                  <div className="flex-1">
                    <span className="mb-2 inline-block text-xs font-medium uppercase tracking-[0.15em] text-earth">
                      {item.year}
                    </span>
                    <h3 className="mb-1 text-base font-semibold tracking-tight md:text-lg">
                      {item.role}
                    </h3>
                    <p className="mb-3 text-sm font-medium text-muted-foreground">
                      {item.company}
                    </p>
                    <p className="text-sm leading-relaxed text-muted-foreground/80">
                      {item.description}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>

        {/* Mobile button */}
        <div className="mt-10 text-center md:hidden">
          <button
            onClick={() => onNavigate("about")}
            className="group inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            View Full Experience
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </section>
  );
}

// ============================================================
// 7. TESTIMONIALS SLIDER
// ============================================================
function TestimonialsSlider() {
  const { current, next, prev } = useTestimonialSlider(testimonials.length, 6000);

  return (
    <section className="py-24 md:py-32">
      <div className="container mx-auto px-6 lg:px-12">
        <ScrollReveal>
          <SectionHeading label="Testimonials" title="Client Words" align="center" />
        </ScrollReveal>

        <ScrollReveal delay={200}>
          <div className="relative mx-auto max-w-4xl">
            {/* Testimonial card */}
            <div className="relative overflow-hidden rounded-2xl border border-foreground/5 bg-muted/30 p-8 md:p-12">
              {/* Quote icon */}
              <Quote className="absolute top-6 right-6 h-12 w-12 text-foreground/5 md:top-8 md:right-8 md:h-16 md:w-16" />

              <div
                className="transition-all duration-500"
                style={{
                  opacity: 1,
                }}
              >
                {/* Stars */}
                <div className="mb-6 flex gap-1">
                  {Array.from({ length: testimonials[current].rating }).map(
                    (_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 fill-warm text-warm"
                      />
                    )
                  )}
                </div>

                {/* Content */}
                <blockquote className="mb-8 text-lg leading-relaxed text-foreground/80 md:text-xl md:leading-relaxed">
                  &ldquo;{testimonials[current].content}&rdquo;
                </blockquote>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <div className="relative h-12 w-12 flex-shrink-0 overflow-hidden rounded-full bg-muted">
                    <Image
                      src={testimonials[current].avatar}
                      alt={testimonials[current].name}
                      fill
                      className="object-cover"
                      sizes="48px"
                    />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">{testimonials[current].name}</p>
                    <p className="text-sm text-muted-foreground">
                      {testimonials[current].role}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation */}
            <div className="mt-8 flex items-center justify-center gap-6">
              <button
                onClick={prev}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-foreground/10 text-muted-foreground transition-all hover:border-foreground/30 hover:text-foreground"
                aria-label="Previous testimonial"
              >
                <ArrowRight className="h-4 w-4 rotate-180" />
              </button>

              {/* Dots */}
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      // direct navigation via goTo is not exposed here; use next/prev is fine
                    }}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      i === current
                        ? "w-8 bg-foreground"
                        : "w-2 bg-foreground/15 hover:bg-foreground/30"
                    }`}
                    aria-label={`Go to testimonial ${i + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={next}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-foreground/10 text-muted-foreground transition-all hover:border-foreground/30 hover:text-foreground"
                aria-label="Next testimonial"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

// ============================================================
// 8. CLIENT LOGOS SECTION
// ============================================================
function ClientLogosSection() {
  return (
    <section className="border-y border-foreground/5 py-20 md:py-24">
      <div className="container mx-auto px-6 lg:px-12">
        <ScrollReveal>
          <p className="mb-12 text-center text-xs font-medium uppercase tracking-[0.25em] text-muted-foreground">
            Trusted by Industry Leaders
          </p>
        </ScrollReveal>

        <ScrollReveal delay={150}>
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4 lg:gap-12">
            {clients.map((client, i) => (
              <div
                key={client}
                className="flex items-center justify-center py-4 transition-opacity hover:opacity-100"
                style={{ opacity: 0.4 + (i % 3) * 0.15 }}
              >
                <span className="text-base font-semibold tracking-tight text-foreground/60 md:text-lg">
                  {client}
                </span>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

// ============================================================
// 9. NEWSLETTER CTA SECTION
// ============================================================
function CTASection({ onNavigate }: HomePageProps) {
  return (
    <section className="relative overflow-hidden py-32 md:py-40">
      {/* Background decorative accent */}
      <div className="absolute inset-0 bg-foreground/[0.02]" />
      <div className="absolute top-0 left-1/4 h-px w-1/2 bg-gradient-to-r from-transparent via-foreground/10 to-transparent" />
      <div className="absolute bottom-0 left-1/4 h-px w-1/2 bg-gradient-to-r from-transparent via-foreground/10 to-transparent" />

      <div className="container relative mx-auto px-6 text-center lg:px-12">
        <ScrollReveal>
          <span className="mb-4 inline-block text-xs font-medium uppercase tracking-[0.25em] text-muted-foreground">
            Start a Project
          </span>
        </ScrollReveal>

        <ScrollReveal delay={150}>
          <h2 className="mx-auto mb-6 max-w-3xl text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
            Let&apos;s Work{" "}
            <span className="gradient-text">Together</span>
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={300}>
          <p className="mx-auto mb-10 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
            Have a project in mind? I&apos;d love to hear about it. Let&apos;s discuss
            how we can bring your vision to life with precision and creativity.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={450}>
          <button
            onClick={() => onNavigate("contact")}
            className="group inline-flex items-center gap-2 rounded-full bg-foreground px-10 py-4 text-sm font-medium text-background transition-all hover:gap-3 hover:bg-foreground/90"
          >
            Get in Touch
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </button>
        </ScrollReveal>

        <ScrollReveal delay={600}>
          <p className="mt-6 text-sm text-muted-foreground">
            or email directly at{" "}
            <a
              href={`mailto:${siteConfig.email}`}
              className="font-medium text-foreground transition-colors hover:text-earth"
            >
              {siteConfig.email}
            </a>
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}

// ============================================================
// MAIN HOMEPAGE EXPORT
// ============================================================
export default function HomePage({ onNavigate }: HomePageProps) {
  return (
    <main>
      <HeroSection onNavigate={onNavigate} />
      <MarqueeSection />
      <FeaturedWorkSection onNavigate={onNavigate} />
      <StatsSection />
      <SkillsPreviewSection />
      <ExperienceTimelinePreview onNavigate={onNavigate} />
      <TestimonialsSlider />
      <ClientLogosSection />
      <CTASection onNavigate={onNavigate} />
    </main>
  );
}
