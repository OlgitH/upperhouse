"use client";

import { usePathname } from "next/navigation";
import { useSyncExternalStore, type ReactNode } from "react";

/** True once the page hero has scrolled out of view (the header is then fixed and solid). */
export function usePastHero() {
  const pathname = usePathname();
  // The inline snapshot makes React re-read the page after each navigation.
  // /cottages has no hero, so it is server-rendered with the solid header.
  return useSyncExternalStore(subscribe, () => pastHero(), () => pathname === "/cottages");
}

function subscribe(cb: () => void) {
  window.addEventListener("scroll", cb, { passive: true });
  window.addEventListener("resize", cb);
  return () => {
    window.removeEventListener("scroll", cb);
    window.removeEventListener("resize", cb);
  };
}

/** True once the visible page hero has scrolled out of view (or the page has no hero). */
function pastHero() {
  const hero = [...document.querySelectorAll<HTMLElement>("[data-hero]")].find((h) => h.offsetHeight > 0);
  if (!hero) return true;
  return window.scrollY > hero.offsetTop + hero.offsetHeight;
}

/**
 * Over the hero: an absolutely positioned, transparent header that scrolls away with the page
 * (the hero draws the blue fade or solid bar behind it, depending on its photo).
 * Past the hero: solid blue, fixed to the top, sliding in.
 */
export function HeaderShell({ children }: { children: ReactNode }) {
  const past = usePastHero();

  return (
    <header
      className={`inset-x-0 top-0 z-50 text-white ${past ? "header-in fixed bg-sky/90 backdrop-blur-md" : "absolute"}`}
    >
      {children}
    </header>
  );
}
