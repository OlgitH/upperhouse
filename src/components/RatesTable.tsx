import { fill, type Cottage } from "@/content";
import type { CottagePage } from "@/payload-types";
import { ButtonLink, Container, Eyebrow } from "./ui";

const gbp = (n: number) => `£${n.toLocaleString("en-GB")}`;

/** Rates are deliberately separate from availability: see it in its own block. */
export function RatesTable({ cottage, copy }: { cottage: Cottage; copy: CottagePage["rates"] }) {
  return (
    <section id="rates" className="bg-white py-12 sm:py-20 text-ink">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <Eyebrow className="text-accent">{copy.eyebrow}</Eyebrow>
            <h2 className="font-display text-2xl font-semibold sm:text-4xl">
              {fill(copy.heading, { name: cottage.name })}
            </h2>
            <p className="mt-6 max-w-md text-[0.9375rem] sm:text-base leading-relaxed text-ink/85">
              {fill(copy.intro, { sleeps: cottage.sleeps, extra: cottage.sleepsExtra })}
            </p>
            <ButtonLink href="/terms" variant="pill" className="mt-8 !bg-sand">Terms &amp; conditions</ButtonLink>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[460px] border-separate border-spacing-y-1 text-left">
              <thead>
                <tr className="text-xs font-bold uppercase tracking-[0.2em] text-brand-500">
                  <th className="px-5 py-3">{copy.nights}</th>
                  <th className="px-5 py-3">{copy.low}</th>
                  <th className="px-5 py-3">{copy.mid}</th>
                  <th className="px-5 py-3">{copy.high}</th>
                </tr>
              </thead>
              <tbody>
                {cottage.rates.map((r) => (
                  <tr key={r.nights} className="bg-sand-light text-lg">
                    <th className="px-5 py-5 font-display text-lg font-semibold">{r.nights}</th>
                    <td className="px-5 py-5">{gbp(r.low)}</td>
                    <td className="px-5 py-5">{gbp(r.mid)}</td>
                    <td className="bg-sand px-5 py-5 text-center font-bold tracking-[0.16em] text-ink">{gbp(r.high)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-4 text-base font-semibold text-accent">
              {copy.footnote}
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
