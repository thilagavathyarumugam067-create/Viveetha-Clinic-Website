# Viveetha Clinic

A full multi-page dental clinic marketing site: a 12-section homepage plus a dedicated,
data-driven detail page for every treatment (breadcrumb → hero → overview → options →
step-by-step "how it's done" with photos → aftercare → why-choose-us → related
treatments → FAQ → CTA), modeled on the page structure of
[opaldentistry.com/braces-at-opal-dentistry](https://www.opaldentistry.com/braces-at-opal-dentistry/).

## Stack

React 19 + Vite + TypeScript + Tailwind CSS v4 + Motion (`motion/react`) +
shadcn-style components (Button, Accordion on Radix primitives) + lucide-react +
React Router.

## Run it

```
npm install
npm run dev       # http://localhost:5173
npm run build     # production build to dist/
npm run preview   # serve the production build locally
```

## Structure

```
src/
  components/
    layout/       Navbar, Footer, Section (the centered max-w-[1200px] wrapper
                   every section uses), ScrollManager (scroll-to-top / scroll-to-hash)
    sections/      The 12 homepage sections (Hero, ProgressSteps, AboutStats,
                   ServicesGrid, WhyChooseUs, Process, Testimonials, PhotoCTA, FAQ, FinalCTA)
    treatment/     Treatment-detail-page sections (Hero, Overview, Options,
                   Journey — the "how it's done" steps with photos —, Care, Related)
    ui/            Button, Accordion, StockImage, SectionGlow, ToothIcon
  data/
    site.ts        Brand name, phone, email, nav links — edit once, used everywhere
    treatments.ts  Full content for all 6 treatments (source of truth for both the
                   homepage service cards and each /treatments/:slug detail page)
  pages/           Home, TreatmentDetail (reads the :slug param), NotFound
  lib/             cn() helper, shared Framer Motion variants, the stat count-up hook
```

Clicking any service card (homepage "Advanced Dental Care" grid, footer "Services"
column, or "Related treatments" on another detail page) routes to
`/treatments/<slug>` — e.g. `/treatments/dental-implants` — which renders that
treatment's full journey page from `data/treatments.ts`.

## Design tokens

Colors, type scale, button system, and animation timings all come directly from the
spec provided (`--background`, `--primary` teal `#0BB8B8`, Plus Jakarta Sans
throughout, pill buttons, 4-step progress bar, animated stat counters, etc.) — see
`src/index.css` for the CSS custom properties.

**One fix worth knowing about:** the spec's base-reset rules (`a { color: inherit }`,
etc.) had to be moved inside `@layer base` in `index.css`. Written unlayered, they
silently beat every Tailwind color utility on `<a>` tags regardless of specificity —
a CSS Cascade Layers gotcha, not a Tailwind bug. If you add more global element
resets, keep them inside `@layer base` for the same reason.

## Imagery

Every photo on the site (hero, service cards, testimonials, process steps, treatment
journeys) is real photography from [Unsplash](https://unsplash.com), rendered via
`<StockImage photoId="..." alt="..." />` (`src/components/ui/stock-image.tsx`), which
hotlinks `images.unsplash.com/photo-<id>` — free for commercial and non-commercial use
under the [Unsplash License](https://unsplash.com/license), no permission or
attribution required (though Unsplash appreciates it). Deliberately **not** used:
`plus.unsplash.com` (Unsplash+ premium photos, paid license) and
`encrypted-tbn0.gstatic.com` (Google Images cache thumbnails — no known source,
license, or usage rights).

Every `photoId` used is a curated, hand-picked id — not auto-generated — living inline
next to where it's used (`Hero.tsx`, `AboutStats.tsx`, `Process.tsx`,
`Testimonials.tsx`, `PhotoCTA.tsx`, `WhyChooseUs.tsx`) or in `data/treatments.ts` for
each treatment's hero/card/journey-step photos. To swap any photo, replace its
`photoId` with another Unsplash photo's id (the string after `photo-` in that photo's
`images.unsplash.com` URL) — verify it resolves first (`curl -I
"https://images.unsplash.com/photo-<id>"`) since not every Unsplash photo page links
to a free (non-`plus.`) image.

The decorative ambient backgrounds (soft teal glow + tooth watermark) on the flat
homepage sections are unrelated to this — see `SectionGlow`
(`src/components/ui/section-glow.tsx`), pure CSS/SVG, no photos.

## Content

- **Brand:** the detailed spec's copy used a placeholder brand name throughout
  ("Dentora"); this build uses **Viveetha Clinic** everywhere instead, per your
  instruction. Phone `(800) 559-2648` and email `hello@viveethaclinic.com` are
  placeholder-pattern values from the spec — swap for real ones in `src/data/site.ts`.
- **Treatment content** (`src/data/treatments.ts`) is original writing structured
  after the Opal Dentistry braces page's information architecture (what it is → why
  you'd need it → your options → the step-by-step journey → aftercare → FAQs) — not
  copied text. Replace the specifics (pricing, durations, phrasing) with Viveetha
  Clinic's actual details before this goes live.
- **Stats** (99.5% satisfaction, 2k+ smiles, 4.9★, and the treatment-journey step
  counts/durations) are illustrative placeholders from the spec, not real figures.

## QA performed

Verified with a headless-browser pass (desktop/tablet/mobile): no console errors, no
horizontal overflow, mobile menu + submenu open/close, hero word-stagger and progress
step click both work, stat counters animate to their target values, FAQ accordion
opens/closes, and clicking a service card correctly routes to its treatment page with
a fully rendered "how it's done" journey section. All ~30 Unsplash `photoId`s were
verified to resolve (HTTP 200, non-premium) before use, and re-checked with zero
broken images / zero failed requests after wiring them in.
