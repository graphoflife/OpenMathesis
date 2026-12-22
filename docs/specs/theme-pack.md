# Theme pack format (version 1)

A theme pack changes how the whole app looks and sounds: colour tokens for light and dark, the corner
shape, a font from the bundled ones, a faint picture behind the pages, stickers for the student's board
and a sound set. It is **declarative**: no code, no styles, no fonts, no sound files. The same format
holds the built-in themes ([packs/themes-default](../../packs/themes-default/src/themes.ts)).

Code: the format and `themeVars` in [packages/pack-sdk/src/theme.ts](../../packages/pack-sdk/src/theme.ts),
`validateTheme` in [theme-check.ts](../../packages/pack-sdk/src/theme-check.ts), `sanitizeSvg` in
[svg.ts](../../packages/pack-sdk/src/svg.ts). Guide for authors: [authoring/themes.md](../authoring/themes.md).
Example: [examples/theme-tennis](../examples/theme-tennis/).

## Two shapes of the same pack

- **A folder**, for writing: `theme.json` (every field below except `files`) and the pictures it names,
  side by side. `pnpm omp theme validate <folder>` checks it, `pnpm omp theme build <folder>` writes
  `<id>.theme.json`.
- **One JSON file**, for loading: the manifest with `files` filled in. This is what the app imports
  (Settings → Designs → "Design laden") and what it stores (IndexedDB table `themes`).

## Fields

| Field | Required | Value |
| --- | --- | --- |
| `format` | yes | `"openmathesis-theme"` |
| `formatVersion` | yes | `1` |
| `id` | yes | 2–40 characters `a-z 0-9 -`, not `default` or a built-in id (`meer`, `wald`, `abendrot`, `weltall`, `kontrast`). Loading a pack with the id of a loaded one replaces it. |
| `version` | yes | `"1.0"` or `"1.0.0"` |
| `names` | yes | name per language (`de-CH`, `fr-CH`, `it-CH`, `en`, `rm`), at least one, at most 40 characters. Missing languages fall back to de-CH, then en. |
| `license` | yes | SPDX id of the pictures and sounds: `CC0-1.0`, `CC-BY-4.0`, `MIT`, `Apache-2.0`, `0BSD`, `Unlicense` |
| `author` | no | free text, shown on import |
| `inStyleOf` | no | what the theme is in the style of ("a clay tennis court"); shown on import |
| `colors` | yes | `{ "light": {…}, "dark": {…} }`, one or both. A theme with one mode always shows in it. |
| `shape` | no | `round`, `soft` or `crisp` (corner radii). Without it: by the student's cycle. |
| `font` | no | `default` (Atkinson Hyperlegible Next), `school` (Andika), `rounded` (Fredoka). Years 1–2 keep the school font. |
| `background` | no | `{ "file", "opacity" 0.05–1, "tile" 4–40 }`: a picture under the pages, tiled at `tile` rem or stretched when `tile` is absent |
| `stickers` | no | up to 48 of `{ "id", "file", "names" }`; `names` as above, at least one (alt text and read-aloud) |
| `sounds` | no | `{ "correct": [notes], "mastered": [notes], "collect": [notes] }`, 1–8 notes each |
| `files` | in the built file | `{ "<name>": { "type": "image/svg+xml", "text": "<svg…>" } }` or `{ "type": "image/png" \| "image/jpeg" \| "image/webp", "base64": "…" }` |

### Colour tokens

Keys are the token names without `--`; values are `#rrggbb`. A theme sets only what it changes, the
rest comes from Standard of the same mode.

`color-bg`, `color-surface`, `color-surface-2`, `color-surface-3`, `color-border`,
`color-border-strong`, `color-text`, `color-text-muted`, `color-text-subtle`, `color-accent`,
`color-accent-hover`, `color-accent-soft`, `color-on-accent`, `color-focus`, `color-success`,
`color-success-soft`, `color-warning`, `color-warning-soft`, `color-danger`, `color-danger-soft`,
`tone-a`, `tone-b`, `tone-c`, `tone-on-a`, `scene-line`, `scene-empty`.

`tone-a/b/c` colour the figures (fraction bars, counters); `scene-empty` is an empty cell.

### Notes

`{ "f": 110–2000 (Hz), "at": 0–1.2 (s after the event), "d": 0.02–0.6 (s), "wave": "sine" | "triangle"
| "square", "gain": 0–1 }`. The app synthesizes them and caps the loudness. Only good moments have
sounds; there is no sound for a wrong answer.

## What the validator checks

Errors stop the import; warnings are shown and the pack loads.

1. **Format:** the fields above, their types and ranges.
2. **Contrast,** in each mode the theme has, after filling from Standard (WCAG 2):
   text on page, surfaces 4.5:1; muted text 4.5:1; subtle text 4.5:1 (on the page and surfaces; it is used for small labels); text on the accent 4.5:1 (also on
   hover); accent on surface 4.5:1 and on the page 3:1; accent on its soft background 4.5:1; success,
   warning, danger on their soft backgrounds 4.5:1; focus ring 3:1; figure tones and lines 3:1 on the
   surface and on empty cells; text on `tone-a` 4.5:1. The table is `CONTRAST_PAIRS`; the built-in
   themes and Standard pass the same table in the unit tests.
3. **Files:** names `[A-Za-z0-9._-]`, at most 512 KB each and 3 MB together; the type is read from
   the bytes (PNG, JPEG, WebP signatures), not trusted from the field; every named file exists.
4. **SVG:** parsed by a strict scanner and written out again with only listed elements (shapes,
   groups, gradients, clip paths, masks, patterns, text) and attributes (geometry, paint, transforms).
   Scripts, event handlers, `style`, `foreignObject`, `image`, links, external `href` and `url()`,
   `data:` and `javascript:` values, entities other than the five of XML are removed (a warning names
   them); a doctype with an internal subset, or anything that does not parse, is an error.
5. **Licence** from the list above (permissive only, as for the whole project).
6. **Unused files** are dropped (warning).

The app shows the report before anything is stored, with the preview colours, the stickers, the
"in the style of" line, author and licence.

## How the app applies a theme

- Tokens are set as custom properties on `<html>` (`themeVars`), because the app's content security
  policy allows no `<style>` elements. `data-pack="<id>"` marks the active pack.
- The picture is a `data:` URL in `--pack-image` on a fixed layer under the pattern
  (`.app-picture`, packages/ui backgrounds.css). Stickers are shown through `<img>`, where SVG cannot
  run scripts even if one slipped through.
- `shape` sets `data-shape`, `font` sets `data-font` (packages/ui tokens.css).
- A theme replaces the page tint of Standard; the student's pattern stays.
- The pack's stickers join the surprise pool on the device (see
  [architecture/personal-space.md](../architecture/personal-space.md)).

## Rules for content

A theme may be **in the style of** a sport, a game, a season or a place. It must not copy a brand's
logo, a character or artwork it has no right to (also not "redrawn"), and it carries a licence for
everything in it. The validator cannot see this; the guide and the import screen say it.
