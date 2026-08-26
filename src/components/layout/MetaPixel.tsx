import { useEffect } from "react";

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    _fbq?: Window["fbq"];
  }
}

export function MetaPixel() {
  useEffect(() => {
    const pixelId = import.meta.env.VITE_META_PIXEL_ID;
    if (!pixelId || window.fbq) return;

    const fbq = Object.assign((...args: unknown[]) => {
      if (fbq.callMethod) {
        fbq.callMethod(...args);
      } else {
        fbq.queue.push(args);
      }
    }, {
      callMethod: undefined as ((...args: unknown[]) => void) | undefined,
      queue: [] as unknown[][],
      loaded: false,
      version: "",
      push: undefined as unknown,
    });
    fbq.loaded = true;
    fbq.version = "2.0";
    fbq.push = fbq;
    window.fbq = fbq;
    window._fbq = fbq;

    const script = document.createElement("script");
    script.async = true;
    script.src = "https://connect.facebook.net/en_US/fbevents.js";
    document.head.appendChild(script);
    window.fbq("init", pixelId);
    window.fbq("track", "PageView");

    return () => {
      script.remove();
    };
  }, []);

  return null;
}

export function trackLead() {
  window.fbq?.("track", "Lead");
}
