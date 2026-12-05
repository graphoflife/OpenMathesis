# `@openmathesis/ui`

Design tokens, the two built-in themes, fonts and the React primitives every screen is built from. It
knows React but not the engine or the app (lint rule, see [tooling.md](tooling.md)).

**Status:** phase 0. Verified: theme contrast pairs (unit test), ChoiceGroup behaviour (unit test), all
primitives in use on every screen of the app on three viewports (Playwright). Not verified: real
devices, screen readers other than through the accessibility tree.

## Files

- `src/styles.css` is the single entry the app imports (`@openmathesis/ui/styles.css`). It pulls in, in
  order: `fonts.css`, `tokens.css`, `themes.css`, `base.css`, `backgrounds.css`, `animals.css`,
  `avatar.css` (the avatar builder's colours, the same in every theme).
- `src/backgrounds.ts`: `TINTS` (6 page colours) and `PATTERNS` (10 patterns: waves, grid, dots,
  stripes, zigzag, rings, plus, honeycomb, bubbles, confetti) the student picks in Settings.
- `src/components/` holds one component per file with its CSS module.

## Tokens (`tokens.css`)

Everything visual is a CSS custom property; components never hard-code colors, radii or fonts.

| Group | Tokens |
|---|---|
| Space | `--space-1` … `--space-16` (4 px steps at the start, then wider) |
| Radius | `--radius-sm`, `-md`, `-lg`, `-xl`, `-full` |
| Type | `--font-ui`, `--font-display`, `--font-school`, `--font-body`; sizes `--text-xs` … `--text-3xl`, all multiplied by `--text-scale`; weights |
| Layout | `--target-min` (2.75 rem, the smallest touch target), `--content-max`, `--page-gutter` |
| Motion | easings, `--duration-fast` / `-base` / `-slow`, z-index layers |
| Color (from the theme) | `--color-bg`, `-surface`, `-surface-2`, `-surface-3`, `-text`, `-text-muted`, `-text-subtle`, `-border`, `-border-strong`, `-accent` (+ `-hover`, `-soft`), `-on-accent`, `-on-color`, `-on-color-dark`, `-focus`, `-success`, `-warning`, `-danger` (each + `-soft`), `-backdrop`; `--shadow-1` … `-3`; `--tile-highlight`, `--tile-shade`; scene tones `--tone-a/-b/-c`, `--tone-pattern`, `--tone-on-a`, `--scene-line`, `--scene-empty` ([widgets.md](widgets.md)) |

## Document attributes

The app writes the user's settings onto `<html>`; the CSS reacts to them:

| Attribute | Values | Effect |
|---|---|---|
| `data-theme` | `light`, `dark` | Color tokens (`themes.css`) |
| `data-motion` | `full`, `reduced` | `reduced` removes animations and transitions globally |
| `data-font` | `default`, `school`, `rounded` | `school` switches body text to Andika, `rounded` (a theme's choice) to Fredoka |
| `data-shape` | `round`, `soft`, `crisp` | Corner radii (`--radius-sm` … `-xl`); a theme pack's choice, else by cycle (phase 7) |
| `data-pack` + token properties (style) | a theme pack id | A theme pack's colour tokens for the current mode, set as custom properties on `<html>` ([specs/theme-pack.md](../specs/theme-pack.md)) |
| `data-pack-image` + `--pack-image`, `--pack-opacity`, `--pack-tile`, `--pack-repeat` | | The theme's picture on the fixed `.app-picture` layer under the pattern |
| `data-cycle` | `1`, `2`, `3` | Cycle 1 (years 1–2) gets the school font and slightly larger text |
| `--text-scale` (style) | `1`, `1.15`, `1.3` | Text size setting |
| `data-tint` | a `TINTS` id (absent: neutral) | `--color-bg` from `--tint-<id>`, pattern ink from `--ink-<id>`, both per theme (`backgrounds.css`) |
| `data-pattern` | a `PATTERNS` id (absent: none) | The fixed `.app-backdrop` layer behind all pages shows the pattern: a CSS mask (an SVG tile, shape only) over `--pattern-ink`, drifting one tile per 40–120 s; reduced motion stops it. `.pattern-preview[data-pattern-preview]` draws a sample tile for the Settings choice (`ChoiceGroup` layout `tiles`) |

## Fonts

All under the SIL Open Font License, bundled through Fontsource, Latin subset only (no network):

- **Atkinson Hyperlegible Next** (variable): UI and body text, designed for legibility.
- **Fredoka** (variable): display headings and tile names.
- **Andika** (regular and bold): school font for years 1–2, with the single-storey a and g children
  learn to write. The latin-ext subset (160 KB) was dropped; such letters fall back to the UI font.

## Components

| Component | Purpose |
|---|---|
| `Button` | Variants `primary`, `secondary`, `ghost`, `danger`, `onColor` (on a colored band; takes its text color from `--surface-button-text`); sizes `md`, `lg`, `xl`; optional icons |
| `IconButton` | Icon-only button; `label` is required and becomes the accessible name |
| `Card` | Surface with border and shadow |
| `ChoiceGroup` | Single choice as a native radio group in a `fieldset` with `legend`; layouts `row`, `grid`, `list`, `swatches` |
| `TextField` | Label, hint and error wired with `aria-describedby` |
| `Dialog` | Native `<dialog>` with a close button |
| `ToastProvider`, `useToast` | Short messages in a polite live region |
| `Avatar`, `Pill` | Profile initial on a colored disc; small label |

## Design decisions

- **Native elements first** (`<dialog>`, radio inputs, `<button>`): keyboard and screen reader support
  without extra code.
- **Theme contrast is a test.** `themes.test.ts` parses `themes.css` and checks every text/background
  pair of both themes against WCAG AA.
- **Reduced motion is a kill switch** in `base.css`, so new animations cannot forget it.

## How to test

```bash
pnpm test --project ui
```
