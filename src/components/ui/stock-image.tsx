import { cn } from "@/lib/utils";

interface StockImageProps {
  /** Unsplash photo id, e.g. "1606811971618-4486d14f3f99" (the part after "photo-" in images.unsplash.com/photo-<id>). */
  photoId: string;
  alt: string;
  className?: string;
  /** Requested source width in px; Unsplash's imgix backend resizes/compresses server-side. */
  width?: number;
  /** Only set for the page's above-the-fold LCP image. */
  priority?: boolean;
  sizes?: string;
}

/**
 * Real, freely-licensed photography from Unsplash (Unsplash License — free for
 * commercial and non-commercial use, no permission required). Renders as a
 * normal <img> filling its parent; wrap in a sized/positioned container.
 */
export function StockImage({ photoId, alt, className, width = 1200, priority = false, sizes }: StockImageProps) {
  const src = `https://images.unsplash.com/photo-${photoId}?w=${width}&q=80&auto=format&fit=crop`;
  const srcSet = [480, 768, 1200, 1600]
    .map((w) => `https://images.unsplash.com/photo-${photoId}?w=${w}&q=80&auto=format&fit=crop ${w}w`)
    .join(", ");

  return (
    <img
      src={src}
      srcSet={srcSet}
      sizes={sizes ?? "(min-width: 1024px) 50vw, 100vw"}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      className={cn("block h-full w-full object-cover object-center", className)}
    />
  );
}
