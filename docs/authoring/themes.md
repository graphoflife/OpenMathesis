# Making a theme

For teachers (and the AI they ask) who want a theme for their class: "a tennis theme", "autumn",
"space", "our football club's colours". The format is in [specs/theme-pack.md](../specs/theme-pack.md);
a complete example is [examples/theme-tennis](../examples/theme-tennis/).

## The short way

1. Copy `docs/examples/theme-tennis` to a new folder and change `id` and `names`.
2. Change the colours in `theme.json` (see "Colours that pass" below) and replace the pictures.
3. Check and build it:

   ```bash
   pnpm omp theme build my-theme
   ```

   It prints every problem (too little contrast, a file too big, something removed from an SVG) and
   writes `my-theme/<id>.theme.json` when there are no errors.
4. Put the file on the students' devices (a USB stick, the school's file share, a message) and load
   it: Settings → Designs → "Design laden". The app checks it again and shows what it found before
   anything is stored.

Without the command line: write the single JSON file directly (pictures as SVG text in `files`) and
load it; the app runs the same checks.

## Asking an AI for a theme

Give it this page and the spec, and say what you want. A brief that works:

> Make an OpenMathesis theme pack (format: docs/specs/theme-pack.md) "in the style of" a clay tennis
> court. Light and dark colours that pass the contrast table; `shape: soft`; a faint tiled background
> picture of court lines as SVG; three stickers (ball, racket, cup) as simple flat SVG on a 64 × 64
> grid with a dark outline; names in de-CH, fr-CH, it-CH, en, rm; licence CC0-1.0; a short sound set.
> Draw everything yourself; no logos, no characters, no copied artwork.

Then run `pnpm omp theme validate` on the result and fix what it reports (or let the AI fix it).

## "In the style of", never a copy

A theme may look like a sport, a game, a season or a place. It must not contain a brand's logo, a
character from a game, film or book, a club's crest or a photo you have no right to — also not
redrawn "almost the same". Fill `inStyleOf` with what it is inspired by; the import screen shows it.
Everything in the pack carries the licence named in `license`, and only permissive licences load.

## Colours that pass

- Start from Standard and change little: the accent colour, the page and surfaces, the figure tones.
- The accent needs 4.5:1 against white surfaces in light mode (a darker, fuller colour), and white or
  near-black text on it needs 4.5:1. In dark mode use a lighter accent with dark text on it
  (`color-on-accent`).
- Change `color-accent-hover` and `color-accent-soft` with the accent, and `tone-a` too (it is often
  the accent in figures).
- Pages and surfaces stay quiet: a light tint in light mode, a deep shade in dark mode. Colourful is
  for the accent, the figures and the stickers.
- The validator names each failing pair with its ratio, for example "light: color-accent on
  color-surface 3.1:1, needs 4.5:1": make the first colour darker (light mode) or lighter (dark mode).

## Pictures

- SVG is best: small, sharp at any size, and checked element by element. Flat shapes, a dark outline
  for stickers, no text. Plain `fill` and `stroke` attributes; `style` attributes are removed.
- PNG, JPEG and WebP are allowed (at most 512 KB each, 3 MB in all). Photos as backgrounds are rarely a
  good idea: they fight with the problems on top.
- The background lies under every page at `opacity` 0.05–1: keep it faint (0.1–0.2 in light mode).

## Sounds

Notes, not recordings: a few short notes per event (`correct`, `mastered`, `collect`). High and short
is friendly; keep `gain` low for `square`. There is never a sound for a wrong answer.
