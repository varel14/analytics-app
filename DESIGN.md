# Design Directives — Analytics Dashboard
Source: dashboard inspiration image (e-commerce admin, "Shopeers" style)
Stack: Next.js + Tailwind + shadcn/ui

---

## 1. Design tokens

### Color palette

| Token | Hex (approx) | Usage |
|---|---|---|
| `--background` | `#F4F5FA` | App canvas, light lavender-gray |
| `--surface` | `#FFFFFF` | Cards, sidebar, topbar |
| `--primary` | `#4C5FF0` | Active nav state, chart line, links, primary accents |
| `--primary-foreground` | `#FFFFFF` | Text/icons on primary |
| `--primary-tint` | `#EEF0FE` | Active nav pill background, light icon chips |
| `--ink-900` | `#1B1D28` | Headings, primary text |
| `--ink-600` | `#6B7080` | Secondary/muted text, labels |
| `--ink-300` | `#B8BCC8` | Placeholder text, disabled |
| `--border` | `#ECEDF3` | Card borders, dividers, input borders |
| `--success` | `#22C55E` | Positive deltas, "sold" badges, gauge fill |
| `--success-tint` | `#E9F9EF` | Success badge background |
| `--danger` | `#EF4444` | Negative deltas |
| `--danger-tint` | `#FDECEC` | Negative badge background |
| `--warning` | `#F59E0B` | Third data segment (e.g. "at risk" bar), premium card accent |
| `--dark-cta` | `#14161F` | "Invite"-style solid dark button, promo card background |

Icon chips (small colored circular/rounded-square backgrounds behind KPI icons) each get their own pastel tint: blue, violet, red, green — all at ~10–12% opacity of their base hue, icon at full saturation.

### Typography

- Font: Inter (or Geist Sans) — clean geometric grotesque, matches shadcn defaults.
- Numeric/metric values: bold, tabular-nums, larger scale (24–28px) — these are the visual anchors of every card.
- Card titles: 13–14px, medium weight, `--ink-600`.
- Body/table text: 13px regular, `--ink-900` primary column / `--ink-600` secondary column.
- Deltas (e.g. "+13.6%"): 12px medium, colored pill.

### Radius & elevation — **important constraint**

- **Do not use fully-rounded (pill) buttons.** Buttons use a moderate radius: `rounded-md` (~8px), not `rounded-full`.
- Cards: `rounded-2xl` (~16–20px) — this is where the roundedness lives, not on buttons.
- Inputs / dropdown triggers: `rounded-md`, matching buttons.
- Icon chips (KPI icons, avatar): `rounded-lg` (~10px), not circular, except the user avatar which stays circular.
- Shadows: very soft, low-opacity (`shadow-sm`, e.g. `0 1px 2px rgba(16,24,40,0.04)`), no hard drop shadows. Cards read as "resting" on the background rather than floating.
- Borders: 1px hairline `--border` on every card in addition to shadow — gives crispness on the light background.

### Spacing

- Page padding: 24–32px outer margin.
- Grid gap between cards: 16–20px.
- Card internal padding: 20–24px.

---

## 2. Layout structure

```
┌──────────┬───────────────────────────────────────────────────┐
│          │  Topbar: search · date range · add widget · Invite│
│ Sidebar  │  · bell · avatar                                  │
│ (fixed,  ├───────────────────────────────────────────────────┤
│ ~260px)  │  "Dashboard" heading                               │
│          │                                                    │
│  logo    │  [KPI] [KPI] [KPI] [KPI]   ← 4-col row             │
│  nav     │                                                    │
│  groups  │  [ Total Profit chart  2/3 ] [ Most Day Active 1/3]│
│          │  [ + customer segment bar  ] [ Repeat Rate gauge  ]│
│  promo   │                                                    │
│  card    │  [ Best Selling Products table 2/3 ] [ AI card 1/3]│
└──────────┴───────────────────────────────────────────────────┘
```

Main content is a 12-column responsive grid (`grid-cols-12 gap-5`):
- KPI row: 4 cards, `col-span-3` each (collapse to 2-col on tablet, 1-col on mobile).
- Row 2: chart card `col-span-8`, side card `col-span-4`.
- Row 3: table card `col-span-8`, AI assistant card `col-span-4`.

---

## 3. Component inventory (shadcn/ui mapping)

### Sidebar
- Container: plain `div`, `bg-surface`, right hairline border, full viewport height, fixed.
- Logo row: icon mark (rounded-lg chip, primary color) + wordmark, medium weight.
- Nav sections: two groups — un-labeled top group (Dashboard, Orders, Products, Customers, Content, Online Store) and a labeled "Finances" group (Invoices, Transactions, Reports, Analytics, Discounts) with a small uppercase muted section label.
- Nav item: `Button variant="ghost"` full width, `justify-start`, icon + label, `rounded-lg`.
  - Active state: `bg-primary-tint text-primary`, icon also primary.
  - Inactive: `text-ink-600`, hover `bg-background`.
- Bottom promo card: dark (`--dark-cta`) rounded-2xl card, small icon/illustration, "Upgrade to Premium" title, one-line subtext, full-width `Button` (solid white on dark, `rounded-md`).
- Footer group below nav, above promo: Settings, Help & Support as the same ghost nav item pattern.

### Topbar
- `Input` with search icon (shadcn `Input` + leading icon), `rounded-md`, muted border, placeholder "Search anything...".
- Date range trigger: `Button variant="outline"` with calendar icon + text ("Jan 1, 2025 – Feb 1, 2025") + a muted "Last 30 days" chip inside or beside it. Implement as a `DropdownMenu` or `Popover` trigger.
- "Add widget": `Button variant="outline"` with `+` icon, `rounded-md`.
- "Invite": `Button variant="default"` solid dark (`--dark-cta`), `rounded-md` — the one high-contrast CTA in the topbar.
- Notification bell: `Button variant="ghost" size="icon"`, small unread dot.
- Avatar: shadcn `Avatar`, circular (the one deliberate exception to the no-full-round rule).

### KPI cards (×4: Page Views, Visitors, Click, Orders)
- `Card` component, `rounded-2xl`, hairline border, `p-5`.
- Header row: icon chip (`rounded-lg`, pastel tint background, colored icon) + label (`text-ink-600 text-sm`) + trailing delta `Badge` (green/red tint, up/down arrow glyph, e.g. `+13.6%` / `-13.5%`).
- Value: large bold number below, tabular-nums.

### Total Profit card (large, left)
- `Card`, spans 2/3 width.
- Header: "Total Profit" label + big `$446.7K` value + green delta badge "+24.6%" + muted "vs last month" caption.
- Chart: smooth area/line chart (Recharts or ECharts), primary-colored line with soft gradient fill fading to transparent, minimal/no gridlines, subtle x-axis labels only.
- Footer strip inside the same card: 3 mini stat groups side by side (e.g. Customers `2.884`, `1.432`, `562`), each with a label, a bold count, and a thin horizontal segmented/progress bar in its own accent color (blue / green / orange) — represents proportion of a whole.

### Most Day Active card (right, top)
- `Card`, compact bar chart (Recharts), 7 bars (Sun–Sat abbreviated to single letters), one bar (the peak day) highlighted in `--primary` and taller, rest in a light neutral tint; a floating tooltip/value label (e.g. `$182`) pinned above the highlighted bar.

### Repeat Customer Rate card (right, below)
- `Card`, circular gauge/donut (semi-circle or full radial progress) centered, big bold percentage in the middle (`68%`), thin caption below ("X% higher than last month" or similar), gauge arc in `--success` on a light track color.
- A `Button variant="link"` or `variant="ghost" size="sm"` "Show details" at the bottom, right- or center-aligned.

### Best Selling Products (large table, bottom left)
- `Card` wrapping a shadcn `Table`.
- Header row: title "Best Selling Products" + `Button variant="outline" size="sm"` action (e.g. "View all") top-right of the card header — consistent with the Total Profit card header pattern.
- Columns: Product (thumbnail `rounded-lg` image + name, truncated), ID/code (muted), Price, Sold (count with `Badge` in success tint), Revenue (bold, `--success` colored text).
- Row hover: subtle `bg-background` highlight, no heavy zebra striping — keep it airy.

### AI Assistant card (bottom right)
- `Card`, mostly empty/minimal — a small label "AI Assistant" top-left, and a large glossy gradient sphere/orb graphic (blue gradient, soft highlight) centered — reads as a teaser/entry point rather than a data card. Could be built as an animated CSS radial-gradient circle with a subtle pulse, acting as an affordance to open a chat panel.

---

## 4. Interaction & state notes

- Active nav item is the only place using a filled tint background in the sidebar — everything else stays flat until hover.
- Positive/negative deltas always pair a colored `Badge` (tint background, full-saturation text) with a directional arrow glyph, never color alone.
- All buttons — including the dark "Invite" CTA and the promo card's CTA — share the same `rounded-md` radius; only cards and image thumbnails use larger radii. Do not default to shadcn's `rounded-full` badges/buttons here.
- Charts use minimal chrome: no heavy axis lines, no legends where a direct label works, soft gridlines only where they aid reading (or omitted entirely, as in the profit chart).
- Card headers are consistently: title + optional muted subtext on the left, one optional action (button/link/dropdown) on the right.

---