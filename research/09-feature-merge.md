# 09 — Feature Comparison & Merge Decisions

| Feature | the reference portal | tegegn | Merge decision |
|---|---|---|---|
| Platform | React 19 + Router 7 SPA on Cloudflare | Static HTML/CSS/JS on LiteSpeed | React + Vite for Vercel (or Next.js if SEO-first) |
| Pages | 14 routes | 1 page | Use the full 14-route structure |
| Destinations | 27 rich records | 3 cards | Rich records + interactive map per destination |
| Maps | One static zone map | Google Maps embeds | Add Google Maps embed to each destination detail |
| Hotels | 10 with contacts | none | Keep full hotel directory |
| Culture | 3 topics + history + museum | kings list only | Keep full culture/history, plus 3D exhibition |
| Gallery | 100 photos, filters, lightbox | none | Keep gallery |
| News | CMS, OAuth, newsletter, API | none | Keep news CMS |
| Languages | 10 UI languages | English only | Keep English + Amharic first; add more later |
| PWA/SEO | Manifest, SW, sitemap, meta | none | Keep, but add prerendering/SSG |
| AI chat | Yes, 25/day | none | Keep |
| Try-on | 5 garments, 1/day | 5 garments, before/after demo | Merge: before/after showcase + limit + consent |
| 3D exhibition | none | Metasteps embed | Add to culture/museum page |
| Hero | Cinematic video + editorial | “reference hero branding” + cards | Combine video hero + numbered quick cards |
| Newsletter | Resend backend | dead form | Keep working backend |

## Best-of-both feature set for Visit Werabe

1. Cinematic video hero with “reference hero branding”-style branding and numbered destination shortcuts.
2. Full destination directory with rich detail pages **and** an interactive Google Map on each.
3. Hotels directory with contact/booking details.
4. Culture/history hub with museum artifacts, timeline, kings, clothing, food, houses, and a **3D virtual exhibition**.
5. 100-photo gallery with filters, masonry, lightbox, and reels.
6. News portal with publisher login, image upload, and newsletter broadcast.
7. AI “Ask Werabe” chat plus virtual traditional-dress try-on with before/after demo.
8. Travel plan page with routes, distances, emergency numbers, and maps.
9. Investment page with official quotes and opportunity cards.
10. 10-language-ready UI, English/Amharic content, PWA, SEO/sitemap, accessible design.

## Improvements over both

- Server-render or prerender public pages for SEO.
- Replace hotlinked assets with owned, optimized images.
- Add consent/privacy notice and server-side rate limits for AI/try-on.
- Generate sitemap dynamically from content.
- Add real social/contact links.
- Disable directory listing and avoid exposing admin details in the bundle.
