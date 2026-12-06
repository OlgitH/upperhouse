"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";
import { Arrow } from "./Arrow";


function subscribe(cb: () => void) {
  window.addEventListener("scroll", cb, { passive: true });
  return () => window.removeEventListener("scroll", cb);
}
const scrolledDown = () => window.scrollY > 40;

/**
 * "Book now", fixed to the page on every page except Cottages.
 * Desktop/tablet: a white pill at the bottom-right.
 * Mobile: hidden at the very top of the page (the hero has its own links); as soon as you start scrolling it appears as a full-width white band along the bottom of the screen.
 */
export function FloatingBookButton() {
  const pathname = usePathname();
  const past = useSyncExternalStore(subscribe, scrolledDown, () => false);
  if (pathname === "/cottages") return null;
  return (
    <Link
      href="/cottages"
      className={`group fixed z-40 inline-flex items-center gap-3 font-display text-xl font-bold underline decoration-transparent decoration-2 underline-offset-[8px] transition-colors hover:decoration-accent sm:inset-x-auto sm:bottom-8 sm:right-8 sm:rounded-full sm:bg-white sm:px-5 sm:py-3 sm:text-brand-900 ${
        past ? "inset-x-0 bottom-0 justify-center bg-white py-4 text-brand-900" : "max-sm:hidden"
      }`}
    >
      Book now
      <Arrow className="text-accent transition-transform group-hover:translate-x-1" />
    </Link>
  );
}
