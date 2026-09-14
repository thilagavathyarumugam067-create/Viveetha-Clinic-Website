import { motion } from "motion/react";
import { ArrowLeft, ArrowRight, Award, HeartPulse, School } from "lucide-react";
import { useEffect, useState } from "react";

import { Section } from "@/components/layout/Section";
import { StockImage } from "@/components/ui/stock-image";
import { fadeUp, viewportOnce } from "@/lib/motion";

const MILESTONES = [
  {
    value: "2,000+",
    label: "Patients cared for",
    icon: HeartPulse,
  },
  {
    value: "10+",
    label: "Certificates",
    icon: Award,
  },
  {
    value: "10+",
    label: "School dental camps",
    icon: School,
  },
];

const CAMP_PHOTOS = [
  {
    photoId: "1509062522246-3755977927d7",
    alt: "Children participating in a school health education activity",
    label: "School awareness sessions",
  },
  {
    photoId: "1576091160399-112ba8d25d1d",
    alt: "Healthcare professional speaking with children in a classroom",
    label: "Dental health education",
  },
  {
    photoId: "1504159506876-f8338247a14a",
    alt: "Children smiling together during a school community activity",
    label: "Healthy smiles for every child",
  },
];

export function ClinicJourney() {
  const [activePhoto, setActivePhoto] = useState(0);
  const currentPhoto = CAMP_PHOTOS[activePhoto];

  function showPhoto(index: number) {
    setActivePhoto((index + CAMP_PHOTOS.length) % CAMP_PHOTOS.length);
  }

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActivePhoto((current) => (current + 1) % CAMP_PHOTOS.length);
    }, 4500);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <Section id="journey" bg="bg-[hsl(var(--surface-dark))] py-24" glow glowTone="teal" glowPosition="top-right">
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mb-12 max-w-2xl"
      >
        <p className="mb-3 text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-[hsl(var(--primary))]">
          Our Journey
        </p>
        <h2 className="text-[clamp(1.8rem,3vw,2.8rem)] font-extrabold leading-[1.2] tracking-[-0.025em] text-white">
          Growing with every smile we care for.
        </h2>
        <p className="mt-4 text-[0.9rem] font-light leading-[1.75] text-white/60">
          From everyday family dentistry to bringing oral-health education into local schools, Dr. Viveetha&apos;s work
          is built around healthier, more confident communities.
        </p>
      </motion.div>

      <div className="mb-14 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 md:grid-cols-3">
        {MILESTONES.map((milestone, index) => {
          const Icon = milestone.icon;
          return (
            <motion.div
              key={milestone.label}
              variants={fadeUp}
              custom={index}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="bg-[hsl(var(--surface-dark))] p-7 text-center"
            >
              <Icon className="mb-7 h-5 w-5 text-[hsl(var(--primary))]" />
              <p className="text-[2.4rem] font-extrabold leading-none tracking-[-0.03em] text-white">{milestone.value}</p>
              <p className="mt-2 text-[0.75rem] text-white/55">{milestone.label}</p>
            </motion.div>
          );
        })}
      </div>

      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mb-7 flex flex-col items-center gap-4 text-center"
      >
        <div>
          <p className="text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-[hsl(var(--primary))]">
            School Dental Camps
          </p>
          <h3 className="mt-2 text-xl font-bold text-white">Making oral health education accessible.</h3>
        </div>
        <p className="max-w-sm text-[0.75rem] font-light leading-relaxed text-white/45">
          Mock content for now. Replace these images and milestones with the clinic&apos;s verified camp records before launch.
        </p>
      </motion.div>

      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5"
      >
        <div className="relative h-[300px] sm:h-[380px]">
          <StockImage photoId={currentPhoto.photoId} alt={currentPhoto.alt} width={1200} sizes="100vw" />
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-black/75 to-transparent px-5 pb-5 pt-16 sm:px-7">
            <figcaption className="text-sm font-semibold text-white sm:text-base">{currentPhoto.label}</figcaption>
            <span className="shrink-0 text-xs text-white/65">{activePhoto + 1} / {CAMP_PHOTOS.length}</span>
          </div>
          <button
            type="button"
            aria-label="Previous school camp photo"
            onClick={() => showPhoto(activePhoto - 1)}
            className="absolute left-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-sm transition-colors hover:bg-black/65"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Next school camp photo"
            onClick={() => showPhoto(activePhoto + 1)}
            className="absolute right-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-sm transition-colors hover:bg-black/65"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
        <div className="flex items-center justify-center gap-2 border-t border-white/10 px-5 py-4">
          {CAMP_PHOTOS.map((photo, index) => (
            <button
              key={photo.label}
              type="button"
              aria-label={`Show school camp photo ${index + 1}`}
              aria-current={index === activePhoto}
              onClick={() => showPhoto(index)}
              className={`h-2 rounded-full transition-all ${index === activePhoto ? "w-7 bg-[hsl(var(--primary))]" : "w-2 bg-white/35 hover:bg-white/60"}`}
            />
          ))}
        </div>
      </motion.div>
    </Section>
  );
}
