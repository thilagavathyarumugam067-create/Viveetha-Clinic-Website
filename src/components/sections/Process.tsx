import { motion } from "motion/react";

import { Section } from "@/components/layout/Section";
import { StockImage } from "@/components/ui/stock-image";
import { fadeUp, viewportOnce } from "@/lib/motion";

const STEPS: { number: string; title: string; body: string; photoId: string; imageLabel: string }[] = [
  {
    number: "01",
    title: "Book Online",
    body: "Fill out our quick form or call us — we'll confirm your appointment within the hour.",
    photoId: "1758598497259-b51e6ed6c73c",
    imageLabel: "Person booking a dental appointment on a smartphone at home, relaxed",
  },
  {
    number: "02",
    title: "Welcome Visit",
    body: "Arrive at your scheduled time, meet your dentist, and we'll go over your dental history.",
    photoId: "1631217868264-e5b90bb7e133",
    imageLabel: "Dentist welcoming a patient warmly at the clinic",
  },
  {
    number: "03",
    title: "Smile Assessment",
    body: "Digital X-rays, full examination, and a transparent care plan with pricing before we start.",
    photoId: "1600170311833-c2cf5280ce49",
    imageLabel: "Dentist showing scan results to a patient on a tablet, explaining clearly",
  },
  {
    number: "04",
    title: "Treatment & Care",
    body: "Treatment completed, results reviewed, aftercare explained. We follow up to make sure you're happy.",
    photoId: "1758600587880-1d11b8a08b6c",
    imageLabel: "Happy patient giving a thumbs up after treatment",
  },
];

export function Process() {
  return (
    <Section bg="bg-[hsl(var(--surface-dark))] py-24" glow glowTone="dark" glowPosition="top-right">
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mx-auto mb-16 max-w-[560px] text-center"
      >
        <p className="text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-[hsl(var(--primary))]">
          How It Works
        </p>
        <h2 className="mt-3 text-[clamp(1.8rem,3vw,2.8rem)] font-extrabold tracking-[-0.025em] text-white">
          Your journey to a healthier smile.
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((step, i) => (
          <motion.div
            key={step.number}
            variants={fadeUp}
            custom={i}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="relative rounded-2xl border border-white/[0.08] bg-white/[0.04] p-6"
          >
            <div className="mb-5 text-[3rem] font-extrabold leading-[1] tracking-[-0.04em] text-white/[0.07]">
              {step.number}
            </div>
            <div className="mb-5 h-[130px] overflow-hidden rounded-xl">
              <StockImage
                photoId={step.photoId}
                alt={step.imageLabel}
                width={480}
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
              />
            </div>
            <div className="mb-3 flex items-center gap-2.5">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[hsl(var(--primary))] text-[0.65rem] font-bold text-white">
                {step.number}
              </span>
              <h3 className="text-[0.88rem] font-bold text-white">{step.title}</h3>
            </div>
            <p className="text-[0.78rem] font-light leading-relaxed text-white/50">{step.body}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
