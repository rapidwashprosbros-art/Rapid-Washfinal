# Rapid Wash

A single-page marketing and lead-capture website for Rapid Wash, a professional pressure washing company in Smith County, TN.

## Run & Operate

- `pnpm --filter @workspace/rapid-wash run dev` — run the frontend (Vite, port assigned by workflow)
- `pnpm --filter @workspace/api-server run dev` — run the API server (port 8080)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React + Vite, Tailwind CSS, Framer Motion, react-hook-form
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod, drizzle-zod
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)

## Where things live

- `artifacts/rapid-wash/` — React single-page landing site
  - `src/pages/LandingPage.tsx` — main page assembling all sections
  - `src/components/sections/` — individual section components (Header, Hero, QuoteForm, etc.)
  - `src/index.css` — brand theme variables (Outfit font, navy/blue palette)
- `artifacts/api-server/src/routes/leads.ts` — POST /api/leads and GET /api/leads
- `lib/db/src/schema/leads.ts` — leads table schema
- `lib/api-spec/openapi.yaml` — API contract (source of truth)
- `attached_assets/` — logo, project photos, brand assets

## Brand

- Font: Outfit (Google Fonts)
- Primary: hsl(199 89% 48%) — bright sky blue
- Secondary: hsl(222 47% 11%) — dark navy
- Phone: (629) 301-1813 | Email: rapidwashprosbros@gmail.com
- Service area: Smith County, TN & Surrounding Areas

## Architecture decisions

- Single-page app with anchor-linked sections (no client-side routing beyond `/`)
- Lead form POSTs to `/api/leads` and stores in PostgreSQL; success state replaces form with confirmation
- All brand images imported via `@assets` Vite alias pointing to `attached_assets/`
- Framer Motion scroll-triggered animations (useInView, once: true) for each section

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

- `@assets` alias in vite.config.ts points to `../../attached_assets` — use it for all image imports
- Do not use deep imports from `@workspace/api-client-react/src/generated/...` — use the barrel `@workspace/api-client-react`
- `zod` must be in `dependencies` of `api-server` (not just devDependencies) for esbuild bundling

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
