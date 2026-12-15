import Link from "next/link";
import { Logo } from "./Logo";
import { getDownloads, getSettings, lines, photo, telHref } from "@/content";
import { Container } from "./ui";

export async function Footer() {
  const [site, downloads] = await Promise.all([getSettings(), getDownloads()]);
  return (
    <footer className="bg-brand-950 text-white">
      <Container className="grid gap-12 py-10 sm:py-16 md:grid-cols-2">
        <div>
          <Logo className="h-12" src={site.logo ? photo(site.logo).src : undefined} />
          <address className="mt-6 not-italic leading-relaxed text-brand-200">
            {lines(site.address).map((l) => (
              <span key={l} className="block">{l}</span>
            ))}
          </address>
        </div>
        {/* Top padding lines "Email" up with the first line of the address (logo h-16 + mt-6) */}
        <div className="md:pt-[5.5rem]">
          {site.footerManagedBy && <p className="mb-5 text-sm text-brand-200">{site.footerManagedBy}</p>}
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-accent">{site.footerEmailLabel}</p>
          <p className="mt-1"><a href={`mailto:${site.email}`} className="whitespace-nowrap font-display text-lg font-semibold hover:bg-accent hover:text-white">{site.email}</a></p>
          <p className="mt-5 text-xs font-bold uppercase tracking-[0.24em] text-accent">{site.footerPhoneLabel}</p>
          <p className="mt-1"><a href={telHref(site.phone)} className="font-display text-lg font-semibold hover:bg-accent hover:text-white">{site.phone}</a></p>
          <p className="mt-6 text-sm text-brand-200">{site.footerNote}</p>
          <p className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm text-brand-200">
            <Link href="/terms" className="underline underline-offset-2 hover:text-white">{site.footerTermsLabel}</Link>
            {downloads.length > 0 && <Link href="/downloads" className="underline underline-offset-2 hover:text-white">{site.footerDownloadsLabel}</Link>}
          </p>
        </div>
      </Container>
      <div className="bg-brand-800 py-5 text-center text-xs text-brand-200">
        © {site.name.replace(" & ", " and ")}. {site.copyright}
      </div>
    </footer>
  );
}
