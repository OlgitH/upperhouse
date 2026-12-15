import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { Arrow } from "./Arrow";

/** Site call-to-action: a serif text link with a red arrow. It takes the colour of the surrounding text. */
const link = "group inline-flex items-center gap-3 not-italic font-display text-lg font-bold sm:text-2xl";

/** Half of the white bar that sits flush along the bottom of the hero on mobile. */
const heroBar =
  "flex flex-1 items-center justify-center gap-2 bg-white py-5 text-xs font-bold uppercase tracking-[0.14em] text-brand-900 transition-colors hover:bg-brand-100";

/** Small beige capitals with a red arrow, for dark panels (matches the home cottage cards). */
const sandLink = "group inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.14em] text-sand";

/** Solid dark pill. */
const dark =
  "inline-flex items-center justify-center gap-2 rounded-full not-italic bg-brand-700 px-6 py-3 text-sm font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-accent";

/** White pill, used only for the hero buttons from sm up. */
const heroPill =
  "inline-flex items-center justify-center gap-2 rounded-full not-italic bg-white px-6 py-3 text-sm font-bold uppercase tracking-[0.14em] text-brand-900 transition-colors hover:bg-accent hover:text-white";

/** Matches the floating "Book now": white pill, serif text, red arrow. */
const pill = "group inline-flex items-center gap-3 rounded-full not-italic bg-white px-4 py-2 sm:px-5 sm:py-3 font-display text-lg font-bold text-brand-900 sm:text-xl";

const classes = { link, sandLink, dark, heroBar, heroPill, pill };
type Variant = keyof typeof classes;

export const buttonClass = (variant: Variant = "link") => classes[variant];

export const ctaArrow = <Arrow className="text-accent transition-transform group-hover:translate-x-1" />;

export function ButtonLink({
  variant = "link",
  className = "",
  children,
  ...props
}: ComponentProps<typeof Link> & { variant?: Variant }) {
  return (
    <Link className={`${buttonClass(variant)} ${className}`} {...props}>
      {children}
      {(variant === "link" || variant === "sandLink" || variant === "pill") && ctaArrow}
    </Link>
  );
}

export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`mb-4 text-xs font-bold uppercase tracking-[0.28em] ${className}`}>{children}</p>
  );
}

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-7xl px-4 sm:px-8 ${className}`}>{children}</div>;
}

/** Desktop nav link styling, shared by the plain links and the dropdown trigger. */
export const navLinkBase =
  "flex h-full items-center text-center text-[13px] font-medium uppercase tracking-[0.12em] text-white xl:text-[15px] xl:tracking-[0.2em] underline decoration-transparent decoration-2 underline-offset-[10px] transition-colors hover:decoration-accent group-hover:decoration-accent focus-visible:bg-accent";
export const navLinkCls = `${navLinkBase} px-3 xl:px-5`;
