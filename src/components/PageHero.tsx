import type { CSSProperties, ReactNode } from "react";
import type { Photo as PhotoT } from "@/content";
import { Photo } from "./Photo";
import { Container } from "./ui";

/** Full-bleed photograph with centred text sitting straight on it (flat light wash for legibility, no box). */
export function PageHero({
  photo, title, children, actions, mobileActions, aside, tall = true, lowered = true, heightClass = "min-h-[78vh]", introLeft = false, position, mobilePosition, mobileFit = 13,
}: {
  photo: PhotoT;
  title: ReactNode;
  children?: ReactNode;
  actions?: ReactNode;
  /** Below sm, shown instead of `actions` as a white bar flush along the bottom of the hero. */
  mobileActions?: ReactNode;
  /** Optional content to the right of the intro paragraph (the paragraph is then left-aligned). */
  aside?: ReactNode;
  tall?: boolean;
  /** Sits the title and buttons lower in the hero. */
  lowered?: boolean;
  /** Tailwind min-height class for the hero (default 78vh). */
  heightClass?: string;
  /** Left-align the intro text instead of centring it. */
  introLeft?: boolean;
  /** Where the photo sits in the frame from md up, as a CSS object-position, e.g. "50% 30%" (x y; lower y pushes the image down). */
  position?: string;
  /** Same, below md. Defaults to `position`. */
  mobilePosition?: string;
  /** Phone heading size: the screen's text width divided by this. Smaller is bigger. Set it to just over the longest line's width in ems, so lines break the same on every phone. */
  mobileFit?: number;
}) {
  return (
    <>
      <section data-hero className={`relative flex items-center justify-center text-center text-white ${heightClass} ${lowered ? "bg-sky" : ""}`}>
      <div className={lowered ? "absolute inset-x-0 bottom-0 top-[80px]" : "absolute inset-0"}>
        <Photo photo={photo} priority sizes="100vw" className="h-full w-full" position={position} mobilePosition={mobilePosition} />
      </div>
      <div aria-hidden className={`absolute inset-0 ${tall ? "bg-brand-950/15" : "bg-brand-950/35"}`} />
      <div aria-hidden className="header-fade pointer-events-none absolute inset-x-0 top-0 z-20 h-20 lg:h-24" />
      <Container className={`relative ${lowered ? "pb-16 pt-60" : "pb-20 pt-36"} ${actions ? "sm:pb-44 md:pb-28" : ""}`}>
        <h1
          style={{ "--fit": mobileFit } as CSSProperties}
          className={`font-display mx-auto max-w-5xl text-center text-balance font-bold uppercase leading-[1.15] tracking-[0em] sm:text-4xl lg:text-5xl max-sm:text-[length:calc((100vw-2rem)/var(--fit))]`}
        >
          {title}
        </h1>
        <span aria-hidden className="mt-6 block h-1 w-14 mx-auto bg-accent" />
      </Container>
      {/* Raised between sm and md so the floating "Book now" pill doesn't cover them */}
      {actions && <div className={`absolute inset-x-0 bottom-8 z-10 flex-wrap justify-center gap-3 px-4 sm:bottom-28 md:bottom-8 ${mobileActions ? "hidden sm:flex" : "flex"}`}>{actions}</div>}
      {mobileActions && <div className="absolute inset-x-0 bottom-0 z-10 flex gap-px bg-brand-100 sm:hidden">{mobileActions}</div>}
      </section>

      {/* The hero's sub text lives in its own intro section, below the image */}
      {children && (
        <section className={introLeft ? "pb-8 pt-10 sm:pb-10 sm:pt-24" : "py-10 sm:py-24"}>
          <Container className={aside ? "grid items-start gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-20" : introLeft ? "" : "text-center"}>
            <p
              className={`font-display text-balance text-lg font-bold leading-[1.6] text-brand-900 sm:text-3xl sm:leading-[1.6] ${
                aside ? "" : introLeft ? "max-w-[68rem]" : "mx-auto max-w-5xl"
              }`}
            >
              {children}
            </p>
            {aside}
          </Container>
        </section>
      )}
    </>
  );
}
