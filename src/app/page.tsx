"use client";

import { useState, useCallback, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Navbar } from "@/components/portfolio/navbar";
import { Footer } from "@/components/portfolio/footer";
import { HomePage } from "@/components/sections/home-page";
import { AboutPage } from "@/components/sections/about-page";
import { ServicesPage } from "@/components/sections/services-page";
import { PortfolioPage } from "@/components/sections/portfolio-page";
import { ProductsPage } from "@/components/sections/products-page";
import { BlogPage } from "@/components/sections/blog-page";
import { TestimonialsPage } from "@/components/sections/testimonials-page";
import { ContactPage } from "@/components/sections/contact-page";
import { FAQPage } from "@/components/sections/faq-page";
import { NotFoundPage } from "@/components/sections/not-found-page";

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  enter: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] } },
};

const validPages = [
  "home",
  "about",
  "services",
  "portfolio",
  "products",
  "blog",
  "testimonials",
  "contact",
  "faq",
];

export default function PortfolioApp() {
  const [activePage, setActivePage] = useState("home");

  const handleNavigate = useCallback((page: string) => {
    if (validPages.includes(page)) {
      setActivePage(page);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, []);

  // Handle browser hash-based routing
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash.replace("#", "");
      if (hash && validPages.includes(hash)) {
        setActivePage(hash);
      }
    };
    handleHash();
    window.addEventListener("hashchange", handleHash);
    return () => window.removeEventListener("hashchange", handleHash);
  }, []);

  // Update hash when page changes
  useEffect(() => {
    if (activePage !== "home") {
      window.history.replaceState(null, "", `#${activePage}`);
    } else {
      window.history.replaceState(null, "", window.location.pathname);
    }
  }, [activePage]);

  const renderPage = () => {
    switch (activePage) {
      case "home":
        return <HomePage onNavigate={handleNavigate} />;
      case "about":
        return <AboutPage onNavigate={handleNavigate} />;
      case "services":
        return <ServicesPage onNavigate={handleNavigate} />;
      case "portfolio":
        return <PortfolioPage onNavigate={handleNavigate} />;
      case "products":
        return <ProductsPage onNavigate={handleNavigate} />;
      case "blog":
        return <BlogPage onNavigate={handleNavigate} />;
      case "testimonials":
        return <TestimonialsPage onNavigate={handleNavigate} />;
      case "contact":
        return <ContactPage onNavigate={handleNavigate} />;
      case "faq":
        return <FAQPage onNavigate={handleNavigate} />;
      default:
        return <NotFoundPage onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar activePage={activePage} onNavigate={handleNavigate} />

      <main className="flex-1 pt-16">
        <AnimatePresence mode="wait">
          <motion.div
            key={activePage}
            variants={pageVariants}
            initial="initial"
            animate="enter"
            exit="exit"
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
