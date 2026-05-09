'use client';

import { useState } from 'react';
import {
  Github,
  Linkedin,
  Twitter,
  Dribbble,
  Mail,
  Phone,
  MapPin,
  ArrowUp,
} from 'lucide-react';
import { siteConfig, navLinks } from '@/lib/data';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

interface FooterProps {
  onNavigate: (page: string) => void;
}

const socialLinks = [
  { icon: Github, href: siteConfig.social.github, label: 'GitHub' },
  { icon: Linkedin, href: siteConfig.social.linkedin, label: 'LinkedIn' },
  { icon: Twitter, href: siteConfig.social.twitter, label: 'Twitter' },
  { icon: Dribbble, href: siteConfig.social.dribbble, label: 'Dribbble' },
];

export default function Footer({ onNavigate }: FooterProps) {
  const [email, setEmail] = useState('');
  const currentYear = new Date().getFullYear();

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setEmail('');
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-secondary/50 border-t border-border">
      {/* Back to Top Button */}
      <div className="flex justify-center -mt-5">
        <button
          onClick={scrollToTop}
          aria-label="Back to top"
          className="flex items-center justify-center w-10 h-10 rounded-full bg-background border border-border shadow-sm transition-all duration-300 hover:bg-primary hover:text-primary-foreground hover:border-primary hover:-translate-y-0.5 hover:shadow-md"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Section: Newsletter | Quick Links | Contact */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-16 py-12 lg:py-16">
          {/* Newsletter Column */}
          <div className="lg:col-span-1">
            <h3 className="text-lg font-semibold tracking-tight text-foreground mb-2">
              Stay Updated
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed mb-5">
              Get the latest insights on design, development, and creative
              technology delivered to your inbox. No spam, unsubscribe anytime.
            </p>
            <form
              onSubmit={handleNewsletterSubmit}
              className="flex flex-col sm:flex-row gap-2"
            >
              <div className="relative flex-1">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                <Input
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="pl-9 h-10 bg-background border-border text-sm"
                />
              </div>
              <Button
                type="submit"
                size="default"
                className="h-10 px-5 text-sm font-medium"
              >
                Subscribe
              </Button>
            </form>
          </div>

          {/* Quick Links Column */}
          <div>
            <h3 className="text-lg font-semibold tracking-tight text-foreground mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => onNavigate(link.href)}
                    className="text-sm text-muted-foreground transition-colors duration-200 hover:text-foreground inline-flex items-center gap-1.5 group"
                  >
                    <span className="w-0 group-hover:w-2 h-px bg-foreground transition-all duration-300" />
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info Column */}
          <div>
            <h3 className="text-lg font-semibold tracking-tight text-foreground mb-4">
              Get in Touch
            </h3>
            <ul className="space-y-3.5">
              <li className="flex items-start gap-3">
                <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-background border border-border mt-0.5 shrink-0">
                  <Mail className="w-3.5 h-3.5 text-muted-foreground" />
                </span>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground/70 mb-0.5">
                    Email
                  </p>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="text-sm text-foreground hover:text-primary transition-colors duration-200"
                  >
                    {siteConfig.email}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-background border border-border mt-0.5 shrink-0">
                  <Phone className="w-3.5 h-3.5 text-muted-foreground" />
                </span>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground/70 mb-0.5">
                    Phone
                  </p>
                  <a
                    href={`tel:${siteConfig.phone}`}
                    className="text-sm text-foreground hover:text-primary transition-colors duration-200"
                  >
                    {siteConfig.phone}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-background border border-border mt-0.5 shrink-0">
                  <MapPin className="w-3.5 h-3.5 text-muted-foreground" />
                </span>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground/70 mb-0.5">
                    Location
                  </p>
                  <p className="text-sm text-foreground">
                    {siteConfig.location}
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border" />

        {/* Bottom Section: Copyright | Social | Legal Links */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 py-6 lg:py-8">
          {/* Copyright */}
          <p className="text-xs text-muted-foreground text-center md:text-left">
            &copy; {currentYear} {siteConfig.name}. All rights reserved.
          </p>

          {/* Social Icons */}
          <div className="flex items-center gap-2">
            {socialLinks.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex items-center justify-center w-9 h-9 rounded-full bg-background border border-border text-muted-foreground transition-all duration-300 hover:bg-foreground hover:text-background hover:border-foreground"
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>

          {/* Legal Links */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => onNavigate('home')}
              className="text-xs text-muted-foreground transition-colors duration-200 hover:text-foreground"
            >
              Privacy Policy
            </button>
            <span className="w-1 h-1 rounded-full bg-muted-foreground/40" />
            <button
              onClick={() => onNavigate('home')}
              className="text-xs text-muted-foreground transition-colors duration-200 hover:text-foreground"
            >
              Terms of Service
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
