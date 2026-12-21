import { AnimatePresence, motion } from "motion/react";
import { Check } from "lucide-react";
import { useState } from "react";

import { StockImage } from "@/components/ui/stock-image";

interface StepContent {
  label: string;
  description: string;
  highlights: string[];
  photoId: string;
  imageLabel: string;
}

const STEPS: StepContent[] = [
  {
    label: "Smile Assessment",
    description:
      "We start with a complete picture — digital X-rays, a hands-on exam, and a conversation about what you want from your smile.",
    highlights: ["X-rays and full oral exam", "Bite and jaw alignment checked", "Your goals and concerns discussed"],
    photoId: "1600170311833-c2cf5280ce49",
    imageLabel: "Dentist reviewing a digital scan during a smile assessment",
  },
  {
    label: "Care Planning",
    description:
      "Every recommendation comes with a clear explanation and transparent pricing — no jargon, no surprises, no pressure to decide on the spot.",
    highlights: ["Treatment options explained in plain language", "Transparent pricing before you commit", "Insurance and payment plans reviewed"],
    photoId: "1631217868264-e5b90bb7e133",
    imageLabel: "Dentist discussing a care plan with a patient",
  },
  {
    label: "Treatment Process",
    description:
      "From a routine cleaning to a full smile makeover, you're in the hands of specialists with 15+ years of experience, using modern technology, a gentle touch, and a pace that respects your comfort.",
    highlights: ["Modern, minimally invasive techniques", "Comfort options for anxious patients", "Progress checked at every step"],
    photoId: "1662837625421-5fd8ed6131a0",
    imageLabel: "Dentist performing treatment on a patient",
  },
  {
    label: "Dental Maintenance",
    description:
      "Your results are only as good as the care that follows. We build a simple home routine and a check-up schedule that keeps your smile healthy long after treatment ends.",
    highlights: ["Personalized home-care guidance", "6-month check-up reminders", "Quick access if anything changes"],
    photoId: "1681939278218-a755fb2bf2d3",
    imageLabel: "Hygienist reviewing home-care routine with a patient",
  },
];

export function ProgressSteps() {
  const [active, setActive] = useState(0);
  const current = STEPS[active];

  return (
    <div className="border-b border-[hsl(var(--border))] bg-white">
      <div className="px-6 md:px-[60px]">
        <div className="mx-auto grid max-w-[1200px] grid-cols-2 md:grid-cols-4">
          {STEPS.map((step, i) => (
            <button
              key={step.label}
              onClick={() => setActive(i)}
              aria-pressed={i === active}
              className={`min-w-0 border-r border-[hsl(var(--border))] px-3 py-4 text-left transition-colors last:border-r-0 md:px-6 md:py-5 ${
                i === active ? "border-b-2 border-b-[hsl(var(--primary))]" : ""
              }`}
            >
              <span
                className={`block break-words text-[0.68rem] leading-[1.35] tracking-[0.04em] md:text-[0.7rem] md:tracking-[0.06em] ${
                  i === active
                    ? "font-semibold text-[hsl(var(--surface-dark))]"
                    : "font-normal text-[hsl(var(--muted-foreground))]"
                }`}
              >
                {step.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-hidden bg-[hsl(var(--surface-light))] px-4 sm:px-6 md:px-[60px]">
        <div className="mx-auto max-w-[1200px] py-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="grid grid-cols-1 items-center gap-8 md:grid-cols-[220px_1fr]"
            >
              <div className="h-[140px] w-full overflow-hidden rounded-xl md:h-[150px]">
                <StockImage
                  photoId={current.photoId}
                  alt={current.imageLabel}
                  width={480}
                  sizes="(min-width: 768px) 220px, 100vw"
                />
              </div>
              <div>
                <p className="mb-2 text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-[hsl(var(--primary))]">
                  Step {active + 1} of {STEPS.length}
                </p>
                <p className="mb-4 max-w-2xl text-[0.92rem] font-light leading-[1.75] text-[hsl(var(--surface-dark))]">
                  {current.description}
                </p>
                <ul className="flex flex-wrap gap-x-6 gap-y-2">
                  {current.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-1.5 text-[0.78rem] text-[hsl(var(--muted-foreground))]">
                      <Check className="h-3.5 w-3.5 shrink-0 text-[hsl(var(--primary))]" />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
