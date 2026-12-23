import { motion } from "motion/react";

import { Section } from "@/components/layout/Section";
import { fadeUp, viewportOnce } from "@/lib/motion";
import type { Treatment } from "@/data/treatments";

export function TreatmentCare({ treatment }: { treatment: Treatment }) {
  return (
    <Section bg="bg-white py-20">
      <div className="grid grid-cols-1 gap-14 lg:grid-cols-2">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportOnce}>
          <p className="mb-3 text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-[hsl(var(--primary))]">
            Aftercare
          </p>
          <h2 className="mb-6 text-[clamp(1.5rem,2.6vw,2.1rem)] font-extrabold tracking-[-0.02em] text-[hsl(var(--surface-dark))]">
            {treatment.careTitle}
          </h2>
          <div className="space-y-6">
            {treatment.care.map((group) => (
              <div key={group.title}>
                <p className="mb-2 text-[0.85rem] font-semibold text-[hsl(var(--surface-dark))]">{group.title}</p>
                <ul className="space-y-1.5">
                  {group.points.map((point) => (
                    <li key={point} className="flex gap-2 text-[0.85rem] font-light leading-relaxed text-[hsl(var(--muted-foreground))]">
                      <span className="mt-[8px] h-1 w-1 shrink-0 rounded-full bg-[hsl(var(--primary))]" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div variants={fadeUp} custom={1} initial="hidden" whileInView="visible" viewport={viewportOnce}>
          <p className="mb-3 text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-[hsl(var(--primary))]">
           Why Dr.Viveetha Multispeciality Dental Clinic
          </p>
          <h2 className="mb-6 text-[clamp(1.5rem,2.6vw,2.1rem)] font-extrabold tracking-[-0.02em] text-[hsl(var(--surface-dark))]">
            Why choose us for this treatment
          </h2>
          <div className="space-y-5">
            {treatment.whyChoose.map((item) => (
              <div key={item.title}>
                <p className="mb-1 text-[0.85rem] font-semibold text-[hsl(var(--surface-dark))]">{item.title}</p>
                <p className="text-[0.85rem] font-light leading-relaxed text-[hsl(var(--muted-foreground))]">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-6 rounded-xl bg-[hsl(var(--primary-light))] p-4 text-[0.8rem] font-medium leading-relaxed text-[hsl(var(--primary))]">
            {treatment.pricingNote}
          </p>
        </motion.div>
      </div>
    </Section>
  );
}
