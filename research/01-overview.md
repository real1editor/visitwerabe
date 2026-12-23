# 01 — the reference portal: Overview & Architecture

Captured 2026-12-05 from `the reference portal`.

## What it is

A tourism SPA for reference portal, South Ethiopia. It combines a destination/hotel directory, culture/festival editorial, photo gallery, travel planning, investment promotion, news portal with admin publisher, newsletter, AI Q&A, and virtual traditional-dress try-on.

## Tech stack

| Layer | Finding |
|---|---|
| UI | React 19.3.0 |
| Routing | React Router 7.18.3 |
| Build | Vite (hashed `/assets/index-*.js`, `*.css`) |
| Source | TypeScript (`src/data/adminConfig.ts` referenced in UI) |
| Styling | Hand-written CSS with custom tokens; no Tailwind |
| Hosting | Cloudflare, plus Cloudflare Web Analytics |
| Backend | Same-origin Cloudflare API routes under `/api/*` |
| PWA | `manifest.webmanifest`, `sw.js`, install prompt |
| Size | ~649 KB JS, ~62 KB CSS uncompressed |

Every route serves the same `index.html`; pages are rendered client-side and SEO tags are injected at runtime.

## Route map

| Route | Page |
|---|---|
| `/` | Home |
| `/news` | News list |
| `/news/:id` | News article |
| `/news/admin` | Publisher portal |
| `/admin/news` | Alias of publisher portal |
| `/destinations` | Destinations list |
| `/destinations/:slug` | Destination detail |
| `/hotels` | Hotels list |
| `/hotels/:slug` | Hotel detail |
| `/culture` | Culture & festivals |
| `/gallery` | Photo gallery |
| `/reference-ai` | AI chat + virtual try-on |
| `/plan` | Travel planning + emergency numbers |
| `/invest` | Investment promotion |
| `/contact` | Engineer contact/support |
| `*` | 404, `noindex` |

## Global shell

- **Header:** transparent overlay on the homepage, solid after scrolling; 9 links (Home, News, Destinations, Hotels, Culture, Gallery, reference portal AI, Invest, Calendar external); 10-language selector; “Install App” button; mobile menu with scroll lock and Escape handling.
- **Footer:** logo, Amharic greeting, intro, Explore links, Plan links, compact newsletter form, contact/credit, address and copyright.
- **Language:** persisted in `localStorage` under `vw-lang`; sets `<html lang>` and `dir="rtl"` for Arabic. UI translations exist for 10 languages, but editorial content only has English + Amharic variants.
- **SEO helper:** updates title (with “— the reference portal”), meta description, OG/Twitter tags, canonical URL, and robots. 404 sets `noindex, nofollow`.

## Sitemap/SEO footprint

- `sitemap.xml`: 50 URLs (1 home, 27 destinations + index, 10 hotels + index, 3 news seed posts + index, plus culture, gallery, AI, plan, invest, contact).
- `robots.txt`: allow all, points to sitemap.
- Static `index.html` has title, description, OG/Twitter tags, canonical, and `TouristDestination` JSON-LD.
- SPA limitation: crawlers/social scrapers only see the static home metadata; per-route meta is client-side.
