import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import { Section } from "@/components/layout/Section";
import { StockImage } from "@/components/ui/stock-image";
import { fadeUp, viewportOnce } from "@/lib/motion";
import { getRelatedTreatments } from "@/data/treatments";

export function RelatedTreatments({ slug }: { slug: string }) {
  const related = getRelatedTreatments(slug, 3);

  return (
    <Section bg="bg-[hsl(var(--surface-light))] py-20">
      <motion.h2
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mb-10 text-[clamp(1.5rem,2.6vw,2.1rem)] font-extrabold tracking-[-0.02em] text-[hsl(var(--surface-dark))]"
      >
        Related treatments
      </motion.h2>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        {related.map((t, i) => (
          <motion.div key={t.slug} variants={fadeUp} custom={i} initial="hidden" whileInView="visible" viewport={viewportOnce}>
            <Link
              to={`/treatments/${t.slug}`}
              className="group block overflow-hidden rounded-2xl border border-[hsl(var(--border))] bg-white transition-all duration-[220ms] ease-out hover:-translate-y-[5px] hover:shadow-[0_20px_56px_rgba(0,0,0,0.09)]"
            >
              <div className="h-[120px] overflow-hidden">
                <div className="h-full w-full transition-transform duration-[220ms] ease-out group-hover:scale-105">
                  <StockImage
                    photoId={t.cardPhotoId}
                    alt={t.cardImageLabel}
                    width={480}
                    sizes="(min-width: 640px) 33vw, 100vw"
                  />
                </div>
              </div>
              <div className="p-5">
                <h3 className="mb-1 text-[0.9rem] font-bold text-[hsl(var(--surface-dark))]">{t.name}</h3>
                <span className="inline-flex items-center gap-1 text-[0.78rem] font-semibold text-[hsl(var(--primary))] transition-all group-hover:gap-2">
                  View treatment <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
