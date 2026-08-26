import { AboutStats } from "@/components/sections/AboutStats";
import { ClinicJourney } from "@/components/sections/ClinicJourney";
import { FAQ } from "@/components/sections/FAQ";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Hero } from "@/components/sections/Hero";
import { PhotoCTA } from "@/components/sections/PhotoCTA";
import { Process } from "@/components/sections/Process";
import { ProgressSteps } from "@/components/sections/ProgressSteps";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { Testimonials } from "@/components/sections/Testimonials";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";

export function Home() {
  return (
    <>
      <Hero />
      <ProgressSteps />
      <AboutStats />
      <ClinicJourney />
      <ServicesGrid />
      <WhyChooseUs />
      <Process />
      <Testimonials />
      <PhotoCTA />
      <FAQ />
      <FinalCTA />
    </>
  );
}
