"use client";

import { useState, useEffect, useCallback, useSyncExternalStore } from "react";
import { projects, projectCategories } from "@/lib/data";
import { useScrollAnimation } from "@/hooks/use-animations";
import { ExternalLink, Github, X, ArrowRight } from "lucide-react";

interface PortfolioPageProps {
  onNavigate: (page: string) => void;
}

/* Small wrapper component to isolate the ref access from strict lint rules */
function ScrollReveal({
  children,
  delay,
  yOffset = 8,
}: {
  children: React.ReactNode;
  delay?: string;
  yOffset?: number;
}) {
  const [visible, setVisible] = useState(false);
  const containerRef = useCallback((node: HTMLDivElement | null) => {
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className="transition-all duration-700"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : `translateY(${yOffset}px)`,
        transitionDelay: delay || "0ms",
      }}
    >
      {children}
    </div>
  );
}

export default function PortfolioPage({ onNavigate }: PortfolioPageProps) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState<
    (typeof projects)[number] | null
  >(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const [filterKey, setFilterKey] = useState(0);
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  // useScrollAnimation is imported for potential future use via the shared ScrollReveal pattern

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  const handleFilterChange = useCallback(
    (category: string) => {
      if (category === activeCategory) return;
      setIsAnimating(true);
      setTimeout(() => {
        setActiveCategory(category);
        setFilterKey((prev) => prev + 1);
        setIsAnimating(false);
      }, 200);
    },
    [activeCategory]
  );

  // Hydration guard handled by useSyncExternalStore above

  // Lock body scroll when modal is open
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedProject]);

  // Close modal on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <section className="min-h-screen bg-background">
      {/* ===== Header ===== */}
      <ScrollReveal>
        <div className="pt-32 pb-12 px-6 md:px-12 lg:px-20 max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-px w-12 bg-foreground/30" />
            <span className="text-sm font-medium uppercase tracking-widest text-muted-foreground">
              My Work
            </span>
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground">
            Portfolio
          </h1>
          <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed">
            A curated selection of projects that showcase my approach to design
            and development — where aesthetics meet functionality, and every
            pixel serves a purpose.
          </p>
        </div>
      </ScrollReveal>

      {/* ===== Category Filter ===== */}
      <ScrollReveal delay="200ms" yOffset={6}>
        <div className="px-6 md:px-12 lg:px-20 max-w-7xl mx-auto pb-10">
          <div className="flex flex-wrap gap-3">
            {projectCategories.map((category) => (
              <button
                key={category}
                onClick={() => handleFilterChange(category)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 cursor-pointer ${
                  activeCategory === category
                    ? "bg-foreground text-background shadow-lg"
                    : "border border-border text-muted-foreground hover:border-foreground/40 hover:text-foreground"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
          <div className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
            <span>
              Showing{" "}
              <span className="font-medium text-foreground">
                {filteredProjects.length}
              </span>{" "}
              project{filteredProjects.length !== 1 ? "s" : ""}
            </span>
            {activeCategory !== "All" && (
              <button
                onClick={() => handleFilterChange("All")}
                className="ml-2 text-foreground underline underline-offset-4 hover:text-foreground/70 transition-colors cursor-pointer"
              >
                Clear filter
              </button>
            )}
          </div>
        </div>
      </ScrollReveal>

      {/* ===== Project Grid ===== */}
      <ScrollReveal delay="300ms" yOffset={6}>
        <div className="px-6 md:px-12 lg:px-20 max-w-7xl mx-auto pb-24">
          <div
            key={filterKey}
            className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 transition-all duration-300 ${
              isAnimating ? "opacity-0 scale-[0.98]" : "opacity-100 scale-100"
            }`}
          >
            {filteredProjects.map((project, index) => (
              <div
                key={project.id}
                className="group relative cursor-pointer"
                style={{
                  animationDelay:
                    mounted && !isAnimating ? `${index * 80}ms` : "0ms",
                  animation:
                    mounted && !isAnimating
                      ? "portfolioFadeInUp 0.5s ease-out forwards"
                      : "none",
                  opacity: isAnimating ? 0 : undefined,
                }}
                onClick={() => setSelectedProject(project)}
              >
                {/* Image Container */}
                <div className="relative overflow-hidden rounded-2xl aspect-[4/3] bg-muted">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    loading="lazy"
                  />

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-6">
                    <span className="inline-block self-start px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-white text-xs font-medium mb-3 translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75">
                      {project.category}
                    </span>

                    <h3 className="text-white text-xl font-bold mb-1 translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-100">
                      {project.title}
                    </h3>

                    <p className="text-white/80 text-sm leading-relaxed line-clamp-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-150">
                      {project.description}
                    </p>

                    <div className="flex items-center gap-3 mt-4 translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-200">
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-white text-foreground rounded-full text-sm font-medium hover:bg-white/90 transition-colors"
                      >
                        View Project
                        <ArrowRight className="w-3.5 h-3.5" />
                      </a>
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/20 backdrop-blur-sm text-white hover:bg-white/30 transition-colors"
                        aria-label="GitHub"
                      >
                        <Github className="w-4 h-4" />
                      </a>
                    </div>
                  </div>

                  {/* Featured Badge */}
                  {project.featured && (
                    <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-foreground text-background text-xs font-medium">
                      Featured
                    </div>
                  )}
                </div>

                {/* Card Info */}
                <div className="mt-4 px-1">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-lg font-semibold text-foreground group-hover:text-foreground/80 transition-colors">
                      {project.title}
                    </h3>
                    <span className="text-sm text-muted-foreground">
                      {project.year}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3 line-clamp-1">
                    {project.client}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-0.5 rounded-full bg-muted text-muted-foreground text-xs font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Empty State */}
          {filteredProjects.length === 0 && (
            <div className="text-center py-20">
              <p className="text-muted-foreground text-lg">
                No projects found in this category.
              </p>
              <button
                onClick={() => handleFilterChange("All")}
                className="mt-4 text-foreground underline underline-offset-4 hover:text-foreground/70 transition-colors cursor-pointer"
              >
                View all projects
              </button>
            </div>
          )}
        </div>
      </ScrollReveal>

      {/* ===== CTA Section ===== */}
      <div className="bg-foreground text-background">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 py-20 text-center">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            Have a project in mind?
          </h2>
          <p className="mt-4 text-background/70 max-w-xl mx-auto text-lg">
            I&apos;m always open to discussing new projects, creative ideas, or
            opportunities to be part of your vision.
          </p>
          <button
            onClick={() => onNavigate("contact")}
            className="mt-8 inline-flex items-center gap-2 px-8 py-4 bg-background text-foreground rounded-full font-medium text-base hover:bg-background/90 transition-all duration-300 cursor-pointer"
          >
            Let&apos;s Work Together
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* ===== Project Detail Modal ===== */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
          onClick={() => setSelectedProject(null)}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm portfolio-animate-fadeIn" />

          {/* Modal Content */}
          <div
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-card rounded-2xl shadow-2xl portfolio-animate-modalIn"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 z-10 flex items-center justify-center w-10 h-10 rounded-full bg-black/40 backdrop-blur-sm text-white hover:bg-black/60 transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Project Image */}
            <div className="relative aspect-video overflow-hidden rounded-t-2xl">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              {selectedProject.featured && (
                <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-white text-xs font-medium">
                  Featured Project
                </div>
              )}
            </div>

            {/* Project Details */}
            <div className="p-6 md:p-8">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
                <div>
                  <h2 className="text-2xl md:text-3xl font-bold text-foreground">
                    {selectedProject.title}
                  </h2>
                  <div className="flex flex-wrap items-center gap-3 mt-2 text-sm text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-muted font-medium">
                      {selectedProject.category}
                    </span>
                    <span>{selectedProject.year}</span>
                    <span className="hidden sm:inline">&middot;</span>
                    <span>{selectedProject.client}</span>
                  </div>
                </div>
              </div>

              <p className="text-muted-foreground leading-relaxed mb-8">
                {selectedProject.description}
              </p>

              <div className="mb-8">
                <h4 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-3">
                  Technologies &amp; Tools
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1.5 rounded-full border border-border text-sm text-muted-foreground font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-6 border-t border-border">
                <a
                  href={selectedProject.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-foreground text-background rounded-full font-medium hover:bg-foreground/90 transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  View Live Project
                </a>
                <a
                  href={selectedProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-border text-foreground rounded-full font-medium hover:bg-muted transition-colors"
                >
                  <Github className="w-4 h-4" />
                  View Source Code
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Keyframe animations */}
      <style jsx global>{`
        @keyframes portfolioFadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes portfolioFadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes portfolioModalIn {
          from {
            opacity: 0;
            transform: scale(0.95) translateY(10px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }

        .portfolio-animate-fadeIn {
          animation: portfolioFadeIn 0.3s ease-out forwards;
        }

        .portfolio-animate-modalIn {
          animation: portfolioModalIn 0.4s ease-out forwards;
        }
      `}</style>
    </section>
  );
}
