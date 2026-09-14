import { motion } from "motion/react";
import { CheckCircle } from "lucide-react";

import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/button";
import { StockImage } from "@/components/ui/stock-image";
import { fadeUp, viewportOnce } from "@/lib/motion";

const CHECKLIST = [
  "Dental check-ups",
  "Root canal treatment",
  "Hygiene treatments",
  "Dental implant restoration",
  "Crowns, veneers & bridges",
  "Professional tooth whitening",
];

export function WhyChooseUs() {
  return (
    <Section bg="bg-white py-24" glow glowTone="light" glowPosition="bottom-right">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportOnce}>
          <p className="mb-4 text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-[hsl(var(--primary))]">
            Why Choose Us
          </p>
          <h2 className="mb-4 text-[clamp(1.8rem,3vw,2.8rem)] font-extrabold leading-[1.2] tracking-[-0.02em] text-[hsl(var(--surface-dark))]">
            Are you looking for a dentist to give you that special smile?
          </h2>
          <p className="mb-10 max-w-md text-[0.85rem] font-light leading-[1.8] text-[hsl(var(--muted-foreground))]">
            Viveetha Clinic provides the highest quality dental care with a group of experienced dentists and
            specialists.
          </p>
          <div className="mb-10 grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
            {CHECKLIST.map((item) => (
              <div key={item} className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 shrink-0 text-[hsl(var(--primary))]" />
                <span className="text-[0.82rem] font-normal text-[hsl(var(--surface-dark))]">{item}</span>
              </div>
            ))}
          </div>
          <Button variant="secondary" size="default" className="mx-auto sm:mx-0" asChild>
            <a href="#about">Meet Our Team →</a>
          </Button>
        </motion.div>

        <motion.div
          variants={fadeUp}
          custom={1}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="aspect-[4/3] overflow-hidden rounded-2xl"
        >
          <StockImage
            photoId="1758205307854-5f0b57c27f17"
            alt="Dental team of professionals working together in clinic"
            width={768}
            sizes="(min-width: 1024px) 50vw, 100vw"
          />
        </motion.div>
      </div>
    </Section>
  );
}
