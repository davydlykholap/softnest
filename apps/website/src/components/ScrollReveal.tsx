"use client";

import { useEffect } from "react";

// Softly fades page blocks in as they scroll into view. Without JavaScript, or with
// "reduce motion" turned on, everything simply shows as normal.
export default function ScrollReveal({ selector }: { selector: string }) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const items = Array.from(document.querySelectorAll<HTMLElement>(selector));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const target = entry.target;
            target.classList.add("is-visible");
            observer.unobserve(target);
            // Once it has faded in, hand control back to the element's own styles (hover lifts and so on).
            window.setTimeout(() => target.classList.remove("reveal", "is-visible"), 1100);
          }
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.08 },
    );
    for (const item of items) {
      if (item.getBoundingClientRect().top < window.innerHeight * 0.9) continue;
      item.classList.add("reveal");
      observer.observe(item);
    }
    return () => observer.disconnect();
  }, [selector]);
  return null;
}
