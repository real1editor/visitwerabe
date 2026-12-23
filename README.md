# Visit Werabe

Visit Werabe is a Next.js 14 portal for Worabe and the Silte Zone, Central Ethiopia. It includes destinations, culture, news, hotels, calendar, planning, investment, and AI demo experiences.

Production target: `https://visitwerabe.vercel.app`

## Prerequisites

- Node.js 18.17+ (or current LTS)
- npm
- A modern browser for local verification

## Local setup

1. Install dependencies:

   ```powershell
   npm install
   ```

2. Create a local env file from the example (optional for local demo mode):

   ```powershell
   Copy-Item .env.example .env.local
   ```

3. Start the development server:

   ```powershell
   npm run dev
   ```

4. Open `http://localhost:3000`.

## Environment variables

The app runs in demo/fallback mode without external AI keys.

| Variable | Required | Purpose |
| --- | --- | --- |
| `OPENAI_API_KEY` | No | Enables live AI chat responses in `/api/chat`. If unset, chat uses the built-in local fallback reply. |
| `OPENAI_MODEL` | No | OpenAI model name used when `OPENAI_API_KEY` is set. Defaults to `gpt-4o-mini`. |
| `TRYON_API_URL` | No | Enables external try-on generation in `/api/try-on`. If unset, try-on returns a demo preview image and note. |
| `TRYON_API_KEY` | No | Optional Bearer token sent when `TRYON_API_URL` is configured. |

Do not commit real secrets. `.env.example` is safe to track; common local env files (`.env`, `.env.local`, `.env.production`, etc.) are ignored by Git rules via `.env`/`.env.*`, while `.env.example` is intentionally kept trackable.

## Verification commands

Run these before deployment:

```powershell
npx tsc --noEmit
npm run lint
npm run build
```

`npm run lint` is intentionally typecheck-backed (`tsc --noEmit`) in this project.

## Local browser smoke checks

With `npm run dev` running:

- Open `/` and confirm the home page loads.
- Open `/ai` and send a chat message. Without `OPENAI_API_KEY`, it should return a local fallback reply.
- Open `/ai`, switch to the try-on studio, upload an image, and generate. Without `TRYON_API_URL`, it should return a demo preview and note.
- Navigate key pages (`/destinations`, `/news`, `/calendar`, `/plan`) and confirm there are no console/server crashes.

## Vercel deployment

- Framework: Next.js (auto-detected by Vercel).
- Root directory: repository root.
- Build command: `npm run build`
- Install command: `npm install`
- Output: managed by Next.js/Vercel (no custom `vercel.json` required).

Configure these environment variables in Vercel only if you want live AI features:

- `OPENAI_API_KEY`
- `OPENAI_MODEL` (optional; `gpt-4o-mini`)
- `TRYON_API_URL`
- `TRYON_API_KEY` (optional)

The site also works when these are unset because chat/try-on have local demo fallbacks.

## GitHub readiness

This workspace is currently **not a git repository**. Before publishing, a human should explicitly confirm the intended GitHub repository and then run the appropriate Git commands.

Read-only readiness check:

```powershell
git rev-parse --is-inside-work-tree; git status --short; git remote -v
```

Do not run `git init`, commit, or push without explicit confirmation.
