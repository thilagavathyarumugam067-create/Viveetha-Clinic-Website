import { Navigate, useParams } from "react-router-dom";

import { FAQ } from "@/components/sections/FAQ";
import { FinalCTA } from "@/components/sections/FinalCTA";
// import { BeforeAfter } from "@/components/treatment/BeforeAfter";
import { RelatedTreatments } from "@/components/treatment/RelatedTreatments";
import { TreatmentCare } from "@/components/treatment/TreatmentCare";
import { TreatmentHero } from "@/components/treatment/TreatmentHero";
import { TreatmentJourney } from "@/components/treatment/TreatmentJourney";
import { TreatmentOptions } from "@/components/treatment/TreatmentOptions";
import { TreatmentOverview } from "@/components/treatment/TreatmentOverview";
import { getTreatmentBySlug } from "@/data/treatments";
import { TreatmentComparison } from "@/components/treatment/TreatmentComparison";
import { TreatmentTypes } from "@/components/treatment/TreatmentTypes";

export function TreatmentDetail() {
  const { slug } = useParams<{ slug: string }>();
  const treatment = slug ? getTreatmentBySlug(slug) : undefined;

  if (!treatment) return <Navigate to="/404" replace />;

  return (
    <>
      <TreatmentHero treatment={treatment} />
      <TreatmentOverview treatment={treatment} />
      <TreatmentOptions treatment={treatment} />
      <TreatmentTypes treatment={treatment} />
      <TreatmentComparison treatment={treatment} />
      <TreatmentJourney treatment={treatment} />
      {/* {treatment.slug !== "dental-checkup" && <BeforeAfter treatment={treatment} />} */}
      <TreatmentCare treatment={treatment} />
      <RelatedTreatments slug={treatment.slug} />
      <FAQ
        items={treatment.faqs}
        eyebrow="FAQ"
        title={`Questions about ${treatment.name.toLowerCase()}.`}
        bg="bg-white py-24"
      />
      <FinalCTA />
    </>
  );
}
