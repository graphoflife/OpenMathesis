# Scene catalog

Scenes are the pictures and manipulatives of a problem, a step or a lesson card. A pack returns a
scene as plain JSON; the trusted app draws it on screen and as SVG for print, and generates a text
alternative in every language. Packs never draw. Source:
[packages/pack-sdk/src/scenes.ts](../../packages/pack-sdk/src/scenes.ts). Background: PLAN.md 7.5.

**Status:** catalog v2 (phase 4): sixteen scenes, drawn by `@openmathesis/widgets`
([widgets.md](../architecture/widgets.md)); see them all at `#/dev/scenes` in the app. v1 (phase 1)
had the first six; v2 adds the number strand's pictures (number wall to fraction shape below) and
`conceal`, fraction scales, bar totals and more place names.

General rules:

- Colours are tones `a`, `b`, `c`, never colour values; the theme picks the colours and every tone also
  differs in pattern (a solid, b striped, c dotted), so colour is never the only cue. Descriptions name
  the pattern ("ausgemalt", "gestreift", "gepunktet") when a scene uses more than one tone.
- **Fields.** In a box, cell or label, `null` is an empty field and `"?"` (`ASKED` in the SDK) is the
  asked field: an empty box with a bold outline in tone a and a bold "?". Read aloud as "leer" / "vide" /
  "vuoto" / "empty" / "vid" and "gesucht" / "à trouver" / "da trovare" / "to find" / "da chattar". Scenes
  with an `ask` field (number wall, arithmetic triangle, hundred chart) draw "?" in that place whatever
  value it holds, so a generator may keep the answer in the data.
- **`conceal: true`** on any scene: the description names only the picture and its visible structure,
  never the counts and values ("Zwanzigerfeld mit Plättchen", "Zahlenstrahl von 0 bis 20 mit einem
  markierten Punkt"). Use it whenever the item asks "how many?" or "which number?" about the picture,
  so read-aloud does not give the answer away. Without it, descriptions read every value.
- Every scene has a generated description (`describeScene(scene, locale)`), used as alt text and by
  read-aloud. Authors do not write alt texts for catalog scenes.
- `checkScene(scene)` lists data problems; the validator runs it on every generated scene. Sizes are
  bounded, so a generator bug cannot draw thousands of objects; values must be finite and at most 10⁹;
  text in boxes and labels at most 12 characters.
- Numbers the scene draws itself (bricks, chart cells, ticks) use the locale notation (`1'000` from
  five digits, decimal comma in fr-CH and it-CH, minus sign U+2212). Text the author gives (labels,
  cells of the area model, tree labels) is drawn as given; `·` and `:` as operators become × and ÷ in
  English.

## twenty-frame (Zwanzigerfeld)

Two rows of ten, each row split 5 + 5. Counters fill row by row in the order given.

```json
{ "type": "twenty-frame", "counters": [{ "count": 8, "tone": "a" }, { "count": 5, "tone": "b" }] }
```

- `crossedOut`: the last n counters are crossed out (taking away).
- At most 20 counters.
- de-CH: "Zwanzigerfeld mit 8 und 5 Plättchen"; concealed: "Zwanzigerfeld mit Plättchen".
- Use for: bonds to 10, doubles, crossing ten (fill the first row, then the rest).

## number-line (Zahlenstrahl, Zahlengerade below zero, Rechenstrich)

```json
{
  "type": "number-line", "min": 0, "max": 20, "tick": 1, "labelEvery": 5,
  "marks": [{ "at": 8, "tone": "a" }],
  "jumps": [{ "from": 8, "to": 10, "label": "+2" }, { "from": 10, "to": 13, "label": "+3" }]
}
```

- `empty: true` draws an empty number line (Rechenstrich): no scale, only marks and jumps, positions
  roughly proportional. Its description says "Rechenstrich" and reads the marks, not min and max.
- A mark's `label` replaces its value under the line; `"?"` is the asked mark.
- **Fraction scale** (`fractions: { den, mixed? }`): ticks every 1/den between the whole numbers `min`
  and `max`; whole numbers always labelled (taller ticks), other ticks every `labelEvery` as stacked
  fractions k/den (not reduced: 2/4), or mixed numbers (1 1/4) with `mixed`. `tick` is ignored. Marks
  read as "3/4", "1 1/4", "−3/4".

  ```json
  { "type": "number-line", "min": 0, "max": 2, "tick": 1, "labelEvery": 1,
    "fractions": { "den": 4 }, "marks": [{ "at": 0.75 }, { "at": 1.5, "label": "?" }] }
  ```

- Checks: marks and jumps in [min, max]; at most 200 ticks; at most 40 marks and 40 jumps; with
  `fractions` den 1–24 and min, max whole numbers.
- Use for: counting on, jumps via the next ten, negative numbers, decimals and fractions on a line.

## place-value-table (Stellenwerttafel)

Columns by power of ten from 9 (Milliarden) to −6 (Millionstel): `[3, 2, 1, 0]` is T H Z E,
`[0, -1, -2]` is E z h, `[6, 5, 4]` is M HT ZT. Rows hold digits or `null` (empty cell); `op` puts `+`,
`−` or `=` before a row (result row).

```json
{
  "type": "place-value-table", "places": [2, 1, 0],
  "rows": [{ "digits": [3, 4, 7] }, { "digits": [1, 2, 5], "op": "+" }, { "digits": [4, 7, 2], "op": "=" }]
}
```

- An empty cell is read as "leer" (vide, vuoto, empty, vid).
- Checks: 1–16 distinct places from −6 to 9, at most 16 rows, digits 0–9.
- Use for: place value, written addition and subtraction layouts, aligning decimals.

## base-ten-blocks

Hundreds plates, tens rods and unit cubes, in groups (one group per number).

```json
{ "type": "base-ten-blocks", "groups": [{ "hundreds": 3, "tens": 4, "ones": 7 }, { "hundreds": 1, "tens": 2, "ones": 5, "tone": "b" }] }
```

- At most 6 groups; per group at most 20 hundreds, 50 tens, 50 ones.
- Use for: bundling and unbundling (ten ones become a rod), semi-written addition and subtraction.

## fraction-bars (Bruchstreifen)

Bars of equal length, one under the other.

```json
{ "type": "fraction-bars", "bars": [{ "parts": 4, "shaded": 3, "label": "24 Fr." }, { "parts": 6, "shaded": 1, "tone": "b" }] }
```

- `label` is drawn at the right end of the bar: the whole of a Streckenmodell ("24 Fr."), or `"?"`.
  de-CH: "3 von 4 Teilen gefärbt (Ganzes: 24 Fr.)".
- 1–60 parts per bar; shaded ≤ parts; at most 12 bars.
- Use for: equivalent fractions (same length, finer parts), comparing, adding with a common
  denominator, fraction of an amount.

## balance-scale (Waage)

A balanced scale with boxes of the unknown and unit weights on each side.

```json
{ "type": "balance-scale", "variable": "x", "left": { "x": 3, "units": 5 }, "right": { "x": 0, "units": 11 } }
```

- Natural numbers only: the model breaks down for negative numbers, so steps with negatives use
  plain equations instead.
- en: "Balanced scale: left 3 boxes x and 5 weights, right 11 weights".
- Use for: one-step and two-step equations ("take 5 from both sides").

## number-wall (Zahlenmauer)

Rows of bricks, bottom row first; each brick sits centred on the two below it and is their sum.

```json
{ "type": "number-wall", "rows": [[4, 7, null], [11, 15], [null]], "ask": { "row": 2, "index": 0 } }
```

- `rows[0]` has n bricks (2–5), `rows[i]` has n − i, up to the single top brick. `null` is an empty
  brick; `ask` is drawn with "?".
- Check: a given brick over two given bricks must be their sum (so a generator bug shows up); any
  finite numbers (negative and decimal walls work too).
- de-CH: "Zahlenmauer mit 3 Reihen, von unten nach oben: 4, 7, leer; 11, 15; gesucht".
- Use for: practice with a built-in check (stretch slot), up adds, down subtracts.

## arithmetic-triangle (Rechendreieck)

A triangle cut into three corner fields by lines from its centre; outside each side a box with the sum
of the two corners next to it.

```json
{ "type": "arithmetic-triangle", "inner": [5, 3, null], "outer": [8, null, 12], "dots": true, "ask": { "place": "outer", "index": 1 } }
```

- `inner`: top, bottom left, bottom right. `outer`: left (top + bottom left), bottom (bottom left +
  bottom right), right (top + bottom right). The pairs are exported as `TRIANGLE_SIDES`.
- `dots: true` draws the inner fields as dots in rows of five (0–20 each) for year 1.
- Check: a given outer box must be the sum of its two given corners.
- de-CH: "Rechendreieck, innen oben 5 Punkte, links unten 3 Punkte, rechts unten leer; aussen links 8,
  unten gesucht, rechts 12".
- Use for: sums and missing parts in a puzzle format; operative series.

## hundred-chart (Hundertertafel)

Numbers in rows of ten, a thicker line after five columns and after the fifth row.

```json
{
  "type": "hundred-chart", "start": 1,
  "marks": [{ "at": 4 }, { "at": 8 }, { "at": 6, "tone": "b" }, { "at": 12 }, { "at": 12, "tone": "b" }],
  "blank": [46, 47], "ask": 32
}
```

- `start`: 1 for 1–100, 0 for 0–99, 101 for 101–200; must end in 0 or 1. `rows` (1–10, default 10)
  shows a window (Ausschnitt): `{ "start": 31, "rows": 3 }` is 31–60.
- `marks` colour cells; a cell marked in two tones is split between them (common multiples). `blank`
  cells show no number; `ask` shows "?". All must lie in the window.
- Blank and asked cells are read by position ("Reihe 5 Spalte 6"), never by their number; the range
  ("von 1 bis 100") is left out when its first or last cell is blank.
- de-CH: "Hundertertafel von 1 bis 100, ausgemalt: 4, 8; gestreift: 6; leer: Reihe 5 Spalte 6, Reihe 5
  Spalte 7; gesucht: Reihe 4 Spalte 2".
- Use for: ±1 and ±10 as moves, chart sections, patterns of multiples, kgV, sieve of primes.

## dot-field (Punktefeld, Hunderterquadrat)

`rows` × `cols` dots (1–20 each) with a gap after every five; or, with `squares`, adjacent squares with
a thick line every five (hundred square for percent).

```json
{ "type": "dot-field", "rows": 7, "cols": 6, "fill": [{ "count": 30, "tone": "a" }, { "count": 12, "tone": "b" }], "splitRow": 5 }
```

- `fill` fills row by row in these tones; the rest are empty outlines. Default: all filled, tone a.
- `splitRow` / `splitCol`: a split line after that many rows / columns (7 · 6 = 5 · 6 + 2 · 6; the
  Malwinkel cover).
- de-CH: "Punktefeld mit 7 Reihen zu 6 Punkten, davon 30 ausgemalt und 12 gestreift, Trennlinie nach 5
  Reihen"; squares: "Quadratraster mit 10 Reihen zu 10 Quadraten, davon 37 ausgemalt und 63 leer".
- Use for: times tables as arrays, swapping, splitting at five, doubles as two equal rows, divisors as
  rectangles, percent of a hundred square.

## area-model (Rechteck, Malkreuz)

A product split into parts: the first factor down the side, the second along the top, products in the
cells. Parts and cells are text, so terms work too ("x", "2a", "2ax").

```json
{
  "type": "area-model", "rows": ["20", "3"], "cols": ["40", "5"],
  "rowSizes": [20, 3], "colSizes": [40, 5],
  "cells": [["800", "100"], ["120", "?"]]
}
```

- 1–4 parts each way. `rowSizes` / `colSizes` draw the rectangle to scale (one scale when both are
  given; parts too thin for their text are widened); without them the parts are equal.
- `cells` row by row: text, `null` (empty) or `"?"`. Parts may be `"?"` too (division as a missing side).
- `cross: true` draws the Malkreuz: the times sign in the corner, the parts as headings, the cells as
  empty boxes to fill. Sizes are ignored.
- de-CH: "Rechteck (20 + 3) mal (40 + 5), Felder: 800, 100; 120, gesucht"; concealed: "Rechteck, 2 mal 2
  Felder".
- Use for: splitting a factor (semi-written multiplication), the distributive law, expanding brackets,
  division as the missing side.

## equal-groups

Plates with the same number of counters (`groups` 0–12, `each` 0–12) and `loose` counters below
(0–40): the remainder, or the counters before sharing.

```json
{ "type": "equal-groups", "groups": 4, "each": 3, "loose": 2, "tone": "a" }
```

- More than six plates go into two rows; loose counters lie in rows of ten split 5 + 5.
- Empty plates with loose counters show the start of sharing. At least one plate or one counter.
- de-CH: "4 Teller mit je 3 Plättchen, dazu 2 einzelne Plättchen"; "3 leere Teller, dazu 12 einzelne
  Plättchen".
- Use for: the idea of multiplication and division (sharing, grouping), division with remainder.

## tree (Faktorbaum, Rechenbaum)

```json
{ "type": "tree", "kind": "factor", "root": { "label": "60", "children": [
  { "label": "6", "children": [{ "label": "2", "tone": "a" }, { "label": "3", "tone": "a" }] },
  { "label": "10", "children": [{ "label": "2", "tone": "a" }, { "label": "?" }] } ] } }
```

- `kind: "factor"`: root on top, branches down; leaves sit at their depth. `kind: "calc"`
  (Rechenbaum): the numbers of the term on the top line in order, each operation (`op`, drawn in a
  circle) joins two results below them, the result at the bottom.
- Nodes have 0 or 2 children, at most 5 levels; in a Rechenbaum every joining node needs `op`
  (`+`, `−`, `·`, `:`). `label` is text, `null` (empty box) or `"?"`. `tone` fills the box in that
  tone (primes in a factor tree).
- de-CH: "Faktorbaum: 60 = 6 · 10; 6 = 2 · 3; 10 = 2 · gesucht; markiert: 2, 3, 2"; en (calc):
  "Calculation tree: 4 × 5 = 20; 3 + 20 = to find".
- Use for: prime factorisation, order of operations, brackets changing the tree.

## column-calc (written calculation on squared paper)

Lines of characters on Häuschenpapier, one character per square.

```json
{ "type": "column-calc", "width": 6, "lines": [
  { "text": "347", "end": 5 }, { "text": "+285", "end": 5 },
  { "text": "11", "end": 4, "small": true }, { "text": "6?2", "end": 5, "rule": true } ] }
```

- `width` 1–20 squares, 1–16 lines. `text` uses digits, `+ − · : =`, `.` or `,` (both drawn as the
  locale's decimal sign), `" "` (empty square) and `"?"` (asked square). The ASCII hyphen is not
  allowed: write U+2212 `−`.
- `end` is the square (1-based) where the text ends, default `width` (right-aligned); shifted rows of a
  written multiplication end earlier.
- `small`: carries, drawn small in the lower part of their squares and read digit by digit; `rule`: a
  line above (the result line), spanning the squares the calculation uses; `tone` underlines the line.
- de-CH: "Schriftliche Rechnung: 347; +285; Übertrag 1 1; Strich, 6 gesucht 2".
- Use for: written addition, subtraction, multiplication and division layouts with carries and shifts.

## double-line (doppelter Zahlenstrahl, Prozentstreifen)

Two scales on one length: amounts above, percent (or a second quantity) below.

```json
{
  "type": "double-line", "bar": true,
  "marks": [{ "at": 0, "top": "0", "bottom": "0" }, { "at": 0.3, "top": "?", "bottom": "30" }, { "at": 1, "top": "60", "bottom": "100" }],
  "shaded": 0.3, "topUnit": "Fr.", "bottomUnit": "%"
}
```

- `at` is the position as a fraction 0–1 of the length (an increase beyond 100 % puts 100 % before 1).
  `top` and `bottom` are text, `null` (empty box) or `"?"`; leave one out for a mark with one label.
  `tone` puts a dot in that tone on the mark.
- `bar: true` draws the Prozentstreifen; otherwise two lines with dashed connectors. `shaded` fills from
  0 to that fraction (tone a). `topUnit` / `bottomUnit` stand after the end of each scale.
- At most 12 marks; more than four get crowded.
- de-CH: "Prozentstreifen: 0 Fr. entspricht 0 %, gesucht entspricht 30 %, 60 Fr. entspricht 100 %;
  gefärbt bis 30 %".
- Use for: the three percent problems, rule of three, proportional amounts.

## fraction-shape

A circle, rectangle or square cut into `parts` (1–24), the parts listed in `shaded` filled.

```json
{ "type": "fraction-shape", "shape": "circle", "parts": 8, "shaded": [0, 1, 2] }
```

- Circle: sectors from 12 o'clock clockwise. Rectangle and square: a grid of equal parts, as square as
  the number allows (12 = 3 × 4, 7 = 1 × 7), numbered row by row, so scattered shading is possible.
- `sizes`: unequal parts ("is this a third?"), one relative size per part; rectangles and squares become
  strips, circles unequal sectors. The description says "ungleiche Teile" (concealed: neither).
- de-CH: "Kreis, in 8 gleiche Teile geteilt, davon 3 gefärbt".
- Use for: fractions as parts of a whole, equal parts, the same fraction in different shapes.

## Later scenes

Planned in PLAN.md 7.5: coins and notes (CHF), clock, coordinate plane, function plot, geometry
primitives, charts, table. Many double as answer inputs (tapping a cell, a mark or a brick). A new scene
needs a type in `scenes.ts`, a check with size bounds, a description in five languages (with its
concealed form), a renderer, an example in `examples.ts`, and an entry here.
