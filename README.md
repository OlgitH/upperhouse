# Upper House & Spa

Next.js (App Router, Tailwind v4) site for upperhouseandspa.co.uk, with all content managed in Payload CMS.

## Run locally

Needs Node 24 and Docker.

```bash
cp .env.example .env.local   # then set PAYLOAD_SECRET
npm install
npm run db                   # Postgres in Docker
npm run payload migrate      # create tables
npm run seed                 # starting content (does nothing if content exists)
npm run dev                  # site on http://localhost:3000, admin on /admin
```

## Where things are

| Path | Purpose |
| --- | --- |
| `/admin` | Page text and photos, cottages, rates, experiences, reviews, menu, contact details, booked dates, enquiries. |
| `src/payload/` | Collections (`collections.ts`) and page fields (`globals.ts`). |
| `src/content/index.ts` | Reads Payload for the pages. |
| `src/seed/` | Starting content only. Editing these files does not change a site that already has content. |
| `src/app/(frontend)/` | The website. `src/app/(payload)/` is the admin. |
| `next.config.ts` | Redirects from the old `.html` URLs. |

## Drafts and preview

Pages, site settings, cottages, experiences and reviews use drafts. **Save draft** keeps changes private, **Preview** shows them on the site (logged-in users only), and **Publish changes** makes them public. Booked dates and images take effect straight away.

Uploaded photos are shrunk to at most 2400px on the longest side.

## Availability

Each cottage's calendar shows the events in its Google Calendar, plus anything under **Booked dates** in the admin. Set `GOOGLE_ICAL_STARLIGHT_COTTAGE` and `GOOGLE_ICAL_BLACK_HILL_BARN` (locally and on Vercel) to each calendar's secret iCal address.

Every event counts as a booking, and **its last day is the departure day** (Friday to the following Friday is seven nights). The site re-reads the calendars every five minutes.

## Changing fields

After editing anything in `src/payload/`:

```bash
npm run generate                        # types and admin import map
npm run payload migrate:create <name>   # commit the new file in src/migrations
npm run payload migrate
```

## Hosting (Vercel)

1. Push to GitHub and import the repository at vercel.com/new. The first build fails until steps 2 and 3 are done.
2. In the project's Storage tab add **Neon** (Postgres) and a **public Blob** store. For Blob, tick **Add a read-write token env var**.
3. Add environment variables: `PAYLOAD_SECRET` (`openssl rand -hex 32`), `SMTP_USER`, `SMTP_PASS`, `NEXT_PUBLIC_SITE_URL`.
4. Redeploy. The build creates the tables and loads the starting content.
5. Open `/admin` straight away and create the first user: until then anyone could.
6. Add the domain under Settings > Domains.

## Before launch

- Confirm the 5-night rates (currently the old 4-night prices).
- Add season date ranges to the rates table once confirmed.
- Legacy pages not yet migrated/redirected: history, packing tips, terms & conditions.
