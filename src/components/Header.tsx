import { Logo } from "./Logo";
import Link from "next/link";
import { getCottages, getSettings, photo } from "@/content";
import { HeaderShell } from "./HeaderShell";
import { MobileMenu } from "./MobileMenu";
import { NavDropdown } from "./NavDropdown";
import { Container, navLinkCls } from "./ui";

type Item = { label: string; href: string; children?: { label: string; href: string; note: string; photo: ReturnType<typeof photo> }[] };

function DesktopLinks({ items, align }: { items: Item[]; align: "end" | "start" }) {
  return (
    <nav aria-label={align === "end" ? "Main" : "More"} className="hidden lg:block lg:h-14">
      <ul className={`flex h-full items-stretch ${align === "end" ? "justify-end" : "justify-start"}`}>
        {items.map((item) =>
          item.children ? (
            <NavDropdown key={item.href} label={item.label} items={item.children} />
          ) : (
            <li key={item.href} className="group flex">
              <Link href={item.href} className={navLinkCls}>
                {item.label}
              </Link>
            </li>
          ),
        )}
      </ul>
    </nav>
  );
}

export async function Header() {
  const [site, cottages] = await Promise.all([getSettings(), getCottages()]);
  const menu = cottages.map((c) => ({ label: c.name, href: `/cottages/${c.slug}`, note: c.menuNote, photo: c.card }));
  const nav: Item[] = (site.nav ?? []).map((n) => ({ label: n.label, href: n.href, children: n.showCottages ? menu : undefined }));
  // Links either side of the centred logo.
  const half = Math.ceil(nav.length / 2);
  const left = nav.slice(0, half);
  const right = nav.slice(half);

  return (
    <HeaderShell>
      <Container className="grid h-20 grid-cols-[1fr_auto_1fr] items-center lg:h-24">
        <div className="flex h-full items-center justify-end">
          <DesktopLinks items={left} align="end" />
        </div>

        <Link href="/" aria-label={`${site.name} home`} className="flex px-6 lg:px-8 xl:px-10">
          <Logo className="h-11 lg:h-12 xl:h-14" src={site.logo ? photo(site.logo).src : undefined} />
        </Link>

        <div className="flex h-full items-center justify-end lg:justify-start">
          <DesktopLinks items={right} align="start" />

          <MobileMenu items={nav} email={site.email} emailLabel={site.menuEmailLabel} />
        </div>
      </Container>
    </HeaderShell>
  );
}
