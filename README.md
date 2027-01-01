# Nanha Sitara

A simple, age-by-age guide to child development: pre-birth, 0–3, 3–6, 6–9, 9–12, 12–15 and 15–18 years.

Built with Next.js (App Router). Content pages are statically generated; the Get involved form saves to Notion.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Structure

- `lib/stages.ts` — the seven age stages.
- `lib/programmes.ts` — programmes (Nutrition for Mothers, Garbha Sanskar, Mobile Mukt Childhood, Foundational Learning, Conscious Parenting).
- `lib/audiences.ts` — roles: parents, village, school and city locality leaders, donors and government leaders.
- `app/(site)/` — every page except `/ecosystem`; `app/(site)/layout.tsx` adds the page's `<main>` and footer.
- `app/(site)/page.tsx` — home page; `components/Constellation.tsx` is the animated hero.
- `app/(site)/[stage]`, `app/(site)/programmes/[slug]`, `app/(site)/for/[role]` — detail pages, generated at build time.
- `app/(site)/NatureTrail-Borivali-Thane`, `app/(site)/naturetrails/[pickup]` — the Nature Trails pages. See [Nature Trails](#nature-trails).
- `lib/enquiry.ts` — the Get involved forms: one per role plus Volunteer and Contact us, and the fields each asks for.
- `app/(site)/get-involved` — the form page and the server action that validates and saves submissions.
- `lib/notion.ts`, `lib/alert.ts` — writes each submission to Notion and emails an alert through Resend.
- `app/opengraph-image.jpg` — the picture shown when a page is shared on WhatsApp, LinkedIn and the like (1200 × 630). Nature Trails pages have their own.

## SaSarjan ecosystem footer and /ecosystem

The footer and the `/ecosystem` page come from [`@sasarjan/web-core`](https://www.npmjs.com/package/@sasarjan/web-core), shared by the seven SaSarjan sites. It is pinned to an exact version (currently **0.4.0**); Dependabot (`.github/dependabot.yml`) opens a weekly PR when a new version is published. Review that PR's Vercel preview before merging.

- `site.config.ts` — Nanha Sitara's footer links (`mainLinks` sit beside the logo, the rest go under "More"), `/ecosystem` buttons and other settings for the package.
- `components/SiteFooter.tsx` — the shared lean footer with the safety notice. On `/ecosystem` (`app/ecosystem/layout.tsx`) it is condensed, which leaves out the link to that same page.
- `app/globals.css` — the `--swc-*` tokens map the package's colours to the site's for `/ecosystem`, including dark mode. The footer is always white, because the logos are drawn for white.

The ecosystem wording lives in the package. Change it there, not in this repo.

## Get involved form

Every submission becomes a row in the **Nanha Sitara Enquiries** Notion database, with a Type column for the role. A new row also sends an email alert.

Setup:

1. Create a Notion internal integration (notion.so/profile/integrations) and copy its token.
2. Open the Enquiries database, then ••• → Connections → add the integration.
3. Create a Resend API key (resend.com).
4. Copy `.env.example` to `.env.local` and fill in `NOTION_TOKEN`, `RESEND_API_KEY` and `ALERT_EMAIL_TO`. Add the same variables in Vercel before deploying.

Without `NOTION_TOKEN` the form shows an error instead of saving. Without the Resend settings the form still saves to Notion and skips the email.

Links can preselect the form: `/get-involved?role=donors&programme=foundational-learning`. Roles are the ids in `lib/enquiry.ts`.

## Nature Trails

The main page is `/NatureTrail-Borivali-Thane`; each pickup location has `/naturetrails/<slug>`. Other spellings and `/naturetrails` redirect to these (`middleware.ts`).

- `lib/naturetrails/config.ts` — **the file to edit.** Trail, pickup locations, variants, open walks, WhatsApp number and policies. A value of `null` is not settled yet, and the page says "Shared when we confirm" instead of guessing.
- `lib/naturetrails/content.ts` — page text: audiences, FAQs and the text of each pickup location.
- `lib/naturetrails/photos.ts` — photos with their credits. The licences (CC BY-SA) require the credits to stay on the page.
- `components/naturetrails/` — sections, form and styles.
- `app/api/nature-trails/enquiry` — checks a submission and saves it to Notion.

To add a pickup location, add it to `pickups` and `variants` in `config.ts` and to `pickupCopy` in `content.ts`. Its page, card and form option appear by themselves.

Enquiries go to the **NanhaSitara – Nature Trail Bookings** Notion database:

1. Open the database, then ••• → Connections → add the integration that `NOTION_TOKEN` belongs to.
2. Set `NOTION_NATURE_TRAILS_DATA_SOURCE_ID` in Vercel (the value is in `.env.example`) and redeploy.

Until both are done, the form keeps what was typed and shows an error with a Try again button. The email alert uses the same Resend settings as the Get involved form.

Set `NEXT_PUBLIC_GA_ID` to count visits, form starts, WhatsApp taps and enquiries in Google Analytics on these pages.

This guide is general information, not medical advice.
