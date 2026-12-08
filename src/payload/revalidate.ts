import { revalidatePath } from "next/cache";

/** Any content change rebuilds the public pages on their next visit. */
export function revalidateSite({ context }: { context?: Record<string, unknown> } = {}) {
  if (context?.disableRevalidate) return;
  revalidatePath("/", "layout");
}
