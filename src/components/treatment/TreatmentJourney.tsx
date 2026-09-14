import { motion } from "motion/react";

import { Section } from "@/components/layout/Section";
import { StockImage } from "@/components/ui/stock-image";
import { fadeUp, viewportOnce } from "@/lib/motion";
import type { Treatment } from "@/data/treatments";

export function TreatmentJourney({ treatment }: { treatment: Treatment }) {
  return (
    <Section bg="bg-[hsl(var(--surface-dark))] py-24">
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mx-auto mb-16 max-w-[640px] text-center"
      >
        <p className="text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-[hsl(var(--primary))]">
          How It's Done
        </p>
        <h2 className="mt-3 text-[clamp(1.8rem,3vw,2.8rem)] font-extrabold tracking-[-0.025em] text-white">
          {treatment.journeyTitle}
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {treatment.journey.map((step, i) => (
          <motion.div
            key={step.phase}
            variants={fadeUp}
            custom={i}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="relative rounded-2xl border border-white/[0.08] bg-white/[0.04] p-6"
          >
            <div className="mb-5 h-[150px] overflow-hidden rounded-xl">
              <StockImage
                photoId={step.photoId}
                alt={step.imageLabel}
                width={480}
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
              />
            </div>
            <div className="mb-3 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[hsl(var(--primary))] text-[0.65rem] font-bold text-white">
                  {step.phase}
                </span>
                <h3 className="text-[0.88rem] font-bold text-white">{step.title}</h3>
              </div>
              <span className="shrink-0 text-[0.62rem] font-medium tracking-[0.05em] text-white/40">
                {step.duration}
              </span>
            </div>
            <ul className="space-y-1.5">
              {step.points.map((point) => (
                <li key={point} className="flex gap-2 text-[0.78rem] font-light leading-relaxed text-white/50">
                  <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-[hsl(var(--primary))]" />
                  {point}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
