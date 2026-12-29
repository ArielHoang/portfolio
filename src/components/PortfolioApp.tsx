"use client";

import { useEffect, useState } from "react";
import { MotionConfig, AnimatePresence, motion } from "framer-motion";
import { LanguageProvider, useLanguage } from "@/components/LanguageProvider";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { ToolkitSection } from "@/components/ToolkitSection";
import { FaqSection } from "@/components/FaqSection";
import { SocialFooter } from "@/components/SocialFooter";
import type { PortfolioDatabase } from "@/types/portfolio";

interface PortfolioAppProps {
  initialData: PortfolioDatabase;
}

function PortfolioShell({ initialData }: PortfolioAppProps) {
  const { locale } = useLanguage();
  const [data, setData] = useState<PortfolioDatabase>(initialData);

  // Fetch live JSON from the internal API route so edits in src/data/portfolio.json
  // are reflected immediately without changing any component code.
  useEffect(() => {
    let active = true;
    fetch("/api/portfolio", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((json: PortfolioDatabase | null) => {
        if (active && json?.locales?.en && json?.locales?.vi) {
          setData(json);
        }
      })
      .catch(() => {
        // Keep initial SSR data silently if fetch fails
      });
    return () => {
      active = false;
    };
  }, []);

  const content = data.locales[locale];

  // Keep browser tab title synced with the active language
  useEffect(() => {
    if (content?.meta?.siteTitle) {
      document.title = content.meta.siteTitle;
    }
  }, [content?.meta?.siteTitle]);

  return (
    <div className="min-h-screen">
      <Navbar meta={content.meta} nav={content.nav} />

      <AnimatePresence mode="wait">
        <motion.main
          key={locale}
          initial={{ opacity: 0.4, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0.4, y: -6 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        >
          <HeroSection
            content={content.hero}
            portraitPath={data.shared.portraitPath}
          />
          <ExperienceTimeline content={content.experience} />
          <ToolkitSection content={content.toolkit} />
          <FaqSection content={content.faqs} />
          <SocialFooter
            content={content.contact}
            shared={data.shared}
            locale={locale}
            brandName={content.hero.name}
          />
        </motion.main>
      </AnimatePresence>
    </div>
  );
}

export function PortfolioApp({ initialData }: PortfolioAppProps) {
  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider defaultLocale="en">
        <PortfolioShell initialData={initialData} />
      </LanguageProvider>
    </MotionConfig>
  );
}
