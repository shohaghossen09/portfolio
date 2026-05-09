"use client";

import { useState } from "react";
import { siteConfig } from "@/lib/data";
import { useScrollAnimation } from "@/hooks/use-animations";
import { Mail, Phone, MapPin, Send, Clock, Github, Linkedin, Twitter } from "lucide-react";

interface ContactPageProps {
  onNavigate: (page: string) => void;
}

export default function ContactPage({ onNavigate }: ContactPageProps) {
  const [headerRef, headerVisible] = useScrollAnimation(0.15);
  const [cardsRef, cardsVisible] = useScrollAnimation(0.1);
  const [formRef, formVisible] = useScrollAnimation(0.1);
  const [socialRef, socialVisible] = useScrollAnimation(0.1);
  const [availabilityRef, availabilityVisible] = useScrollAnimation(0.15);
  const [mapRef, mapVisible] = useScrollAnimation(0.1);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      newErrors.email = "Please enter a valid email";
    if (!formData.subject.trim()) newErrors.subject = "Subject is required";
    if (!formData.message.trim()) newErrors.message = "Message is required";
    else if (formData.message.trim().length < 10)
      newErrors.message = "Message must be at least 10 characters";
    return newErrors;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[name];
        return updated;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setIsSubmitted(true);
    setFormData({ name: "", email: "", subject: "", message: "" });
    setErrors({});
    // Reset success message after 5 seconds
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  const contactCards = [
    {
      icon: Mail,
      title: "Email",
      value: siteConfig.email,
      href: `mailto:${siteConfig.email}`,
    },
    {
      icon: Phone,
      title: "Phone",
      value: siteConfig.phone,
      href: `tel:${siteConfig.phone.replace(/\s/g, "")}`,
    },
    {
      icon: MapPin,
      title: "Location",
      value: siteConfig.location,
      href: "#",
    },
  ];

  const socialLinks = [
    { icon: Github, href: siteConfig.social.github, label: "GitHub" },
    { icon: Linkedin, href: siteConfig.social.linkedin, label: "LinkedIn" },
    { icon: Twitter, href: siteConfig.social.twitter, label: "Twitter" },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* ===== Header ===== */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 px-6">
        <div
          ref={headerRef}
          className="max-w-3xl mx-auto text-center transition-all duration-700"
          style={{
            opacity: headerVisible ? 1 : 0,
            transform: headerVisible ? "translateY(0)" : "translateY(30px)",
          }}
        >
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-neutral-400 mb-4">
            Contact
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-neutral-900 mb-6">
            Get in Touch
          </h1>
          <p className="text-lg md:text-xl text-neutral-500 leading-relaxed max-w-2xl mx-auto">
            Have a project in mind or want to collaborate? I&apos;d love to hear
            from you. Let&apos;s create something extraordinary together.
          </p>
        </div>
      </section>

      {/* ===== Contact Info Cards ===== */}
      <section className="pb-16 px-6">
        <div
          ref={cardsRef}
          className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6"
          style={{
            opacity: cardsVisible ? 1 : 0,
            transform: cardsVisible ? "translateY(0)" : "translateY(40px)",
            transition: "opacity 0.7s ease, transform 0.7s ease",
          }}
        >
          {contactCards.map((card, index) => {
            const Icon = card.icon;
            return (
              <a
                key={card.title}
                href={card.href}
                className="group relative p-8 rounded-2xl border border-neutral-200 bg-white hover:border-neutral-900 hover:bg-neutral-950 transition-all duration-300"
                style={{
                  transitionDelay: cardsVisible
                    ? `${index * 100}ms`
                    : "0ms",
                  opacity: cardsVisible ? 1 : 0,
                  transform: cardsVisible
                    ? "translateY(0)"
                    : "translateY(40px)",
                }}
              >
                <div className="mb-5 inline-flex items-center justify-center w-12 h-12 rounded-xl bg-neutral-100 group-hover:bg-white/10 transition-colors duration-300">
                  <Icon className="w-5 h-5 text-neutral-600 group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="text-sm font-medium uppercase tracking-[0.15em] text-neutral-400 group-hover:text-neutral-400 mb-2 transition-colors duration-300">
                  {card.title}
                </h3>
                <p className="text-base text-neutral-900 group-hover:text-white font-medium transition-colors duration-300">
                  {card.value}
                </p>
              </a>
            );
          })}
        </div>
      </section>

      {/* ===== Contact Form ===== */}
      <section className="pb-20 px-6">
        <div
          ref={formRef}
          className="max-w-2xl mx-auto transition-all duration-700"
          style={{
            opacity: formVisible ? 1 : 0,
            transform: formVisible
              ? "translateY(0)"
              : "translateY(40px)",
          }}
        >
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-neutral-900 mb-4">
              Send a Message
            </h2>
            <p className="text-neutral-500">
              Fill out the form below and I&apos;ll get back to you within 24
              hours.
            </p>
          </div>

          {isSubmitted && (
            <div className="mb-8 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm text-center animate-in fade-in duration-300">
              <p className="font-medium">
                Message sent successfully!
              </p>
              <p className="mt-1 text-emerald-600">
                Thank you for reaching out. I&apos;ll respond to your message as
                soon as possible.
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6" noValidate>
            {/* Name & Email Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-neutral-700 mb-2"
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className={`w-full px-4 py-3 rounded-xl bg-white border text-neutral-900 placeholder:text-neutral-400 text-sm outline-none transition-colors duration-200 ${
                    errors.name
                      ? "border-red-400 focus:border-red-500 focus:ring-1 focus:ring-red-500"
                      : "border-neutral-200 focus:border-neutral-900 focus:ring-1 focus:ring-neutral-900"
                  }`}
                />
                {errors.name && (
                  <p className="mt-1.5 text-xs text-red-500">{errors.name}</p>
                )}
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-neutral-700 mb-2"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className={`w-full px-4 py-3 rounded-xl bg-white border text-neutral-900 placeholder:text-neutral-400 text-sm outline-none transition-colors duration-200 ${
                    errors.email
                      ? "border-red-400 focus:border-red-500 focus:ring-1 focus:ring-red-500"
                      : "border-neutral-200 focus:border-neutral-900 focus:ring-1 focus:ring-neutral-900"
                  }`}
                />
                {errors.email && (
                  <p className="mt-1.5 text-xs text-red-500">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            {/* Subject */}
            <div>
              <label
                htmlFor="subject"
                className="block text-sm font-medium text-neutral-700 mb-2"
              >
                Subject
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="What's this about?"
                className={`w-full px-4 py-3 rounded-xl bg-white border text-neutral-900 placeholder:text-neutral-400 text-sm outline-none transition-colors duration-200 ${
                  errors.subject
                    ? "border-red-400 focus:border-red-500 focus:ring-1 focus:ring-red-500"
                    : "border-neutral-200 focus:border-neutral-900 focus:ring-1 focus:ring-neutral-900"
                }`}
              />
              {errors.subject && (
                <p className="mt-1.5 text-xs text-red-500">
                  {errors.subject}
                </p>
              )}
            </div>

            {/* Message */}
            <div>
              <label
                htmlFor="message"
                className="block text-sm font-medium text-neutral-700 mb-2"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell me about your project, timeline, and budget..."
                rows={7}
                className={`w-full px-4 py-3 rounded-xl bg-white border text-neutral-900 placeholder:text-neutral-400 text-sm outline-none transition-colors duration-200 resize-none ${
                  errors.message
                    ? "border-red-400 focus:border-red-500 focus:ring-1 focus:ring-red-500"
                    : "border-neutral-200 focus:border-neutral-900 focus:ring-1 focus:ring-neutral-900"
                }`}
              />
              {errors.message && (
                <p className="mt-1.5 text-xs text-red-500">
                  {errors.message}
                </p>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-neutral-900 text-white text-sm font-medium hover:bg-neutral-800 disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-200 group"
            >
              {isSubmitting ? (
                <>
                  <svg
                    className="animate-spin h-4 w-4 text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                    />
                  </svg>
                  Sending...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-200" />
                  Send Message
                </>
              )}
            </button>
          </form>
        </div>
      </section>

      {/* ===== Social Links ===== */}
      <section className="pb-20 px-6">
        <div
          ref={socialRef}
          className="max-w-2xl mx-auto text-center transition-all duration-700"
          style={{
            opacity: socialVisible ? 1 : 0,
            transform: socialVisible
              ? "translateY(0)"
              : "translateY(30px)",
          }}
        >
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-neutral-400 mb-6">
            Connect With Me
          </p>
          <div className="flex items-center justify-center gap-4">
            {socialLinks.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="inline-flex items-center justify-center w-12 h-12 rounded-full border border-neutral-200 text-neutral-500 hover:border-neutral-900 hover:text-neutral-900 hover:bg-neutral-900 hover:text-white transition-all duration-300"
                >
                  <Icon className="w-5 h-5" />
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== Availability CTA ===== */}
      <section className="pb-20 px-6">
        <div
          ref={availabilityRef}
          className="max-w-4xl mx-auto transition-all duration-700"
          style={{
            opacity: availabilityVisible ? 1 : 0,
            transform: availabilityVisible
              ? "translateY(0)"
              : "translateY(40px)",
          }}
        >
          <div className="relative overflow-hidden rounded-2xl bg-neutral-950 p-10 md:p-14 text-center">
            <div className="relative z-10">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-white/10 mb-6">
                <Clock className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold tracking-tight text-white mb-4">
                Available for Freelance Work
              </h2>
              <p className="text-neutral-400 text-base md:text-lg max-w-xl mx-auto mb-8 leading-relaxed">
                I&apos;m currently accepting new projects and collaboration
                opportunities. Let&apos;s discuss how we can bring your vision
                to life.
              </p>
              <button
                onClick={() => onNavigate("portfolio")}
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-white text-neutral-900 text-sm font-medium hover:bg-neutral-100 transition-colors duration-200"
              >
                View My Work
              </button>
            </div>
            {/* Subtle decorative elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-white/5 to-transparent rounded-bl-full pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-white/3 to-transparent rounded-tr-full pointer-events-none" />
          </div>
        </div>
      </section>

      {/* ===== Map Placeholder ===== */}
      <section className="pb-20 px-6">
        <div
          ref={mapRef}
          className="max-w-5xl mx-auto transition-all duration-700"
          style={{
            opacity: mapVisible ? 1 : 0,
            transform: mapVisible ? "translateY(0)" : "translateY(40px)",
          }}
        >
          <div className="relative overflow-hidden rounded-2xl border border-neutral-200 h-72 md:h-96 flex items-center justify-center bg-gradient-to-br from-neutral-100 via-neutral-50 to-neutral-100">
            {/* Grid pattern overlay to simulate a map */}
            <div className="absolute inset-0 opacity-[0.07]">
              <svg
                className="w-full h-full"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <pattern
                    id="map-grid"
                    width="40"
                    height="40"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M 40 0 L 0 0 0 40"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1"
                    />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#map-grid)" />
              </svg>
            </div>

            {/* Decorative map pin lines */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-px h-16 bg-neutral-300/50" />
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full border border-neutral-300/30" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full border border-neutral-300/20" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full border border-neutral-300/10" />

            {/* Center pin icon */}
            <div className="relative flex flex-col items-center gap-3 z-10">
              <MapPin className="w-8 h-8 text-neutral-400" />
              <div className="text-center">
                <p className="text-sm font-medium text-neutral-600">
                  {siteConfig.location}
                </p>
                <p className="text-xs text-neutral-400 mt-1">
                  Open in Maps
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
