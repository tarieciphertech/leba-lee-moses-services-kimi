# Leba Lee Moses Services — Website

"Your Number One Doctor To Save Water" — a full-stack-ready marketing site and service-request
system for a water & plumbing company based in Francistown, Botswana.

## Tech stack

- React 18 + Vite + TypeScript
- Tailwind CSS (custom design tokens — see `tailwind.config.js`)
- Framer Motion for animation
- React Router v6
- lucide-react for icons

## Getting started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Deploy to GitHub Pages

1. Create a GitHub repository named `leba-lee-moses-services-kimi`.
2. Add the remote:

```bash
git remote add origin https://github.com/tarieciphertech/leba-lee-moses-services-kimi.git
```

3. Publish the built site from the `dist` folder to the `gh-pages` branch:

```bash
npm run build
cd dist
git init
git checkout -b gh-pages
git add -A
git commit -m "Deploy to GitHub Pages"
git remote add origin https://github.com/tarieciphertech/leba-lee-moses-services-kimi.git
git push -f origin gh-pages
```

4. In GitHub, enable Pages for the `gh-pages` branch and use the root folder.

## Folder structure

```
src/
 ├── components/    Reusable UI (Navbar, Footer, ServiceCard, FAQ, etc.)
 ├── pages/         Route-level pages, including pages/admin/
 ├── services/      API client + domain services (requests, auth) — backend-ready
 ├── hooks/         useAuth, useSEO
 ├── assets/        Static assets
 ├── layouts/       MainLayout (public site), AdminLayout (dashboard)
 └── utils/         Constants, service icon map
```

## Public pages

- `/` — Home (hero, highlights, why-us, testimonials, FAQ)
- `/about` — Company mission, vision, approach
- `/services` — All 8 services as cards
- `/request-service` — Multi-service booking form with file upload
- `/gallery` — Filterable project gallery (placeholder imagery)
- `/contact` — Contact details, form, map placeholder

## Admin dashboard

- `/admin/login` — demo credentials shown on screen
  - email: `admin@lebaleemoses.co.bw`
  - password: `WaterDoctor2026`
- `/admin` — request overview, search/filter, status management (New → Contacted → Scheduled → Completed)

## Connecting a real backend

All data access goes through `src/services/`:

- `services/api.ts` — base fetch client. Set `VITE_API_BASE_URL` in a `.env` file to point at your
  API (defaults to `/api`).
- `services/requestService.ts` — `POST /requests`, `GET /requests`, `PATCH /requests/:id`. Falls back
  to `localStorage` automatically if no backend is reachable, so the admin dashboard has real demo
  data out of the box.
- `services/authService.ts` — `POST /auth/login`, JWT stored in `localStorage`. Falls back to the
  demo credentials above until a real auth backend exists.

Once your API is live, these fallbacks stop triggering automatically — no component code needs to
change.

## Replacing placeholder content

- Swap phone/email/address/hours in `src/utils/constants.ts` (`COMPANY` object).
- Gallery images are currently styled placeholders (`src/pages/Gallery.tsx`) — replace with real
  photos from `src/assets/`.
- The Google Maps block in `src/pages/Contact.tsx` is a placeholder — swap in an embedded iframe
  once you have a Maps API key / place ID.
- `og-cover.jpg` referenced in `index.html` should be added to `public/` before going live.
