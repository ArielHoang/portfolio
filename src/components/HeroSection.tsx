"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDownRight, Mail, Sparkles } from "lucide-react";
import { ELEGANT_SPRING, TACTILE_SPRING, SOFT_VIEWPORT } from "@/lib/motion";
import type { HeroContent } from "@/types/portfolio";

interface HeroSectionProps {
  content: HeroContent;
  portraitPath: string;
}

export function HeroSection({ content, portraitPath }: HeroSectionProps) {
  return (
    <section
      id="overview"
      className="relative overflow-hidden pb-16 pt-28 sm:pb-24 sm:pt-36"
    >
      {/* Ambient pastel decorative washes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-20 h-72 w-72 rounded-full bg-blush-200/45 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 top-10 h-80 w-80 rounded-full bg-beige-300/60 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left editorial copy */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...ELEGANT_SPRING, delay: 0.05 }}
              className="mb-5 inline-flex items-center gap-2 rounded-btn border border-blush-200/90 bg-blush-50/90 px-3.5 py-1.5 text-xs font-medium tracking-wide text-blush-700"
            >
              <Sparkles className="h-3.5 w-3.5 text-blush-500" />
              <span>{content.eyebrow}</span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...ELEGANT_SPRING, delay: 0.1 }}
              className="mb-2 text-xs font-semibold uppercase tracking-[0.22em] text-ink-500"
            >
              {content.greeting}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...ELEGANT_SPRING, delay: 0.16 }}
              className="font-display text-5xl font-semibold leading-[1.06] tracking-tight text-ink-900 sm:text-6xl lg:text-[4.25rem]"
            >
              {content.name}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...ELEGANT_SPRING, delay: 0.22 }}
              className="mt-4 font-display text-xl italic text-blush-700 sm:text-2xl"
            >
              {content.role}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...ELEGANT_SPRING, delay: 0.28 }}
              className="mt-5 max-w-xl text-base leading-relaxed text-ink-600 sm:text-[17px]"
            >
              {content.subtitle}
            </motion.p>

            {/* Slightly rounded primary & secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...ELEGANT_SPRING, delay: 0.34 }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <motion.a
                href="#experience"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={TACTILE_SPRING}
                className="btn-primary px-6 py-3"
              >
                <span>{content.primaryCta}</span>
                <ArrowDownRight className="h-4 w-4" />
              </motion.a>

              <motion.a
                href="#connect"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={TACTILE_SPRING}
                className="btn-secondary px-6 py-3"
              >
                <Mail className="h-4 w-4 text-blush-600" />
                <span>{content.secondaryCta}</span>
              </motion.a>
            </motion.div>

            {/* Subtle availability line */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="mt-6 inline-flex items-center gap-2.5 text-xs font-medium text-ink-500"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blush-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-blush-500" />
              </span>
              <span>{content.availability}</span>
            </motion.div>
          </div>

          {/* Right portrait showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ ...ELEGANT_SPRING, delay: 0.2 }}
            className="mx-auto w-full max-w-[360px] lg:col-span-5 lg:max-w-[390px]"
          >
            <div className="relative">
              {/* Pastel pink offset frame */}
              <div
                aria-hidden="true"
                className="absolute -bottom-3.5 -right-3.5 h-full w-full rounded-editorial border border-blush-300/80 bg-blush-100/75"
              />

              <div className="relative overflow-hidden rounded-editorial border border-beige-300 bg-beige-200 shadow-elevated">
                <div className="relative aspect-[3/4.2] w-full">
                  <Image
                    src={portraitPath}
                    alt={content.portraitAlt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 90vw, 390px"
                    className="object-cover object-top"
                  />
                </div>
              </div>

              {/* Subtle floating editorial caption */}
              <motion.div
                initial={{ opacity: 0, y: 18, x: -10 }}
                animate={{ opacity: 1, y: 0, x: 0 }}
                transition={{ ...ELEGANT_SPRING, delay: 0.42 }}
                className="absolute -bottom-6 -left-3 max-w-[260px] rounded-editorial border border-beige-300/90 bg-beige-50/95 px-4 py-3 shadow-soft backdrop-blur-sm sm:-left-7"
              >
                <p className="font-display text-lg font-semibold leading-tight text-ink-900">
                  {content.portraitCaption}
                </p>
                <p className="mt-1 text-[11px] leading-snug text-ink-500">
                  {content.portraitSubcaption}
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Verified Highlights Metric Strip */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={SOFT_VIEWPORT}
          transition={ELEGANT_SPRING}
          className="mt-20 grid grid-cols-2 divide-y divide-beige-300/70 rounded-editorial border border-beige-300/80 bg-beige-50/80 shadow-card backdrop-blur-sm lg:grid-cols-4 lg:divide-x lg:divide-y-0"
        >
          {content.metrics.map((metric, idx) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={SOFT_VIEWPORT}
              transition={{ ...ELEGANT_SPRING, delay: idx * 0.06 }}
              className="p-5 sm:p-6"
            >
              <p className="font-display text-3xl font-semibold tracking-tight text-blush-600 sm:text-4xl">
                {metric.value}
              </p>
              <p className="mt-1 text-sm font-medium text-ink-900">
                {metric.label}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-ink-500">
                {metric.detail}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
