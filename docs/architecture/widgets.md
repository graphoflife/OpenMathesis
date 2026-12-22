# `@openmathesis/widgets`

React components for scenes, rich text and answer inputs (manipulatives come later). It knows React and
the pack SDK's types, but not the engine or the app (PLAN.md section 6; lint rule in
[tooling.md](tooling.md)).

**Status:** phase 1, step 8: the six scenes of catalog v1 render on screen. Verified: unit tests
(every example in all five languages, tone patterns, counts of counters, parts, blocks and weights,
locale notation, place heads), a look at every example in the light and dark themes on desktop and
phone width through the gallery. Step 9 adds rich text and the answer inputs. Verified: unit tests
(keypad typing and deleting, keyboard filtering, focus per box, Enter, choice with arrow keys, local
labels), every input typed and checked by hand in the input gallery, including MathLive with the
keypad. Not verified: print output (the exam renderer of phase 7 will turn the same SVG into PDF),
screen readers and touch on real devices, iPad Scribble. No animation and no manipulation yet.

Phase 3 adds the pen: writing surface, scratchpad and pen answers (below). Verified: unit tests of the
readers in `packages/ink`, Playwright pen tests on three viewports, a look in the browser.

## Scenes

`<SceneView scene={scene} locale={locale} />` draws any catalog scene
([scene-catalog.md](../authoring/scene-catalog.md)) as one inline SVG:

| Scene | Component | Notes |
|---|---|---|
| `twenty-frame` | `TwentyFrame.tsx` | 2 × 10 cells with a wider gap after five; counters row by row; crossed-out counters are faded and crossed |
| `number-line` | `NumberLine.tsx` | ticks every `tick`, labels every `labelEvery`; marks are dots in their tone; jumps are arcs with arrowheads and labels; `empty` draws a Rechenstrich and labels the marks with their values; `fractions` draws ticks every 1/den with stacked fraction labels (`StackedFraction.tsx`) and taller ticks at whole numbers |
| `place-value-table` | `PlaceValueTable.tsx` | one column per place with local heads (H Z E, C D U, h da u, H T O, T D U; up to Mrd and down to millionths); a thick line between ones and tenths; a rule above the result row |
| `base-ten-blocks` | `BaseTenBlocks.tsx` | plates 10 × 10, rods 1 × 10, cubes in towers of five; groups side by side |
| `fraction-bars` | `FractionBars.tsx` | equal-length bars, the first `shaded` parts filled; `label` at the right end |
| `balance-scale` | `BalanceScale.tsx` | boxes for the variable, outlined weights for units; more than 6 boxes or 12 weights become one labelled box or weight |
| `number-wall` | `NumberWall.tsx` | bricks bottom row first, each centred on two; brick width fits the longest number |
| `arithmetic-triangle` | `ArithmeticTriangle.tsx` | triangle cut from its centre to the side midpoints; inner values or dots in rows of five; outer boxes placed along each side's outward normal |
| `hundred-chart` | `HundredChart.tsx` | rows of ten with thick lines after five columns and above the fifth row of the hundred; marks fill the cell (two tones split it), numbers on marks get a halo |
| `dot-field` | `DotField.tsx` | dots with a gap after every five, or adjacent squares with thick lines every five; split lines across |
| `area-model` | `AreaModel.tsx` | rectangle to scale (one scale for both sides, thin parts widened to fit their text) or the Malkreuz grid of boxes |
| `equal-groups` | `EqualGroups.tsx` | plates (two rows above six) with counters in a small grid; loose counters below in rows of 5 + 5 |
| `tree` | `Tree.tsx` | leaves spaced evenly, parents centred over their children; factor trees grow down, Rechenbaum leaves stand on the top line and operations sit in circles where branches join |
| `column-calc` | `ColumnCalc.tsx` | squared paper; characters right-aligned at `end`; carries small and low; rules span the used squares; tone as an underline |
| `double-line` | `DoubleLine.tsx` | two lines with dashed connectors, or a bar with full-height marks; labels above and below, empty and asked labels as boxes; units after the end |
| `fraction-shape` | `FractionShape.tsx` | circle sectors from 12 o'clock, or a near-square grid of equal parts; unequal sizes give strips or unequal sectors |
| `clock` | `Clock.tsx` | Swiss school dial: bar ticks (every minute or every hour), numbers 1–12, hour and minute hands, the seconds hand with its disk in tone a; `digital` adds hh:mm(:ss) in a box below |
| `money` | `Money.tsx` | notes first, then coins, in rows of at most 480 px; coins as double circles sized like the real ones (mm × 1.9), notes as rectangles with a band in a tone per value; value and local unit (Fr./Rp., fr./ct.) written on each piece; no images of real money |
| `ruler` | `Ruler.tsx` | at most 3.6 px per mm; cm ticks with numbers (every second cm when crowded), half-cm and mm ticks; the object as a pencil in tone a with dashed guides down to the ruler, its label (or "?") above |
| `figure` | `Figure.tsx` | grid units to px (at most 36 px per unit), y up; squared paper as thin lines, dot grid as dots; polygons with side labels pushed out along the normal, corner labels away from the centroid, right-angle squares and angle arcs inside; circles with radius or diameter; points as crosses; mirror axes dash-dot. The viewBox grows to fit labels (`Canvas.tsx`) |
| `solid` | `Solid.tsx` | cabinet projection (depth at 45°, half length); polyhedra (cube, cuboid, prism, pyramid) from vertices and faces, an edge hidden (dashed) when every face next to it faces away; cylinder, cone and sphere with ellipses whose far half is dashed; heights as dotted helper lines; nets as a cross of six faces |
| `cubes` | `Cubes.tsx` | isometric unit cubes drawn back to front, left to right, bottom to top over a floor grid; side faces shaded with tone a over the empty colour; `top` draws the plan with heights and a thick front edge |
| `plane` | `Plane.tsx` | at most 40 px per unit; grid every `step`; axes through 0 (or along the edge) with arrows, names x and y, numbers in the locale notation and one "0" at the origin; lines clipped to the window by hand, curves by a clip path; points as crosses with labels flipped inward at the edges |
| `chart` | `Chart.tsx` | column and line charts with a value axis on the left, bar charts with it below; round steps (`niceStep`: 1, 2, 2.5, 5 × 10ⁿ, no 2.5 for counts); the asked category as a "?" box on the axis; pictograms as circles (partial icons clipped) with a legend; tally marks in fives |
| `table` | `Table.tsx` | columns as wide as their longest cell; heads bold on a light tone-a ground with a thick line after them; asked cells as asked boxes; numbers in the locale notation, text as given |
| `chance` | `Chance.tsx` | spinner with equal sectors from 12 o'clock and a pointer; urn with balls in rows of seven from the bottom; dice faces with pips (or one die in perspective showing 1, 2, 3); coins with the local words for heads and tails |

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
- **Empty and asked fields.** `FieldBox` (`Field.tsx`) draws every box, brick, cell and node: a value,
  nothing (`null`), or the asked "?" in bold with `ASK_BOX` (empty fill, 3 px outline in tone a), which
  stays clear in black and white. Text on a toned shape uses `toneText`: `--tone-on-a` on solid tone
  a, otherwise `HALO` (a stroke in `--scene-empty` painted under the glyphs), so numbers stay readable
  on stripes and dots.
- **Tone d** (chance scenes only): a check of lines in `--scene-line` on `--scene-empty`, so a fourth
  outcome needs no fourth colour token.
- **Labels** in the v3 scenes go through `Label` (`Field.tsx`): author text with a halo, or the asked
  "?" as a small asked box.
- **Text widths** are estimated (`textWidth`, 0.6 em per character) to size bricks, cells and
  boxes; a unit test draws every example and checks that all shapes and estimated text extents lie
  inside the viewBox.

Phase 4 (catalog v2) added ten scenes and the options above. Verified: unit tests (every example in all
five languages with its label, geometry inside the viewBox, counts of bricks, dots, cells, plates,
nodes, fraction labels, right alignment and decimal signs on squared paper), and a look at every
example in the dark theme through the gallery. Not verified: print, light theme by eye (same tokens),
screen readers.

Phase 9 (catalog v3) added ten scenes for geometry, measures, data and chance. Verified: unit tests
(every example in all five languages, inside its viewBox; hands of the clock, coin sizes and local
units, ruler ticks and object position, grid lines and right angles, hidden edges of cuboid and pyramid,
nets, cube counts, plane numbers in the locale notation and line clipping, bars, icons and tally marks,
table cells, sectors, balls and pips, the tone d pattern), and a look at every example in the dark
theme through the gallery. Not verified: print, light theme by eye (same tokens), screen readers.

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

## Rich text

`<RichText text={said.text} />` renders rich text (plain text with `$…$` math, see
[pack-sdk.md](pack-sdk.md)) with KaTeX; `<MathBlock latex={step.math} />` renders displayed math.
KaTeX writes HTML plus MathML. Inline math is set in display style (`\displaystyle`), because
text-style fractions are too small for children. KaTeX builds the DOM itself (`katex.render`, exported
as `renderLatexInto`) rather than returning an HTML string: its layout needs inline styles, and the app's
CSP blocks style attributes parsed from HTML but not styles set through the DOM. Tests: happy-dom has
no `document.compatMode`, which KaTeX checks, so `test-setup.ts` sets it to standards mode. The KaTeX stylesheet brings its fonts; Vite bundles them
and the service worker precaches the woff2 files, so nothing is fetched at runtime.

## Answer inputs

`<AnswerInput spec={prompt.input} locale value={draft} onChange onSubmit />` shows the boxes an
`InputSpec` asks for ([answers.md](../specs/answers.md)) and the keypad. It edits a **draft**, which has
the shape of core's `AnswerInput`, so the app passes it straight to `checkProblem`. `emptyDraft(spec)`
starts one; `isDraftReady(draft)` tells whether every required box is filled.

| Input | Boxes | Keypad |
|---|---|---|
| `number` | one box with optional `before` / `after` labels (rich text, e.g. `$x =$`) and `unit` (plain text after the box, or before it with `before: true`; added to the box's name: "Antwort, cm") | digits; `decimal` adds the locale's separator, `signed` a minus |
| `fraction` | numerator over denominator; `mixed` adds a whole-number box; `unit` as for `number` | digits |
| `quotientRemainder` | quotient, the word for remainder (Rest, reste, resto, R, rest), remainder | digits |
| `point` | `( x \| y )`: two boxes named x-/y-Koordinate (labels `xCoordinate`, `yCoordinate`) | digits, minus, decimal separator |
| `compound` | one box per unit, the unit after it; box names "Antwort, m", "Antwort, cm" | digits, decimal separator |
| `choice` | one button per option (rich text), a radio group with arrow keys; with `pictures` a large tile per option, the picture above the label (`pictureOnly`: the label visually hidden, still the accessible name) | none |
| `sort` | the cards to place in a pool, the groups as baskets below: tap a card, then a basket; tap a placed card to take it back (`Cards.tsx`) | none |
| `order` | numbered slots above the cards: a tapped card fills the next slot, a tapped slot gives its card back (`Cards.tsx`) | none |
| `text` | one line with `lang`, no autocorrect, optional `before` / `after`; a row of accent keys for the language (`accentKeys`, Dutch *ë é ï ö*) that type at the caret (`Words.tsx`) | none (system keyboard) |
| `tiles` | the sentence line above, the tile pool below: a tapped tile goes to the end of the line and leaves a dashed placeholder; a tapped tile in the line goes back (`Words.tsx`) | none |
| `expression` | a MathLive `<math-field>` | digits, the spec's variables, `+ − · : ( )`, fraction, power, arrows |

Behaviour:

- **One keypad for everything.** Keys cancel their pointer-down, so the focused box keeps its focus and
  caret; a key types at the caret. Boxes are `<input inputmode="none">`: a hardware keyboard types, but
  touch devices show our keypad, not the system keyboard. Boxes drop characters that cannot belong in them.
- **Enter** submits a complete draft, or moves to the first empty box.
- **MathLive** is imported only when an expression input appears (its own chunk, about 220 kB gzipped).
  Its virtual keyboard, menu and sounds are off, and it loads no fonts of its own: it uses the KaTeX
  families from the KaTeX stylesheet. Some options can only be set once the element is in the page, and
  Enter is caught in the capture phase because MathLive stops it inside its shadow root.
- **Sizes** come from `--keypad-key` (3.5 rem, 4.25 rem for school years 1–2, see [ui.md](ui.md)).
- **Words** (box names, key names, the remainder word, the hidden words of sort and order: "Hierhin
  legen:", "zurücknehmen", "Platz 2") are in `inputs/labels.ts` in all five languages.
- **Sort and order** are tap-only: no dragging, every card and basket is a button, so Tab and Enter or
  Space do the same as a tap; the focus stays on a card that is still there. Cards are at least 1.6
  keypad keys square. They are ready to check once one card is placed; the checker answers
  `incomplete` until all are (answers.md 1e–1f). The pen switch is hidden for them, as for choice.
- **Text and tiles** carry the target language in `lang` on the box and every tile, so screen readers
  and spell checkers use it. The pen switch is hidden for both (`penSupports`).
- **Pictures** come from `pictures/pictureUrl.ts` ([pictures.md](pictures.md)); `<Picture>` is
  decorative (`alt=""`), the label beside it is the name.

## Pen (phase 3)

The readers and the model are in `packages/ink` ([ink.md](ink.md), design in
[specs/ink.md](../specs/ink.md)).

- `<InkCanvas ink onChange label guides? tool? disabled? name? />` (`ink/InkCanvas.tsx`): the writing
  surface. Pointer Events with coalesced points, pressure, palm rejection, the eraser end of a pen,
  guide lines (`guidesFor(height)`). `onChange(ink, size, pointer)` after every stroke. It draws in the
  canvas's CSS `color`; the canvas is out of the layout flow, so its pixel size never changes the layout.
- `<Scratchpad locale />` (`ink/Scratchpad.tsx`): a free surface with eraser, undo and clear. Nothing
  is read or stored.
- `<AnswerInput … pen={{ mode, onMode, personal, onCorrect, terms }} />`: with `pen`, a "Tasten / Stift"
  switch sits above the answer. `penSupports(spec, terms)` says which inputs the pen can fill: numbers,
  fractions, division with remainder, and terms when `terms` is on and every variable is one the
  recognizer knows (x, y, a, b); not choices. Switching to the pen
  starts with an empty draft; the keys keep what the pen read.
- `PenAnswer` (`ink/PenAnswer.tsx`): one box per box of the input (`boxesOf`, the same boxes the keys show: a number box, numerator
  over denominator, whole part, quotient and remainder, or a wide term box), each read with its answer
  type. Under each box, the reading symbol by symbol (`data-reading` holds the text); an unsure symbol
  has a dashed border; tapping a symbol shows up to three alternatives, and choosing one corrects the
  reading and calls `onCorrect`. Undo and clear work over all boxes. The recognizer
  (`ink/recognizer.ts`, model and readers) is a lazy chunk; the boxes are disabled until it is loaded.
- Words (pen, keys, scratchpad, undo, clear, eraser, "Gelesen", "Was hast du geschrieben?", …) are in
  `ink/labels.ts` in all five languages.

## Galleries

In the app, not linked from any screen: `#/dev/scenes` shows `SCENE_EXAMPLES` with their descriptions;
`#/dev/inputs` shows every input with its keypad, the draft as JSON and the checker's verdict on Enter.
Both use the current language and theme.

## Files

- `src/scenes/SceneView.tsx`: dispatch by scene type, container class.
- `src/scenes/<Scene>.tsx`: one renderer per scene type.
- `src/scenes/tones.tsx`: tone fills, patterns and shared line styles (`ASK_BOX`, `HALO`, `toneText`).
- `src/scenes/Field.tsx`: `FieldBox` (value, empty or asked box), `Label` (text or asked box), `labelSize`,
  `textWidth`, `baseline`.
- `src/scenes/Canvas.tsx`: collects shapes and labels and the box around them (figure, solid, cubes).
- `src/scenes/StackedFraction.tsx`: fraction labels of the number line's fraction scale.
- `src/scenes/labels.ts`: place heads (−6 to 9), number formatting, local operators (· → ×), coin sides
  (coins and notes take their units from core `unitSymbol`), `niceStep` for chart axes.
- `src/scenes/examples.ts`: the gallery and test examples.
- `src/scenes/SceneView.test.tsx`: unit tests (happy-dom).
- `src/rich/RichText.tsx`: rich text and displayed math with KaTeX.
- `src/scenes/Pictures.tsx`: the `picture` scene (SVG `<image>` per picture; a lone picture is drawn twice as large, `LONE_ZOOM`).
- `src/pictures/pictureUrl.ts` (picture names to bundled URLs, Vite glob), `Picture.tsx`;
  `src/import-meta.d.ts` (the glob's type for the widgets' own type-check).
- `src/inputs/Cards.tsx`: `Card`, `SortInput`, `OrderInput`; `cards.module.css` (also the picture
  options); `Cards.test.tsx`.
- `src/inputs/Words.tsx`: `WordsInput`, `TilesInput`, `accentKeys`; `words.module.css`; `Words.test.tsx`.
- `src/inputs/boxes.ts`: every answer kind is either filled into boxes or tapped (`KIND_GROUP`, checked
  against `InputSpec` by the compiler); `boxesOf(spec, labels)` gives each box's name, label, number type
  and width, for the keys and the pen alike.
- `src/inputs/BoxLayout.tsx`: where the boxes stand (words and units, fraction bar, vector), one
  layout for boxes typed into and written into.
- `src/inputs/AnswerInput.tsx`: `TapInput` (choice, sort, order, words, tiles) or `BoxInput` (boxes and
  keypad, or the pen); both switch exhaustively on the kind. `Keypad.tsx`; `keys.ts` (layouts, allowed
  characters); `MathField.tsx` (lazy MathLive); `draft.ts`; `labels.ts`; `AnswerInput.test.tsx`.
- `src/ink/InkCanvas.tsx`, `Scratchpad.tsx`, `PenAnswer.tsx`, `recognizer.ts` (lazy), `labels.ts`,
  `ink.module.css`: the pen.
