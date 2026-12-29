"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Award, Briefcase, CheckCircle2 } from "lucide-react";
import { ELEGANT_SPRING, TACTILE_SPRING, SOFT_VIEWPORT } from "@/lib/motion";
import type { ExperienceCategory, ExperienceContent } from "@/types/portfolio";

interface ExperienceTimelineProps {
  content: ExperienceContent;
}

const FILTER_ORDER: ExperienceCategory[] = [
  "all",
  "paid-strategy",
  "content-affiliate",
];

export function ExperienceTimeline({ content }: ExperienceTimelineProps) {
  const [filter, setFilter] = useState<ExperienceCategory>("all");

  const visibleItems =
    filter === "all"
      ? content.items
      : content.items.filter((item) => item.category === filter);

  return (
    <section
      id="experience"
      className="relative border-t border-beige-300/60 bg-beige-200/40 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={SOFT_VIEWPORT}
          transition={ELEGANT_SPRING}
          className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-blush-600">
              {content.eyebrow}
            </p>
            <h2 className="mt-2 font-display text-4xl font-semibold tracking-tight text-ink-900 sm:text-5xl">
              {content.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-600 sm:text-base">
              {content.subtitle}
            </p>
          </div>

          {/* Slightly rounded filter tabs */}
          <div
            role="tablist"
            aria-label="Filter experience by focus"
            className="inline-flex flex-wrap gap-1.5 rounded-btn border border-beige-300 bg-beige-50/90 p-1 shadow-card"
          >
            {FILTER_ORDER.map((key) => {
              const active = filter === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(key)}
                  className={`relative z-10 rounded-[6px] px-3 py-1.5 text-xs font-medium transition-colors sm:text-[13px] ${
                    active ? "text-ink-900" : "text-ink-500 hover:text-ink-800"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="experience-filter-pill"
                      transition={TACTILE_SPRING}
                      className="absolute inset-0 -z-10 rounded-[6px] bg-blush-200/80"
                    />
                  )}
                  {content.filters[key]}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Vertical Timeline */}
        <div className="relative mt-14">
          {/* Hairline vertical spine */}
          <div
            aria-hidden="true"
            className="absolute bottom-4 left-[11px] top-4 w-px bg-gradient-to-b from-blush-300 via-beige-400/80 to-beige-300/40 md:left-[188px]"
          />

          <div className="space-y-8">
            <AnimatePresence mode="popLayout">
              {visibleItems.map((item, idx) => (
                <motion.article
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 22 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98, y: -8 }}
                  transition={{
                    ...ELEGANT_SPRING,
                    delay: Math.min(idx * 0.04, 0.2),
                  }}
                  className="relative grid gap-3 pl-9 md:grid-cols-[164px_1fr] md:gap-12 md:pl-0"
                >
                  {/* Period column (left on desktop) */}
                  <div className="flex flex-wrap items-center gap-2 md:flex-col md:items-end md:pt-5 md:text-right">
                    <span className="text-xs font-semibold tracking-wide text-ink-800 sm:text-[13px]">
                      {item.period}
                    </span>
                    {item.badge && (
                      <span className="inline-flex items-center rounded-[6px] border border-blush-300/80 bg-blush-100/90 px-2 py-0.5 text-[11px] font-medium text-blush-700">
                        {item.badge}
                      </span>
                    )}
                  </div>

                  {/* Milestone node */}
                  <span
                    aria-hidden="true"
                    className="absolute left-[5px] top-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-blush-500 bg-beige-50 shadow-sm md:left-[181.5px] md:top-6"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-blush-400" />
                  </span>

                  {/* Experience Card */}
                  <motion.div
                    whileHover={{ y: -2 }}
                    transition={TACTILE_SPRING}
                    className="rounded-editorial border border-beige-300/90 bg-beige-50/90 p-5 shadow-card transition-shadow hover:border-blush-200 hover:shadow-soft sm:p-6"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h3 className="font-display text-2xl font-semibold leading-snug text-ink-900">
                          {item.role}
                        </h3>
                        <p className="mt-0.5 inline-flex items-center gap-1.5 text-sm font-medium text-blush-600">
                          <Briefcase className="h-3.5 w-3.5" />
                          <span>{item.company}</span>
                        </p>
                      </div>

                      {item.platforms && item.platforms.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {item.platforms.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-[6px] border border-beige-300/80 bg-beige-100 px-2 py-0.5 text-[11px] font-medium text-ink-600"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-ink-600">
                      {item.summary}
                    </p>

                    {/* Responsibilities ("each does what") */}
                    <div className="mt-4">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-400">
                        {content.responsibilitiesLabel}
                      </p>
                      <ul className="mt-2 space-y-1.5">
                        {item.responsibilities.map((task, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-800"
                          >
                            <CheckCircle2 className="mt-1 h-3.5 w-3.5 shrink-0 text-beige-500" />
                            <span>{task}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Key Achievements Highlight */}
                    {item.achievements.length > 0 && (
                      <div className="mt-5 rounded-btn border border-blush-200/85 bg-blush-50/85 px-4 py-3">
                        <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-blush-700">
                          <Award className="h-3.5 w-3.5 text-blush-500" />
                          <span>{content.achievementsLabel}</span>
                        </p>
                        <ul className="mt-1.5 space-y-1">
                          {item.achievements.map((win, i) => (
                            <li
                              key={i}
                              className="text-sm font-medium leading-relaxed text-ink-900"
                            >
                              {win}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </motion.div>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
