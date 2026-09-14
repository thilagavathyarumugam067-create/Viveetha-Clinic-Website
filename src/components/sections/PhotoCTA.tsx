import { Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { StockImage } from "@/components/ui/stock-image";
import { useBookingModal } from "@/context/BookingModalContext";
import { SITE } from "@/data/site";

export function PhotoCTA() {
  const { openBooking } = useBookingModal();

  return (
    <section className="relative flex h-[300px] items-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <StockImage
          photoId="1611075384322-731537ad7971"
          alt="Happy dental patient giving a thumbs up after treatment"
          width={1600}
          sizes="100vw"
        />
      </div>
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background:
            "linear-gradient(to right, rgba(6,12,20,0.90) 0%, rgba(6,12,20,0.65) 50%, rgba(6,12,20,0.15) 100%)",
        }}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1200px] flex-col items-center gap-8 px-6 text-center md:flex-row md:justify-between md:px-[60px] md:text-left">
        <div className="max-w-xl">
          <h2 className="text-[clamp(1.8rem,3.5vw,3rem)] font-extrabold tracking-[-0.025em] text-white">
            Ready for your best smile?
          </h2>
          <p className="mt-2 text-[0.88rem] font-light text-white/60">
            Same-day appointments available. No waiting lists.
          </p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <Button variant="primary" size="lg" onClick={() => openBooking()}>
            Book Appointment
          </Button>
          <Button 
            variant="primary" 
            size="lg"
            className="bg-blue-600 hover:bg-blue-700"
            onClick={() => openBooking(undefined, "online")}
          >
            Online Consultation
          </Button>
          <Button variant="ghost" size="lg" asChild>
            <a href={SITE.phoneHref}>
              <Phone className="h-4 w-4" />{SITE.phone}
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
