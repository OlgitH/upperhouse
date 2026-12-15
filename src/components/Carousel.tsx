"use client";

import { useRef, useState } from "react";
import type { Photo as PhotoT } from "@/content";
import { Photo } from "./Photo";

/** Swipeable photo carousel (scroll-snap, so touch and trackpad just work), with arrows and dots. */
export function Carousel({ photos, sizes = "(min-width:1024px) 40vw, 100vw", className = "" }: { photos: PhotoT[]; sizes?: string; className?: string }) {
  const track = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);
  const many = photos.length > 1;

  const go = (i: number) => {
    const el = track.current;
    if (!el) return;
    const next = (i + photos.length) % photos.length;
    el.scrollTo({ left: next * el.clientWidth, behavior: "smooth" });
  };

  const arrow = "absolute top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-brand-900 shadow transition-colors hover:bg-accent hover:text-white focus-visible:bg-accent focus-visible:text-white";

  return (
    <div className={`relative ${className}`} role="group" aria-roledescription="carousel" aria-label="Photos">
      <ul
        ref={track}
        onScroll={(e) => {
          const el = e.currentTarget;
          setIndex(Math.round(el.scrollLeft / el.clientWidth));
        }}
        className="flex snap-x snap-mandatory overflow-x-auto overflow-y-hidden rounded-3xl [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {photos.map((p, i) => (
          <li key={`${p.src}-${i}`} className="w-full shrink-0 snap-center" aria-roledescription="slide" aria-label={`${i + 1} of ${photos.length}`}>
            <Photo photo={p} sizes={sizes} priority={i === 0} className="aspect-[4/3] w-full" />
          </li>
        ))}
      </ul>
      {many && (
        <>
          <button type="button" aria-label="Previous photo" onClick={() => go(index - 1)} className={`${arrow} left-3`}>
            <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M15 5l-7 7 7 7" /></svg>
          </button>
          <button type="button" aria-label="Next photo" onClick={() => go(index + 1)} className={`${arrow} right-3`}>
            <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 5l7 7-7 7" /></svg>
          </button>
          <div className="absolute inset-x-0 bottom-3 z-10 flex justify-center gap-2">
            {photos.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Show photo ${i + 1}`}
                aria-current={i === index}
                onClick={() => go(i)}
                className={`h-2.5 w-2.5 rounded-full border border-white transition-colors ${i === index ? "bg-white" : "bg-white/30"}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
