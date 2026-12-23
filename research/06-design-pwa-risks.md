# 06 — Design System, PWA, Assets & Risks

## Design tokens

| Token | Value |
|---|---|
| Background | `#141414` |
| Secondary surface | `#1e1e1b` |
| Ink | `#f5f3ee` |
| Mist | `#d9d6d2` |
| reference highland (black) | `#000` |
| Enset (red) | `#e2231a` |
| Abaya (deep red) | `#b71c13` |
| Gold | `#ffd400` |
| Display font | Fraunces + Noto Serif Ethiopic |
| Body font | Instrument Sans + Noto Sans Ethiopic |
| Max width | 1240 px |
| Nav height | 76 px |
| Radius | 4 / 10 / 18 px |
| Breakpoints | 520, 560, 640, 660, 700, 760, 800, 820, 860, 900, 920, 1000, 1020, 1440 px |

Visual language: dark editorial layout, red/gold accents, film-reel photo strips, marquee tickers, masonry gallery, large display headings, rounded photo cards, subtle grain-like dark surfaces.

## Animations

`newsPulse`, `newsTickerScroll`, `newsPhotoProgress`, `newsFilmstripScroll`, `storyReelX`, `fireworkBurst`, `referenceScrollUp`, `referenceScrollDown`, `galleryReel`, `reference-spin`.

All major motion is disabled or reduced under `prefers-reduced-motion`.

## Accessibility

- Skip link, focus-visible outlines, `aria-pressed` chips, `aria-label` on icon buttons, dialog roles, Escape handling, alt text, and reduced-motion support.
- Mobile menu locks body scroll but is not a full focus trap.
- Lightbox focuses its close button.

## PWA

- `manifest.webmanifest`: standalone display, theme `#1D2A22`, icons 32/512.
- `sw.js`: minimalist network-first service worker, cache `vw-shell-v1`.
- Install button supports the `beforeinstallprompt` flow plus iOS/desktop manual instructions.

## Assets

- ~117 direct asset references, plus 100 gallery photos derived from filenames.
- Groups: destinations (70), hotels (10), culture/museum/food/drinks/clothing/houses/Gifaataa, gallery (100), launch (3), invest (4), developers (2), AI garments (5), logo, zone map, favicons.
- Video: `/videos/hero.mp4`, poster `/videos/hero-poster.jpg`.
- YouTube IDs: Gifaataa `Okb2MEH2Lsk`, dance `eeYDz8SFskg` / `JqyMQjZFmz8`, food `iJATFIuBSuM`, drone `ddXd3U1i9ic`.

## Risks / observations

1. **Copyright:** all copy and photos belong to the reference portal/their owners. Reuse requires permission; the Werabe clone should use its own content and images.
2. **SPA SEO:** per-route OG metadata is client-side; social scrapers only see home metadata.
3. **Admin exposure:** Google client ID and admin email allowlist are public in the bundle; tokens live in `localStorage`; rate limits are client-side.
4. **Privacy:** newsletter emails and uploaded face photos go to third-party services; no privacy/terms pages found.
5. **External dependencies:** try-on API, Resend, Google OAuth, and calendar subdomain can fail independently.
6. **Dead link:** calendar subdomain was unreachable at capture.
7. **Sitemap mismatch:** sitemap includes 3 seed news posts, while live API has newer posts; dynamic posts are not added to the sitemap.
8. **Minor bug:** culture page repeats museum artifact names in a kings list block.
