# `@openmathesis/widgets`

React components for scenes, and later for manipulatives and answer inputs. It knows React and the
pack SDK's scene types, but not the engine or the app (PLAN.md section 6; lint rule in
[tooling.md](tooling.md)).

**Status:** phase 1, step 8: the six scenes of catalog v1 render on screen. Verified: unit tests
(every example in all five languages, tone patterns, counts of counters, parts, blocks and weights,
locale notation, place heads), a look at every example in the light and dark themes on desktop and
phone width through the gallery. Not verified: print output (the exam renderer of phase 7 will turn
the same SVG into PDF), screen readers on devices. No animation and no interaction yet.

## Scenes

`<SceneView scene={scene} locale={locale} />` draws any catalog scene
([scene-catalog.md](../authoring/scene-catalog.md)) as one inline SVG:

| Scene | Component | Notes |
|---|---|---|
| `twenty-frame` | `TwentyFrame.tsx` | 2 × 10 cells with a wider gap after five; counters row by row; crossed-out counters are faded and crossed |
| `number-line` | `NumberLine.tsx` | ticks every `tick`, labels every `labelEvery`; marks are dots in their tone; jumps are arcs with arrowheads and labels; `empty` draws a Rechenstrich and labels the marks with their values |
| `place-value-table` | `PlaceValueTable.tsx` | one column per place with local heads (H Z E, C D U, h da u, H T O, T D U); a thick line between ones and tenths; a rule above the result row |
| `base-ten-blocks` | `BaseTenBlocks.tsx` | plates 10 × 10, rods 1 × 10, cubes in towers of five; groups side by side |
| `fraction-bars` | `FractionBars.tsx` | equal-length bars, the first `shaded` parts filled |
| `balance-scale` | `BalanceScale.tsx` | boxes for the variable, outlined weights for units; more than 6 boxes or 12 weights become one labelled box or weight |

Rules every renderer follows:

- **Natural size.** One SVG unit is one CSS pixel. The SVG carries its natural `width` and `height`
  and only shrinks (`max-width: 100%`), so text in a picture stays near body size and a small table is
  never blown up.
- **Text alternative.** The SVG has `role="img"` and `aria-label` from `describeScene(scene, locale)`;
  nothing inside is read separately.
- **Tones, not colours.** Tone `a` is solid, `b` striped, `c` dotted, so colour is never the only cue.
  The patterns live in `tones.tsx`; their ids come from `useId`, so two scenes on a page never share
  them.
- **Numbers in the locale notation.** Labels go through `formatNumber` with the locale's notation
  (decimal comma in fr-CH and it-CH, minus sign U+2212). Short words (place heads) are in `labels.ts`
  in all five languages; Romansh is unreviewed (gate G4).
- **Tokens only.** Fills and strokes are `style` properties that read theme variables, never colour
  values.

## Theme tokens for scenes

Defined per theme in `packages/ui/src/styles/themes.css`; contrast is checked in `themes.test.ts`
(3:1 against the surface and the empty cells, 4.5:1 for text on tone `a`).

| Token | Use |
|---|---|
| `--tone-a`, `--tone-b`, `--tone-c` | the three tones |
| `--tone-pattern` | stripes and dots on tones `b` and `c` |
| `--tone-on-a` | text on tone `a` (the variable in a box) |
| `--scene-line` | lines, ticks, outlines, the scale |
| `--scene-empty` | empty cells and parts |

## Gallery

`#/dev/scenes` in the app (not linked from any screen) shows `SCENE_EXAMPLES` with their descriptions in
the current language and theme, for design review.

## Files

- `src/scenes/SceneView.tsx`: dispatch by scene type, container class.
- `src/scenes/<Scene>.tsx`: one renderer per scene type.
- `src/scenes/tones.tsx`: tone fills, patterns and shared line styles.
- `src/scenes/labels.ts`: place heads and number formatting.
- `src/scenes/examples.ts`: the gallery and test examples.
- `src/scenes/SceneView.test.tsx`: unit tests (happy-dom).
