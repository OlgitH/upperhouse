"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/** Floating "Book now" button, fixed to the bottom-right on every page except where booking is already the point. */
export function FloatingBookButton() {
  const pathname = usePathname();
  if (pathname === "/cottages") return null;
  return (
    <Link
      href="/cottages"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center justify-center rounded-full bg-sand px-6 py-4 text-sm font-bold uppercase tracking-[0.14em] text-ink transition-colors hover:bg-accent hover:text-white sm:bottom-8 sm:right-8"
    >
      Book now
    </Link>
  );
}
