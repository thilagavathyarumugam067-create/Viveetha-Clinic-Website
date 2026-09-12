import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { useBookingModal } from "@/context/BookingModalContext";
import { NAV_LINKS, SITE } from "@/data/site";
import { treatments } from "@/data/treatments";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const { openBooking } = useBookingModal();

  return (
    <header className="fixed top-0 left-0 right-0 z-30 border-b border-white/10 bg-[hsl(var(--surface-dark))]/90 lg:backdrop-blur-md">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between px-6 py-[18px] md:px-[60px] md:py-[22px]">
        <Link to="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          {/* <span className="flex h-7 w-7 items-center justify-center rounded-[7px] border border-white/25 bg-white/15 text-white">
            <img src="/viveetha-logo.svg" alt="Viveetha Clinic logo" className="h-5 w-5 object-contain" />
          </span> */}
          <span className="text-[0.95rem] font-bold tracking-[-0.01em] text-white">{SITE.brand}</span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          <div className="relative" onMouseLeave={() => setServicesOpen(false)}>
            <button
              type="button"
              aria-expanded={servicesOpen}
              onClick={() => setServicesOpen((value) => !value)}
              className="inline-flex items-center gap-1 text-[0.72rem] font-normal text-white/70 transition-colors hover:text-white"
            >
              Services <ChevronDown className={`h-3.5 w-3.5 transition-transform ${servicesOpen ? "rotate-180" : ""}`} />
            </button>
            {servicesOpen && (
              <div className="absolute left-1/2 top-full w-56 -translate-x-1/2 pt-4">
                <div className="max-h-[min(65vh,28rem)] overflow-y-auto overscroll-contain rounded-xl border border-white/10 bg-[hsl(var(--surface-dark))] p-2 shadow-xl">
                  {treatments.map((treatment) => (
                    <Link
                      key={treatment.slug}
                      to={`/treatments/${treatment.slug}`}
                      onClick={() => setServicesOpen(false)}
                      className="block rounded-lg px-3 py-2.5 text-sm text-white/70 transition-colors hover:bg-white/10 hover:text-white"
                    >
                      {treatment.name}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
          {NAV_LINKS.filter((link) => link.label !== "Services").map((link) => (
            <a key={link.label} href={link.href} className="text-[0.72rem] font-normal text-white/70 transition-colors hover:text-white">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          {/* <a href={SITE.phoneHref} className="text-[0.72rem] font-medium text-white/60 hover:text-white">
            {SITE.phone}
          </a> */}
          <Button variant="primary" size="sm" onClick={() => openBooking()}>
            Book a Call
          </Button>
          {/* <Button 
            variant="primary" 
            size="sm" 
            onClick={() => openBooking(undefined, "online")}
            className="bg-blue-600 hover:bg-blue-700"
          >
            Book Online Consultation
          </Button> */}
        </div>

        <button
          className="flex h-10 w-10 items-center justify-center text-white lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 flex min-h-dvh flex-col overflow-y-auto bg-[hsl(var(--background))] px-6 pt-24 pb-10 lg:hidden"
          >
            <button
              className="absolute right-6 top-[18px] flex h-10 w-10 items-center justify-center text-white"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
            >
              <X className="h-6 w-6" />
            </button>
            <nav className="flex flex-col gap-1">
              <button
                type="button"
                aria-expanded={servicesOpen}
                onClick={() => setServicesOpen((value) => !value)}
                className="flex items-center justify-between border-b border-white/10 py-4 text-left text-lg font-medium text-white/85"
              >
                Services <ChevronDown className={`h-5 w-5 transition-transform ${servicesOpen ? "rotate-180" : ""}`} />
              </button>
              {servicesOpen && (
                <div className="max-h-[45vh] overflow-y-auto overscroll-contain border-b border-white/10 pb-2">
                  {treatments.map((treatment) => (
                    <Link
                      key={treatment.slug}
                      to={`/treatments/${treatment.slug}`}
                      onClick={() => setOpen(false)}
                      className="block py-2 pl-3 text-base text-white/60"
                    >
                      {treatment.name}
                    </Link>
                  ))}
                </div>
              )}
              {NAV_LINKS.filter((link) => link.label !== "Services").map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06, duration: 0.35 }}
                  className="border-b border-white/10 py-4 text-lg font-medium text-white/85"
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>
            <div className="mt-auto flex flex-col gap-4">
              <a href={SITE.phoneHref} className="flex items-center gap-2 text-white/70">
                <Phone className="h-4 w-4" /> {SITE.phone}
              </a>
              <Button
                variant="primary"
                size="lg"
                className="w-full"
                onClick={() => {
                  setOpen(false);
                  openBooking();
                }}
              >
                Book a Call
              </Button>
              <Button
                variant="primary"
                size="lg"
                className="w-full bg-blue-600 hover:bg-blue-700"
                onClick={() => {
                  setOpen(false);
                  openBooking(undefined, "online");
                }}
              >
                Book Online Consultation
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
