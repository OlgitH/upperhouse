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
          <p className="mt-6 flex flex-wrap gap-x-5 gap-y-1 text-sm text-brand-200">
            <Link href="/terms" className="underline underline-offset-2 hover:text-white">{site.footerTermsLabel}</Link>
            {downloads.length > 0 && <Link href="/downloads" className="underline underline-offset-2 hover:text-white">{site.footerDownloadsLabel}</Link>}
          </p>
        </div>
        {/* "Managed by" lines up with the top of the logo; "Email" below lines up with the first line of the address (logo h-12 + mt-6 = 4.5rem) */}
        <div>
          {site.footerManagedBy ? (
            <div className="mb-5">
              {site.footerOwnerLabel && <p className="text-xs font-bold uppercase tracking-[0.24em] text-accent">{site.footerOwnerLabel}</p>}
              <p className="mt-1 font-display text-lg font-semibold">{site.footerManagedBy}</p>
            </div>
          ) : <div className="hidden md:block md:h-[4.5rem]" />}
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-accent">{site.footerEmailLabel}</p>
          <p className="mt-1"><a href={`mailto:${site.email}`} className="whitespace-nowrap font-display text-lg font-semibold hover:bg-accent hover:text-white">{site.email}</a></p>
          <p className="mt-5 text-xs font-bold uppercase tracking-[0.24em] text-accent">{site.footerPhoneLabel}</p>
          <p className="mt-1"><a href={telHref(site.phone)} className="font-display text-lg font-semibold hover:bg-accent hover:text-white">{site.phone}</a></p>
          <p className="mt-6 text-sm text-brand-200">{site.footerNote}</p>
        </div>
      </Container>
      <div className="bg-brand-800 py-5 text-xs text-brand-200">
        <Container className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center">
          <p>© {site.name.replace(" & ", " and ")}{site.copyright ? `. ${site.copyright}` : ""}</p>
          {site.footerCredit && (
            <>
              <span aria-hidden>·</span>
              <p>
                {site.footerCreditUrl ? (
                  <a href={site.footerCreditUrl} target="_blank" rel="noreferrer" className="underline underline-offset-2 hover:text-white">{site.footerCredit}</a>
                ) : (
                  site.footerCredit
                )}
              </p>
            </>
          )}
        </Container>
      </div>
    </footer>
  );
}
