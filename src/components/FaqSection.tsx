"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import {
  ELEGANT_SPRING,
  ACCORDION_TRANSITION,
  TACTILE_SPRING,
  SOFT_VIEWPORT,
} from "@/lib/motion";
import type { FaqsContent } from "@/types/portfolio";

interface FaqSectionProps {
  content: FaqsContent;
}

export function FaqSection({ content }: FaqSectionProps) {
  const [openId, setOpenId] = useState<string | null>(
    content.items[0]?.id ?? null
  );

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faqs"
      className="relative border-t border-beige-300/60 bg-beige-200/40 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={SOFT_VIEWPORT}
          transition={ELEGANT_SPRING}
          className="text-center"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-blush-600">
            {content.eyebrow}
          </p>
          <h2 className="mt-2 font-display text-4xl font-semibold tracking-tight text-ink-900 sm:text-5xl">
            {content.title}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-ink-600 sm:text-base">
            {content.subtitle}
          </p>
        </motion.div>

        <div className="mt-12 space-y-3.5">
          {content.items.map((item, idx) => {
            const isOpen = openId === item.id;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={SOFT_VIEWPORT}
                transition={{ ...ELEGANT_SPRING, delay: idx * 0.04 }}
                className={`overflow-hidden rounded-editorial border transition-colors ${
                  isOpen
                    ? "border-blush-300/90 bg-beige-50 shadow-soft"
                    : "border-beige-300/85 bg-beige-50/80 shadow-card hover:border-blush-200"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                >
                  <span className="font-display text-xl font-semibold leading-snug text-ink-900 sm:text-2xl">
                    {item.question}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={TACTILE_SPRING}
                    className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-btn border transition-colors ${
                      isOpen
                        ? "border-blush-300 bg-blush-100 text-blush-700"
                        : "border-beige-300 bg-beige-100 text-ink-600"
                    }`}
                  >
                    <Plus className="h-4 w-4" />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-panel-${item.id}`}
                      role="region"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={ACCORDION_TRANSITION}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-beige-200 px-5 pb-5 pt-4 text-sm leading-relaxed text-ink-600 sm:px-6 sm:text-[15px]">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
