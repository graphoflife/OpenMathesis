---
topic: vec.basics
title: Vectors
title_de: Vektoren
area: MA.3
years: [11, 12]
lp21: []
skills: [vec.coords, vec.length, vec.dot, vec.cross]
status: draft
---

## 1. The mathematics

- **Vector (Vektor).** An arrow class: all arrows with the same length and direction. In coordinates a
  column of numbers, a = (a₁, a₂) in the plane or (a₁, a₂, a₃) in space. The **position vector**
  (Ortsvektor) of a point P is the vector from the origin O to P; its components are the coordinates of P.
- **Vector from A to B (`vec.coords`).** AB = B − A (end minus start): A(1|2), B(4|6) → AB = (3, 4).
  BA = −AB = (−3, −4). Check: A + AB = B.
- **Sum, difference, scalar multiple.** Componentwise: (3, 1) + (−2, 4) = (1, 5); (3, 1) − (−2, 4) =
  (5, −3); 3·(2, −1) = (6, −3). A negative factor reverses the direction. Geometrically: tip to tail
  (sum), the arrow from the tip of b to the tip of a (difference a − b).
- **Midpoint.** M of AB has position vector (A + B)/2: A(1|2), B(4|6) → M(2.5|4). Equivalently
  M = A + ½·AB.
- **Fourth vertex of a parallelogram.** In ABCD the opposite sides are equal: AB = DC, so D = A + C − B
  (D = A + BC). A(0|0), B(4|1), C(5|4) → D(1|3). Which vertex is missing decides the formula; the
  diagonals share the midpoint, which is a check: (A + C)/2 = (B + D)/2.
- **Collinear (kollinear), parallel.** a and b are parallel iff b = k·a for one number k ≠ 0
  (k < 0: opposite direction). Three points A, B, C lie on one line iff AB and AC are parallel.
  (2, 3, 4) and (6, 9, 12): k = 3. (2, 3) and (6, 10): no k fits both components, so not parallel.
- **Length (Betrag, Norm) (`vec.length`).** |a| = √(a₁² + a₂²) in the plane, √(a₁² + a₂² + a₃²) in
  space: Pythagoras, in space applied twice. |(3, 4)| = 5; |(2, 3, 6)| = 7.
  - **Distance** of two points: d(A, B) = |AB| = |B − A|. A(1|2), B(4|6): d = 5.
  - **Unit vector** (Einheitsvektor): a/|a| has length 1 and the direction of a. (3, 4)/5 = (0.6, 0.8).
    The vector of length L in the direction of a is (L/|a|)·a.
- **Dot product (Skalarprodukt) (`vec.dot`).** a·b = a₁b₁ + a₂b₂ (+ a₃b₃), a number, not a vector. Also
  a·b = |a|·|b|·cos φ, φ the angle between the arrows when both start at one point (0° ≤ φ ≤ 180°).
  Why the two agree: the cosine rule on the triangle with sides a, b, a − b gives
  |a − b|² = |a|² + |b|² − 2|a||b|cos φ, and the left side expands to |a|² + |b|² − 2 a·b.
  - **Angle:** cos φ = a·b / (|a||b|). a = (3, 4), b = (4, 3): a·b = 24, cos φ = 24/25, φ ≈ 16.26°.
  - **Orthogonal (orthogonal, senkrecht):** a ⊥ b ⟺ a·b = 0 (cos 90° = 0). In the plane, (a₁, a₂) ⊥
    (−a₂, a₁).
  - **Parameter:** a = (t, 3), b = (4, −2): a·b = 4t − 6 = 0 → t = 1.5.
  - Sign of a·b: positive for an acute angle, negative for an obtuse angle.
  - Angles in a triangle ABC at B: use the vectors BA and BC (both starting at B).
- **Cross product (Vektorprodukt, Kreuzprodukt) (`vec.cross`, extended).** Only in space. a × b =
  (a₂b₃ − a₃b₂, a₃b₁ − a₁b₃, a₁b₂ − a₂b₁). a = (1, 2, 3), b = (4, 5, 6) → (−3, 6, −3). It is
  orthogonal to a and to b (check with the dot product: −3 + 12 − 9 = 0), and |a × b| = |a||b| sin φ.
  - b × a = −(a × b); a × a = 0; a × b = 0 ⟺ a, b parallel (or one is 0).
  - **Area:** the parallelogram spanned by a and b has area |a × b|; the triangle has ½|a × b|.
    In the plane: |a₁b₂ − a₂b₁| (and half of it for the triangle).
  - **Normal vector** (Normalenvektor) of a plane through A, B, C: n = AB × AC. Any non-zero multiple
    of n is a normal vector too.

## 2. Place in the curriculum

- **RLP 2024 Grundlagenfach:** Teilgebiet 3.3 Vektorgeometrie: properties of vectors, graphical and
  computational use (BfKA); geometric computation; lines, planes and their positions follow in
  `vec.lines`. The cross product is not named explicitly; many schools teach it *(check)*, hence
  extended.
- **Before:** `geo.coord.read4` (points and coordinates), `geo.pyth.apply` (length),
  `trig.cosine-rule` (angle, and the proof of the dot-product formula); an inverse cosine on the
  calculator (arccos) *(check that this is covered by the trig skills)*.
- **After:** `vec.line`, `vec.line.position`, `vec.plane` (normal vector, coordinate form),
  `vec.plane.intersect` (distances); physics (work, torque); linear algebra at university (dot product,
  determinants, vector spaces).
- **Years and tiers (curriculum.ts):** `vec.coords` 11.8 basic, `vec.length` 12.0 basic, `vec.dot` 12.2
  basic, `vec.cross` 12.4 extended. Prerequisites as listed fit; `vec.dot` needs `vec.length` (angle
  needs both lengths) and `vec.cross` needs `vec.dot` (check by orthogonality).
- **Remarks:** the topic row says years [12, 12] but `vec.coords` starts at 11.8; front matter here
  uses [11, 12]. Whether schools start vectors in the plane in year 11 and in space in year 12 is
  open (section 10).

## 3. How understanding develops

`vec.coords`: (1) read a vector as a displacement and as the difference of two points in the plane
(AB = B − A); (2) add, subtract, multiply by a number, componentwise; (3) in space; (4) midpoint; (5)
fourth vertex of a parallelogram (which corner is missing); (6) collinearity: a factor k, or a missing
coordinate so that three points are collinear.

`vec.length`: (1) length of a vector in the plane with Pythagorean triples; (2) in space (2-3-6, 1-2-2);
(3) distance of two points (first AB, then the length); (4) vector of given length in a given direction
(unit vector as the special case); (5) a point on an axis at a given distance, or a triangle's side
lengths (choice or number).

`vec.dot`: (1) the product from components; (2) the angle between two vectors (calculator); (3) is
a ⊥ b? decided by the product; (4) a parameter so that two vectors are orthogonal; (5) an angle in a
triangle (vectors from the vertex); a vector orthogonal to a given one in the plane.

`vec.cross`: (1) the cross product from components; (2) check by the dot product; (3) area of a
parallelogram and a triangle from points; (4) a normal vector of a plane through three points.

The conceptual steps: that the dot product is a number (not a vector) with a geometric meaning, and
that the cross product exists only in space and depends on the order.

## 4. Models and representations

| Model | Scene | Shows well | Breaks down |
|---|---|---|---|
| Arrow in a coordinate grid | none (grid drawing, text only) | AB as steps right and up; tip to tail | 3D hides depth; the app shows no plot to read from |
| Column vector, written out | text and LaTeX pmatrix | Componentwise rules | Does not show direction |
| Displacement on a map (walk 3 east, 4 north) | none | Length 5 via Pythagoras, direction as a ratio | Only the plane |
| Parallelogram and diagonals | none | Fourth vertex, midpoint of the diagonals, area | Hard to see in space |
| Shadow of a on b | none | Dot product as length times projected length; sign for obtuse angles | The cos formula becomes secondary |
| Right-hand rule, normal on a sheet | none | Direction of a × b, order matters | Hand model is physical, not computational |
| Box with diagonals (cuboid) | none | Space length as two Pythagoras steps | Needs a good drawing |

## 5. Strategies and procedures

- **Vector between points:** always end minus start; check A + AB = B.
- **Midpoint:** add the coordinates, halve. **Fourth vertex:** write the equal-vectors equation (AB = DC),
  solve for the missing point; check with the diagonals' midpoint.
- **Collinear:** compute the factor k from one non-zero component, then test it on the others. For a
  missing coordinate: k from the known pair, then multiply.
- **Length:** square components, add, root. Look for Pythagorean triples to check.
- **Angle:** dot product, both lengths, cos φ, arccos. Check the sign: negative product, obtuse angle.
- **Orthogonal parameter:** write a·b = 0 as a linear equation in the parameter and solve it. (Parallel
  would need proportional components, a different condition.)
- **Cross product:** write the three components as a cyclic pattern (2·3 − 3·2, then 3·1 − 1·3, then
  1·2 − 2·1) or with the "cover a row" scheme; then check with two dot products.
- **Area of a triangle in space:** AB × AC, its length, halve.

## 6. Typical mistakes

| Tag | Example | Thinking behind it | What helps |
|---|---|---|---|
| `vec.coords.ab-reversed` | A(1\|2), B(4\|6): AB = (−3, −4) | Start minus end, "A first" | Check A + AB = B |
| `vec.coords.midpoint-no-half` | A(1\|2), B(4\|6): M = (5, 8) | Adds the points, forgets to halve | M lies between A and B |
| `vec.coords.midpoint-vector` | M = (3, 4) = AB, or (1.5, 2) = AB/2 | Takes half of the vector, not of the position vector | Add to A: A + ½AB |
| `vec.coords.fourth-vertex-wrong-pair` | A(0\|0), B(4\|1), C(5\|4), D of ABCD: (9, 5) | Uses B + C − A (the vertex opposite A) | AB = DC, solve for D |
| `vec.coords.minus-sign-lost` | (3, 1) − (−2, 4) = (1, −3) | Subtracts the absolute values | −(−2) = +2 |
| `vec.coords.scalar-one-component` | 3·(2, −1) = (6, −1) | Multiplies the first component only | All components |
| `vec.coords.collinear-additive` | (2, 3, s) ∥ (6, 9, 12): s = 8 | Adds the same difference 4 instead of multiplying by 3 | Same factor k in each component |
| `vec.length.no-root` | \|(3, 4)\| = 25 | Stops after the sum of squares | Length 5, not area-like 25 |
| `vec.length.sum-components` | \|(3, 4)\| = 7 | Adds the components | Path along the sides vs the arrow |
| `vec.length.points-added` | d(A(1\|2), B(4\|6)) = √(25 + 64) = √89 | Uses A + B instead of B − A | Differences of coordinates |
| `vec.length.unit-by-square` | (3, 4)/25 = (0.12, 0.16) as unit vector | Divides by \|a\|², not \|a\| | Length of the result must be 1 |
| `vec.length.root-per-component` | \|(3, 4)\| = 3 + 4 = 7 via √9 + √16 | Roots each square | √(9 + 16) is not √9 + √16 |
| `vec.dot.sign-lost` | (2, −3)·(−1, −4) = 14 instead of 10 | Drops minus signs of a product | (−3)(−4) = +12, 2·(−1) = −2 |
| `vec.dot.vector-result` | answers with a vector instead of a number | Multiplies componentwise and keeps both | The dot product is one number |
| `vec.dot.angle-sin` | angle from arcsin instead of arccos: 90° − φ | Mixes up the function | cos φ = a·b/(\|a\|\|b\|) |
| `vec.dot.angle-vertex-direction` | angle at B in ABC taken from AB and BC: 180° − β | Arrows not starting at one point | Both from B: BA and BC |
| `vec.dot.param-sign` | (t, 3) ⊥ (4, −2): t = −1.5 | 4t + 6 = 0, sign of the product lost | 3·(−2) = −6 |
| `vec.dot.param-parallel` | (t, 3) ⊥ (4, −2): t = −6 | Sets components proportional (the parallel condition) | Orthogonal means product 0 |
| `vec.cross.middle-sign` | (1, 2, 3) × (4, 5, 6) = (−3, −6, −3) | Middle component in pattern order (a₁b₃ − a₃b₁) | Cyclic: a₃b₁ − a₁b₃ |
| `vec.cross.order-swapped` | (3, −6, 3) | Computes b × a | a × b = −(b × a); order as asked |
| `vec.cross.componentwise` | (4, 10, 18) | Multiplies component by component | Check: result must be ⊥ to both |
| `vec.cross.triangle-no-half` | Triangle area = \|AB × AC\| | Gives the parallelogram | Triangle is half |
| `vec.cross.area-product-of-lengths` | Area = \|a\|·\|b\| = √1078 ≈ 32.83 | Forgets sin φ (treats as rectangle) | Slanted sides: smaller than the rectangle |

Rules for `bugs` (give a bug only if it differs from the correct answer and from an earlier bug; every
answer has the same form as the correct one):
- `vec.coords.ab-reversed`: AB → A − B (vector answer); also for sum chains only when A − B is asked.
- `vec.coords.midpoint-no-half`: (A + B) (a point or a vector answer).
- `vec.coords.midpoint-vector`: the first form AB/2 (when the task asks M as a point). One form per item.
- `vec.coords.fourth-vertex-wrong-pair`: for D in ABCD → B + C − A (not A + C − B).
- `vec.coords.minus-sign-lost`: a − b with a negative component of b → a₁ − |b₁| per such component.
- `vec.coords.scalar-one-component`: k·a → (k·a₁, a₂, a₃).
- `vec.coords.collinear-additive`: missing coordinate s of (a₁, a₂, s) ∥ (b₁, b₂, b₃): s = b₃ − (b₁ − a₁).
- `vec.length.no-root`: a₁² + a₂² (+ a₃²). `vec.length.sum-components`: |a₁| + |a₂| (+ |a₃|).
- `vec.length.points-added`: √((A₁ + B₁)² + …).
- `vec.length.unit-by-square`: a/|a|² (decimal answer, only when the result terminates).
- `vec.length.root-per-component`: |a₁| + |a₂| (the same number as `sum-components` unless
  components are negative; use one tag per item).
- `vec.dot.sign-lost`: sum of |aᵢbᵢ|, only when at least one product is negative.
- `vec.dot.angle-sin`: 90° − φ (φ acute) or φ − 90° (φ obtuse); round like the correct answer.
- `vec.dot.angle-vertex-direction`: 180° − β, in triangle items with a non-right angle.
- `vec.dot.param-sign`: equation with the sign of one product flipped. `vec.dot.param-parallel`: t from
  t/b₁ = a₂/b₂ (only when t sits in the first component).
- `vec.cross.middle-sign`: (c₁, −c₂, c₃) with c = a × b, c₂ ≠ 0. `vec.cross.order-swapped`: −c.
  `vec.cross.componentwise`: (a₁b₁, a₂b₂, a₃b₃).
- `vec.cross.triangle-no-half`: |a × b| for a triangle. `vec.cross.area-product-of-lengths`: |a||b| (use
  the term answer, e.g. sqrt(1078)).

## 7. Good problems

Answers use the column-vector input (2 or 3 stacked boxes, exact numbers) for every vector, a point
(x\|y) for points, a number or sqrt term for lengths and areas, a number with tolerance for angles.

**`vec.coords`**
| L | Family | Example | Ranges | Answer |
|---|---|---|---|---|
| 1 | vector between two points (plane) | A(1\|2), B(4\|6) → AB | coordinates −9..9 | column vector (2) |
| 2 | sum, difference, multiple | 2a − b, a = (3, 1), b = (−2, 4) | factors −4..4 | column vector (2) |
| 3 | in space | A(1\|0\|2), B(3\|−1\|5) → AB; a + b | coordinates −9..9 | column vector (3) |
| 4 | midpoint, point from midpoint and one end | M of AB; B from A and M | coordinates even sums for whole results | point or column vector |
| 5 | fourth vertex of a parallelogram | A, B, C → D of ABCD | whole coordinates | point (2 or 3) |
| 6 | collinearity | find s so that A, B, C are collinear; is C on AB? | k whole or 1/2, 2, 3 | number, choice (yes / no) |

**`vec.length`**
| L | Family | Example | Ranges | Answer |
|---|---|---|---|---|
| 1 | length, plane | \|(3, 4)\|, \|(5, −12)\|, \|(6, 8)\| | Pythagorean triples | number |
| 2 | length, space | \|(2, 3, 6)\|, \|(1, 2, 2)\|, \|(4, 4, 7)\| | quadruples (1-2-2, 2-3-6, 4-4-7, 2-10-11, 6-6-7) | number |
| 3 | distance of two points | A(1\|2), B(4\|6); A, B in space | differences from a triple or quadruple | number |
| 4 | vector of given length in the direction of a | length 10, parallel to (3, 4) → (6, 8) | \|a\| divides L, so whole results | column vector |
| 5 | non-nice length, exact term | \|(1, 2, 3)\| = √14 | any small whole components | term (sqrt) or number to 2 dp |

**`vec.dot`**
| L | Family | Example | Ranges | Answer |
|---|---|---|---|---|
| 1 | a·b from components | (2, −3)·(−1, 4) = −14 | components −6..6, plane, then space | number |
| 2 | angle between two vectors | (3, 4), (4, 3) → 16.26° | angle to 1 dp, tolerance 0.1 | number |
| 3 | orthogonal? | (2, 3, −1)·(1, −1, −1) = 0 | zero or non-zero product | choice |
| 4 | parameter for orthogonality | (t, 3) ⊥ (4, −2): t = 1.5; in space: (2, t, 1)·(3, 1, −t) = 0 | linear in t, whole or .5 results | number |
| 5 | angle in a triangle ABC at B | A, B, C given in space | whole coordinates | number (degrees) |

**`vec.cross`** (extended)
| L | Family | Example | Ranges | Answer |
|---|---|---|---|---|
| 1 | a × b | (1, 2, 3) × (4, 5, 6) = (−3, 6, −3) | components −5..5 | column vector (3) |
| 2 | area of a parallelogram | spanned by a, b: \|a × b\| | cross product from a list with nice length (e.g. (2, 3, 6) → 7) | number or sqrt term |
| 3 | area of a triangle from three points | A, B, C in space → ½\|AB × AC\| | whole coordinates | number or sqrt term |
| 4 | a normal vector | normal of the plane through A, B, C as AB × AC | whole coordinates | column vector |

- **Does not fit the answer kinds:** "find any normal vector" or "any vector orthogonal to a": there are
  infinitely many and the column-vector check is exact. Ask instead for AB × AC (a fixed order), or fix
  the scale ("with first component 1" only when it comes out whole). "Find a vector orthogonal to a
  with length L" has two answers (±); fix the sign ("pointing up"/first component positive) or avoid.
  Unit vectors in space mostly have non-terminating decimals; use the "given length in the direction of
  a" family (L4 of `vec.length`). "Is the triangle right-angled? Which angle?" as a choice with the
  vertex named. "Sketch the sum" and "draw the arrow" cannot be asked. No vector-valued proofs.
- **Satisfying results:** whole lengths (Pythagorean triples and quadruples), whole angles such as
  45°, 60°, 90°, 120°, whole areas, products zero for an orthogonal pair.
- **Avoid:** zero vectors; a = ±b (cross product 0, angle 0°/180°) except in the dedicated choice
  item; angle items whose cos is near ±1 (arccos rounding); parameters with ugly fractions; points
  with large coordinates in L1; items where two bugs agree.
- **Surface forms:** bare (components), points to vector, missing number (parameter, missing
  coordinate), word problem (map, forces), geometric (parallelogram, triangle, cuboid with named
  corners).
- **Contexts:** wandering routes on a map, a drone's flight from one hill to the next, forces on a
  mooring, a roof ridge in a model house, a cuboid classroom with corners (the diagonal of a room), a
  ramp in a bike park.

## 8. Ways to explain it

**A. Steps on a map.** "A vector says: so many steps east, so many north (and up). To get from A to B,
subtract: B − A. Two walks one after another add. Length of the walk as the crow flies: Pythagoras
on the steps, and in space twice."

**B. Shadows and the angle (dot product).** "The dot product measures how much two arrows point the
same way. Parallel and equal direction: large and positive; at a right angle: zero; opposed:
negative. That is why a·b = 0 means perpendicular. Compute it by multiplying componentwise and adding;
solve cos φ = a·b/(|a||b|) for the angle."

**C. The area makes the cross product.** "The cross product is a new vector, perpendicular to both,
and its length is the area of the parallelogram. Let the three components come from the cover-a-row
scheme; test the result with two dot products: both must be 0. Half the length is the triangle."

## 9. Vocabulary

| EN | DE | FR | IT | RM *(check all)* |
|---|---|---|---|---|
| vector | Vektor | vecteur | vettore | vector |
| column vector | Spaltenvektor | vecteur colonne | vettore colonna | vector colonna |
| position vector | Ortsvektor | vecteur position | vettore posizione | vector da posiziun |
| component | Komponente | composante | componente | cumponenta |
| scalar multiple | Vielfaches (Skalarmultiplikation) | multiple (multiplication par un scalaire) | multiplo (moltiplicazione per uno scalare) | multipel |
| midpoint | Mittelpunkt (einer Strecke) | milieu | punto medio | center dal segment |
| parallelogram | Parallelogramm | parallélogramme | parallelogramma | parallelogram |
| collinear | kollinear | colinéaire | collineare | collinear |
| length, magnitude | Länge, Betrag | norme, longueur | modulo, lunghezza | lunghezza |
| distance | Abstand, Distanz | distance | distanza | distanza |
| unit vector | Einheitsvektor | vecteur unitaire | versore, vettore unitario | vector unitar |
| dot product | Skalarprodukt | produit scalaire | prodotto scalare | product scalar |
| angle between vectors | Winkel zwischen Vektoren | angle entre deux vecteurs | angolo tra vettori | angul tranter vectors |
| orthogonal, perpendicular | orthogonal, senkrecht | orthogonal, perpendiculaire | ortogonale, perpendicolare | ortogonal, vertical |
| cross product | Vektorprodukt, Kreuzprodukt | produit vectoriel | prodotto vettoriale | product vectorial |
| normal vector | Normalenvektor | vecteur normal | vettore normale | vector normal |

## 10. Open questions and sources

- Years: `vec.coords` is placed at 11.8, the rest at 12.x, the topic row says [12, 12]. Do schools
  start vectors in the plane in year 11 or in year 12 (with space)? Front matter here says [11, 12].
  *(check)*
- `vec.dot` has `trig.cosine-rule` as prerequisite, but the angle needs an inverse cosine (arccos on a
  calculator) and the formula cos φ = a·b/(|a||b|). If no trig skill covers arccos, name it or add a
  short note in the lesson. The dot-product formula derivation needs the cosine rule (section 1);
  the skill still works without the proof.
- `vec.cross` extended: the RLP does not name it, schools differ. Plane area by the 2-dimensional
  determinant could move into basic as a `vec.coords` or `vec.length` family. Decision for the
  orchestrator.
- Normal vector tasks must fix the order (AB × AC); the answer check is exact (section 7), so scale
  freedom is not available.
- Is the triple product (Spatprodukt, volume of a parallelepiped / pyramid) taught here or in
  `vec.plane.intersect`? Not included. *(check)*
- Do schools write vectors as columns with an arrow (a⃗) or with a bold letter? Notation per locale
  *(check)*: fr-CH often writes AB with an arrow and the dot product as u·v, de-CH a⃗ · b⃗.
- Angle in degrees vs radians: only degrees here.
- Sources: docs/curriculum-notes.md section 7, packs/math-ch-sek2/src/curriculum.ts, the fn-exp-log note
  for format. Standard mathematics written from general knowledge. Not reviewed by a teacher.
- **Build (phase 11).** Decisions: the topic spans years 11–12; `vec.dot` also requires
  `trig.solve-right` (arccos); `vec.cross` is basic, its first level is the plane area
  |a₁b₂ − a₂b₁| (parallelogram from a, b or triangle from three points); no triple product; one of
  `sum-components` / `root-per-component` per item (`root-per-component` only when a component is
  negative). Deviations from sections 6 and 7:
  - Vectors are answered in the column-vector input (compound, units x, y, z). Points in space
    (fourth vertex) are asked as position vectors; midpoints only in the plane (point input). "B from
    A and M" has no bug tag.
  - `fourth-vertex-wrong-pair` for any missing vertex X (next N, previous P, opposite O; right
    N + P − O): O + P − N, which is B + C − A for D. `collinear-additive`: s = w₃ − (w₁ − u₁).
  - `vec.length` L4: the unit vector only for multiples of (3, 4) and (7, 24) (terminating);
    `unit-by-square` only when all its components terminate. `points-added` and the plane
    `area-product-of-lengths` are rounded to two decimals when not whole.
  - `vec.dot` L4: whole t only (the number keypad has no negative decimals); `param-sign` flips the
    first negative product (plane: −t); `param-parallel` only in the plane with t first. Angles are
    checked with tolerance 0.1 and no fixed number of decimals. `vector-result` is reachable only in
    the L1 choice variant (a vector among the options). The "vector orthogonal to a" family is left
    out (no unique answer).
  - `vec.cross`: area and triangle in space are exact terms (√n, √n/2), compared by value; the
    normal vector is fixed as AB × AC. The worked solutions check a × b with two dot products.
  - The validator's "last step shows the answer" check does not know the vector layout (it looks for
    "3x4y"); the last steps show the vector as a pmatrix, so vector items still warn.

## 11. Where it is used

| Years | Who | Situation | Numbers | Source |
|---|---|---|---|---|
| 12 | Everyday: hiking, navigation | Straight-line distance between two points of a swisstopo map from their coordinates | LV95 points 2 600 000 / 1 200 000 (Bern) and a point 3 km east, 4 km north: distance 5 km | swisstopo LV95 *(check numbers)* |
| 12 | Everyday: gaming, graphics | A game moves a character along the vector from A to B; the angle to an enemy decides who is seen | (3, 4) and (4, 3): 16.3° | common knowledge |
| 12 | Geomatiker/in EFZ | Distance and angle between surveyed points; area of a plot from corner coordinates | plot corners in metres, area by half the cross product / determinant | Geomatik Schweiz *(check)* |
| 12 | Polymechaniker/in EFZ | Tool path of a CNC machine: length of a move in space, angle of a drilled hole | move (30, 40, 0) mm = 50 mm | common knowledge *(check training plan)* |
| 12 | Physiker/in, Ingenieurin ETH | Work W = F·s with force and displacement vectors; torque M = r × F | F = (0, 0, −100) N, s = (3, 0, 4) m: W = −400 J | physics textbook *(check)* |
| 12 | Computer graphics (after further schooling) | Surface normals by a cross product decide how a triangle is lit | normal n = AB × AC | common knowledge |
