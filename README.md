# Next.js Starter

Next.js 15 (App Router) + TypeScript + Tailwind CSS + ESLint.

## Run
```bash
npm install
cp .env.example .env.local
npm run dev        # http://localhost:3000
```

## Scripts
- `npm run dev` – dev server (Turbopack)
- `npm run build` / `npm start` – production
- `npm run lint` / `npm run typecheck`

## Structure
```
src/
  app/          routes, layout, loading/error/not-found, api/health, robots, sitemap
  components/   shared UI
  lib/          config & helpers
  middleware.ts
```
