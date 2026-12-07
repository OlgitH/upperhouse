import { Logo } from "./Logo";
import { site } from "@/content";
import { Container } from "./ui";

export function Footer() {
  return (
    <footer className="bg-brand-950 text-white">
      <Container className="grid gap-12 py-10 sm:py-16 md:grid-cols-2">
        <div>
          <Logo className="h-12" />
          <address className="mt-6 not-italic leading-relaxed text-brand-200">
            {site.address.map((l) => (
              <span key={l} className="block">{l}</span>
            ))}
          </address>
        </div>
        {/* Top padding lines "Email" up with the first line of the address (logo h-16 + mt-6) */}
        <div className="md:pt-[5.5rem]">
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-accent">Email</p>
          <p className="mt-1"><a href={`mailto:${site.email}`} className="whitespace-nowrap font-display text-lg font-semibold hover:bg-accent hover:text-white">{site.email}</a></p>
          <p className="mt-5 text-xs font-bold uppercase tracking-[0.24em] text-accent">Phone</p>
          <p className="mt-1"><a href={site.phoneHref} className="font-display text-lg font-semibold hover:bg-accent hover:text-white">{site.phone}</a></p>
          <p className="mt-6 text-sm text-brand-200">Well behaved dogs welcome.</p>
        </div>
      </Container>
      <div className="bg-brand-800 py-5 text-center text-xs text-brand-200">
        © {site.name}. Craswall, Herefordshire.
      </div>
    </footer>
  );
}
