# 05 — Backend, APIs & Integrations

Hosting is Cloudflare; API routes are same-origin under `/api/*`.

## API contract

| Method | Endpoint | Auth | Body / response |
|---|---|---|---|
| GET | `/api/news` | public | `{ items: NewsPost[] }` |
| POST | `/api/news` | Bearer | `{ post, notifySubscribers }` |
| DELETE | `/api/news/:id` | Bearer | — |
| POST | `/api/news/auth/google` | none | `{ credential }` or `{ accessToken }` → `{ user, token }` |
| POST | `/api/newsletter/subscribe` | public | `{ email }` → `{ ok, alreadySubscribed }` |
| GET | `/api/newsletter/subscribers` | Bearer | `{ subscribers[] }` |
| DELETE | `/api/newsletter/subscribers` | Bearer | `{ email }` |
| POST | `/api/newsletter/send` | Bearer | `{ subject, heading, message, ctaLabel, ctaUrl, recipients[] }` → `{ sentCount, resendConfigured }` |
| POST | `/api/media/upload` | Bearer | `{ dataUrl, name }` → `{ ok, url }` |
| POST | `/api/ask` | public | `{ message, history }` → `{ reply }` |

Live checks: `/api/news` returned 4 items; subscriber list returns `401` without auth; auth endpoint rejects GET with `405`; server is Cloudflare.

## Auth

- Google Identity Services token client.
- Google client ID and admin email allowlist are embedded in the client bundle.
- Publisher token/user stored in `localStorage` (`vw-news-publisher-token`, `vw-news-publisher-user-v1`).
- Server validates Google token and issues its own token.
- Client has a fallback verification path via Google tokeninfo/userinfo.

## News persistence

- Seed posts + server posts + local posts are merged, de-duplicated, pinned-first, newest-first.
- Local keys: `vw-news-custom-posts-v1`, `vw-news-deleted-ids-v1`.
- Uploaded images are compressed to WebP/JPEG before upload.

## Newsletter

- Subscriber emails stored locally (`vw-newsletter-subscribers-v1`) and on server.
- Email delivery uses **Resend**; `resendConfigured` indicates whether live sending is enabled.
- Broadcast collects recipients from the server list.

## AI

- **Ask**: `/api/ask`, client-side limit 25/day (`vw-ask-times`).
- **Try-on**: external `https://dress-up-api.lovable.app/api/tryon` with person image, garment image, garment label; client-side one try-on/day (`reference-tryon-last`). This is a third-party dependency and receives user face photos.

## Other integrations/links

- Telegram: `https://t.me/reference`
- WhatsApp developer links: `wa.me/251932900373`, `wa.me/905346619539`
- UNESCO Gifaataa listing
- local government and regional sources, academic sources
- External calendar: `a reference external calendar` — currently unreachable (transport/SSL failure at capture time)
- Cloudflare Web Analytics beacon
