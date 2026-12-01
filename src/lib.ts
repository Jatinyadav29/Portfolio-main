import Lenis from "lenis";

export const reducedMotion =
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** One shared smooth-scroll instance (skipped for reduced motion). */
export const lenis = reducedMotion ? null : new Lenis({ autoRaf: true });

/** Scroll to a section on the current page. "top" goes to the very top. */
export function scrollToId(id: string) {
  if (id === "top") {
    if (lenis) lenis.scrollTo(0);
    else window.scrollTo({ top: 0 });
    return;
  }
  const el = document.getElementById(id);
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { offset: -24 });
  else el.scrollIntoView();
}
