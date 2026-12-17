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
 * The booking button fixed to the page. Desktop/tablet: a white pill at the bottom-right. Mobile: a full-width white band along the bottom.
 * Single cottage pages: "Check availability & rates", jumping to the calendar, visible straight away.
 * Elsewhere (not the Cottages page): "Book now"; on mobile it waits for the first scroll, as the hero has its own links.
 */
export function FloatingBookButton({ bookNow, checkAvailability }: { bookNow: string; checkAvailability: string }) {
  const pathname = usePathname();
  const past = useSyncExternalStore(subscribe, scrolledDown, () => false);
  if (pathname === "/cottages") return null;
  const cottage = pathname.startsWith("/cottages/");
  return (
    <Link
      // A fresh element on each page, so the glow plays again on each visit to the home page
      key={pathname}
      href={cottage ? "#book" : "/cottages"}
      // Scrolled here rather than left to the router, as in AnchorButton
      onClick={(e) => {
        const target = cottage && document.getElementById("book");
        if (!target) return;
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }}
      className={`book-glow ${pathname === "/" ? "book-glow-home" : ""} group fixed z-40 inline-flex items-center gap-3 font-display text-xl font-bold underline decoration-transparent decoration-2 underline-offset-[8px] transition-colors hover:decoration-accent sm:inset-x-auto sm:bottom-8 sm:right-8 sm:rounded-full sm:bg-white sm:px-5 sm:py-3 sm:text-brand-900 ${
        cottage || past ? "inset-x-0 bottom-0 justify-center bg-white py-4 text-brand-900" : "max-sm:hidden"
      }`}
    >
      {cottage ? checkAvailability : bookNow}
      <Arrow className="text-accent transition-transform group-hover:translate-x-1" />
    </Link>
  );
}
