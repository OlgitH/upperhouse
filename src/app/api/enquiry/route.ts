import config from "@payload-config";
import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { getPayload } from "payload";

const ISO = /^\d{4}-\d{2}-\d{2}$/;

/**
 * Receives reservation requests from the booking form, saves them in Payload (Enquiries) and emails them to the owner
 * over SMTP (Gmail by default).
 * The guest is set as reply-to, so replying to the email answers them.
 *
 * Environment (.env.local, and the host's settings):
 *   SMTP_USER   the Gmail address that sends
 *   SMTP_PASS   a Google "app password" for it, not the normal password
 *   ENQUIRY_TO  optional recipient; otherwise taken from Site settings in the admin
 *   SMTP_HOST / SMTP_PORT  optional, for a different mail provider
 */
type Mail = { siteName: string; to: string; subject: string; text: string; replyTo: { name: string; address: string } };

async function send({ siteName, ...mail }: Mail) {
  const { SMTP_USER, SMTP_PASS, SMTP_HOST = "smtp.gmail.com", SMTP_PORT = "465" } = process.env;
  if (!SMTP_USER || !SMTP_PASS) throw new Error("SMTP_USER / SMTP_PASS are not set");
  const transport = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT),
    secure: SMTP_PORT === "465",
    auth: { user: SMTP_USER, pass: SMTP_PASS },
    connectionTimeout: 10_000,
    socketTimeout: 20_000,
  });
  await transport.sendMail({ from: { name: `${siteName} website`, address: SMTP_USER }, ...mail });
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  // Honeypot: pretend success so bots don't retry.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const str = (k: string) => (typeof body[k] === "string" ? (body[k] as string).trim() : "");
  const email = str("email");
  const name = str("name");
  const arrival = str("arrival");
  const departure = str("departure");

  if (!name || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    return NextResponse.json({ error: "Please provide your name and a valid email." }, { status: 400 });
  }
  const payload = await getPayload({ config });
  const [site, found] = await Promise.all([
    payload.findGlobal({ slug: "settings" }),
    payload.find({ collection: "cottages", where: { slug: { equals: str("cottage") } }, limit: 1, depth: 0 }),
  ]);
  const cottage = found.docs[0]?.name;
  if (!cottage) {
    return NextResponse.json({ error: "Unknown cottage." }, { status: 400 });
  }
  if (!ISO.test(arrival) || !ISO.test(departure) || departure <= arrival) {
    return NextResponse.json({ error: "Please choose valid dates." }, { status: 400 });
  }

  const extras = Array.isArray(body.extras) ? body.extras.filter((x) => typeof x === "string").join(", ") : str("extras");
  const field = (k: string) => String(body[k] ?? "").trim().slice(0, 3000) || "-";
  const text = [
    `Cottage: ${cottage}`,
    `Arrival: ${arrival}`,
    `Departure: ${departure} (${field("nights")} nights)`,
    "",
    `Name: ${field("name")}`,
    `Email: ${email}`,
    `Telephone: ${field("phone")}`,
    "",
    `Adults: ${field("adults")}`,
    `Children 5-12: ${field("children")}`,
    `Infants 0-4: ${field("infants")}`,
    `Dogs: ${field("pets")}`,
    `Extras: ${extras || "-"}`,
    "",
    `Accessibility requirements: ${field("accessibility")}`,
    "",
    `Message: ${field("message")}`,
  ].join("\n");

  // Saved first, so a mail problem never loses a request. A database problem must not stop the email either.
  const saved = await payload
    .create({ collection: "enquiries", data: { name: name.slice(0, 200), email, cottage, arrival, departure, details: text } })
    .catch((err) => void console.error("[enquiry] not saved:", err instanceof Error ? err.message : err));

  try {
    await send({
      siteName: site.name,
      to: process.env.ENQUIRY_TO || site.enquiryEmail || site.email,
      subject: `Booking request: ${cottage}, ${arrival} to ${departure} (${name.slice(0, 80)})`,
      text,
      replyTo: { name, address: email },
    });
  } catch (err) {
    // Never tell the guest it was sent when it wasn't. The log keeps the request so it can be recovered.
    console.error("[enquiry] not sent:", err instanceof Error ? err.message : err, JSON.stringify(body));
    return NextResponse.json({ error: `Sorry, we couldn’t send your request. Please email us at ${site.email}.` }, { status: 502 });
  }

  if (saved) await payload.update({ collection: "enquiries", id: saved.id, data: { emailed: true } }).catch(() => {});

  return NextResponse.json({ ok: true });
}
