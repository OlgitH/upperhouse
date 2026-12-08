import { draftMode } from "next/headers";

/** Shown only while previewing drafts, so it is never mistaken for the public site. */
export async function PreviewBar() {
  if (!(await draftMode()).isEnabled) return null;
  return (
    <p className="fixed bottom-24 left-4 z-[60] rounded-full bg-accent px-5 py-3 text-sm font-bold text-white shadow-lg sm:bottom-8 sm:left-8">
      Preview: showing unpublished changes ·{" "}
      {/* A plain link: a prefetched one would switch preview off by itself. */}
      <a href="/preview/exit" className="underline">Exit</a>
    </p>
  );
}
