---
topic: num.patterns
title: Number patterns and puzzles
title_de: Zahlenmuster und Rechenrätsel
area: MA.1
years: [1, 3]
lp21: [MA.1.B.1.b, MA.1.B.1.c, MA.1.B.1.d, MA.1.A.2.c, MA.1.C.2.f]
skills: [num.walls, num.sequence, num.triangles, num.operative]
status: draft
---

## 1. The mathematics

Four Swiss practice formats. In each, the numbers obey a fixed rule; the student uses it forwards
(compute), backwards (inverse operation) or discovers it. They practise facts and, at the same time,
looking for structure (produktives Üben).

**Number walls (Zahlenmauern, `num.walls`).** Each brick is the sum of the two bricks directly below it;
going up is adding, going down is subtracting. Three rows, base a, b, c: middle a + b and b + c, top
a + 2b + c; four rows: top a + 3b + 3c + d. The middle base stone counts twice: b one bigger makes the top
two bigger, a or c one bigger only one. A three-row wall has three free numbers; three given bricks fix
it, except the sets {a, b, a + b}, {b, c, b + c} and {a + b, b + c, top}, which hold only two independent
facts. Knobelmauer: top T, a and c given; 2b = T − a − c, so b = (T − a − c) : 2.

**Arithmetic triangles (Rechendreiecke, `num.triangles`).** A triangle is split into three inner fields,
one at each corner; outside each side a box holds the sum of the two fields touching that side: a + b,
b + c, c + a. Inside to outside is adding; a field from its neighbour and their box is subtracting. Every
field touches two sides, so the boxes add up to 2 · (a + b + c), always even. All boxes given: each field
is half the box total minus the opposite box (boxes 12, 10, 8: half of 30 is 15; fields 15 − 10 = 5,
15 − 8 = 7, 15 − 12 = 3). Three givens fix the triangle except {a, b, a + b} and the two like it.

**Sequences (Zahlenfolgen, `num.sequence`).** Numbers made by a rule; the task is the next or a missing
one. Constant steps (3, 8, 13, 18: +5), falling (50, 46, 42: −4), two alternating steps (2, 5, 4, 7, 6: +3,
−1), growing steps (1, 2, 4, 7, 11: +1, +2, +3, +4), doubling (1, 2, 4, 8), square and triangular numbers
(1, 3, 6, 10). Strictly, a few terms never force one rule: 1, 2, 4 continues with 8 (doubling) or 7
(growing steps). A school sequence is fair only when the intended rule is the simplest one in a known
list and enough terms are shown to exclude the others (section 7).

**Operative series (schöne Päckchen, `num.operative`).** A short column of tasks whose numbers change by
a rule: 7 + 5, 7 + 6, 7 + 7, 7 + 8. Sum: one addend +k gives sum +k; +k and −k keep the sum (9 + 5, 8 + 6,
7 + 7). Difference: minuend +k gives +k, subtrahend +k gives −k, both +k keep it (15 − 7, 16 − 8, 17 − 9).
Product: one factor +1 adds the other factor (3 · 4, 3 · 5, 3 · 6: +3). Quotient: dividend + divisor gives
quotient +1 (24 : 6, 30 : 6). An odd one out (Störenfried) is calculated correctly but breaks the
pattern; a mistake (Fehler) is a wrong result. The skill is to see the pattern, say it, and use it.

## 2. Place in the curriculum

- **Before:** walls: adding and subtracting to 20 with crossing (`num.add20.cross`); triangles: adding to
  100 without crossing (`num.add100.nocross`); sequences: counting in steps to 100 (`num.order100`, A.2.c);
  Päckchen: adding and subtracting to 100 (`num.add100.cross`), for products `num.mul.core`.
- **Inside the topic:** four separate formats, no chain. Walls from late year 1, sequences and triangles
  in year 2, Päckchen in years 2–3. Walls and Päckchen are also surface forms in num-add-sub-20, -100
  and -1000.
- **After:** laws of arithmetic (`num.ops.laws`) and compensation (`num.add1000.semi`); equations (a wall
  with base 3, x, 5 and top 20 is 8 + 2x = 20); figure sequences as terms (2n + 1, C.2.j).
- **LP21:** MA.1.B.1.b (vary additions to 20, figure sequences), B.1.c (number walls to 100, Grundanspruch
  end of year 2), B.1.d (vary products), A.2.c (steps of 1, 2, 5, 10 to 100), C.2.f (sequences, cycle 2).
- **Tier:** basic for forward and simple backward forms. Knobel forms, doubling, squares and triangular
  numbers are extended in years 1–3 *(check)*.
- **Stretch slot.** The scheduler's stretch slot (about 5 % of items) shows a short puzzle now and then.
  A stretch puzzle should use arithmetic one level below the student's current level, so the challenge
  lies in the reasoning, not in the calculation: a year-3 student gets a Knobelmauer with sums to 20.

## 3. How understanding develops

In every format: forward (adding) → backward (one subtraction) → chains of backward steps → reasoning
about the structure. Missing cells at the top are easiest, at the bottom they need subtraction, and a
missing middle stone under a given top needs the "counted twice" idea or trying. Levels per skill:

- `num.walls`: (1) three rows, base given, top asked, sums to 20; (2) three rows, one base stone missing
  below a given brick: one subtraction; (3) three and four rows to 20, missing cells at the bottom and
  sides, solvable step by step; (4) Knobelmauer: top and outer base stones given, middle stone asked;
  "What happens to the top if the middle stone grows by 1?" (choice); (5) walls to 100 (extended in year
  1, see section 10).
- `num.triangles`: (1) inner fields as dots (up to 10 each), one outer box asked; (2) inner numbers to 50
  without crossing, outer asked, or one inner from its neighbour and box; (3) chain: one inner and two
  outer given; (4) all outer given, inner asked (Knobeldreieck), sums to 20, then to 100; (5) "One inner
  number grows by 2: what changes?" (choice).
- `num.sequence`: (1) steps 1, 2, 5, 10 forwards from 0 or a multiple of the step, to 100; (2) the same
  steps from any start, backwards too, a missing term inside; (3) any constant step 3–9, forwards and
  backwards; to 1000 in steps of 25, 50, 100 in year 3; (4) two alternating steps, or steps growing by 1;
  (5) doubling, squares, triangular numbers (extended).
- `num.operative`: (1) continue a Päckchen of sums with one addend +1; (2) constant sum or constant
  difference; (3) products and quotients; (4) find the odd one out (choice of line); (5) predict without
  calculating: "line 10", or "How does the result change from line to line?" (choice: stays the same,
  grows by 1, 2, 3, gets smaller by 1).

## 4. Models and representations

| Model | Scene | Shows well | Breaks down |
|---|---|---|---|
| Number wall | `number-wall` (planned, PLAN.md 7.5; new) | Many sums with a built-in check; up adds, down subtracts | A practice format, not an explanation of addition |
| Arithmetic triangle, dots inside | `arithmetic-triangle` (new) | Every field counted twice; dots in fives make year-1 sums countable | Beyond 20 dots per field: switch to numbers |
| Number line with equal jumps | `number-line` (jumps labelled +5) | Constant and falling steps; counting jumps, not numbers | Alternating or growing steps get cluttered |
| Hundred chart, dot patterns | `hundred-chart`, dot array (both planned) | Steps of 2, 5, 10 as columns; square and triangular numbers as figures | Only to 100 |
| Päckchen as a column | none: one equation per line as rich text | Changing numbers under each other | Emphasis of the changing number needs a rich-text tone *(check)* |

**New scene `number-wall`.** Rows of bricks, bottom row first, 3–5 bricks wide, each upper brick centred
over its two supports; a brick shows a number, is empty, or is the asked brick (highlight and "?"). Data
such as `{ type: 'number-wall', rows: [[4, 7, null], [11, 15], [null]], ask: [2, 0] }`. Check: each row one
shorter; at most 5 rows; natural numbers; a given brick over two given supports equals their sum. Text:
"Zahlenmauer mit 3 Reihen. Unten 4, 7, leer. Mitte 11, 15. Oben gesucht." Later: several input cells,
and terms for term.simplify.

**New scene `arithmetic-triangle`.** A triangle cut into three corner fields by lines from its centre to
the middle of each side; each field holds dots (in groups of five, at most 20), a number, or nothing;
outside the middle of each side a box with a number, empty, or asked. Data such as `{ type:
'arithmetic-triangle', inner: [5, 3, null], outer: [8, null, 12], innerAs: 'dots', ask: 'outer-1' }` (box i
lies between field i and field i + 1). Check: a given box equals the sum of its two given fields. Text:
"Rechendreieck. Innen 5 und 3 Plättchen, ein Feld leer. Aussen 8, gesucht, 12." Sequences and Päckchen
need no new scene.

## 5. Strategies and procedures

- **Walls:** find a brick where two of three related numbers are known; add up, subtract down; repeat.
  Knobelmauer: try a middle stone, build up, adjust (top 2 too big → middle stone 1 smaller); later the
  reasoning 20 − 3 − 5 = 12, 12 : 2 = 6. Teach trying first.
- **Triangles:** add pairs; subtract along a side. All boxes given: guess one field, derive the others
  along the sides, check the third box; if it is 2k too big, make the guess k bigger.
- **Sequences:** write the step under each gap; continue equal, alternating or growing steps; check the
  rule on every gap, not only the first or the last.
- **Päckchen:** compare each line with the one before (what stays, what changes, how the result
  changes), say it, use it. Odd one out: the line between two broken steps.

## 6. Typical mistakes

Data: wall base a, b, c with top T; a brick P with supports L and R. Triangle inner a, b, c and boxes S.
Sequence terms t1 … tk with steps d1 … d(k−1). Päckchen line i: operands x_i, y_i, result r_i, changes
Δx, Δy per line.

| Tag | Example | Rule for `bugs` | Thinking behind it | What helps |
|---|---|---|---|---|
| `num.walls.add-down` | Supports 6 and □ under 15: 21 | Missing support: P + L instead of P − L | "In a wall you always add" | Check: 6 + 21 is not 15; arrows: up adds, down takes away |
| `num.walls.middle-once` | Base 3, 5, 4: top 12 (correct 17); top 20 over 3, □, 5: 12 (correct 6) | Top from the base: a + b + c. Middle stone from T, a, c: T − a − c | Thinks the top is the sum of the bottom row; forgets that the middle stone feeds two bricks | Fill the middle row; follow the middle stone up both ways |
| `num.triangles.add-instead` | Field 7, box 12 on that side: 19 (correct 5) | Missing field: S + known field | Treats every box as "add" | "7 and how many make 12?" |
| `num.triangles.halve-outer` | Boxes 12, 10, 8; field between the 12 and the 8: 6 or 4 (correct 5) | S : 2 for each of the two boxes touching the asked field (two bugs), when even | Assumes the two fields of a side share fairly | Try 6: then the others are 6 and 2, and 6 + 2 is not 10 |
| `num.sequence.repeat-last-step` | 1, 2, 4, 7, 11, □: 15 (correct 16); 2, 5, 4, 7, 6, □: 5 (correct 9) | t_k + d(k−1); only for sequences without a constant step | Looks only at the end | Write all steps under the gaps |
| `num.sequence.first-step` | 1, 2, 4, 7, 11, □: 12 | t_k + d1; only without a constant step | Takes the first step as "the" step | Check the rule on every gap |
| `num.sequence.count-start` | 7, 11, 15, □: 18 (correct 19) | t_k + d − 1 (falling: t_k − d + 1); constant steps of 3 or more | Counts on and counts the start number as the first step | Count the jumps on the number line, not the numbers |
| `num.operative.add-rule-for-sub` | 15 − 7 = 8, 16 − 8 = 8, 17 − 9 = □: 10 | Difference series, Δy ≠ 0: asked line n gets r_k + (n − k) · (Δx + Δy), r_k the last result shown; change items: "grows by Δx + Δy" | "Both numbers bigger, so the result is bigger", as with sums | Number line: both ends move by 1, the gap stays |
| `num.operative.additive-product` | 3 · 4 = 12, so 3 · 5 = 13; "grows by 1" (correct: by 3) | Product series: line n gets r_k + (n − k) · Δy; change items: "grows by Δy" instead of x · Δy | The product grows like the factor, as in a sum | Dot rows: one more row of 3 dots each time |
| `num.operative.next-line-blamed` | Odd line is line 3; answer line 4 | The line after the odd one (before it, if the odd one is last) | Notices the broken step only on the line after it | Compare each line with both neighbours |

Rules for the generator: compute bugs from the data; drop a bug that equals the correct answer or an
earlier bug, or is negative. A wrong fact inside a wall or triangle (8 + 5 = 12) belongs to the addition
skills and is not tagged here.

## 7. Good problems

**Walls: one answer by construction.** Choose the base, compute the wall, then choose the bricks to show.
Run a propagation solver ("both supports known → their sum; a brick and one support known → the
difference") until nothing changes. If every brick gets filled, the puzzle has exactly one answer and is
solvable step by step (levels 1–3). The Knobel level shows T, a and c of a three-row wall: propagation
stalls by design, and the answer is unique because T − a − c is even by construction. Never give only one
of the dependent sets of section 1. Base 1–9 and top ≤ 20 for levels 1–4, top ≤ 100 at level 5; no 0 and
no identical stones in the base.

**Triangles.** Choose the inner numbers, compute the boxes, show three of the six numbers, never one of
the three dependent sets ({a, b, a + b} and the two like it); every other choice of three fixes the
triangle. Ask one of the hidden numbers. Dots up to 10 per field at level 1; inner numbers without
crossing at level 2; boxes to 20, then to 100, at level 4.

**Sequences.** Keep a catalogue of rule types: constant step (±1 … ±10, 25, 50, 100), two alternating
steps, growing steps, doubling, squares, triangular numbers. Show at least 4 terms (constant, doubling)
or 5 (alternating, growing). Test every other catalogue rule: if one fits all shown terms but gives a
different answer, add a term or discard the item (also for a missing term inside). Terms 0–100, to 1000 in
year 3.

**Päckchen.** First line, operation, change per line (Δx, Δy from −2 to 2, not both 0), 4–6 lines, results
to 100. Odd one out: at least 5 lines; change one operand of one line by 1 or 2, keep its result correct;
unique when removing that line leaves both operand columns with constant steps and removing any other
line does not. Find the mistake: one result off by 1 or 10.

- **Satisfying:** constant results (9 + 5, 8 + 6, 7 + 7 all 14); a wall with a round top.
- **Avoid:** several answers; numbers above the level's range; rules only an adult would guess (+1, ·2
  alternately); a stretch puzzle with hard arithmetic; any timer or count of attempts. A stretch puzzle
  can be skipped without consequence *(check how the engine weighs stretch items)*.
- **Surface forms:** one asked cell; "What happens to the top if…?" (choice); odd one out; line 10; build
  your own wall with top 20 (open, checked by the rule; needs multi-cell input).
- **Contexts.** Mostly bare number formats. For sequences: house numbers, bus departures every 15
  minutes, seats in a row.

## 8. Ways to explain it

**A. Bricks lean on two (walls).** "Every brick sits on the two bricks below it and is as big as both
together. Going up, you add. Going down, you take away: 15 is 6 and how many?" For the Knobelmauer: "Guess
the middle stone and build up. Is the top 2 too big? Make the middle stone 1 smaller: it counts twice."

**B. Every dot counts twice (triangles).** "Each box counts the dots in the two fields next to its side.
Every field touches two sides, so every dot is counted twice."

**C. Write the jumps (sequences).** "From 3 to 8 is +5. From 8 to 13 is +5. Write each jump under the gap.
If all jumps are the same, the next one is too. If they grow, let them keep growing."

**D. Look from line to line (Päckchen).** "7 + 5, 7 + 6: the 7 stays, the second number grows by one, so
the result grows by one. You can find the next result without calculating."

## 9. Vocabulary

| EN | DE | FR | IT | RM *(check all)* |
|---|---|---|---|---|
| number wall | Zahlenmauer | mur de nombres | muro di numeri | mir da dumbers |
| brick, stone | Stein, Mauerstein | brique | mattone | crap *(check)* |
| arithmetic triangle | Rechendreieck | triangle de calcul | triangolo di calcolo | triangel da quint |
| inner field / outer box | Innenfeld / Aussenfeld | case intérieure / extérieure *(check)* | casella interna / esterna *(check)* | champ intern / extern |
| sequence | Zahlenfolge | suite de nombres | successione di numeri | successiun da dumbers |
| step | Schritt, Sprung | pas, saut | passo, salto | pass, sigl |
| pattern | Muster | régularité, motif | regolarità | muster |
| operative series | schöne Päckchen, operative Päckchen | série de calculs | serie di calcoli | seria da quints |
| odd one out | Störenfried | intrus | intruso | disturbader *(check)* |
| try and improve | probieren und verbessern | essayer et ajuster *(check)* | provare e correggere *(check)* | empruvar e meglierar |

## 10. Open questions and sources

- **Input.** Walls and triangles are meant to be filled completely, but `InputSpec` has one number box,
  so this note asks one cell per item. A multi-cell input on the new scenes is the next step.
- **Scenes.** `number-wall` is planned; `arithmetic-triangle` is not in PLAN.md 7.5 yet and needs a type,
  check, five-language description, renderer and catalog entry.
- **Graph:** `num.walls` (1.9, `num.add20.cross`): LP21 B.1.c expects walls to 100 by the end of year 2.
  This note keeps the basic levels to 20 and makes walls to 100 extended (they also appear in
  num-add-sub-100). Alternative: move the skill to year 2 after `num.add100.cross`.
- **Graph:** `num.triangles` (2.6) and `num.sequence` (2.5) need `num.add100.cross` for Knobeldreiecke to
  100 and for steps of 3–9 from any start; add it, or keep their sums without crossing. Doubling, squares
  and triangular numbers (C.2.f, cycle 2) are extended levels.
- **Graph:** `num.operative` (3.0): product and quotient series need `num.mul.core`; add it or keep
  products out of the basic levels.
- "Störenfried" or "Ausreisser"? Is "schöne Päckchen" the usual Swiss name? *(check)* Malkreuz, listed with
  the puzzle formats in curriculum-notes, belongs to multiplication (`num.mul2.semi`).
- Tag frequencies are unverified, `halve-outer` and `next-line-blamed` most of all *(check)*. Romansh
  and the marked French and Italian terms need a native speaker.
- **Build (2026-12-05), deviations from this note.**
  - Levels. Walls: up, down, step by step (to 20, basic); Knobelmauern to 20 with the "what happens
    to the top?" choice, walls to 100, Knobelmauern to 100 (extended). Triangles: dots, to 100 without
    crossing, step by step to 100 (basic); Knobeldreiecke to 20 with the change choice, to 100
    (extended). Sequences: steps 1, 2, 5, 10; forwards, backwards, gaps, house numbers; equal steps
    3–9 and 25, 50, 100 to 1000 (one item in five); alternating and growing steps (basic); doubling,
    squares, triangular numbers (extended). Päckchen: all five levels basic (one addend +1; constant
    sum or difference; products and quotients; odd one out and mistake; line 10 and change).
  - The odd one out is a choice of the five lines; "find the mistake" asks for the right result
    (number). Two lines of an odd-one-out item are never the same task.
  - Knobel explanations try and improve, then give the short way (the middle stone or field from the
    double); the first try in a triangle is half of a box, as a student would guess.
  - Sequences to 1000 use only steps of 25, 50 and 100 (counting on in hundreds), so they do not
    need the arithmetic of num-add-sub-1000.
- Read on 2026-12-04: theory template; notes frac-add-sub, num-add-sub-20, num-add-sub-1000; curriculum
  notes; skill graph draft; LP21 MA.1 map; scene catalog, scenes.ts; PLAN.md 7.5, 8.3, 12. Written from
  general knowledge of productive practice formats, not from a textbook. Not yet reviewed by a teacher.

## 11. Where it is used

Walls, triangles and Päckchen matter mainly as a step to later mathematics: they prepare the laws of
arithmetic and flexible mental calculation (`num.ops.laws`, compensation in num-add-sub-1000) and
variables and equations (a wall with an unknown base stone is an equation; term.simplify, eq.linear).
No real job fills in number walls. Sequences have direct uses:

| Years | Who | Situation | Numbers | Source |
|---|---|---|---|---|
| 1–3 | Everyday | Odd house numbers on one side of a street, even on the other; to find number 17, count in steps of 2 | 1, 3, 5, … 17 | common knowledge |
| 2–3 | Everyday: travel | The bus or Postauto leaves every 15 minutes (Taktfahrplan); when is the next one? | :05, :20, :35, :50 | common knowledge |
| 3–6 | Schreinerin EFZ / Schreiner EFZ | Drills a row of holes for shelf supports at equal distances (32-mm system) | 37, 69, 101, 133 … mm | common practice in cabinet making *(check)* |
| 3–6 | Gärtner EFZ / Gärtnerin EFZ | Plants a hedge with one plant every 50 cm along a 6 m bed | 0, 50, 100, … 600 cm: 13 plants | common practice *(check spacing)* |
| 7–9 | Step to algebra | A wall with base 3, x, 5 and top 20 becomes the equation 8 + 2x = 20 | x = 6 | this pack (term.simplify, eq.linear) |
