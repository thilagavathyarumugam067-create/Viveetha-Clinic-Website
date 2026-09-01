import { motion } from "motion/react";
import { Phone } from "lucide-react";

import { Section } from "@/components/layout/Section";
import { useBookingModal } from "@/context/BookingModalContext";
import { SITE } from "@/data/site";
import { fadeUp, viewportOnce } from "@/lib/motion";

const TRUST_ITEMS = ["No waiting list", "Transparent pricing", "All ages welcome"];

export function FinalCTA() {
  const { openBooking } = useBookingModal();

  return (
    <Section id="appointment" bg="bg-[hsl(var(--primary))] py-20" glow glowTone="teal" glowPosition="bottom-right">
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mx-auto max-w-2xl text-center"
      >
        <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-extrabold leading-tight tracking-[-0.03em] text-white">
          Your healthiest smile starts today.
        </h2>
        <p className="mt-5 text-[0.92rem] font-light leading-relaxed text-white/70">
          Request a free consultation in under 2 minutes. Same-day appointments available. Transparent pricing, no
          surprises.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <button
            type="button"
            onClick={() => openBooking()}
            className="inline-flex h-12 w-full max-w-[337px] items-center justify-center gap-2 rounded-full bg-white px-6 font-semibold text-[hsl(var(--primary))] transition-colors hover:bg-white/90 sm:w-auto sm:px-10"
          >
            Book Online Consultation
          </button>
          
          <a
            href={SITE.phoneHref}
            className="inline-flex h-12 w-full max-w-[337px] items-center justify-center gap-2 rounded-full border border-white/35 px-6 font-normal text-white transition-colors hover:bg-white/10 sm:w-auto sm:px-8"
          >
            <Phone className="h-4 w-4" />{SITE.phone}
          </a>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-8">
          {TRUST_ITEMS.map((item) => (
            <span key={item} className="text-[0.8rem] font-light text-white/55">
              ✓ {item}
            </span>
          ))}
        </div>
      </motion.div>
    </Section>
  );
}
