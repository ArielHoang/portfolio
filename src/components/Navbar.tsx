"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { ELEGANT_SPRING, TACTILE_SPRING } from "@/lib/motion";
import type { Locale, LocalePortfolioData } from "@/types/portfolio";

interface NavbarProps {
  meta: LocalePortfolioData["meta"];
  nav: LocalePortfolioData["nav"];
}

export function Navbar({ meta, nav }: NavbarProps) {
  const { locale, setLocale } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "#overview", label: nav.about },
    { href: "#experience", label: nav.experience },
    { href: "#toolkit", label: nav.toolkit },
    { href: "#faqs", label: nav.faqs },
    { href: "#connect", label: nav.contact },
  ];

  const handleLocaleSwitch = (next: Locale) => {
    if (next !== locale) {
      setLocale(next);
    }
  };

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={ELEGANT_SPRING}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-beige-300/80 bg-beige-50/90 shadow-card backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 sm:px-8">
        {/* Brand Wordmark */}
        <a
          href="#overview"
          className="group flex items-baseline gap-2.5 focus-visible:outline-none"
        >
          <span className="font-display text-2xl font-semibold tracking-tight text-ink-900 transition-colors group-hover:text-blush-600">
            {meta.brandMark}
          </span>
          <span className="hidden text-[11px] font-medium uppercase tracking-[0.14em] text-ink-500 sm:inline">
            {meta.brandSub}
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
          {links.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-md px-1 py-1 text-sm font-medium text-ink-600 transition-colors hover:text-blush-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blush-300"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Controls */}
        <div className="flex items-center gap-2.5">
          {/* Springy Language Switcher */}
          <div
            role="group"
            aria-label="Language switcher"
            className="relative inline-flex items-center rounded-btn border border-beige-300 bg-beige-200/75 p-0.5"
          >
            {(["en", "vi"] as const).map((code) => {
              const active = locale === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => handleLocaleSwitch(code)}
                  aria-pressed={active}
                  className={`relative z-10 rounded-[6px] px-2.5 py-1 text-xs font-semibold uppercase tracking-wide transition-colors ${
                    active ? "text-ink-900" : "text-ink-500 hover:text-ink-800"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="active-lang-pill"
                      transition={TACTILE_SPRING}
                      className="absolute inset-0 -z-10 rounded-[6px] bg-blush-200/85 shadow-sm"
                    />
                  )}
                  {code}
                </button>
              );
            })}
          </div>

          <motion.a
            href="#connect"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.97 }}
            transition={TACTILE_SPRING}
            className="btn-primary hidden px-4 py-2 text-xs sm:inline-flex"
          >
            <span>{nav.cta}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </motion.a>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-btn border border-beige-300 bg-beige-50/90 text-ink-800 transition-colors hover:bg-blush-50 md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={ELEGANT_SPRING}
            className="overflow-hidden border-b border-beige-300/80 bg-beige-50/95 backdrop-blur-md md:hidden"
          >
            <nav className="flex flex-col gap-1 px-5 py-4" aria-label="Mobile">
              {links.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-btn px-3 py-2.5 text-sm font-medium text-ink-800 transition-colors hover:bg-blush-100/70 hover:text-blush-700"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#connect"
                onClick={() => setMobileOpen(false)}
                className="btn-primary mt-2 w-full justify-center"
              >
                <span>{nav.cta}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
