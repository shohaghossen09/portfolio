"use client";

import { useState, useEffect, useCallback, useSyncExternalStore } from "react";
import { blogPosts, blogCategories } from "@/lib/data";
import { useScrollAnimation } from "@/hooks/use-animations";
import { Search, Clock, Tag, ArrowRight, Calendar } from "lucide-react";

interface BlogPageProps {
  onNavigate: (page: string) => void;
}

/* ────────────────────────────────────────────
   ScrollReveal – lightweight intersection wrapper
   ──────────────────────────────────────────── */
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

/* ────────────────────────────────────────────
   Helper: format a date string
   ──────────────────────────────────────────── */
function formatDate(dateStr: string) {
  const d = new Date(dateStr);
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

/* ────────────────────────────────────────────
   POSTS PER PAGE
   ──────────────────────────────────────────── */
const POSTS_PER_PAGE = 6;

export default function BlogPage({ onNavigate }: BlogPageProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [isAnimating, setIsAnimating] = useState(false);
  const [filterKey, setFilterKey] = useState(0);
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  // useScrollAnimation is imported for potential future use via the shared ScrollReveal pattern

  const featuredPost = blogPosts.find((p) => p.featured) ?? blogPosts[0];
  const remainingPosts = blogPosts.filter((p) => p.id !== featuredPost.id);

  /* ── Filtering ── */
  const filteredPosts = remainingPosts.filter((post) => {
    const matchesSearch =
      searchQuery === "" ||
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory =
      activeCategory === "All" || post.category === activeCategory;

    return matchesSearch && matchesCategory;
  });

  /* ── Pagination ── */
  const totalPages = Math.ceil(filteredPosts.length / POSTS_PER_PAGE);
  const paginatedPosts = filteredPosts.slice(
    0,
    currentPage * POSTS_PER_PAGE
  );
  const hasMore = currentPage < totalPages;

  /* ── Handlers ── */
  const handleFilterChange = useCallback(
    (category: string) => {
      if (category === activeCategory) return;
      setIsAnimating(true);
      setTimeout(() => {
        setActiveCategory(category);
        setCurrentPage(1);
        setFilterKey((prev) => prev + 1);
        setIsAnimating(false);
      }, 200);
    },
    [activeCategory]
  );

  const handleSearch = useCallback(
    (value: string) => {
      setSearchQuery(value);
      setCurrentPage(1);
      setFilterKey((prev) => prev + 1);
    },
    []
  );

  const handleLoadMore = () => {
    setCurrentPage((prev) => prev + 1);
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
    }
  };

  /* ── Hydration guard handled by useSyncExternalStore above ── */

  return (
    <section className="min-h-screen bg-background">
      {/* ================================================================
          1. HEADER
          ================================================================ */}
      <ScrollReveal>
        <div className="pt-32 pb-12 px-6 md:px-12 lg:px-20 max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-px w-12 bg-foreground/30" />
            <span className="text-sm font-medium uppercase tracking-widest text-muted-foreground">
              Journal
            </span>
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground">
            Blog
          </h1>
          <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed">
            Thoughts on design, development, and the creative process. I write
            about the things I learn, the trends I observe, and the ideas that
            shape modern digital experiences.
          </p>
        </div>
      </ScrollReveal>

      {/* ================================================================
          2. FEATURED ARTICLE
          ================================================================ */}
      <ScrollReveal delay="100ms" yOffset={6}>
        <div className="px-6 md:px-12 lg:px-20 max-w-7xl mx-auto pb-16">
          <div className="group relative overflow-hidden rounded-2xl cursor-pointer">
            {/* Image */}
            <div className="relative aspect-[21/9] sm:aspect-[3/1] bg-muted">
              <img
                src={featuredPost.image}
                alt={featuredPost.title}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
              {/* Dark overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/10" />
            </div>

            {/* Content overlay */}
            <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-10 md:p-14">
              <div className="max-w-2xl">
                {/* Category badge */}
                <span className="inline-block px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-white text-xs font-semibold uppercase tracking-wider mb-4">
                  {featuredPost.category}
                </span>

                {/* Title */}
                <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight tracking-tight mb-3">
                  {featuredPost.title}
                </h2>

                {/* Excerpt */}
                <p className="text-white/80 text-sm sm:text-base md:text-lg leading-relaxed line-clamp-2 mb-5">
                  {featuredPost.excerpt}
                </p>

                {/* Meta */}
                <div className="flex flex-wrap items-center gap-4 text-white/70 text-sm mb-6">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" />
                    {formatDate(featuredPost.date)}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    {featuredPost.readTime}
                  </span>
                </div>

                {/* CTA */}
                <button className="inline-flex items-center gap-2 px-6 py-3 bg-white text-foreground rounded-full text-sm font-semibold hover:bg-white/90 transition-all duration-300 group/btn cursor-pointer">
                  Read More
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </ScrollReveal>

      {/* ================================================================
          3. SEARCH & FILTER BAR
          ================================================================ */}
      <ScrollReveal delay="150ms" yOffset={6}>
        <div className="px-6 md:px-12 lg:px-20 max-w-7xl mx-auto pb-8">
          {/* Search input */}
          <div className="relative mb-6 max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
            <input
              type="text"
              placeholder="Search articles..."
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-full border border-border bg-background text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-foreground/20 focus:border-foreground/40 transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => handleSearch("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground hover:text-foreground transition-colors cursor-pointer px-2 py-0.5 rounded-full hover:bg-muted"
              >
                Clear
              </button>
            )}
          </div>

          {/* Category filter buttons */}
          <div className="flex flex-wrap gap-2.5">
            {blogCategories.map((category) => (
              <button
                key={category}
                onClick={() => handleFilterChange(category)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 cursor-pointer ${
                  activeCategory === category
                    ? "bg-foreground text-background shadow-lg"
                    : "border border-border text-muted-foreground hover:border-foreground/40 hover:text-foreground"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Results count */}
          <div className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
            <span>
              Showing{" "}
              <span className="font-medium text-foreground">
                {paginatedPosts.length}
              </span>{" "}
              article{paginatedPosts.length !== 1 ? "s" : ""}
            </span>
            {(activeCategory !== "All" || searchQuery) && (
              <button
                onClick={() => {
                  setActiveCategory("All");
                  handleSearch("");
                }}
                className="ml-2 text-foreground underline underline-offset-4 hover:text-foreground/70 transition-colors cursor-pointer"
              >
                Clear filters
              </button>
            )}
          </div>
        </div>
      </ScrollReveal>

      {/* ================================================================
          4. BLOG GRID
          ================================================================ */}
      <ScrollReveal delay="250ms" yOffset={6}>
        <div className="px-6 md:px-12 lg:px-20 max-w-7xl mx-auto pb-16">
          <div
            key={filterKey}
            className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 transition-all duration-300 ${
              isAnimating
                ? "opacity-0 scale-[0.98]"
                : "opacity-100 scale-100"
            }`}
          >
            {paginatedPosts.map((post, index) => (
              <article
                key={post.id}
                className="group flex flex-col bg-card border border-border rounded-2xl overflow-hidden transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lg hover:shadow-foreground/5 cursor-pointer"
                style={{
                  animationDelay:
                    mounted && !isAnimating ? `${index * 80}ms` : "0ms",
                  animation:
                    mounted && !isAnimating
                      ? "blogFadeInUp 0.5s ease-out forwards"
                      : "none",
                  opacity: isAnimating ? 0 : undefined,
                }}
              >
                {/* Card image */}
                <div className="relative overflow-hidden aspect-[16/10] bg-muted">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    loading="lazy"
                  />
                  {/* Category badge on image */}
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-foreground/80 backdrop-blur-sm text-white text-xs font-semibold">
                    {post.category}
                  </span>
                </div>

                {/* Card body */}
                <div className="flex flex-col flex-1 p-5">
                  {/* Date & read time */}
                  <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {formatDate(post.date)}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {post.readTime}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-semibold text-foreground leading-snug mb-2 group-hover:text-foreground/80 transition-colors line-clamp-2">
                    {post.title}
                  </h3>

                  {/* Excerpt */}
                  <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3 mb-4 flex-1">
                    {post.excerpt}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-muted text-muted-foreground text-xs font-medium"
                      >
                        <Tag className="w-2.5 h-2.5" />
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Read more */}
                  <button className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground group/link cursor-pointer">
                    Read More
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover/link:translate-x-1" />
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* Empty state */}
          {filteredPosts.length === 0 && (
            <div className="text-center py-20">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-muted mb-4">
                <Search className="w-6 h-6 text-muted-foreground" />
              </div>
              <p className="text-muted-foreground text-lg font-medium mb-1">
                No articles found
              </p>
              <p className="text-muted-foreground/70 text-sm mb-4">
                Try adjusting your search or filter criteria.
              </p>
              <button
                onClick={() => {
                  setActiveCategory("All");
                  handleSearch("");
                }}
                className="text-foreground underline underline-offset-4 hover:text-foreground/70 transition-colors cursor-pointer"
              >
                View all articles
              </button>
            </div>
          )}
        </div>
      </ScrollReveal>

      {/* ================================================================
          5. PAGINATION
          ================================================================ */}
      {hasMore && (
        <ScrollReveal>
          <div className="px-6 md:px-12 lg:px-20 max-w-7xl mx-auto pb-20 flex justify-center">
            <button
              onClick={handleLoadMore}
              disabled={isAnimating}
              className="inline-flex items-center gap-2 px-8 py-3.5 border border-border rounded-full text-sm font-medium text-foreground hover:bg-foreground hover:text-background transition-all duration-300 disabled:opacity-50 disabled:pointer-events-none cursor-pointer"
            >
              Load More
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </ScrollReveal>
      )}

      {/* Page numbers (visible when there are multiple pages) */}
      {totalPages > 1 && (
        <ScrollReveal>
          <div className="px-6 md:px-12 lg:px-20 max-w-7xl mx-auto pb-6 flex justify-center items-center gap-2">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(
              (page) => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`w-10 h-10 rounded-full text-sm font-medium transition-all duration-300 cursor-pointer ${
                    currentPage === page
                      ? "bg-foreground text-background"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`}
                >
                  {page}
                </button>
              )
            )}
          </div>
        </ScrollReveal>
      )}

      {/* ================================================================
          6. NEWSLETTER CTA
          ================================================================ */}
      <div className="bg-foreground text-background">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 py-20 md:py-28">
          <div className="max-w-2xl mx-auto text-center">
            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="h-px w-12 bg-background/30" />
              <span className="text-xs font-medium uppercase tracking-widest text-background/60">
                Stay Updated
              </span>
              <div className="h-px w-12 bg-background/30" />
            </div>

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight">
              Subscribe to the Newsletter
            </h2>

            <p className="mt-4 text-background/60 max-w-lg mx-auto text-base md:text-lg leading-relaxed">
              Get thoughtful articles on design, development, and creative
              technology delivered straight to your inbox. No spam, unsubscribe
              anytime.
            </p>

            {!subscribed ? (
              <form
                onSubmit={handleSubscribe}
                className="mt-8 flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
              >
                <input
                  type="email"
                  required
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 px-5 py-3.5 rounded-full bg-background/10 border border-background/20 text-white placeholder:text-background/40 text-sm focus:outline-none focus:ring-2 focus:ring-background/30 focus:border-background/50 transition-all"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-background text-foreground rounded-full text-sm font-semibold hover:bg-background/90 transition-all duration-300 cursor-pointer whitespace-nowrap"
                >
                  Subscribe
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            ) : (
              <div className="mt-8 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-background/10 border border-background/20 text-sm font-medium text-background">
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                Thank you for subscribing!
              </div>
            )}

            <p className="mt-4 text-background/30 text-xs">
              Join 2,000+ readers. Free forever.
            </p>
          </div>
        </div>
      </div>

      {/* ================================================================
          GLOBAL KEYFRAMES
          ================================================================ */}
      <style jsx global>{`
        @keyframes blogFadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
}
