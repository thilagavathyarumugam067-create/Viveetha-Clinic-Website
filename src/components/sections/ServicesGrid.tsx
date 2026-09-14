import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import { Section } from "@/components/layout/Section";
import { StockImage } from "@/components/ui/stock-image";
import { fadeUp, viewportOnce } from "@/lib/motion";
import { treatments } from "@/data/treatments";

export function ServicesGrid() {
  return (
    <Section id="services" bg="bg-[hsl(var(--surface-light))] py-24" glow glowTone="light" glowPosition="top-left">
      <div className="mb-14 text-center">
        <p className="mb-3 text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-[hsl(var(--primary))]">
          Our Treatments
        </p>
        <h2 className="text-[clamp(1.8rem,3vw,2.8rem)] font-extrabold leading-[1.2] tracking-[-0.025em] text-[hsl(var(--surface-dark))]">
          Complete Dental Care Under One Roof
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {treatments.map((t, i) => (
          <motion.div
            key={t.slug}
            variants={fadeUp}
            custom={i}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="h-full"
          >
            <Link
              to={`/treatments/${t.slug}`}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[hsl(var(--border))] bg-white transition-all duration-[220ms] ease-out hover:-translate-y-[5px] hover:shadow-[0_20px_56px_rgba(0,0,0,0.09)]"
            >
              <div className="h-[148px] overflow-hidden">
                <div className="h-full w-full transition-transform duration-[220ms] ease-out group-hover:scale-105">
                  <StockImage
                    photoId={t.cardPhotoId}
                    alt={t.cardImageLabel}
                    width={480}
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  />
                </div>
              </div>
              <div className="flex flex-1 flex-col p-5">
                {/* <span className="mb-3 inline-flex rounded-full bg-[hsl(var(--primary-light))] px-3 py-1 text-[0.65rem] font-semibold tracking-[0.08em] text-[hsl(var(--primary))]">
                  {t.priceLabel}
                </span> */}
                <h3 className="mb-2 text-[0.95rem] font-bold text-[hsl(var(--surface-dark))]">{t.name}</h3>
                <p className="text-[0.78rem] font-light leading-[1.65] text-[hsl(var(--muted-foreground))]">
                  {t.shortDescription}
                </p>
                <span className="mt-auto inline-flex items-center gap-1 pt-4 text-[0.78rem] font-semibold text-[hsl(var(--primary))] transition-all group-hover:gap-2">
                  Learn more <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
