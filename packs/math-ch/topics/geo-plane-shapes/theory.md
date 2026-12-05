---
topic: geo.plane-shapes
title: Flat shapes
title_de: Ebene Figuren
area: MA.2
years: [1, 4]
lp21: [MA.2.A.1, MA.2.B.1]
skills: [geo.shapes.name, geo.shapes.count, geo.shapes.properties]
status: draft
---

## 1. The mathematics

A flat shape (ebene Figur) lies in a plane. This topic treats polygons (Vielecke) and the circle.

- **Polygon.** A closed figure made of straight sides (Seiten). Two sides meet in a corner (Ecke). A
  polygon has as many corners as sides: a triangle (Dreieck) 3, a quadrilateral (Viereck) 4, a pentagon
  (Fünfeck) 5, a hexagon (Sechseck) 6. Why equal: walking round the figure, every side ends in exactly
  one corner and every corner starts exactly one side.
- **Circle (Kreis).** Every point of the line has the same distance from the centre (Mittelpunkt). It
  has no corners and no straight sides. In year 1 it is a "round shape"; radius is topic `geo.circle`.
- **Name by property, not by look.** A shape keeps its name when it is turned, moved, made larger or
  smaller, or stretched as long as the defining property stays. A square standing on a corner is still
  a square.
- **Quadrilaterals (year 3–4).** Defined by sides and right angles (rechter Winkel):
  - Rechteck: four right angles. Quadrat: four right angles and four equal sides.
  - Raute (Rhombus): four equal sides. Parallelogramm: two pairs of parallel sides.
  - Trapez: at least one pair of parallel sides. Drachenviereck: two pairs of equal neighbouring sides.
  - The names nest: every square is a rectangle and a Raute; every rectangle and every Raute is a
    parallelogram; every parallelogram is a trapezoid (inclusive definition, *(check which definition
    Swiss textbooks use for Trapez)*).
- **Parallel and perpendicular.** Two sides are parallel (parallel) when they keep the same distance;
  perpendicular (senkrecht) when they meet at a right angle. On squared paper (Häuschenpapier) both can
  be checked by counting squares.

## 2. Place in the curriculum

- **Before:** counting to 20 (`num.count20` for `geo.shapes.count`); nothing before `geo.shapes.name`.
- **After:** symmetry (`geo.symmetry.axis` needs `geo.shapes.name`), solids (`geo.solids.name`,
  `geo.solids.count`), perimeter and area on the grid (`geo.perimeter.grid`, `geo.area.grid` need
  `geo.shapes.count`), angles (`geo.angle.types` needs `geo.shapes.properties`), shapes in the
  coordinate plane (`geo.coord.shapes`).
- **School year:** naming triangle, square, rectangle and circle in year 1 (1.3); corners and sides in
  year 1–2 (1.6); properties of quadrilaterals in year 3–4 (3.4). The topic spans years 1–4.
- **LP21:** MA.2.A.1 (using names for figures), MA.2.B.1 (exploring properties). *(check the steps)*
- **Tier:** basic. The full family tree of quadrilaterals (Trapez, Drachen, the nesting) is the top
  level of `geo.shapes.properties`.

## 3. How understanding develops

1. Recognises the prototype: upright square, wide triangle on its base, round circle.
2. Recognises the same shape turned, thin, large or small (triangle on its tip, square on a corner).
3. Counts corners and sides; knows they are equal in number; names shapes by the number of corners.
4. Counts corners of irregular and non-convex shapes (an arrow, a star with 10 corners).
5. Sees properties: right angles, equal sides, parallel sides, checked on the grid.
6. Sorts quadrilaterals by properties and accepts that one shape has several names.

**Item families (plan for the generators).** Answers are a letter, a multiple-choice name or a number.

- `geo.shapes.name` (1.3): (1) "Tippe auf das Dreieck." Four shapes A–D in one `figure` scene,
  prototypes, one of each kind; (2) same, the asked shape turned, thin or very small, distractors
  close (rectangle against square); (3) one shape shown, "Wie heisst die Form?", choices Dreieck,
  Viereck, Kreis, Rechteck, Quadrat; (4) a Legebild (house, rocket) of 5–9 shapes: "Wie viele Dreiecke
  siehst du?" (number up to 6).
- `geo.shapes.count` (1.6): (1) corners of a triangle or quadrilateral; (2) corners or sides of
  pentagons and hexagons, turned; (3) irregular and non-convex polygons with up to 10 corners (arrow,
  L-shape, star), on the dot grid; (4) "Ich habe 5 Ecken. Welche Form bin ich?" (letter) and sums
  "2 Dreiecke und 1 Viereck: wie viele Ecken zusammen?" (up to 20).
- `geo.shapes.properties` (3.4): (1) on squared paper: "Wie viele rechte Winkel hat die Figur?" (0–4);
  (2) "Welche Figur A–D ist ein Quadrat / eine Raute / ein Parallelogramm?" on the grid, so equal
  sides and parallels can be counted; (3) "Wie viele Paare paralleler Seiten?" (0, 1, 2); (4) statement
  choice: "Jedes Quadrat ist ein Rechteck." stimmt / stimmt nicht; "Welche Figur hat genau ein Paar
  paralleler Seiten?"

## 4. Models and representations

| Model | Scene | Shows well | Breaks down |
|---|---|---|---|
| Shapes in one picture, labelled A–D | `figure` (polygons, circle, `vertexLabels` or `point` labels) | Choosing among shapes; turned and stretched versions side by side | Too many shapes crowd a phone screen: at most 4 to choose from |
| Polygon on the dot grid | `figure`, grid `dots` | Corners are on dots, easy to count and to tap | Hides lengths |
| Polygon on squared paper | `figure`, grid `squares`, `rightAngles` | Equal sides, right angles and parallels by counting squares | Only for slopes that hit grid points |
| Legebild of pattern blocks | `figure`, several filled polygons | Year-1 counting and naming in a playful picture | Overlaps confuse; shapes must touch only at sides |
| Real objects (sign, window, Znüni-Box) | word problem, no scene | Shapes in daily life | A box is a solid, not a flat shape: keep to faces and signs |

Mark corners with dots at levels 1–2 of `geo.shapes.count`; leave them out later.

## 5. Strategies and procedures

- **Counting corners:** start at one corner, mark it (put a finger on it), go round in one direction,
  stop when you are back. Count sides the same way, or count corners: the number is the same.
- **Naming:** first count corners, then look for right angles, then for equal sides.
- **Checking on the grid:** a right angle where the sides follow grid lines, or by the corner of a
  sheet of paper (later the Geodreieck); equal sides by counting squares; parallel sides by the same
  "steps" (2 right, 1 up).
- **Sorting quadrilaterals:** ask in order: four right angles? four equal sides? parallel pairs?

## 6. Typical mistakes

| Tag | Example | Thinking behind it | What helps |
|---|---|---|---|
| `geo.shapes.name.prototype-only` | Square on a corner: chooses the upright rectangle as "the square" | Knows only the upright picture | Turn the picture; "Drehe das Blatt im Kopf." |
| `geo.shapes.name.square-rectangle` | Calls the long rectangle a square, or the square "nur ein Viereck" | Names are not tied to a property yet | Compare sides: count the squares of each side |
| `geo.shapes.count.start-twice` | Pentagon: 6 corners | Counts the starting corner again at the end | Mark the first corner; stop when you reach it |
| `geo.shapes.count.corners-and-sides` | Triangle: 6 | Counts corners and sides together | Finger on the dots only |
| `geo.shapes.count.inner-corner-missed` | Arrow with 7 corners: 5 | Counts only the corners that point outward | Every place where the line turns is a corner |
| `geo.shapes.properties.square-not-rectangle` | "Jedes Quadrat ist ein Rechteck": stimmt nicht | Thinks names exclude each other | Check the rule: four right angles? yes, so it is a rectangle too |
| `geo.shapes.properties.only-upright-parallel` | Raute drawn on a corner: 0 pairs of parallel sides | Sees parallel only for horizontal and vertical lines | Count the steps of each side on the grid |
| `geo.shapes.properties.tilted-square-is-raute` | Square on a corner: chooses Raute and not Quadrat | Orientation decides the name | Right angles stay right angles when turned |

Rules for the wrong answers:

- `geo.shapes.name.prototype-only`: only when the asked shape is turned; the distractor is the
  upright distractor that is closest to the prototype of the asked name (square on a corner → the
  upright rectangle; triangle on its tip → the upright shape with a horizontal base, e.g. a trapezoid
  standing on its long side). Choice items only.
- `geo.shapes.name.square-rectangle`: the square ↔ rectangle swap in choice items.
- `geo.shapes.count.start-twice`: n + 1. `geo.shapes.count.corners-and-sides`: 2n.
- `geo.shapes.count.inner-corner-missed`: n − r, where r is the number of reflex corners (inner angle
  above 180°); only for non-convex polygons.
- `geo.shapes.properties.square-not-rectangle`: "stimmt nicht" on the nesting statements.
- `geo.shapes.properties.only-upright-parallel`: the number of parallel pairs whose sides are both
  horizontal or both vertical.
- `geo.shapes.properties.tilted-square-is-raute`: choosing the Raute option for a square turned 45°.

## 7. Good problems

- **Size.** Polygons fit a 10 × 8 grid. Corners at least 2 units apart. No side shorter than 1 unit.
- **Corners.** Year 1: 3–6. Year 2: up to 10, including non-convex shapes. Avoid self-crossing lines.
- **Variety.** Turn shapes by 45° or a random small angle on the dot grid; mix sizes; never put the
  correct answer always in the same position.
- **Year 1–2 texts** follow docs/authoring/young-learners.md: "Zähle die Ecken." "Lege den Finger auf
  eine Ecke." "Fang dort an. Hör dort auf." No "Vieleck", no "Eigenschaft".
- **Contexts.** Traffic signs (triangle: Gefahr, circle: Verbot, octagon: Stop); windows; the Swiss flag
  (a square); pattern blocks; tiles in the Schulhaus corridor.
- **Avoid.** "Is a circle a shape with one corner?" style trick questions; ovals named as circles;
  shapes that need a protractor to tell apart (89° against 90°).

## 8. Ways to explain it

**A. Walk round it.** "Lege den Finger auf eine Ecke. Fahre der Seite entlang. Bei jeder Ecke zählst
du eins. Bist du zurück, hörst du auf."

**B. Turn it in your head.** "Drehe das Bild. Ist es jetzt ein Quadrat? Drehen ändert die Form nicht."

**C. The property check (year 3–4).** "Ein Rechteck hat vier rechte Winkel. Das Quadrat hat vier rechte
Winkel. Also ist jedes Quadrat auch ein Rechteck, ein besonderes: alle Seiten sind gleich lang."

## 9. Vocabulary

| EN | DE | FR | IT | RM *(check all)* |
|---|---|---|---|---|
| shape | Form, Figur | forme, figure | forma, figura | furma, figura |
| corner, vertex | Ecke | sommet | vertice | cantun |
| side | Seite | côté | lato | vart |
| triangle | Dreieck | triangle | triangolo | triangel |
| quadrilateral | Viereck | quadrilatère | quadrilatero | quadrangel |
| square | Quadrat | carré | quadrato | quadrat |
| rectangle | Rechteck | rectangle | rettangolo | rectangel |
| circle | Kreis | cercle | cerchio | rudi |
| pentagon, hexagon | Fünfeck, Sechseck | pentagone, hexagone | pentagono, esagono | tschintgaun, sisaun *(check)* |
| rhombus | Raute (Rhombus) | losange | rombo | romb |
| parallelogram | Parallelogramm | parallélogramme | parallelogramma | parallelogram |
| trapezoid | Trapez | trapèze | trapezio | trapez |
| kite | Drachenviereck | cerf-volant | deltoide (aquilone) | dragun *(check)* |
| right angle | rechter Winkel | angle droit | angolo retto | angel dretg |
| parallel, perpendicular | parallel, senkrecht | parallèle, perpendiculaire | parallelo, perpendicolare | parallel, perpendicular |
| squared paper | Häuschenpapier | papier quadrillé | carta quadrettata | palpiri quadrettà *(check)* |

## 10. Open questions and sources

- Which Trapez definition do Swiss textbooks (Schweizer Zahlenbuch, mathbu.ch, PER "Mathématiques")
  use: exactly one or at least one pair of parallel sides? *(check)* Items avoid asking "is a
  parallelogram a Trapez" until settled.
- Does a circle count as a "Form" in year 1 tasks next to polygons? Assumed yes.
- Is the Drachenviereck basic in year 4 or only in year 5–6? *(check)*
- LP21 steps of MA.2.A.1 and MA.2.B.1 that name triangle, square, rectangle, circle in cycle 1 and the
  quadrilaterals in cycle 2. *(check on lehrplan21.ch)*
- Romansh and some Italian terms need a native speaker.
- Written from general knowledge of mathematics teaching; not reviewed by a teacher.
- **Build notes (2026-12-05).** The Legebild asks for triangles, squares or circles, never rectangles
  (a square would also count under the inclusive definition). Corners are not marked with extra dots at
  levels 1–2 of `geo.shapes.count`: the dot grid shows them, and the worked solution numbers them.
  In "Welche Form bin ich?" the shape with n − 1 corners carries `start-twice` and the one with n / 2
  corners `corners-and-sides`; in the sums, `start-twice` is the total plus the number of shapes (one
  extra corner per shape). Level 3 of `geo.shapes.properties` asks for the most exact name ("Wähle den
  genauesten Namen"), so a square's other names are less exact, not wrong. A concealed `figure` still
  names polygons by their corner count (Fünfeck), so read-aloud gives away counting answers; this
  needs a change in the scene description.

## 11. Where it is used

| Years | Who | Situation | Numbers | Source |
|---|---|---|---|---|
| 1–2 | Everyday: a child on the way to school | Knows the meaning of a road sign by its shape before reading it | triangle: Gefahr; circle: Verbot or Gebot; octagon (8 corners): Stop | Swiss signalisation (SSV) *(check)* |
| 3–4 | Everyday: a family assembling a shelf | Checks that the frame is a rectangle and not a skewed parallelogram before tightening the screws | both diagonals equal, e.g. 100 cm and 100 cm | common knowledge |
| 3–6 | Trade: Plattenlegerin EFZ or Plattenleger EFZ | Lays a bathroom floor with square, rectangular or hexagonal tiles that must fit without gaps | squares 30 × 30 cm; hexagons fit because 3 corners of 120° meet | common knowledge |
| 4–6 | Trade: Schreiner EFZ or Schreinerin EFZ | Checks a cupboard carcass for right angles by measuring the diagonals | 60 × 80 cm, diagonals 100 cm each | common knowledge |

Later mathematics: angles (`geo.angles`), perimeter and area of the named shapes, coordinates.
