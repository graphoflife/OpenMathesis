---
topic: geo.pythagoras
title: Pythagoras' theorem
title_de: Satz des Pythagoras
area: MA.2
years: [8, 9]
lp21: [MA.2.A.3, MA.2.B.2]
skills: [geo.pyth.hyp, geo.pyth.leg, geo.pyth.apply]
status: draft
---

## 1. The mathematics

In a right-angled triangle (rechtwinkliges Dreieck) the side opposite the right angle is the hypotenuse
(Hypotenuse) c, the longest side; the two sides at the right angle are the legs (Katheten) a and b.

- **The theorem.** a² + b² = c². In words: the squares on the two legs together have the same area as
  the square on the hypotenuse.
- **Why (one proof a student can follow).** Put four copies of the triangle into a square of side
  a + b, with their hypotenuses forming a tilted square inside: the hole has area c². Rearrange the same
  four triangles into two rectangles a × b in the corners: the two holes are the squares a² and b². The
  big square and the four triangles are the same in both pictures, so the holes are equal.
- **Hypotenuse:** c = √(a² + b²). **Leg:** a = √(c² − b²). The root of a sum is not the sum of the
  roots: √(9 + 16) = 5, not 3 + 4.
- **Converse (Umkehrung).** If a² + b² = c² for the sides of a triangle, the angle opposite c is a right
  angle. 3, 4, 5 knotted on a rope gives a right angle (the rope stretchers' trick).
- **Pythagorean triples.** Whole-number solutions: 3-4-5, 5-12-13, 8-15-17, 7-24-25, 20-21-29 and their
  multiples (6-8-10, 9-12-15, 0.6-0.8-1). They make items exact.
- **Uses inside mathematics.** Diagonal of a rectangle √(l² + w²), of a square a√2; height of an
  isosceles triangle √(s² − (g/2)²); distance of two points √(Δx² + Δy²); space diagonal of a cuboid
  √(a² + b² + c²) (extended).

## 2. Place in the curriculum

- **Before:** squares and square roots (`root.square`, `pow.eval`); angle sum and right angles
  (`geo.angle.triangle`); area of squares and triangles; four quadrants (`geo.coord.read4`) for
  distances.
- **After:** trigonometry (upper secondary); distance formula and circles in coordinates; space
  diagonals; the cone's slant height; similarity proofs (Höhensatz, Kathetensatz, extended).
- **School year:** 8 (curriculum notes), applications into 9. *(check)*
- **LP21:** MA.2.A.3 (calculating lengths) and MA.2.B.2 (exploring and justifying the theorem)
  *(check the codes and whether the theorem is Grundanspruch or Erweiterung)*.
- **Tier:** hypotenuse and leg basic; space diagonal and Höhensatz extended.

## 3. How understanding develops

1. Squares on the sides of a right triangle on squared paper: count, see a² + b² = c².
2. Find which side is the hypotenuse, in any position of the triangle (not always lying on a leg).
3. Hypotenuse with triples.
4. Leg with triples.
5. Triangles labelled with other letters (r, s, t or e, f, g) and turned; the student names the
   hypotenuse first.
6. Applications: rectangle diagonal, ladder at a wall, distance in the plane, height of an isosceles
   triangle; converse as a yes/no question.
7. Extended: results that are not whole, rounded to one decimal; space diagonal.

Stages 1–3 belong to `geo.pyth.hyp`, 4–5 to `geo.pyth.leg`, 6–7 to `geo.pyth.apply`.

**Item families (planned).** Answers are `number` with the unit next to the box, unless named. The
picture is a `figure` with a right triangle (right-angle mark, `sideLabels` with lengths and "?").

- `geo.pyth.hyp`: (1) legs from a triple (3-4, 6-8, 5-12), c asked; (2) `choice`: "Which side is the
  hypotenuse?" with the triangle turned, labels a, b, c in unusual places; (3) decimal or scaled triples
  (0.9-1.2, 15-20, 10-24); (4) "c² = ?" without the root, for non-triples (a = 4, b = 7: 65).
- `geo.pyth.leg`: (1) c and one leg from a triple, the other leg asked; (2) the same with the triangle
  turned and letters r, s, t; (3) scaled triples (c = 26, b = 10).
- `geo.pyth.apply`: (1) diagonal of a rectangle (`figure`, 6 × 8, 9 × 12, 5 × 12); (2) ladder: length
  and distance from the wall, height asked; (3) distance of two labelled points in a `plane` with
  Δx, Δy from a triple, also across quadrants; (4) height of an isosceles triangle with base 10, 16, 24
  and legs 13, 17, 13; (5) `choice` yes/no: "Is the triangle with sides 9, 12, 15 right-angled?";
  (6) extended: space diagonal of a cuboid (`solid`, 2-3-6 → 7, 1-4-8 → 9).

**Roots and rounding.** No calculator items yet (PLAN.md decision log, phase 4): all main items use
triples so every root is exact. Non-triples appear only as "c² = ?" (a `number`), or as a `choice`:
"Between which whole numbers does c lie?" (`root.estimate`). With a calculator or a tolerance answer
later, an extended level can ask "auf eine Dezimale gerundet" (`number` with `places: 1`).

## 4. Models and representations

| Model | Scene | Shows well | Breaks down |
|---|---|---|---|
| Squares drawn on the three sides, on squared paper | `figure` with grid and polygons | The theorem as a statement about areas | Only small whole sides; tilted squares hard to count |
| Four triangles in a square of side a + b, two arrangements | `figure` (polygons) | Why it is true | Two pictures needed side by side |
| Right triangle with labels and right-angle mark | `figure` | Which side is which | Students rely on the position (hypotenuse "at the top") |
| Points in a coordinate plane with the step triangle | `plane` (points, segments) | Distance as a hypotenuse of Δx and Δy | Needs `geo.coord.read4` |
| Cuboid with its space diagonal | `solid` (cuboid) | Pythagoras twice | Depth is hard to see *(check: diagonal not drawable yet)* |
| Rope with 12 knots | text | The converse; Egyptian rope stretchers | — |

## 5. Strategies and procedures

- **Step 1 always: find the hypotenuse.** It is opposite the right-angle mark, and the longest side.
- **Then:** looking for the hypotenuse → add the squares, then take the root. Looking for a leg →
  subtract the squares (big minus small), then take the root.
- **Recognise triples** before computing: 15, 20 → 3-4-5 times 5 → 25.
- **Size check:** the hypotenuse is longer than each leg and shorter than their sum; a leg is shorter
  than the hypotenuse.

## 6. Typical mistakes

| Tag | Example | Thinking behind it | What helps |
|---|---|---|---|
| `geo.pyth.hyp.no-root` | a = 3, b = 4 → c = 25 | Stops at c² | Size check: c is shorter than a + b = 7 |
| `geo.pyth.hyp.added` | a = 3, b = 4 → c = 7 | Adds the sides (or takes the root of each square) | A triangle with 3, 4, 7 is flat; size check |
| `geo.pyth.hyp.doubled` | a = 3, b = 4 → c = 14 | Reads a² as 2 · a: 6 + 8 | 3² = 3 · 3; the squares on the sides |
| `geo.pyth.leg.added` | c = 13, b = 5 → a = 13.9 | Adds the squares even though a leg is asked | Find the hypotenuse first; a leg is shorter than c |
| `geo.pyth.leg.no-root` | c = 13, b = 5 → a = 144 | Stops at a² | Size check |
| `geo.pyth.leg.subtracted` | c = 13, b = 5 → a = 8 | Subtracts the sides | 5, 8, 13 would be flat |
| `geo.pyth.hyp.position` | c drawn on the left → c computed from c and a leg | Takes the side labelled c or lying at the top as hypotenuse, wherever the right angle is | Find the right-angle mark; the hypotenuse is opposite |
| `geo.pyth.apply.taxicab` | (1\|2) to (4\|6): distance 7 | Walks along the grid: Δx + Δy | Draw the straight line; it is the hypotenuse |
| `geo.pyth.apply.full-base` | isosceles 13, 13, base 10: h = 8.3 | Uses the whole base instead of half | The height cuts the base in two halves |

Rules (legs a, b, hypotenuse c, all from a scaled triple; R(x) = x rounded to one decimal):

- `hyp.no-root`: a² + b². `hyp.added`: a + b. `hyp.doubled`: 2a + 2b.
- `leg.added`: R(√(c² + b²)), the value a student types after a calculator. `leg.no-root`: c² − b².
  `leg.subtracted`: c − b.
- `hyp.position`: turned items only, where the side labelled c (or lying at the top) is a leg x: the
  value computed as if that side were the hypotenuse, R(√(c'² − y²)) with y the other given side,
  only when c' > y.
- `apply.taxicab`: |Δx| + |Δy|. `apply.full-base`: R(√(s² − g²)), only when s > g; otherwise dropped.
- A bug whose value equals the correct answer or an earlier bug is dropped.

## 7. Good problems

- **Numbers.** Triples 3-4-5, 5-12-13, 8-15-17, 7-24-25, 20-21-29, multiplied by 1–10 or by 0.1, 0.2,
  0.5. Legs up to 100.
- **Avoid.** Always 3-4-5 (students learn the answer, not the theorem); the hypotenuse always at the
  bottom or labelled c; triangles that are not right-angled in hypotenuse items; isosceles right
  triangles before roots can be left unrounded (a√2).
- **Surface forms.** Picture; bare ("a = 9 cm, b = 12 cm, c = ?"); turned triangle with other letters;
  word problem; plane; yes/no converse.
- **Contexts.** Ladder of the fire brigade (Feuerwehr), diagonal of a TV screen (in cm, not inches),
  shortcut across a football pitch or a field, kite string, roof rafter, wheelchair ramp, a tent.

## 8. Ways to explain it

**A. Squares.** "Draw a square on each side of the right triangle. Count: 9 small squares and 16 small
squares together are exactly the 25 squares on the longest side. That is the whole theorem:
a² + b² = c²."

**B. The puzzle.** Two big squares of side a + b, each with four equal triangles inside. "Left, the hole
is one tilted square, c². Right, the holes are a² and b². Same square, same triangles, so the holes are
equal."

**C. Recipe with a check.** "Find the right angle. The side opposite is c. Looking for c: add the
squares, take the root. Looking for a leg: subtract, take the root. Check: c is the longest side."

## 9. Vocabulary

| EN | DE | FR | IT | RM *(check all)* |
|---|---|---|---|---|
| right-angled triangle | rechtwinkliges Dreieck | triangle rectangle | triangolo rettangolo | triangel cun angel dretg |
| hypotenuse | Hypotenuse | hypoténuse | ipotenusa | ipotenusa |
| leg | Kathete | cathète (côté de l’angle droit) | cateto | catheta |
| right angle | rechter Winkel | angle droit | angolo retto | angel dretg |
| square (number) | Quadrat(zahl) | carré | quadrato | quadrat |
| square root | Quadratwurzel | racine carrée | radice quadrata | ragisch quadrata |
| converse | Umkehrung | réciproque | inverso (teorema inverso) | inversiun |
| diagonal | Diagonale | diagonale | diagonale | diagonala |
| Pythagorean triple | pythagoreisches Zahlentripel | triplet pythagoricien | terna pitagorica | triplet da Pitagoras |

## 10. Open questions and sources

- Is Pythagoras Grundanspruch for all students in LP21 cycle 3, or Erweiterung? *(check)*
- Bug values for roots that are not whole: the checker compares exact numbers; the rule above rounds
  to one decimal, so "13.9" matches but "13.93" does not. A tolerance answer would fix this.
- `geo.pyth.apply` lists `geo.coord.read4` (7.1) as prerequisite, which fits the distance items; the
  rectangle diagonal items could also run without it.
- The space diagonal needs a drawn diagonal in the `solid` scene *(check)*.
- Codes MA.2.A.3 and MA.2.B.2 *(check on lehrplan21.ch)*. Not yet reviewed by a teacher.
- Build notes (first build): `hyp.position` is tagged by the letters only (the alphabetically last
  letter of the set on a leg), not by "lying at the top"; in "which side?" items it is the choice of
  that letter. The "c² = ?" items carry `hyp.doubled` only. The converse items carry no tag (the
  note has none). "Between which whole numbers does c lie?" is not built (it belongs to
  `root.estimate`). The cuboid's space diagonal is described in the prompt, not drawn (the `solid`
  scene has no diagonal).

## 11. Where it is used

| Years | Who | Situation | Numbers | Source |
|---|---|---|---|---|
| 8–9 | Everyday: a family buying a TV | Is a screen 120 cm wide and 67.5 cm high a 55-inch screen (about 140 cm diagonal)? | √(120² + 67.5²) ≈ 137.7 cm | common knowledge |
| 8–9 | Everyday: a student crossing a field | How much shorter is the diagonal than walking along two sides of a 60 m × 80 m field? | 100 m instead of 140 m | common knowledge |
| 8–9 | Trade: Zimmerin EFZ or Zimmermann EFZ | Length of a rafter for a roof with run 4 m and rise 3 m | 5 m plus overhang | common knowledge |
| 8–9 | Trade: Maurer EFZ | Checks a right angle on the building site with the 3-4-5 rule | 3 m, 4 m, the diagonal must be 5 m | common knowledge |
| 8–9 | Profession: firefighter (Feuerwehr, militia) | How high does a 12 m ladder reach when its foot stands 3 m from the wall? | √(144 − 9) ≈ 11.6 m | common knowledge |
