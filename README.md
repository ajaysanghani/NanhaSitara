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

- `lib/stages.ts` — the seven age stages.
- `lib/programmes.ts` — programmes (Nutrition for Mothers, Garbha Sanskar, Mobile Mukt Childhood, Foundational Learning, Conscious Parenting).
- `lib/audiences.ts` — roles: parents, village, school and city locality leaders, donors and government leaders.
- `app/page.tsx` — home page; `components/Constellation.tsx` is the animated hero.
- `app/[stage]`, `app/programmes/[slug]`, `app/for/[role]` — detail pages, generated at build time.

This guide is general information, not medical advice.
