"use client";

import { useState } from "react";
import { faqItems } from "@/lib/data";
import { useScrollAnimation } from "@/hooks/use-animations";
import { HelpCircle, ChevronDown, ChevronUp, ArrowRight } from "lucide-react";

interface FaqPageProps {
  onNavigate: (page: string) => void;
}

/* ------------------------------------------------------------------ */
/*  FAQ Categories                                                     */
/* ------------------------------------------------------------------ */
const categories = ["All", "Process", "Pricing", "Technical", "Collaboration"] as const;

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
        Frequently Asked Questions
      </h1>
      <p className="max-w-2xl text-base leading-relaxed text-stone-500 md:text-lg">
        Everything you need to know about working together. Can&apos;t find
        the answer you&apos;re looking for? Feel free to reach out directly.
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Category Tabs                                                      */
/* ------------------------------------------------------------------ */
function CategoryTabs({
  activeCategory,
  onCategoryChange,
}: {
  activeCategory: string;
  onCategoryChange: (cat: string) => void;
}) {
  const [ref, isVisible] = useScrollAnimation(0.15);

  return (
    <div
      ref={ref}
      className={`flex flex-wrap gap-2 transition-all duration-700 ${
        isVisible
          ? "translate-y-0 opacity-100"
          : "translate-y-4 opacity-0"
      }`}
    >
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => onCategoryChange(cat)}
          className={`rounded-full px-5 py-2 text-xs font-medium tracking-wide transition-all duration-300 ${
            activeCategory === cat
              ? "bg-stone-900 text-white shadow-sm"
              : "border border-stone-200 bg-white text-stone-500 hover:border-stone-300 hover:text-stone-700"
          }`}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  FAQ Accordion Item                                                 */
/* ------------------------------------------------------------------ */
function FaqItem({
  item,
  index,
  isOpen,
  onToggle,
}: {
  item: (typeof faqItems)[number];
  index: number;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const [ref, isVisible] = useScrollAnimation(0.12);

  return (
    <div
      ref={ref}
      className={`border-b border-stone-200 transition-all duration-700 ${
        isVisible
          ? "translate-y-0 opacity-100"
          : "translate-y-4 opacity-0"
      }`}
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      <button
        onClick={onToggle}
        className="flex w-full items-start justify-between gap-6 py-6 text-left transition-colors duration-200 hover:text-stone-900 md:py-8"
        aria-expanded={isOpen}
      >
        <div className="flex items-start gap-4">
          <HelpCircle
            className={`mt-0.5 h-5 w-5 shrink-0 transition-colors duration-300 ${
              isOpen ? "text-amber-500" : "text-stone-300"
            }`}
            strokeWidth={1.5}
          />
          <span
            className={`text-base font-medium leading-relaxed transition-colors duration-200 md:text-lg ${
              isOpen ? "text-stone-900" : "text-stone-700"
            }`}
          >
            {item.question}
          </span>
        </div>

        <span
          className={`mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
            isOpen
              ? "border-amber-200 bg-amber-50 text-amber-600"
              : "border-stone-200 bg-white text-stone-400"
          }`}
        >
          {isOpen ? (
            <ChevronUp className="h-4 w-4" strokeWidth={2} />
          ) : (
            <ChevronDown className="h-4 w-4" strokeWidth={2} />
          )}
        </span>
      </button>

      {/* Answer panel with smooth grid-template-rows transition */}
      <div
        className="grid transition-all duration-500 ease-in-out"
        style={{
          gridTemplateRows: isOpen ? "1fr" : "0fr",
        }}
      >
        <div className="overflow-hidden">
          <div className="pb-6 pl-9 md:pb-8 md:pl-9">
            <p className="max-w-3xl text-sm leading-relaxed text-stone-500 md:text-base">
              {item.answer}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Contact CTA                                                        */
/* ------------------------------------------------------------------ */
function ContactCta({ onNavigate }: { onNavigate: (page: string) => void }) {
  const [ref, isVisible] = useScrollAnimation(0.2);

  return (
    <div
      ref={ref}
      className={`rounded-xl border border-stone-200 bg-stone-50/50 p-10 text-center transition-all duration-1000 md:p-16 ${
        isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
      }`}
    >
      <h3 className="mb-3 text-2xl font-light tracking-tight text-stone-800 md:text-3xl">
        Still have questions?
      </h3>
      <p className="mx-auto mb-10 max-w-md text-sm leading-relaxed text-stone-500">
        I&apos;m happy to answer any questions about my services, process, or
        pricing. Let&apos;s start a conversation.
      </p>
      <button
        onClick={() => onNavigate("contact")}
        className="group inline-flex items-center gap-3 rounded-full border border-stone-900 bg-stone-900 px-10 py-4 text-sm font-medium tracking-wide text-white transition-all duration-300 hover:bg-stone-800 hover:shadow-lg hover:shadow-stone-900/20"
      >
        Contact Me
        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
      </button>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Main FAQ Page Component                                            */
/* ------------------------------------------------------------------ */
export default function FaqPage({ onNavigate }: FaqPageProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const handleCategoryChange = (cat: string) => {
    setActiveCategory(cat);
    setOpenIndex(null);
  };

  const toggleItem = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const filteredItems =
    activeCategory === "All"
      ? faqItems
      : faqItems.filter((item) => {
          const q = item.question.toLowerCase();
          if (activeCategory === "Process") return q.includes("process") || q.includes("project") || q.includes("take");
          if (activeCategory === "Pricing") return q.includes("pricing") || q.includes("cost");
          if (activeCategory === "Technical") return q.includes("technolog");
          if (activeCategory === "Collaboration") return q.includes("team") || q.includes("mainten");
          return true;
        });

  return (
    <section id="faq" className="min-h-screen bg-white">
      {/* ============================================================ */}
      {/*  1. HEADER                                                   */}
      {/* ============================================================ */}
      <div className="px-6 pb-16 pt-28 md:px-16 lg:px-24 xl:px-32">
        <div className="mx-auto max-w-6xl">
          <SectionLabel icon={HelpCircle} label="FAQ" />
          <HeaderHeading />
        </div>
      </div>

      {/* ============================================================ */}
      {/*  2. FAQ CATEGORIES                                           */}
      {/* ============================================================ */}
      <div className="px-6 pb-10 md:px-16 lg:px-24 xl:px-32">
        <div className="mx-auto max-w-6xl">
          <CategoryTabs
            activeCategory={activeCategory}
            onCategoryChange={handleCategoryChange}
          />
        </div>
      </div>

      {/* ============================================================ */}
      {/*  3. FAQ ACCORDION                                            */}
      {/* ============================================================ */}
      <div className="px-6 pb-28 md:px-16 lg:px-24 xl:px-32">
        <div className="mx-auto max-w-6xl">
          <div className="divide-y divide-stone-200 rounded-xl border border-stone-200 bg-white px-6 md:px-8">
            {filteredItems.map((item, i) => {
              const originalIndex = faqItems.indexOf(item);
              return (
                <FaqItem
                  key={item.question}
                  item={item}
                  index={i}
                  isOpen={openIndex === originalIndex}
                  onToggle={() => toggleItem(originalIndex)}
                />
              );
            })}

            {filteredItems.length === 0 && (
              <div className="py-16 text-center">
                <p className="text-sm text-stone-400">
                  No questions found in this category.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* thin divider */}
      <div className="mx-auto h-px max-w-6xl bg-stone-200" />

      {/* ============================================================ */}
      {/*  4. CONTACT CTA                                              */}
      {/* ============================================================ */}
      <div className="px-6 py-28 md:px-16 lg:px-24 xl:px-32">
        <div className="mx-auto max-w-6xl">
          <ContactCta onNavigate={onNavigate} />
        </div>
      </div>
    </section>
  );
}
