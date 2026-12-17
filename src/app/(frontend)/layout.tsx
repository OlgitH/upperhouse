import type { Metadata } from "next";
import { Bebas_Neue, Libre_Baskerville, Montserrat } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingBookButton } from "@/components/FloatingBookButton";
import { PreviewBar } from "@/components/PreviewBar";
import { ScrollToTop } from "@/components/ScrollToTop";
import { getSettings } from "@/content";
import "./globals.css";

// Montserrat for body copy, nav, buttons and labels; Libre Baskerville for display headings (Adobe Fonts Schoolbook kit first, if loaded); Bebas Neue for the logo only.
const montserrat = Montserrat({ variable: "--font-montserrat", subsets: ["latin"] });
const baskerville = Libre_Baskerville({ variable: "--font-baskerville", subsets: ["latin"], weight: ["400", "700"], style: ["normal", "italic"] });
const logoFont = Bebas_Neue({ variable: "--font-logo", subsets: ["latin"], weight: "400" });

// Saving in the admin refreshes pages straight away; this catches anything that skips that (e.g. reordering).
export const revalidate = 300;

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSettings();
  return {
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://upperhouseandspa.co.uk"),
    title: { default: `${site.name} | ${site.titleSuffix}`, template: `%s | ${site.name}` },
    description: site.description,
  };
}

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const site = await getSettings();
  return (
    <html lang="en-GB" data-scroll-behavior="smooth" className={`${montserrat.variable} ${baskerville.variable} ${logoFont.variable}`}>
      <head>
        {/* Adobe Fonts kit: "schoolbook" is the display face */}
        <link rel="stylesheet" href="https://use.typekit.net/dwu5ljd.css" />
      </head>
      <body className="flex min-h-screen flex-col">
        <ScrollToTop />
        <PreviewBar />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingBookButton bookNow={site.bookNowLabel} checkAvailability={site.checkAvailabilityLabel} />
      </body>
    </html>
  );
}
