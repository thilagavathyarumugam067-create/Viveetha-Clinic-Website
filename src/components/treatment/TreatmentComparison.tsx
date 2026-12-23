import { motion } from "motion/react";

import { Section } from "@/components/layout/Section";
import { fadeUp, viewportOnce } from "@/lib/motion";
import type { Treatment } from "@/data/treatments";

export function TreatmentComparison({ treatment }: { treatment: Treatment }) {
  if (!treatment.comparisons?.length) return null;

  return (
    <Section bg="bg-white py-20">
      {treatment.comparisons.map((table) => (
        <motion.div
          key={table.title}
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mb-14 last:mb-0"
        >
          <h2 className="text-[clamp(1.6rem,3vw,2.4rem)] font-bold tracking-[-0.02em] text-[hsl(var(--surface-dark))]">
            {table.title}
          </h2>
          {table.intro && (
            <p className="mt-3 max-w-[640px] text-[0.9rem] text-[hsl(var(--muted-foreground))]">{table.intro}</p>
          )}
          <div className="mt-8 overflow-x-auto rounded-2xl border border-[hsl(var(--border))]">
            <table className="w-full min-w-[640px] border-collapse text-left text-[0.85rem]">
              <thead>
                <tr className="bg-[hsl(var(--surface-dark))] text-white">
                  {table.columns.map((col, i) => (
                    <th key={i} className="px-5 py-4 font-semibold">
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {table.rows.map((row, r) => (
                  <tr key={r} className="border-t border-[hsl(var(--border))]">
                    {row.map((cell, c) => (
                      <td
                        key={c}
                        className={
                          c === 0
                            ? "px-5 py-4 font-semibold text-[hsl(var(--surface-dark))]"
                            : "px-5 py-4 text-[hsl(var(--muted-foreground))]"
                        }
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      ))}
    </Section>
  );
}