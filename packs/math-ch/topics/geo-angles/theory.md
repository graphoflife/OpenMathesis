---
topic: geo.angles
title: Angles
title_de: Winkel
area: MA.2
years: [5, 8]
lp21: [MA.2.A.1, MA.2.B.1]
skills: [geo.angle.types, geo.angle.measure, geo.angle.lines, geo.angle.triangle, geo.angle.polygon]
status: draft
---

## 1. The mathematics

- **Angle (Winkel).** Two rays (Schenkel) from one point (Scheitelpunkt). Its size is the amount of turn
  from one arm to the other, measured in degrees: a full turn is 360°. The size does not depend on how
  long the arms are drawn. Angles are named with Greek letters (α, β, γ, δ) in Swiss schools.
- **Kinds.** spitz (acute) 0° < α < 90°; recht (right) 90°; stumpf (obtuse) 90° < α < 180°; gestreckt
  (straight) 180°; überstumpf (reflex) 180° < α < 360°; Vollwinkel 360°.
- **Measuring.** With the Geodreieck or a Winkelmesser: put the centre mark on the vertex, the zero line
  on one arm, read where the other arm crosses the scale, on the scale that starts at 0 on that arm.
  Reflex angles: measure the other part and take 360° minus it. On a clock face the 12 hour marks are 30°
  apart and the 60 minute marks 6°.
- **Angles at lines.**
  - Nebenwinkel (adjacent on a straight line) add up to 180°, because together they form a straight angle.
  - Scheitelwinkel (vertically opposite) are equal: both are 180° minus the same Nebenwinkel.
  - Angles round a point add up to 360°.
  - Two parallel lines cut by a third: Stufenwinkel (corresponding) are equal, because sliding one
    crossing along the transversal onto the other carries one angle onto the other; Wechselwinkel
    (alternate) are equal as Scheitelwinkel of Stufenwinkel; Nachbarwinkel (co-interior) add up to 180°.
- **Triangle.** α + β + γ = 180°. Reason: draw the parallel to one side through the opposite corner; the
  three angles reappear there as Wechselwinkel and form a straight angle. Isosceles triangle: the base
  angles are equal. Equilateral: all 60°.
- **Polygons.** A convex n-gon splits from one corner into n − 2 triangles, so its angle sum is
  (n − 2) · 180°: quadrilateral 360°, pentagon 540°, hexagon 720°. Regular n-gon: each angle
  (n − 2) · 180° : n (108°, 120°, 135° for n = 5, 6, 8). The exterior angles of any convex polygon add
  up to 360°.

## 2. Place in the curriculum

- **Before:** properties of quadrilaterals, right angles (`geo.shapes.properties`); addition and
  subtraction to 1000 (`num.add1000.semi`); multiplication by place value (`num.mul.place`) for polygon
  sums.
- **After:** constructions of triangles (year 7–8), circle angles (Thales, extended), similarity,
  trigonometry (not in LP21 basic).
- **School year:** kinds of angles in year 5 (5.0); measuring in year 5 (5.4); angles at lines in year 6
  (6.4); angle sum of the triangle in year 7 (7.0); polygons in year 7–8 (7.6). The curriculum notes
  say 5–6 for angles and 7 for sums *(unsure there)*.
- **LP21:** MA.2.A.1 (names and measuring), MA.2.B.1 (exploring relations). The angle sum as a reasoned
  statement may belong to MA.2.B.2 *(check)*.
- **Tier:** basic. Parallel-line angles in two steps and regular polygons are top levels.

## 3. How understanding develops

1. An angle as a corner or a turn; the right angle as the reference (corner of a sheet, Geodreieck).
2. Sorting angles by comparing with a right and a straight angle; arm length is irrelevant.
3. Degrees: 90°, 180°, 360°, halves and thirds of them (45°, 60°, 30°, 120°); estimating.
4. Measuring with a scale; choosing the right of the two scales.
5. Computing unknown angles from known ones at lines; giving the reason in words.
6. Triangle and polygon sums; two-step problems (isosceles triangle with a Nebenwinkel).

**Item families (plan for the generators).** Answers are a kind (choice), a letter or a number in degrees
(° next to the box). Figures give angle sizes as labels; they are not drawn for measuring except where
said.

- `geo.angle.types` (5.0): (1) one angle in a `figure` with an arc: "Was für ein Winkel ist das?"
  spitz / recht / stumpf; (2) adds gestreckt, überstumpf, Vollwinkel; arms of different lengths,
  turned; (3) from a number: "Ein Winkel von 135° ist …"; (4) a polygon with angles α–δ marked:
  "Wie viele stumpfe Winkel hat die Figur?" (number) or "Welcher Winkel ist spitz?" (letter).
- `geo.angle.measure` (5.4): (1) on the dot or squared grid, angles of 45°, 90°, 135°, 180° built from
  grid lines and diagonals: "Wie gross ist der Winkel?"; (2) `clock` scene: the angle between the
  hands at whole hours (30° per hour mark), then at half and quarter hours with the minute hand only
  moving (3:00, 9:00, 12:15 …); (3) estimate: "Ungefähr wie gross?" four choices at least 30° apart;
  (4) a right or straight angle split into marked parts with one part unknown (α + 35° = 90°);
  (5) extended: the clock at 3:30 with the hour hand halfway (75°). Protractor reading waits for a
  `protractor` scene (section 10).
- `geo.angle.lines` (6.4): (1) Nebenwinkel: 180° − α; (2) Scheitelwinkel; (3) round a point, three of
  four angles given (sum 360°); (4) two parallels and a transversal, one angle given, asked a
  Stufen-, Wechsel- or Nachbarwinkel; (5) two steps.
- `geo.angle.triangle` (7.0): (1) two angles given, the third; (2) right triangle with one acute angle;
  (3) isosceles triangle with the apex or a base angle given (equal sides marked); equilateral;
  (4) an exterior angle or a Nebenwinkel at one corner; (5) "Gibt es ein Dreieck mit 100° und 85°?"
  Ja / Nein.
- `geo.angle.polygon` (7.6): (1) quadrilateral, three angles given; (2) angle sum of a pentagon,
  hexagon, octagon; (3) one angle of a regular polygon (n = 5, 6, 8, 10, 12); (4) missing angle in a
  pentagon or hexagon; (5) "Ein Vieleck hat die Winkelsumme 1080°. Wie viele Ecken?" (8).

## 4. Models and representations

| Model | Scene | Shows well | Breaks down |
|---|---|---|---|
| Angle with arc and label, or right-angle square | `figure`, `angle` (`right: true`), `angleLabels` | Kinds; given and asked angles ("?") | A drawn angle invites measuring; say "nicht massstäblich" when sizes are only labelled |
| Grid angles | `figure`, grid `squares` or `dots` | 45° and 90° can be seen exactly; diagonals of squares | Only multiples of 45° (and a few others with care) |
| Clock face | `clock` | A scale with clear graduations: 30° per hour, 6° per minute | The moving hour hand at half hours is a top-level detail |
| Two parallels and a transversal | `figure`, segments with angle arcs α–δ | Stufen- and Wechselwinkel by colour | Too many arcs confuse; mark at most 3 |
| Triangle and polygon with angle labels | `figure`, polygon `angleLabels` | Angle sums | Drawn roughly to scale, labels decide |
| Tearing off the corners of a paper triangle | lesson text | The 180° sum seen on a straight line | No proof, a demonstration |
| Turning (Drehung) | lesson | Angles as turns: a quarter turn is 90° | |

## 5. Strategies and procedures

- **Classify:** compare with a right angle (corner of the Geodreieck): smaller, equal, larger? Then with
  a straight line.
- **Estimate first:** is it near 45°, 90°, 135°? Every measured or computed answer is checked against
  the estimate.
- **Measuring:** vertex on the centre mark, zero line on one arm, read on the scale that starts with 0 at
  that arm.
- **Clock:** count hour gaps between the hands and multiply by 30°; minute gaps by 6°.
- **Unknown angles:** name the relation (Nebenwinkel, Scheitelwinkel, Stufenwinkel, Winkelsumme), write
  the equation (α + 65° = 180°), solve, check the size against the picture.
- **Polygons:** count the triangles from one corner (n − 2), times 180°.

## 6. Typical mistakes

| Tag | Example | Thinking behind it | What helps |
|---|---|---|---|
| `geo.angle.types.reflex-as-obtuse` | 250°: "stumpf" | Knows only kinds up to 180° | Compare with the straight line first |
| `geo.angle.types.arm-length` | Picks the angle with the longer arms as larger | Size is read from the drawing, not the turn | Arms can be extended; the opening stays |
| `geo.angle.types.upright-right` | A right angle turned by 30°: "spitz" or "stumpf" | Right angles only "look right" when upright | Put the Geodreieck on it |
| `geo.angle.measure.wrong-scale` | 50° read as 130° | Reads the scale that starts at the other arm | Estimate first: spitz or stumpf? |
| `geo.angle.measure.clock-minute-marks` | 4:00: 20° | Counts the minute marks between the hands but uses 1° each | Big gaps 30°, small gaps 6° |
| `geo.angle.measure.clock-hour-fixed` | 3:30: 90° | The hour hand is left on the 3 | At half past, the hour hand is halfway |
| `geo.angle.lines.supplement-as-equal` | Nebenwinkel of 70°: 70° | Every neighbour is equal | Together they make a straight line |
| `geo.angle.lines.complement` | Nebenwinkel of 70°: 20° | Uses 90° instead of 180° | Straight line = 180° |
| `geo.angle.lines.point-180` | Round a point, 60°, 50°, 40° given: 30° | Uses 180° for a full turn | Round a point = full turn = 360° |
| `geo.angle.lines.alternate-supplement` | Wechselwinkel of 65°: 115° | Mixes the equal and the supplementary pairs | Z-shape: equal; the arcs look alike |
| `geo.angle.triangle.sum-360` | 50°, 60°, ?: 250° | Uses the full turn | Tear off the corners: a straight line |
| `geo.angle.triangle.isosceles-apex-base` | Apex 40°: base angles 100° | Treats the apex as a base angle | Mark the equal sides; the base angles sit at the base |
| `geo.angle.polygon.sum-180` | Angle sum of a quadrilateral: 180° | Every figure has 180° | Split the quadrilateral into 2 triangles |
| `geo.angle.polygon.n-times-180` | Pentagon: 900° | n triangles instead of n − 2 | Draw the diagonals from one corner and count |
| `geo.angle.polygon.exterior-as-interior` | Regular hexagon: 60° | Divides 360° by n | Interior angles are stumpf here; check the picture |

Rules (given α, β, …; correct x):

- `geo.angle.types.reflex-as-obtuse`, `geo.angle.types.upright-right`: the named wrong choice;
  `geo.angle.types.arm-length`: in "which is larger" items, the angle with the longer arms (the
  generator draws the smaller angle with longer arms).
- `geo.angle.measure.wrong-scale`: 180° − x (only x ≠ 90°). `geo.angle.measure.clock-minute-marks`:
  the number of minute marks between the hands (5 per hour gap) with 1° each.
  `geo.angle.measure.clock-hour-fixed`: |30·h − 6·m| with the hour hand on the whole hour.
- `geo.angle.lines.supplement-as-equal`: α. `geo.angle.lines.complement`: 90° − α (α < 90°).
  `geo.angle.lines.point-180`: 180° − sum of the given angles when positive (otherwise dropped).
  `geo.angle.lines.alternate-supplement`: asked an equal angle (Stufen-, Wechselwinkel): 180° − α;
  asked a Nachbarwinkel (x = 180° − α): α.
- `geo.angle.triangle.sum-360`: 360° − α − β.
  `geo.angle.triangle.isosceles-apex-base`: apex γ given: 180° − 2γ (if positive); base α given:
  (180° − α) : 2.
- `geo.angle.polygon.sum-180`: 180° minus the given angles when positive; in sum items, 180°.
  `geo.angle.polygon.n-times-180`: n · 180° (sum) or n · 180° : n = 180° (regular).
  `geo.angle.polygon.exterior-as-interior`: 360° : n.

## 7. Good problems

- **Sizes.** Multiples of 5° up to level 3, any whole degree later. No angle below 10° or within 5° of
  90° unless it is 90° (a 87° angle looks right). Given angles sum to less than the total by at least
  15°.
- **Clock.** Whole hours first (1:00–6:00 on both sides), then 12:15, 12:30, 6:15; the moving hour hand
  only at the extended level.
- **Pictures.** The figure roughly to scale so the check "spitz or stumpf?" works, but the label
  decides. Never ask to measure a figure that is not drawn exactly.
- **Isosceles:** apex angles that give whole base angles (even numbers).
- **Contexts.** Clock hands; the opening of a door or a laptop lid; ski slopes and roof pitch; Swiss
  railway signals; a compass rose (N, NE: 45°); a pizza cut into equal pieces (360° : 8); a Velo ramp.
- **Avoid.** Bearings beyond the compass rose; angle names in Greek letters before they are introduced
  in the lesson; mixed degree and minute notation (12°30').

## 8. Ways to explain it

**A. Turning.** "Ein Winkel zeigt, wie weit man sich dreht. Eine ganze Drehung sind 360°, eine
Vierteldrehung 90°. Die Länge der Schenkel spielt keine Rolle."

**B. Straight line and full turn.** "Auf einer Geraden ergeben die Winkel zusammen 180°. Rund um einen
Punkt ergeben sie 360°. Mit diesen zwei Zahlen findest du jeden fehlenden Winkel an Geraden."

**C. Tearing corners (triangle).** "Reiss die drei Ecken eines Papierdreiecks ab und lege sie
nebeneinander. Sie bilden eine Gerade: 180°. Ein Viereck zerlegst du in zwei Dreiecke: 360°."

## 9. Vocabulary

| EN | DE | FR | IT | RM *(check all)* |
|---|---|---|---|---|
| angle | Winkel | angle | angolo | angel |
| vertex, arm | Scheitelpunkt, Schenkel | sommet, côté | vertice, lato | piz, chomma *(check)* |
| acute, right, obtuse | spitz, recht, stumpf | aigu, droit, obtus | acuto, retto, ottuso | acut, dretg, obtus |
| straight, reflex, full | gestreckt, überstumpf, Vollwinkel | plat, rentrant, plein | piatto, concavo, giro | stendì, surobtus, cumplet *(check)* |
| degree | Grad | degré | grado | grad |
| set square with protractor | Geodreieck | équerre (Geodreieck) *(check)* | squadra (goniometro) *(check)* | Geodreieck *(check)* |
| protractor | Winkelmesser | rapporteur | goniometro | mesira-angels *(check)* |
| adjacent angles on a line | Nebenwinkel | angles supplémentaires adjacents | angoli adiacenti supplementari | angels vischins |
| vertically opposite angles | Scheitelwinkel | angles opposés par le sommet | angoli opposti al vertice | angels opposts |
| corresponding angles | Stufenwinkel | angles correspondants | angoli corrispondenti | angels correspundents |
| alternate angles | Wechselwinkel | angles alternes-internes | angoli alterni interni | angels alternants |
| angle sum | Winkelsumme | somme des angles | somma degli angoli | summa dals angels |
| parallel | parallel | parallèle | parallelo | parallel |
| regular polygon | regelmässiges Vieleck | polygone régulier | poligono regolare | poligon regular |

## 10. Open questions and sources

- **Scene request:** a `protractor` scene (half circle with two scales, an angle on it) would allow real
  measuring items and the `wrong-scale` mistake in its natural form. Until then `wrong-scale` appears
  only as a distractor in estimate items.
- Topic years [5, 8]: the last skill sits at 7.6. Year 8 would fit constructions or circle angles,
  which are not skills yet. *(check)*
- Year of `geo.angle.lines` (6.4) and whether Stufen- and Wechselwinkel are basic in year 6 or a year-7
  topic. *(check)*
- French term for überstumpf (rentrant) and the Italian "concavo" in Ticino; whether Romandie classes
  use the Geodreieck. *(check)*
- LP21 codes; the angle sum may be MA.2.B.2. *(check on lehrplan21.ch)*
- Written from general knowledge of mathematics teaching; not reviewed by a teacher.
- **Build notes (content run 1).** The `figure` scene draws every angle arc as the smaller angle, so
  überstumpf and Vollwinkel are asked from a size only, and round a point a reflex fourth angle is left
  without an arc ("der vierte Winkel"). The clock items "minute hand only moving" (12:15 with the hour
  hand fixed) would contradict the drawn clock, whose hour hand moves; they became "how far does the
  minute hand turn from 8.10 to 8.25?" (6° per minute). "Welcher Winkel ist spitz?" is a choice of α–δ.
  The exterior-angle sum of polygons (360°) is not an item family.

## 11. Where it is used

| Years | Who | Situation | Numbers | Source |
|---|---|---|---|---|
| 5–6 | Everyday: a student reading the station clock | Sees the hands make a right angle at 3:00 and 9:00 | 3 hour gaps · 30° = 90° | common knowledge |
| 6–8 | Trade: Schreinerin EFZ or Schreiner EFZ | Cuts the mitred corners (Gehrung) of a picture frame or a hexagonal box | rectangle: 4 cuts of 45°; regular hexagon: interior 120°, cut 60° *(check the saw setting convention)* | common knowledge |
| 7–8 | Trade: Zimmermann EFZ or Zimmerin EFZ | Builds a symmetric roof: the two pitch angles and the ridge angle make a triangle | pitch 35° each side, ridge 110° | common knowledge |
| 7–9 | Trade: Geomatikerin EFZ or Geomatiker EFZ | Measures the angles of a plot with a total station; Swiss surveying uses gon, 400 gon for a full turn | quadrilateral plot: sum 400 gon = 360° | common knowledge *(check)* |

Later mathematics: triangle constructions, similarity, the circle (Thales), trigonometry.
