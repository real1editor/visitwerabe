# 02 — Page Features (Home, Destinations, Hotels, Culture)

## Home (`/`)

1. **Full-screen video hero** — `/videos/hero.mp4`, poster fallback, reduced-motion fallback to poster.
2. Rotating greeting (English + Amharic every 4s), UNESCO Gifaataa badge, two CTAs.
3. **Launch feature** — three launch photos and launch copy.
4. **Photo reel** — horizontally auto-scrolling photos; click opens lightbox.
5. **Gifaataa festival feature** — rotating greetings, festival text, UNESCO certificate image, animated fireworks, photo reel, embedded YouTube video.
6. **Featured destinations** — 4 cards (a reference highland, Lake Abaya, a reference waterfall, a reference city).
7. **“50 kings” strip** — centre portrait plus two vertical auto-scrolling photo strips.
8. **Hospitality story** — quote, copy, photo reel, culture CTA.
9. **News preview** — live headline ticker, featured story with auto-advancing photos, story grid, photo filmstrip, newsletter banner.
10. **Closing CTAs** — destinations and “how to get to a reference city”.

## Destinations list (`/destinations`)

- Filters: All / Touristic Places / Cities.
- Static administrative map image.
- Responsive card grid: cover image, name, tagline.
- Empty state with “Show all”.

## Destination detail (`/destinations/:slug`)

- Back link, hero (name, tagline, cover image).
- **About** intro, **Key experiences** list, **Gallery** grid with placeholders on missing/broken images.
- **Visiting** sidebar: practical facts (location, access, best time, elevation, etc.).
- Unverified facts are marked “(to verify)” with a notice.
- Related destinations.
- Unknown slug renders a destination-specific 404.

## Hotels list (`/hotels`)

- Responsive hotel cards: cover image, location, name, summary.
- Link to detail page.

## Hotel detail (`/hotels/:slug`)

- Hero with name and location.
- About, gallery (when present), amenities, contact/booking card.
- Phone (`tel:`), email (`mailto:`), website link with safe normalization.
- Placeholder notice for unverified entries.
- “Compare other hotels” CTA.

## Culture (`/culture`)

Filters: All / Festivals / Foods / History.

1. **Hero** — Gifaataa crowd image, title, intro.
2. **Culture stories** — music/dance, enset food, weaving/craft; each has image, prose, optional YouTube embeds.
3. **Foods section** — Maluwa vs Masuka food traditions, 9 food images; traditional drinks (2 images).
4. **Festivals section** — Gifaataa: image, date guidance, prose, YouTube, 9 extra images.
5. **History section**:
   - Intro + pull quote.
   - Two history cards (a reference tradition, a reference language language).
   - **Transition Museum**: building photo + 7 artifact photos.
   - **Marcuwa**: iron-currency history, image, quotes, long-form text.
   - **Traditional clothing**: 5 types + 4 extras with images.
   - **Traditional houses**: 4 construction stages with images.
   - Timeline: 4 turning points.
   - Kings list: 7 names.
   - Sources: 4 external references.
- Note: current code renders the museum artifact names again in a “kings-list” block before Marcuwa; likely a bug worth fixing in the clone.

## Design/UX details worth copying

- Image placeholders generated from a deterministic hash when a photo is missing/broken.
- Lightboxes close on Escape/backdrop click.
- Category filters use `aria-pressed` chips.
- Cards, buttons, sections and grids are reusable CSS classes (`.card`, `.chip`, `.btn`, `.band`, `.sec-head`, `.list-grid`).
- Reduced-motion support disables reels/transitions.
