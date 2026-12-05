---
topic: geo.coordinates
title: Coordinates
title_de: Koordinaten
area: MA.2
years: [5, 8]
lp21: [MA.2.C.3]
skills: [geo.coord.read1, geo.coord.read4, geo.coord.shapes]
status: draft
---

## 1. The mathematics

A coordinate system (Koordinatensystem) is two number lines that cross at right angles in the origin
(Ursprung, Nullpunkt) O. The horizontal one is the x-axis (x-Achse), the vertical one the y-axis
(y-Achse). Every point of the plane has exactly one pair of numbers, its coordinates:

- **x first, then y.** P(3|5) means: from O go 3 to the right, then 5 up. Swiss schools write the pair
  with a vertical bar, P(3|5); French-speaking schools often write P(3 ; 5), Italian-speaking P(3; 5).
  The order is a convention, and it is the whole point: (3|5) and (5|3) are different points.
- **Points on an axis.** A point on the x-axis has y = 0: (4|0). A point on the y-axis has x = 0: (0|−2).
  The origin is (0|0).
- **Four quadrants (Quadranten).** Negative x is left of the y-axis, negative y is below the x-axis.
  Quadrant I: (+|+), II: (−|+), III: (−|−), IV: (+|−), counted anticlockwise from top right.
- **Distances along a grid line.** Two points with the same y lie on a horizontal line; their distance
  is the difference of the x values: A(−3|2), B(4|2) gives 4 − (−3) = 7. The same holds vertically.
- **Shapes.** A polygon is given by its corners in order. In a parallelogram ABCD the move from A to B
  equals the move from D to C, so D = A + C − B (coordinate by coordinate). Slanted distances need
  Pythagoras (topic `geo.pythagoras`) and are not part of this topic.

## 2. Place in the curriculum

- **Before:** ordering numbers on a number line (`num.order100`); negative numbers and their order
  (`int.order`) for four quadrants; properties of quadrilaterals (`geo.shapes.properties`) for shapes.
  Grid positions such as "B4" on a city map or a chess board come earlier and help, but name squares,
  not points.
- **After:** graphs of proportional and linear functions (MA.3, `fn.*`); distance between two points with
  Pythagoras (`geo.pyth.apply`); reflections and translations on the plane; systems of equations read
  as crossing lines.
- **School year:** first quadrant in year 5–6, all four quadrants in year 7 (curriculum notes); shapes
  in year 7. *(check)*
- **LP21:** MA.2.C.3, describing positions and shapes with coordinates *(check the step letters)*.
- **Tier:** basic throughout.

## 3. How understanding develops

1. Read a point in the first quadrant with whole numbers up to 10, grid step 1.
2. Place a point: given (x|y), pick the labelled point that has it.
3. Points on the axes; the order matters ((2|6) and (6|2) both shown).
4. Axes with a step of 2, 5 or 10, or with halves (x = 2.5) *(extended)*.
5. All four quadrants: read and place points with negative coordinates.
6. Name the quadrant of a point without the picture; points reflected at an axis.
7. Shapes: complete a rectangle, square or parallelogram; length of a horizontal or vertical side,
   also across an axis; area of an axis-parallel rectangle.

Stages 1–4 are `geo.coord.read1`, 5–6 `geo.coord.read4`, 7 `geo.coord.shapes`.

**Item families (planned).**

- `geo.coord.read1`: (1) a `plane` scene 0–10 with one marked point P, "Welche Koordinaten hat P?",
  answer `point`; (2) five labelled points, "Welcher Punkt hat die Koordinaten (4|7)?", answer
  `choice` among the labels; (3) as (1) or (2) with one point on an axis and a second point at the
  swapped pair as a distractor; (4) extended: axes 0–20 with step 2, or 0–50 with step 5.
- `geo.coord.read4`: (1) read a point in quadrant II, III or IV, axes −6 to 6, answer `point`;
  (2) pick the labelled point, five points in different quadrants, `choice`; (3) "In which quadrant
  lies (−3|−8)?", no picture, `choice` among I–IV and "on an axis"; (4) "P(3|−2) is reflected at the
  y-axis. Coordinates of the image?", answer `point`.
- `geo.coord.shapes`: (1) three corners of a rectangle drawn, "fourth corner D?", `point`; (2) the same
  for a parallelogram or square, also with negative coordinates; (3) length of a side AB parallel to an
  axis, across zero, `number` with "Einheiten" next to the box; (4) area of an axis-parallel rectangle
  given only by its corner coordinates, `number`.

**Answer kinds.** A `point` answer is not in the core yet (docs/specs/answers.md lists number,
fraction, expression, choice, quotientRemainder; PLAN.md 7.4 plans "point"). Proposal: the input reads
"(3|5)", also "3|5", "(3;5)" and "(3 ; 5)"; the comma is not a separator, because it is the decimal
comma in fr-CH and it-CH. Bug answers are points. Until the kind exists, items of type "read" ask
for one coordinate as a `number` ("x-Koordinate von P?") or become `choice` items.

## 4. Models and representations

| Model | Scene | Shows well | Breaks down |
|---|---|---|---|
| Coordinate plane with grid and labelled points | `plane` | Everything in this topic; points, polygons | Large numbers need a step, which students overlook |
| Two number lines that cross | `plane` with grid off *(check option)* | Coordinates are numbers on number lines | — |
| City map or chess board ("B4") | `table` or a squared `figure` | Two pieces of information name one place | Names squares, not points; letters hide the order of numbers |
| Lift and corridor ("first along the corridor, then up the lift") | text | The order x then y | — |

## 5. Strategies and procedures

- **Reading:** start at O, go along the x-axis to below (or above) the point, read x; then go up or down
  to the point, read y. Write (x|y).
- **Placing:** the reverse: first right or left by x, then up or down by y.
- **Memory aid:** "x kommt vor y wie im Alphabet"; "erst gehen, dann klettern" (first walk, then climb).
- **Quadrant:** look at the two signs only.
- **Fourth corner:** for a rectangle with sides parallel to the axes, copy x from one neighbour and y
  from the other. For a parallelogram, apply the move from B to A to C: D = C + (A − B).
- **Length across zero:** count the steps on the grid, or compute the larger value minus the smaller.

## 6. Typical mistakes

| Tag | Example | Thinking behind it | What helps |
|---|---|---|---|
| `geo.coord.read1.swapped` | P(3\|5) read as (5\|3) | Reads up first, or does not know the order matters | "First walk, then climb"; show (3\|5) and (5\|3) together |
| `geo.coord.read1.counted-lines` | P(3\|5) read as (4\|6) | Counts grid lines starting with the axis itself as 1 | Point to 0 at the origin; count jumps, not lines |
| `geo.coord.read1.step-ignored` | Step 5, P(15\|10) read as (3\|2) | Counts grid squares and ignores the axis labels | Read the number at the axis, not the squares |
| `geo.coord.read4.sign-lost` | P(−4\|−2) read as (4\|2) | Reads the distance from the axis and drops the direction | Number line below zero; "left of O is minus" |
| `geo.coord.read4.one-sign` | P(−4\|3) read as (4\|−3) | Knows one coordinate is negative, puts the minus on the wrong one | Read each axis separately, with its own sign |
| `geo.coord.read4.mirror-wrong-axis` | (3\|−2) reflected at the y-axis given as (3\|2) | Reflecting at the y-axis changes x, not y; mixes the axes | Draw it; the point moves left or right |
| `geo.coord.shapes.across-zero` | A(−3\|2), B(4\|2): length 1 | Subtracts the numbers without their signs: 4 − 3 | Count the squares on the grid |
| `geo.coord.shapes.count-points` | A(1\|2), B(6\|2): length 6 | Counts grid points on the side, not the gaps | Fence posts and gaps |
| `geo.coord.shapes.vertex-order` | A(1\|1), B(5\|1), C(6\|4): D = (2\|4) expected, answer (10\|4) | Completes the parallelogram ABDC instead of ABCD | Go round the shape in letter order |

Rules (P = (x|y) the correct point; s the axis step; for shapes A, B, C given):

- `read1.swapped`: (y|x), only if x ≠ y.
- `read1.counted-lines`: (x + s | y + s), first quadrant only.
- `read1.step-ignored`: (x/s | y/s), only if s ≠ 1.
- `read4.sign-lost`: (|x| | |y|), only if a coordinate is negative.
- `read4.one-sign`: (−x | −y), only if exactly one coordinate is negative.
- `read4.mirror-wrong-axis`: reflection at the y-axis asked, answer (x | −y); at the x-axis, (−x | y).
- `shapes.across-zero`: horizontal side from x₁ < 0 < x₂: | |x₂| − |x₁| |; same vertically.
- `shapes.count-points`: correct length + 1.
- `shapes.vertex-order`: B + C − A instead of A + C − B.

`read1.swapped` is also offered in `read4` and `shapes` items. A bug whose value equals the correct
answer or an earlier bug is dropped.

## 7. Good problems

- **Numbers.** Stage 1: 0–10 on both axes; stage 4: up to 20 with step 2, 50 with step 5, 100 with
  step 10. Four quadrants: −6 to 6, later −10 to 10. Whole numbers except extended halves.
- **Avoid.** x = y in reading items (the swap is invisible); more than seven points in one plane; the
  origin as the asked point too often; labels that overlap grid numbers.
- **Satisfying.** Points that, joined in order, give a picture (a house, a star) — "Malen nach
  Koordinaten" — as a stretch item; a fourth corner that lands exactly on the grid.
- **Surface forms.** Read, place (choice of labelled points), quadrant without picture, reflect,
  complete a shape, length and area from coordinates.
- **Contexts.** Seat in a cinema or theatre (row and seat), Schiffe versenken (battleship), a treasure
  map of the school ground, a pixel picture.

## 8. Ways to explain it

**A. Walk then climb.** "Start at the origin. The first number says how far you walk along the floor,
the second how far you climb up the ladder. You always walk before you climb."

**B. Two number lines.** "The x-axis is a number line lying down, the y-axis a number line standing up.
A point has a number on each. Left of zero and below zero the numbers are negative, as on a
thermometer."

**C. Find the mistake.** Show (3|5) and (5|3) on the same plane. "Same numbers, two different places.
That is why the order is fixed: x first."

## 9. Vocabulary

| EN | DE | FR | IT | RM *(check all)* |
|---|---|---|---|---|
| coordinate system | Koordinatensystem | repère (système de coordonnées) | sistema di coordinate | sistem da coordinatas |
| x-axis / y-axis | x-Achse / y-Achse | axe des abscisses / axe des ordonnées | asse x / asse y | axa x / axa y |
| origin | Ursprung, Nullpunkt | origine | origine | origin |
| coordinates | Koordinaten | coordonnées | coordinate | coordinatas |
| x-coordinate | x-Koordinate | abscisse | ascissa | coordinata x |
| y-coordinate | y-Koordinate | ordonnée | ordinata | coordinata y |
| quadrant | Quadrant | quadrant | quadrante | quadrant |
| point | Punkt | point | punto | punct |
| corner (vertex) | Eckpunkt | sommet | vertice | cantun |

## 10. Open questions and sources

- Notation: is (3|5) the form in all German-speaking textbooks, and what do the Romandie (PER) and
  Ticino books use, (3 ; 5) or (3; 5)? The display should follow the locale *(check)*.
- Is the first quadrant really year 5, or year 6? Curriculum notes say only "earlier" than 7.
- The `point` answer kind does not exist yet; see section 3.
- LP21 code MA.2.C.3 and its steps *(check on lehrplan21.ch)*.
- Written from general knowledge of mathematics teaching; not yet reviewed by a teacher.

## 11. Where it is used

| Years | Who | Situation | Numbers | Source |
|---|---|---|---|---|
| 5–7 | Everyday: a student in the cinema | Finds seat 12 in row 7 from the ticket | row and seat are a pair; order matters | common knowledge |
| 6–9 | Everyday: a hiker with a Swiss map | Reads the Swiss grid coordinates of a hut from the map (east value first, then north) | 2 600 000 / 1 200 000 is the reference point near Bern (LV95) | swisstopo *(check)* |
| 7–9 | Trade: Geomatikerin EFZ or Geomatiker EFZ | Records the corners of a building plot as coordinates and checks a side length | corners in metres, e.g. (2 611 250 \| 1 267 830) | common knowledge *(check)* |
| 7–9 | Trade: Polymechanikerin EFZ | Programmes a CNC mill: drill holes are given as (x\|y) from a zero point on the workpiece | holes at (20\|15), (−20\|15) mm | common knowledge |
| 8–9 | Profession: game developer | Places a figure on screen in pixels; y often counts downwards there | (640\|360) is the middle of 1280 × 720 | common knowledge |

- **Later mathematics.** Function graphs (MA.3), Pythagoras for distances, vectors after school.
