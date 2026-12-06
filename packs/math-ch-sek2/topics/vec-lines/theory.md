---
topic: vec.lines
title: Lines and planes in space
title_de: Geraden und Ebenen im Raum
area: MA.2
years: [12, 13]
lp21: []
skills: [vec.line, vec.line.position, vec.plane, vec.plane.intersect]
status: draft
---

## 1. The mathematics

Points are written P(x|y|z); a vector between points is a column (a|b|c). AB = B − A (end minus start).

- **Line in parametric form (`vec.line`).** g: X = A + t·v, t in R (Parameterform). A is a support point
  (Stützpunkt, Aufpunkt), v ≠ 0 a direction vector (Richtungsvektor). Each t gives one point:
  A(1|2|4), v = (2|-1|2), t = 3 gives (7|-1|10). Through two points A, B: v = AB, so X = A + t·AB; t = 0 is A,
  t = 1 is B. Neither A nor v is unique: any point of the line and any non-zero multiple of v describe it.
  - **Point on the line?** Solve P = A + t·v: one t must fit all three components. With
    A(1|2|4), v = (2|-1|2) and P(5|0|8): x gives t = 2, y gives t = 2, z gives t = 2: yes. P(5|0|9): z gives 2.5: no.
  - **Intersection with a coordinate plane:** set the coordinate to 0 (xy-plane: z = 0), solve for t, put t
    back. A(1|2|4), v = (2|-1|2): 4 + 2t = 0, t = -2, point (-3|4|0).
- **Mutual position of two lines (`vec.line.position`).** g: A + t·v, h: B + s·w. Four cases:
  1. v ∥ w (one is a multiple of the other): identical if B lies on g, otherwise parallel (strictly).
  2. v not ∥ w: solve A + t·v = B + s·w (three equations, two unknowns t, s). One solution: the lines
     intersect (schneiden sich) in one point; no solution: skew (windschief).
  Skew lines exist only in space (in the plane two non-parallel lines always meet). Example: g: (1|0|2) +
  t·(1|1|0), h: (3|-1|-1) + s·(0|1|1): x gives t = 2, y gives 2 = -1 + s so s = 3, z gives 2 = -1 + 3 = 2: it
  fits; intersection (3|2|2). Skew: g: t·(1|0|0), h: (0|0|1) + s·(0|1|0): x = 0, y = 0 make t = 0, s = 0, but
  z: 0 = 1 fails; the lines have distance 1.
  - Use only two equations to find t, s, then check the third: that check is the whole point.
- **Plane in coordinate form (`vec.plane`).** E: ax + by + cz = d (Koordinatenform). n = (a|b|c) is a normal
  vector (Normalenvektor), perpendicular to every vector in the plane. Why: X lies in E exactly when
  PX ⊥ n for a fixed P in E, i.e. n·(X − P) = 0, i.e. n·X = n·P =: d.
  - **From a point and a normal:** d = n·P. P(1|2|3), n = (2|-1|2): d = 2 − 2 + 6 = 6, E: 2x − y + 2z = 6.
  - **From three points A, B, C (not on one line):** n = AB × AC (cross product, Vektorprodukt), then d = n·A.
    A(1|0|0), B(0|2|0), C(0|0|3): AB = (-1|2|0), AC = (-1|0|3), n = (6|3|2), d = 6: 6x + 3y + 2z = 6.
  - **Point in plane?** Put the coordinates into ax + by + cz and compare with d.
  - **Intercepts (Achsenabschnitte):** with y = z = 0: x = d/a, similarly d/b, d/c (a coefficient 0 means
    the plane is parallel to that axis, no intercept). 2x + 3y + 6z = 12: (6|0|0), (0|4|0), (0|0|2).
- **Extended (`vec.plane.intersect`).**
  - **Line and plane:** put x = A + t·v into ax + by + cz = d: (n·A) + t(n·v) = d, so t = (d − n·A)/(n·v) if
    n·v ≠ 0 (one intersection point). n·v = 0: the line is parallel to E or lies in it (check n·A = d).
    g: (1|0|2) + t·(1|2|2), E: 2x − y + 2z = 10: n·A = 6, n·v = 4, t = 1, point (2|2|4).
  - **Distance point–plane (Hesse normal form, Hessesche Normalform):** dist(P, E) = |ax₀+by₀+cz₀ − d| /
    |n|, with |n| = √(a²+b²+c²). P(5|1|3), E: 2x − y + 2z = 6: |10 − 1 + 6 − 6| / 3 = 3. Why: the foot
    of the perpendicular is P − (signed distance)·n/|n|.
  - **Angle line–plane:** the angle φ between g and E (0° ≤ φ ≤ 90°) is the angle between g and its
    shadow in E: sin φ = |n·v| / (|n|·|v|). The angle to the normal is 90° − φ (cos of that one). v =
    (1|2|2), n = (2|-1|2): |n·v| = 4, |n| = |v| = 3, sin φ = 4/9, φ ≈ 26.39°.

## 2. Place in the curriculum

- **RLP 2024 Grundlagenfach**, Teilgebiet 3.3 Vektorgeometrie: "lines and planes, mutual position" and
  "geometry problems algebraically" are named; vector properties are BfKA. The RLP names no years *(check
  with a Gymnasium teacher)*. Typical: vectors in year 12, lines and planes late 12 or in 13.
- **Before:** `vec.coords`, `vec.length`, `vec.dot`, `vec.cross` (`vec.basics`); `eq.linear`, `eq.system`
  (3 equations, 2 unknowns); for the angle an inverse trigonometric function *(check skill id)*.
- **After:** distance line–line and point–line, spheres and tangent planes, reflections, linear algebra
  (university, rank and solution sets of systems), computer graphics.
- **Placement in curriculum.ts:** `vec.line` 12.4 basic, `vec.line.position` 12.6 basic, `vec.plane` 12.8
  basic, `vec.plane.intersect` 13.0 extended. I think these are fine, with two points for the orchestrator
  (section 10): the prerequisite of `vec.plane` and the angle step.

## 3. How understanding develops

`vec.line`: (1) the point for a given t (all three components); (2) is the point on the line (find one t); (3)
the line through two points (direction AB, pick A as support point); (4) intersection with a coordinate plane;
(5) the same with the parameters reading "which t": answers with t as a number.

`vec.line.position`: (1) parallel or not, by comparing directions (choice); (2) identical or parallel (check one
point); (3) the intersection point of two lines that do intersect (solve with two equations, check the
third); (4) decide among all four cases (choice); (5) intersection point with three equations in a harder
order (the first two equations are not the easy ones).

`vec.plane`: (1) the number d from point and normal; (2) point in plane? (choice); (3) intercepts; (4) the
normal vector from three points (cross product); (5) d from three points (needs the normal first).

`vec.plane.intersect`: (1) t of the line–plane intersection; (2) the intersection point; (3) distance point–
plane with |n| a whole number (3, 5, 7, 9, 13 from triples such as (2|-1|2), (3|4|12)); (4) distance with an
irrational |n|, to 2 decimals; (5) angle line–plane.

The main steps: a line is a set of points described by one parameter, not "the vector v"; the cross
product gives a vector perpendicular to a plane; equal-looking equations hide a check that must fit all
three components.

## 4. Models and representations

| Model | Scene | Shows well | Breaks down |
|---|---|---|---|
| Spatial sketch (box with axes) | none *(no 3D scene; sketch in the lesson text only)* | A point, line and plane in the box; skew lines as two edges of a cube that do not meet | Not readable for values, perspective is hard |
| Edges of a cube or room | none | Skew (one wall edge and a floor edge elsewhere), parallel, intersecting; the normal of a wall | Fixed to right angles |
| Table of points for t = 0, 1, 2 | table | A line as a sequence of equal steps | Does not show "all t" |
| Intercept triangle of the plane | none | Plane 2x + 3y + 6z = 12 through (6|0|0), (0|4|0), (0|0|2) | Needs a sketch |
| Shadow of a line on a plane | none | Meaning of the angle line–plane | Needs a 3D picture |

## 5. Strategies and procedures

- **Line through A, B:** v = AB; use A as support point. Check by putting B in at t = 1.
- **Point on line:** find t from one component with a non-zero coefficient of v, then check the other two.
- **Position:** (1) compare v, w; (2) multiples: one point test decides identical or parallel; (3) otherwise
  solve with two equations, check the third. No fit: skew.
- **Plane from three points:** AB × AC for n, then d = n·A. Check with B and C (both must give d).
- **Plane from a point and a normal:** d = n·P; shorten n by a common factor if you like (not needed here).
- **Line–plane:** insert the line into the plane equation; solve a single equation in t.
- **Distance:** insert P in ax+by+cz−d, take the absolute value, divide by |n|. Teach after "which side".

## 6. Typical mistakes

| Tag | Example | Thinking behind it | What helps |
|---|---|---|---|
| `vec.line.through-two-sum` | A(1\|2\|3), B(4\|6\|3): direction (5\|8\|6) | Adds the points instead of subtracting | AB = B − A: from A to B |
| `vec.line.t-first-only` | A(1\|2\|4), v = (2\|-1\|2), t = 3: (7\|1\|6) | t applied to the first component only | Every component gets t·v |
| `vec.line.plane-sign` | z = 0, A(1\|2\|4), v = (2\|-1\|2): t = +2, point (5\|0\|8) | Sign of t lost when moving 4 to the other side | 4 + 2t = 0, so t = -2 |
| `vec.line.position.parallel-for-skew` | g, h with no intersection: "parallel" | No intersection means parallel (as in the plane) | Parallel needs parallel directions |
| `vec.line.position.parallel-as-identical` | v ∥ w: "identical" | Only directions compared | Is B on g? |
| `vec.line.position.wrong-parameter` | intersection of g, h above: (3\|1\|1) | t = 2 put in h instead of g | t belongs to g, s to h |
| `vec.plane.d-wrong-sign` | n = (2\|-1\|2), P(1\|2\|3): d = -6 | Moves the point to the left side with a sign | d = n·P as is |
| `vec.plane.d-dot-forgot-component` | d = 2·1 + (-1)·2 = 0 | Drops the z term | Three products |
| `vec.plane.cross-middle-sign` | AB × AC = (6\|-3\|2) | The middle component of a cross product has the opposite sign pattern | Use the determinant scheme with the sign pattern + − + |
| `vec.plane.intercept-coefficient` | 2x + 3y + 6z = 12: (2\|3\|6) | Reads the coefficients as intercepts | x = d/a: 12/2 = 6 |
| `vec.plane.intersect.t-sign` | t = (n·A − d)/(n·v) = -1, point (0\|-2\|0) | Numerator the wrong way round | Solve n·A + t·n·v = d |
| `vec.plane.intersect.no-norm` | P(5\|1\|3): distance 9 (not 3) | Forgets to divide by \|n\| | The numerator alone is 3·\|n\| |
| `vec.plane.intersect.norm-squared` | divides by a²+b²+c² = 9: 1 | √ forgotten | \|n\| is a length |
| `vec.plane.intersect.d-forgotten` | 10 − 1 + 6 = 15, 15/3 = 5 | Plane value without subtracting d | Plane value is ax₀+by₀+cz₀ − d |
| `vec.plane.intersect.angle-to-normal` | sin φ = 4/9: 63.61° (not 26.39°) | Uses cos, i.e. the angle to the normal | Line–plane angle uses sin |

Rules for `bugs` (round like the correct answer; drop a bug equal to the correct answer or an earlier one):
- `through-two-sum`: v = A + B (answer is a direction column; ask for the direction only if the correct v is not
  the same by coincidence).
- `t-first-only`: X = (A₁ + t·v₁, A₂ + v₂, A₃ + v₃) (t applied once; for t = 1 equal, so t ≥ 2).
- `plane-sign`: t = +(A_k/v_k) instead of −(A_k/v_k) for the zeroed coordinate k.
- `parallel-for-skew`: the choice "parallel" when the correct answer is "skew"; `parallel-as-identical`:
  "identical" when the correct answer is "parallel".
- `wrong-parameter`: the solved t put into h's form (h's s unused); points differ when s ≠ t.
- `d-wrong-sign`: d = −n·P. `d-dot-forgot-component`: dot product without the last product term.
- `cross-middle-sign`: (c₁, −c₂, c₃) for the correct cross product (c₁, c₂, c₃); only when c₂ ≠ 0.
- `intercept-coefficient`: the intercept = a (resp. b, c). `t-sign`: t = (n·A − d)/(n·v), as a column or t.
- `no-norm`: |ax₀+by₀+cz₀ − d|. `norm-squared`: divided by a²+b²+c². `d-forgotten`: |ax₀+by₀+cz₀|/|n|.
- `angle-to-normal`: 90° − φ.

## 7. Good problems

Answers in the app: numbers, point (x|y|z) as a 3-part compound, vectors as column vector, choices. There is
no answer as an equation: a plane is therefore asked as d (number), as n (column vector), or as the left side
term "ax + by + cz" for fixed d only if the checker takes terms with several variables *(check; else d only)*.
Exact answers only: no tolerance for compounds, so every result is a whole number or a short decimal
(.5, .25). A normal vector from a cross product is asked as "n = AB × AC" (not "any normal"). A line is
asked as a point or vector, never as a full equation.

**`vec.line`**
| L | Family | Example | Ranges | Answer |
|---|---|---|---|---|
| 1 | point for a given t | A(1\|2\|4), v = (2\|-1\|2), t = 3 → (7\|-1\|10) | components -5–8, t -2–4 | point |
| 2 | is P on g? | P(5\|0\|8) on g? | t whole, one case yes, one near miss | choice |
| 3 | direction from two points | A(1\|2\|3), B(4\|6\|3) → (3\|4\|0) | components -6–9 | column vector |
| 4 | intersection with a coordinate plane | z = 0 → (-3\|4\|0) | the zeroed component divides v exactly (t whole or .5) | point |
| 5 | t at a point | which t gives (7\|-1\|10)? | as L1 | number |

**`vec.line.position`**
| L | Family | Example | Ranges | Answer |
|---|---|---|---|---|
| 1 | parallel directions? | v = (2\|-4\|6), w = (-1\|2\|-3) | factor -3–3 | choice |
| 2 | identical or parallel | check B on g | whole t | choice |
| 3 | intersection point | the pair above → (3\|2\|2) | whole t, s in -3–4 | point |
| 4 | which of four cases | intersecting, skew, parallel, identical | all four equally | choice |
| 5 | intersection, awkward equation order | first two equations have a zero coefficient | whole t, s | point |

**`vec.plane`**
| L | Family | Example | Ranges | Answer |
|---|---|---|---|---|
| 1 | d from point and normal | P(1\|2\|3), n = (2\|-1\|2) → 6 | components -5–6, d may be negative | number |
| 2 | is P in E? | 2x − y + 2z = 6, P(3\|2\|1) | one yes, one near miss | choice |
| 3 | intercept | 2x + 3y + 6z = 12 → x-intercept 6 | a, b, c divide d | number or point (6\|0\|0) |
| 4 | normal from three points | A(1\|0\|0), B(0\|2\|0), C(0\|0\|3) → (6\|3\|2) | components -4–5 | column vector |
| 5 | d from three points | same → 6 | as L4 | number |

**`vec.plane.intersect`**
| L | Family | Example | Ranges | Answer |
|---|---|---|---|---|
| 1 | t of line–plane intersection | → t = 1 | n·v ≠ 0, t whole | number |
| 2 | intersection point | → (2\|2\|4) | as L1 | point |
| 3 | distance, \|n\| whole | 3 | n from (1\|2\|2), (2\|-1\|2), (2\|3\|6), (3\|4\|12); P gives a whole quotient | number |
| 4 | distance, \|n\| irrational | n = (1\|1\|2), \|n\| = √6 | to 2 decimals, tolerance | number |
| 5 | angle line–plane | 26.39° | whole \|v\|, \|n\| (triples as above) | number, 2 decimals, tolerance |

- **Satisfying results:** whole parameters, intersection points with whole coordinates, whole \|n\| (3, 7, 9, 13).
- **Avoid:** t = 0 or t = 1 as "which point" (the bug of forgetting t is invisible); v with a zero component for
  the "t at a point" family; n·v = 0 at L1/L2 (parallel case belongs to a choice); sphere/skew distance
  (not in this topic); answers needing a sketch (positions of a plane in a picture), "give a plane through ..."
  (not unique), a direction vector as the answer for a line given by two points (A − B is equally correct, not
  accepted by exact compare; ask AB explicitly).
- **Surface forms:** bare, missing number ("for which t"), word problem, choice.
- **Contexts:** a drone's flight path against a roof surface, a ski-lift cable and a slope, a laser level on
  a building site, a ray of light on a window pane, a crane boom, a staircase (as lines in a model of a house).
  All Swiss metric; coordinates in metres.

## 8. Ways to explain it

**A. A line as a walk.** "Start at A. The vector v is one step. With t = 3 you take three steps in the same
direction. All points you reach (with negative t backwards) form the line."

**B. The normal vector rules the plane.** "A plane is flat because every step inside it is at a right angle
to n. So n·X is the same number d for every point X of the plane. Putting a point in gives the value; the
point lies in the plane when the value is d."

**C. Insert and solve.** "A line meets a plane where its points fit the plane equation. Put x = A + t·v in:
you get one equation in t. One solution: one point. For two lines: three equations, two unknowns: two
decide, the third checks. If the check fails, the lines miss each other: skew."

## 9. Vocabulary

| EN | DE | FR | IT | RM *(check all)* |
|---|---|---|---|---|
| line (in space) | Gerade | droite | retta | lingia |
| parametric form | Parameterform | forme paramétrique | forma parametrica | furma parametrica |
| support point | Stützpunkt, Aufpunkt | point d'appui | punto d'appoggio | punct d'appui |
| direction vector | Richtungsvektor | vecteur directeur | vettore direzione | vectur da direcziun |
| plane | Ebene | plan | piano | plaun |
| coordinate form | Koordinatenform | équation cartésienne | equazione cartesiana | furma da coordinatas |
| normal vector | Normalenvektor | vecteur normal | vettore normale | vectur normal |
| skew lines | windschiefe Geraden | droites gauches | rette sghembe | lingias sbissas |
| intersection point | Schnittpunkt | point d'intersection | punto d'intersezione | punct da cruschada |
| parallel / identical | parallel / identisch | parallèles / confondues | parallele / coincidenti | paralelas / identicas |
| intercept | Achsenabschnitt | intersection avec l'axe | intercetta | secziun da l'axa |
| Hesse normal form | Hessesche Normalform | forme normale de Hesse | forma normale di Hesse | furma normala da Hesse |
| distance | Abstand | distance | distanza | distanza |
| angle | Winkel | angle | angolo | angul |

## 10. Open questions and sources

- **Prerequisite of `vec.plane`.** Section 1 builds a plane from three points with the cross product, but
  `vec.cross` is extended while `vec.plane` is basic and lists only `vec.dot` and `vec.line`. Options: add
  `vec.cross` as prerequisite (and make the three-point levels L4–L5 depend on it), or make the three-point
  construction use "solve n·AB = 0, n·AC = 0" (a system) for basic students. I suggest the first with L4–L5
  only unlocked after `vec.cross`. Orchestrator decides.
- **`vec.plane.intersect`:** the angle needs an inverse trigonometric function; add the skill id as
  prerequisite if one exists *(check)*. Calculator work (degrees) vs. exactness: the angle is a tolerance
  answer.
- Is the distance with an irrational \|n\| (L4) basic or extended? Kept at L4 here.
- Year and order: lines in 12, planes in 12 or 13 depends on the canton *(check)*; some Gymnasien teach
  planes only in the vector-geometry course of year 13. Placement 12.8 for planes assumed.
- Does the term checker accept x, y, z as variables for "left side of the plane equation"? *(check)*
- Whether the Hesse normal form is named and used in Swiss Gymnasien, or only the distance formula with
  \|n\|, *(check)*.
- Sources: docs/curriculum-notes.md section 7 (RLP 2024, Teilgebiet 3.3), packs/math-ch-sek2/src/curriculum.ts,
  fn-exp-log note for format. Standard mathematics from general knowledge. Not reviewed by a teacher.
- **Build (phase 11).** Decisions taken: `vec.cross` is a basic prerequisite of `vec.plane`, so
  three-point planes appear at L4–L5 without a lock; `vec.plane.intersect` requires `trig.solve-right`;
  the Hesse normal form is named in the steps and the summary. Deviations: (1) the bug tags with a
  second dot are written with a hyphen (`vec.line.through-two-sum`, `vec.plane.d-wrong-sign`,
  `vec.plane.d-dot-forgot-component`, `vec.plane.cross-middle-sign`, `vec.plane.intercept-coefficient`),
  because a tag must be `<skill id>.<kebab-case>`; (2) `vec.plane` L3 also asks the other way round: the
  left side ax + by + cz from the three intercepts with d fixed in the prompt (an expression in x, y, z,
  so the scale is fixed), with `intercept-coefficient` as its bug; (3) `vec.line` L3 asks for AB or for a
  point of the line through A and B for a given t; L5 includes a drone flight path (t in seconds);
  (4) `vec.line.position` L1 asks either "parallel?" (choice) or the factor k in w = k·v; L5 makes
  equations I and II dependent ((w₁, w₂) a multiple of (v₁, v₂)), so the third must be used;
  (5) `vec.plane.intersect` L3 uses |n| in {3, 7, 9, 11, 13} (also (1|4|8), (4|4|7), (2|6|9)); L2 has a
  light-ray context; L5 rounds to two decimals with tolerance 0.01. Yes/no items (point on line, point in
  plane, parallel?) have two options. Choice items without a matching tag carry no bug. The validator's
  "last step shows the answer" check does not yet know vector-layout compound answers (it looks for
  "7x−1y10z"), so items with a column-vector answer get that warning although the last step shows the point.

## 11. Where it is used

| Years | Who | Situation | Numbers | Source |
|---|---|---|---|---|
| 12–13 | Everyday: hobby | A drone flies from (0\|0\|2) towards (40\|30\|14) m: does it clear the roof plane of a house? | direction (40\|30\|12), line–plane t | common knowledge |
| 12–13 | Geomatikerin EFZ | Staking out points where a laser line meets a levelled plane on a building site | line through two points, intersection | Berufsbild Geomatiker/in EFZ *(check)* |
| 12–13 | Zeichner EFZ Architektur | A roof plane through three known points; the angle of a roof ridge to the roof | n = AB × AC, angle line–plane | Berufsbild *(check)* |
| 12–13 | Informatikerin, game and 3D graphics | A ray hits a surface: intersection of a line with a plane | t = (d − n·A)/(n·v) | common knowledge |
| 12–13 | Aeronautical engineer / air traffic planner | Two flight paths: do they cross, are they skew, minimal vertical separation | position of two lines | *(check source)* |
