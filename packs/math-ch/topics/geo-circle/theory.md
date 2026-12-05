---
topic: geo.circle
title: Circles
title_de: Kreis
area: MA.2
years: [8, 8]
lp21: [MA.2.A.3]
skills: [geo.circle.circumference, geo.circle.area]
status: draft
---

## 1. The mathematics

A circle (Kreis) is the set of all points at the same distance r from a centre M (Mittelpunkt). r is the
radius, d = 2r the diameter (Durchmesser).

- **π (Kreiszahl Pi).** For every circle the circumference (Umfang) divided by the diameter is the same
  number, π ≈ 3.14159. It is a little more than 3: a hexagon inside the circle has perimeter 6r = 3d,
  and the circle is longer than the hexagon; a square around it has perimeter 4d.
- **Circumference.** C = π · d = 2 · π · r. Backwards: d = C : π.
- **Area (Kreisfläche).** A = π · r². Why: cut the disc into many thin sectors and lay them alternately
  tip up and tip down. They form almost a parallelogram, whose length is half the circumference, πr,
  and whose height is r. Area πr · r = πr². Size check: the circle lies between the inscribed square
  (2r²) and the square around it (4r²).
- **Parts.** A semicircle has area πr²/2; its perimeter is πr + 2r (the arc and the diameter). A quarter
  circle has area πr²/4. A ring (Kreisring) between radii R and r has area π(R² − r²) (extended).
- **Area grows with r².** Doubling r doubles C but multiplies A by 4.

## 2. Place in the curriculum

- **Before:** multiplying decimals (`dec.mul`); squares (`pow.eval`); perimeter and area of rectangles
  and triangles; the circle as a shape with compass (Zirkel) constructions.
- **After:** cylinder (`geo.cylinder`), cone and sphere (extended); sectors and arc length (extended,
  year 9 or Gymnasium); radians in upper secondary.
- **School year:** 8 (curriculum notes: "Pythagoras, circle (π, area): 8"). *(check: some books start
  the circumference at the end of year 7)*
- **LP21:** MA.2.A.3 (lengths and areas, including circles) *(check the step letter)*.
- **Tier:** circumference and area basic; ring, semicircle perimeter and compound shapes extended.

## 3. How understanding develops

1. Name radius and diameter in a picture; d = 2r and r = d : 2.
2. Discover π: measured circumference and diameter of round objects in a table, C : d is always about
   3.1.
3. Circumference from d, then from r.
4. Diameter or radius from the circumference.
5. Area from r, then from d.
6. Semicircle and quarter circle; estimate between 2r² and 4r².
7. Extended: compound shapes (a rectangle with a semicircle on top, a running track), ring, r from A.

Stages 1–4 are `geo.circle.circumference`, 5–7 `geo.circle.area`.

**Item families (planned).** Answers are `number`, the unit next to the box (cm, m, cm², m²). The
picture is a `figure` scene with a circle, the radius or diameter drawn and labelled ("4 cm" or "?").

- `geo.circle.circumference`: (1) circle with d drawn, C asked; (2) r drawn, C asked; (3) "a wheel has
  C = 188.4 cm, how large is d?"; (4) `choice`: "about how long is the circumference of a circle with
  d = 20 cm: 30, 60, 120, 600 cm?"; (5) extended: perimeter of a semicircle (arc plus diameter); how far
  a bicycle wheel rolls in 10 turns.
- `geo.circle.area`: (1) A from r; (2) A from d; (3) `choice`: "is A more than 2r², less than 4r²?" or
  pick the closest of four values; (4) half and quarter circles; (5) extended: ring, a rectangle with a
  semicircle, r from A with A = 3.14 · (perfect square), e.g. 314 cm² gives r = 10 cm.

**π and rounding.** Every item says "Rechne mit π = 3.14" (fr "Utilise π = 3,14", it "Usa π = 3,14").
Radii are whole (1–12, 15, 20, 25, 50), so results are exact with at most two decimals: r = 7,
A = 153.86 cm²; d = 9, C = 28.26 cm. The answer is a `number` without a `places` rule; no rounding and
no tolerance is needed. Backwards items choose C as 3.14 · d with d whole. Answers "in terms of π"
(16π) are not asked: the `expression` kind does not know π *(check)*. Once a tolerance answer exists
(PLAN.md 7.4), an extended level can allow the π key with "auf eine Dezimale gerundet" and a tolerance
of ±0.1 of the rounded value, so 3.14 and the π key both pass.

## 4. Models and representations

| Model | Scene | Shows well | Breaks down |
|---|---|---|---|
| Circle with radius or diameter drawn | `figure` (circle with `radius` or `diameter`) | Which length is given | — |
| Hexagon and square inside, square outside | `figure` (polygon and circle) | 3d < C < 4d; 2r² < A < 4r² | Needs a large picture |
| Table of measured objects (lid, plate, coin) | `table` | π as a constant ratio | Measurements are inexact (3.1, 3.2) |
| Sectors rearranged to a parallelogram | `figure` (polygons) *(check: needs curved edges)* | Why A = πr · r | Only a sketch; the sectors are drawn straight |
| Unrolling: a wheel rolling once | `figure` with a segment | Circumference as a length on the ground | Static picture |

## 5. Strategies and procedures

- **First ask: r or d?** Mark it in the picture, write both down.
- **Circumference:** C = 3.14 · d. **Area:** A = 3.14 · r · r. Teach the area formula with r always,
  and convert d to r first.
- **Estimate:** C is a bit more than 3 · d; A is a bit more than 3 · r².
- **Backwards:** d = C : 3.14, then r = d : 2.
- **Compound shapes:** split into rectangle and circle parts, then add or subtract.

## 6. Typical mistakes

| Tag | Example | Thinking behind it | What helps |
|---|---|---|---|
| `geo.circle.circumference.radius-as-diameter` | r = 5 → C = 15.7 cm | Uses C = π · d with the radius | Mark r and d in the picture |
| `geo.circle.circumference.diameter-doubled` | d = 10 → C = 62.8 cm | Uses C = 2πr with the diameter | Same; say "2r is d" |
| `geo.circle.circumference.area-formula` | r = 5 → C = 78.5 cm | Mixes up the two formulas | Units: cm for a length, cm² for an area |
| `geo.circle.circumference.inverse-times` | C = 31.4 → d = 98.596 cm | Multiplies by π instead of dividing | Size check: d is a third of C |
| `geo.circle.area.two-r` | r = 5 → A = 31.4 cm² | Reads r² as 2 · r, or uses the circumference formula 2πr (same value) | r² = r · r; units cm²; the square-count estimate |
| `geo.circle.area.diameter` | d = 10 → A = 314 cm² | Puts d into πr² | Convert d to r first |
| `geo.circle.area.whole-circle` | semicircle, r = 4 → A = 50.24 cm² | Forgets to halve | Shade the part that is asked |
| `geo.circle.circumference.arc-only` | semicircle, d = 10 → 15.7 cm | Takes the arc for the whole perimeter | Trace the edge with a finger: the straight part belongs to it |
| `geo.circle.area.ring-difference` | R = 5, r = 3 → 12.56 cm² | Subtracts the radii first: π(R − r)² | Two circles, two areas, then subtract |
| `geo.circle.area.no-root` | A = 314 cm² → r = 100 cm | Stops at r² = A : π | r · r = 100, so r = 10; size check with the picture |

Rules (r, d = 2r, C, π = 3.14):

- `circumference.radius-as-diameter`: π · r (r given). `circumference.diameter-doubled`: 2π · d
  (d given). `circumference.area-formula`: π · r².
- `circumference.inverse-times`: C · π (d asked); C · π : 2 is not a separate bug.
- `area.two-r`: 2 · π · r (r given) or π · d (d given); one tag, because "r² read as 2r" and "used
  the circumference formula" give the same number.
- `area.diameter`: π · d² (d given). `area.whole-circle`: the full circle's area (half or quarter asked).
- r = 2 never appears: then 2πr = πr² and the bugs vanish.
- `circumference.arc-only`: π · d : 2 (semicircle perimeter asked). `area.ring-difference`:
  π · (R − r)². `area.no-root`: r² = A : π (r asked from A).
- Build (phase 9): in the estimate items (`choice`) the options are the rounded values of the same
  rules (1.5d, 3d, 6d, 3r² for the circumference; 6r, 3r², 12r² for the area), each wrong one
  carrying its tag. Half and quarter circles also carry `area.two-r` and `area.diameter` with the
  same fraction applied.

## 7. Good problems

- **Numbers.** r from 1 to 12 and round values (15, 20, 25, 50); d even when r is asked. Results at most
  two decimals with π = 3.14. Backwards items: C = 3.14 · d with d from 2 to 30.
- **Avoid.** r = 2 (see above); r = 1 too often (A = π, C = 2π look odd); giving both r and d; huge
  numbers that turn the item into a multiplication drill.
- **Surface forms.** Picture with r or d; bare ("d = 12 cm, Umfang?"); table (r, d, C, A with gaps);
  word problem; estimate as `choice`.
- **Contexts.** Round table and tablecloth, pizza size (a 30 cm pizza versus two 20 cm pizzas), bicycle
  wheel and distance, running track, circular flower bed, Swiss 5-franc coin (d = 31.45 mm), Zytglogge
  clock face.

## 8. Ways to explain it

**A. Measure first.** "Wrap a string round a lid and measure it, then measure across. Do it for a plate,
a coin, a bucket. Divide: always a bit more than 3. Everyone in the world gets the same number; it is
called π."

**B. Between two squares.** "Draw a square around the circle: its area is 2r · 2r = 4r². The square
inside, standing on its corner, has 2r². The circle is in between, a bit more than 3r²: πr²."

**C. Pizza pieces.** "Cut the pizza into 16 slices, lay them tip up, tip down. It becomes almost a
rectangle: as high as the radius, as long as half the crust, πr. So the area is πr · r."

## 9. Vocabulary

| EN | DE | FR | IT | RM *(check all)* |
|---|---|---|---|---|
| circle | Kreis | cercle | cerchio | rudi |
| disc (area of a circle) | Kreisfläche | disque | area del cerchio | surfatscha dal rudi |
| centre | Mittelpunkt | centre | centro | center |
| radius | Radius | rayon | raggio | radius |
| diameter | Durchmesser | diamètre | diametro | diameter |
| circumference | Umfang (Kreisumfang) | périmètre (circonférence) | circonferenza | circumferenza |
| pi | Kreiszahl π (Pi) | nombre π (pi) | pi greco | dumber π (pi) |
| semicircle | Halbkreis | demi-cercle | semicerchio | mez rudi |
| ring | Kreisring | couronne | corona circolare | rudi annular |
| compass | Zirkel | compas | compasso | cumpass |

## 10. Open questions and sources

- Does the circumference start at the end of year 7 in some books? The topic is pinned to year 8.
- Is π = 3.14 the school value everywhere, or do some classes use the π key from the start? Decide for
  the app: 3.14 stated in every prompt until a tolerance answer exists.
- `geo.circle.circumference` lists only `dec.mul`; `geo.rect.perimeter` would make the idea of
  perimeter a prerequisite too (the order 4.4 < 8.2 allows it).
- The sector picture needs curved sectors; the `figure` scene draws polygons and whole circles only.
  Built: the pizza lesson describes the rearranged slices in words; semicircles and quarter circles
  are drawn as 12-corner polygons whose arc points lie on the circle (read aloud as a polygon).
- Not built yet: the table of measured objects (stage 2) and the hexagon picture; r = d : 2 as an
  item of its own; π-key answers with a tolerance.
- LP21 step letter *(check on lehrplan21.ch)*. Not yet reviewed by a teacher.

## 11. Where it is used

| Years | Who | Situation | Numbers | Source |
|---|---|---|---|---|
| 8–9 | Everyday: friends ordering pizza | Is one 30 cm pizza more than two 20 cm pizzas? | 706.5 cm² versus 2 · 314 = 628 cm² | common knowledge |
| 8–9 | Everyday: a cyclist | How far does the bike go when the wheel turns 100 times? | d = 0.7 m: 100 · 2.198 m ≈ 220 m | common knowledge |
| 8–9 | Trade: Gärtnerin EFZ (Garten- und Landschaftsbau) | Edging and soil for a round flower bed | r = 1.5 m: edging 9.42 m, area 7.065 m² | common knowledge |
| 8–9 | Trade: Schreiner EFZ or Schreinerin EFZ | Edge band for a round table top | d = 1.2 m: 3.768 m of edge band | common knowledge |
| 8–9 | Trade: Polymechanikerin EFZ | Cutting speed on a lathe depends on the circumference of the workpiece | d = 40 mm: 125.6 mm per turn | common knowledge *(check)* |
