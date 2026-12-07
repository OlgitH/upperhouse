import Link from "next/link";
import { Container, Eyebrow } from "./ui";

/** Optional extras, deliberately without prices or details: guests ask us. */
export const extras = [
  "Basic local food package",
  "Gourmet local food package",
  "Local beverage package (beers & wines)",
  "Flowers",
  "Birthday cake",
];

export function OptionalExtras({ className = "", hideEyebrow = false }: { className?: string; hideEyebrow?: boolean }) {
  return (
    <section className={`bg-sand-light py-12 sm:py-20 text-ink ${className}`}>
      <Container className="grid items-start gap-10 lg:grid-cols-[1fr_1.4fr]">
        <div>
          {!hideEyebrow && <Eyebrow className="text-accent">Optional extras</Eyebrow>}
          <h2 className="font-display text-2xl font-semibold text-brand-900 sm:text-4xl">Make your stay extra special.</h2>
          <p className="mt-6 max-w-md text-[0.9375rem] sm:text-base leading-relaxed text-ink/85">
            Beyond the spa and treatments, we can arrange a few thoughtful additions for your arrival.
            Just <Link href="/contact" className="font-bold underline decoration-accent decoration-2 underline-offset-4 hover:bg-accent hover:text-white">ask us</Link> when you book.
          </p>
        </div>
        <ul className="grid gap-3 sm:grid-cols-2">
          {extras.map((x) => (
            <li key={x} className="rounded-3xl bg-white px-6 py-5 text-[0.9375rem] sm:text-lg font-semibold">{x}</li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
