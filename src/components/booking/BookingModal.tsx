import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2, Loader2, X } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";

import { useBookingModal } from "@/context/BookingModalContext";
import { treatments } from "@/data/treatments";
import { SITE, WHATSAPP_URL } from "@/data/site";
import { trackLead } from "@/components/layout/MetaPixel";

type Status = "idle" | "submitting" | "success" | "error";

const BOOKING_ENDPOINT = "/api/booking";

function getTodayInputValue() {
  const today = new Date();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return `${today.getFullYear()}-${month}-${day}`;
}

export function BookingModal() {
  const { isOpen, presetTreatment, appointmentType, closeBooking } = useBookingModal();
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [selectedAppointmentType, setSelectedAppointmentType] = useState<"in-person" | "online">(appointmentType);

  // Reset form state each time the modal opens fresh
  useEffect(() => {
    if (isOpen) {
      setStatus("idle");
      setErrorMessage("");
      setSelectedAppointmentType(appointmentType);
    }
    
  }, [isOpen, appointmentType]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeBooking();
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, closeBooking]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const phone = String(data.get("phone") ?? "").trim();
    const phoneDigits = phone.replace(/\D/g, "");
    const preferredDate = String(data.get("preferredDate") ?? "");
    const appointmentTypeValue = String(data.get("appointmentType") ?? "in-person");

    const indianPhoneDigits = phoneDigits.startsWith("91") && phoneDigits.length === 12
      ? phoneDigits.slice(2)
      : phoneDigits;

    if (indianPhoneDigits.length !== 10 || !/^[6-9]\d{9}$/.test(indianPhoneDigits)) {
      setStatus("error");
      setErrorMessage("Please enter a valid Indian mobile number starting with 6, 7, 8, or 9.");
      return;
    }

    const isValidDate = /^\d{4}-\d{2}-\d{2}$/.test(preferredDate) && (() => {
      const date = new Date(`${preferredDate}T00:00:00`);
      const localDate = [date.getFullYear(), date.getMonth() + 1, date.getDate()]
        .map((part) => String(part).padStart(2, "0"))
        .join("-");
      return !Number.isNaN(date.getTime()) && localDate === preferredDate;
    })();

    if (preferredDate && (!isValidDate || preferredDate < getTodayInputValue())) {
      setStatus("error");
      setErrorMessage("Please enter a valid date that is today or later.");
      return;
    }

    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const treatment = String(data.get("treatment") ?? "") || "General inquiry";
    const notes = String(data.get("message") ?? "").trim() || "None";
    const appointmentTypeLabel = appointmentTypeValue === "online" ? "Online Consultation" : "In-Person Appointment";
    
    const formattedMessage = [
      "VIVEETHA MULTISPECIALITY DENTAL CLINIC",
      "========================================",
      "NEW APPOINTMENT REQUEST",
      "",
      "PATIENT DETAILS",
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Email: ${email || "Not provided"}`,
      "",
      "APPOINTMENT DETAILS",
      `Appointment Type: ${appointmentTypeLabel}`,
      `Treatment: ${treatment}`,
      `Preferred date: ${preferredDate || "Not specified"}`,
      "",
      "ADDITIONAL NOTES",
      notes,
      "",
      "Please contact the patient to confirm the appointment.",
    ].join("\n");

    setStatus("submitting");
    try {
      const res = await fetch(BOOKING_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          subject: `New ${appointmentTypeLabel} Request — ${data.get("treatment") || "General"} — Viveetha Clinic`,
          from_name: name,
          replyto: email || undefined,
          message: formattedMessage,
        }),
      });
      const result = await res.json();
      if (res.ok && result.success) {
        trackLead();
        setStatus("success");
        form.reset();
      } else {
        throw new Error(result.message || "Submission failed");
      }
    } catch (error) {
      setStatus("error");
      setErrorMessage(error instanceof Error && error.message ? error.message : "We could not send your request. Please call or WhatsApp us instead.");
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeBooking();
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="booking-modal-title"
            className="relative max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl bg-white p-7 shadow-2xl"
          >
            <button
              type="button"
              onClick={closeBooking}
              aria-label="Close"
              className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full text-[hsl(var(--muted-foreground))] transition-colors hover:bg-[hsl(var(--surface-light))] hover:text-[hsl(var(--surface-dark))]"
            >
              <X className="h-5 w-5" />
            </button>

            {status === "success" ? (
              <div className="flex flex-col items-center py-6 text-center">
                <CheckCircle2 className="h-12 w-12 text-[hsl(var(--primary))]" />
                <h2 className="mt-4 text-[1.3rem] font-extrabold text-[hsl(var(--surface-dark))]">
                  {selectedAppointmentType === "online" ? "Online Consultation Request Submitted!" : "Request sent!"}
                </h2>
                <p className="mt-2 text-[0.85rem] font-light leading-relaxed text-[hsl(var(--muted-foreground))]">
                  {selectedAppointmentType === "online" 
                    ? "Thank you for your request. Our reception team will contact you shortly to confirm your consultation details and payment."
                    : "Thanks — we'll reach out within one business day to confirm your appointment."}
                </p>
                {selectedAppointmentType === "online" && (
                  <p className="mt-3 rounded-lg bg-blue-50 px-4 py-3 text-[0.78rem] font-light leading-relaxed text-blue-800">
                    <strong>Please note:</strong> Your online consultation is not confirmed yet. Our receptionist will contact you to confirm the availability, consultation time and payment.
                  </p>
                )}
                <button
                  type="button"
                  onClick={closeBooking}
                  className="mt-6 inline-flex h-11 items-center justify-center rounded-full bg-[hsl(var(--primary))] px-8 text-[0.82rem] font-semibold text-white"
                >
                  Done
                </button>
              </div>
            ) : (
              <>
                <p className="mb-1 text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-[hsl(var(--primary))]">
                  Book An Appointment
                </p>
                <h2 id="booking-modal-title" className="mb-5 text-[1.4rem] font-extrabold text-[hsl(var(--surface-dark))]">
                  Tell us a bit about you
                </h2>

                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <div>
                    <label htmlFor="name" className="mb-1.5 block text-[0.75rem] font-medium text-[hsl(var(--surface-dark))]">
                      Full name *
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      className="w-full rounded-lg border border-[hsl(var(--border))] px-3.5 py-2.5 text-[0.88rem] outline-none transition-colors focus:border-[hsl(var(--primary))]"
                      placeholder="Jane Doe"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="phone" className="mb-1.5 block text-[0.75rem] font-medium text-[hsl(var(--surface-dark))]">
                        Phone *
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        required
                        className="w-full rounded-lg border border-[hsl(var(--border))] px-3.5 py-2.5 text-[0.88rem] outline-none transition-colors focus:border-[hsl(var(--primary))]"
                        pattern="(?:\+91[\s-]?)?[6-9][0-9]{9}"
                        title="Enter a valid Indian mobile number, for example 8508502803"
                        placeholder="8508502803"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="mb-1.5 block text-[0.75rem] font-medium text-[hsl(var(--surface-dark))]">
                        Email (optional)
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        className="w-full rounded-lg border border-[hsl(var(--border))] px-3.5 py-2.5 text-[0.88rem] outline-none transition-colors focus:border-[hsl(var(--primary))]"
                        placeholder="you@email.com"
                      />
                    </div>
                  </div>

                  <div>
                  <label htmlFor="appointmentType" className="mb-1.5 block text-[0.75rem] font-medium text-[hsl(var(--surface-dark))]">
                    Appointment Type *
                  </label>
                  <select
                    id="appointmentType"
                    name="appointmentType"
                    value={selectedAppointmentType}
                    onChange={(e) => setSelectedAppointmentType(e.target.value as "in-person" | "online")}
                    className="w-full rounded-lg border border-[hsl(var(--border))] bg-white px-3.5 py-2.5 text-[0.88rem] outline-none transition-colors focus:border-[hsl(var(--primary))]"
                  >
                    <option value="in-person">In-Person Appointment</option>
                    <option value="online">Online Consultation</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="treatment" className="mb-1.5 block text-[0.75rem] font-medium text-[hsl(var(--surface-dark))]">
                    Treatment
                  </label>
                  <select
                    id="treatment"
                    name="treatment"
                    defaultValue={presetTreatment ?? ""}
                    className="w-full rounded-lg border border-[hsl(var(--border))] bg-white px-3.5 py-2.5 text-[0.88rem] outline-none transition-colors focus:border-[hsl(var(--primary))]"
                  >
                    <option value="">Not sure / general inquiry</option>
                    {treatments.map((t) => (
                      <option key={t.slug} value={t.name}>
                        {t.name}
                      </option>
                    ))}
                  </select>
                </div>

                  <div>
                    <label htmlFor="preferredDate" className="mb-1.5 block text-[0.75rem] font-medium text-[hsl(var(--surface-dark))]">
                      Preferred date
                    </label>
                    <input
                      id="preferredDate"
                      name="preferredDate"
                      type="date"
                      min={getTodayInputValue()}
                      className="w-full rounded-lg border border-[hsl(var(--border))] px-3.5 py-2.5 text-[0.88rem] outline-none transition-colors focus:border-[hsl(var(--primary))]"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="mb-1.5 block text-[0.75rem] font-medium text-[hsl(var(--surface-dark))]">
                      Anything we should know?
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={3}
                      className="w-full resize-none rounded-lg border border-[hsl(var(--border))] px-3.5 py-2.5 text-[0.88rem] outline-none transition-colors focus:border-[hsl(var(--primary))]"
                      placeholder="Optional"
                    />
                  </div>

                  {status === "error" && (
                    <p className="rounded-lg bg-red-50 px-3.5 py-2.5 text-[0.78rem] text-red-700">
                      {errorMessage}{" "}
                      <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="font-semibold underline">
                        Chat on WhatsApp
                      </a>{" "}
                      or{" "}
                      <a href={SITE.phoneHref} className="font-semibold underline">
                        call {SITE.phone}
                      </a>
                      .
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="mt-1 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[hsl(var(--primary))] text-[0.85rem] font-semibold text-white transition-opacity disabled:opacity-60"
                  >
                    {status === "submitting" && <Loader2 className="h-4 w-4 animate-spin" />}
                    {status === "submitting" 
                      ? "Sending…" 
                      : selectedAppointmentType === "online" 
                        ? "Request Online Consultation"
                        : "Request Appointment"}
                  </button>

                  <p className="text-center text-[0.68rem] font-light text-[hsl(var(--muted-foreground))]">
                    We'll never share your details. Sent directly to our front desk.
                  </p>
                </form>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
