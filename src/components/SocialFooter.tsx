"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Copy,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
} from "lucide-react";
import { ELEGANT_SPRING, TACTILE_SPRING, SOFT_VIEWPORT } from "@/lib/motion";
import type {
  ContactContent,
  Locale,
  SharedContactInfo,
  SocialLinkItem,
} from "@/types/portfolio";

interface SocialFooterProps {
  content: ContactContent;
  shared: SharedContactInfo;
  locale: Locale;
  brandName: string;
}

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
    </svg>
  );
}

function renderSocialIcon(icon: SocialLinkItem["icon"]) {
  switch (icon) {
    case "linkedin":
      return <Linkedin className="h-4 w-4" />;
    case "facebook":
      return <Facebook className="h-4 w-4" />;
    case "instagram":
      return <Instagram className="h-4 w-4" />;
    case "tiktok":
      return <TikTokIcon className="h-4 w-4" />;
    case "mail":
      return <Mail className="h-4 w-4" />;
    case "phone":
      return <Phone className="h-4 w-4" />;
    case "message":
    default:
      return <MessageCircle className="h-4 w-4" />;
  }
}

export function SocialFooter({
  content,
  shared,
  locale,
  brandName,
}: SocialFooterProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(shared.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer
      id="connect"
      className="relative overflow-hidden border-t border-beige-300/70 bg-beige-100 pb-10 pt-20 sm:pt-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-0 h-80 w-80 rounded-full bg-blush-200/45 blur-3xl"
      />

      <div className="relative mx-auto max-w-5xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={SOFT_VIEWPORT}
          transition={ELEGANT_SPRING}
          className="rounded-editorial border border-blush-200/80 bg-gradient-to-br from-beige-50 via-beige-50 to-blush-50/75 p-7 shadow-elevated sm:p-12"
        >
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-blush-600">
                <Sparkles className="h-3.5 w-3.5" />
                <span>{content.eyebrow}</span>
              </p>
              <h2 className="mt-3 font-display text-4xl font-semibold leading-tight text-ink-900 sm:text-5xl">
                {content.title}
              </h2>
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-ink-600 sm:text-base">
                {content.subtitle}
              </p>

              {/* Direct contact info */}
              <div className="mt-7 space-y-3">
                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={`mailto:${shared.email}`}
                    className="action-link font-medium"
                  >
                    <Mail className="h-4 w-4 text-blush-600" />
                    <span>{shared.email}</span>
                  </a>

                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.95 }}
                    transition={TACTILE_SPRING}
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 rounded-btn border border-blush-200 bg-blush-50 px-3 py-2 text-xs font-medium text-blush-700 transition-colors hover:bg-blush-100"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>{content.copiedEmail}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>{content.copyEmail}</span>
                      </>
                    )}
                  </motion.button>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <a href={shared.phoneHref} className="action-link">
                    <Phone className="h-4 w-4 text-blush-600" />
                    <span>{shared.phone}</span>
                  </a>

                  <span className="inline-flex items-center gap-2 rounded-btn border border-beige-300/75 bg-beige-100/80 px-3.5 py-2 text-sm text-ink-600">
                    <MapPin className="h-4 w-4 text-beige-500" />
                    <span>{shared.location[locale]}</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Social Links Column */}
            <div className="lg:col-span-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-500">
                {content.socialTitle}
              </p>
              <div className="mt-4 grid gap-2.5">
                {shared.socials.map((social) => (
                  <motion.a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ x: 3 }}
                    whileTap={{ scale: 0.98 }}
                    transition={TACTILE_SPRING}
                    className="group flex items-center justify-between rounded-btn border border-beige-300/90 bg-beige-50/95 px-4 py-3 text-ink-800 shadow-card transition-colors hover:border-blush-300 hover:bg-blush-50/80"
                  >
                    <span className="flex items-center gap-3">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-[6px] bg-blush-100/90 text-blush-700 transition-colors group-hover:bg-blush-200/90">
                        {renderSocialIcon(social.icon)}
                      </span>
                      <span>
                        <span className="block text-sm font-semibold leading-tight text-ink-900">
                          {social.platform}
                        </span>
                        <span className="block text-xs text-ink-500">
                          {social.handle}
                        </span>
                      </span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-ink-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-blush-600" />
                  </motion.a>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Bottom Copyright Bar */}
        <div className="mt-8 flex flex-col items-center justify-between gap-2 text-center text-xs text-ink-500 sm:flex-row sm:text-left">
          <p>
            © {new Date().getFullYear()} {brandName}. {content.footerNote}
          </p>
          <p className="text-[11px] text-ink-400">{content.editHint}</p>
        </div>
      </div>
    </footer>
  );
}
