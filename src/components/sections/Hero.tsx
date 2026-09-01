import { motion, useReducedMotion } from "motion/react";
import { ChevronDown, Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { StockImage } from "@/components/ui/stock-image";
import { useBookingModal } from "@/context/BookingModalContext";
import { SITE } from "@/data/site";

const HEADLINE_LINES = [
  { words: ["Dr. Viveetha's"], teal: false },
  { words: ["Multispeciality"], teal: false },
  { words: ["Dental Clinic."], teal: true },
];

interface HeroProps {
  badgeText?: string;
  imageLabel?: string;
  photoId?: string;
}

export function Hero({
  badgeText = "MULTISPECIALITY DENTAL CLINIC · KARUMATHAMPATTI",
  imageLabel = "Dentist examining a smiling patient's teeth in the dental chair, bright clinic light",
  photoId = "1663755489920-5e09f66d011a",
}: HeroProps) {
  let wordIndex = 0;
  const reduceMotion = useReducedMotion();
  const { openBooking } = useBookingModal();

  return (
    <section className="relative flex min-h-[80vh] items-end overflow-hidden md:min-h-[90vh]">
      <motion.div
        className="absolute inset-0 z-0"
        initial={{ scale: 1 }}
        animate={reduceMotion ? { scale: 1 } : { scale: [1, 1.07, 1] }}
        transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
      >
        <StockImage photoId={photoId} alt={imageLabel} width={1600} />
      </motion.div>

      {/* Left-to-right fade for text legibility */}
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background:
            "linear-gradient(to right, rgba(6,12,20,0.95) 0%, rgba(6,12,20,0.80) 38%, rgba(6,12,20,0.45) 65%, rgba(6,12,20,0.15) 100%)",
        }}
      />
      {/* Bottom fade into section below */}
      <div
        className="absolute inset-0 z-[1]"
        style={{ background: "linear-gradient(to top, hsl(var(--background)) 0%, transparent 20%)" }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1200px] px-6 pb-12 pt-28 md:px-[60px] md:pb-14">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-7 inline-flex items-center gap-2 rounded-full border border-[hsl(var(--primary))]/30 bg-[hsl(var(--primary))]/15 px-4 py-1.5"
        >
          <motion.span
            className="h-1.5 w-1.5 rounded-full bg-[hsl(var(--primary))]"
            animate={reduceMotion ? {} : { scale: [1, 1.4, 1], opacity: [1, 0.6, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
          <span className="text-[0.62rem] font-semibold tracking-[0.12em] text-[hsl(var(--primary))]">{badgeText}</span>
        </motion.div>

        <h1 className="mb-6 max-w-[580px] text-[clamp(2.35rem,9vw,5.5rem)] font-extrabold leading-[1.0] tracking-[-0.03em] text-white sm:text-[clamp(2.8rem,5.5vw,5.5rem)]">
          {HEADLINE_LINES.map((line, li) => (
            <span key={li} className="block">
              {line.words.map((word) => {
                const i = wordIndex++;
                return (
                  <motion.span
                    key={word}
                    custom={i}
                    initial={{ opacity: 0, y: 22, filter: "blur(6px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    transition={{ duration: 0.55, ease: "easeOut", delay: i * 0.08 }}
                    className={`inline-block mr-[0.28em] ${line.teal ? "text-[hsl(var(--primary))]" : ""}`}
                  >
                    {word}
                  </motion.span>
                );
              })}
            </span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mb-10 max-w-[380px] text-[0.92rem] font-light leading-[1.75] text-white/55"
        >
          One Place for Every Smile - Your Complete Dental Care Destination
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.65 }}
          className="mb-12 flex w-full max-w-[500px] flex-col items-stretch gap-3 sm:flex-row sm:items-center"
        >
          <Button variant="primary" size="lg" className="w-full sm:w-auto" onClick={() => openBooking()}>
            Book Appointment →
          </Button>
          <Button 
            variant="primary" 
            size="lg" 
            className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700"
            onClick={() => openBooking(undefined, "online")}
          >
            Book Online Consultation
          </Button>
          <a
            href={SITE.phoneHref}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/35 px-8 font-normal text-white transition-colors hover:bg-white/10"
          >
            <Phone className="h-4 w-4" />{SITE.phone}
          </a>
        </motion.div>

        {/* <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="flex flex-wrap gap-2.5"
        >
          {SERVICE_TAGS.map((tag) => (
            <Button key={tag} variant="tag" size="pill" className="pointer-events-none">
              {tag}
            </Button>
          ))}
        </motion.div> */}
      </div>

      <motion.button
        type="button"
        aria-label="Scroll to explore"
        onClick={() => document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" })}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.1 }}
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-1 text-white/50 transition-colors hover:text-white/80 md:flex"
      >
        <span className="text-[0.6rem] font-medium tracking-[0.16em] uppercase">Scroll</span>
        <motion.span
          animate={reduceMotion ? {} : { y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="h-4 w-4" />
        </motion.span>
      </motion.button>
    </section>
  );
}
