import { motion } from "motion/react";

import { Section } from "@/components/layout/Section";
import { StockImage } from "@/components/ui/stock-image";
import { fadeUp, viewportOnce } from "@/lib/motion";
import type { Treatment } from "@/data/treatments";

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
          {treatment.beforeAfter.localImage ? (
            <img
              src={treatment.beforeAfter.localImage}
              alt={treatment.beforeAfter.localImageAlt ?? `Before and after ${treatment.name.toLowerCase()}`}
              loading="lazy"
              decoding="async"
              className="block h-full w-full object-cover object-center"
            />
          ) : (
            <div className="grid grid-cols-2">
              <div className="relative aspect-[4/5] border-r border-[hsl(var(--border))]">
                <StockImage
                  photoId={treatment.beforeAfter.beforePhotoId}
                  alt={treatment.beforeAfter.beforeImageLabel}
                  className="h-full w-full"
                />
                <span className="absolute bottom-3 left-3 rounded-full bg-[hsl(var(--surface-dark))] px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.08em] text-white">
                  Before
                </span>
              </div>
              <div className="relative aspect-[4/5]">
                <StockImage
                  photoId={treatment.beforeAfter.afterPhotoId}
                  alt={treatment.beforeAfter.afterImageLabel}
                  className="h-full w-full"
                />
                <span className="absolute bottom-3 left-3 rounded-full bg-[hsl(var(--primary))] px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.08em] text-white">
                  After
                </span>
              </div>
            </div>
          )}
        </div>

        {/* <p className="mt-4 text-[0.72rem] font-light text-[hsl(var(--muted-foreground))]">
          Real patient results shown with written consent. Individual outcomes vary.
        </p> */}
      </motion.div>
    </Section>
  );
}
