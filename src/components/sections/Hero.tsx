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
  const { openBooking } = useBookingModal();

  return (
    <section className="relative flex min-h-[80vh] items-end overflow-hidden md:min-h-[90vh]">
      <div className="hero-background absolute inset-0 z-0">
        <StockImage photoId={photoId} alt={imageLabel} width={1600} priority sizes="100vw" />
      </div>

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
        <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[hsl(var(--primary))]/30 bg-[hsl(var(--primary))]/15 px-4 py-1.5">
          <span className="hero-pulse h-1.5 w-1.5 rounded-full bg-[hsl(var(--primary))]" />
          <span className="text-[0.62rem] font-semibold tracking-[0.12em] text-[hsl(var(--primary))]">{badgeText}</span>
        </div>

        <h1 className="mb-6 max-w-[580px] text-[clamp(2.35rem,9vw,5.5rem)] font-extrabold leading-[1.0] tracking-[-0.03em] text-white sm:text-[clamp(2.8rem,5.5vw,5.5rem)]">
          {HEADLINE_LINES.map((line) => (
            <span key={line.words.join("-")} className="block">
              {line.words.map((word) => {
                return (
                  <span
                    key={word}
                    className={`inline-block mr-[0.28em] ${line.teal ? "text-[hsl(var(--primary))]" : ""}`}
                  >
                    {word}
                  </span>
                );
              })}
            </span>
          ))}
        </h1>

        <p className="mb-10 max-w-[380px] text-[0.92rem] font-light leading-[1.75] text-white/55">
          One Place for Every Smile - Your Complete Dental Care Destination
        </p>

        <div className="mb-12 flex w-full max-w-[500px] flex-col items-stretch gap-3 sm:flex-row sm:items-center">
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
        </div>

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

      <button
        type="button"
        aria-label="Scroll to explore"
        onClick={() => document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" })}
        className="hero-scroll absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-1 text-white/50 transition-colors hover:text-white/80 md:flex"
      >
        <span className="text-[0.6rem] font-medium tracking-[0.16em] uppercase">Scroll</span>
        <span className="hero-scroll-icon">
          <ChevronDown className="h-4 w-4" />
        </span>
      </button>
    </section>
  );
}
