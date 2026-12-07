"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";
import { Arrow } from "./Arrow";


function subscribe(cb: () => void) {
  window.addEventListener("scroll", cb, { passive: true });
  return () => window.removeEventListener("scroll", cb);
}

/** "waiting": a page's own booking band ([data-book-band]) hasn't scrolled away yet. */
function scrollState() {
  const band = document.querySelector("[data-book-band]");
  if (band && band.getBoundingClientRect().bottom > 0) return "waiting";
  return window.scrollY > 40 ? "scrolled" : "top";
}

/**
 * "Book now", fixed to the page on every page except Cottages.
 * On a single cottage page it stays hidden until the booking band has scrolled out of view.
 * Desktop/tablet: a white pill at the bottom-right.
 * Mobile: hidden at the very top of the page (the hero has its own links); as soon as you start scrolling it appears as a full-width white band along the bottom of the screen.
 */
export function FloatingBookButton() {
  const pathname = usePathname();
  // The inline snapshot makes React re-read the page after each navigation
  const state = useSyncExternalStore(subscribe, () => scrollState(), () => (pathname.startsWith("/cottages/") ? "waiting" : "top"));
  if (pathname === "/cottages" || state === "waiting") return null;
  return (
    <Link
      href="/cottages"
      className={`group fixed z-40 inline-flex items-center gap-3 font-display text-xl font-bold underline decoration-transparent decoration-2 underline-offset-[8px] transition-colors hover:decoration-accent sm:inset-x-auto sm:bottom-8 sm:right-8 sm:rounded-full sm:bg-white sm:px-5 sm:py-3 sm:text-brand-900 ${
        state === "scrolled" ? "inset-x-0 bottom-0 justify-center bg-white py-4 text-brand-900 max-sm:shadow-[0_-4px_16px_rgba(11,26,43,0.08)]" : "max-sm:hidden"
      }`}
    >
      Book now
      <Arrow className="text-accent transition-transform group-hover:translate-x-1" />
    </Link>
  );
}
