---
topic: root.square
title: Square roots
title_de: Quadratwurzeln
area: MA.1
years: [8, 8]
lp21: [MA.1.A.1.i, MA.1.A.3.i, MA.1.C.1.i]
skills: [root.square, root.estimate]
status: draft
---

## 1. The mathematics

The square root (Quadratwurzel, short Wurzel) of a number *a* ≥ 0 is the number ≥ 0 whose square is *a*:
√49 = 7, because 7² = 49 and 7 ≥ 0. The number under the root sign is the radicand (Radikand). Read "Wurzel aus 49".

- **Side of a square.** A square with area *a* has side √*a*: a square room of 49 m² is 7 m by 7 m. This is where
  the name comes from and the first meaning to teach.
- **Undoing squaring.** (√*a*)² = *a*, and √(*b*²) = *b* for *b* ≥ 0. Every root can be checked by squaring.
- **Only the non-negative root.** (−7)² = 49 too, but √49 means 7 only. The equation *x*² = 49 has the two
  solutions 7 and −7 (`eq.quadratic.pure`, later). A negative radicand has no root among the school numbers,
  because no square is negative. Never asked.
- **Perfect squares (Quadratzahlen).** 1, 4, 9, …, 400 = 1², …, 20². Only these whole numbers have a whole-number
  root. A perfect square ends in 0, 1, 4, 5, 6 or 9 (and in an even number of zeros); a last digit 2, 3, 7 or 8
  means "not a square".
- **Decimals.** 1.2² = 1.44, so √1.44 = 1.2; 0.3² = 0.09, so √0.09 = 0.3. Squaring doubles the number of decimal
  places, so the root halves it: an exact decimal root needs an even number of places. √0.9 is not 0.3
  (0.3² = 0.09); it is about 0.95.
- **Powers of ten.** √100 = 10, √10'000 = 100, √1'000'000 = 1000: half as many zeros. √1000 is not whole (about
  31.6), because 1000 has an odd number of zeros.
- **Products and quotients.** √(*a*·*b*) = √*a*·√*b* and √(*a*/*b*) = √*a*/√*b* for *a*, *b* ≥ 0, *b* ≠ 0:
  √3600 = √36·√100 = 60; √(9/16) = 3/4. Used here as a shortcut for splitting off tens, not taught as a law.
- **No rule for sums.** √(9 + 16) = √25 = 5, but √9 + √16 = 7. The root of a sum is not the sum of the roots.
- **Exact and rounded.** √2 is not a fraction (irrational numbers come later, MA.1.A.1.l); its decimal neither
  ends nor repeats: √2 = 1.41421356… The exact value is written √2; 1.41 is a rounded value, and 1.41² = 1.9881,
  not 2. Round at the end of a calculation, not in the middle.
- **Estimating.** A larger radicand has a larger root. 36 < 40 < 49, so 6 < √40 < 7. For a whole radicand the
  nearer square also gives the nearer whole number: √*a* is nearer *n* exactly when *a* ≤ *n*² + *n*, because
  (*n* + 0.5)² = *n*² + *n* + 0.25. 40 ≤ 42, so √40 ≈ 6 (√40 = 6.32…). For decimal radicands between
  *n*² + *n* + 0.25 and *n*² + *n* + 0.5 the nearer square points the wrong way (√42.4 ≈ 6.51).
- **One more decimal by squaring** (Intervallschachtelung): 6.3² = 39.69 and 6.4² = 40.96, so 6.3 < √40 < 6.4;
  6.35² = 40.32 > 40, so √40 rounds to 6.3.

## 2. Place in the curriculum

- **Before:** `pow.eval` (squares to 20², decimal bases such as 0.3² = 0.09); `dec.mul` for squaring decimals in
  estimates; `dec.round` for rounding an estimate; `num.ops.order` (the root sign acts like a bracket).
- **Inside the topic:** `root.square` → `root.estimate`.
- **After:** Pythagoras (MA.2, year 8); the radius from a circle's area; `eq.quadratic.pure` (*x*² = 49, year 9);
  irrational and real numbers (MA.1.A.1.l); laws for roots (MA.1.A.4.m) and terms with roots (MA.1.A.3.j), both
  beyond the minimum.
- **School year:** 8 (curriculum-notes: powers in 7, square roots in 8).
- **LP21:** the words square root and the sign √ in MA.1.A.1.i (cycle 3; the Erweiterung bullet there is only
  "base and exponent"); roots on a calculator in MA.1.A.3.i; exact against rounded values (√2 against 1.41) in
  MA.1.C.1.i.
- **Tier:** basic, both skills. Decimal and fraction radicands and the decimal of an estimate are the top levels.

## 3. How understanding develops

`root.square`:
1. The root as the side of a square, radicands 1² to 10²: √49 = 7; "Which number times itself gives 64?"
2. Radicands 11² to 20², mixed with stage 1: √144 = 12, √225 = 15, √361 = 19.
3. Squares of tens and powers of ten: √2500 = 50, √3600 = 60, √40'000 = 200, √10'000 = 100, √1'000'000 = 1000.
4. Decimals and fractions: √1.44 = 1.2, √0.09 = 0.3, √0.25 = 0.5, √0.0004 = 0.02, √(9/16) = 3/4.
5. Roots inside calculations: √16 + √9 = 7 against √(16 + 9) = 5; 3·√25 = 15; √(6² + 8²) = 10; √(2·18) = 6.

`root.estimate`:
1. Between which two whole numbers, radicands 2–99: √40 lies between 6 and 7.
2. The nearest whole number, radicands to 400: √40 ≈ 6, √90 ≈ 9, √300 ≈ 17.
3. One decimal by squaring: 6.3 < √40 < 6.4; √10 ≈ 3.2 (3.15² = 9.9225 < 10).
4. Exact or rounded, large and decimal radicands: Is 1.41 = √2? (1.41² = 1.9881); √0.9 lies between 0.9 and 1;
   √1000 between 31 and 32; which is exact: √2, 1.41 or 1.414?

Each stage is one level. Stage 1 of `root.square` is the concept; the decimal places of stage 4 are the hurdle a
teacher would name. In `root.estimate`, stage 1 (between two squares) is the key idea.

## 4. Models and representations

| Model | Scene | Shows well | Breaks down |
|---|---|---|---|
| Square with a given area | planned `area-model` | √49: a square of 49 cells has 7 cells per side; the root is the side | A radicand that is not a square can only be estimated; decimals hard to draw |
| Dot square | planned `dot-array` | Perfect squares 1, 4, 9, 16 as growing squares of dots | Only small squares |
| Number line with a labelled mark | `number-line` (mark at 6.32 with label "√40") | √40 between 6 and 7, nearer 6 | The squares 36 and 49 need a second row of labels *(candidate scene option: double scale)* |
| Table of squares | none yet (a table) | Where the radicand lies between two squares; squaring 6.3 and 6.4 | No picture of the meaning |
| Graph of *y* = *x*² | planned function plot | Reading back from *y* to *x*; the root grows ever more slowly | MA.3, later; for review only |
| A4 and A3 paper | none (a real object) | √2 as a real ratio: 297 : 210 ≈ 1.414 | Measuring gives only 1.41: a good exact-against-rounded discussion |

Start with the square and its side, use the table and the number line for estimating, then drop the pictures.

## 5. Strategies and procedures

- **Ask the square question:** "Which number times itself gives 144?" Known squares 1² to 20² come from
  `pow.eval`. Teach first.
- **Check by squaring, always:** √1.44 = 1.2 because 1.2·1.2 = 1.44.
- **Split off tens (place value):** √3600 = √36·√100 = 6·10 = 60; √0.09 = √9 : √100 = 3 : 10 = 0.3. The zeros or
  decimal places of the radicand must be even in number; the root has half as many.
- **Last digit:** a radicand ending in 2, 3, 7 or 8 has no whole root. √576 ends in 4 or 6, and
  20² = 400 < 576 < 625 = 25², so it is 24 (top level only).
- **Estimate between squares:** name the squares below and above; for whole radicands the nearer square gives the
  nearer whole number.
- **Refine by squaring:** square the candidates 6.3 and 6.4; to round to one decimal also square 6.35.
- **Keep exact values** in a calculation (√2·√2 = 2, while 1.41·1.41 = 1.9881); round only at the end.

## 6. Typical mistakes

| Tag | Example | Thinking behind it | What helps |
|---|---|---|---|
| `root.square.halved` | √64 = 32; √16 = 8 | Root confused with halving ("square has a 2, so divide by 2") | Check by squaring: 32² = 1024; a square of 64 cells has side 8 |
| `root.square.sum-split` | √(16 + 9) = 4 + 3 = 7 | The root is treated like a factor that is distributed over a sum | Compute inside first: √25 = 5; check 7² = 49 |
| `root.square.place-value-kept` | √0.09 = 0.03; √1.44 = 0.12; √3600 = 600; √0.9 = 0.3 | Takes the root of the digits and keeps the zeros or decimal places of the radicand | Check by squaring: 0.03² = 0.0009; halve the zeros or places |
| `root.estimate.other-neighbour` | √40 ≈ 7 | Takes the root of the square above (or below) without comparing distances | 40 − 36 = 4 and 49 − 40 = 9: 40 is nearer 36 |
| `root.estimate.square-given` | √40 ≈ 36 | Finds the right square and stops: gives the area instead of the side | "The root is the side, the square is the area"; 36 = 6² |
| `root.estimate.rounded-is-exact` | 1.41² = 2; "√2 = 1.41 is true" | A rounded root is treated as exact | Multiply out: 1.41·1.41 = 1.9881; √2 never ends |

Rules for `bugs` (r is the correct value; drop a bug whose value equals r or an earlier bug):
- `root.square.halved`: *a*/2. Never generate *a* = 4 (4/2 = 2 = √4) or *a* = 0. In estimate items the halved
  radicand (√40 ≈ 20) uses the same tag.
- `root.square.sum-split`: for √(*a* + *b*) or √(*a* − *b*) with *a*, *b* perfect squares: √*a* + √*b* or
  √*a* − √*b*.
- `root.square.place-value-kept`: write *a* = *N*·10ᵏ with *N* a whole number without trailing zeros and *k* ≠ 0;
  if *N* ≠ 1 is a perfect square, the bug is √*N*·10ᵏ: √0.09 → 3·10⁻² = 0.03; √3600 → 6·10² = 600;
  √0.9 → 0.3 (in estimate and true/false items).
- `root.estimate.other-neighbour`: with *n* the whole part of √*a*, the correct nearest whole number is *n* or
  *n* + 1; the bug is the other one. Only for "nearest whole number" items.
- `root.estimate.square-given`: the square of the correct answer (√40 ≈ 36; √45 ≈ 49). In "between which two
  numbers" choice items, the option "between 36 and 49".
- `root.estimate.rounded-is-exact`: items "compute *r*²" for a rounded root *r* of *a*: the value *a*. Choice items
  "Is √*a* = *r*?": the answer "yes".

Also seen, not tagged yet: √49 = −7 or "±7" (mixed up with *x*² = 49); √49 = 2401 (squared instead, the *x*² key);
√(−9) = −3. An estimate with more decimals than asked (6.32 for "one decimal") is a different value for the
`number` kind, so it is marked wrong unless an answer kind with a tolerance exists (see section 10).

## 7. Good problems

- **Numbers (`root.square`).** Stage 1: 9 to 100, not 4, rarely 1. Stage 2: 121 to 400. Stage 3: (10·*k*)² for
  *k* = 2 to 9, 10'000, 1'000'000, 40'000 to 810'000. Stage 4: 0.01 to 0.81, 1.21 to 4, 0.0004 to 0.0081;
  fractions with squares to 100 above and below the bar. Stage 5: Pythagorean triples (3, 4, 5; 6, 8, 10;
  5, 12, 13) and products that are squares.
- **Numbers (`root.estimate`).** Whole radicands 2 to 99 that are not squares, then to 400; decimals 0.5, 0.9, 2.5;
  large ones like 1000 and 5000. One-decimal estimates only for radicands to 100.
- **Satisfying.** √(9 + 16) = 5 next to √9 + √16 = 7; 11² = 121, 111² = 12'321; √2·√2 = 2 exactly.
- **Avoid.** Radicand 4 (halving gives the root); 0 and 1 except deliberately; negative radicands; odd numbers of
  decimal places in `root.square`; decimal radicands in the band where the nearer square misleads; estimates that
  need more than three squarings; a root bar whose length is unclear. In text always write √(16 + 9) with a
  bracket; in display the bar covers exactly the radicand.
- **Surface forms.** Bare; missing radicand (√□ = 9); the side from an area; "between which two whole numbers?"
  (choice); place √40 on a number line; true or false ("√0.9 = 0.3"); order √50, 7 and 7.2; find the mistake.
- **Contexts.** A square schoolyard of 900 m² (30 m); a square vegetable bed of 2.25 m² (1.5 m); square floor
  tiles of 0.09 m² (30 cm); a chessboard of 64 fields; the Swiss flag, which is square, sewn from 2.25 m² of
  cloth; a square building plot (Parzelle) of 400 m². Top level: a stone falls *h* metres in about √(*h*/5)
  seconds (45 m: 3 s).
- **Read-aloud.** "Wurzel aus 16 plus 9" is ambiguous; the spoken forms must keep √(16 + 9) and √16 + 9 apart
  (see section 10).

## 8. Ways to explain it

**A. Side of a square (first choice).** "A square has an area of 49 m². How long is one side? 7 m, because
7 m · 7 m = 49 m². The square root asks for the side when the area is known."

**B. Undo squaring.** "Squaring takes 7 to 49. The root goes back from 49 to 7. That is why every root can be
checked: square your answer and see if you get the number under the root."

**C. Between two squares.** "40 is not a square number. 36 = 6² and 49 = 7², and 40 lies between them, nearer
to 36. So √40 lies between 6 and 7, nearer to 6."

**D. Places halve (for the decimal stage).** "0.3·0.3 = 0.09: one decimal place times one decimal place gives two.
So the root of a number with two places has one place: √0.09 = 0.3. And √0.9 cannot be 0.3, because 0.3² is
0.09, not 0.9."

## 9. Vocabulary

| EN | DE | FR | IT | RM *(check all)* |
|---|---|---|---|---|
| square root | Quadratwurzel, Wurzel | racine carrée | radice quadrata | ragisch quadrata |
| radicand | Radikand | radicande | radicando | radicand |
| root sign | Wurzelzeichen | radical *(check)* | simbolo di radice | segn da ragisch |
| to take the square root | die Wurzel ziehen | extraire la racine carrée | estrarre la radice quadrata | trair la ragisch |
| square number | Quadratzahl | carré parfait *(check)* | quadrato perfetto *(check)* | dumber quadrat |
| to estimate | abschätzen | estimer, encadrer | stimare | stimar |
| exact value | exakter Wert | valeur exacte | valore esatto | valur exacta |
| rounded value, approximately (≈) | gerundeter Wert, ungefähr | valeur approchée, environ | valore approssimato, circa | valur arundada, circa |
| interval nesting | Intervallschachtelung | encadrements successifs *(check)* | intervalli inscatolati *(check)* | intervals inscatlads |
| irrational number | irrationale Zahl | nombre irrationnel | numero irrazionale | dumber irraziunal |

## 10. Open questions and sources

- **Engine:** the expression tree (`expr.ts`) has no root node, and the parser does not read √. A root node with
  `toLatex`, `toText`, a spoken form and the checker's evaluation is needed before any prompt can show √(16 + 9)
  or a student can type √2. Until then all answers of this topic are `number` or `choice`.
- **Answer kinds:** "between which two whole numbers" needs a choice or a new kind with two numbers; an estimate
  with a tolerance (6.3 ± 0.05) does not exist. Proposed: choice for "between", exact `number` for the nearest
  whole number and for the one-decimal value.
- **Calculator:** LP21 A.3.i expects roots on a calculator. The app has none; should the Rechenblatt offer √?
  *(decide)*
- **Graph:** `root.estimate` needs `dec.mul` (squaring 6.3) and `dec.round`; suggest adding both as prerequisites.
  LP21 A.1.k names the cube root and A.4.m laws for roots; the graph has no skill for either (a possible extended
  `root.cube`). Irrationality (A.1.l) is in no skill.
- Are √0.0004 and √(9/16) still basic in year 8? Is the decimal of an estimate (stage 3) taught without a
  calculator?
- Read-aloud: proposed "Wurzel aus der Summe 16 plus 9" for √(16 + 9). Needs a teacher and native speakers in all
  five languages. Romansh and the French and Italian terms marked above need a native speaker.
- **Build (phase 4).** Without a root node the folder wrote √ as LaTeX itself and spoke it with its own
  messages ("die Wurzel aus der Summe 16 plus 9", as proposed above). Since phase 18 all math is core's:
  `E.fn('sqrt', …)` writes √ and reads a compound radicand in brackets ("Wurzel aus Klammer auf 16 plus 9
  Klammer zu", unambiguous), chains are `E.chain`, √□ uses `E.BOX`. `root.square.basic` has
  the five stages of section 3 as five levels: the bare root, the side of a square (area model with the
  area in m², contexts vegetable bed, building plot, school playground, floor tile) and √□ = *r* at
  stages 1–2; stage 5 has √(*x*² ± *y*²) from Pythagorean triples (as numbers or as squares), √(*a*·*b*) with
  *a* not a square, *c*·√*a* and √*a* ± √*b* (with a step that sets √(*a* ± *b*) beside it when that root is
  whole). Answers are numbers, and fraction boxes for √(9/16) (positive, so the boxes work). The halved
  rule also covers √□ = *r* (answered 2*r*), *c*·√*a* and √(*a*·*b*); √*a* ± √*b* items carry no tag. Stage 1
  has only eight roots (9 to 100), so its pool is small by nature. `root.estimate.basic` has four levels:
  between which two whole numbers (four options: the right pair, the squares, the pair at half the
  radicand, a neighbouring pair); the nearest whole number to 400; one decimal as a prescribed rounding
  (number) or as "between which tenths" (three options); and exact or rounded: compute *r*² for the
  rounded root *r* (√7 ≈ 2.6, 2.6² = 6.76), the value nearest to √0.9 or √160 among three (kept places
  and half as the wrong ones), and between which whole numbers for 200 to 8000. That *r*² item replaces
  "Is √2 = 1.41?" and "which is exact?" (one number instead of yes/no). Ordering √50, 7 and 7.2, placing
  √40 on a number line and "find the mistake" are left out (no answer kind). The squaring check opens
  `pow.eval` only for bases with one decimal: its explanation fails for 0.03² (a pow-basics fix).
  "Wozu?": the sliders run from the side to the area (core cannot evaluate a root); the photographer
  row is left out.
- Sources read 2026-12-04: the project's own-words LP21 MA.1 map (made from v-fe.lehrplan.ch and zh.lehrplan.ch;
  I did not open lehrplan.ch myself), docs/curriculum-notes.md, docs/specs/answers.md, docs/architecture/core.md,
  docs/authoring/scene-catalog.md, the pow-basics note. Written from general knowledge of mathematics teaching,
  not from a specific textbook. Not yet reviewed by a teacher.

## 11. Where it is used

| Years | Who | Situation | Numbers | Source |
|---|---|---|---|---|
| 8 | Everyday | A square vegetable bed should have 16 m²; how long is each side? | √16 = 4 m | common knowledge |
| 8–9 | Maurerin EFZ | Checks a right angle on site with the 3-4-5 rule: the diagonal of 3 m and 4 m must be 5 m | √(3² + 4²) = √25 = 5 m; also 6, 8, 10 m | common knowledge |
| 8 | Plattenleger EFZ | A square bathroom floor of 6.25 m²: the side length and how many 25 cm tiles fit along it | √6.25 = 2.5 m; 10 tiles | common knowledge |
| 8–9 | Fotografin EFZ | The f-numbers 1.4, 2, 2.8, 4, 5.6, 8 grow by √2 ≈ 1.41 each step; each step halves the light | 1.4 ≈ √2, 2.8 ≈ 2·√2 | common knowledge (photography) |
| 8–9 | Polygraf EFZ | A4 and A3 sheets have the same shape because their sides have the ratio √2 | 297 : 210 ≈ 1.414; A3 is 297 by 420 mm | ISO 216, common knowledge |
| 9 | Physics and engineering (after the Matura) | The fall time of a stone from height *h* is about √(*h*/5) seconds | 20 m: 2 s; 45 m: 3 s | common knowledge (*g* ≈ 10 m/s²) |
