# 10a — Visit Werabe Stack & Routes

## Recommended stack

- Next.js 15 App Router + TypeScript — best Vercel fit, SSR metadata, API routes, image optimization.
- Custom CSS using merged design tokens.
- Content in typed JSON/TS files; move to Supabase when the CMS grows.
- Deploy to `https://visitwerabe.vercel.app` (Vercel project name `visitwerabe`).

## Routes

| Route | Content |
|---|---|
| `/` | Video hero, numbered quick cards, featured destinations, culture, gallery preview, news, newsletter |
| `/destinations` | Filterable grid + interactive map |
| `/destinations/[slug]` | Rich detail + Google Map + gallery + facts |
| `/hotels` | Hotel directory |
| `/hotels/[slug]` | Contacts, amenities, gallery |
| `/culture` | Culture, festivals, history, museum, 3D exhibition |
| `/gallery` | Filters, masonry, reels, lightbox |
| `/plan` | Routes, distances, emergency numbers |
| `/invest` | Official quotes + opportunity cards |
| `/news` | News feed |
| `/news/[id]` | Article |
| `/news/admin` | Publisher portal (phase 2) |
| `/ai` | Ask Werabe + try-on (phase 2) |
| `/contact` | Contact/support |
| `*` | 404 |
