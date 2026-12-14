# Styling

**When to read:** visual overrides, `--vui-*`, elevation/z-index, or motion **engine** (CSS vs JS). Prop names and defaults → package specs units. Motion **tokens / reduced-motion** → **viraui-motion**.

## Ladder (defaults, not a menu)

**Default job:** compose with public Vira parts and props. CSS is not step 0.

1. Public Vira props + parent layout parts (specs units + types verify) — assemble screen.
2. Documented `--vui-*` hooks (`props.xml` CSS suffixes + `meta.xml` `shared_contract`) when props cannot express hook.
3. Minimal custom CSS for **app chrome** system does not own (page backdrop, document scrollport, true one-offs). Do **not** reshape Vira control geometry or reinvent owned props **unless consumer expressly asked** for that override / personalization (future override layer will own formal hooks; until then: units first, then only asked CSS).
4. Existing app `className` on Vira root only after units prove gap — or when consumer expressly requested visual override (still not free pass to skip `props`/`usage`).
5. Inline `style` only for true runtime values that cannot map to public prop or documented `--vui-*`.

Before inventing CSS on bare HTML tags (`ul`/`ol`/`p`/`a`/`code`/`table`/…): read [preflight-baseline.md](preflight-baseline.md) — preflight already owns that chrome.

### Props before CSS (required)

Do **not** guess. Hub Step 0 **size gate** first.

**`micro`:** skip the plan — prop/token/copy on existing root, no new DOM, no new CSS. Cite `skipped — micro` at ship time.

**`structural`:** emit a **compact coverage plan** in chat **before** JSX/CSS (not mental). Prefer short bullets over a wide table:

```text
size: structural
- smaller muted caption → Text size + tone | CSS? no
- logos before names → Stack row + icon/img + Text | CSS? no
- space under parent → Stack rowGap / padding | CSS? no
```

**Fast path (keep plan cheap):**

1. One classify line; stop if `micro`.
2. ≤ ~8 distinct need rows — merge duplicates; no encyclopedia.
3. Bullets only; skip loading verify/red-flags/full trap tables while drafting the plan.
4. Open each touched surface’s `props.xml` + `usage.xml` **once** (parallel OK) — not once per bullet.
5. Known ladder mappings may appear in the plan; still open that surface once before implementing.

Then for each plan row that might touch a Vira root:

1. Apply **dont** from the opened units as hard stops.
2. If public React prop or Stack/layout pattern covers need → **use it** in JSX. Stop. No className.
3. Else if public `--vui-*` suffix covers it → set hook via `className`.
4. Else: is this **app chrome** system does not own, **or** did consumer **expressly ask** for override? → mark `CSS? yes`; minimal CSS for that ask only. Otherwise stop — do not invent.

Classic trap: “smaller caption under hero + logos before names” → `structural` + plan → `Text` `size`/`tone` + `Stack` row + icon/`img` ReactNode. **Not** a `.madeFor` / `.caption` CSS module for font-size, gap, or flex.

| Temptation (CSS / utility)                                                           | Check props first (examples — confirm in units)                                                                                                                                                                                                                                                                                                               |
| ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `letter-spacing`                                                                     | `Text` / `Title` `tracking`                                                                                                                                                                                                                                                                                                                                   |
| `text-transform`                                                                     | `Text` / `Title` `transform`                                                                                                                                                                                                                                                                                                                                  |
| `color` on body / heading copy                                                       | `Text` / `Title` `tone` (then literal `color` escape hatch)                                                                                                                                                                                                                                                                                                   |
| Meter / Chip highlight track or pill fill                                            | `variant` (`primary` or highlight token — confirm in units) before raw `--highlight-*` / `--vui-meter-*`                                                                                                                                                                                                                                                      |
| `gap` / `padding` on layout                                                          | Stack / Surface / Grid / Masonry / Bleed props                                                                                                                                                                                                                                                                                                                |
| `paddingBlock*` / `paddingInline*` / one-side padding `style`                        | **Forbidden** when root owns `hPadding`/`vPadding`. One side → tuple `[start, end]` with `0` (`vPadding={[0, 'l']}`) — [layout.md](layout.md). Space tokens, not raw `1rem`.                                                                                                                                                                                  |
| `width` / `height` / `inline-size` / `block-size: 100%` / `w-full` / size-fill class | **Forbidden** on Vira roots. Component `fullWidth` if any; else Stack `fullWidth` / `fullHeight` / `expandChildren` + stretch align (Stack `patterns.xml`) — [layout.md](layout.md). Fixed-size controls (IconButton) stay content-sized — do not “help” with CSS.                                                                                            |
| `justify-content` / `align-items` / `safe center` via `style` or CSS module on Stack | **Forbidden** — Stack `hAlign`/`vAlign` (prefer `safe center` / `safe end` for content-position) — [layout.md](layout.md)                                                                                                                                                                                                                                     |
| `font-weight` / size / family                                                        | `weight` / `size` / `family` (Text default `body`, Title default `heading`). Title weight defaults to theme `--font-heading-weight` — omit prop for brand default; `weight={n}` only to override one instance. Prefer matching primitive — avoid `Text family="heading"` / `Title family="body"` (rare escape; `mono` OK). See [typography.md](typography.md) |
| `line-height` / `max-width` / `text-wrap` / `white-space`                            | `lineHeight` / `maxWidth` / `wrap` / `whiteSpace` (+ Stack `maxWidth`) — readable measure → [typography.md](typography.md)                                                                                                                                                                                                                                    |
| `list-style` / `::marker` / ul-ol padding                                            | Preflight owns lists — [preflight-baseline.md](preflight-baseline.md) / `modules.xml` typography                                                                                                                                                                                                                                                              |
| Table `table-layout` / row hairlines                                                 | `data-layout-fixed` / `data-table-separators` — [custom-attributes.md](custom-attributes.md)                                                                                                                                                                                                                                                                  |

Reinventing documented prop as CSS on same root = violation. `--vui-*` is for hooks prop API does not expose as React props, or for theming beyond prop — not shortcut around unread units.

Never use `style` for Vira-coverable box-model keys on Vira components (`blockSize` / `inlineSize` / `display` / `padding` / `paddingBlock*` / `paddingInline*` / `margin` / `gap`) or themeable values (`color` / `radius` / shadows / elevation / z-index). Prefer props, then `className` (CSS module or Tailwind). One-sided inset → `vPadding`/`hPadding` `[start, end]` tuples — not `paddingBlockEnd: '1rem'`.

Body / heading color: prefer `Text` / `Title` `tone` (`default` | `primary` | `muted` | `interactive` | `positive` | `informative` | `danger` | `warning`) over literal `color` or raw `--global-*` / `--highlight-*` on wrappers. `primary` → `--global-primary`; literal `color` still wins when set. Mixed-tone heading → nest Title with `tone` (omit nested `size` / `lineHeight`).

Fluid type: Text and Title lock size by default (`fluid` false); pass `fluid` for viewport clamp on page/display copy. Theme `--effect-fluid-typography: initial` locks all instances even when `fluid` is true.

Layout roots first → [layout.md](layout.md). Then layout/visual props from units. Motion **tokens** → **viraui-motion**. Motion **implementation** → prefer modern CSS below before JS/React.

## Paint: defaults first

theme is design. Every Vira surface ships resolved default paint; **omitting color prop is complete composition, not placeholder.** Pass color only when it carries meaning surface cannot show otherwise.

| Job                       | Do                                                                                           | Don't                                                                                            |
| ------------------------- | -------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| Plain reading / chrome    | omit color props entirely                                                                    | restate default (`color="var(--global-foreground)"` on part whose default is already foreground) |
| Status / severity / bands | per-zone or per-segment token (`--highlight-*`), plus arc that follows them                  | color every part up front "to match mock" or "to be safe"                                        |
| One accent for hierarchy  | surface's own prop (`Text` / `Title` `tone`, `Meter` / `Chip` `variant`, `IconMeter` accent) | raw `--highlight-*` when prop already names semantics                                            |

Restating documented default is quiet failure: it changes nothing on screen, and it pins that part to literal token so theme changes stop reaching it. Treat "set color so it's explicit" as bug, same as passing any other equals-default prop (`discovery.md` → omit equals-default props).

Applies per component family: `Gauge` parts (`color`, `tailColor`, `dimColor`, `haloColor`, `zones[].color`), `Meter` / `Chip` `variant`, `IconMeter` accent, `Text` / `Title` `tone`. Confirm default in that surface's `props.xml` before adding paint.

## Modern CSS motion (prefer over JS)

Default: enter/exit, scroll reveal, stagger, size morph, and custom anchored chrome in **CSS**. JS/TS/React (`IntersectionObserver`, rAF, Framer/GSAP, index→`style` delays, `getBoundingClientRect` pinning) only when CSS cannot express behavior.

Whether to animate, functional vs evocative, tokens, reduced-motion → **viraui-motion**. This section picks **engine**.

| Job                                               | Prefer                                                                | Avoid first                                     |
| ------------------------------------------------- | --------------------------------------------------------------------- | ----------------------------------------------- |
| Scroll-linked appear / progress                   | `animation-timeline: view()` / `scroll()` + `animation-range`         | `IntersectionObserver` + class toggles          |
| Stagger / sync by list length                     | `sibling-index()` / `sibling-count()` (delay or custom prop)          | `map((item, i) => style={{ animationDelay }})`  |
| Custom anchored UI (non-Vira chrome)              | CSS anchor positioning (`anchor-name`, `position-anchor`, `anchor()`) | `getBoundingClientRect` + `position: fixed`     |
| Enter when shown (`display` / popover / discrete) | `@starting-style` + `transition-behavior: allow-discrete`             | mount-only `useEffect` class flash              |
| Height / block-size to `auto`                     | `interpolate-size: allow-keywords` + size transition                  | `scrollHeight` measure in JS                    |
| Same-document morph / page chrome handoff         | View Transitions (`view-transition-name`, `::view-transition-*`)      | hand-rolled FLIP in React                       |
| Open/hover/focus derived from DOM                 | `:has()`, `:focus-within`                                             | extra open-state classes when selectors suffice |

```css
/* Scroll reveal — view timeline */
.card {
  animation: fade-up var(--duration-normal) var(--easing-entrance) both;
  animation-timeline: view();
  animation-range: entry 0% cover 40%;
}

/* Stagger from sibling position */
.card {
  animation-delay: calc((sibling-index() - 1) * var(--duration-instant));
}

/* Discrete enter (pair with reduced-motion in viraui-motion) */
.panel {
  transition:
    opacity var(--duration-fast) var(--easing-entrance),
    display var(--duration-fast) var(--easing-entrance);
  transition-behavior: allow-discrete;
}

.panel[data-open] {
  opacity: 1;
  display: block;
}

@starting-style {
  .panel[data-open] {
    opacity: 0;
  }
}
```

Still Vira for Dialog / Popover / Menu / Tooltip / Toast — do not replace those with raw `popover` + anchor CSS. Anchor / starting-style patterns are for **custom** consumer chrome when Vira has no part. Responsive layout → CSS `@media` / `@container` first (same em map as `useBreakpoints`); structure/prop branches + RTL → [responsive.md](responsive.md) (specs `breakpoints` / `direction-provider` units).

## CSS hooks

`props.xml` CSS keys = public **suffixes**. Full hook: `--vui-{shared_contract}-{suffix}` — contract folder from `meta.xml` `shared_contract` (not always export name).

- `ButtonLink` / `IconButtonLink` share `--vui-button-*`.
- Compound hooks sit on documented part root (e.g. `Dialog.Sheet`).
- Button family / `Avatar` / `AvatarGroup` / field controls (`Textfield`, `Textarea`, `Select`, `Autocomplete`, `NumberField`, `OTPField`) inside padded `Surface`: prefer `radius="auto"` (concentric `--vui-*-radius-*` / `--vui-*-border-radius-*`, group also drives overlap hole + overflow) over hand-tuning radius tokens. Default `radius="natural"` is size-driven; `radius="pill"` is fully rounded (no boolean `pill` prop). On `AvatarGroup` / `OTPField`, set Root/group `radius` — not per-avatar or per-slot. Select/Autocomplete list popups stay Surface-owned.

```css
.primaryAction {
  --vui-button-background: var(--global-primary);
  --vui-button-radius: var(--radius-pill);
}
```

```tsx
<Button className={styles.primaryAction}>Save</Button>
```

Only public `--vui-{folder}-*` are consumer hooks. Never set or document `--__{folder}-*` as app hooks. Set non-inheriting hooks on public component/part root, not ancestor wrapper. Do not hand-author `@property` for Vira hooks.

## Elevation and stacking

Shadows (`Elevator`) and `z-index` share layers `0`–`4`. Elevation = visual depth; `z-index` = stacking. Not interchangeable: `Elevator` never sets `z-index`. Preflight elevation needs `--effect-shadows` on active theme (empty/unset = on, `initial` = off).

`Surface` has no `elevation` prop. Wrap valid element child with `Elevator` (no extra DOM). Use `getElevationProps` on host you already own. Raw `data-elevation*` only when those utilities do not fit — [custom-attributes.md](custom-attributes.md) + `specs/foundation/elevation.xml`.

```tsx
<Elevator resting={1} hover={2}>
  <Surface color={1} radius="m" hPadding="m" vPadding="m">
    {/* card */}
  </Surface>
</Elevator>
```

| Layer   | `resting` / `z-index` | Place here                          |
| ------- | --------------------- | ----------------------------------- |
| 0 plane | `0`                   | Page, body, non-lifted backgrounds  |
| 1       | `1`                   | Cards, fields, buttons              |
| 2       | `2`                   | Popover, Tooltip, non-modal sheets  |
| 3       | `3`                   | Sticky header/nav, floating actions |
| 4       | `4`                   | Modal Dialog/drawer, global Toast   |

Vira overlays already own layer 4. Do not restyle them to “win” stacking. Sticky chrome stays at 3 — Dialog covers it on purpose. Promo/modal above page → `Dialog`, not custom overlay with huge `z-index`.

Do not set `z-index` above `4` unless extremely necessary. In-tree exception: theme holofoil (`body::after` at `999`). App UI never copies `999` / `1000` / `9999` to beat Dialog.

## Loading and selectors

- Component CSS follows JS import graph. Do **not** import component CSS or `*.props.css` in app bootstrap (missing styles → **viraui-setup**).
- Use only documented consumer `data-*` — [custom-attributes.md](custom-attributes.md).
- Do not target internal classes or invent stable state selectors from markup.
- Prefer semantic theme vars (`--global-*`, `--space-*`, `--radius-*`, `--highlight-*`, `--duration-*`, `--easing-*`) over raw `--color-*`.

## Validation loop

1. Open `props.xml` **and** `usage.xml` (do/dont) for every Vira surface you are about to style.
2. Public props that cover need → use them; omit equals-default. Treat usage **dont** as hard stop.
3. Else documented `--vui-*` (correct `shared_contract`).
4. Else `className` / minimal CSS with theme tokens.
5. **CSS rewrite pass** (hub Step 0): inventory every new declaration → prop/part/`--vui-*`/justify/delete. Mid-draft — do not polish or claim done with replaceable CSS left. Ship-time detail → [verify.md](verify.md).
6. Re-check: no prop reinvented as CSS; no `--__*`, no invented `data-*`, no `z-index` > 4, no hand-rolled shadow; **no** `:global` pierce into Stack/`data-stack-*` / other Vira internals; **no** `!important` on `--vui-*` or theme spacing unless extreme last resort (named in ship report after units prove no prop path).
7. Motion/reveal/stagger: CSS timeline / sibling / starting-style / interpolate-size / anchor first; JS only if blocked.

## Gotchas

- CSS `letter-spacing` / `text-transform` on `Text`/`Title` instead of `tracking` / `transform`.
- `width` / `height` / `inline-size` / `block-size: 100%` / `w-full` / size-fill `className` on Stack or **any** Vira control (Button, IconButton, …) — including when useless on fixed-size controls. Use Stack fill props (`fullWidth` / `fullHeight` / `expandChildren` + stretch; Stack `patterns.xml`) or control’s `fullWidth`.
- `style` / CSS `paddingBlockEnd` (etc.) on Stack/Surface/Grid when `vPadding={[0, 'l']}` / `hPadding` tuples cover it.
- `:global([data-stack-has-padding])` / parent-module rewrite of `--vui-stack-padding-*` / gap vars (with or without `!important`) — set props on the **owning** Stack; breakpoint padding → `useBreakpoints` + `Partial` bag — [layout-shift.md](layout-shift.md) / [responsive.md](responsive.md).
- `!important` on `--vui-*` or `--space-*` to beat component defaults — almost always wrong; props/`--vui-*` without `!important` first.
- `style` / CSS `justify-content` / `align-items` / `safe center` on Stack when `hAlign`/`vAlign` cover it — prefer `safe center` / `safe end` ([layout.md](layout.md)).
- Inline gap/padding/radius/color/sizing before checking props.
- Part color set to its own default (`color="var(--global-foreground)"` on Gauge ticks/text, `color="var(--global-primary)"` on `GaugeArc`, `variant="primary"` on `Meter` that already defaults to it) — paint only for meaning — [Paint: defaults first](#paint-defaults-first).
- Body / heading copy via raw `--global-*` / literal `color` when `Text` / `Title` `tone` covers it.
- `list-style` / marker / ul-ol padding, link underline, or inline `code`/`kbd`/`mark` chrome when preflight already owns it — [preflight-baseline.md](preflight-baseline.md).
- `Surface elevation={…}` or hand-rolled `box-shadow` instead of `Elevator`.
- `z-index` `999`+ to escape overlays; sticky header above Dialog.
- Setting `--vui-*` on wrappers expecting non-inheriting hooks to flow.
- Importing per-component CSS to “fix” unstyled UI.
- Scroll reveal / stagger via IO / React index when CSS timelines / `sibling-index()` work.
- Replacing Vira overlays with raw CSS anchor/`popover`.
- Custom full radius under `--effect-corner-shape`: set `corner-shape: unset` (or `round`) on that element — no consumer `data-radius` API.

Machine refs: `components/<id>/props.xml`, `@viraui/react/specs/foundation/theme-topics.xml`, `foundation/attributes.xml`, `foundation/elevation.xml`.
