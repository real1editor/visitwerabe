# 03 — Page Features (Gallery, AI, Plan, Invest, Contact, News)

## Gallery (`/gallery`)

- Hero title + intro; “50+ Kings” mark.
- Gifaataa 2026 intro and a 30-photo masonry block.
- “Our living heritage” intro.
- Auto-scrolling photo reel.
- Category filters: All scenes / Culture / Landscapes / People.
- 100-photo masonry grid with captions; click opens lightbox.
- Closing panel + Telegram contribution CTA.

## reference portal AI (`/reference-ai`)

Two numbered features:

1. **Ask about reference portal** — chat UI; posts `{message, history}` to `/api/ask`; shows assistant reply; 25 questions/day limit stored client-side in `localStorage`.
2. **reference AI studio — Virtual Try-On** — 5 garments (3 female, 2 male), gender filter, upload front-facing photo, sends person + garment images to an external try-on API, shows result, download, “try another”; 1 try-on/day client-side limit.

## Plan (`/plan`)

- Air travel guidance (fly to Hawassa or Arba Minch, then road).
- Land routes table: Butajira/Halaba 330 km, Butajira/Hosanna 339 km, Mojo/Zway/Shashemene/Hawassa 380 km.
- 6 emergency contacts: police + 5 hospitals, with `tel:` links and toll-free police number.
- Anchor links: `#getting-here`, `#emergency-numbers`.

## Invest (`/invest`)

- Four official welcome sections with portraits:
  - A reference zone administrator
  - A reference prosperity party
  - A reference mayor
  - A reference tourism office head
- Four opportunity cards: agriculture, energy/infrastructure, hospitality/tourism, new regional capital.
- Background sources (3 links) and a “being prepared” notice.

## Contact (`/contact`)

- Two software engineers, each with LinkedIn and WhatsApp links.
- Framed as feedback/bug reports/support.

## News list (`/news`)

- “LIVE UPDATES” ticker of latest headlines.
- Category filters: All / Announcements / Culture & Events / Tourism / Development.
- Featured story card with auto-advancing photo carousel + thumbnails.
- Grid of remaining stories.
- Photo filmstrip.
- Newsletter banner.
- If signed in: publisher bar, “Publish New Update”, “Subscribers & Send Email”, “Sign Out”.
- Post editor modal: category, date (Gregorian or Ethiopian calendar), feature/pin toggle, “email subscribers” toggle, title, summary, body, multi-image upload, YouTube URL.
- Admin can edit/delete posts.

## News article (`/news/:id`)

- Breadcrumb, category, date, author.
- Title + summary.
- Photo carousel with counter, arrows, thumbnails; click opens lightbox.
- YouTube embed or native video.
- Body split into paragraphs.
- Photo gallery.
- Edit/Delete controls for signed-in admin.
- Related stories.
- Unknown post shows “Story not found”.

## Publisher portal (`/news/admin`, `/admin/news`)

- Google Identity Services OAuth 2.0 token flow.
- Allowlisted Google emails only; token + user stored in `localStorage`.
- Publish/edit/delete news.
- Images compressed client-side to WebP (max 1400 px, quality 0.82) then uploaded via `/api/media/upload`.
- Subscriber manager: list, remove, and send an email broadcast (subject, optional heading, body, CTA) via `/api/newsletter/send`; Resend-backed.
- Delete requires confirmation.

## 404

- Context-aware “destination/hotel/page not found”.
- Primary action returns to the relevant index; secondary action goes to Destinations.
- `noindex, nofollow`.
