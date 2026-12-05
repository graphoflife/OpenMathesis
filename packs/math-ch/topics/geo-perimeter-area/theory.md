---
topic: geo.perimeter-area
title: Perimeter and area
title_de: Umfang und Fläche
area: MA.2
years: [3, 7]
lp21: [MA.2.A.3, MA.3.A.2]
skills: [geo.perimeter.grid, geo.area.grid, geo.rect.perimeter, geo.rect.area, geo.area.composite, geo.triangle.area]
status: draft
---

## 1. The mathematics

- **Perimeter (Umfang)** is the length of the boundary: walk once round the figure and add the lengths
  of all sides. It is a length (cm, m).
- **Area (Flächeninhalt, Fläche)** is how much surface the figure covers, measured in unit squares: 1 cm²
  is a square of side 1 cm. It is counted, so it is not a length.
- **Rectangle** with sides a and b: u = 2·a + 2·b = 2·(a + b); A = a · b, because a rows of b unit
  squares fill it. Square with side a: u = 4·a, A = a · a.
- **Missing side.** From the area: b = A : a. From the perimeter: b = u : 2 − a.
- **Composite figures (zusammengesetzte Figuren).** Area is additive: split into rectangles and add, or
  complete to a large rectangle and subtract the missing part. Perimeter is not additive: inner cutting
  lines do not count. For an L-shape (every corner a right angle, one notch), the perimeter equals that
  of the enclosing rectangle, because the notch only moves two sides inward.
- **Triangle.** Base g (Grundseite) and height h (Höhe): the perpendicular distance from the third
  corner to the line of g. A = g · h : 2, because two copies of the triangle make a parallelogram, and a
  parallelogram can be cut and moved into a rectangle g × h. For a right triangle, the two legs are base
  and height. In an obtuse triangle the height can lie outside.
- **Parallelogram.** A = g · h: cut off a triangle at one end and move it to the other end; a rectangle
  g × h appears. The slanted side does not enter the area.
- **Perimeter and area are independent.** Same perimeter, different area (6 × 2 and 4 × 4: both
  u = 16 cm, A = 12 and 16 cm²). Among rectangles with a fixed perimeter, the square has the largest area.

## 2. Place in the curriculum

- **Before:** corners and sides (`geo.shapes.count`), adding to 100 (`num.add100.cross`), core times
  tables and all facts (`num.mul.core`, `num.mul.facts`), tens tables (`num.mul.tens`), decimal
  multiplication for triangles (`dec.mul`).
- **After:** units of area (`qty.area.units` needs `geo.rect.area`), volume (`geo.cuboid.volume`),
  prisms (`geo.prism.volume` needs `geo.triangle.area`), circle (`geo.circle`), surface area.
- **School year:** perimeter and area on the grid in year 3 (3.6, 3.8); rectangles with formulas in
  year 4 (4.4, 4.6); composite figures in year 5 (5.5); triangles and parallelograms in year 6–7 (6.6).
  The curriculum notes say 4–5 for perimeter and area *(check: are grid items in year 3?)*.
- **LP21:** MA.2.A.3 (determining lengths and areas), MA.3.A.2 *(check: units of measure may be
  MA.3.A.1)*.
- **Tier:** basic. Trapezoids and missing heights from the area are the top levels or later.

## 3. How understanding develops

1. Perimeter as walking round on the grid: counting unit edges, not squares.
2. Area as covering: counting squares, then half squares.
3. Area of a rectangle as rows × columns, then as a formula with given side lengths.
4. Perimeter of a rectangle from two sides; the two quantities kept apart.
5. Missing sides from area or perimeter.
6. Composite figures: split or subtract; perimeter with missing sides worked out.
7. Triangle and parallelogram: base and height, the halving argument.

**Item families (plan for the generators).** Answers are numbers; the unit (cm, m, cm², m²) stands next to
the box. Every figure is a `figure` scene.

- `geo.perimeter.grid` (3.6): squared paper, 1 Häuschen = 1 cm. (1) rectangles up to 6 × 4; (2) L- and
  step shapes, 6–10 corners; (3) "Welche Figur A–C hat den grössten Umfang?" (letter); (4) shapes with
  a notch inside, perimeter up to 40 cm.
- `geo.area.grid` (3.8): (1) count squares of a rectilinear shape (up to 20); (2) rectangles up to
  8 × 6, counting by rows; (3) shapes with half squares cut along a diagonal; (4) "Welche Figuren haben
  gleich viel Fläche?" or "gleicher Umfang, welche hat mehr Fläche?" (letter).
- `geo.rect.perimeter` (4.4): rectangle with `sideLabels` "7 cm", "4 cm". (1) whole cm up to 12;
  (2) squares from one side, metres up to 100 (Sportplatz 100 m × 64 m); (3) missing side from the
  perimeter; (4) word problems: fence round a garden, frame round a picture, with one side open
  (Gartentor 1 m).
- `geo.rect.area` (4.6): (1) up to 10 × 10 cm; (2) tens: 30 m × 20 m; (3) missing side from the area;
  side of a square from the area (36 cm² → 6 cm); (4) word problems: floor of a room, a field of
  Rasen, a poster.
- `geo.area.composite` (5.5): (1) L-shape, all sides labelled, area; (2) L-shape with two sides
  unlabelled (worked out from the others), area; (3) rectangle minus a rectangle (window in a
  wall, pool in a lawn); (4) perimeter of an L- or U-shape with missing sides.
- `geo.triangle.area` (6.6): (1) right triangle on the grid, legs whole numbers; (2) triangle with base
  and dashed height (right-angle mark) labelled, results like 17.5 cm²; (3) parallelogram, slanted side
  also labelled; (4) obtuse triangle with the height outside; (5) missing height or base from the area.

## 4. Models and representations

| Model | Scene | Shows well | Breaks down |
|---|---|---|---|
| Figure on squared paper | `figure`, grid `squares` | Counting edges for perimeter, squares for area | Large measures: switch to labelled sides |
| Rectangle with side labels | `figure`, polygon `sideLabels`, `rightAngles` | The formulas; missing sides with "?" | Not drawn to scale: say so in the lesson |
| Rows of squares inside a rectangle | `area-model` (existing scene) | a · b as rows times columns | Only whole numbers |
| Composite figure with labelled sides | `figure`, polygon with 6–8 corners | Splitting and subtracting | Too many labels give the answer away; at level 2 leave two blank |
| Triangle with dashed height | `figure`, polygon + dashed `segment` + `angle` right mark | Base and height; height outside the triangle | The slanted sides tempt; label them at level 3+ on purpose |
| Parallelogram cut and moved | lesson animation from two `figure` scenes | Why g · h | Needs two pictures |

## 5. Strategies and procedures

- **Perimeter on the grid:** walk round, count the lines (Striche) between corners, mark the start.
- **Area on the grid:** count rows, multiply by squares per row; two halves make one.
- **Rectangle:** u = a + b + a + b (teach first) before 2·(a + b); A = a · b.
- **Missing side:** "times what gives the area?"; for perimeter, first halve u (one a and one b), then
  subtract.
- **Composite:** draw a cutting line (zerlegen) or complete the rectangle (ergänzen); choose the one with
  fewer steps. Work out missing sides first: opposite sides add up.
- **Triangle:** find the side with a height drawn to it; A = g · h : 2. Check: the triangle is half the
  rectangle g × h.

## 6. Typical mistakes

| Tag | Example | Thinking behind it | What helps |
|---|---|---|---|
| `geo.perimeter.grid.border-squares` | 5 × 3 rectangle: 12 cm | Counts the squares along the edge, not the edges | Walk on the lines, not in the squares |
| `geo.perimeter.grid.area-instead` | 5 × 3 rectangle: 15 | Counts the squares inside | Umfang = the fence, Fläche = the lawn |
| `geo.area.grid.perimeter-instead` | 5 × 3 rectangle: 16 | Counts edges round it | Count what covers, not what encloses |
| `geo.area.grid.half-as-whole` | 6 squares and 4 halves: 10 | Counts every piece as one | Two halves make one square |
| `geo.rect.perimeter.two-sides` | 7 cm and 4 cm: 11 cm | Adds only the two labelled sides | Walk round: four sides |
| `geo.rect.perimeter.product` | 7 cm and 4 cm: 28 cm | Uses the area formula | Perimeter is a length: add lengths |
| `geo.rect.perimeter.missing-not-halved` | u = 30 cm, a = 10 cm: b = 10 cm | Subtracts 2a but forgets the two b | There are two sides b |
| `geo.rect.area.sum` | 7 cm and 4 cm: 11 cm² | Adds the sides | Rows of squares: 4 rows of 7 |
| `geo.rect.area.perimeter-instead` | 7 cm and 4 cm: 22 cm² | Computes the perimeter | Is it the fence or the lawn? |
| `geo.rect.area.missing-subtract` | A = 24 cm², a = 6 cm: b = 18 cm | Subtracts instead of dividing | 6 times what is 24? |
| `geo.area.composite.enclosing` | L-shape: area of the whole rectangle | Ignores the notch | Shade the missing part |
| `geo.area.composite.overlap-twice` | L-shape: both strips with full lengths | The corner square is counted in both parts | Cut once; colour each part |
| `geo.area.composite.labelled-only` | Perimeter of L-shape: only the labelled sides added | Missing sides are forgotten | Count the sides first: 6 |
| `geo.triangle.area.no-half` | g = 8 cm, h = 5 cm: 40 cm² | Forgets that it is half a rectangle | Draw the rectangle round it |
| `geo.triangle.area.slant-side` | uses the slanted side s instead of h | Takes any labelled side | The height meets the base at a right angle |
| `geo.triangle.area.parallelogram-halved` | parallelogram g = 8, h = 5: 20 cm² | Applies the triangle formula | Cut and move: a rectangle, not half of one |
| `geo.triangle.area.parallelogram-sides` | parallelogram g = 8, s = 6: 48 cm² | Multiplies the two sides like a rectangle | Push it: the area shrinks, the sides stay |

Rules (rectangle a × b; L-shape: enclosing W × H, notch w × h, bottom strip height H − h, left strip
width W − w; triangle base g, height h, labelled slanted side s):

- `geo.perimeter.grid.border-squares`: 2a + 2b − 4 (rectangles; for other shapes the count of squares
  touching the boundary). `geo.perimeter.grid.area-instead`: the area.
- `geo.area.grid.perimeter-instead`: the perimeter. `geo.area.grid.half-as-whole`: full + halves.
- `geo.rect.perimeter.two-sides`: a + b. `geo.rect.perimeter.product`: a · b.
- `geo.rect.perimeter.missing-not-halved`: u − 2a.
- `geo.rect.area.sum`: a + b. `geo.rect.area.perimeter-instead`: 2(a + b) (for a square, 4a).
- `geo.rect.area.missing-subtract`: A − a.
- `geo.area.composite.enclosing`: W · H. `geo.area.composite.overlap-twice`: correct + (W − w)(H − h)
  (both strips with full lengths: W · (H − h) + H · (W − w)).
- `geo.area.composite.labelled-only`: the sum of the labelled sides.
- `geo.triangle.area.no-half`: g · h. `geo.triangle.area.slant-side`: g · s : 2 (triangle) or g · s
  (parallelogram, as `geo.triangle.area.parallelogram-sides`). `geo.triangle.area.parallelogram-halved`:
  g · h : 2.

## 7. Good problems

- **Grid items:** figures within 12 × 10 squares; perimeter up to 40 cm, area up to 60 cm².
- **Rectangles:** sides 2–12 cm, later 10–100 m in tens; avoid squares at level 1 (a = b hides the
  difference between u = 2(a + b) and other errors); make u and A different numbers (not 4 × 4).
- **Composite:** L-, T- and U-shapes with all right angles; sides whole numbers up to 20; at least one
  split that is easy.
- **Triangles:** base and height whole numbers 2–20; about half the results end in .5; from level 3 the slanted
  side is labelled too, but only when the drawing makes it exact: build the figure from right
  triangles with whole sides (3-4-5, 6-8-10, 5-12-13), so height and slanted side are both whole and
  the slanted side is always longer than the height.
- **Contexts.** Gartenzaun, Rasenfläche, Pausenplatz, Zimmerboden (Parkett), wall with a window to paint,
  Fussballfeld 100 m × 64 m, a Schrebergarten plot, a Turnhalle 28 m × 16 m, a picture frame.
- **Avoid.** Unit conversions inside these items (that is `qty.area.units`); drawings that look to scale
  but are not, when the student could measure.

## 8. Ways to explain it

**A. Fence and lawn.** "Der Umfang ist der Zaun um den Garten: du gehst einmal rundherum. Die Fläche ist
der Rasen: du bedeckst alles mit Platten."

**B. Rows of squares.** "In das Rechteck passen 4 Reihen mit je 7 Häuschen. Das sind 4 · 7 = 28
Häuschen, also 28 cm²."

**C. Cut and move (triangle, parallelogram).** "Zwei gleiche Dreiecke legen ein Parallelogramm.
Schneide beim Parallelogramm ein Dreieck ab und lege es auf die andere Seite: ein Rechteck g mal h.
Das Dreieck ist die Hälfte davon."

## 9. Vocabulary

| EN | DE | FR | IT | RM *(check all)* |
|---|---|---|---|---|
| perimeter | Umfang | périmètre | perimetro | circumferenza |
| area | Fläche, Flächeninhalt | aire | area | surfatscha |
| length, width | Länge, Breite | longueur, largeur | lunghezza, larghezza | lunghezza, ladezza |
| side | Seite | côté | lato | vart |
| base | Grundseite | base | base | basa |
| height | Höhe | hauteur | altezza | autezza |
| square centimetre | Quadratzentimeter (cm²) | centimètre carré | centimetro quadrato | centimeter quadrat |
| square metre | Quadratmeter (m²) | mètre carré | metro quadrato | meter quadrat |
| composite figure | zusammengesetzte Figur | figure composée | figura composta | figura cumponida |
| to split, to complete | zerlegen, ergänzen | décomposer, compléter | scomporre, completare | decumponer, cumplettar |
| right triangle | rechtwinkliges Dreieck | triangle rectangle | triangolo rettangolo | triangel cun angel dretg |
| parallelogram | Parallelogramm | parallélogramme | parallelogramma | parallelogram |

## 10. Open questions and sources

- LP21 codes: MA.3.A.2 looks wrong for areas; units and measuring are probably MA.3.A.1. *(check on
  lehrplan21.ch)*
- Grid perimeter and area at 3.6 and 3.8, against "4–5" in the curriculum notes. *(check)*
- Is the formula u = 2·(a + b) written in year 4, or only u = a + b + a + b? *(check)*
- Trapezoid area (year 7–8) has no skill; it could be a level of `geo.triangle.area` or a new skill.
- Italian "superficie" vs "area" in Ticino schools; Romansh "circumferenza" for perimeter. *(check)*
- Written from general knowledge of mathematics teaching; not reviewed by a teacher.
- Build notes (2026-12-05): rows of squares are drawn as a `figure` on squared paper, not as
  `area-model`. Grid shapes are columns of squares standing on one line (L-, step and U-shapes; notches
  open to the top). "Gleiche Fläche?" items are not built; level 4 of `geo.area.grid` asks which of three
  shapes has the largest area (half the time three rectangles with the same perimeter). For a missing
  height or base (extended level), `no-half` is the answer A : g and `parallelogram-halved` is 2A : g.
  Trapezoids are not built.

## 11. Where it is used

| Years | Who | Situation | Numbers | Source |
|---|---|---|---|---|
| 3–5 | Everyday: a family with a Schrebergarten | Buys wire for a fence round a vegetable bed and seed for the lawn | bed 6 m × 4 m: 20 m fence, 24 m² | common knowledge |
| 4–6 | Trade: Bodenlegerin EFZ or Bodenleger EFZ | Orders parquet for a room and adds about 10 % for offcuts (Verschnitt) | 5 m × 4 m = 20 m², order 22 m² | common knowledge *(check the usual margin)* |
| 5–7 | Trade: Malerin EFZ or Maler EFZ | Works out the paint for a wall minus a window | wall 5 m × 2.5 m = 12.5 m², window 1.5 m × 1.2 m = 1.8 m², 10.7 m² | common knowledge |
| 5–7 | Trade: Landschaftsgärtner EFZ or Landschaftsgärtnerin EFZ | Plans the edging stones (perimeter) and the turf rolls (area) of an L-shaped lawn | 12 m × 8 m minus 4 m × 3 m: 84 m², edging 40 m | common knowledge |
| 6–7 | Trade: Zimmermann EFZ or Zimmerin EFZ | Calculates the triangular gable surface of a house for the wooden cladding | base 9 m, height 4 m: 18 m² | common knowledge |

Later mathematics: units of area, volume of prisms (base area × height), the circle, surface area.
