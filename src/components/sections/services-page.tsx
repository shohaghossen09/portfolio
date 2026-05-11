"use client";

import { useState } from "react";
import { services, pricing, workflow, faqItems } from "@/lib/data";
import { useScrollAnimation } from "@/hooks/use-animations";
import {
  Code,
  Palette,
  Sparkles,
  Search,
  Smartphone,
  Lightbulb,
  Check,
  ArrowRight,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

// ---------------------------------------------------------------------------
// Icon mapping
// ---------------------------------------------------------------------------
const iconMap: Record<string, React.ElementType> = {
  code: Code,
  palette: Palette,
  sparkles: Sparkles,
  search: Search,
  smartphone: Smartphone,
  lightbulb: Lightbulb,
};

// ---------------------------------------------------------------------------
// Comparison rows – features vs plans
// ---------------------------------------------------------------------------
const comparisonFeatures = [
  { feature: "Pages", starter: "1", professional: "Unlimited", enterprise: "Unlimited" },
  { feature: "Custom Design", starter: false, professional: true, enterprise: true },
  { feature: "Responsive Layout", starter: true, professional: true, enterprise: true },
  { feature: "SEO Optimization", starter: true, professional: true, enterprise: true },
  { feature: "CMS Integration", starter: false, professional: true, enterprise: true },
  { feature: "Animations & Interactions", starter: false, professional: true, enterprise: true },
  { feature: "Design System", starter: false, professional: false, enterprise: true },
  { feature: "Custom Integrations", starter: false, professional: false, enterprise: true },
  { feature: "Performance Audit", starter: false, professional: false, enterprise: true },
  { feature: "Ongoing Maintenance", starter: false, professional: false, enterprise: true },
  { feature: "Revisions", starter: "1 Round", professional: "3 Rounds", enterprise: "Unlimited" },
  { feature: "Support", starter: "Email", professional: "30-Day", enterprise: "Priority" },
];

// ---------------------------------------------------------------------------
// Props
// ---------------------------------------------------------------------------
interface ServicesPageProps {
  onNavigate: (page: string) => void;
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------
export default function ServicesPage({ onNavigate }: ServicesPageProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  // Scroll-animation
  const [headerRef, headerVisible] = useScrollAnimation(0.15);
  const [gridRef, gridVisible] = useScrollAnimation(0.08);
  const [workflowRef, workflowVisible] = useScrollAnimation(0.1);
  const [pricingRef, pricingVisible] = useScrollAnimation(0.1);
  const [compareRef, compareVisible] = useScrollAnimation(0.1);
  const [faqRef, faqVisible] = useScrollAnimation(0.1);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  // Helper – render a check or cross in the comparison table
  const renderCell = (value: boolean | string) => {
    if (typeof value === "string") {
      return <span className="text-sm">{value}</span>;
    }
    return value ? (
      <Check className="mx-auto size-5 text-earth" strokeWidth={2.5} />
    ) : (
      <span className="mx-auto block h-5 w-5 rounded-full border border-border" />
    );
  };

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
          What I Do
        </Badge>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl text-editorial">
          Services
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground text-balance">
          I blend strategy, design, and engineering to craft premium digital
          experiences that drive results. From concept to launch — and beyond.
        </p>
      </section>

      {/* ================================================================= */}
      {/* 2. Services Grid                                                 */}
      {/* ================================================================= */}
      <section className="pb-24 md:pb-32">
        <div
          ref={gridRef}
          className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 transition-all duration-700"
          style={{
            opacity: gridVisible ? 1 : 0,
            transform: gridVisible ? "translateY(0)" : "translateY(30px)",
          }}
        >
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, i) => {
              const Icon = iconMap[service.icon] ?? Code;
              return (
                <Card
                  key={service.title}
                  className="group relative overflow-hidden border-border/60 bg-card transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:border-warm/40"
                  style={{
                    opacity: gridVisible ? 1 : 0,
                    transform: gridVisible
                      ? "translateY(0)"
                      : "translateY(24px)",
                    transitionDelay: `${i * 100}ms`,
                  }}
                >
                  <CardHeader>
                    <div className="mb-3 flex size-12 items-center justify-center rounded-lg bg-warm/10 text-warm-foreground transition-colors group-hover:bg-warm/20">
                      <Icon className="size-6" />
                    </div>
                    <CardTitle className="text-xl font-semibold">{service.title}</CardTitle>
                    <CardDescription className="text-muted-foreground leading-relaxed">
                      {service.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {service.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2 text-sm">
                          <Check className="mt-0.5 size-4 shrink-0 text-earth" />
                          <span className="text-foreground/80">{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 3. Workflow / Process                                            */}
      {/* ================================================================= */}
      <section className="border-t border-border/60 bg-muted/30 py-24 md:py-32">
        <div
          ref={workflowRef}
          className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 transition-all duration-700"
          style={{
            opacity: workflowVisible ? 1 : 0,
            transform: workflowVisible ? "translateY(0)" : "translateY(30px)",
          }}
        >
          <div className="mb-16 text-center">
            <Badge variant="outline" className="mb-4 text-xs tracking-widest uppercase">
              Process
            </Badge>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-editorial">
              How I Work
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
              A proven six-step methodology refined over hundreds of projects to
              ensure exceptional results, every time.
            </p>
          </div>

          {/* Timeline */}
          <div className="relative">
            {/* Connecting line – hidden on mobile, visible md+ */}
            <div className="absolute top-6 left-0 hidden h-0.5 w-full bg-border md:block" />
            <div
              className="absolute top-6 left-0 hidden h-0.5 bg-warm md:block transition-all duration-1000"
              style={{
                width: workflowVisible ? "100%" : "0%",
                transitionDelay: "400ms",
              }}
            />

            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {workflow.map((item, i) => (
                <div
                  key={item.step}
                  className="group relative flex gap-4"
                  style={{
                    opacity: workflowVisible ? 1 : 0,
                    transform: workflowVisible
                      ? "translateY(0)"
                      : "translateY(20px)",
                    transitionDelay: `${200 + i * 120}ms`,
                    transition: "opacity 0.5s ease, transform 0.5s ease",
                  }}
                >
                  {/* Step circle */}
                  <div className="relative z-10 flex size-12 shrink-0 items-center justify-center rounded-full border-2 border-border bg-background font-semibold text-sm transition-colors group-hover:border-warm group-hover:text-warm-foreground">
                    {item.step}
                  </div>

                  {/* Content */}
                  <div className="pt-1">
                    <h3 className="text-lg font-semibold">{item.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 4. Pricing                                                       */}
      {/* ================================================================= */}
      <section className="py-24 md:py-32">
        <div
          ref={pricingRef}
          className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 transition-all duration-700"
          style={{
            opacity: pricingVisible ? 1 : 0,
            transform: pricingVisible ? "translateY(0)" : "translateY(30px)",
          }}
        >
          <div className="mb-16 text-center">
            <Badge variant="outline" className="mb-4 text-xs tracking-widest uppercase">
              Pricing
            </Badge>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-editorial">
              Transparent Pricing
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
              Straightforward plans designed to match your project scope and
              budget. No hidden fees, no surprises.
            </p>
          </div>

          <div className="grid items-start gap-6 md:grid-cols-3">
            {pricing.map((plan, i) => {
              const isHighlighted = plan.highlighted;
              return (
                <Card
                  key={plan.name}
                  className={`relative flex flex-col overflow-hidden transition-all duration-300 ${
                    isHighlighted
                      ? "border-warm shadow-lg scale-[1.02] md:scale-105 bg-warm/5"
                      : "border-border/60 hover:border-border"
                  }`}
                  style={{
                    opacity: pricingVisible ? 1 : 0,
                    transform: pricingVisible
                      ? "translateY(0)"
                      : "translateY(24px)",
                    transitionDelay: `${i * 150}ms`,
                    transitionProperty: "opacity, transform, box-shadow, border-color",
                    transitionDuration: "500ms",
                  }}
                >
                  {isHighlighted && (
                    <div className="absolute right-4 top-4">
                      <Badge className="bg-warm text-warm-foreground border-warm">
                        Popular
                      </Badge>
                    </div>
                  )}

                  <CardHeader className="pb-4">
                    <CardTitle className="text-lg font-semibold">{plan.name}</CardTitle>
                    <CardDescription>{plan.description}</CardDescription>
                  </CardHeader>

                  <CardContent className="flex-1">
                    <div className="mb-6">
                      {plan.price !== "Custom" ? (
                        <div className="flex items-baseline gap-1">
                          <span className="text-4xl font-bold tracking-tight">
                            ${plan.price}
                          </span>
                        </div>
                      ) : (
                        <span className="text-4xl font-bold tracking-tight">
                          Custom
                        </span>
                      )}
                      <p className="mt-1 text-sm text-muted-foreground">{plan.period}</p>
                    </div>

                    <Separator className="mb-6" />

                    <ul className="space-y-3">
                      {plan.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2 text-sm">
                          <Check className="mt-0.5 size-4 shrink-0 text-earth" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>

                  <CardFooter>
                    <Button
                      className={`w-full ${
                        isHighlighted
                          ? "bg-warm text-warm-foreground hover:bg-warm/90"
                          : ""
                      }`}
                      variant={isHighlighted ? "default" : "outline"}
                      onClick={() => onNavigate("contact")}
                    >
                      {plan.cta}
                      <ArrowRight className="ml-1 size-4" />
                    </Button>
                  </CardFooter>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 5. Comparison Table                                              */}
      {/* ================================================================= */}
      <section className="border-t border-border/60 bg-muted/30 py-24 md:py-32">
        <div
          ref={compareRef}
          className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 transition-all duration-700"
          style={{
            opacity: compareVisible ? 1 : 0,
            transform: compareVisible ? "translateY(0)" : "translateY(30px)",
          }}
        >
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-editorial">
              Compare Plans
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
              A quick overview so you can pick the plan that fits your needs.
            </p>
          </div>

          <div className="overflow-x-auto rounded-xl border border-border/60 bg-card">
            <table className="w-full text-left text-sm">
              {/* Header */}
              <thead>
                <tr className="border-b border-border/60 bg-muted/50">
                  <th className="px-6 py-4 font-semibold">Feature</th>
                  <th className="px-6 py-4 text-center font-semibold">Starter</th>
                  <th className="px-6 py-4 text-center font-semibold text-warm">
                    Professional
                  </th>
                  <th className="px-6 py-4 text-center font-semibold">Enterprise</th>
                </tr>
              </thead>
              <tbody>
                {comparisonFeatures.map((row, i) => (
                  <tr
                    key={row.feature}
                    className={`border-b border-border/40 transition-colors hover:bg-muted/30 ${
                      i === comparisonFeatures.length - 1 ? "border-b-0" : ""
                    }`}
                  >
                    <td className="px-6 py-3.5 font-medium">{row.feature}</td>
                    <td className="px-6 py-3.5 text-center text-muted-foreground">
                      {renderCell(row.starter)}
                    </td>
                    <td className="px-6 py-3.5 text-center bg-warm/5 text-foreground">
                      {renderCell(row.professional)}
                    </td>
                    <td className="px-6 py-3.5 text-center text-muted-foreground">
                      {renderCell(row.enterprise)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 6. FAQ                                                           */}
      {/* ================================================================= */}
      <section className="py-24 md:py-32">
        <div
          ref={faqRef}
          className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 transition-all duration-700"
          style={{
            opacity: faqVisible ? 1 : 0,
            transform: faqVisible ? "translateY(0)" : "translateY(30px)",
          }}
        >
          <div className="mb-12 text-center">
            <Badge variant="outline" className="mb-4 text-xs tracking-widest uppercase">
              FAQ
            </Badge>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-editorial">
              Frequently Asked Questions
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
              Common questions about working together. Can&apos;t find what
              you&apos;re looking for? Feel free to reach out.
            </p>
          </div>

          <div className="space-y-3">
            {faqItems.map((item, i) => {
              const isOpen = openFaq === i;
              return (
                <div
                  key={i}
                  className="overflow-hidden rounded-xl border border-border/60 bg-card transition-all duration-200 hover:border-border"
                  style={{
                    opacity: faqVisible ? 1 : 0,
                    transform: faqVisible
                      ? "translateY(0)"
                      : "translateY(16px)",
                    transitionDelay: `${i * 80}ms`,
                    transitionProperty: "opacity, transform, max-height, border-color",
                    transitionDuration: "opacity 0.4s ease, transform 0.4s ease, max-height 0.35s ease, border-color 0.2s ease",
                  }}
                >
                  <button
                    onClick={() => toggleFaq(i)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-medium transition-colors hover:bg-muted/40"
                    aria-expanded={isOpen}
                  >
                    <span className="text-sm sm:text-base">{item.question}</span>
                    {isOpen ? (
                      <ChevronUp className="size-5 shrink-0 text-muted-foreground" />
                    ) : (
                      <ChevronDown className="size-5 shrink-0 text-muted-foreground" />
                    )}
                  </button>

                  <div
                    className="overflow-hidden transition-all duration-350 ease-in-out"
                    style={{
                      maxHeight: isOpen ? "500px" : "0px",
                      opacity: isOpen ? 1 : 0,
                      transition: "max-height 0.35s ease-in-out, opacity 0.25s ease-in-out",
                    }}
                  >
                    <Separator />
                    <div className="px-6 pb-5 pt-4">
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* CTA after FAQ */}
          <div className="mt-12 text-center">
            <p className="mb-4 text-sm text-muted-foreground">
              Still have questions?
            </p>
            <Button variant="outline" onClick={() => onNavigate("contact")}>
              Get in Touch
              <ArrowRight className="ml-1 size-4" />
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
