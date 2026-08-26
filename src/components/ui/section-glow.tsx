import { TOOTH_WATERMARK_PATH } from "@/lib/tooth-path";
import { cn } from "@/lib/utils";

type GlowTone = "light" | "dark" | "teal";
type GlowPosition = "top-right" | "top-left" | "bottom-right" | "center";

const POSITION_CLASSES: Record<GlowPosition, string> = {
  "top-right": "-top-32 -right-32 md:-top-40 md:-right-40",
  "top-left": "-top-32 -left-32 md:-top-40 md:-left-40",
  "bottom-right": "-bottom-32 -right-24 md:-bottom-40 md:-right-32",
  center: "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2",
};

const BLOB_TONE: Record<GlowTone, string> = {
  light: "bg-[hsl(var(--primary))]/[0.08]",
  dark: "bg-[hsl(var(--primary))]/[0.12]",
  teal: "bg-white/[0.10]",
};

const WATERMARK_FILL: Record<GlowTone, string> = {
  light: "#0BB8B8",
  dark: "#0BB8B8",
  teal: "#ffffff",
};

const WATERMARK_OPACITY: Record<GlowTone, string> = {
  light: "opacity-[0.05]",
  dark: "opacity-[0.06]",
  teal: "opacity-[0.10]",
};

interface SectionGlowProps {
  /** Matches the section's own background so the glow reads correctly against it. */
  tone?: GlowTone;
  position?: GlowPosition;
  className?: string;
}

/**
 * Ambient background decoration for otherwise-flat sections: a soft blurred
 * teal glow plus a large faint tooth watermark. Purely decorative — render inside a `relative
 * overflow-hidden` section, behind the content (z-0), content at z-10+.
 */
export function SectionGlow({ tone = "light", position = "top-right", className }: SectionGlowProps) {
  return (
    <div className={cn("pointer-events-none absolute inset-0 z-0 overflow-hidden", className)} aria-hidden="true">
      <div
        className={cn(
          "absolute h-[420px] w-[420px] rounded-full blur-[110px] md:h-[560px] md:w-[560px]",
          POSITION_CLASSES[position],
          BLOB_TONE[tone]
        )}
      />
      <svg
        className={cn("absolute -bottom-16 -left-16 h-[320px] w-[320px] rotate-[-12deg] md:h-[420px] md:w-[420px]", WATERMARK_OPACITY[tone])}
        viewBox="0 0 100 100"
        fill="none"
      >
        <path d={TOOTH_WATERMARK_PATH} fill={WATERMARK_FILL[tone]} />
      </svg>
    </div>
  );
}
