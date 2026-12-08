/**
 * The Upper House and Spa logo, from public/brand/logo.svg, inlined so its lettering can use the
 * site's loaded fonts (an <img> can't see them). Fills use currentColor: it is white by default.
 * Size it with a height class, e.g. className="h-16". The width follows the artwork's proportions.
 */
const name = { fontFamily: "var(--font-logo), 'Bebas Neue', Impact, sans-serif", fontSize: "101.11px" };
const sub = { fontFamily: "var(--font-montserrat), 'Helvetica Neue', Arial, sans-serif", fontSize: "26.54px", fontWeight: 400 };

export function Logo({ className = "", src }: { className?: string; src?: string }) {
  // An uploaded logo replaces the built-in one.
  // eslint-disable-next-line @next/next/no-img-element
  if (src) return <img src={src} alt="" className={`w-auto ${className}`} />;
  return (
    <svg
      role="img"
      aria-label="Upper House and Spa"
      viewBox="0 0 376.13 128.09"
      fill="currentColor"
      className={`w-auto text-white ${className}`}
    >
      <text style={name} transform="translate(0 85.94)">
        <tspan x="0" y="0" letterSpacing="-.04em">UPPER</tspan>
        <tspan x="174.92" y="0" letterSpacing=".04em"> </tspan>
        <tspan x="195.24" y="0" letterSpacing="-.04em">HOUSE</tspan>
      </text>
      <text style={sub} transform="translate(124.4 116.06)">
        <tspan x="0" y="0" letterSpacing=".03em">AND S</tspan>
        <tspan x="89.67" y="0" letterSpacing="-.02em">P</tspan>
        <tspan x="108.3" y="0" letterSpacing=".03em">A</tspan>
      </text>
    </svg>
  );
}
