---
topic: geo.symmetry
title: Symmetry
title_de: Symmetrie
area: MA.2
years: [2, 5]
lp21: [MA.2.A.2, MA.2.C.2]
skills: [geo.symmetry.axis, geo.symmetry.mirror]
status: draft
---

## 1. The mathematics

- **Reflection (Spiegelung, Achsenspiegelung).** Reflecting in a line s (Spiegelachse) sends each point P
  to the point P' on the other side of s such that the segment PP' is perpendicular to s and s cuts it
  in the middle. Points on the axis stay where they are. On squared paper with a vertical axis at
  x = a: P(x, y) → P'(2a − x, y); same row, same number of squares from the axis.
- **What a reflection keeps.** Lengths, angles, shape and size. What it changes: the sense of turning
  (left and right are swapped; a clockwise walk round the figure becomes anticlockwise). That is why a
  mirrored "R" cannot be moved back onto "R" by sliding or turning in the plane.
- **Axial symmetry (Achsensymmetrie).** A figure is axially symmetric when some line maps it onto
  itself. Folding test: fold along the line and both halves cover each other exactly.
- **Number of axes.** Rectangle (not square) 2, square 4, Raute 2 (its diagonals), isosceles triangle
  1, equilateral triangle 3, regular n-gon n, general parallelogram 0, circle infinitely many.
- **Equal halves are not enough.** A diagonal of a rectangle cuts it into two equal triangles, but it is
  not an axis: folding along it does not make the halves cover each other.
- Point symmetry and rotational symmetry (Punkt-, Drehsymmetrie) are not part of these skills
  *(check whether a year-5 skill is wanted)*.

## 2. Place in the curriculum

- **Before:** naming shapes (`geo.shapes.name`); counting squares on the grid.
- **After:** properties of quadrilaterals by their axes; constructions with the Geodreieck (year 5–6);
  reflections in the coordinate plane (`geo.coord.shapes`); congruence mappings in year 7–8.
- **School year:** folding, ink blots and "is it symmetric" in year 2 (2.5); reflecting on squared paper
  with vertical and horizontal axes in year 3, diagonal axes in year 4 (3.6 and its top levels).
- **LP21:** MA.2.A.2 (folding, drawing), MA.2.C.2 (mapping figures: reflecting). *(check the steps)*
- **Tier:** basic. Diagonal axes and figures that cross the axis are the top levels.

## 3. How understanding develops

1. Sees symmetry in pictures (butterfly, leaf, Swiss flag), checked by folding.
2. Decides whether a drawn line is a mirror axis.
3. Finds all axes of a shape and counts them; learns that diagonals are axes only sometimes.
4. Reflects a point and then a figure in a vertical or horizontal axis on squared paper, counting
   squares to the axis.
5. Reflects in a diagonal axis (45° on the grid), and figures that touch or cross the axis.

**Item families (plan for the generators).** No drawing: the student taps a letter or types a number.

- `geo.symmetry.axis` (2.5): (1) a figure on squared paper with one dash-dot line (`axis`): "Ist die
  Linie eine Spiegelachse?" Ja / Nein; (2) a figure with lines a–d, "Welche Linie ist eine
  Spiegelachse?" (exactly one is); (3) "Wie viele Spiegelachsen hat die Figur?" for rectangle, square,
  Raute, isosceles and equilateral triangle, regular hexagon, parallelogram (0), Swiss cross (4), block
  letters drawn as polygons (A, H, E, N, X); (4) "Welche Figur A–D hat genau 2 Spiegelachsen?".
- `geo.symmetry.mirror` (3.6): (1) vertical axis, point P and candidate points A–D: "Welcher Punkt ist
  das Spiegelbild von P?"; (2) horizontal axis, a polygon and three candidate images A–C drawn on the
  grid; (3) "Wie viele Häuschen ist P' von P entfernt?" (number; P is d squares from the axis, answer
  2d); half a figure given, "Welcher Punkt fehlt, damit die Figur symmetrisch ist?" (letter);
  (4) diagonal axis through grid points, point or triangle, candidates A–D; (5) a figure that crosses
  the axis.

## 4. Models and representations

| Model | Scene | Shows well | Breaks down |
|---|---|---|---|
| Figure on squared paper with dash-dot axis | `figure`, grid `squares`, `axis` | Counting squares to the axis; the rule "same row, same distance" | Only axes along grid lines or diagonals |
| Candidate points labelled A–D | `figure`, `point` with labels | Lets the student "place" the image without drawing | Distractors must sit on plausible wrong positions (section 6) |
| Candidate images A–C | `figure`, several polygons, one tone each | Shape-level errors: translated, wrong axis | Overlapping candidates are unreadable; place them apart |
| Folding and ink blot (Klecksbild) | lesson only, no scene | The meaning of "covers itself" | Not an item form in the app |
| Pocket mirror on the axis | lesson text | Why the image is behind the mirror at the same distance | Needs the real object |
| Dot grid | `figure`, grid `dots` | Diagonal axes are easier to follow on dots | Distances harder to count |

## 5. Strategies and procedures

- **Is it an axis?** Fold in your head: does every corner meet a corner on the other side? Check one
  corner after another: same distance, straight across.
- **Counting axes:** try vertical, horizontal, both diagonals, then lines through corners and through
  midpoints of sides. For a regular shape: as many axes as corners.
- **Reflecting a point:** count the squares from the point to the axis, straight across (perpendicular).
  Count the same number on the other side. For a figure, reflect corner by corner and join.
- **Diagonal axis:** go straight across diagonally (from square corner to square corner), or swap: on a
  45° axis, "right" becomes "up".
- **Check:** the image is a mirror: what was on the left of the figure is now on the right.

## 6. Typical mistakes

| Tag | Example | Thinking behind it | What helps |
|---|---|---|---|
| `geo.symmetry.axis.diagonal-of-rectangle` | Rectangle: 4 axes | The diagonals make two equal halves | Fold along the diagonal: the corners do not meet |
| `geo.symmetry.axis.only-upright` | Square: 2 axes; equilateral triangle on its base: 1 | Looks only for vertical and horizontal lines | Turn the figure; try the diagonals |
| `geo.symmetry.axis.equal-halves` | Parallelogram: chooses the diagonal as axis | Equal area is taken for symmetry | Folding test on one corner |
| `geo.symmetry.mirror.off-by-one` | P 3 squares left of the axis: chooses the point 2 or 4 squares right | Counts the line of the axis as a square, or starts counting at P | Count the jumps between lines, not the lines |
| `geo.symmetry.mirror.translated` | Chooses the shape moved across, not flipped | Copies the figure to the other side | The part nearest the axis stays nearest |
| `geo.symmetry.mirror.wrong-axis` | Vertical axis: chooses the image flipped upside down | Flips in the other direction | Mirror test: the row does not change |
| `geo.symmetry.mirror.diagonal-as-vertical` | 45° axis: chooses the point in the same row | Treats the slanted axis like a vertical one | Go diagonally across, perpendicular to the axis |
| `geo.symmetry.mirror.distance-not-doubled` | P 3 squares from the axis: P' is "3" squares from P | Gives the distance to the axis | Draw P', then count from P |

Rules (vertical axis x = a, point P(x, y) with d = a − x; horizontal axes analogous):

- `geo.symmetry.axis.diagonal-of-rectangle`: rectangle 4, parallelogram 2 (correct + 2 diagonals).
- `geo.symmetry.axis.only-upright`: the number of correct axes that are vertical or horizontal in the
  drawing (so the figure must be drawn with some slanted axis).
- `geo.symmetry.axis.equal-halves`: in "which line" items, a distractor line through the centre that
  halves the area but is no axis (diagonal of a rectangle or parallelogram).
- `geo.symmetry.mirror.off-by-one`: (2a − x ± 1, y), both offered when on the grid.
- `geo.symmetry.mirror.translated`: the figure moved by 2·(a − c) where c is the x of its centre,
  not flipped. Only for figures that are not themselves symmetric about a vertical line.
- `geo.symmetry.mirror.wrong-axis`: the figure reflected in the horizontal line through its centre and
  then moved like the translated one (it lands on the correct side, upside down).
- `geo.symmetry.mirror.diagonal-as-vertical`: axis y = x + c: (2(y − c) − x, y).
- `geo.symmetry.mirror.distance-not-doubled`: d instead of 2d.

## 7. Good problems

- **Grid.** 12 × 10 at most. Points at least 1 square from the axis (level 1: 2–5 squares). Candidates
  never closer than 1 square to each other.
- **Distractors in point items:** one off-by-one, one in the wrong row or column (wrong axis), one
  correct-looking on the same side as P. For diagonal axes include `diagonal-as-vertical`.
- **Figures.** Triangles, L-shapes, flags, arrows, houses; non-symmetric themselves, so a translation and
  a reflection differ. Five to six corners at most.
- **Counting axes.** Use figures where the answer is 0, 1, 2, 3, 4 or 6 in mixed order; draw half of
  the regular shapes turned so not all axes are upright. Avoid the circle in number items (no number to
  type); ask it as a choice: "unendlich viele".
- **Year 2 texts** (axis skill at 2.5) follow docs/authoring/young-learners.md: "Falte im Kopf." "Passen
  die Ecken aufeinander?" No "senkrecht", no "Spiegelbild" in the first hints.
- **Contexts.** Swiss flag and coats of arms (Kantonswappen: Uri is not symmetric, Solothurn is),
  Scherenschnitt from the Pays-d'Enhaut and Appenzell, butterflies, leaves, road markings, letters.

## 8. Ways to explain it

**A. Fold it.** "Stell dir vor, du faltest das Blatt an der Linie. Liegen beide Hälften genau
aufeinander, ist die Linie eine Spiegelachse."

**B. The mirror.** "Stell einen Spiegel auf die Achse. Das Bild ist gleich weit hinter dem Spiegel wie
der Punkt davor. Darum zählst du die Häuschen bis zur Achse und gleich viele dahinter."

**C. Corner by corner.** "Spiegle zuerst jede Ecke, dann verbinde die Bildpunkte in der gleichen
Reihenfolge. A wird A', B wird B'." For year 3–4 and diagonal axes.

## 9. Vocabulary

| EN | DE | FR | IT | RM *(check all)* |
|---|---|---|---|---|
| symmetry | Symmetrie | symétrie | simmetria | simetria |
| symmetric | symmetrisch | symétrique | simmetrico | simetric |
| mirror axis, line of symmetry | Spiegelachse, Symmetrieachse | axe de symétrie | asse di simmetria | axa da simetria |
| to reflect | spiegeln | faire la symétrie, réfléchir *(check)* | ribaltare, fare il simmetrico *(check)* | spievlar |
| mirror image | Spiegelbild, Bildpunkt | image, symétrique | immagine simmetrica | maletg spievlà |
| to fold | falten | plier | piegare | ballar *(check)* |
| grid square | Häuschen | carreau | quadretto | quadrat *(check)* |
| distance | Abstand | distance | distanza | distanza |
| point | Punkt | point | punto | punct |

## 10. Open questions and sources

- Is reflecting in a diagonal axis basic in year 4 or extended? *(check)*
- Point symmetry and rotational symmetry: no skill yet. Should `geo.symmetry` gain a year-5 skill (the
  topic runs to year 5)? *(check)*
- French verb used in Romandie classrooms for "spiegeln" (faire une symétrie axiale, construire le
  symétrique) and Italian in Ticino (simmetria assiale, ribaltamento). *(check)*
- LP21 MA.2.A.2 and MA.2.C.2 as the codes for folding and reflecting. *(check on lehrplan21.ch)*
- Canton coats of arms named in section 7 are from memory. *(check)*
- Written from general knowledge of mathematics teaching; not reviewed by a teacher.
- **Build notes (first build).** Candidate images A–C are shown as three pictures (each with the axis,
  the original and one candidate), since the candidates would overlap in one picture. The diagonal axis
  is asked with points only (no triangle). In "is it an axis?" items, answering "no" for a slanted real
  axis carries `only-upright`, and "yes" for a centre line that halves the area carries `equal-halves`.
  Diagonal reflection is kept basic (level 5 of the mirror skill) until the open question above is settled.

## 11. Where it is used

| Years | Who | Situation | Numbers | Source |
|---|---|---|---|---|
| 2–4 | Everyday: a child making a Scherenschnitt or a paper star for the window | Folds the paper once or twice and cuts, so the pattern appears 2 or 4 times | 1 fold: 1 axis; 2 folds: 2 axes | common knowledge |
| 3–5 | Trade: Bekleidungsgestalterin EFZ or Bekleidungsgestalter EFZ | Lays the back pattern piece on the fold of the fabric (Stoffbruch) and cuts one symmetric piece | half pattern 25 cm wide gives a back 50 cm wide | common knowledge |
| 4–6 | Trade: Polygrafin EFZ or Polygraf EFZ | Checks a logo or an invitation layout for its symmetry axis before printing | margins 15 mm left and right of the axis | common knowledge *(check)* |
| 5–6 | Trade: Fahrzeugschlosser EFZ or Carrosseriespenglerin EFZ | Straightens a car body after a crash by measuring points on both sides of the middle axis | left and right points 72 cm from the axis | common knowledge *(check with the trade)* |

Later mathematics: congruence mappings, the perpendicular bisector (Mittelsenkrechte) in constructions,
symmetric graphs of functions.
