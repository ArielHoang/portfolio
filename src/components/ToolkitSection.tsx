"use client";

import { motion } from "framer-motion";
import {
  Sparkles,
  TrendingUp,
  Clapperboard,
  FolderKanban,
  GraduationCap,
  HeartHandshake,
} from "lucide-react";
import { ELEGANT_SPRING, TACTILE_SPRING, SOFT_VIEWPORT } from "@/lib/motion";
import type { ToolkitContent } from "@/types/portfolio";

interface ToolkitSectionProps {
  content: ToolkitContent;
}

const TOOL_ICONS = {
  "ai-content": Sparkles,
  "paid-ads": TrendingUp,
  "design-editing": Clapperboard,
  "project-mgmt": FolderKanban,
} as const;

export function ToolkitSection({ content }: ToolkitSectionProps) {
  return (
    <section
      id="toolkit"
      className="relative border-t border-beige-300/60 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={SOFT_VIEWPORT}
          transition={ELEGANT_SPRING}
          className="max-w-2xl"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-blush-600">
            {content.eyebrow}
          </p>
          <h2 className="mt-2 font-display text-4xl font-semibold tracking-tight text-ink-900 sm:text-5xl">
            {content.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-600 sm:text-base">
            {content.subtitle}
          </p>
        </motion.div>

        {/* Skills & AI Tools Grid */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {content.toolGroups.map((group, idx) => {
            const Icon =
              TOOL_ICONS[group.id as keyof typeof TOOL_ICONS] ?? Sparkles;
            return (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={SOFT_VIEWPORT}
                whileHover={{ y: -3 }}
                transition={{ ...ELEGANT_SPRING, delay: idx * 0.05 }}
                className={`flex flex-col rounded-editorial border p-5 shadow-card transition-shadow hover:shadow-soft ${
                  group.highlight
                    ? "border-blush-300/90 bg-gradient-to-br from-blush-50 to-beige-50"
                    : "border-beige-300/90 bg-beige-50/90"
                }`}
              >
                <div
                  className={`inline-flex h-10 w-10 items-center justify-center rounded-btn ${
                    group.highlight
                      ? "bg-blush-200/85 text-blush-700"
                      : "bg-beige-200 text-ink-800"
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </div>

                <h3 className="mt-4 font-display text-2xl font-semibold text-ink-900">
                  {group.title}
                </h3>
                <p className="mt-2 flex-1 text-xs leading-relaxed text-ink-600 sm:text-[13px]">
                  {group.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {group.tools.map((tool) => (
                    <span
                      key={tool}
                      className={`rounded-[6px] px-2.5 py-1 text-[11px] font-medium ${
                        group.highlight
                          ? "border border-blush-200 bg-white/80 text-blush-700"
                          : "border border-beige-300/80 bg-beige-100 text-ink-800"
                      }`}
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Education & Social Activities */}
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {/* Education */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={SOFT_VIEWPORT}
            transition={{ ...ELEGANT_SPRING, delay: 0.08 }}
            className="rounded-editorial border border-beige-300/85 bg-beige-50/85 p-6 shadow-card"
          >
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-blush-600">
              <GraduationCap className="h-4 w-4" />
              <span>{content.educationLabel}</span>
            </p>
            <div className="mt-5 divide-y divide-beige-300/65">
              {content.education.map((edu) => (
                <div key={edu.school} className="py-4 first:pt-0 last:pb-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-xl font-semibold text-ink-900">
                      {edu.major}
                    </h3>
                    <span className="rounded-[6px] bg-beige-200/80 px-2 py-0.5 text-[11px] font-medium text-ink-600">
                      {edu.period}
                    </span>
                  </div>
                  <p className="mt-0.5 text-sm font-medium text-blush-700">
                    {edu.school}
                  </p>
                  {edu.note && (
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-500">
                      {edu.note}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Social Activities */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={SOFT_VIEWPORT}
            transition={{ ...ELEGANT_SPRING, delay: 0.14 }}
            className="rounded-editorial border border-beige-300/85 bg-beige-50/85 p-6 shadow-card"
          >
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-blush-600">
              <HeartHandshake className="h-4 w-4" />
              <span>{content.activitiesLabel}</span>
            </p>
            <div className="mt-5 divide-y divide-beige-300/65">
              {content.activities.map((act) => (
                <motion.div
                  key={act.organization}
                  whileHover={{ x: 2 }}
                  transition={TACTILE_SPRING}
                  className="py-4 first:pt-0 last:pb-0"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-xl font-semibold text-ink-900">
                      {act.organization}
                    </h3>
                    <span className="rounded-[6px] bg-blush-100/90 px-2 py-0.5 text-[11px] font-medium text-blush-700">
                      {act.period}
                    </span>
                  </div>
                  <ul className="mt-2 space-y-1">
                    {act.highlights.map((line, i) => (
                      <li
                        key={i}
                        className="text-xs leading-relaxed text-ink-600 sm:text-[13px]"
                      >
                        • {line}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
