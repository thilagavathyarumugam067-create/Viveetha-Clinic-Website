import { Star } from "lucide-react";
import { Link } from "react-router-dom";

import { ToothIcon } from "@/components/ui/tooth-icon";
import { treatments } from "@/data/treatments";
import { SITE } from "@/data/site";

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M13 22v-8h3l.5-4H13V7.5c0-1.2.3-2 2-2h2V2h-3c-3 0-4.5 1.6-4.5 4.5V10H6v4h3.5v8H13z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className={className}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

const CLINIC_LINKS = [
  { label: "About Us", href: "/#about" },
  { label: "Meet the Team", href: "/#about" },
  { label: "Our Journey", href: "/#journey" },
  { label: "Patient Reviews", href: "/#testimonials" },
  { label: "Reception", href: "/#appointment" },
];

export function Footer() {
  return (
    <footer className="bg-[hsl(var(--surface-dark))] px-6 py-16 md:px-[60px]">
      <div className="mx-auto max-w-[1200px]">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-12">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-[7px] border border-white/25 bg-white/15 text-white">
                <ToothIcon className="h-3.5 w-3.5" />
              </span>
              <span className="text-[1.1rem] font-extrabold tracking-[-0.01em] text-white">{SITE.brand}</span>
            </div>
            <p className="mt-1 text-[0.7rem] tracking-[0.1em] text-white/40">{SITE.tagline}</p>
            <a href={SITE.phoneHref} className="mt-5 block text-sm font-semibold text-white">
              {SITE.phone}
            </a>
            <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer" className="block max-w-[220px] text-sm font-light leading-relaxed text-white/50">
              {SITE.location}
            </a>
          </div>

          <div>
            <p className="mb-5 text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-white/30">Services</p>
            {treatments.map((t) => (
              <Link
                key={t.slug}
                to={`/treatments/${t.slug}`}
                className="mb-3 block text-sm font-normal text-white/55 hover:text-white"
              >
                {t.name}
              </Link>
            ))}
          </div>

          <div>
            <p className="mb-5 text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-white/30">Clinic</p>
            {CLINIC_LINKS.map((link) => (
              <a key={link.label} href={link.href} className="mb-3 block text-sm font-normal text-white/55 hover:text-white">
                {link.label}
              </a>
            ))}
          </div>

          <div>
            <p className="mb-5 text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-white/30">Opening Hours</p>
            <p className="mb-2 text-sm font-light text-white/55">Mon – Fri: 8:00am – 7:00pm</p>
            <p className="mb-2 text-sm font-light text-white/55">Saturday: 9:00am – 5:00pm</p>
            <p className="mb-2 text-sm font-light text-white/55">Sunday: Emergency only</p>
            <p className="mt-2 text-sm font-medium text-white/70">24/7 Emergency: {SITE.phone}</p>
            <div className="mt-5 flex gap-5 text-white/30">
              <a href={SITE.facebookUrl} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="hover:text-white"><FacebookIcon className="h-4 w-4" /></a>
              <a href={SITE.instagramUrl} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hover:text-white"><InstagramIcon className="h-4 w-4" /></a>
              <a href={SITE.reviewsUrl} target="_blank" rel="noopener noreferrer" aria-label="Google Reviews" className="hover:text-white"><Star className="h-4 w-4" /></a>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-8">
          <p className="text-xs font-light text-white/30">© 2026 {SITE.brandFull}. All rights reserved.</p>
          <div className="flex gap-4 text-xs font-light text-white/30">
            <a href="#" className="hover:text-white/60">Privacy Policy</a>
            <span>·</span>
            <a href="#" className="hover:text-white/60">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
