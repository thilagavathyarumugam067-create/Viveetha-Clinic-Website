import { motion } from "motion/react";
import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { StockImage } from "@/components/ui/stock-image";
import { useBookingModal } from "@/context/BookingModalContext";
import type { Treatment } from "@/data/treatments";

export function TreatmentHero({ treatment }: { treatment: Treatment }) {
  const { openBooking } = useBookingModal();
  return (
    <section className="relative flex min-h-[52vh] items-end overflow-hidden md:min-h-[58vh]">
      <div className="absolute inset-0 z-0">
        <StockImage
          photoId={treatment.heroPhotoId}
          alt={treatment.heroImageLabel}
          width={1600}
          priority
          sizes="100vw"
        />
      </div>
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background:
            "linear-gradient(to right, rgba(6,12,20,0.95) 0%, rgba(6,12,20,0.80) 38%, rgba(6,12,20,0.45) 65%, rgba(6,12,20,0.15) 100%)",
        }}
      />
      <div
        className="absolute inset-0 z-[1]"
        style={{ background: "linear-gradient(to top, hsl(var(--background)) 0%, transparent 20%)" }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1200px] px-6 pb-12 pt-28 md:px-[60px]">
        <motion.nav
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          aria-label="Breadcrumb"
          className="mb-6 flex items-center gap-1.5 text-[0.72rem] text-white/50"
        >
          <Link to="/" className="hover:text-white">Home</Link>
          <ChevronRight className="h-3 w-3" />
          <a href="/#services" className="hover:text-white">Services</a>
          <ChevronRight className="h-3 w-3" />
          <span className="text-white/80">{treatment.name}</span>
        </motion.nav>

        {/* <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-4 text-[0.62rem] font-semibold tracking-[0.12em] text-[hsl(var(--primary))]"
        >
          {treatment.priceLabel} · {treatment.duration.toUpperCase()}
        </motion.p> */}

        <motion.h1
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.15 }}
          className="mb-5 max-w-[640px] text-[clamp(2.2rem,4.5vw,3.8rem)] font-extrabold leading-[1.05] tracking-[-0.03em] text-white"
        >
          {treatment.name}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mb-8 max-w-[480px] text-[0.92rem] font-light leading-[1.75] text-white/60"
        >
          {treatment.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.42 }}
        >
          <Button variant="primary" size="lg" onClick={() => openBooking(treatment.name)}>
            Book Appointment →
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
