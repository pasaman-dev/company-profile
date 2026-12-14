# Layout shift catalog (ViraUI)

Causes of layout shift, grouped by what arrives or changes late. **Rule:** make the final size known before the content arrives.

The report names the element that _moved_. The cause is usually above or beside it that _changed size_.

**Author:** Mattia Astorino. Fix column is Vira-first — confirm names in `@viraui/react/specs` units; app-chrome CSS only after units prove the gap. Router → [layout-shift.md](layout-shift.md).

---

## Fonts

| You see                                        | Cause                                               | Fix                                                                                                                                                                          |
| ---------------------------------------------- | --------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Whole page shifts a few px early; text reflows | Web font swaps over fallback with different metrics | Matched fallback `@font-face` (`size-adjust` / ascent / descent / line-gap from **real** font files — don’t guess). Wire via foundation / theme bootstrap — **viraui-setup** |
| Headings shift, body doesn’t                   | Display face late / not preloaded                   | Preload above-fold faces + matched fallback                                                                                                                                  |
| Text invisible then pushes                     | Long FOIT / `font-display: block`                   | Matched fallback + `swap`, or `optional` when any swap is unacceptable                                                                                                       |
| Bold/italic jumps alone                        | Only regular preloaded                              | Variable font or preload weights used above the fold                                                                                                                         |
| Icons as letters/squares then pop              | Icon font                                           | SVG / `ReactNode` slots — [icons.md](icons.md)                                                                                                                               |

```css
@font-face {
  font-family: 'Brand Fallback';
  src: local('Arial');
  size-adjust: 107%; /* generated — do not invent */
  ascent-override: 90%;
  descent-override: 22%;
  line-gap-override: 0%;
}
```

## Images, video, embeds

| You see                           | Cause                         | Fix                                                                                                                                                                       |
| --------------------------------- | ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Content below media jumps on load | Unsized replaced element      | `AspectRatio` `ratio` on the media child (merges style onto child — no wrapper div) — `aspect-ratio` units; or intrinsic `width`/`height` + `height:auto; max-width:100%` |
| CMS/user uploads                  | Dimensions unknown            | Store w/h at upload; render them; wrap with `AspectRatio` when ratio known                                                                                                |
| Avatar 0×0 → 32×32                | Size only on loaded image     | Size the **wrapper** (Stack / fixed box); fallback initials/icon same box                                                                                                 |
| `next/image` `fill` collapses     | Parent unsized                | Parent size or `AspectRatio` / `aspect-ratio`                                                                                                                             |
| Video/iframe 300×150 → real       | Default replaced size         | `AspectRatio` or `aspect-ratio` on element/wrapper                                                                                                                        |
| Tweet/map embed grows in steps    | Script injects unknown height | Wrapper `min-height` ≈ typical render; load inside                                                                                                                        |
| SVG huge then shrinks             | No width/height attrs         | `width`/`height` on every inline SVG (icon slots omit size — host owns glyph — [icons.md](icons.md))                                                                      |
| Carousel height changes per slide | Unequal slides                | Fix to tallest or shared `AspectRatio` / `aspect-ratio` on track                                                                                                          |

## Async data

| You see                             | Cause                                    | Fix                                                                                                             |
| ----------------------------------- | ---------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| Section appears mid-page after load | Conditional block only when data says so | Reserve space, place where growth pushes nothing, or SSR                                                        |
| Tiny spinner → tall list            | Loading UI ≪ content                     | `Skeleton.Overlay` over real structure, or `Skeleton` blocks matching page size — `skeleton` `usage`/`patterns` |
| Filter/sort collapses to spinner    | Data cleared while refetch               | Keep previous data + quiet pending                                                                              |
| Suspense `fallback={null}` pops     | Fallback no size                         | Fallback at content size (Overlay or sized Skeleton)                                                            |
| Lazy chunk above fold pushes        | No placeholder                           | Sized loading fallback, or don’t lazy above fold                                                                |
| Table columns reflow                | Auto table layout                        | `data-layout-fixed` — [custom-attributes.md](custom-attributes.md); tabular-nums on numeric cells               |
| “Members (12)” appears late         | Count only when loaded                   | Reserve width / end-of-row placement                                                                            |

## Skeletons

Wrong-size skeleton = layout shift with extra steps. Vira rule: **Overlay wraps real children**.

| You see                              | Cause                                      | Fix                                                                                         |
| ------------------------------------ | ------------------------------------------ | ------------------------------------------------------------------------------------------- |
| Rows grow when content replaces bars | Bar sized to `font-size` not `line-height` | Bars inside full line-height box                                                            |
| List grows/shrinks                   | Fixed N skeleton rows ≠ data               | Match page size / last visit                                                                |
| Spacing changes on load              | Skeleton padding/gap ≠ real                | `Skeleton.Overlay` on real Stack/Surface/Title/Text tree — [composition.md](composition.md) |
| Card height changes                  | Missing optional lines                     | Overlay includes typical description/tags structure                                         |

## Text and numbers

| You see                            | Cause                    | Fix                                                                                                                     |
| ---------------------------------- | ------------------------ | ----------------------------------------------------------------------------------------------------------------------- |
| Neighbors jitter as numbers update | Proportional digits      | `font-variant-numeric: tabular-nums` after units (no Text/Title public tabular prop yet). Gauge metrics already tabular |
| 9 → 10 / “9m” → “10m” pushes       | String longer            | `min-width` in `ch` for realistic max, or end-of-row                                                                    |
| Button resizes on label change     | Width from current label | Widest-label stack (below); check Button/`Interpolator` units before inventing                                          |
| Spinner replaces label → shrink    | Spinner narrower         | Keep text `visibility: hidden`; spinner on top                                                                          |
| Bold-on-hover widens text          | Bold wider               | Hidden bold copy / `::after` with `attr(data-text)`                                                                     |

Widest-label button (app chrome when Button props cannot hold both labels):

```css
.button-labels {
  display: inline-grid;
}
.button-labels > * {
  grid-area: 1 / 1;
}
.button-labels > [data-hidden] {
  visibility: hidden;
}
```

## Interaction states

| You see                               | Cause                                    | Fix                                                                                                                              |
| ------------------------------------- | ---------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| Card/tab nudges 1–2px on hover/focus  | Border only in that state                | Transparent border always, or `box-shadow`/`outline`; prefer Vira state styles from units                                        |
| Submit moves when error appears       | Helper/`error` taller than `description` | Stable field helper slot — same line budget; field `error`/`description` via units (`FieldHelperCopy` swaps while invalid+dirty) |
| “Saved”/“Copied” beside button pushes | Inline status in flow                    | Reserve space, tooltip, or **Toast** portal                                                                                      |
| Toast pushes page                     | Toast in document flow                   | `Toast.Portal` / `Viewport` / `Banner` — [composition.md](composition.md)                                                        |
| Row expands on its own                | Auto-expand preview                      | Reserve or overlay; user-clicked Accordion/`Disclosure` = expected                                                               |
| Move lands a second after click       | Late result inserted                     | Pending UI at **final** size immediately (`Skeleton.Overlay` / reserved slot), then fill                                         |

## Overlays and scrollbars

Test with scrollbars always visible (macOS: Show scroll bars → Always).

| You see                                      | Cause                         | Fix                                                                                       |
| -------------------------------------------- | ----------------------------- | ----------------------------------------------------------------------------------------- |
| Page shifts ~15px when long enough to scroll | Scrollbar appears             | `scrollbar-gutter: stable` on `html`                                                      |
| Page shifts when Dialog/Menu opens           | Scroll lock removes scrollbar | `scrollbar-gutter: stable`; overlay stack from **viraui-setup** — check fixed headers too |
| Cookie/announce bar slides in top            | Late in-flow banner           | SSR first paint, or fixed bottom overlay                                                  |
| “New version” mid-session                    | Same                          | Fixed overlay / Toast                                                                     |

## Viewport / responsive spacing

| You see                                     | Cause                                                  | Fix                                                                                                                                                                                                                                    |
| ------------------------------------------- | ------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Full-height sections resize while scrolling | `dvh` tracks toolbar                                   | `svh` for layout heights; `dvh` only for fullscreen overlays                                                                                                                                                                           |
| `100vh` hero hides behind toolbar           | `vh` = large viewport                                  | `svh`                                                                                                                                                                                                                                  |
| Sideways shift by scrollbar                 | `100vw` includes scrollbar                             | `width: 100%` / Stack `fullWidth` — [layout.md](layout.md)                                                                                                                                                                             |
| Section padding “jumps” at a breakpoint     | Media CSS overrides Stack vars / pierce `data-stack-*` | Set `vPadding`/`hPadding` on the **owning** Stack/Surface; breakpoint → `useBreakpoints` + `Partial<StackProps>` — [responsive.md](responsive.md). **Never** `:global([data-stack-has-padding])` or `--vui-stack-padding-* !important` |

## Forbidden fix shapes (delete on sight)

These look like CLS “fixes” but fight Vira ownership — rewrite inventory **deletes** them:

```css
/* BAD — pierce Stack internals + !important */
.Section {
  @media (min-width: 60em) {
    & :global([data-stack-has-padding='true']) {
      --vui-stack-padding-block-start: var(--space-5xl) !important;
      --vui-stack-padding-block-end: var(--space-5xl) !important;
    }
  }
}
```

```tsx
/* GOOD — owning Stack props; breakpoint via hook + Partial bag */
const sectionPad: Partial<StackProps> = isWide ? { vPadding: '5xl' } : { vPadding: 'l' };
<Stack {...sectionPad} rowGap="m">
  …
</Stack>;
```

Confirm space tokens / prop names in `stack` `props.xml`. CSS `@media` stays for flex-direction / tracks / show-hide — not for owned padding/gap.

## Server rendering / hydration

| You see                      | Cause                        | Fix                                                                                                                   |
| ---------------------------- | ---------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| “Sign in” → avatar swap      | Auth client-only             | Session on server, or placeholder at signed-in size                                                                   |
| Sidebar open↔collapsed flash | `localStorage` only          | Cookie read on server                                                                                                 |
| Theme/logo flash             | Theme client-only            | Blocking `<head>` script sets `data-mode` / theme before paint — **viraui-setup**                                     |
| Mobile then desktop layout   | JS media default on server   | CSS `@media`/`@container` for layout — [responsive.md](responsive.md); `useBreakpoints` only for structure/prop swaps |
| `if (!mounted) return null`  | Nothing then appear          | Server-safe tree at same size                                                                                         |
| Dates/numbers length change  | Locale/TZ mismatch           | Pass locale/TZ to server, or fixed-width placeholder                                                                  |
| Unstyled then reflow         | Late CSS / missing bootstrap | **viraui-setup** preflight/theme order — not per-component CSS imports                                                |

## Scroll position

| You see                               | Cause                     | Fix                                                               |
| ------------------------------------- | ------------------------- | ----------------------------------------------------------------- |
| Reading content moves when load above | Insert above viewport     | “N new” pill + insert on click; `overflow-anchor` where supported |
| Chat prepend jumps                    | No scroll compensation    | Diff `scrollHeight` → add to `scrollTop`                          |
| `#section` lands wrong                | Content above loaded late | Reserve above + `scroll-margin-top` for sticky headers            |
| Back restore wrong                    | List not ready            | Restore after data ready / cache list                             |

## Third-party

| You see                          | Cause                | Fix                                                                |
| -------------------------------- | -------------------- | ------------------------------------------------------------------ |
| Ad slot size thrash              | Unknown until filled | `min-height` for common size; never collapse empty slot after load |
| Chat/consent widget pushes       | Injected in flow     | Fixed overlay                                                      |
| Shift inside cross-origin iframe | Not reported to page | Watch video; reserve iframe from outside                           |

## Animation

| You see                              | Cause                  | Fix                                                                                                                   |
| ------------------------------------ | ---------------------- | --------------------------------------------------------------------------------------------------------------------- |
| Neighbors move during anim           | Animating layout props | `transform`/`opacity` when layout must hold — **viraui-motion**; Accordion neighbor move = expected if user opened it |
| Sticky header height change on stick | Header shrinks/grows   | Keep in-flow height constant; scale contents with `transform`                                                         |

## What measurement misses

Layout Instability API does **not** report: `transform` movement, cross-origin iframe guts, growth with nothing beside it, off-screen shifts. Watch every video. In-place text width jitter is the common miss.
