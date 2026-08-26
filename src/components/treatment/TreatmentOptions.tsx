import { motion } from "motion/react";
import { Check } from "lucide-react";

import { Section } from "@/components/layout/Section";
import { fadeUp, viewportOnce } from "@/lib/motion";
import type { Treatment } from "@/data/treatments";

export function TreatmentOptions({ treatment }: { treatment: Treatment }) {
  if (!treatment.options || treatment.options.length === 0) return null;

  return (
    <Section bg="bg-[hsl(var(--surface-light))] py-20">
      <motion.h2
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mb-10 text-[clamp(1.5rem,2.6vw,2.1rem)] font-extrabold tracking-[-0.02em] text-[hsl(var(--surface-dark))]"
      >
        Your options
      </motion.h2>

      <div className={`grid grid-cols-1 gap-5 ${treatment.options.length >= 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
        {treatment.options.map((opt, i) => (
          <motion.div
            key={opt.name}
            variants={fadeUp}
            custom={i}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="rounded-2xl border border-[hsl(var(--border))] bg-white p-6"
          >
            <h3 className="mb-2 text-[0.95rem] font-bold text-[hsl(var(--surface-dark))]">{opt.name}</h3>
            <p className="mb-4 text-[0.82rem] font-light leading-relaxed text-[hsl(var(--muted-foreground))]">
              {opt.description}
            </p>
            <ul className="space-y-2">
              {opt.benefits.map((b) => (
                <li key={b} className="flex gap-2 text-[0.8rem] text-[hsl(var(--surface-dark))]">
                  <Check className="mt-[2px] h-3.5 w-3.5 shrink-0 text-[hsl(var(--primary))]" />
                  {b}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
