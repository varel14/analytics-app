# AGENTS.md

## Project

Next.js 16 (App Router) academic performance dashboard. React 19, Tailwind CSS v4, Apache ECharts, TypeScript. Currently uses mock data in `lib/mock-data.ts`.

## Commands

```bash
pnpm install          # pnpm, NOT npm (lockfile is pnpm-lock.yaml)
pnpm dev              # dev server at localhost:3000, redirects / to /overview
pnpm build            # production build
pnpm lint             # next lint
```

No test framework is configured. No CI pipeline exists.

## Architecture

- `app/page.tsx` — redirects to `/overview`
- `app/(dashboard)/layout.tsx` — sidebar + top bar shell, wraps all dashboard pages
- `app/(dashboard)/overview/` — trend chart, distribution pie, subject table
- `app/(dashboard)/exploration/` — placeholder
- `app/(dashboard)/action-plan/` — placeholder
- `components/charts/EChart.tsx` — reusable ECharts wrapper (must be client component)
- `lib/mock-data.ts` — demo dataset, will be replaced by CSV/XLSX upload pipeline

## Key conventions

- **Tailwind v4**: Theme tokens defined in `app/globals.css` via `@theme {}`, not a `tailwind.config` file. Custom colors: `brand-*`, `gold-*`, `good-*`, `warn-*`, `risk-*`, `ink-*`, `line-*`, `surface`, `canvas`.
- **Fonts**: Avenir Next (licensed, system-only) falls back to DM Sans (loaded via `next/font/google`). Do not add font imports — font stack is in `globals.css`.
- **Path alias**: `@/*` maps to project root (configured in `tsconfig.json`).
- **ECharts**: Always wrap in `"use client"`. The `EChart` component handles init/resize/dispose lifecycle — use it, don't call `echarts.init` directly.
- **Next.js 16**: Uses App Router exclusively. No `pages/` directory.