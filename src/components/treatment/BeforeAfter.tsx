import { motion } from "motion/react";

import { Section } from "@/components/layout/Section";
import { TOOTH_WATERMARK_PATH } from "@/lib/tooth-path";
import { fadeUp, viewportOnce } from "@/lib/motion";
import type { Treatment } from "@/data/treatments";

function PhotoPlaceholder({ label }: { label: string }) {
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center gap-3 bg-white px-4 text-center">
      <svg viewBox="0 0 100 100" className="h-10 w-10 opacity-20">
        <path d={TOOTH_WATERMARK_PATH} fill="hsl(var(--surface-dark))" />
      </svg>
      <p className="text-[0.68rem] font-medium leading-snug text-[hsl(var(--muted-foreground))]">{label}</p>
      <p className="text-[0.6rem] font-semibold uppercase tracking-[0.1em] text-[hsl(var(--primary))]">
        Add patient photo (with consent)
      </p>
    </div>
  );
}

export function BeforeAfter({ treatment }: { treatment: Treatment }) {
  return (
    <Section bg="bg-[hsl(var(--surface-light))] py-20">
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
      >
        <p className="mb-3 text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-[hsl(var(--primary))]">
          Real Results
        </p>
        <h2 className="mb-8 text-[clamp(1.5rem,2.6vw,2.1rem)] font-extrabold tracking-[-0.02em] text-[hsl(var(--surface-dark))]">
          See the difference {treatment.name.toLowerCase()} can make
        </h2>

        <div className="overflow-hidden rounded-2xl border border-[hsl(var(--border))] shadow-[0_20px_56px_rgba(0,0,0,0.06)]">
          <div className="grid grid-cols-2">
            <div className="relative aspect-[4/5] border-r border-[hsl(var(--border))]">
              <PhotoPlaceholder label={treatment.beforeAfter.beforeLabel} />
              <span className="absolute bottom-3 left-3 rounded-full bg-[hsl(var(--surface-dark))] px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.08em] text-white">
                Before
              </span>
            </div>
            <div className="relative aspect-[4/5]">
              <PhotoPlaceholder label={treatment.beforeAfter.afterLabel} />
              <span className="absolute bottom-3 left-3 rounded-full bg-[hsl(var(--primary))] px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.08em] text-white">
                After
              </span>
            </div>
          </div>
        </div>

        <p className="mt-4 text-[0.72rem] font-light text-[hsl(var(--muted-foreground))]">
          Real patient results shown with written consent. Individual outcomes vary.
        </p>
      </motion.div>
    </Section>
  );
}
