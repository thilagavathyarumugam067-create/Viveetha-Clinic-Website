import { motion } from "motion/react";

import { Section } from "@/components/layout/Section";
import { SITE } from "@/data/site";
import { fadeUp, viewportOnce } from "@/lib/motion";

export function Testimonials() {
  return (
    <Section id="testimonials" bg="bg-white py-24" glow glowTone="light" glowPosition="top-left">
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mb-14 text-center"
      >
        <p className="text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-[hsl(var(--primary))]">
          Patient Reviews
        </p>
        <h2 className="mt-3 text-[clamp(1.8rem,3vw,2.8rem)] font-extrabold tracking-[-0.025em] text-[hsl(var(--surface-dark))]">
          Don't take our word for it.
        </h2>
        <p className="mt-2 text-[0.85rem] font-normal text-[hsl(var(--muted-foreground))]">
          <span className="tracking-[2px] text-[hsl(var(--warning))]">★★★★★</span> Read patient experiences on Google
        </p>
      </motion.div>

      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mx-auto max-w-2xl rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--surface-light))] p-8 text-center"
      >
        <p className="mb-4 text-2xl tracking-[3px] text-[hsl(var(--warning))]">★★★★★</p>
        <p className="text-[0.92rem] leading-[1.75] text-[hsl(var(--surface-dark))]">
          See the latest patient feedback, names, ratings, and original reviews on our Google listing.
        </p>
        <a
          href={SITE.reviewsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center rounded-full bg-[hsl(var(--primary))] px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
        >
          Read real Google reviews
        </a>
      </motion.div>
    </Section>
  );
}
