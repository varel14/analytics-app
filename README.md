# Learnlytics — Academic Performance Analyser

Initial layout scaffold. Next.js 16 (App Router) + Tailwind CSS v4 + Apache ECharts.

## Run it

```bash
pnpm install
pnpm dev
```

Then open http://localhost:3000 — it redirects straight to `/overview`.

## Structure

```
app/
  layout.tsx              root layout
  page.tsx                redirects to /overview
  (dashboard)/
    layout.tsx             sidebar + top bar shell, wraps all 3 pages
    overview/page.tsx       trend line chart + distribution pie chart + subject table
    exploration/page.tsx    empty placeholder
    action-plan/page.tsx    empty placeholder
components/
  Sidebar.tsx
  TopBar.tsx
  SubjectTable.tsx
  KpiCards.tsx
  charts/
    EChart.tsx              thin reusable Apache ECharts wrapper
    PerformanceTrendChart.tsx
    PerformanceBandsChart.tsx
lib/
  mock-data.ts              demo dataset for the Overview page
```

## Design tokens (in `app/globals.css`, via Tailwind v4 `@theme`)

- `brand-500` `#3b4ecc` — primary color, used for active nav state, chart lines, links
- `gold-500` `#c9973a` — opportunity / attention accent
- `good-600` `#2f8a6d` / `warn-600` `#c9973a` / `risk-600` `#b8483f` — status colors for pass rate, trend, risk bands
- Surfaces: `surface` (#ffffff) on `canvas` (#f7f9f8), white-mode throughout

## Fonts

HelveticaNeue is a licensed font, not distributable via Google Fonts. It's declared
in the font stack (`app/globals.css`) so it's used automatically on any machine that
has it installed. The fallback is system sans-serif, ensuring the product looks correct
out of the box with zero extra setup.

## Next steps

- Wire `/exploration` to class/student drill-down (filter by class, subject, student)
- Wire `/action-plan` to the recommendation engine (ranked interventions per student/class)
- Replace `lib/mock-data.ts` with the parsed CSV/XLSX upload pipeline
