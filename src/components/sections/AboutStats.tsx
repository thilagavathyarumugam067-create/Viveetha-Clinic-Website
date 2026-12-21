import { motion } from "motion/react";

import { Section } from "@/components/layout/Section";
import { StockImage } from "@/components/ui/stock-image";
import { fadeUp, viewportOnce } from "@/lib/motion";
import { useCountUp } from "@/lib/useCountUp";

function Stat({
  value,
  suffix,
  label,
  decimals = 0,
}: {
  value: number;
  suffix: string;
  label: string;
  decimals?: number;
}) {
  const { ref, value: current } = useCountUp<HTMLDivElement>(value);
  return (
    <div ref={ref}>
      <div className="text-[2.8rem] font-extrabold leading-[1] tracking-[-0.03em] text-[hsl(var(--surface-dark))]">
        {current.toFixed(decimals)}
        {suffix}
      </div>
      <div className="mt-1 text-[0.7rem] font-normal text-[hsl(var(--muted-foreground))]">{label}</div>
    </div>
  );
}

export function AboutStats() {
  return (
    <Section id="about" bg="bg-white py-20" glow glowTone="light" glowPosition="top-right">
      <motion.p
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mb-12 text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-[hsl(var(--primary))]"
      >
        About Us
      </motion.p>

      <motion.p
        variants={fadeUp}
        custom={1}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mb-14 max-w-[760px] text-[clamp(1.6rem,3vw,2.8rem)] font-bold leading-[1.3] tracking-[-0.02em] text-[hsl(var(--surface-dark))]"
      >
        We deliver <span className="text-[hsl(var(--primary))]">personalized dental treatments</span> with modern
        technology and gentle care ensuring healthy confident smiles for every patient.
      </motion.p>

      <motion.div
        variants={fadeUp}
        custom={2}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mb-10 flex flex-col items-center gap-7 border-y border-[hsl(var(--border))] py-7 text-center md:flex-row md:items-center md:gap-10 md:py-8 md:text-left"
      >
        <p className="max-w-[130px] text-[0.68rem] font-light leading-[1.6] text-[hsl(var(--muted-foreground))]">
          Thousands trust us for smiles!
        </p>

        <div className="flex min-w-0 flex-col items-center gap-6 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-10 md:gap-12">
        <Stat value={99.9} suffix="%" label="Satisfaction Rate" decimals={1} />
          <Stat value={2} suffix="k+" label="Smiles Transformed" />
          <div>
            <div className="text-[2.2rem] font-extrabold leading-[1] tracking-[-0.03em] text-[hsl(var(--surface-dark))] sm:text-[2.8rem]">
              4.9<span className="text-[hsl(var(--warning))]">★</span>
            </div>
            <div className="mt-1 text-[0.7rem] font-normal text-[hsl(var(--muted-foreground))]">Customer Rating</div>
          </div>
        </div>

        <div className="h-[160px] w-full overflow-hidden rounded-2xl md:ml-auto md:w-[210px] md:shrink-0">
          <StockImage
            photoId="1629909613654-28e377c37b09"
            alt="Modern dental clinic interior — clean white exam room, dental chair, bright and welcoming"
            width={480}
            sizes="(min-width: 768px) 210px, 100vw"
          />
        </div>
      </motion.div>

      <motion.div
        variants={fadeUp}
        custom={3}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mt-2 flex items-center justify-center gap-4 text-center"
      >
        <div className="h-14 w-14 shrink-0 overflow-hidden rounded-full">
          <img
            src="/Dr.Viveetha.webp"
            srcSet="/Dr.Viveetha-96.webp 96w, /Dr.Viveetha-192.webp 192w, /Dr.Viveetha.webp 384w"
            sizes="56px"
            alt="Dr. Viveetha, owner and lead dental specialist"
            width={96}
            height={128}
            decoding="async"
            className="block h-full w-full object-cover object-center"
          />
        </div>
        <div>
          <p className="text-[0.9rem] font-bold text-[hsl(var(--surface-dark))]">Dr. Sri Viveetha Varshini K</p>
          <p className="mt-1 text-[0.72rem] font-normal text-[hsl(var(--muted-foreground))]">
            Founder and Chief Dental Surgeon
          </p>
        </div>
      </motion.div>
    </Section>
  );
}
