import { motion } from "motion/react";

import { Section } from "@/components/layout/Section";
import { fadeUp, viewportOnce } from "@/lib/motion";
import type { Treatment } from "@/data/treatments";

export function TreatmentTypes({ treatment }: { treatment: Treatment }) {
  if (!treatment.typeGroups?.length) return null;

  return (
    <>
      {treatment.typeGroups.map((group, g) => (
        <Section key={group.title} bg={g % 2 === 0 ? "bg-white py-20" : "bg-[hsl(var(--muted))] py-20"}>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportOnce}>
            <h2 className="text-[clamp(1.6rem,3vw,2.4rem)] font-bold tracking-[-0.02em] text-[hsl(var(--surface-dark))]">
              {group.title}
            </h2>
            {group.intro && (
              <p className="mt-3 max-w-[640px] text-[0.9rem] text-[hsl(var(--muted-foreground))]">{group.intro}</p>
            )}
            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {group.items.map((item) => (
                <div key={item.name} className="rounded-2xl border border-[hsl(var(--border))] bg-white p-6">
                  <h3 className="text-[1rem] font-bold text-[hsl(var(--surface-dark))]">{item.name}</h3>
                  <p className="mt-2 text-[0.85rem] leading-[1.6] text-[hsl(var(--muted-foreground))]">
                    {item.description}
                  </p>
                  {item.bestFor && (
                    <p className="mt-4 text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-[hsl(var(--primary))]">
                      Best for: {item.bestFor}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        </Section>
      ))}
    </>
  );
}