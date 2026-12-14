---
name: viraui-design
description: >-
  Use when building, editing, debugging, or styling any UI in a ViraUI /
  @viraui/react consumer app — forms, overlays, page or shell layout, spacing,
  typography, icons, charts / graphs / plots / data viz / KPI series
  (@viraui/charts + @visx/visx), responsive or RTL, compounds, visual polish —
  even if the user never names Vira, @viraui/react, @viraui/charts, or this
  skill. Also use for layout shift, CLS, jumpy content, janky loading, flicker
  on load, buttons that move on click, or reserving image/skeleton/async space;
  when tempted to invent CSS/Tailwind/raw flex, caption classes, packaged
  LineChart wrappers, or restyle controls instead of public props/parts —
  including structural / new-DOM / CSS coverage plans (not micro prop tweaks)
  and rewrite passes. Load for login/settings/dashboard, Dialog/Menu/Toast,
  Stack/Surface/Grid/Masonry, icon-only controls, or props-vs-CSS questions.
license: MIT
metadata:
  author: Vira Software
  version: '2026.12.02.4'
---

# viraui-design

Thin router for `@viraui/react` (+ charts → `@viraui/charts`). When UI/task fit is ~1%+, **read this hub before JSX, CSS, or invented props.** Durable API → package specs; skill pages = discipline only. Any Agent Skills host — same hub, same gates.

## Before anything — skills update gate

**Once per chat session** (first `viraui-*` hub load). Skip if this session already recorded `skills update: current|updated|declined|skipped`.

1. Run `npx skills check --source vira-soft/viraui-skills` (fallback: `npx skills check`).
2. Updates available → **STOP**. Ask whether to update `viraui-*` skills now. Do not start task work.
3. Yes → `npx skills update -y --source vira-soft/viraui-skills`, then **re-read this hub** from the new install. Cite `skills update: updated`.
4. No → cite `skills update: declined` and continue.
5. Already current → cite `skills update: current`. Check failed / offline / CLI missing → cite `skills update: skipped — check failed` and continue (do not block the task).

Never run `skills update` without an explicit yes.

## Step 0 — size gate → coverage plan (when needed) + CSS rewrite

**1. Size gate (always, one line in chat):** `size: micro | structural`. Unsure → **structural**.

| `micro` (skip coverage plan)                                                                                  | `structural` (emit plan before edit)                                                                                                                                                        |
| ------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Swap existing prop/token/copy on an existing root; no new children/DOM; no new CSS/Tailwind/`style`/className | New DOM/subtree, new screen/section, restructure/wrap/unwrap, new layout/compound, new parts; **or any** new CSS/utility/`style`/className on/around Vira roots (even if brief says “tiny”) |

**2. Coverage plan — only if `structural`.** Compact bullets (need → prop/part | CSS?) — not a long table. Fast path → [styling.md](styling.md). Then: open each touched surface’s `props.xml` + `usage.xml` **once** → prop/part if covered → else `--vui-*` → else minimal CSS for uncovered app-chrome / express ask. Opening a CSS module before plan + units = fail. “Caption / logo strip — class is faster” = fail — [red-flags.md](red-flags.md).

**3. `micro`:** no plan. Cite `coverage plan: skipped — micro` in ship report. Still confirm prop in units if unsure. Props-before-CSS still holds — do not “micro” a CSS one-liner.

**CSS rewrite (mid-draft, mandatory):** any new CSS/utility/`style` on/around Vira roots → inventory → prop/part/`--vui-*`/justify/**delete**. Leftovers = critical. Detail → [styling.md](styling.md), [verify.md](verify.md).

## Stance: compose WITH the system

Build from Vira **parts + public props**. Index → units before JSX/CSS. Custom CSS = **app chrome** only (or express ask). Missing globals → **viraui-setup**. Vague → [symptoms.md](symptoms.md). Excuses → [red-flags.md](red-flags.md) (**read with hub**).

## Mandatory load

| Signal                                                             | Action                                                                                               |
| ------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------- |
| Any `@viraui/react` compose/edit/debug/style                       | Read this hub first                                                                                  |
| User never said “viraui-design”                                    | Still load — description is discovery only                                                           |
| Any UI compose/edit                                                | **Size gate** first; **coverage plan** only if `structural` — then props/JSX; CSS only for uncovered |
| Any UI CSS/Tailwind/visual `style` edit                            | Forces `structural` + plan; **CSS rewrite pass** before polish/done — even without naming this skill |
| Chart/graph/plot/data viz/KPI series/pie·donut·radar·bar·line·area | [charts.md](charts.md) → install `@viraui/charts` + `@visx/visx` if missing → `@viraui/charts/specs` |
| Screen compose (forms, shell, overlays, chrome)                    | Also [accessibility.md](accessibility.md)                                                            |
| Media / async / skeleton / live counts on structural screens       | [layout-shift.md](layout-shift.md) prevention — reserve final size                                   |
| CLS / jumpy content / layout-shift audit or fix                    | [layout-shift.md](layout-shift.md) hunt + [layout-shift-catalog.md](layout-shift-catalog.md)         |
| Transitions/hover-press/overlay motion CSS                         | **viraui-motion** hub + one ref                                                                      |
| Missing global styles                                              | **viraui-setup** before CSS workarounds                                                              |
| Explicit APG audit/SR-keyboard debug                               | **viraui-a11y**                                                                                      |
| After JSX/CSS — before claiming done                               | Cite plan or `skipped — micro` + CSS rewrite 0 → **Read [verify.md](verify.md)**; emit ship report   |

## Action router

| Need                                                                | Read                                                                                 |
| ------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| Vague intent/anti-pattern                                           | [symptoms.md](symptoms.md)                                                           |
| Choose component/inspect API                                        | [discovery.md](discovery.md) → specs index + units                                   |
| Intent → component id                                               | [component-matrix.md](component-matrix.md) — confirm in units                        |
| Forms, Dialog, Popover, Menu, Toast, compounds, custom field labels | [composition.md](composition.md) → specs `patterns`/`usage`/`props`                  |
| Layout/density/Stack·Grid·Masonry/prefer-`safe`                     | [layout.md](layout.md)                                                               |
| Mobile-first/`@media`/`@container`/`useBreakpoints`/RTL             | [responsive.md](responsive.md)                                                       |
| Props, `--vui-*`, elevation, motion **engine**                      | [styling.md](styling.md)                                                             |
| Text measure/leading/`wrap`/`whiteSpace`/align                      | [typography.md](typography.md)                                                       |
| Bare HTML lists/prose/tables/link chrome                            | [preflight-baseline.md](preflight-baseline.md)                                       |
| Compose-time a11y (not full audit)                                  | [accessibility.md](accessibility.md)                                                 |
| Motion tokens/reduced-motion                                        | **viraui-motion**; engine → [styling.md](styling.md)                                 |
| APG audit/keyboard or SR debug                                      | **viraui-a11y**                                                                      |
| Consumer `data-*`/vibrancy/elevation                                | [custom-attributes.md](custom-attributes.md)                                         |
| Icons/glyph slots                                                   | [icons.md](icons.md)                                                                 |
| Charts/graph/plot/data viz/`@viraui/charts`                         | [charts.md](charts.md) → install if missing → `@viraui/charts/specs`; no `LineChart` |
| CLS / jump / reserve image·skeleton·async space                     | [layout-shift.md](layout-shift.md) → catalog; IDE browser first; temp script only    |
| Excuses/STOP                                                        | [red-flags.md](red-flags.md)                                                         |
| End of work                                                         | [verify.md](verify.md) — rewrite inventory + ship report; 0 critical                 |

## Authority (in order)

1. **Package specs** — `index.xml` + `activity-hints.xml` + scoped units (`@viraui/react/specs` UI; `@viraui/charts/specs` charts).
2. **Base UI API** — when `meta.xml` has `<base_ui href>`, after Vira props. Still unsure → ask.
3. **Types/source** — verify after units. Charts: upstream visx docs after units.
4. **Stories** — examples only.
5. **Skills** — routers only; never second props encyclopedia.

## Filesystem recipe

`@viraui/react/specs/*` → `node_modules/@viraui/react/dist/specs/`. Charts → `@viraui/charts/specs/*` → `node_modules/@viraui/charts/dist/specs/` — [charts.md](charts.md).

## FORBIDDEN discovery

No `ls`/`rg`/`grep` on `dist/components/**` or `*.d.ts` **before** specs index + target units. No monorepo clone/skills prose as charts API when `@viraui/charts` is installed.

## Consumer contract

1. Compose with public parts + props from units. Custom CSS reshape **only** when consumer expressly asks.
2. Import from `@viraui/react`. Icon slots: any `ReactNode`.
3. Index-first; omit equals-default props (incl. color) — [styling.md](styling.md). Base UI via `meta` after Vira props.
4. **Size gate → plan when structural → props before CSS** — Step 0.
5. Layout → [layout.md](layout.md). Responsive/RTL → [responsive.md](responsive.md). Ladder → [styling.md](styling.md). Measure → [typography.md](typography.md).
6. Icon-only: slots + accessible name; omit glyph `size`/width/height — [icons.md](icons.md).
7. Documented consumer `data-*` — [custom-attributes.md](custom-attributes.md).
8. Bare HTML lists/prose/tables/links — [preflight-baseline.md](preflight-baseline.md).
9. Landmarks, heading outline, semantic `render`; no duplicate Base UI widget ARIA — [accessibility.md](accessibility.md).
10. Media/async/skeletons/live numbers → reserve final size before content — [layout-shift.md](layout-shift.md). Never hide/fade/delay to mask CLS. Never `:global`/`!important` Stack padding wars — props + `useBreakpoints` Partial bags.

## Before done (non-optional)

1. **Size gate** cited; if `structural` → coverage plan before first edit; if `micro` → `coverage plan: skipped — micro` in ship report.
2. **CSS rewrite pass** — reinvented props-as-CSS = **0**; no `:global`/`!important` spacing hacks (no “clean later” handoff).
3. **Layout-shift prevention** when media/async/skeletons/live counts present — or full hunt report if CLS was the ask — [layout-shift.md](layout-shift.md) (Vira props first).
4. **Read [verify.md](verify.md)**; adversarial checklist on **final** diff.
5. **Emit ship report**. Silent mental checklist = fail.
6. Fix criticals → re-run → done only at **0 critical** with `adversarial verify: pass`.

## Out of scope

Monorepo authoring, npm release, APG structured audit (→ **viraui-a11y**), first-time bootstrap (→ **viraui-setup**), Demo·Worst data stress (→ **viraui-breakui**).

## Next skill

APG audit → **viraui-a11y**. Screen motion → **viraui-motion**. Data stress → **viraui-breakui**.
