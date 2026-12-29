import type { Transition, ViewportOptions } from "framer-motion";

/**
 * Refined spring presets tailored for an editorial pastel aesthetic:
 * lively and responsive, yet calm and graceful rather than bouncy.
 */
export const ELEGANT_SPRING: Transition = {
  type: "spring",
  stiffness: 170,
  damping: 26,
  mass: 0.9,
};

export const TACTILE_SPRING: Transition = {
  type: "spring",
  stiffness: 320,
  damping: 26,
  mass: 0.7,
};

export const ACCORDION_TRANSITION: Transition = {
  type: "spring",
  stiffness: 220,
  damping: 28,
  mass: 0.85,
};

export const SOFT_VIEWPORT: ViewportOptions = {
  once: true,
  amount: 0.14,
};
