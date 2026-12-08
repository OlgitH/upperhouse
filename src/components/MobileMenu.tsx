"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { Arrow } from "./Arrow";
import { NamedIcon } from "./ListIcon";

type Item = { label: string; href: string; children?: readonly { label: string; href: string }[] };

/** Burger toggle + overlay for small screens. Closes on outside tap, Escape or choosing a link. */
export function MobileMenu({ items, email, emailLabel }: { items: readonly Item[]; email: string; emailLabel: string }) {
  const ref = useRef<HTMLDetailsElement>(null);
  const close = () => ref.current?.removeAttribute("open");

  useEffect(() => {
    const onDown = (e: PointerEvent) => {
      const d = ref.current;
      if (d?.open && !d.contains(e.target as Node)) close();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <details ref={ref} className="group lg:hidden">
      <summary
        aria-label="Menu"
        className="flex h-12 w-12 cursor-pointer list-none items-center justify-center [&::-webkit-details-marker]:hidden"
      >
        {/* Two square-ended bars, the top one shorter; they grow to equal length and cross into an X */}
        <span aria-hidden className="relative block h-6 w-6">
          <span className="absolute right-0 top-[8px] h-[2px] w-[14px] bg-current transition-all duration-300 ease-out group-open:right-[1px] group-open:top-[11px] group-open:w-[22px] group-open:rotate-45 motion-reduce:transition-none" />
          <span className="absolute right-0 top-[14px] h-[2px] w-6 bg-current transition-all duration-300 ease-out group-open:right-[1px] group-open:top-[11px] group-open:w-[22px] group-open:-rotate-45 motion-reduce:transition-none" />
        </span>
      </summary>
      <nav aria-label="Mobile" className="absolute inset-x-0 top-full bg-brand-950">
        <ul className="mx-auto max-w-7xl px-4 py-4 text-center sm:px-8">
          {items.map((item) => (
            <li key={item.href}>
              <Link href={item.href} onClick={close} className="block py-3 text-lg font-medium uppercase tracking-[0.16em]">
                {item.label}
              </Link>
              {item.children && (
                <ul className="mb-2">
                  {item.children.map((c) => (
                    <li key={c.href}>
                      <Link
                        href={c.href}
                        onClick={close}
                        className="inline-flex items-center gap-2 py-2 text-lg font-medium uppercase tracking-[0.16em] text-sand"
                      >
                        {c.label}
                        <Arrow className="text-accent" />
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
          <li className="pt-3">
            <a href={`mailto:${email}`} className="inline-flex items-center gap-2 py-2 text-lg font-medium uppercase tracking-[0.16em] text-sand">
              <NamedIcon name="mail" className="h-5 w-5 text-accent" />
              {emailLabel}
            </a>
          </li>
        </ul>
      </nav>
    </details>
  );
}
