# Scene catalog

Scenes are the pictures and manipulatives of a problem, a step or a lesson card. A pack returns a
scene as plain JSON; the trusted app draws it on screen and as SVG for print, and generates a text
alternative in every language. Packs never draw. Source:
[packages/pack-sdk/src/scenes/](../../packages/pack-sdk/src/scenes/) (types in `types.ts`, checks in
`check.ts`, descriptions in `describe.ts` with the words of each language in `words/`). Background: PLAN.md 7.5.

**Status:** catalog v3 (phase 9) plus `picture` (NMG, phase 12): twenty-seven scenes, drawn by `@openmathesis/widgets`
([widgets.md](../architecture/widgets.md)); see them all at `#/dev/scenes` in the app. v1 (phase 1)
had the first six; v2 adds the number strand's pictures (number wall to fraction shape below) and
`conceal`, fraction scales, bar totals and more place names; v3 adds the pictures of "Form und Raum" and
"Grössen, Funktionen, Daten und Zufall" (clock to chance below).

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
- **Coordinates** in descriptions use the school notation of each language: A(2|3) in German and
  Romansh, A(2 ; 3) in French (narrow no-break space before the semicolon), A(2; 3) in Italian, A(2, 3)
  in English.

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

## clock (Uhr)

An analogue Swiss school clock: bar ticks, numbers 1–12, hour and minute hands; with `seconds` the
seconds hand with its disk (tone a).

```json
{ "type": "clock", "hours": 14, "minutes": 35, "digital": true }
```

- `hours` 0–23, `minutes` 0–59, `seconds` 0–59. The dial shows hours mod 12; `digital: true` adds the
  time as hh:mm (hh:mm:ss with seconds) below, with the hours as given (14:35).
- `ticks`: `"minutes"` (default, every minute) or `"hours"`; `numbers: false` leaves the numbers off
  (reading by position).
- Read as the dial shows it ("2.30 Uhr"), with `digital` as the display shows it ("14.35 Uhr"). de-CH:
  "Zeigeruhr mit Digitalanzeige, 14.35 Uhr"; fr-CH "… 14 h 35"; en "Analogue clock … showing 14:35".
  Concealed: "Zeigeruhr" (with "mit Digitalanzeige").
- Use for: reading the time, full, half and quarter hours, durations with a second clock.

## money (Geld)

Swiss coins and notes, values in Rappen: 5, 10, 20, 50, 100, 200, 500 (coins) and 1000, 2000, 5000,
10000, 20000, 100000 (notes; `MONEY_VALUES`).

```json
{ "type": "money", "items": [{ "value": 500, "count": 1 }, { "value": 20, "count": 3 }, { "value": 1000, "count": 2 }] }
```

- Coins are circles sized like the real ones, notes labelled rectangles with a band in a tone; each piece
  shows its value and the local unit (Fr./Rp., fr./ct., fr./rp.). No images of real money.
- Notes are drawn first, then coins, each in the order given. At most 30 pieces.
- de-CH: "Geld: 1 Münze zu 5 Fr., 3 Münzen zu 20 Rp. und 2 Noten zu 10 Fr." (pieces of a value counted
  together, largest first); concealed: "Münzen und Noten".
- Use for: counting money, paying an amount, change, Franken and Rappen as decimals.

## ruler (Lineal)

A ruler of `length` cm (1–30) and an object lying above it from `from` to `to` (in mm).

```json
{ "type": "ruler", "length": 12, "object": { "from": 0, "to": 74, "label": "?" } }
```

- `unit`: `"mm"` (default, cm and mm ticks) or `"cm"` (cm ticks only, years 2–3). The object's `label`
  is written above it; `"?"` is the asked length.
- Check: 0 ≤ from < to ≤ length · 10.
- de-CH: "Lineal von 0 bis 12 cm, darüber ein Streifen von 0 cm bis 7.4 cm (gesucht)"; concealed:
  "Lineal mit einem Streifen darüber". Use `conceal` when the length is the answer.
- Use for: measuring lengths, cm and mm, objects that do not start at 0.

## figure (plane geometry)

Plane figures, optionally on squared paper or a dot grid. Coordinates are grid units, y up.

```json
{
  "type": "figure", "grid": { "width": 10, "height": 7 },
  "items": [
    { "kind": "polygon", "points": [[1, 1], [6, 1], [6, 4], [1, 4]], "fill": true,
      "sideLabels": ["5 cm", "3 cm", null, "?"], "vertexLabels": ["A", "B", "C", "D"], "rightAngles": [0, 1, 2, 3] },
    { "kind": "point", "at": [8, 6], "label": "P" },
    { "kind": "segment", "from": [7, 1], "to": [9, 4], "label": "s", "dashed": true }
  ]
}
```

- `grid`: `width` × `height` units (1–30 each), `kind` `"squares"` (default) or `"dots"`. Every item must
  lie on the grid. Without a grid the figure may span at most 30 units each way.
- Items (1–30, drawn in order):
  - `polygon`: 3–12 `points`; `fill` in its `tone`; `sideLabels[i]` on the side from corner i to i + 1
    (outside), `vertexLabels[i]` at corner i, `rightAngles` (corner indexes, a small square),
    `angleLabels[i]` (an arc inside corner i and its label; `null` = none).
  - `circle`: `center`, `r` (up to 15), `fill`, `tone`; `radius` or `diameter` draws that line with the
    centre dot, and `label` goes on it ("r = 2 cm", "?"); otherwise `label` names the circle beside it.
    `centerDot` marks the centre alone.
  - `segment`: `from`, `to`, `label`, `tone`, `dashed`; ends drawn as dots.
  - `point`: `at`, `label`, `tone`; drawn as a cross.
  - `axis`: a mirror line (dash-dot) from `from` to `to`, optional `label`.
  - `angle`: two rays from `vertex` through `from` and `to` with an arc (`right: true`: a square) and its
    `label`.
- Labels are author text (at most 12 characters), drawn as given; `"?"` is an asked box.
- Read item by item; on a grid with coordinates. de-CH: "Figur auf Karopapier: Viereck ABCD mit den Ecken
  (1|1), (6|1), (6|4), (1|4), Seiten AB 5 cm, BC 3 cm, DA gesucht, rechte Winkel bei A, B, C und D; Punkt
  P(8|6); Strecke s von (7|1) bis (9|4), gestrichelt". Sides are named by their corners when every
  corner has a label. Polygons are named by their number of corners only (Dreieck, Viereck, …), never
  as rectangle or square, so the description does not answer "which shape is this?". Concealed: the
  kinds only, polygons without their corners ("Figur auf Karopapier: Figur, Punkt, Strecke"), so
  counting corners keeps its answer.
- Use for: shapes, perimeter and area on squared paper, symmetry (shape, mirror line, image), angles,
  circles, constructions.

## solid (Körper)

A solid as a line drawing (cabinet projection: depth at 45°, half length), hidden edges dashed; or the
net of a cube or cuboid.

```json
{ "type": "solid", "kind": "cuboid", "labels": { "a": "5 cm", "b": "3 cm", "c": "?" } }
```

- `kind`: `cube`, `cuboid`, `prism-triangle`, `pyramid-square`, `cylinder`, `cone`, `sphere`. The
  proportions are fixed; labels carry the measures.
- `labels`: `a` (front bottom edge, length), `b` (depth edge), `c` (height edge of a cuboid; the length
  of a prism), `r` (radius, drawn as a dotted line), `h` (height of a prism's triangle, pyramid, cylinder
  or cone; dotted helper line). `"?"` is asked.
- `net: true` (cube and cuboid only): the cross net of six faces; `a` under the bottom face, `b` and `c`
  at the side.
- de-CH: "Quader, a = 5 cm, b = 3 cm, c gesucht"; a label that is just its letter reads as the letter
  ("Zylinder, r, h"); concealed: "Geometrischer Körper" or "Körpernetz" (the kind is left out, so
  "which solid is this?" can be asked).
- Use for: naming solids, edges and faces, nets, volume and surface of cuboids.

## cubes (Würfelgebäude, Bauplan)

A building of unit cubes as an isometric drawing, or its plan from above with the heights.

```json
{ "type": "cubes", "heights": [[3, 2, 1], [2, 1, 0], [1, 1, 1]] }
```

- `heights[row][column]`: rows from back to front, columns left to right, 0–9 each, at most 6 × 6.
- `view: "top"`: the Bauplan, a grid with the height in each cell (empty for 0) and a thick front edge.
- de-CH: "Würfelgebäude aus 12 Würfeln, Höhen von hinten nach vorne: 3, 2, 1; 2, 1, 0; 1, 1, 1";
  concealed: "Würfelgebäude" / "Bauplan von oben". Use `conceal` for "how many cubes?".
- Use for: counting cubes, volume by counting, views and plans.

## plane (Koordinatensystem)

A coordinate plane with grid, axes with arrows (named x and y) and numbers in the locale notation.

```json
{
  "type": "plane", "x": [-5, 5], "y": [-4, 4],
  "points": [{ "x": 2, "y": 3, "label": "A" }, { "x": -3, "y": -1, "label": "B", "tone": "b" }],
  "lines": [{ "kind": "line", "m": 0.5, "q": -1, "label": "g" }]
}
```

- `x`, `y`: [min, max], span at most 40 each; 0 may lie outside (the axis then runs along the edge).
  `step` (default 1) is the grid and tick step, at most 40 steps per axis; `labelEvery` labels every n-th
  tick (default: every tick, every second above 20 steps).
- `points` (at most 26, inside the window) are crosses with labels; `polygons` (at most 6, 2–12 corners)
  outlines or filled in their tone; `lines` (at most 6): `line` y = m·x + q clipped to the window,
  `segment`, or `curve` through 2–100 points (a polyline, clipped).
- de-CH: "Koordinatensystem, x von −5 bis 5, y von −4 bis 4; Punkte A(2|3), B(−3|−1); Gerade g: y = 0.5x
  − 1"; a curve with up to 8 points reads its points, a longer one its ends. An asked point label reads
  "gesucht" without coordinates. Concealed: "Koordinatensystem mit Punkten und Linien".
- Use for: reading and plotting points, proportional and linear functions, graphs from value tables,
  shapes in the plane.

## chart (Diagramme)

Bar, column and line charts, pictograms and tally charts.

```json
{ "type": "chart", "kind": "column", "categories": ["Mo", "Di", "Mi", "Do", "Fr"], "values": [12, 8, 15, 6, 10], "unit": "kg", "ask": 2 }
```

- `kind`: `column` (vertical bars), `bar` (horizontal), `line`, `pictogram`, `tally`. 1–12
  `categories` (at most 12 characters), one value each (0 to 10⁶).
- Value axis: `max` (default a round number above the largest value), `step` (default about five
  steps of 1, 2, 2.5 or 5 × 10ⁿ; no 2.5 when all values are whole), at most 20 steps; `unit` at the axis.
- `pictogram`: one icon stands for `perIcon` (default 1), parts of icons are cut; at most 20 icons per
  row; a legend below. `tally`: whole values up to 50, strokes in fives.
- `ask`: the category drawn as "?" (no bar, no point, no icons).
- de-CH: "Säulendiagramm: Mo: 12 kg; Di: 8 kg; Mi: gesucht; Do: 6 kg; Fr: 10 kg"; pictogram: "Piktogramm,
  ein Symbol steht für 5: …". Concealed: the kind and the categories ("Säulendiagramm: Mo, Di, Mi, Do,
  Fr").
- Use for: reading and drawing diagrams, comparing data, tally counts of experiments.

## table (Tabelle)

A value table or data table.

```json
{ "type": "table", "rows": [["x", 1, 2, 3, 4], ["y", 2.5, 5, "?", null]], "firstColumnHeader": true }
```

- `rows`: 1–10 rows of 1–8 cells, all the same length; numbers drawn in the locale notation, text as
  given (at most 12 characters), `null` empty, `"?"` asked. `header`: column heads (same length).
  `firstColumnHeader`: the first column is a head column (a value table laid out across).
- de-CH: "Tabelle: x: 1, 2, 3, 4; y: 2.5, 5, gesucht, leer"; with `header`: "Tabelle mit den Spalten
  Name, Grösse, Alter: Lea, 1.42 m, 11; …". Concealed: the heads only ("Tabelle: x, y").
- Use for: value tables of proportional and linear functions, data, frequency tables.

## chance (Zufall)

Spinner (Glücksrad), urn with balls, dice and coins.

```json
{ "type": "chance", "kind": "spinner", "parts": [{ "tone": "a", "count": 3, "label": "1" }, { "tone": "b", "count": 2 }, { "tone": "d", "count": 1 }] }
```

- `parts` (at most 8): `count` equal sectors (spinner, at most 24 in all, from 12 o'clock clockwise in the
  order given) or balls (urn, at most 30) per part, in `tone` (default a) with an optional `label` on
  each sector or ball. **Tone `d`** exists only here: a check pattern, so four outcomes are told apart
  without a fourth colour; colour is never the only cue.
- `dice` and `coin` ignore `parts` (give `[]`). `faces` for dice: the faces on top, 1–6, one or two
  dice (absent: one die in perspective showing 1, 2, 3); for coins: 0 heads, 1 tails, one to three coins
  (absent: both sides of one coin). Coins show the local words (Kopf/Zahl, face/pile, testa/croce,
  heads/tails, chau/cifra).
- de-CH: "Glücksrad mit 8 gleich grossen Feldern: 3 ausgemalt (1), 2 gestreift (2), 2 gepunktet (3) und
  1 kariert (4)"; "Urne mit 10 Kugeln: 5 ausgemalt, 3 gestreift und 2 kariert"; "Zwei Spielwürfel, oben
  3 und 6"; "2 Münzen: Kopf, Zahl". Concealed: "Glücksrad mit Feldern", "Urne mit Kugeln", "Zwei
  Spielwürfel", "Münzen".
- Use for: possible outcomes, more and less likely, probability as a fraction, experiments.

## picture (Bilder)

Pictures from the picture set by name (`cow`, `carrot`; list:
[packages/pictures/src/pictures.ts](../../packages/pictures/src/pictures.ts), page:
[pictures.md](../architecture/pictures.md)), in a row: up to five of one picture side by side, the
entries next to each other, wrapping. For young learners who barely read (NMG years 1–2).

```json
{
  "type": "picture",
  "pictures": [{ "picture": "cow", "count": 3 }, { "picture": "pig" }],
  "label": "Drei Kühe und ein Schwein"
}
```

- 1–6 entries; `count` 1–10 (default 1); at most 20 pictures in all. Names are lowercase words joined
  by hyphens (`fallen-leaf`); `checkScene` checks the form, `omp validate` that the name is in the set.
- **`label`** is the text alternative, written by the generator in the prompt's locale (only it knows
  what the pictures mean in this problem): plain text, 1–200 characters, no `$`. It is the only scene
  whose description the author writes; `describeScene` returns it. Concealed: "ein Bild" / "une image"
  / "un’immagine" / "a picture" / "in maletg", for "how many cows?" items.
- Drawn as SVG `<image>` elements of the app's own files (no scripts run in them). Not printed: the
  exam PDF leaves picture scenes out (paper shows the labels of options and cards).
- Use for: NMG prompts ("Which animal gives milk?" with a cow), counting things, a card's picture.

## Later scenes

PLAN.md 7.5's list is now drawn (function plots are `plane` with lines and curves). Many scenes could
double as answer inputs later (tapping a cell, a mark, a brick or a point in the plane). A new scene
needs a type in `scenes/types.ts`, a check with size bounds in `check.ts`, a description in
`describe.ts` with words in all five `words/` files (with its
concealed form), a renderer, an example in `examples.ts`, and an entry here.
