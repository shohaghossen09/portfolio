"use client";

import { useEffect, useState } from "react";
import { ArrowLeft, Home, Compass } from "lucide-react";

interface NotFoundPageProps {
  onNavigate: (page: string) => void;
}

/* ------------------------------------------------------------------ */
/*  Animated entry wrapper                                             */
/* ------------------------------------------------------------------ */
function RevealLine({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  return (
    <div
      className={`transition-all duration-700 ease-out ${className}`}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(24px)",
        transitionDelay: `${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Geometric divider illustration                                     */
/* ------------------------------------------------------------------ */
function GeometricDivider() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className="relative mx-auto flex h-20 w-full max-w-xs items-center justify-center transition-all duration-1000 ease-out"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "scale(1)" : "scale(0.85)",
      }}
    >
      {/* Center diamond */}
      <div className="absolute h-3 w-3 rotate-45 border border-foreground/15 transition-colors duration-500" />

      {/* Left thin line */}
      <div
        className="absolute left-0 top-1/2 h-px bg-foreground/10"
        style={{
          width: visible ? "calc(50% - 20px)" : "0%",
          transition: "width 1s ease-out 0.6s",
        }}
      />

      {/* Right thin line */}
      <div
        className="absolute right-0 top-1/2 h-px bg-foreground/10"
        style={{
          width: visible ? "calc(50% - 20px)" : "0%",
          transition: "width 1s ease-out 0.6s",
        }}
      />

      {/* Outer left dot */}
      <div className="absolute left-[calc(50%-40px)] top-1/2 h-1 w-1 -translate-y-1/2 rounded-full bg-foreground/10" />

      {/* Outer right dot */}
      <div className="absolute right-[calc(50%-40px)] top-1/2 h-1 w-1 -translate-y-1/2 rounded-full bg-foreground/10" />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Decorative corner brackets                                          */
/* ------------------------------------------------------------------ */
function CornerBrackets() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className="pointer-events-none absolute inset-12 md:inset-20 lg:inset-28"
      style={{
        opacity: visible ? 1 : 0,
        transition: "opacity 1s ease-out 0.8s",
      }}
    >
      {/* Top-left corner */}
      <div className="absolute left-0 top-0 h-8 w-8 border-l border-t border-foreground/10" />
      {/* Top-right corner */}
      <div className="absolute right-0 top-0 h-8 w-8 border-r border-t border-foreground/10" />
      {/* Bottom-left corner */}
      <div className="absolute bottom-0 left-0 h-8 w-8 border-b border-l border-foreground/10" />
      {/* Bottom-right corner */}
      <div className="absolute bottom-0 right-0 h-8 w-8 border-b border-r border-foreground/10" />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Floating decorative shapes                                         */
/* ------------------------------------------------------------------ */
function FloatingShapes() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Top-right thin ring */}
      <div className="absolute -top-16 -right-16 h-64 w-64 rounded-full border border-foreground/[0.04] hidden lg:block" />
      <div className="absolute -top-8 -right-8 h-48 w-48 rounded-full border border-foreground/[0.04] hidden lg:block" />

      {/* Bottom-left thin ring */}
      <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full border border-foreground/[0.04] hidden lg:block" />

      {/* Subtle cross mark - top area */}
      <div className="absolute top-[15%] left-[8%] hidden h-6 w-6 lg:block">
        <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-foreground/[0.06]" />
        <div className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-foreground/[0.06]" />
      </div>

      {/* Subtle cross mark - bottom area */}
      <div className="absolute bottom-[20%] right-[12%] hidden h-4 w-4 lg:block">
        <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-foreground/[0.06]" />
        <div className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-foreground/[0.06]" />
      </div>

      {/* Vertical accent line */}
      <div className="absolute top-[25%] right-[6%] hidden h-32 w-px bg-gradient-to-b from-transparent via-foreground/[0.06] to-transparent lg:block" />

      {/* Small dot accents */}
      <div className="absolute top-[35%] right-[5.5%] hidden h-1.5 w-1.5 rounded-full bg-foreground/[0.08] lg:block" />
      <div className="absolute top-[60%] right-[5.5%] hidden h-1.5 w-1.5 rounded-full bg-foreground/[0.08] lg:block" />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Main 404 Page Component                                            */
/* ------------------------------------------------------------------ */
export default function NotFoundPage({ onNavigate }: NotFoundPageProps) {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden">
      <FloatingShapes />
      <CornerBrackets />

      <div className="relative z-10 flex flex-col items-center px-6 py-24">
        {/* ---- Label ---- */}
        <RevealLine delay={100}>
          <span className="mb-6 inline-block text-[10px] font-medium uppercase tracking-[0.35em] text-muted-foreground md:text-xs">
            Error
          </span>
        </RevealLine>

        {/* ---- Large 404 ---- */}
        <RevealLine delay={200}>
          <h1 className="gradient-text text-editorial text-[8rem] font-bold leading-none tracking-tighter select-none sm:text-[10rem] md:text-[14rem] lg:text-[18rem]">
            404
          </h1>
        </RevealLine>

        {/* ---- Geometric divider ---- */}
        <div className="mt-4 mb-8 md:mt-6 md:mb-10">
          <GeometricDivider />
        </div>

        {/* ---- Heading ---- */}
        <RevealLine delay={400}>
          <h2 className="text-editorial text-balance text-center text-2xl font-semibold tracking-tight text-foreground md:text-3xl lg:text-4xl">
            Page Not Found
          </h2>
        </RevealLine>

        {/* ---- Description ---- */}
        <RevealLine delay={550}>
          <p className="mt-4 max-w-md text-center text-sm leading-relaxed text-muted-foreground md:mt-5 md:text-base">
            The page you&apos;re looking for doesn&apos;t exist or has been moved.
          </p>
        </RevealLine>

        {/* ---- CTA Buttons ---- */}
        <RevealLine delay={700}>
          <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:gap-4">
            {/* Primary: Back to Home */}
            <button
              onClick={() => onNavigate("home")}
              className="group inline-flex items-center gap-2.5 rounded-full bg-foreground px-8 py-3.5 text-sm font-medium text-background transition-all duration-300 hover:gap-3.5 hover:bg-foreground/90 hover:shadow-lg hover:shadow-foreground/10"
            >
              <Home className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-0.5" />
              Back to Home
            </button>

            {/* Secondary: Go to Portfolio */}
            <button
              onClick={() => onNavigate("portfolio")}
              className="group inline-flex items-center gap-2.5 rounded-full border border-foreground/15 bg-transparent px-8 py-3.5 text-sm font-medium text-foreground transition-all duration-300 hover:border-foreground/30 hover:bg-foreground/5"
            >
              <Compass className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
              Go to Portfolio
            </button>
          </div>
        </RevealLine>

        {/* ---- Back link ---- */}
        <RevealLine delay={850}>
          <button
            onClick={() => onNavigate("home")}
            className="group mt-8 inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors duration-300 hover:text-foreground"
          >
            <ArrowLeft className="h-3 w-3 transition-transform duration-300 group-hover:-translate-x-1" />
            or go back
          </button>
        </RevealLine>
      </div>

      {/* ---- Bottom decorative line ---- */}
      <div className="absolute bottom-0 left-0 right-0">
        <div className="mx-auto h-px w-24 bg-gradient-to-r from-transparent via-foreground/10 to-transparent" />
      </div>
    </main>
  );
}
