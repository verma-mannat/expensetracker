# Finwise — Expense Tracker

A clean, understated-premium personal finance dashboard: track transactions, budgets,
goals, reminders, analytics, and reports. Built with a fast Vite + React front end and a
fully theme-aware (light / dark) design system.

## Tech stack

- **Vite 8** + **React 19** (front end, TypeScript `.tsx`)
- **Tailwind CSS v4** via the `@tailwindcss/vite` plugin — design tokens live in
  [`src/index.css`](src/index.css) inside an `@theme` block (there is **no** `tailwind.config.js`)
- **react-router-dom v7** (`createBrowserRouter`, nested routes under `AppLayout`)
- **motion** (`motion/react`) for animation
- **chart.js** + **react-chartjs-2** for charts
- **lucide-react** icons, **react-hot-toast** notifications
- Optional **Express + MongoDB** backend under [`backend/`](backend/)

## Features

- Light / dark theme with a `.dark` class toggle, OS-preference fallback, `localStorage`
  persistence, and no flash-of-wrong-theme on load
- Responsive shell: desktop sidebar → tablet icon rail → mobile slide-in drawer
- Subtle motion polish: staggered card entrances, animated counters & progress bars,
  glassmorphism, a floating action button, and shimmer loading skeletons
- Dashboard, Transactions, Analytics, Budgets, Reports, Calendar, Goals, Achievements,
  Profile, Settings

## Local development

```bash
npm install
npm run dev        # start Vite dev server (http://localhost:5173)
```

Other scripts:

```bash
npm run build      # production build → dist/
npm run preview    # preview the production build locally
npm run lint       # run ESLint
```

### Backend (optional)

The front end talks to an API at `http://localhost:5000/api`. To run the backend:

```bash
cd backend
cp .env.example .env   # then fill in real values
npm install
npm run dev
```

## Environment variables

- **Front end:** any variable exposed to the browser **must** be prefixed `VITE_`
  (e.g. `VITE_API_URL`) and accessed via `import.meta.env.VITE_API_URL`. Set these in the
  **Vercel dashboard** (Project → Settings → Environment Variables). Never commit them.
- **Backend:** secrets live in `backend/.env` (gitignored). See
  [`backend/.env.example`](backend/.env.example) for the required keys. The backend is a
  separate service — deploy it on a Node host (Render, Railway, Fly, etc.), not on Vercel's
  static front-end deployment.

> ⚠️ `.env` files are gitignored. Do not commit real secrets. If a secret is ever committed,
> rotate it — removing it from tracking does not remove it from git history.

## Deployment (Vercel)

This is a static SPA. [`vercel.json`](vercel.json) rewrites all routes to `/index.html` so
deep links (e.g. `/budgets`) don't 404 on refresh.

1. Push the repo to GitHub.
2. In Vercel, **Add New → Project** and import the repo.
3. **Framework preset:** Vite.
4. **Build command:** `npm run build` — **Output directory:** `dist`.
5. Add any `VITE_`-prefixed environment variables under Settings → Environment Variables.
6. **Deploy.**
