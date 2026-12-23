# 04 — Data Model, Content Inventory & i18n

## Core content types

### Destination
`slug, name, nameAm, category, group, tagline, taglineAm, summary, summaryAm, intro, introAm, experiences[], experiencesAm[], practical[], gallery[], galleryAm[], galleryImages[], image, related[]`

- `group`: `touristic` | `cities`
- `category`: Nature | Heritage | Recreation | Town
- `practical` item: `label, labelAm, value, valueAm, verified?`
- `image` / `galleryImages`: `{src, alt}`

### Hotel
`slug, name, nameAm, location, locationAm, summary, summaryAm, intro, introAm, amenities[], amenitiesAm[], contact{phone,email,website}, gallery[], image`

### News post
`id, date, category, author, authorAm, pinned, title, titleAm, summary, summaryAm, body, bodyAm, images[], youtubeUrl?, videoUrl?, createdAt?`

- Categories: `announcement`, `culture`, `tourism`, `development`.

### Festival
`id, name, nameAm, when, whenAm, body[], bodyAm[], photo, photoAm, image, videos[], extraImages[]`

### Culture topic
`id, title, titleAm, body[], bodyAm[], image, videos[]`

### Gallery photo
`file, title, titleAm, label, labelAm, category` + derived `src` = `/images/gallery/<file>`

### AI garment
`id, gender, label, labelAm, src`

### Emergency contact
`name, nameAm, address, addressAm, phone, tollFree?`

## Content inventory

| Collection | Count |
|---|---|
| Destinations | 27 (24 touristic, 3 cities) |
| Destination categories | 13 Nature, 10 Heritage, 1 Recreation, 3 Town |
| Destination images | 70 cover + gallery |
| Destination practical fields | 56 |
| Featured destinations | 4 |
| Hotels | 10 (9 with contact details; Nega has none) |
| Seed news posts | 3 |
| Live API news posts | 4 (as of capture; includes newer Amharic posts) |
| Culture topics | 3 (dance, food, craft) |
| Festivals | 1 (Gifaataa) |
| Gifaataa extra images | 9 |
| Museum artifacts | 7 |
| Food images | 9 |
| Drink images | 2 |
| Clothing items | 5 types + 4 extras |
| House stages | 4 |
| History cards | 2 |
| Timeline entries | 4 |
| Kings listed | 7 |
| History sources | 4 |
| Gallery photos | 100 (44 culture, 41 people, 15 landscape) |
| Gifaataa 2026 masonry | 30 |
| Try-on garments | 5 |
| Emergency contacts | 6 |
| Invest sectors | 4 |
| Developers | 2 |

## i18n

- Languages: `en, am, om, ti, so, fr, es, pt, ar, zh`.
- 218 UI translation keys, namespaced by page/feature.
- English is the fallback.
- Editorial content has only English + Amharic (`nameAm`, `bodyAm`, etc.).
- Arabic sets `dir="rtl"`.
- Language choice stored in `localStorage["vw-lang"]`.
- Amharic dates can be rendered in the Ethiopian calendar; other locales use `toLocaleDateString`.

**Implication for Visit Werabe:** decide whether to keep all 10 UI languages. If yes, UI strings can be translated; editorial content will need its own English/Amharic (and possibly Silte/Wolaytta) versions.
