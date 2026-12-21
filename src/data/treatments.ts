export interface TreatmentOption {
  name: string;
  description: string;
  benefits: string[];
}

export interface TreatmentJourneyStep {
  phase: string;
  duration: string;
  title: string;
  points: string[];
  photoId: string;
  imageLabel: string;
}

export interface TreatmentReasonGroup {
  title: string;
  points: string[];
}

export interface TreatmentBeforeAfter {
  beforeLabel: string;
  afterLabel: string;
  beforePhotoId: string;
  beforeImageLabel: string;
  afterPhotoId: string;
  afterImageLabel: string;
  /** Optional local combined before/after image (already split into two labeled panels) that overrides the Unsplash photoIds above. */
  localImage?: string;
  localImageAlt?: string;
}

export interface TreatmentFaq {
  q: string;
  a: string;
}

export interface Treatment {
  slug: string;
  name: string;
  priceLabel: string;
  shortDescription: string;
  cardPhotoId: string;
  cardImageLabel: string;
  heroPhotoId: string;
  heroImageLabel: string;
  tagline: string;
  overviewTitle: string;
  overview: string;
  howItWorksTitle: string;
  howItWorks: string;
  reasonsTitle: string;
  reasons: TreatmentReasonGroup[];
  options?: TreatmentOption[];
  journeyTitle: string;
  journey: TreatmentJourneyStep[];
  beforeAfter: TreatmentBeforeAfter;
  careTitle: string;
  care: TreatmentReasonGroup[];
  whyChoose: { title: string; body: string }[];
  duration: string;
  pricingNote: string;
  faqs: TreatmentFaq[];
}

export const treatments: Treatment[] = [
  {
    slug: "dental-checkup",
    name: "Dental Check-Up & Consultation",
    priceLabel: "FROM $80",
    shortDescription:
      "Comprehensive examination of your teeth, gums, and jaw. Includes X-rays and a full treatment plan.",
    cardPhotoId: "1606811971618-4486d14f3f99",
    cardImageLabel: "Dentist examining patient's teeth with mirror and explorer tool, clean clinic",
    heroPhotoId: "1662837625421-5fd8ed6131a0",
    heroImageLabel: "Dentist examining a patient during a routine check-up",
    tagline: "The foundation of every healthy smile starts here.",
    overviewTitle: "What happens at a Viveetha Clinic check-up?",
    overview:
      "A dental check-up is a full-mouth review — not just a glance at your teeth. At Viveetha Clinic, every check-up combines a hands-on examination with digital imaging so nothing gets missed: early decay, gum inflammation, bite issues, or wear patterns that don't hurt yet but will if left untreated. You leave with a clear picture of where you stand and a written plan for anything that needs attention.",
    howItWorksTitle: "What does the oral exam actually involve?",
    howItWorks:
      "Your dentist checks each tooth surface with a mirror and explorer, examines your gums for signs of recession or inflammation, and screens your jaw joint and bite alignment. X-rays reveal what's happening below the gumline and between teeth — cavities, bone loss, or impacted teeth that a visual exam alone can't catch. We also perform a soft-tissue and oral cancer screening as standard.",
    reasonsTitle: "Why regular check-ups matter",
    reasons: [
      {
        title: "Catching problems while they're small",
        points: [
          "A cavity caught early is a filling; caught late or may be loss of tooth, it's a root canal",
          "Gum disease is reversible in its early stages, not once bone loss begins",
          "Small cracks and wear patterns are easy to monitor before they become fractures",
        ],
      },
      {
        title: "Protecting your overall health",
        points: [
          "Gum disease of concerned tooth is linked to heart disease and diabetes risk",
          "Oral cancer screening catches issues when treatment is most effective",
          "Untreated infection can spread beyond the tooth",
        ],
      },
    ],
    journeyTitle: "What to expect at your visit",
    journey: [
      {
        phase: "01",
        duration: "5 min",
        title: "Check-In & History Review",
        points: ["Quick update to your medical and dental history", "Discuss any concerns or symptoms you've noticed"],
        photoId: "1631217868264-e5b90bb7e133",
        imageLabel: "Reception team welcoming a patient at check-in",
      },
      {
        phase: "02",
        duration: "15 min",
        title: "X-Rays",
        points: ["Low-radiation digital imaging of your full mouth", "Images ready for review in under a minute"],
        photoId: "1600170311833-c2cf5280ce49",
        imageLabel: "X-ray scan being taken chairside",
      },
      {
        phase: "03",
        duration: "20 min",
        title: "Hands-On Examination",
        points: ["Every tooth surface checked with mirror and explorer", "Gum health and bite alignment assessed"],
        photoId: "1663755489920-5e09f66d011a",
        imageLabel: "Dentist performing a hands-on oral examination",
      },
      {
        phase: "04",
        duration: "10 min",
        title: "Your Plan, Explained",
        points: ["Findings walked through in plain language on-screen", "Written treatment plan with transparent pricing"],
        photoId: "1588776814546-1ffcf47267a5",
        imageLabel: "Dentist reviewing X-ray results with a patient",
      },
    ],
    beforeAfter: {
      beforeLabel: "Plaque buildup and stained enamel",
      afterLabel: "Clean, polished, and cavity-free",
      beforePhotoId: "1606811971618-4486d14f3f99",
      beforeImageLabel: "Teeth with visible plaque buildup and staining before cleaning",
      afterPhotoId: "1681939282781-341ac4f61996",
      afterImageLabel: "Clean, polished teeth after professional dental check-up",
    },
    careTitle: "Keeping your results between visits",
    care: [
      {
        title: "Daily habits that matter most",
        points: [
          "Brush twice daily for two minutes with fluoride toothpaste",
          "Floss once a day, with string floss or a water flosser — it reaches what a brush can't",
          "Limit sugary and acidic snacks between meals",
        ],
      },
    ],
    whyChoose: [
      { title: "No surprise bills", body: "Every recommendation comes with a price before you agree to it — nothing added after the fact." },
      { title: "Same Clinic, every time", body: "Continuity of care means someone who actually knows your dental history, not a new face each visit." },
      { title: "A specialist for everything", body: "Whatever your treatment, a dedicated specialist handles it, so you never settle for a general approach." },
    ],
    duration: "45–60 minutes",
    pricingNote: "Most insurance plans cover one to two check-ups per year at no out-of-pocket cost.",
    faqs: [
      { q: "How often should I come in for a check-up?", a: "We recommend a check-up and professional cleaning every six months." },
      { q: "Will I need X-rays every visit?", a: "Not necessarily. Most patients need a full set every 1–2 years, with smaller bitewing X-rays more frequently depending on your cavity risk." },
      { q: "Does a check-up hurt?", a: "No — a routine check-up is painless. If we find something that needs treatment, we'll always explain the options before doing anything further." },
      { q: "What if I haven't been to a dentist in years?", a: "That's exactly what check-ups are for. There's no judgment — we'll assess where things stand and build a realistic plan from there." },
    ],
  },
  {
    slug: "teeth-cleaning",
    name: "Teeth Scaling / Cleaning",
    priceLabel: "FROM $120",
    shortDescription:
      "Professional scaling and polishing to remove plaque, tartar, and surface stains for a healthier smile.",
    cardPhotoId: "1681939278218-a755fb2bf2d3",
    cardImageLabel: "Dentist cleaning a patient's teeth during a hygiene appointment",
    heroPhotoId: "1681939278218-a755fb2bf2d3",
    heroImageLabel: "Dental Dentist performing a professional cleaning",
    tagline: "What your toothbrush can't reach, we can.",
    overviewTitle: "Why professional cleaning goes further than brushing",
    overview:
      "Even a diligent brushing and flossing routine leaves behind plaque that hardens into tartar — and tartar can only be removed with professional instruments. A Viveetha Clinic cleaning combines ultrasonic scaling with hand instruments to clear buildup at and below the gumline, then polishes every surface smooth so plaque has a harder time sticking next time.",
    howItWorksTitle: "How the cleaning works",
    howItWorks:
      "An ultrasonic scaler uses gentle vibration and a water rinse to break up tartar without scraping enamel. Your dentist then hand-checks each tooth to catch anything the scaler missed, especially between teeth and along the gumline. A polish with prophy cup removes surface stains, and a fluoride treatment finishes the visit to strengthen enamel.",
    reasonsTitle: "Signs it's time for a cleaning",
    reasons: [
      {
        title: "What you might notice",
        points: [
          "Gums that bleed when you brush or floss",
          "A rough or fuzzy feeling along the gumline",
          "Bad breath that doesn't go away with brushing",
          "Visible yellow or brown buildup near the gums",
        ],
      },
    ],
    journeyTitle: "What happens during your visit",
    journey: [
      {
        phase: "01",
        duration: "5 min",
        title: "Quick Gum Assessment",
        points: ["Dentist checks gum pockets and inflammation", "Notes any areas needing extra attention"],
        photoId: "1663755489920-5e09f66d011a",
        imageLabel: "Dentist assessing gum health before cleaning",
      },
      {
        phase: "02",
        duration: "20 min",
        title: "Ultrasonic Scaling",
        points: ["Vibration and water rinse clear plaque and tartar", "Gentle on enamel, thorough at the gumline"],
        photoId: "1681939278218-a755fb2bf2d3",
        imageLabel: "Ultrasonic scaler removing tartar buildup",
      },
      {
        phase: "03",
        duration: "10 min",
        title: "Hand Scaling & Polish",
        points: ["Fine hand instruments finish tight spaces", "Polishing paste buffs away surface stains"],
        photoId: "1662837625421-5fd8ed6131a0",
        imageLabel: "Dentist polishing a patient's teeth",
      },
      {
        phase: "04",
        duration: "5 min",
        title: "Fluoride Finish",
        points: ["Fluoride varnish applied to strengthen enamel", "Home-care tips tailored to what we found"],
        photoId: "1681939282781-341ac4f61996",
        imageLabel: "Final fluoride treatment being applied after cleaning",
      },
    ],
    beforeAfter: {
      beforeLabel: "Visible plaque and tartar buildup",
      afterLabel: "Smooth, polished, refreshed smile",
      beforePhotoId: "1662837625421-5fd8ed6131a0",
      beforeImageLabel: "Tartar and plaque buildup on teeth before professional cleaning",
      afterPhotoId: "1681939278218-a755fb2bf2d3",
      afterImageLabel: "Bright, polished teeth after professional cleaning and polishing",
      localImage: "/treatments/images/TeethPolishing.png",
      localImageAlt: "Before and after comparison of stained teeth cleaned and polished to a bright, healthy finish",
    },
    careTitle: "Making the results last",
    care: [
      {
        title: "Between-visit routine",
        points: [
          "Use a soft-bristled brush at a 45° angle along the gumline",
          "Floss daily — buildup returns fastest in spots a brush skips",
          "An antimicrobial rinse can help if you're prone to plaque",
        ],
      },
    ],
    whyChoose: [
      { title: "Gentle technique", body: "Ultrasonic scaling means less scraping discomfort than old-style manual cleanings." },
      { title: "Dentists who explain, not just clean", body: "You'll know exactly which spots need more attention at home and why." },
    ],
    duration: "45 minutes",
    pricingNote: "Typically fully or partially covered under routine preventive care by most insurance plans.",
    faqs: [
      { q: "Is a professional cleaning painful?", a: "Most patients feel mild pressure or vibration, not pain. If you have sensitive gums, let your Dentist know — we can adjust technique or use a numbing gel or spray." },
     { q: "Why do I feel gaps between my teeth after a cleaning?", a: "Tartar that had built up between your teeth has been cleared away, so the natural spaces feel more open. Your teeth haven't shifted. Any extra sensitivity usually settles within a few days." },
      { q: "How is this different from scaling?", a: "A routine cleaning is preventive maintenance for healthy gums. Scaling (deep cleaning) treats early gum disease below the gumline and usually takes more time." },
      { q: "How often is a cleaning actually needed?", a: "Every six months for most people; every three to four months if you're prone to plaque buildup or have a history of gum disease." },
    ],
  },
  {
    slug: "scaling-gum-treatment",
    name: "Gum Disease Treatment",
    priceLabel: "FROM $150",
    shortDescription:
      "Diagnosis and treatment for gum disease, from early gingivitis to advanced periodontitis, to stop it spreading and protect your teeth.",
    cardPhotoId: "1653508310729-7d6d2e2fd6c9",
    cardImageLabel: "Dentist checking a patient's gum health",
    heroPhotoId: "1653508310729-7d6d2e2fd6c9",
    heroImageLabel: "Dentist checking a patient's gum health",
    tagline: "Healthy gums are the foundation everything else stands on.",
    overviewTitle: "Understanding gum disease",
    overview:
      "Gum disease is an infection of the tissue that supports your teeth, caused by plaque and tartar building up along the gumline. It starts as gingivitis, with red, swollen gums that bleed easily, and is fully reversible at this stage. Left untreated, it becomes periodontitis, where the infection reaches the bone and can cause gum recession, loose teeth and tooth loss. Early treatment stops it in its tracks.",
    howItWorksTitle: "How gum disease is treated",
    howItWorks:
      "Treatment depends on the stage. Early gingivitis often clears with a thorough professional cleaning and better home care. Established gum disease needs deep cleaning below the gumline to remove tartar and bacteria, with the root surfaces smoothed so the gums can heal and reattach. For stubborn pockets, medicated rinses or localized antibiotics may be added. Local anesthesia is used if the area is sensitive.",
    reasonsTitle: "Gum disease: signs and risk factors",
    reasons: [
      {
        title: "Signs to watch for",
        points: [
          "Gums that bleed when you brush or floss",
          "Red, swollen or tender gums",
          "Persistent bad breath or a bad taste",
          "Gums pulling away, making teeth look longer",
          "Loose or shifting teeth",
        ],
      },
      {
        title: "What raises your risk",
        points: [
          "Plaque and tartar buildup from irregular cleaning",
          "Smoking or tobacco use",
          "Diabetes",
          "Hormonal changes, such as during pregnancy",
          "A family history of gum problems",
        ],
      },
    ],
    journeyTitle: "What happens during gum disease treatment",
    journey: [
      {
        phase: "01",
        duration: "10 min",
        title: "Gum Health Assessment",
        points: ["Gum pocket depth measured around every tooth", "Stage of gum disease identified and mapped"],
        photoId: "1681939282781-341ac4f61996",
        imageLabel: "Dentist measuring gum pocket depth",
      },
      {
        phase: "02",
        duration: "5 min",
        title: "Numbing, If Needed",
        points: ["Local anesthesia applied for comfort in sensitive areas", "Numbness fades within a few hours"],
        photoId: "1663755489920-5e09f66d011a",
        imageLabel: "Dentist applying local anesthesia before gum treatment",
      },
      {
        phase: "03",
        duration: "30–45 min",
        title: "Deep Cleaning & Infection Control",
        points: [
          "Tartar and bacteria cleared from below the gumline",
          "Root surfaces smoothed so gums can reattach",
          "Medicated rinse or local antibiotic added if needed",
        ],
        photoId: "1681939278218-a755fb2bf2d3",
        imageLabel: "Dentist cleaning below the gumline to treat gum disease",
      },
      {
        phase: "04",
        duration: "2-week follow-up",
        title: "Healing Check & Maintenance Plan",
        points: ["Gums re-checked for reduced swelling and bleeding", "Maintenance schedule set to keep gum disease from returning"],
        photoId: "1631217868264-e5b90bb7e133",
        imageLabel: "Follow-up visit checking gum healing progress",
      },
    ],
    beforeAfter: {
      beforeLabel: "Swollen, bleeding gums with visible tartar",
      afterLabel: "Firm, healthy pink gums",
      beforePhotoId: "1653508310729-7d6d2e2fd6c9",
      beforeImageLabel: "Swollen and inflamed gums showing signs of gum disease before treatment",
      localImage: "/treatments/images/GummingTreatment.png",
      localImageAlt: "Before and after comparison of gums affected by gum disease treated to a firm, healthy pink finish",
      afterPhotoId: "1681939282781-341ac4f61996",
      afterImageLabel: "Healthy, firm pink gums after gum disease treatment",
    },
    careTitle: "Keeping gum disease from coming back",
    care: [
      { title: "First 48 hours", points: ["Rinse gently with warm salt water", "Avoid spicy or acidic foods if tender"] },
      {
        title: "Ongoing",
        points: [
          "Soft-bristled brush along the gumline twice daily",
          "Floss or use a water flosser once a day",
          "Maintenance cleanings every 3–4 months if recommended",
          "Quit smoking and keep blood sugar controlled if you have diabetes",
        ],
      },
    ],
    whyChoose: [
      { title: "Caught before it's serious", body: "We treat gum disease early, before it progresses to bone-affecting periodontitis." },
      { title: "Comfort-first", body: "Numbing is available for every session, because gum treatment shouldn't mean gritting your teeth." },
      { title: "A specialist for everything", body: "Your gums are treated by a dedicated gum specialist, so you never settle for a general approach." },
    ],
    duration: "45–60 minutes per session",
    pricingNote: "Often partially covered by insurance as a periodontal treatment; ask about payment plans.",
    faqs: [
      { q: "What is gum disease?", a: "It's an infection of the gums and the bone around your teeth, caused by plaque and tartar. It begins as gingivitis and can progress to periodontitis if untreated." },
      { q: "Can gum disease be reversed?", a: "Early-stage gingivitis can be fully reversed with professional treatment and good home care. Advanced periodontitis can't be reversed, but it can be stopped and controlled." },
      { q: "How do I know if I have gum disease?", a: "Bleeding when you brush or floss, red or swollen gums, bad breath that won't go away and gums pulling back are the common early signs. A quick gum check tells us for sure." },
      { q: "Will gum disease treatment hurt?", a: "Most patients feel pressure rather than pain, and numbing is available if an area is sensitive." },
      { q: "How many sessions will I need?", a: "Often one or two visits, sometimes split by side of the mouth if numbing is used. More advanced cases may need follow-up care." },
      { q: "Can gum disease cause tooth loss?", a: "Yes, if left untreated. The infection destroys the bone that holds teeth in place, which is why early treatment matters." },
    ],
  },
  {
    slug: "fillings-restoration",
    name: "Tooth-Coloured Fillings",
    priceLabel: "FROM $100",
    shortDescription:
      "Natural-looking, tooth-coloured fillings that restore the shape and function of a decayed or damaged tooth.",
    cardPhotoId: "1664529842504-5743d286ec1b",
    cardImageLabel: "Close-up of a tooth-coloured dental filling",
    heroPhotoId: "1664529845836-433c172142ca",
    heroImageLabel: "Close-up of a natural-looking tooth restoration",
    tagline: "Repair a cavity without anyone knowing it's there.",
    overviewTitle: "What makes a filling 'tooth-coloured'",
    overview:
      "Composite fillings restore a tooth damaged by decay using a resin shaded to match your natural enamel — unlike old-style metal fillings, they blend in completely and bond directly to the tooth for extra strength, without needing to remove as much healthy structure.",
    howItWorksTitle: "How the filling is placed",
    howItWorks:
      "Decay is gently removed, the tooth is cleaned and prepped, then the composite resin is applied in layers and hardened with a curing light. The filling is shaped and polished to match your bite before you leave — usually in a single visit.",
    reasonsTitle: "When a filling is recommended",
    reasons: [
      {
        title: "Common reasons",
        points: [
          "A cavity found on X-ray or during an exam",
          "A small chip or crack in a tooth",
          "Replacing an old, worn, or dark metal filling",
        ],
      },
    ],
    journeyTitle: "What happens at your appointment",
    journey: [
      {
        phase: "01",
        duration: "10 min",
        title: "Diagnosis & Numbing",
        points: ["Cavity confirmed via exam or X-ray", "Area numbed for a comfortable procedure"],
        photoId: "1606811971618-4486d14f3f99",
        imageLabel: "Dentist diagnosing a cavity before filling",
      },
      {
        phase: "02",
        duration: "10 min",
        title: "Decay Removal",
        points: ["Damaged tooth structure carefully removed", "Healthy tooth structure preserved wherever possible"],
        photoId: "1663755489920-5e09f66d011a",
        imageLabel: "Dentist removing decay before placing a filling",
      },
      {
        phase: "03",
        duration: "15 min",
        title: "Composite Application",
        points: ["Resin applied in layers, shade-matched to your tooth", "Each layer hardened with a curing light"],
        photoId: "1664529842504-5743d286ec1b",
        imageLabel: "Composite resin being applied to a tooth",
      },
      {
        phase: "04",
        duration: "10 min",
        title: "Shaping & Polish",
        points: ["Filling shaped to match your natural bite", "Polished smooth so it feels like your own tooth"],
        photoId: "1660732205495-f65510d8180e",
        imageLabel: "Dentist polishing a finished tooth-coloured filling",
      },
    ],
    beforeAfter: {
      beforeLabel: "Visible cavity or dark old filling",
      afterLabel: "Seamless, tooth-coloured repair",
      beforePhotoId: "1606811971618-4486d14f3f99",
      beforeImageLabel: "Visible cavity in a tooth before filling restoration",
      localImage: "/treatments/images/fillings-restoration.png",
      localImageAlt: "Before and after comparison of a tooth cavity restored with a seamless, tooth-coloured filling",
      afterPhotoId: "1664529842504-5743d286ec1b",
      afterImageLabel: "Tooth with natural-looking tooth-coloured filling after restoration",
    },
    careTitle: "Caring for your new filling",
    care: [
      {
        title: "First 24 hours",
        points: ["Chew on the opposite side if the area is still numb", "Mild sensitivity to hot or cold is normal for a day or two"],
      },
    ],
    whyChoose: [
      { title: "Invisible results", body: "Shade-matched composite blends with your natural teeth — no dark spots or metal showing." },
      { title: "Same-visit convenience", body: "Most fillings are completed start to finish in a single appointment." },
    ],
    duration: "30–45 minutes",
    pricingNote: "Fillings are commonly covered by dental insurance; we'll confirm your benefits beforehand.",
    faqs: [
      { q: "Will the filling match my tooth color?", a: "Yes — the composite resin is shade-matched to your natural enamel before it's applied, so it blends in seamlessly." },
      { q: "How long do composite fillings last?", a: "Typically 7–10 years or more with good oral hygiene, though it depends on the size and location of the filling." },
      { q: "Will I feel pain during the procedure?", a: "No — the area is numbed beforehand. Some mild sensitivity afterward is normal and usually fades within a few days." },
      { q: "Can an old metal filling be replaced with a tooth-coloured one?", a: "Yes, this is a common request. We'll remove the old filling and replace it with matched composite in the same visit." },
    ],
  },
  {
    slug: "root-canal",
    name: "Root Canal Treatment (RCT)",
    priceLabel: "FROM $700",
    shortDescription:
      "Pain-free treatment that removes infected pulp and saves a tooth that would otherwise need extraction.",
    cardPhotoId: "1522849696084-818b29dfe210",
    cardImageLabel: "Dental X-ray used to diagnose a root canal issue",
    heroPhotoId: "1588776814546-1ffcf47267a5",
    heroImageLabel: "Dentist reviewing X-ray results for root canal treatment",
    tagline: "Save the tooth. Stop the pain.",
    overviewTitle: "What a root canal actually does",
    overview:
      "A root canal removes infected or inflamed pulp from inside a tooth, cleans and seals the space, and saves a tooth that would otherwise need extraction. Modern technique and anesthesia make it far more comfortable than its reputation suggests — most patients compare it to getting a filling.",
    howItWorksTitle: "How the procedure works",
    howItWorks:
      "After numbing the area, a small opening is made in the tooth to access the infected pulp, which is removed and the canal cleaned and disinfected. The space is filled and sealed, and the tooth is typically capped with a crown afterward for long-term strength.",
    reasonsTitle: "Signs you may need a root canal",
    reasons: [
      {
        title: "What to watch for",
        points: [
          "Persistent or throbbing tooth pain",
          "Sensitivity to hot or cold that lingers after the trigger is gone",
          "Swelling or a pimple-like bump on the gum",
          "Noticeable darkening of the tooth",
        ],
      },
    ],
    journeyTitle: "What to expect, step by step",
    journey: [
      {
        phase: "01",
        duration: "15 min",
        title: "Diagnosis & X-Ray",
        points: ["Infection confirmed and mapped via X-ray", "Extent of damage assessed before treatment"],
        photoId: "1522849696084-818b29dfe210",
        imageLabel: "Dental X-ray showing tooth infection",
      },
      {
        phase: "02",
        duration: "10 min",
        title: "Numbing & Access",
        points: ["Tooth fully numbed for comfort", "A small opening made to reach the infected pulp"],
        photoId: "1663755489920-5e09f66d011a",
        imageLabel: "Dentist numbing a tooth before root canal treatment",
      },
      {
        phase: "03",
        duration: "45–60 min",
        title: "Cleaning & Disinfection",
        points: ["Infected pulp carefully removed", "Canal thoroughly cleaned and disinfected"],
        photoId: "1590424693420-634a0b0b782c",
        imageLabel: "Dentist using a dental instrument during root canal treatment",
      },
      {
        phase: "04",
        duration: "20 min",
        title: "Sealing & Crown Prep",
        points: ["Canal filled and sealed", "Tooth prepared for a protective crown"],
        photoId: "1588776814546-1ffcf47267a5",
        imageLabel: "Dentist reviewing final root canal results",
      },
    ],
    beforeAfter: {
      beforeLabel: "Infected tooth causing persistent pain",
      afterLabel: "Pain-free, fully restored tooth",
      beforePhotoId: "1522849696084-818b29dfe210",
      beforeImageLabel: "Infected tooth requiring root canal treatment shown on dental X-ray",
      localImage: "/treatments/images/root-canal.png",
      localImageAlt: "Before and after cross-section comparison of an infected tooth treated and sealed with root canal therapy",
      afterPhotoId: "1588776814546-1ffcf47267a5",
      afterImageLabel: "Successfully treated tooth after root canal therapy and restoration",
    },
    careTitle: "Recovering after your root canal",
    care: [
      {
        title: "What to expect",
        points: ["Some tenderness for a few days is normal", "Avoid chewing on the treated tooth until the permanent crown is placed"],
      },
    ],
    whyChoose: [
      { title: "Modern, gentler technique", body: "Today's root canals are comparable to getting a filling — far less discomfort than the reputation suggests." },
      { title: "Tooth-saving focus", body: "We prioritize keeping your natural tooth over extraction whenever possible." },
    ],
    duration: "60–90 minutes, sometimes over two visits",
    pricingNote: "Often partially covered by insurance; a protective crown afterward is billed separately.",
    faqs: [
      { q: "Does a root canal hurt?", a: "The procedure itself is done under local anesthesia, so you shouldn't feel pain. Most patients report it feels similar to getting a filling." },
      { q: "Why do I need a crown afterward?", a: "A root-canal-treated tooth can become brittle over time. A crown protects it from fracturing under normal chewing pressure." },
      { q: "How long does recovery take?", a: "Most patients return to normal activity the same day, with mild tenderness fading over a few days." },
      { q: "What happens if I skip the root canal?", a: "The infection can spread, causing more pain, swelling, and potentially requiring extraction of the tooth." },
    ],
  },
  {
    slug: "crowns-bridges",
    name: "Crowns & Bridges",
    priceLabel: "FROM $500",
    shortDescription:
      "Custom-crafted restorations that protect a damaged tooth or replace one or more missing teeth.",
    cardPhotoId: "1593022356769-11f762e25ed9",
    cardImageLabel: "Dental crown and bridge model showing tooth structure",
    heroPhotoId: "1593022356769-11f762e25ed9",
    heroImageLabel: "Dental crown and bridge model showing tooth structure",
    tagline: "Rebuild strength, or replace what's missing.",
    overviewTitle: "Crowns vs. bridges — what each one does",
    overview:
      "A crown covers and protects a single damaged tooth; a bridge replaces one or more missing teeth by anchoring a replacement to the teeth on either side of the gap. Both are custom-crafted to match your natural teeth and restore full chewing function.",
    howItWorksTitle: "How they're made and placed",
    howItWorks:
      "Your tooth (or the teeth anchoring a bridge) is prepared and a precise impression is taken. A custom crown or bridge is fabricated in a dental lab to match your bite and shade, then permanently bonded in place at a follow-up visit.",
    reasonsTitle: "When a crown or bridge helps",
    reasons: [
      {
        title: "Common reasons",
        points: [
          "A tooth weakened by a large filling or root canal",
          "A cracked or fractured tooth",
          "One or more missing teeth affecting your bite",
        ],
      },
    ],
    journeyTitle: "What to expect across your two visits",
    journey: [
      {
        phase: "01",
        duration: "45 min",
        title: "Consultation & Prep",
        points: ["Tooth (or anchor teeth) reshaped to receive the restoration", "Shade matched to your natural teeth"],
        photoId: "1606811971618-4486d14f3f99",
        imageLabel: "Dentist preparing a tooth for a crown",
      },
      {
        phase: "02",
        duration: "20 min",
        title: "Impression",
        points: ["Digital or physical impression taken for the lab", "Temporary restoration placed in the meantime"],
        photoId: "1600170311833-c2cf5280ce49",
        imageLabel: "Dentist taking a digital impression for a crown",
      },
      {
        phase: "03",
        duration: "1–2 weeks",
        title: "Custom Fabrication",
        points: ["Crown or bridge crafted to match your smile", "Fit and shade checked before your next visit"],
        photoId: "1593022356769-11f762e25ed9",
        imageLabel: "Custom crown and bridge being crafted",
      },
      {
        phase: "04",
        duration: "30 min",
        title: "Fitting & Bonding",
        points: ["Final restoration checked for fit and bite", "Permanently bonded in place"],
        photoId: "1662837625421-5fd8ed6131a0",
        imageLabel: "Dentist bonding a final crown in place",
      },
    ],
    beforeAfter: {
      beforeLabel: "Weakened tooth or gap from missing teeth",
      afterLabel: "Restored strength and a complete smile",
      beforePhotoId: "1593022356769-11f762e25ed9",
      beforeImageLabel: "Missing tooth or damaged tooth gap before crown and bridge restoration",
      afterPhotoId: "1662837625421-5fd8ed6131a0",
      afterImageLabel: "Complete smile restored with custom dental crown and bridge",
      localImage: "/treatments/images/crown-bridges.png",
      localImageAlt: "Before and after comparison of decayed teeth and a gap restored with a custom crown and bridge",
    },
    careTitle: "Keeping your restoration in top shape",
    care: [
      { title: "Daily care", points: ["Brush and floss normally around the restoration", "Avoid biting hard objects like ice or fingernails"] },
      { title: "Longevity tips", points: ["A nightguard is recommended if you grind your teeth", "Regular check-ups catch any edge wear early"] },
    ],
    whyChoose: [
      { title: "Built to last", body: "Crowns and bridges from Viveetha Clinic typically last 10–15 years with proper care." },
      { title: "Matched to disappear", body: "Shade and shape are checked against your natural teeth before anything is finalized." },
    ],
    duration: "2 visits over 1–2 weeks",
    pricingNote: "Often partially covered by insurance when medically necessary.",
    faqs: [
      { q: "How long does the process take?", a: "Two visits spaced about 1–2 weeks apart while your custom restoration is fabricated in the lab." },
      { q: "Will I be without a tooth in the meantime?", a: "No — a temporary crown or bridge is placed so you're never without a functional tooth." },
      { q: "What's the difference between a bridge and an implant?", a: "A bridge relies on the teeth next to the gap for support; an implant stands on its own. Your dentist will recommend whichever suits your case better." },
      { q: "How long do crowns and bridges last?", a: "Typically 10–15 years or more with good oral hygiene and regular check-ups." },
    ],
  },
  {
    slug: "dental-implants",
    name: "Dental Implants",
    priceLabel: "FROM $1,800",
    shortDescription:
      "Permanent, natural-looking replacements for missing teeth — surgically placed and built to last a lifetime.",
    cardPhotoId: "1593022356769-11f762e25ed9",
    cardImageLabel: "Dental implant model showing titanium post and crown structure",
    heroPhotoId: "1593022356769-11f762e25ed9",
    heroImageLabel: "Dental implant model showing titanium post and crown structure",
    tagline: "A replacement tooth that acts like your own.",
    overviewTitle: "What makes implants different from other replacements",
    overview:
      "A dental implant replaces the entire tooth — root included. A titanium post is placed in the jawbone where it fuses with bone over a few months (osseointegration), then a custom crown is attached on top. Unlike a bridge, implants don't rely on neighboring teeth for support, and unlike dentures, they don't shift or need removal.",
    howItWorksTitle: "How an implant is placed",
    howItWorks:
      "After 3D imaging maps your jawbone, the titanium post is surgically placed under local anesthesia. Over 3–6 months it fuses with the surrounding bone. Once integration is confirmed, a small connector piece (abutment) is attached, and a custom-matched crown completes the restoration — built to match your surrounding teeth in shape, size, and shade.",
    reasonsTitle: "Why patients choose implants",
    reasons: [
      {
        title: "Advantages over other options",
        points: [
          "Doesn't require grinding down healthy neighboring teeth, unlike a bridge",
          "Prevents the jawbone loss that happens under missing-tooth gaps",
          "Functions and feels like a natural tooth when eating and speaking",
          "Built to last decades with proper care",
        ],
      },
    ],
    options: [
      {
        name: "Single Tooth Implant",
        description: "One implant and crown replacing a single missing tooth.",
        benefits: ["No impact on neighboring teeth", "Matched precisely to your bite and shade"],
      },
      {
        name: "Implant-Supported Bridge",
        description: "Two or more implants anchoring a bridge that replaces several missing teeth in a row.",
        benefits: ["Fewer implants needed than one per tooth", "Stable, fixed alternative to a removable partial"],
      },
      {
        name: "All-on-4 / Full-Arch",
        description: "A full arch of replacement teeth supported by as few as four strategically placed implants.",
        benefits: ["Replaces an entire arch in a single treatment", "Fixed alternative to a full denture"],
      },
    ],
    journeyTitle: "The implant journey, start to finish",
    journey: [
      {
        phase: "01",
        duration: "1 visit",
        title: "3D Consultation & Planning",
        points: ["3D scan maps bone density and nerve position", "Implant position planned digitally before surgery"],
        photoId: "1600170311833-c2cf5280ce49",
        imageLabel: "3D jawbone scan used for implant planning",
      },
      {
        phase: "02",
        duration: "60–90 min",
        title: "Implant Placement",
        points: ["Titanium post placed under local anesthesia", "Minimal discomfort with modern surgical technique"],
        photoId: "1657470179447-0f5aa16daa91",
        imageLabel: "Surgical placement of a titanium dental implant",
      },
      {
        phase: "03",
        duration: "3–6 months",
        title: "Healing & Integration",
        points: ["Implant fuses with the jawbone (osseointegration)", "Progress checked at scheduled follow-ups"],
        photoId: "1631217868264-e5b90bb7e133",
        imageLabel: "Follow-up visit checking implant healing progress",
      },
      {
        phase: "04",
        duration: "2–3 visits",
        title: "Crown Placement",
        points: ["Custom crown matched to shade and bite", "Final fit adjusted for comfort and function"],
        photoId: "1663755489920-5e09f66d011a",
        imageLabel: "Custom crown being fitted onto the implant abutment",
      },
    ],
    beforeAfter: {
      beforeLabel: "Gap from a missing tooth",
      afterLabel: "Fully restored, natural-looking tooth",
      beforePhotoId: "1593022356769-11f762e25ed9",
      beforeImageLabel: "Visible gap from missing tooth before dental implant placement",
      afterPhotoId: "1663755489920-5e09f66d011a",
      afterImageLabel: "Naturally restored tooth with dental implant and crown",
      localImage: "/treatments/images/dental-implants.png",
      localImageAlt: "Before and after X-ray and clinical comparison of a missing tooth gap restored with a dental implant and crown",
    },
    careTitle: "Caring for your implant",
    care: [
      {
        title: "Healing phase",
        points: ["Stick to soft foods for the first few days", "Avoid smoking, which slows bone integration", "Keep the surgical site clean as instructed"],
      },
      {
        title: "Long term",
        points: ["Brush and floss around the implant like a natural tooth", "Keep up with 6-month check-ups to monitor bone health"],
      },
    ],
    whyChoose: [
      { title: "3D-planned precision", body: "Digital planning means the implant is positioned exactly where bone density and your bite call for it." },
      { title: "One team, start to finish", body: "Planning, placement, and the final crown are handled under one roof — no referral hand-offs." },
    ],
    duration: "4–8 months total, including healing",
    pricingNote: "Financing plans available; many insurance plans offer partial coverage for the crown portion.",
    faqs: [
      { q: "Does implant placement hurt?", a: "The procedure itself is done under local anesthesia, so you won't feel pain during placement. Mild soreness afterward is normal and manageable with over-the-counter pain relief." },
      { q: "How long do implants last?", a: "With good oral hygiene and regular check-ups, implants can last 25+ years — often a lifetime." },
      { q: "Am I a candidate if I've lost bone density?", a: "Often, yes — bone grafting can rebuild sufficient density before implant placement. Your 3D scan will show whether this is needed." },
      { q: "What's the difference between an implant and a bridge?", a: "A bridge relies on grinding down the teeth next to the gap for support. An implant stands on its own and doesn't affect neighboring teeth." },
    ],
  },
  {
    slug: "braces",
    name: "Braces & Teeth Alignment",
    priceLabel: "FROM $2,500",
    shortDescription:
      "Straighten crowded, gapped, or misaligned teeth with a treatment plan built around your lifestyle.",
    cardPhotoId: "1720685193964-4529228a33c1",
    cardImageLabel: "Close-up of dental braces on teeth",
    heroPhotoId: "1720685193964-4529228a33c1",
    heroImageLabel: "Close-up of dental braces on teeth",
    tagline: "A straighter smile, and a healthier bite.",
    overviewTitle: "What braces actually correct",
    overview:
      "Braces gradually move misaligned teeth into their correct position using brackets and wires — or clear aligners — correcting crowding, gaps, and bite problems that affect both appearance and long-term oral health, including how easily you can clean your teeth.",
    howItWorksTitle: "How tooth movement works",
    howItWorks:
      "Brackets are bonded to each tooth and connected by an archwire that applies gentle, continuous pressure. Regular adjustments every 4–8 weeks keep teeth moving on schedule throughout treatment, guided by your original digital scans.",
    reasonsTitle: "Why patients choose orthodontic treatment",
    reasons: [
      {
        title: "Common reasons",
        points: [
          "Crowded or overlapping teeth",
          "Gaps between teeth",
          "Overbite, underbite, or crossbite",
          "Difficulty cleaning hard-to-reach, crowded areas",
        ],
      },
    ],
    options: [
      {
        name: "Traditional Metal Braces",
        description: "Durable stainless steel brackets and wires.",
        benefits: ["Most affordable option", "Effective for complex cases"],
      },
      {
        name: "Ceramic Braces",
        description: "Tooth-coloured brackets that blend in with your teeth.",
        benefits: ["Far less noticeable than metal", "Equally effective as traditional braces"],
      },
      {
        name: "Clear Aligners",
        description: "Removable, custom-fitted plastic trays.",
        benefits: ["Virtually invisible", "Removable for eating and cleaning"],
      },
    ],
    journeyTitle: "The braces journey, step by step",
    journey: [
      {
        phase: "01",
        duration: "1 visit",
        title: "Consultation & Scans",
        points: ["Digital scans and X-rays map your bite", "Treatment goals discussed"],
        photoId: "1600170311833-c2cf5280ce49",
        imageLabel: "Digital scan used to plan orthodontic treatment",
      },
      {
        phase: "02",
        duration: "1 visit",
        title: "Treatment Planning",
        points: ["A custom plan and timeline is built", "Costs and options reviewed together"],
        photoId: "1631217868264-e5b90bb7e133",
        imageLabel: "Orthodontist explaining a treatment plan to a patient",
      },
      {
        phase: "03",
        duration: "1–2 hours",
        title: "Placement / Fitting",
        points: ["Brackets bonded, or first aligner set fitted", "Care instructions provided"],
        photoId: "1720685193964-4529228a33c1",
        imageLabel: "Orthodontic brackets being placed on teeth",
      },
      {
        phase: "04",
        duration: "Every 4–8 weeks",
        title: "Ongoing Adjustments",
        points: ["Wires tightened or new aligners issued", "Progress tracked against your original plan"],
        photoId: "1656514894252-fb336a3ad6a6",
        imageLabel: "Orthodontic adjustment visit",
      },
    ],
    beforeAfter: {
      beforeLabel: "Crowded, gapped, or misaligned teeth",
      afterLabel: "Straight, evenly aligned smile",
      beforePhotoId: "1720685193964-4529228a33c1",
      beforeImageLabel: "Crowded and misaligned teeth before orthodontic braces treatment",
      afterPhotoId: "1656514894252-fb336a3ad6a6",
      afterImageLabel: "Straight, beautifully aligned teeth after braces treatment complete",
      localImage: "/treatments/images/braces.png",
      localImageAlt: "Before and after comparison of teeth with metal braces straightened into an aligned smile",
    },
    careTitle: "Living with braces or aligners",
    care: [
      { title: "Daily care with braces", points: ["Specialized brushing around brackets and wires", "Avoid hard, sticky, or chewy foods"] },
      { title: "With clear aligners", points: ["Wear 20–22 hours a day for results to stay on track", "Clean trays daily"] },
    ],
    whyChoose: [
      { title: "Options for every lifestyle", body: "From traditional metal to virtually invisible aligners, we fit the treatment to you." },
      { title: "On-schedule monitoring", body: "Regular digital progress checks keep treatment moving as planned." },
    ],
    duration: "12–24 months depending on case complexity",
    pricingNote: "Complimentary consultations with transparent pricing and interest-free payment plans available.",
    faqs: [
      { q: "How long does treatment take?", a: "Most cases take 12–24 months depending on complexity, your age, and how consistently you follow instructions." },
      { q: "Do braces hurt?", a: "You'll feel some pressure for 2–3 days after placement or an adjustment. This is manageable with over-the-counter pain relief and soft foods." },
      { q: "Can adults get braces?", a: "Yes — a growing share of orthodontic patients are adults, often choosing ceramic braces or clear aligners for a more discreet option." },
      { q: "Will I need a retainer afterward?", a: "Yes, retainers are essential to keep your teeth from shifting back. We'll build a custom retention plan for you." },
    ],
  },
  {
    slug: "cosmetic-dentistry",
    name: "Cosmetic Dentistry & Smile Designing",
    priceLabel: "FROM $650",
    shortDescription:
      "A personalized combination of whitening, veneers, and bonding, designed and previewed before treatment begins.",
    cardPhotoId: "1489278353717-f64c6ee8a4d2",
    cardImageLabel: "Close-up of a woman's designed, symmetrical smile",
    heroPhotoId: "1617812191081-2a24e3f30e45",
    heroImageLabel: "Woman with a confidently designed smile",
    tagline: "Design the smile you've been picturing.",
    overviewTitle: "What smile design actually involves",
    overview:
      "Smile design combines whitening, veneers, contouring, and bonding into one personalized plan built around your face and goals — not a one-size-fits-all template. We map the changes digitally before any treatment begins, so you know what to expect before we touch a single tooth.",
    howItWorksTitle: "How your smile is designed",
    howItWorks:
      "After discussing your goals, we take photos and digital scans to design a preview of your new smile. Once you approve the design, treatment — veneers, bonding, whitening, or a combination — is carried out to match it precisely.",
    reasonsTitle: "What smile design can address",
    reasons: [
      {
        title: "Common concerns",
        points: [
          "Chipped, worn, or uneven teeth",
          "Gaps or minor misalignment",
          "Discoloration whitening alone can't fix",
          "Wanting a more symmetrical, balanced smile",
        ],
      },
    ],
    options: [
      {
        name: "Porcelain Veneers",
        description: "Thin, custom shells bonded to the front of your teeth.",
        benefits: ["Natural, light-reflecting finish", "Stain-resistant surface"],
      },
      {
        name: "Dental Bonding",
        description: "Tooth-coloured resin sculpted directly onto the tooth.",
        benefits: ["Minimally invasive", "Completed in a single visit"],
      },
    ],
    journeyTitle: "From consultation to reveal",
    journey: [
      {
        phase: "01",
        duration: "45 min",
        title: "Smile Consultation",
        points: ["Your goals discussed in detail", "Photos and digital scans taken"],
        photoId: "1489278353717-f64c6ee8a4d2",
        imageLabel: "Dentist consulting with a patient about smile design",
      },
      {
        phase: "02",
        duration: "1 visit",
        title: "Digital Smile Preview",
        points: ["Your new smile designed and previewed digitally", "Adjustments made until you approve the design"],
        photoId: "1600170311833-c2cf5280ce49",
        imageLabel: "Digital smile design preview on a tablet",
      },
      {
        phase: "03",
        duration: "1–2 visits",
        title: "Treatment",
        points: ["Veneers, bonding, or whitening carried out to match the design", "Fit and shade checked throughout"],
        photoId: "1654373535457-383a0a4d00f9",
        imageLabel: "Cosmetic dental treatment being carried out",
      },
      {
        phase: "04",
        duration: "30 min",
        title: "Reveal & Fine-Tuning",
        points: ["Final result compared to the approved preview", "Polished and adjusted for a perfect fit"],
        photoId: "1567516364473-233c4b6fcfbe",
        imageLabel: "Patient's finished, designed smile revealed",
      },
    ],
    beforeAfter: {
      beforeLabel: "Uneven, worn, or discolored smile",
      afterLabel: "Balanced, brightened, camera-ready smile",
      beforePhotoId: "1489278353717-f64c6ee8a4d2",
      beforeImageLabel: "Uneven and stained teeth before cosmetic smile design treatment",
      afterPhotoId: "1617812191081-2a24e3f30e45",
      afterImageLabel: "Beautifully designed, bright smile after cosmetic dental treatment",
      localImage: "/treatments/images/cosmetic-dentistry.png",
      localImageAlt: "Before and after comparison of a discolored smile transformed into a bright, balanced smile design",
    },
    careTitle: "Keeping your designed smile looking its best",
    care: [
      { title: "Daily care", points: ["Avoid biting hard objects like ice or fingernails", "Routine check-ups catch any wear early"] },
    ],
    whyChoose: [
      { title: "You approve the design first", body: "See your new smile before we touch a single tooth." },
      { title: "Combined-treatment expertise", body: "Whitening, veneers, and bonding planned together, not as disconnected add-ons." },
    ],
    duration: "1–3 visits depending on the plan",
    pricingNote: "Pricing depends on which treatments are combined; a consultation gives you a full quote.",
    faqs: [
      { q: "Will I see my new smile before treatment starts?", a: "Yes — we design and preview your smile digitally, and treatment only proceeds once you've approved it." },
      { q: "How long does smile design take?", a: "Anywhere from one visit for bonding to a few weeks for custom veneers, depending on what's included in your plan." },
      { q: "Is smile design permanent?", a: "Veneers and bonding are long-lasting (10+ years with veneers) but may need occasional touch-ups over time." },
      { q: "Can smile design fix crooked teeth without braces?", a: "For minor misalignment, veneers or bonding can visually correct the shape. More significant crowding is better addressed with braces or aligners first." },
    ],
  },
  {
    slug: "tooth-extraction",
    name: "Tooth Extraction",
    priceLabel: "FROM $150",
    shortDescription:
      "Safe, comfortable removal of a tooth that's too damaged or crowded to save, with clear aftercare support.",
    cardPhotoId: "1660732205495-f65510d8180e",
    cardImageLabel: "Close-up of a dental examination before extraction",
    heroPhotoId: "1670250492416-570b5b7343b1",
    heroImageLabel: "Dentist examining a patient's mouth before extraction",
    tagline: "When a tooth can't be saved, removal is done gently and safely.",
    overviewTitle: "When extraction is the right call",
    overview:
      "Extraction is recommended when a tooth is too damaged, decayed, or crowded to save. We prioritize keeping natural teeth whenever possible, but when removal is the right call, it's done with a focus on comfort and a smooth recovery.",
    howItWorksTitle: "How the extraction works",
    howItWorks:
      "The area is fully numbed before we gently loosen and remove the tooth. Straightforward extractions take just minutes; more complex cases, like impacted teeth, may involve a small surgical procedure, still done comfortably under local anesthesia.",
    reasonsTitle: "Common reasons for extraction",
    reasons: [
      {
        title: "Why a tooth might need to come out",
        points: [
          "Severe decay or fracture beyond repair",
          "Advanced gum disease affecting the tooth's support",
          "Overcrowding, often before braces",
          "An impacted tooth",
        ],
      },
    ],
    journeyTitle: "What happens at your visit",
    journey: [
      {
        phase: "01",
        duration: "15 min",
        title: "Exam & X-Ray",
        points: ["Tooth and surrounding bone assessed", "Extraction approach planned"],
        photoId: "1606811971618-4486d14f3f99",
        imageLabel: "Dentist examining a tooth before extraction",
      },
      {
        phase: "02",
        duration: "10 min",
        title: "Numbing",
        points: ["Local anesthesia ensures a pain-free procedure", "Comfort checked before proceeding"],
        photoId: "1663755489920-5e09f66d011a",
        imageLabel: "Dentist applying anesthesia before extraction",
      },
      {
        phase: "03",
        duration: "10–30 min",
        title: "Extraction",
        points: ["Tooth gently loosened and removed", "Site checked and cleaned"],
        photoId: "1657470179447-0f5aa16daa91",
        imageLabel: "Dentist performing a tooth extraction",
      },
      {
        phase: "04",
        duration: "10 min",
        title: "Aftercare Guidance",
        points: ["Bleeding control demonstrated", "Written healing instructions provided"],
        photoId: "1631217868264-e5b90bb7e133",
        imageLabel: "Dentist explaining aftercare following extraction",
      },
    ],
    beforeAfter: {
      beforeLabel: "Damaged or severely decayed tooth",
      afterLabel: "Clean healing site, pain resolved",
      beforePhotoId: "1660732205495-f65510d8180e",
      beforeImageLabel: "Severely damaged tooth requiring extraction before removal",
      afterPhotoId: "1631217868264-e5b90bb7e133",
      afterImageLabel: "Clean, healing extraction site after tooth removal",
      localImage: "/treatments/images/tooth-extraction.png",
      localImageAlt: "Before and after comparison of a tooth being extracted and the clean, healing extraction site",
    },
    careTitle: "Healing after an extraction",
    care: [
      { title: "First 24 hours", points: ["Bite on gauze to control bleeding as directed", "Avoid rinsing, spitting, or using a straw", "Stick to soft, cool foods"] },
      { title: "Following days", points: ["Gentle salt-water rinses after 24 hours", "Avoid smoking while healing"] },
    ],
    whyChoose: [
      { title: "Comfort-focused", body: "Numbing and a gentle technique mean most patients feel far less than they expect." },
      { title: "Clear aftercare support", body: "You'll leave with written instructions and know exactly who to call with questions." },
    ],
    duration: "20–40 minutes",
    pricingNote: "Simple extractions are typically covered by insurance; surgical extractions vary.",
    faqs: [
      { q: "Will the extraction hurt?", a: "No — the area is fully numbed beforehand. You may feel pressure, but not pain, during the procedure." },
      { q: "How long is recovery?", a: "Most patients feel back to normal within 2–3 days; a full extraction site typically heals within 1–2 weeks." },
      { q: "Do I need to replace the tooth afterward?", a: "It depends on the tooth's location and your bite — we'll discuss options like an implant or bridge if replacement is recommended." },
      { q: "What if I'm still in pain after a few days?", a: "Some discomfort is normal, but worsening pain, swelling, or fever should be reported to us right away." },
    ],
  },
  {
    slug: "kids-dentistry",
    name: "Kids Dentistry",
    priceLabel: "FROM $70",
    shortDescription:
      "Gentle, paced dental care for children, from their first tooth through their teenage years.",
    cardPhotoId: "1758205307836-0829c799890b",
    cardImageLabel: "Dentist examining a young child's teeth",
    heroPhotoId: "1631051103633-24959376b92d",
    heroImageLabel: "Young patient comfortable in the dental chair",
    tagline: "Making dental visits something kids don't dread.",
    overviewTitle: "What makes a visit 'kid-friendly'",
    overview:
      "Pediatric visits are paced and explained for a child's comfort, from their very first tooth through their teenage years. We focus on building positive associations with the dentist early, alongside monitoring growth and development.",
    howItWorksTitle: "How we adapt care for children",
    howItWorks:
      "Every visit is adapted to the child's age and comfort level — gentle language, a slower pace, and plenty of encouragement. We check for decay, monitor how permanent teeth are coming in, and offer preventive treatments like sealants and fluoride.",
    reasonsTitle: "Why pediatric-focused care matters",
    reasons: [
      {
        title: "The case for early, gentle care",
        points: [
          "Children's teeth and jaws are still developing",
          "Early cavities can affect the permanent teeth underneath",
          "Building comfort with the dentist early prevents anxiety later",
        ],
      },
    ],
    options: [
      {
        name: "Routine Check-Up & Clean",
        description: "A gentle exam and cleaning for regular visits.",
        benefits: ["Monitors growth and development", "Catches issues early"],
      },
      {
        name: "Sealants & Fluoride",
        description: "Protective treatments for cavity-prone back teeth.",
        benefits: ["Reduces cavity risk significantly", "Quick, painless application"],
      },
    ],
    journeyTitle: "What a visit looks like",
    journey: [
      {
        phase: "01",
        duration: "5 min",
        title: "Friendly Welcome",
        points: ["Child and parent shown around the clinic", "Questions answered before anything starts"],
        photoId: "1758205307836-0829c799890b",
        imageLabel: "Dentist welcoming a young patient",
      },
      {
        phase: "02",
        duration: "15 min",
        title: "Gentle Exam",
        points: ["Teeth and gums checked at the child's pace", "Growth and development monitored"],
        photoId: "1631051103633-24959376b92d",
        imageLabel: "Gentle dental exam for a child",
      },
      {
        phase: "03",
        duration: "15 min",
        title: "Cleaning & Prevention",
        points: ["Gentle polish and clean", "Sealants or fluoride applied if recommended"],
        photoId: "1565090568947-7293970ba471",
        imageLabel: "Preventive dental treatment for a child",
      },
      {
        phase: "04",
        duration: "5 min",
        title: "Parent Walkthrough",
        points: ["Findings and home-care tips shared with parents", "Next visit scheduled"],
        photoId: "1631217868264-e5b90bb7e133",
        imageLabel: "Dentist discussing findings with a parent",
      },
    ],
    beforeAfter: {
      beforeLabel: "First visit nerves",
      afterLabel: "A confident, comfortable smile at every check-up",
      beforePhotoId: "1758205307836-0829c799890b",
      beforeImageLabel: "Child's first dental visit before pediatric examination",
      afterPhotoId: "1631051103633-24959376b92d",
      afterImageLabel: "Happy, healthy child smiling after positive dental experience",
      localImage: "/treatments/images/kids-dentistry.png",
      localImageAlt: "Before and after comparison of a child's dental exam showing a decayed tooth and a healthy, cavity-free smile",
    },
    careTitle: "Helping at home",
    care: [
      { title: "Daily habits", points: ["Supervise brushing until around age 7–8", "Limit sugary snacks and drinks between meals", "Keep to a 6-month check-up schedule"] },
    ],
    whyChoose: [
      { title: "Patient, kid-first approach", body: "Our team is experienced in making young patients feel safe and in control." },
      { title: "Growth monitored closely", body: "We track how permanent teeth are coming in so issues are caught early." },
    ],
    duration: "30–45 minutes",
    pricingNote: "Many insurance plans cover pediatric check-ups in full.",
    faqs: [
      { q: "When should my child's first dental visit be?", a: "By their first birthday, or within six months of their first tooth appearing — whichever comes first." },
      { q: "My child is anxious about the dentist. Can you help?", a: "Yes, this is common. We pace visits to your child's comfort level and never rush or force treatment." },
      { q: "Are dental X-rays safe for children?", a: "Yes — we use low-radiation X-rays and only when genuinely needed to check development." },
      { q: "What are sealants and does my child need them?", a: "Sealants are a thin protective coating on back teeth that significantly reduce cavity risk. We'll recommend them if your child's molars are prone to trapping food." },
    ],
  },
  {
    slug: "dentures",
    name: "Dentures / Replacement Teeth",
    priceLabel: "FROM $900",
    shortDescription:
      "Custom, removable replacement teeth that restore your ability to chew, speak, and smile with confidence.",
    cardPhotoId: "1562330743-fbc6ef07ca78",
    cardImageLabel: "Denture model on a display rack",
    heroPhotoId: "1562330743-fbc6ef07ca78",
    heroImageLabel: "Denture model on a display rack",
    tagline: "A full, confident smile — and the ability to eat and speak comfortably again.",
    overviewTitle: "Complete vs. partial dentures",
    overview:
      "Dentures replace some or all of your natural teeth with a custom, removable appliance, restoring your ability to chew, speak clearly, and smile with confidence. Complete dentures replace a full arch; partial dentures fill in gaps around remaining natural teeth.",
    howItWorksTitle: "How dentures are made",
    howItWorks:
      "Impressions and bite measurements are taken to design dentures that fit your mouth precisely. After a trial fitting to check comfort, shade, and fit, your final dentures are crafted and adjusted until they feel right.",
    reasonsTitle: "When dentures are the right fit",
    reasons: [
      {
        title: "Common reasons",
        points: [
          "Missing most or all teeth in an arch",
          "Remaining teeth too weak to support a bridge",
          "Wanting a removable, lower-cost alternative to implants",
        ],
      },
    ],
    options: [
      {
        name: "Complete Dentures",
        description: "A full replacement set for an entire arch.",
        benefits: ["Restores full function and appearance", "Custom-shaded to look natural"],
      },
      {
        name: "Partial Dentures",
        description: "Fills gaps while working around your remaining natural teeth.",
        benefits: ["Preserves healthy remaining teeth", "Removable for easy cleaning"],
      },
    ],
    journeyTitle: "From impression to final fit",
    journey: [
      {
        phase: "01",
        duration: "45 min",
        title: "Consultation & Impressions",
        points: ["Mouth measured and impressions taken", "Denture type discussed"],
        photoId: "1562330743-fbc6ef07ca78",
        imageLabel: "Dentist taking impressions for dentures",
      },
      {
        phase: "02",
        duration: "30 min",
        title: "Trial Fitting",
        points: ["A trial denture checked for fit, bite, and shade", "Adjustments made before the final version"],
        photoId: "1473232117216-c950d4ef2e14",
        imageLabel: "Trial denture fitting",
      },
      {
        phase: "03",
        duration: "1–2 weeks",
        title: "Final Fabrication",
        points: ["Dentures custom-crafted to the approved trial", "Quality-checked before delivery"],
        photoId: "1593022356769-11f762e25ed9",
        imageLabel: "Custom dentures being crafted",
      },
      {
        phase: "04",
        duration: "30 min",
        title: "Fitting & Adjustment",
        points: ["Final fit checked and adjusted for comfort", "Care instructions provided"],
        photoId: "1468493858157-0da44aaf1d13",
        imageLabel: "Final denture fitting and adjustment",
      },
    ],
    beforeAfter: {
      beforeLabel: "Missing teeth affecting chewing and confidence",
      afterLabel: "Complete, natural-looking smile restored",
      beforePhotoId: "1562330743-fbc6ef07ca78",
      beforeImageLabel: "Multiple missing teeth before complete denture restoration",
      afterPhotoId: "1473232117216-c950d4ef2e14",
      afterImageLabel: "Complete smile restored with custom-fitted replacement dentures",
      localImage: "/treatments/images/dentures.png",
      localImageAlt: "Before and after comparison of missing and worn teeth restored with a complete, natural-looking denture",
    },
    careTitle: "Caring for your dentures",
    care: [
      { title: "Daily denture care", points: ["Remove and rinse after eating", "Clean with a denture brush daily, not regular toothpaste", "Soak overnight as directed"] },
    ],
    whyChoose: [
      { title: "Fit checked before it's final", body: "A trial fitting means adjustments happen before your denture is finished, not after." },
      { title: "Ongoing adjustments included", body: "Your bite and gums change over time — we're here for the follow-up fittings." },
    ],
    duration: "3–5 visits over several weeks",
    pricingNote: "Financing plans available; ask about partial coverage under your insurance.",
    faqs: [
      { q: "Will dentures look natural?", a: "Yes — shade, shape, and size are all customized to look like natural teeth and suit your face." },
      { q: "Will it be hard to eat and speak with dentures?", a: "There's a short adjustment period, typically a few weeks, as your mouth gets used to them. Starting with softer foods helps." },
      { q: "How often do dentures need to be replaced?", a: "Typically every 5–7 years, as your gums and jawbone naturally change shape over time." },
      { q: "Can I sleep in my dentures?", a: "We recommend removing them at night to let your gums rest and to soak them properly." },
    ],
  },
  {
    slug: "tooth-whitening",
    name: "Teeth Whitening",
    priceLabel: "FROM $299",
    shortDescription:
      "Professional in-office or at-home whitening to brighten your smile by up to 8 shades.",
    cardPhotoId: "1489278353717-f64c6ee8a4d2",
    cardImageLabel: "Close-up of a woman's bright, whitened smile",
    heroPhotoId: "1617812191081-2a24e3f30e45",
    heroImageLabel: "Woman smiling with bright, whitened teeth",
    tagline: "A brighter smile, on your timeline.",
    overviewTitle: "What whitening actually does",
    overview:
      "Professional whitening uses a peroxide-based gel to lift stains from within the enamel and dentin — not just polish the surface, which is all whitening toothpaste can do. Done under professional supervision, it's both faster and gentler on sensitivity than store-bought kits, because the gel strength and application time are controlled by your dentist.",
    howItWorksTitle: "How the whitening process works",
    howItWorks:
      "In-office whitening applies a high-concentration gel activated with light or heat for a dramatic result in about an hour. At-home whitening uses custom-fitted trays and a lower-concentration gel worn for a set period daily over one to two weeks — slower, but just as effective and easier to touch up later.",
    reasonsTitle: "What causes teeth to darken",
    reasons: [
      {
        title: "Common causes of staining",
        points: [
          "Coffee, tea, red wine, and dark sauces over time",
          "Tobacco use",
          "Natural yellowing of dentin with age",
          "Certain medications taken during tooth development",
        ],
      },
    ],
    options: [
      {
        name: "In-Office Whitening",
        description: "A single visit using a professional-strength gel activated for maximum, immediate brightening.",
        benefits: ["Results in about one hour", "Strongest, most controlled results", "Supervised for comfort and safety"],
      },
      {
        name: "Custom At-Home Trays",
        description: "Dentist-fitted trays with a take-home gel you apply on your own schedule over one to two weeks.",
        benefits: ["Gradual, lower-sensitivity option", "Trays are reusable for future touch-ups", "Fits around your schedule"],
      },
    ],
    journeyTitle: "What to expect, step by step",
    journey: [
      {
        phase: "01",
        duration: "10 min",
        title: "Shade Check & Prep",
        points: ["Starting shade recorded for comparison", "Gums protected with a barrier gel"],
        photoId: "1489278353717-f64c6ee8a4d2",
        imageLabel: "Dentist checking a patient's starting tooth shade",
      },
      {
        phase: "02",
        duration: "45 min",
        title: "Whitening Gel Application",
        points: ["Professional-strength gel applied in stages", "Activated with light for faster results"],
        photoId: "1654373535457-383a0a4d00f9",
        imageLabel: "Close-up of whitening gel application on teeth",
      },
      {
        phase: "03",
        duration: "5 min",
        title: "Rinse & Reveal",
        points: ["Gel rinsed away between application rounds", "New shade compared to your starting point"],
        photoId: "1567516364473-233c4b6fcfbe",
        imageLabel: "Patient's brightened smile revealed after treatment",
      },
      {
        phase: "04",
        duration: "5 min",
        title: "Take-Home Care Kit",
        points: ["Sensitivity gel and aftercare guidance provided", "Optional trays for future touch-ups"],
        photoId: "1664529845836-433c172142ca",
        imageLabel: "Close-up of a patient's maintained bright smile",
      },
    ],
    beforeAfter: {
      beforeLabel: "Naturally yellowed, stained teeth",
      afterLabel: "Brightened by several shades",
      beforePhotoId: "1489278353717-f64c6ee8a4d2",
      beforeImageLabel: "Stained and yellowed teeth before professional whitening treatment",
      afterPhotoId: "1567516364473-233c4b6fcfbe",
      afterImageLabel: "Bright, white smile after professional teeth whitening procedure",
      localImage: "/treatments/images/cosmetic-dentistry.png",
      localImageAlt: "Before and after comparison of stained teeth brightened by several shades after professional whitening",
    },
    careTitle: "Making your results last",
    care: [
      {
        title: "The first 48 hours matter most",
        points: [
          "Avoid coffee, tea, red wine, and dark sauces for two days",
          "Skip tobacco products while enamel is most porous",
          "Use a straw for dark beverages afterward",
        ],
      },
    ],
    whyChoose: [
      { title: "Sensitivity-conscious approach", body: "Gel strength and timing are calibrated to your comfort, not a one-size-fits-all protocol." },
      { title: "Touch-up trays included", body: "Custom trays mean topping up your results later doesn't mean starting from scratch." },
    ],
    duration: "60–90 minutes in-office · 1–2 weeks at-home",
    pricingNote: "Cosmetic whitening is not typically covered by insurance; ask about seasonal offers.",
    faqs: [
      { q: "How long do results last?", a: "Typically 6 months to 2 years, depending on your diet and habits. Touch-up trays make maintaining results easy." },
      { q: "Will whitening make my teeth sensitive?", a: "Some temporary sensitivity is common and usually fades within a day or two. We provide a desensitizing gel to help." },
      { q: "Does whitening work on crowns or veneers?", a: "No — whitening only affects natural enamel. If you have visible restorations, we'll discuss options so your smile stays even in color." },
      { q: "Is in-office or at-home whitening better?", a: "In-office is faster with the strongest results; at-home is more gradual and gentler on sensitivity. Many patients do both — in-office first, then touch-ups at home." },
    ],
  },
  {
    slug: "gum-disease-treatment",
    name: "Gum Disease Treatment",
    priceLabel: "FROM $200",
    shortDescription:
      "Staged treatment for gum disease, from early gingivitis to more advanced periodontal care.",
    cardPhotoId: "1664529845836-433c172142ca",
    cardImageLabel: "Close-up of gum tissue during a dental exam",
    heroPhotoId: "1681939282781-341ac4f61996",
    heroImageLabel: "Dentist examining a patient's gums",
    tagline: "Catching gum disease early protects both your smile and your health.",
    overviewTitle: "Understanding the stages of gum disease",
    overview:
      "Gum (periodontal) disease ranges from mild gingivitis to advanced periodontitis that can loosen and lose teeth. Treatment depends on severity — from a deep cleaning to more advanced periodontal therapy — and the earlier it's caught, the more reversible it is.",
    howItWorksTitle: "How treatment is determined",
    howItWorks:
      "After measuring gum pocket depth around every tooth, we determine the stage of disease present. Treatment typically starts with scaling and root planing; more advanced cases may need periodontal maintenance visits or a referral for surgical treatment.",
    reasonsTitle: "Signs of gum disease",
    reasons: [
      {
        title: "What to watch for",
        points: [
          "Red, swollen, or tender gums",
          "Bleeding when brushing or flossing",
          "Persistent bad breath",
          "Loose teeth or receding gums",
        ],
      },
    ],
    journeyTitle: "What treatment looks like",
    journey: [
      {
        phase: "01",
        duration: "20 min",
        title: "Periodontal Assessment",
        points: ["Gum pockets measured around every tooth", "Disease stage determined"],
        photoId: "1681939282781-341ac4f61996",
        imageLabel: "Periodontal assessment of a patient's gums",
      },
      {
        phase: "02",
        duration: "45 min",
        title: "Deep Cleaning",
        points: ["Tartar and bacteria cleared below the gumline", "Root surfaces smoothed"],
        photoId: "1681939278218-a755fb2bf2d3",
        imageLabel: "Deep cleaning treatment for gum disease",
      },
      {
        phase: "03",
        duration: "Varies",
        title: "Antibacterial Treatment",
        points: ["Targeted treatment for active infection, if needed", "Follow-up scheduled to monitor healing"],
        photoId: "1664529845836-433c172142ca",
        imageLabel: "Antibacterial treatment for gum infection",
      },
      {
        phase: "04",
        duration: "Ongoing",
        title: "Maintenance Plan",
        points: ["A personalized recall schedule built for you", "Pocket depths tracked over time"],
        photoId: "1631217868264-e5b90bb7e133",
        imageLabel: "Dentist discussing a gum maintenance plan",
      },
    ],
    beforeAfter: {
      beforeLabel: "Red, swollen, bleeding gums",
      afterLabel: "Calm, healthy gum tissue",
      beforePhotoId: "1664529845836-433c172142ca",
      beforeImageLabel: "Inflamed and diseased gum tissue before gum disease treatment",
      afterPhotoId: "1681939282781-341ac4f61996",
      afterImageLabel: "Healthy, pink gums after successful gum disease treatment",
      localImage: "/treatments/images/GummingTreatment.png",
      localImageAlt: "Before and after comparison of inflamed, tartar-lined gums treated to a firm, healthy pink finish",
    },
    careTitle: "Protecting your gums long-term",
    care: [
      {
        title: "Daily habits",
        points: ["More frequent cleanings (every 3–4 months) if recommended", "Consistent flossing — it's the single biggest factor", "Don't skip maintenance visits, even once symptoms improve"],
      },
    ],
    whyChoose: [
      { title: "Staged, not one-size-fits-all", body: "Treatment matches how advanced your gum disease actually is." },
      { title: "Long-term monitoring", body: "We track pocket depths over time so you can see the treatment working." },
    ],
    duration: "Varies by stage — one visit to an ongoing maintenance plan",
    pricingNote: "Periodontal treatment is commonly covered by insurance; we'll verify your benefits first.",
    faqs: [
      { q: "Can gum disease be reversed?", a: "Early-stage gingivitis is fully reversible with treatment and better home care. More advanced periodontitis can be managed and stabilized, though some effects aren't fully reversible." },
      { q: "Is gum disease treatment painful?", a: "Local anesthesia is used for deeper treatment, so discomfort during the procedure is minimal. Some tenderness afterward is normal." },
      { q: "How do I know what stage I'm at?", a: "Your periodontal assessment measures gum pocket depth at every tooth, which tells us precisely how advanced things are." },
      { q: "Is gum disease linked to other health issues?", a: "Yes — research links periodontal disease to increased risk of heart disease and complications with diabetes, which is part of why we treat it seriously." },
    ],
  },
  {
    slug: "wisdom-tooth",
    name: "Wisdom Tooth Treatment",
    priceLabel: "FROM $300",
    shortDescription:
      "Assessment and, when needed, removal of impacted or problematic wisdom teeth.",
    cardPhotoId: "1755526739866-c73f65b82f8e",
    cardImageLabel: "Dental X-ray showing wisdom tooth position",
    heroPhotoId: "1522849696084-818b29dfe210",
    heroImageLabel: "Dental X-ray used to assess a wisdom tooth",
    tagline: "Impacted, painful, or crowding your smile — we'll help you decide what's next.",
    overviewTitle: "Why wisdom teeth cause problems",
    overview:
      "Wisdom teeth (third molars) often don't have room to come in properly, leading to impaction, pain, or crowding of nearby teeth. We assess your wisdom teeth with X-rays and recommend removal only when it's genuinely needed.",
    howItWorksTitle: "How we assess and treat",
    howItWorks:
      "An X-ray or 3D scan shows the position of your wisdom teeth and whether they're impacted. If removal is recommended, the tooth is extracted under local anesthesia (or sedation for more complex cases), with clear aftercare guidance to support healing.",
    reasonsTitle: "Signs of a wisdom tooth problem",
    reasons: [
      {
        title: "What to watch for",
        points: [
          "Pain or swelling at the back of the jaw",
          "A partially erupted tooth trapping food and bacteria",
          "Crowding or pressure on neighboring teeth",
          "Difficulty opening your mouth fully",
        ],
      },
    ],
    journeyTitle: "What to expect",
    journey: [
      {
        phase: "01",
        duration: "15 min",
        title: "X-Ray Assessment",
        points: ["Position and impaction level evaluated", "Proximity to nerves checked"],
        photoId: "1755526739866-c73f65b82f8e",
        imageLabel: "X-ray assessment of a wisdom tooth",
      },
      {
        phase: "02",
        duration: "20 min",
        title: "Consultation",
        points: ["Findings explained in plain language", "Removal discussed if genuinely needed"],
        photoId: "1600170311833-c2cf5280ce49",
        imageLabel: "Dentist discussing wisdom tooth X-ray findings",
      },
      {
        phase: "03",
        duration: "30–60 min",
        title: "Removal",
        points: ["Tooth extracted under local anesthesia or sedation", "Site cleaned and closed as needed"],
        photoId: "1657470179447-0f5aa16daa91",
        imageLabel: "Wisdom tooth removal procedure",
      },
      {
        phase: "04",
        duration: "10 min",
        title: "Recovery Guidance",
        points: ["Aftercare instructions provided", "Follow-up scheduled if needed"],
        photoId: "1631217868264-e5b90bb7e133",
        imageLabel: "Dentist explaining wisdom tooth recovery guidance",
      },
    ],
    beforeAfter: {
      beforeLabel: "Impacted or painful wisdom tooth",
      afterLabel: "Resolved pain, healthy healing site",
      beforePhotoId: "1755526739866-c73f65b82f8e",
      beforeImageLabel: "Impacted wisdom tooth on dental X-ray before extraction",
      afterPhotoId: "1657470179447-0f5aa16daa91",
      afterImageLabel: "Healed extraction site after successful wisdom tooth removal",
      localImage: "/treatments/images/wisdom-tooth.png",
      localImageAlt: "Before and after comparison of an impacted wisdom tooth and the healed extraction site",
    },
    careTitle: "Recovering from wisdom tooth removal",
    care: [
      { title: "First 48 hours", points: ["Ice the outside of the jaw to reduce swelling", "Stick to soft, cool foods", "Avoid straws, smoking, and vigorous rinsing"] },
      { title: "Following days", points: ["Gentle salt-water rinses after the first day", "Rest and avoid strenuous activity for a few days"] },
    ],
    whyChoose: [
      { title: "Removal only when needed", body: "Not every wisdom tooth needs to come out — we assess before recommending anything." },
      { title: "Clear before-and-after guidance", body: "You'll know exactly what to expect and how to recover comfortably." },
    ],
    duration: "30–90 minutes depending on complexity",
    pricingNote: "Often partially covered by insurance; sedation options available for complex cases.",
    faqs: [
      { q: "Do all wisdom teeth need to be removed?", a: "No — if a wisdom tooth is healthy, properly positioned, and not causing problems, it can often be left alone and simply monitored." },
      { q: "Is wisdom tooth removal painful?", a: "The procedure is done under anesthesia so you won't feel pain during removal. Some swelling and soreness afterward is normal and manageable." },
      { q: "How long is recovery?", a: "Most people feel significantly better within 3–4 days, with full healing over one to two weeks." },
      { q: "At what age are wisdom teeth usually removed?", a: "Most commonly between ages 17–25, when roots are less developed and recovery tends to be easier — but it depends on individual assessment." },
    ],
  },
];

export function getTreatmentBySlug(slug: string) {
  return treatments.find((t) => t.slug === slug);
}

export function getRelatedTreatments(slug: string, count = 3) {
  return treatments.filter((t) => t.slug !== slug).slice(0, count);
}
