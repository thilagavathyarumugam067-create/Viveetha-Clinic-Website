import { useEffect, useRef, useState } from "react";

const EASE = (t: number) => {
  // cubic-bezier(0.25, 0.1, 0.25, 1) approximation via cubic ease-out
  return 1 - Math.pow(1 - t, 3);
};

/**
 * Counts 0 -> target once the ref'd element enters the viewport.
 * Fires exactly once (threshold 0.3), duration 1400ms.
 */
export function useCountUp<T extends HTMLElement>(target: number, duration = 1400) {
  const ref = useRef<T | null>(null);
  const [value, setValue] = useState(0);
  const hasRun = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      setValue(target);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasRun.current) {
            hasRun.current = true;
            const start = performance.now();
            function tick(now: number) {
              const progress = Math.min((now - start) / duration, 1);
              setValue(Math.round(EASE(progress) * target * 10) / 10);
              if (progress < 1) requestAnimationFrame(tick);
            }
            requestAnimationFrame(tick);
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target, duration]);

  return { ref, value };
}
