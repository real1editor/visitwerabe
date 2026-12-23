# 10b — Visit Werabe Features & Launch

## Merge into the build

1. Cinematic hero + “Land of Kings” branding + numbered destination cards.
2. Google Maps embed per destination (from tegegn).
3. 3D Metasteps exhibition embed on Culture (from tegegn).
4. Before/after try-on showcase + download (from tegegn).
5. Full destination/hotel/culture/gallery/news/plan/invest structure (from the reference portal).
6. 10-language-ready UI; English + Amharic content first.
7. AI chat grounded in Werabe content.
8. Newsletter subscription + broadcast.
9. PWA install + offline shell.
10. Accessible, responsive design.

## Data model

Reuse: Destination, Hotel, NewsPost, Festival, CultureTopic, GalleryPhoto, EmergencyContact, InvestSector, TranslationBundle. Keep English + Amharic (`*Am`) fields from day one.

## Deployment

1. Scaffold Next.js app in this workspace.
2. Add merged design system and content types.
3. Build public pages with real Werabe content and owned images.
4. Add maps, 3D exhibition, gallery lightbox, filters.
5. Add AI/news/newsletter in phase 2.
6. Run Lighthouse, accessibility and mobile checks.
7. Deploy with Vercel CLI or GitHub integration as `visitwerabe`.

## Needed from you

- Werabe destinations, hotels, culture/festival copy.
- Photos/video with usage rights.
- Correct contacts, social links and emergency numbers.
- Whether to launch AI/try-on in MVP or phase 2.
- Vercel account access (or run `vercel login` locally).
