/**
 * Booked dates from each cottage's Google Calendar, read through its secret iCal address.
 * The address comes from GOOGLE_ICAL_<COTTAGE_SLUG>, e.g. GOOGLE_ICAL_BLACK_HILL_BARN.
 * Only dates leave this file: event titles and guest details are never sent to the website.
 *
 * Every event on a cottage's calendar counts as a booking, and its LAST day is the departure day, which is how
 * the owners enter them: an event from Friday to the following Friday is a seven-night stay.
 */
import ICAL from "ical.js";
import type { BookedRange } from "./types";

const DAY = 86_400_000;
const iso = (ms: number) => new Date(ms).toISOString().slice(0, 10);
const london = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/London", year: "numeric", month: "2-digit", day: "2-digit" });

/** The calendar day of an event time, as UTC midnight. */
function day(t: ICAL.Time) {
  if (t.isDate) return Date.UTC(t.year, t.month - 1, t.day);
  return Date.parse(london.format(t.toJSDate()));
}

function toRange(start: ICAL.Time, end: ICAL.Time): BookedRange {
  const from = day(start);
  // An all-day event's end is the day after its last day, so step back one to reach the departure day.
  const departure = day(end) - (end.isDate ? DAY : 0);
  // A one-day entry still blocks that night.
  return { from: iso(from), to: iso(Math.max(departure, from + DAY)) };
}

export function parseCalendar(ics: string, now = Date.now()): BookedRange[] {
  const calendar = new ICAL.Component(ICAL.parse(ics));
  calendar.getAllSubcomponents("vtimezone").forEach((zone) => ICAL.TimezoneService.register(zone));

  const events = calendar.getAllSubcomponents("vevent").map((c) => new ICAL.Event(c));
  const changed = events.filter((e) => e.isRecurrenceException());
  const today = iso(now);
  const horizon = now + 3 * 365 * DAY;
  const ranges: BookedRange[] = [];
  const add = (event: ICAL.Event, start: ICAL.Time, end: ICAL.Time) => {
    if (event.component.getFirstPropertyValue("status") === "CANCELLED") return;
    const range = toRange(start, end);
    if (range.to >= today) ranges.push(range);
  };

  for (const event of events) {
    if (event.isRecurrenceException()) continue;
    if (!event.isRecurring()) {
      add(event, event.startDate, event.endDate);
      continue;
    }
    changed.filter((c) => c.uid === event.uid).forEach((c) => event.relateException(c));
    const iterator = event.iterator();
    for (let next = iterator.next(); next && day(next) < horizon; next = iterator.next()) {
      const { item, startDate, endDate } = event.getOccurrenceDetails(next);
      add(item, startDate, endDate);
    }
  }
  return ranges;
}

export async function getGoogleBookedRanges(slug: string): Promise<BookedRange[]> {
  const url = process.env[`GOOGLE_ICAL_${slug.toUpperCase().replace(/-/g, "_")}`];
  if (!url) return [];
  // Re-read every five minutes. If Google fails, Next keeps serving the last good copy.
  const res = await fetch(url, { next: { revalidate: 300 } });
  // The address is a secret, so it is left out of the error.
  if (!res.ok) throw new Error(`Google Calendar for ${slug} returned ${res.status}`);
  return parseCalendar(await res.text());
}
