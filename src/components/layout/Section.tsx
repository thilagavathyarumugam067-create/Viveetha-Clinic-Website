import type { ReactNode } from "react";

import { SectionGlow } from "@/components/ui/section-glow";
import { cn } from "@/lib/utils";

interface SectionProps {
  id?: string;
  className?: string;
  /** Applied to the outer <section> (background color, full-bleed styling). */
  bg?: string;
  /** Renders the ambient teal-glow + tooth-watermark background decoration behind the content. */
  glow?: boolean;
  glowTone?: "light" | "dark" | "teal";
  glowPosition?: "top-right" | "top-left" | "bottom-right" | "center";
  children: ReactNode;
}

/**
 * Every section on the site uses this: full-width outer <section> for the
 * background, with a max-w-[1200px] mx-auto inner wrapper for the content.
 * Never let content stretch full-width or sit flush to an edge.
 */
export function Section({ id, className, bg, glow, glowTone = "light", glowPosition = "top-right", children }: SectionProps) {
  return (
    <section id={id} className={cn("relative", glow && "overflow-hidden", bg)}>
      {glow && <SectionGlow tone={glowTone} position={glowPosition} />}
      <div className={cn("relative z-10 mx-auto max-w-[1200px] px-6 md:px-[60px]", className)}>{children}</div>
    </section>
  );
}
