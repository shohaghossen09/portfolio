"use client";

import { useRef } from "react";
import {
  experience,
  education,
  skills,
  tools,
  awards,
  siteConfig,
} from "@/lib/data";
import { useScrollAnimation, useCountUp } from "@/hooks/use-animations";
import {
  Download,
  Award,
  Briefcase,
  GraduationCap,
  Code,
  Palette,
} from "lucide-react";

interface AboutPageProps {
  onNavigate: (page: string) => void;
}

/* ------------------------------------------------------------------ */
/*  Small reusable sub-section header                                  */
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
/*  Stat highlight box                                                 */
/* ------------------------------------------------------------------ */
function StatBox({
  value,
  suffix,
  label,
}: {
  value: number;
  suffix: string;
  label: string;
}) {
  const { count, ref } = useCountUp(value, 1800);

  return (
    <div ref={ref} className="flex flex-col items-center text-center">
      <span className="text-4xl font-light tracking-tight text-stone-800 md:text-5xl">
        {count}
        {suffix}
      </span>
      <span className="mt-2 text-xs font-medium uppercase tracking-[0.2em] text-stone-400">
        {label}
      </span>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Main About Page Component                                          */
/* ------------------------------------------------------------------ */
export default function AboutPage({ onNavigate }: AboutPageProps) {
  /* ---- individual refs for skill bars ---- */
  const skillRefs = useRef<(HTMLDivElement | null)[]>([]);
  const skillVisibility = useRef<boolean[]>(new Array(skills.length).fill(false));

  const handleSkillRef = (index: number) => (el: HTMLDivElement | null) => {
    skillRefs.current[index] = el;
    if (el && !skillVisibility.current[index]) {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            skillVisibility.current[index] = true;
            observer.unobserve(entry.target);
            // trigger re-render via a tiny hack — we'll use state below
          }
        },
        { threshold: 0.3 }
      );
      observer.observe(el);
    }
  };

  /* ---- unique category list for tools ---- */
  const categories = Array.from(new Set(tools.map((t) => t.category)));

  return (
    <section id="about" className="min-h-screen bg-white">
      {/* ============================================================ */}
      {/*  1. PERSONAL STORY / HERO                                    */}
      {/* ============================================================ */}
      <div className="px-6 py-28 md:px-16 lg:px-24 xl:px-32">
        <div className="mx-auto max-w-6xl">
          <div className="grid items-start gap-16 md:grid-cols-5 lg:gap-24">
            {/* Portrait */}
            <div className="md:col-span-2">
              <div className="relative aspect-[4/5] w-full max-w-sm overflow-hidden bg-stone-100">
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop&crop=face"
                  alt={`${siteConfig.name} portrait`}
                  className="h-full w-full object-cover grayscale-[20%] transition-all duration-700 hover:grayscale-0"
                />
                {/* subtle frame accent */}
                <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-stone-200/60" />
              </div>
            </div>

            {/* Bio */}
            <div className="flex flex-col justify-center md:col-span-3">
              <HeroHeading />
              <div className="space-y-5 text-base leading-relaxed text-stone-600 md:text-lg">
                <p>
                  I&apos;m Alexandre Moreau — a creative developer and designer
                  based in Zurich, Switzerland. For over a decade I&apos;ve been
                  crafting digital experiences that live at the intersection of
                  design and technology, helping brands translate their vision
                  into meaningful, memorable products.
                </p>
                <p>
                  My approach is rooted in Swiss design principles: clarity,
                  precision, and purposeful restraint. I believe the best
                  interfaces don&apos;t draw attention to themselves — they make
                  people feel something. Every pixel, every interaction, and every
                  line of code serves a larger narrative.
                </p>
                <p>
                  When I&apos;m not at my desk you&apos;ll find me exploring the
                  Alps with a camera, experimenting with generative art, or
                  volunteering at local design workshops. I&apos;m endlessly
                  curious and always looking for the next challenge that pushes
                  the boundaries of what the web can be.
                </p>
              </div>

              {/* Highlights grid */}
              <div className="mt-14 grid grid-cols-2 gap-8 sm:grid-cols-4">
                <StatBox value={12} suffix="+" label="Years" />
                <StatBox value={150} suffix="+" label="Projects" />
                <StatBox value={85} suffix="+" label="Clients" />
                <StatBox value={25} suffix="+" label="Awards" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* thin divider */}
      <div className="mx-auto h-px max-w-6xl bg-stone-200" />

      {/* ============================================================ */}
      {/*  2. EXPERIENCE TIMELINE                                      */}
      {/* ============================================================ */}
      <div className="px-6 py-28 md:px-16 lg:px-24 xl:px-32">
        <div className="mx-auto max-w-6xl">
          <SectionLabel icon={Briefcase} label="Experience" />

          <div className="relative ml-6 border-l border-stone-200 md:ml-24">
            {experience.map((item, i) => (
              <ExperienceItem key={i} item={item} index={i} />
            ))}
          </div>
        </div>
      </div>

      {/* thin divider */}
      <div className="mx-auto h-px max-w-6xl bg-stone-200" />

      {/* ============================================================ */}
      {/*  3. EDUCATION                                                */}
      {/* ============================================================ */}
      <div className="px-6 py-28 md:px-16 lg:px-24 xl:px-32">
        <div className="mx-auto max-w-6xl">
          <SectionLabel icon={GraduationCap} label="Education" />

          <div className="grid gap-8 md:grid-cols-2">
            {education.map((item, i) => (
              <EducationCard key={i} item={item} index={i} />
            ))}
          </div>
        </div>
      </div>

      {/* thin divider */}
      <div className="mx-auto h-px max-w-6xl bg-stone-200" />

      {/* ============================================================ */}
      {/*  4. SKILLS                                                   */}
      {/* ============================================================ */}
      <div className="px-6 py-28 md:px-16 lg:px-24 xl:px-32">
        <div className="mx-auto max-w-6xl">
          <SectionLabel icon={Code} label="Skills" />

          <div className="space-y-8">
            {skills.map((skill, i) => (
              <SkillBar
                key={i}
                skill={skill}
                index={i}
                skillRefs={skillRefs}
                skillVisibility={skillVisibility}
              />
            ))}
          </div>
        </div>
      </div>

      {/* thin divider */}
      <div className="mx-auto h-px max-w-6xl bg-stone-200" />

      {/* ============================================================ */}
      {/*  5. TOOLS & TECHNOLOGIES                                     */}
      {/* ============================================================ */}
      <div className="px-6 py-28 md:px-16 lg:px-24 xl:px-32">
        <div className="mx-auto max-w-6xl">
          <SectionLabel icon={Palette} label="Tools &amp; Technologies" />

          <div className="space-y-10">
            {categories.map((cat) => (
              <ToolCategory key={cat} category={cat} />
            ))}
          </div>
        </div>
      </div>

      {/* thin divider */}
      <div className="mx-auto h-px max-w-6xl bg-stone-200" />

      {/* ============================================================ */}
      {/*  6. AWARDS & ACHIEVEMENTS                                    */}
      {/* ============================================================ */}
      <div className="px-6 py-28 md:px-16 lg:px-24 xl:px-32">
        <div className="mx-auto max-w-6xl">
          <SectionLabel icon={Award} label="Awards &amp; Achievements" />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {awards.map((award, i) => (
              <AwardCard key={i} award={award} index={i} />
            ))}
          </div>
        </div>
      </div>

      {/* ============================================================ */}
      {/*  7. DOWNLOAD CV CTA                                          */}
      {/* ============================================================ */}
      <div className="px-6 pb-32 md:px-16 lg:px-24 xl:px-32">
        <div className="mx-auto max-w-6xl">
          <DownloadCta onNavigate={onNavigate} />
        </div>
      </div>
    </section>
  );
}

/* ================================================================== */
/*  Sub-components                                                     */
/* ================================================================== */

/* ---------- Hero Heading ---------- */
function HeroHeading() {
  const [ref, isVisible] = useScrollAnimation(0.1);

  return (
    <h1
      ref={ref}
      className={`mb-8 text-4xl font-light tracking-tight text-stone-900 transition-all duration-1000 md:text-5xl lg:text-6xl ${
        isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
      }`}
    >
      About Me
    </h1>
  );
}

/* ---------- Experience Item ---------- */
function ExperienceItem({
  item,
  index,
}: {
  item: (typeof experience)[number];
  index: number;
}) {
  const [ref, isVisible] = useScrollAnimation(0.15);

  return (
    <div
      ref={ref}
      className={`relative mb-16 pl-10 transition-all duration-700 ${
        isVisible
          ? "translate-y-0 opacity-100"
          : "translate-y-6 opacity-0"
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      {/* dot */}
      <span className="absolute -left-[5px] top-1.5 h-[10px] w-[10px] rounded-full border-2 border-stone-400 bg-white" />
      {/* year label */}
      <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.2em] text-stone-400">
        {item.year}
      </span>
      {/* content */}
      <h3 className="text-xl font-medium text-stone-800">{item.role}</h3>
      <p className="mt-1 text-sm font-medium text-stone-500">{item.company}</p>
      <p className="mt-3 max-w-lg text-sm leading-relaxed text-stone-600">
        {item.description}
      </p>
    </div>
  );
}

/* ---------- Education Card ---------- */
function EducationCard({
  item,
  index,
}: {
  item: (typeof education)[number];
  index: number;
}) {
  const [ref, isVisible] = useScrollAnimation(0.15);

  return (
    <div
      ref={ref}
      className={`rounded-lg border border-stone-200 bg-stone-50/50 p-8 transition-all duration-700 hover:border-stone-300 hover:shadow-sm ${
        isVisible
          ? "translate-y-0 opacity-100"
          : "translate-y-6 opacity-0"
      }`}
      style={{ transitionDelay: `${index * 120}ms` }}
    >
      <span className="mb-3 block text-xs font-semibold uppercase tracking-[0.2em] text-stone-400">
        {item.year}
      </span>
      <h3 className="text-lg font-medium text-stone-800">{item.degree}</h3>
      <p className="mt-1 text-sm font-medium text-stone-500">{item.school}</p>
      <p className="mt-3 text-sm leading-relaxed text-stone-600">
        {item.description}
      </p>
    </div>
  );
}

/* ---------- Skill Bar ---------- */
function SkillBar({
  skill,
  index,
  skillRefs,
  skillVisibility,
}: {
  skill: (typeof skills)[number];
  index: number;
  skillRefs: React.RefObject<(HTMLDivElement | null)[]>;
  skillVisibility: React.RefObject<boolean[]>;
}) {
  /* We track visibility via a local useScrollAnimation so the bar animates. */
  const [barRef, isVisible] = useScrollAnimation(0.25);

  return (
    <div
      ref={barRef}
      className={`transition-all duration-700 ${
        isVisible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
      }`}
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      <div className="mb-2 flex items-center justify-between">
        <span className="text-sm font-medium text-stone-700">{skill.name}</span>
        <span className="text-xs tabular-nums text-stone-400">
          {skill.level}%
        </span>
      </div>
      {/* track */}
      <div className="h-[6px] w-full overflow-hidden rounded-full bg-stone-100">
        {/* fill — earthy warm tone */}
        <div
          className="h-full rounded-full bg-gradient-to-r from-amber-600/80 via-amber-500/80 to-yellow-500/70 transition-all duration-1000 ease-out"
          style={{
            width: isVisible ? `${skill.level}%` : "0%",
            transitionDelay: `${index * 80 + 200}ms`,
          }}
        />
      </div>
    </div>
  );
}

/* ---------- Tool Category ---------- */
function ToolCategory({ category }: { category: string }) {
  const [ref, isVisible] = useScrollAnimation(0.1);
  const categoryTools = tools.filter((t) => t.category === category);

  return (
    <div ref={ref}>
      <h4
        className={`mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-stone-400 transition-all duration-700 ${
          isVisible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
        }`}
      >
        {category}
      </h4>
      <div className="flex flex-wrap gap-3">
        {categoryTools.map((tool, i) => (
          <span
            key={tool.name}
            className={`inline-flex items-center rounded-md border border-stone-200 bg-stone-50 px-4 py-2 text-sm font-medium text-stone-600 transition-all duration-500 hover:border-stone-400 hover:bg-stone-100 hover:text-stone-800 ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-3 opacity-0"
            }`}
            style={{ transitionDelay: `${i * 60}ms` }}
          >
            {tool.name}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---------- Award Card ---------- */
function AwardCard({
  award,
  index,
}: {
  award: (typeof awards)[number];
  index: number;
}) {
  const [ref, isVisible] = useScrollAnimation(0.15);

  return (
    <div
      ref={ref}
      className={`group relative overflow-hidden rounded-lg border border-stone-200 bg-white p-6 transition-all duration-700 hover:border-amber-200 hover:shadow-sm ${
        isVisible
          ? "translate-y-0 opacity-100"
          : "translate-y-6 opacity-0"
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      {/* warm accent bar */}
      <div className="absolute left-0 top-0 h-full w-[3px] bg-gradient-to-b from-amber-500 to-amber-600 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      <div className="flex items-start gap-4">
        <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-amber-50 text-amber-600 transition-colors duration-300 group-hover:bg-amber-100">
          <Award className="h-4 w-4" strokeWidth={1.5} />
        </div>
        <div>
          <span className="block text-xs font-semibold uppercase tracking-[0.2em] text-amber-600/80">
            {award.year}
          </span>
          <h4 className="mt-1 text-sm font-medium text-stone-800">
            {award.title}
          </h4>
          <p className="mt-1 text-xs text-stone-500">{award.organization}</p>
        </div>
      </div>
    </div>
  );
}

/* ---------- Download CTA ---------- */
function DownloadCta({ onNavigate }: { onNavigate: (page: string) => void }) {
  const [ref, isVisible] = useScrollAnimation(0.2);

  return (
    <div
      ref={ref}
      className={`flex flex-col items-center text-center transition-all duration-1000 ${
        isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
      }`}
    >
      <h2 className="mb-4 text-2xl font-light tracking-tight text-stone-800 md:text-3xl">
        Let&apos;s work together
      </h2>
      <p className="mb-10 max-w-md text-sm leading-relaxed text-stone-500">
        Interested in collaborating? Download my resume or get in touch to
        discuss your next project.
      </p>
      <button
        onClick={() => onNavigate("contact")}
        className="group inline-flex items-center gap-3 rounded-full border border-stone-900 bg-stone-900 px-10 py-4 text-sm font-medium tracking-wide text-white transition-all duration-300 hover:bg-stone-800 hover:shadow-lg hover:shadow-stone-900/20"
      >
        <Download className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
        Download Resume
      </button>
    </div>
  );
}
