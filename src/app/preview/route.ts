import config from "@payload-config";
import { draftMode } from "next/headers";
import { redirect } from "next/navigation";
import { getPayload } from "payload";

/** Opened by the Preview button in the admin. Only logged-in users can see drafts. */
export async function GET(request: Request) {
  const payload = await getPayload({ config });
  const { user } = await payload.auth({ headers: request.headers });
  if (!user) return new Response("Please log in to the admin to preview.", { status: 401 });

  const path = new URL(request.url).searchParams.get("path") ?? "/";
  (await draftMode()).enable();
  // Pages on this site only, never another web address.
  redirect(/^\/(?![\/\\])/.test(path) ? path : "/");
}
