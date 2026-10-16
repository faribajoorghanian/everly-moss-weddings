# Everly & Moss Weddings

A fictional boutique luxury wedding planning and event design studio — a
one-page editorial website built with React + Vite.

## Stack

- Vite + React 19
- Modern CSS (custom properties, grid, fluid type via `clamp`)
- Google Fonts: Cormorant Garamond (display serif) + Jost (sans)
- No other runtime dependencies

## Getting started

```bash
npm install
npm run dev      # local development server
npm run build    # production build into dist/
npm run preview  # serve the production build locally
```

## Structure

```
public/images/        photography (served as static assets)
src/
  content/            content layer (see "Admin panel & content" below)
  components/         one component + stylesheet per public section
  hooks/useInView.js  IntersectionObserver hook powering scroll reveals
  styles/global.css   design tokens, reset, typography, shared primitives
  router/usePath.js   tiny History-API routing (site + /admin)
  admin/              CMS dashboard (login, shell, section editors)
  App.jsx             routes /admin to the dashboard, everything else to the site
```

## Admin panel & content

Open **`/admin`** to manage all website content without touching the source
code. Demo credentials (shown on the login screen):
`admin@everlyandmoss.com` / `everly-moss`.

- **Single source of truth** — `src/content/defaultContent.js` holds the
  original content; `src/content/ContentProvider.jsx` serves it to every
  public component and to the admin. Edits made in the admin appear on the
  public site immediately.
- **Persistence (prototype)** — `src/content/persistence.js` saves content to
  `localStorage`. To move to a real backend later, re-implement its three
  functions (`load`/`save`/`clear`) against your API — nothing else changes.
- **Rich text** — wrap words in `*asterisks*` to get the italic serif accent
  used across the site.
- **Media** — the reusable image picker offers the bundled site library,
  browser uploads (stored as data URLs, 400 KB prototype limit) and
  paste-a-URL. Manage uploads under Admin → Media.
- **Backup** — Settings → Export/Import JSON, or reset to the original
  content.

### Authentication — PROTOTYPE ONLY

The `/admin` login is a cosmetic gate for this demo: credentials live in the
client bundle (`src/admin/auth.js`) and the session flag sits in
`sessionStorage`. **It is not production security** — anyone can read the
code or bypass the check entirely. A production deployment would need:

- server-side authentication (hashed credentials, never in client code)
- httpOnly + Secure session cookies, server-authorized write APIs
- rate limiting, HTTPS, and real media storage (e.g. S3)

The persistence adapter is the single integration point for those APIs.

## Design notes

- Palette: Ivory `#F7F3EA` (dominant), Deep Forest Green `#263B32` (type,
  buttons, dark sections), Warm Sand `#D8C8AE` and Soft Sage `#A8B5A0`
  (accents), Warm White `#FCFAF5` (tinted sections).
- Scroll reveals use `IntersectionObserver` and are disabled under
  `prefers-reduced-motion`.
- Photography: Unsplash images served locally from `public/images`.

All content is fictional and created for demonstration purposes.
