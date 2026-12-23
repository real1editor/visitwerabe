# 08 — Second Site: tegegn.com.et

Plain HTML/CSS/JS single-page site on LiteSpeed. No framework, router, database, CMS or build step.

## Sections

- Fixed nav: Home, Places, About, Plan Your Trip, Gallery, Contact — all `#` placeholders. Social icons are also `#`.
- Hero: autoplay video hotlinked from visitethiopia.et; “reference hero branding”; 4 numbered cards (a reference waterfall, Cultural Museum, a reference figure list, a reference street); non-functional “Visit” buttons.
- Popular destinations: 3 cards with images + Google Maps iframe embeds. All 3 reuse the same reference waterfall map (bug); “View on Map” links go to Mapcarta.
- Digital exhibition: Metasteps 3D viewer embed — the site’s standout feature.
- a reference figure list: simple 7-name list.
- reference AI studio: 5 garments, gender/style selects, upload, before/after sample, rotating loading messages, result + download.
- Newsletter: email input, GET form to `/`, no backend.
- Footer: Home/About/Contact placeholders.

## Try-on API

`POST https://reference AImeai.lovable.app/api/public/tryon` with `{ garmentId, personImage }`; returns `{ imageUrl, downloadUrl }`. No rate limit, consent notice, or server auth.

## Strengths

1. Interactive Google Maps per destination.
2. 3D virtual museum/exhibition.
3. Strong “reference hero branding” hero branding.
4. Clear before/after try-on demo.
5. Lightweight and fast.

## Weaknesses

- One page only; nav has no real destinations.
- No hotels, culture, gallery, plan, news, admin, languages, SEO, PWA.
- Hotlinked images/video; fragile and copyright-risky.
- Directory listing enabled at `/images/`.
- No robots.txt, sitemap, favicon.
- Invalid newsletter input markup and no subscribe handler.
- No accessibility, privacy, or error handling for maps/AI.
