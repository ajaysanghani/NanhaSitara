# Nanha Sitara

A simple, age-by-age guide to child development: pre-birth, 0–3, 3–6, 6–9, 9–12, 12–15 and 15–18 years.

Built with Next.js (App Router) and statically generated.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Structure

- `lib/stages.ts` — all stage content (edit here to change text).
- `app/page.tsx` — home page with stage cards.
- `app/[stage]/page.tsx` — one page per stage, generated at build time.

This guide is general information, not medical advice.
