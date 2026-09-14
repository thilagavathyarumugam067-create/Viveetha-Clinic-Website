import type { Variants } from "motion/react";

/** Staggered entrance used across every section. */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 22 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut", delay: i * 0.1 },
  }),
};

export const viewportOnce = { once: true, amount: 0.25 } as const;
