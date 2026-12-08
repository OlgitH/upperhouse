"use client";

import { useState } from "react";
import { Arrow } from "./Arrow";

/**
 * Keyless OpenStreetMap embed centred on the estate, plus links out to Google Maps and what3words.
 * The mouse wheel scrolls the page, not the map: an overlay sits over the map until it is clicked, and returns when the pointer leaves.
 */
export function LocationMap({
  className = "", title, lat, lng, what3words, googleLabel, what3wordsLabel,
}: { className?: string; title: string; lat: number; lng: number; what3words: string; googleLabel: string; what3wordsLabel: string }) {
  const [active, setActive] = useState(false);
  const d = 0.03; // roughly 3km each side
  const bbox = [lng - d, lat - d / 2, lng + d, lat + d / 2].join("%2C");
  const src = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat}%2C${lng}`;

  return (
    <div className={className}>
      <div className="relative" onMouseLeave={() => setActive(false)}>
      <iframe
        title={title}
        src={src}
        loading="lazy"
        referrerPolicy="no-referrer"
        className="block h-[380px] w-full rounded-3xl bg-brand-100 sm:h-[460px]"
      />
      {!active && <div aria-hidden className="absolute inset-0 cursor-pointer rounded-3xl" onClick={() => setActive(true)} />}
      </div>
      <p className="mt-4 flex flex-wrap gap-x-8 gap-y-2 text-sm font-semibold">
        <a
          href={`https://www.google.com/maps/search/?api=1&query=${lat},${lng}`}
          target="_blank"
          rel="noreferrer"
          className="hover:text-accent"
        >
          {googleLabel} <Arrow className="ml-1 text-accent" />
        </a>
        <a
          href={`https://what3words.com/${what3words}`}
          target="_blank"
          rel="noreferrer"
          className="hover:text-accent"
        >
          {what3wordsLabel} <Arrow className="ml-1 text-accent" />
        </a>
      </p>
    </div>
  );
}
