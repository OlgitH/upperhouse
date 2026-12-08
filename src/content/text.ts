/** One item per line. */
export const lines = (s?: string | null) => (s ?? "").split("\n").map((x) => x.trim()).filter(Boolean);

/** Paragraphs separated by a blank line. */
export const paragraphs = (s?: string | null) => (s ?? "").split(/\n\s*\n/).map((x) => x.trim()).filter(Boolean);

/** Replaces {name}-style placeholders. Unknown ones are left as typed. */
export const fill = (s: string, values: Record<string, string | number>) =>
  s.replace(/\{(\w+)\}/g, (match, key) => String(values[key] ?? match));

export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "").replace(/^0/, "+44")}`;
