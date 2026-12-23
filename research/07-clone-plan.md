# 07 — Clone Plan for Visit Werabe

## Recommended approach

Replicate the **structure and features**, but replace all reference portal branding, copy, photos, contacts, APIs and credentials with Werabe-owned equivalents.

Two build options:

| Option | Pros | Cons |
|---|---|---|
| **A. React + Vite + React Router** (same as original) | Fastest visual parity; simple static hosting; reuse data model | Client-side SEO limitation |
| **B. Next.js / Astro + React** (recommended for tourism SEO) | Server-rendered pages, per-route OG tags, sitemap generation | More setup; admin/API needs adaptation |

Recommendation: **B** if search traffic matters; **A** if speed and exact parity matter most.

## Phases

1. **Content discovery for Werabe** — attractions, hotels, culture, festivals, transport, emergency numbers, history, photos, contacts, official quotes.
2. **Design adaptation** — keep the dark editorial system, but choose Werabe palette, logo, typography accents and hero media.
3. **Scaffold** — routes, layout shell, language provider, SEO helper, reusable cards/chips/reels/masonry/lightbox.
4. **Page build** — home, destinations, hotels, culture, gallery, plan, invest, contact, news.
5. **Backend** — choose Cloudflare (KV/D1/R2 + Functions + Resend) or Supabase (Auth + DB + Storage). Implement news CRUD, media upload, newsletter, admin auth.
6. **AI** — optional RAG chat grounded in Werabe content; optional virtual try-on with explicit consent/privacy handling.
7. **SEO/PWA** — static metadata, JSON-LD, generated sitemap, OG images, manifest/service worker, analytics.
8. **QA/launch** — responsive checks, accessibility, broken links, rate limits, privacy policy, terms, content review.

## Rebrand checklist

- Replace “the reference portal”, “reference portal”, “a reference city”, Amharic strings and all copy.
- Replace domain, canonical URL, sitemap, OG image, JSON-LD.
- Replace logo, favicons, hero video/poster, all photos.
- Replace phone numbers, emails, WhatsApp, Telegram, LinkedIn, developers.
- Replace Google OAuth client ID, admin allowlist, API base, Resend config, AI endpoints.
- Replace calendar subdomain or remove the link.
- Decide which of the 10 UI languages to keep and who will translate them.

## Decisions needed before building

1. **Fidelity:** exact clone vs. rebuilt/rebranded site? (Recommended: rebuild structure, new content.)
2. **Stack:** React+Vite (fast parity) or Next.js/Astro (better SEO)?
3. **Backend:** Cloudflare, Supabase, or local mock first?
4. **AI scope:** both chat + try-on, chat only, or skip for MVP?
5. **Content/assets:** do you have Werabe photos and verified copy, or should placeholders be used initially?
6. **Languages:** English + Amharic only, or all 10 UI languages?
