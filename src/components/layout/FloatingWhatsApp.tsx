import { motion } from "motion/react";

import { WHATSAPP_URL } from "@/data/site";

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M13 22v-8h3l.5-4H13V7.5c0-1.2.3-2 2-2h2V2h-3c-3 0-4.5 1.6-4.5 4.5V10H6v4h3.5v8H13z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className={className} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12 2a10 10 0 00-8.6 15L2 22l5.2-1.4A10 10 0 1012 2zm5.7 14.2c-.2.6-1.3 1.2-1.9 1.3-.5.1-1.1.1-1.8-.1-.4-.1-.9-.3-1.6-.6-2.8-1.2-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 .9-2.3c.2-.2.5-.3.7-.3h.5c.2 0 .4 0 .6.5.2.6.7 1.9.8 2 .1.2.1.4 0 .6-.1.2-.2.3-.3.5-.2.2-.3.3-.5.5-.2.2-.3.4-.1.7.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.4 2.5 1.5.3.1.5.1.7-.1.2-.2.7-.8.9-1.1.2-.3.4-.2.7-.1.3.1 1.7.8 2 1 .3.1.5.2.6.3.1.2.1.7-.1 1.2z" />
    </svg>
  );
}

/** Persistent, sitewide chat entry point — fixed bottom-right on every page. */
export function FloatingWhatsApp() {
  return (
    <div className="fixed bottom-3 left-1/2 z-20 flex -translate-x-1/2 flex-row items-center gap-2 md:bottom-5 md:left-auto md:right-5 md:translate-x-0 md:flex-col md:gap-3">
      <motion.a
        href="https://www.facebook.com/search/pages/?q=Dr.%20Viveetha%20Multispeciality%20Dental%20Clinic"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Find us on Facebook"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, delay: 0.4 }}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.96 }}
        className="flex h-11 w-11 items-center justify-center rounded-full bg-[#1877F2] text-white shadow-[0_10px_30px_rgba(0,0,0,0.25)] md:h-12 md:w-12"
      >
        <FacebookIcon className="h-5 w-5" />
      </motion.a>
      <motion.a
        href="https://www.instagram.com/dr.viveethadentalclinic"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Follow us on Instagram"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, delay: 0.5 }}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.96 }}
        className="flex h-11 w-11 items-center justify-center rounded-full bg-[#E4405F] text-white shadow-[0_10px_30px_rgba(0,0,0,0.25)] md:h-12 md:w-12"
      >
        <InstagramIcon className="h-5 w-5" />
      </motion.a>
      <motion.a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, delay: 0.6 }}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.96 }}
        className="flex h-11 w-11 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_rgba(0,0,0,0.25)] md:h-12 md:w-12"
      >
        <WhatsAppIcon className="h-6 w-6" />
      </motion.a>
    </div>
  );
}
