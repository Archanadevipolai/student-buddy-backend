# Student Buddy — Frontend

React + JavaScript (JSX) frontend for the existing Student Buddy Node/Express/MongoDB backend in this repository.

> Phase 0 delivered the foundation (design system, layout shell, routing, component library). Phase 1 adds authentication against the existing `/api/auth` routes. Feature screens are still placeholders and there is no mock data anywhere.

## Stack

React 19 · JavaScript (no TypeScript) · Vite · Tailwind CSS · React Router · Axios · Recharts · Lucide React

## Getting started

```bash
cd frontend
npm install
cp .env.example .env
npm run dev     # http://localhost:5173
npm run build
npm run preview
npm run lint
```

Node 22 is required (`.nvmrc`); `nvm use` picks it up.

## Backend connection

The base URL is `VITE_API_URL` (default `/api`). In dev, `/api` is proxied by Vite to the Express server (`VITE_API_PROXY_TARGET`, default `http://localhost:5000`), so no CORS change is needed. Start the backend with `npm run dev` from the repository root.

The backend also needs `CLIENT_URL=http://localhost:5173` in its `.env` so the emailed verification and reset links point at this app.

- `src/api/axiosClient.js` — the single axios instance (bearer token + 401 handling).
- `src/api/endpoints.js` — a mirror of the routes in `src/routes/*.routes.js`. Never invent endpoints; add them here first.
- `src/services/*.js` — one module per backend router.

## Authentication

`AuthContext` owns the session. The token and user are cached in localStorage (`sb.token` / `sb.user`) and the profile is re-fetched from `GET /api/user/me` on boot, so a revoked token signs the user out before any protected screen renders.

Requests get `Authorization: Bearer <token>` from a request interceptor. A 401 from any non-`/auth` route clears the session and bounces to `/login`; a 401 from `/auth/login` is a wrong-password form error and deliberately does not sign anyone out.

`ProtectedRoute` wraps the app shell and `PublicOnlyRoute` keeps signed-in users off the auth screens. `/verify-email/:token` stays open to both.

## Structure

```
src/
  api/         axios client + endpoint map
  components/  common building blocks
  components/ui/  the reusable UI kit
  context/     Auth, UI shell and Toast providers
  hooks/       shared hooks (useAuth, useToast, useUI, media queries…)
  layouts/     AppLayout, AuthLayout, Sidebar, Header, MobileNavigation
  pages/       route screens
  routes/      route tree, paths and navigation config
  services/    API calls grouped by backend router
  styles/      Tailwind entry + design tokens
  types/       JSDoc typedefs mirroring the Mongoose models
  utils/       formatting, storage and class-name helpers
```

## Design system

Tokens live in two places that must stay in sync: `tailwind.config.js` (utilities) and `src/styles/tokens.js` (JS access, e.g. Recharts). Visit `/design-system` in the running app for a live styleguide of every component, color and type scale.

Palette: cream `#F8F1E6` background, `#FFF9F1` cards, coral `#FF7A45` for primary actions and active states, peach `#FFB07C` / `#FFD8BD` for highlights, `#171717` text with `#77716B` muted.

## Responsiveness

Desktop keeps a collapsible left sidebar with a sticky header; tablet collapses it to an icon rail; mobile uses a slide-out drawer plus a bottom tab bar, and tables re-render as stacked cards to avoid horizontal overflow.
