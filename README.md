# CTF Core

A reusable, production-ready Capture The Flag (CTF) platform template—originally built for EcoCypher—kept theme-neutral so you can drop in your own UI/UX, branding, and challenges for any future event.

## What's Included Out of the Box

- **Dual backends (`src/data/backend.ts`, `src/data/remote.ts`):**
  - `LocalBackend` (encrypted browser `localStorage`) for zero-server demos.
  - `RemoteBackend` + Vercel serverless functions (`api/`, `src/server/`) + **Upstash Redis** for live multi-device events.
- **Security & Fair Play:**
  - Salted PBKDF2-SHA256 (150,000 iterations) for flags and passwords—never sent to the browser.
  - HMAC-signed tokens with **single active session per participant** (concurrent logins sign out the older browser and alert the admin portal) while allowing **multiple concurrent admin sessions**.
  - **Cloudflare Turnstile** verification on login & flag submission (`TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY`), per-IP burst rate limiting, and a **10-second per-team-per-challenge flag cooldown**.
- **CTF Mechanics:**
  - Team + individual member logins, bulk CSV team import, forced password change option.
  - Waves of 5 or single challenges, scheduled releases, drafts, archive, paid/free hints, per-team attempt limits, solved/unsolved + category filters, and linkified challenge descriptions.
  - In-browser Python 3 workspace via Pyodide (`public/pyodide/`).
  - Golden Ticket per-team reward sets and Finals / pitch scoring.
  - Real-time solve feed for players, **Top participants** leaderboard in Admin, and a dedicated **`/#/live`** projector/stage scoreboard + timer view.

## Quick Start

```bash
npm install
npm run dev          # Static demo mode (http://localhost:5173/ctf-core/)
npm test             # Run Vitest suite
npm run build        # Build static bundle
```

### Local Server Mode (API + Frontend)

```bash
npm run api:dev      # Terminal 1: API on :8787 (in-memory KV)
npm run dev:remote   # Terminal 2: Frontend talking to :8787
```

## Deploying for a Live Event (Vercel)

See [docs/VERCEL.md](docs/VERCEL.md) for Upstash Redis + Vercel environment variables (`SESSION_SECRET`, `ADMIN_PASSWORD`, optional `SEED=demo`, `TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY`).

## Where to Reskin UI/UX for Your Event

- **Branding & Footer:** `src/components/ui.tsx` (`Logo`), `src/components/chrome.tsx` (`Footer`), `index.html`.
- **Colors & Fonts:** `tailwind.config.js` and `src/index.css`.
- **Landing & Login Pages:** `src/pages/Landing.tsx` and `src/pages/Login.tsx`.
- **Challenge Card Themes:** `src/components/themes.tsx` (`THEME_INFO` and `ThemeArt`).
- **Default Event Name & Flag Format Placeholder:** `src/data/seed.ts`, `src/pages/Play.tsx`, `src/pages/admin/ChallengeFields.tsx`, `src/pages/admin/Post.tsx`, `src/pages/Faq.tsx`.
