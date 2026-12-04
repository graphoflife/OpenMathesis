# Scene catalog

Scenes are the pictures and manipulatives of a problem, a step or a lesson card. A pack returns a
scene as plain JSON; the trusted app draws it on screen and as SVG for print, and generates a text
alternative in every language. Packs never draw. Source:
[packages/pack-sdk/src/scenes.ts](../../packages/pack-sdk/src/scenes.ts). Background: PLAN.md 7.5.

**Status:** catalog v1 (phase 1): six scenes, drawn by `@openmathesis/widgets`
([widgets.md](../architecture/widgets.md)); see them all at `#/dev/scenes` in the app.

General rules:

- Colours are tones `a`, `b`, `c`, never colour values; the theme picks the colours and every tone also
  differs in pattern, so colour is never the only cue.
- Every scene has a generated description (`describeScene(scene, locale)`), used as alt text and by
  read-aloud. Authors do not write alt texts for catalog scenes.
- `checkScene(scene)` lists data problems; the validator runs it on every generated scene.

## twenty-frame (Zwanzigerfeld)

Two rows of ten, each row split 5 + 5. Counters fill row by row in the order given.

```json
{ "type": "twenty-frame", "counters": [{ "count": 8, "tone": "a" }, { "count": 5, "tone": "b" }] }
```

- `crossedOut`: the last n counters are crossed out (taking away).
- At most 20 counters.
- de-CH: "Zwanzigerfeld mit 8 und 5 Plättchen".
- Use for: bonds to 10, doubles, crossing ten (fill the first row, then the rest).

## number-line (Zahlenstrahl, Rechenstrich)

```json
{
  "type": "number-line", "min": 0, "max": 20, "tick": 1, "labelEvery": 5,
  "marks": [{ "at": 8, "tone": "a" }],
  "jumps": [{ "from": 8, "to": 10, "label": "+2" }, { "from": 10, "to": 13, "label": "+3" }]
}
```

- `empty: true` draws an empty number line (Rechenstrich): no scale, only marks and jumps, positions
  roughly proportional.
- Marks and jumps must lie in [min, max]; at most 200 ticks.
- Use for: counting on, jumps via the next ten, negative numbers, decimals and fractions on a line.

## place-value-table (Stellenwerttafel)

Columns by power of ten: `[3, 2, 1, 0]` is T H Z E, `[0, -1, -2]` is E z h. Rows hold digits or
`null` (empty cell); `op` puts `+`, `−` or `=` before a row (result row).

```json
{
  "type": "place-value-table", "places": [2, 1, 0],
  "rows": [{ "digits": [3, 4, 7] }, { "digits": [1, 2, 5], "op": "+" }, { "digits": [4, 7, 2], "op": "=" }]
}
```

- Use for: place value, written addition and subtraction layouts, aligning decimals.

## base-ten-blocks

Hundreds plates, tens rods and unit cubes, in groups (one group per number).

```json
{ "type": "base-ten-blocks", "groups": [{ "hundreds": 3, "tens": 4, "ones": 7 }, { "hundreds": 1, "tens": 2, "ones": 5, "tone": "b" }] }
```

- Use for: bundling and unbundling (ten ones become a rod), semi-written addition and subtraction.

## fraction-bars (Bruchstreifen)

Bars of equal length, one under the other.

```json
{ "type": "fraction-bars", "bars": [{ "parts": 4, "shaded": 1 }, { "parts": 6, "shaded": 1, "tone": "b" }, { "parts": 12, "shaded": 5, "tone": "c" }] }
```

- 1–60 parts per bar; shaded ≤ parts.
- Use for: equivalent fractions (same length, finer parts), comparing, adding with a common
  denominator.

## balance-scale (Waage)

A balanced scale with boxes of the unknown and unit weights on each side.

```json
{ "type": "balance-scale", "variable": "x", "left": { "x": 3, "units": 5 }, "right": { "x": 0, "units": 11 } }
```

- Natural numbers only: the model breaks down for negative numbers, so steps with negatives use
  plain equations instead.
- en: "Balanced scale: left 3 boxes x and 5 weights, right 11 weights".
- Use for: one-step and two-step equations ("take 5 from both sides").

## Later scenes

Planned in PLAN.md 7.5: hundred chart, dot array and area model (Malkreuz), fraction circles, coins and
notes (CHF), clock, coordinate plane, function plot, geometry primitives, charts, table, number wall
(Zahlenmauer). Many double as answer inputs. A new scene needs a type in `scenes.ts`, a check, a
description in five languages, a renderer, and an entry here.
