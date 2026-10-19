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
- `app/page.tsx` — home page; `components/Constellation.tsx` is the animated hero.
- `app/[stage]`, `app/programmes/[slug]`, `app/for/[role]` — detail pages, generated at build time.
- `lib/enquiry.ts` — the Get involved forms: one per role plus Volunteer and Contact us, and the fields each asks for.
- `app/get-involved` — the form page and the server action that validates and saves submissions.
- `lib/notion.ts`, `lib/alert.ts` — writes each submission to Notion and emails an alert through Resend.

## Get involved form

Every submission becomes a row in the **Nanha Sitara Enquiries** Notion database, with a Type column for the role. A new row also sends an email alert.

Setup:

1. Create a Notion internal integration (notion.so/profile/integrations) and copy its token.
2. Open the Enquiries database, then ••• → Connections → add the integration.
3. Create a Resend API key (resend.com).
4. Copy `.env.example` to `.env.local` and fill in `NOTION_TOKEN`, `RESEND_API_KEY` and `ALERT_EMAIL_TO`. Add the same variables in Vercel before deploying.

Without `NOTION_TOKEN` the form shows an error instead of saving. Without the Resend settings the form still saves to Notion and skips the email.

Links can preselect the form: `/get-involved?role=donors&programme=foundational-learning`. Roles are the ids in `lib/enquiry.ts`.

This guide is general information, not medical advice.
