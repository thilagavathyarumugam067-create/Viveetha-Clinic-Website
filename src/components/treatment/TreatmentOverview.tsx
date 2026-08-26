import { motion } from "motion/react";

import { Section } from "@/components/layout/Section";
import { fadeUp, viewportOnce } from "@/lib/motion";
import type { Treatment } from "@/data/treatments";

export function TreatmentOverview({ treatment }: { treatment: Treatment }) {
  return (
    <Section bg="bg-white py-20">
      <div className="grid grid-cols-1 gap-14 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportOnce}>
          <h2 className="mb-4 text-[clamp(1.5rem,2.6vw,2.1rem)] font-extrabold leading-[1.25] tracking-[-0.02em] text-[hsl(var(--surface-dark))]">
            {treatment.overviewTitle}
          </h2>
          <p className="mb-8 text-[0.9rem] font-light leading-[1.8] text-[hsl(var(--muted-foreground))]">
            {treatment.overview}
          </p>

          <h3 className="mb-3 text-[1.05rem] font-bold text-[hsl(var(--surface-dark))]">
            {treatment.howItWorksTitle}
          </h3>
          <p className="text-[0.9rem] font-light leading-[1.8] text-[hsl(var(--muted-foreground))]">
            {treatment.howItWorks}
          </p>
        </motion.div>

        <motion.div
          variants={fadeUp}
          custom={1}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--surface-light))] p-7"
        >
          <h3 className="mb-5 text-[0.95rem] font-bold text-[hsl(var(--surface-dark))]">{treatment.reasonsTitle}</h3>
          <div className="space-y-6">
            {treatment.reasons.map((group) => (
              <div key={group.title}>
                <p className="mb-2 text-[0.78rem] font-semibold text-[hsl(var(--primary))]">{group.title}</p>
                <ul className="space-y-1.5">
                  {group.points.map((point) => (
                    <li key={point} className="flex gap-2 text-[0.82rem] font-normal leading-relaxed text-[hsl(var(--surface-dark))]">
                      <span className="mt-[8px] h-1 w-1 shrink-0 rounded-full bg-[hsl(var(--primary))]" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </Section>
  );
}
