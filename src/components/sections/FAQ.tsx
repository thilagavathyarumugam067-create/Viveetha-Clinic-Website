import { motion } from "motion/react";

import { Section } from "@/components/layout/Section";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { fadeUp, viewportOnce } from "@/lib/motion";
import type { TreatmentFaq } from "@/data/treatments";

const HOME_FAQS: TreatmentFaq[] = [
  {
    q: "Do you accept new patients?",
    a: "Yes — we're always welcoming new patients and their families. You can book online, call us, or simply walk in during opening hours. Same-day appointments are often available.",
  },
  {
    q: "Is dental treatment painful?",
    a: "We prioritize your comfort at every step. All treatments are performed with local anesthesia so you don't feel pain during the procedure. We also offer sedation options for anxious patients.",
  },
  {
    q: "How often should I come in for a check-up?",
    a: "We recommend a dental check-up and professional cleaning every 6 months. Some patients may benefit from more frequent visits — your dentist will advise based on your individual needs.",
  },
  {
    q: "Do you offer payment plans?",
    a: "Yes. We offer flexible monthly payment plans through our financing partners. Ask our team about 0% interest options on qualifying treatments over $300.",
  },
  {
    q: "What should I do in a dental emergency?",
    a: "Call our emergency line immediately — 8508502803. We offer same-day emergency slots for toothaches, broken teeth, lost crowns, and dental trauma. Don't wait if you're in pain.",
  },
  {
    q: "Can children be patients at Viveetha Clinic?",
    a: "Absolutely. We treat patients of all ages, including children from their first tooth onwards. Our team is experienced in making young patients feel comfortable and confident about dental care.",
  },
  {
    q: "How long do treatments take?",
    a: "It depends on the treatment. A standard check-up takes 45–60 minutes. Cleaning is 45 minutes. More complex procedures like implants or crowns involve multiple visits — your dentist will give you a full timeline at your consultation.",
  },
];

interface FAQProps {
  items?: TreatmentFaq[];
  eyebrow?: string;
  title?: string;
  bg?: string;
}

export function FAQ({
  items = HOME_FAQS,
  eyebrow = "FAQ",
  title = "Common questions, clear answers.",
  bg = "bg-[hsl(var(--surface-light))] py-24",
}: FAQProps) {
  return (
    <Section bg={bg} className="max-w-3xl" glow glowTone="light" glowPosition="top-right">
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mb-12 text-center"
      >
        <p className="text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-[hsl(var(--primary))]">{eyebrow}</p>
        <h2 className="mt-3 text-[clamp(1.8rem,3vw,2.8rem)] font-extrabold tracking-[-0.025em] text-[hsl(var(--surface-dark))]">
          {title}
        </h2>
      </motion.div>

      <motion.div variants={fadeUp} custom={1} initial="hidden" whileInView="visible" viewport={viewportOnce}>
        <Accordion type="single" collapsible className="w-full">
          {items.map((item, i) => (
            <AccordionItem key={i} value={`item-${i}`}>
              <AccordionTrigger>{item.q}</AccordionTrigger>
              <AccordionContent>{item.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </motion.div>
    </Section>
  );
}
