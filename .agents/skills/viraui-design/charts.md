# Charts (`@viraui/charts`)

Compose data viz in **app code** from token-styled visx primitives. Package ships **no** `LineChart`/`BarChart`/`PieChart`/`DonutChart`/`RadarChart`/`ResponsiveChart`.

**Authority:** installed `@viraui/charts/specs/*` (index-first) — same publish model as `@viraui/react/specs`. This file is router + install gate — not second API encyclopedia.

## When to load (mandatory)

Load this ref when **any** of these fit — even if user never names `@viraui/charts`, visx, or this skill:

- Chart/graph/plot/series/sparklines
- Data visualization/“visualize metrics”/“represent data as …”
- Dashboard/analytics/KPI widgets that need chart
- Pie/donut/radar/spider/bar/line/area/stacked/cartesian viz
- Temptation to ship packaged `*Chart` wrapper or invent `--vui-charts-*`

Hub already listed? Still open this file before inventing SVG structure.

## Missing package gate (before specs)

1. Check consumer `package.json`/`node_modules` for `@viraui/charts`.
2. **Missing** → install defaults unless consumer named another chart stack:

```bash
pnpm add @viraui/charts @visx/visx
```

(`react`/`react-dom` already required by ViraUI.) Single visx peer = **`@visx/visx`** (meta). Do **not** install every `@visx/<pkg>` as separate peers.

3. Theme + `@viraui/react/preflight.css` must already exist (**viraui-setup**). Charts does **not** ship theme CSS or `--vui-charts-*`.
4. **Then** open installed specs (next section). Do not compose from memory or monorepo source.

First-time app bootstrap asking “will you use charts?” → **viraui-setup** [bootstrap.md](../viraui-setup/bootstrap.md) (same default install on yes).

## Specs first (mandatory)

Resolve from **installed** package — co-versioned with code in use. Prefer package exports; on disk under typical install:

| Export/path | Role |
| ----------------------------------------- | ------------------------------------------ |
| `@viraui/charts/specs/PROTOCOL.md` | Authority order |
| `@viraui/charts/specs/index.xml` | Navigation index |
| `@viraui/charts/specs/activity-hints.xml` | Activity → unit load lists |
| `@viraui/charts/specs/*` | Foundation + domain + `patterns/compose-*` |

On disk: `node_modules/@viraui/charts/dist/specs/…`.

1. Open `index.xml` before any domain unit.
2. Follow `activity-hints.xml` (`bootstrap`, `compose-chart`, `implement-domain`, `responsive-size`).
3. Load only named units (`foundation/*`, `components/<id>/*`, `patterns/compose-*.xml`).
4. Verify types/upstream visx docs **after** units. Stories = examples only.

Package `PROTOCOL.md` wins on discovery order. Skills must not restate prop tables that live in units.

**FORBIDDEN:** `ls`/`rg`/`grep` charts `dist/**` or `*.d.ts` before index + target units; using `vira-ui` clone or this skill as API authority when `node_modules/@viraui/charts` is present.

## Import

```ts
import { LinePath, AxisBottom, GridRows, scaleLinear } from '@viraui/charts';
```

| Kind | Examples | Behavior |
| -------------- | ----------------------------------------------------------------------- | --------------------------------------------------------------- |
| Styled | `LinePath`, `Bar`, `Axis*`, `Grid*`, `Tooltip`, `Legend*`, … | Token prop defaults; consumer props win |
| Passthrough | `scaleLinear`, `Group`, `useParentSize`, `ParentSize`, tooltip hooks, … | Re-export only — no Vira paint |
| Preflight-safe | `ScaleSVG` | Charts wrapper (raw visx collapses under preflight `svg` rules) |

Domain units under `components/<id>/` (shape, axis, grid, tooltip, legend, responsive, heatmap, …).

## Name collisions

Charts `Text`/`Stack`/`Grid` = **visx**. Specs: `foundation/collisions.xml`.

```ts
import { Stack as ViraStack } from '@viraui/react';
import { Stack as VisxStack, LinePath } from '@viraui/charts';
```

## Defaults & overrides

Specs: `foundation/defaults.xml` + domain `props.xml`. Override with same props:

```tsx
<LinePath data={data} x={…} y={…} stroke="var(--color-acid-40)" />
```

| Surface | Default paint |
| ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| Series stroke/fill | `--global-contrast` stroke + `--global-primary` fill for opaque marks (bar/point). Multi-series / area / radar → raw `--color-*-40` + translucent oklab alpha (24–28%); prefer raw ramp over `--highlight-*`. `Area`/`AreaClosed`: gradient + top edge default; stacked = translucent path + `LinePath` |
| Grid/axis line/ticks | `--global-contrast` |
| Axis/legend/annotation chrome labels | `--global-muted` |
| Point/series numbers & labels (`Text`) | `--global-foreground` |

Do **not** invent charts CSS token layer or package composed chart.

## Radar fill (hard rule)

Radar series area is always translucent — `fill="oklab(from <series-token> l a b / 24%)"`, 28% max for one series, 20–24% when series overlap. Track (webs/spokes) and series stroke stay full opacity. Never use `seriesFill` / `var(--global-primary)` / an opaque `--color-*-40` as polygon fill, and never whole-shape `opacity` (it fades the stroke too). Prefer `patterns/compose-radar-lines.xml` when fills would still obscure crossing series.

## Mobile Cartesian (prefer)

On **mobile/narrow/touch**, all **Cartesian** charts (line, area, bar) prefer same Health-style shell — do **not** default to desktop floating tooltips:

1. Open `foundation/usage.xml` + `patterns/compose-cartesian-mobile.xml` (default shell; swap series mark only).
2. Selection readout **above** plot (eyebrow + value + unit + date).
3. Dense domain: scroll category axis; value axis sticky outside scrollport.
4. Less clutter: thin ticks/grids, scrubber + active mark; sticky touch selection (never clear on `pointerleave` for touch).

Desktop/wide hover cards stay on `compose-line`/`compose-area*`/`compose-bar*` + `TooltipWithBounds`.

## Compose (load patterns)

| Need | Specs unit |
| ---------------------------- | ---------------------------------------------------------------- |
| Line (desktop/wide hover) | `patterns/compose-line.xml` |
| Mobile Cartesian (default) | `patterns/compose-cartesian-mobile.xml` + `foundation/usage.xml` |
| Area (single series) | `patterns/compose-area.xml` |
| Area step | `patterns/compose-area-step.xml` |
| Area overlapping + gradient | `patterns/compose-area-gradient.xml` |
| Area stacked + legend | `patterns/compose-area-stacked.xml` |
| Area 100% stacked/expand | `patterns/compose-area-stacked-expanded.xml` |
| Area dense daily | `patterns/compose-area-dense.xml` |
| Area with Y axis labels | `patterns/compose-area-axes.xml` |
| Bar (simple vertical) | `patterns/compose-bar.xml` |
| Bar horizontal | `patterns/compose-bar-horizontal.xml` |
| Bar clustered/multiple | `patterns/compose-bar-multiple.xml` |
| Bar stacked + legend | `patterns/compose-bar-stacked.xml` |
| Bar tooltip body variants | `patterns/compose-bar-tooltip.xml` |
| Bar value labels | `patterns/compose-bar-label.xml` |
| Bar horizontal in-bar labels | `patterns/compose-bar-label-horizontal.xml` |
| Bar mixed-color horizontal | `patterns/compose-bar-mixed-horizontal.xml` |
| Bar mixed + active outline | `patterns/compose-bar-mixed.xml` |
| Bar positive/negative | `patterns/compose-bar-negative.xml` |
| Bar dense daily | `patterns/compose-bar-dense.xml` |
| Pie (simple + tooltip) | `patterns/compose-pie.xml` |
| Pie external value labels | `patterns/compose-pie-label.xml` |
| Pie in-slice labels | `patterns/compose-pie-label-list.xml` |
| Pie + legend | `patterns/compose-pie-legend.xml` |
| Donut/center text | `patterns/compose-pie-donut.xml` |
| Pie concentric rings | `patterns/compose-pie-stacked.xml` |
| Pie interactive selection | `patterns/compose-pie-interactive.xml` |
| Radar (spider + tooltip) | `patterns/compose-radar.xml` |
| Radar vertex markers | `patterns/compose-radar-dots.xml` |
| Radar stroke-only multi | `patterns/compose-radar-lines.xml` |
| Radar value labels | `patterns/compose-radar-labels.xml` |
| Radar grid variants | `patterns/compose-radar-grid.xml` |
| Radar multi-series tooltip | `patterns/compose-radar-multiple.xml` |
| Radar + legend | `patterns/compose-radar-legend.xml` |
| Parent/window | `patterns/compose-responsive.xml` + `components/responsive/*` |

Activity `compose-chart`/`responsive-size` in `activity-hints.xml`. Responsive sizing: prefer `debounceTime={0}`; positive debounce only for many-chart/heavy UIs — ask if unsure (authority: `components/responsive/usage.xml`). CSS-capable part spacing (`LegendItem`/`LegendLabel` `margin`, tooltip padding, …): prefer `var(--space-*)` e.g. `margin="0 var(--space-s) 0 0"`; bare `px` only for fixed literals — plot `Group` margins stay numbers (authority: `foundation/usage.xml` + `components/legend/usage.xml`).

## Deferred

Brush, zoom, drag, bounds, voronoi, threshold, stats, wordcloud, network, sankey, chord, geo, xychart, hard-coded Gradient\* presets, shape `Link*` — import `@visx/*` directly. Specs: `foundation/exports.xml`.

## A11y

Specs `foundation/a11y.xml` + domain `a11y`. Name chart; token contrast for tooltip/legend. Full APG → **viraui-a11y**.

## Related

- Layout around chart → `@viraui/react/specs` (`Stack`/`Surface`)
- First-time bootstrap charts ask → **viraui-setup** [bootstrap.md](../viraui-setup/bootstrap.md)
- Maintainer inventory: `vira-ui` `specs/017-charts-package/contracts/`
