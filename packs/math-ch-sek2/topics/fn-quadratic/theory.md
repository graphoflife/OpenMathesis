---
topic: fn.quadratic
title: Quadratic functions
title_de: Quadratische Funktionen
area: MA.3
years: [10, 10]
lp21: []
skills: [fn.quad.vertex, fn.quad.zeros, fn.quad.forms]
status: draft
---

## 1. The mathematics

A quadratic function (quadratische Funktion) has a term of degree 2: *f*(*x*) = a·*x*² + b·*x* + c with
a ≠ 0. Its graph is a parabola (Parabel); *y* = *x*² is the standard parabola (Normalparabel).

- **Three forms of one function (`fn.quad.forms`).**
  - Normal form (Normalform, allgemeine Form): *f*(*x*) = a*x*² + b*x* + c. Shows c = *f*(0), the
    *y*-intercept.
  - Vertex form (Scheitelpunktform, Scheitelform): *f*(*x*) = a(*x* − u)² + v. Shows the vertex S(u|v).
  - Factored form (Nullstellenform, Produktform): *f*(*x*) = a(*x* − *x*₁)(*x* − *x*₂). Shows the zeros.
    Exists only when the parabola meets the *x*-axis.
  - The same a appears in all three. Example: *x*² − 6*x* + 5 = (*x* − 3)² − 4 = (*x* − 1)(*x* − 5).
- **What a does.** a > 0: opens upwards, the vertex is the lowest point (minimum); a < 0: opens
  downwards, maximum. |a| > 1: narrower than the standard parabola; |a| < 1: wider.
- **Vertex (Scheitelpunkt, `fn.quad.vertex`).** In vertex form, (*x* − u)² ≥ 0 and is 0 only at *x* = u,
  so the extreme value v is taken at u. From the normal form: u = −b/(2a), v = *f*(u); or complete the
  square: 2*x*² − 8*x* + 3 = 2(*x*² − 4*x* + 4) + 3 − 8 = 2(*x* − 2)² − 5, S(2|−5). The vertical line
  *x* = u is the axis of symmetry (Symmetrieachse).
- **Shifting.** *y* = a(*x* − u)² + v is the parabola *y* = a*x*² moved u to the right and v up. The minus
  sign inside the bracket is the main source of errors: (*x* + 3)² moves 3 to the *left*.
- **Zeros (Nullstellen, `fn.quad.zeros`).** Solve *f*(*x*) = 0 (`eq.quad.formula`). From the vertex form:
  a(*x* − u)² + v = 0 → *x* = u ± √(−v/a), so there are two zeros if v and a have opposite signs, one
  if v = 0, none if they have the same sign. The zeros lie symmetric about u; u is their midpoint.
- **Where the forms come from.** Normal form from the others: expand (`term.binomial`). Vertex form
  from normal form: complete the square or u = −b/(2a). Factored form: find the zeros, then write
  a(*x* − *x*₁)(*x* − *x*₂); forgetting the factor a gives a different function.
- **Not here:** domain and range in general (`fn.domain`), intersections of a parabola with a line
  (could be a later level *(check)*), quadratic regression, inverse functions of parabolas.

## 2. Place in the curriculum

- **Framework:** RLP 2024 Grundlagenfach, Lerngebiet 2 Analysis, Teilgebiet 2.1 Funktionen
  (polynomial functions; transformations shift, stretch, reflect; modelling). BfKA.
- **Before:** `fn.notation` (10.0), `fn.equation` (linear functions, year 9), `term.binomial` (8.7),
  `term.factor.binomial` (9.4), `eq.quad.formula` (10.2) for the zeros, `eq.quadratic.factored`.
- **After:** quadratic inequalities (`eq.ineq.quadratic`, read from the parabola); polynomial functions
  and curve analysis (year 12: the vertex is the first extremum students meet); optimisation problems;
  motion with constant acceleration in physics.
- **Years and tiers:** `fn.quad.vertex` 10.3, `fn.quad.zeros` 10.5, `fn.quad.forms` 10.6, all basic.
  Note that `fn.quad.vertex` (10.3) is placed before `eq.quad.discriminant` (10.4) and needs only the
  formula's −b/(2a) idea, not the formula.

## 3. How understanding develops

1. Shapes: the standard parabola, a stretches and reflects, u and v shift. Recognising.
2. Vertex from vertex form, including the sign inside the bracket.
3. Vertex from normal form with u = −b/(2a), then *f*(u); then by completing the square.
4. Zeros from factored form (read off) and from vertex form (u ± √(−v/a)).
5. Zeros from normal form with the formula; the number of zeros from D or from the vertex.
6. Converting between all three forms; choosing the form that answers a question at once.
7. Modelling: a parabola through given points or with given vertex; maximum problems.

## 4. Models and representations

| Model | Scene | Shows well | Breaks down |
|---|---|---|---|
| Graph in a coordinate system | function-plot scene (not in the catalog yet *(check)*); `coordinate-grid` points only *(check name)* | Vertex, axis, zeros, opening, shifts | Reading off is exact only at grid points; no drawn answers |
| Table of values symmetric about u | none (a table) | *f*(u − 1) = *f*(u + 1): symmetry, and why u is the midpoint | Symmetry is visible only if the table is centred on u |
| Template parabola moved by a vector | function-plot scene, planned | *y* = (*x* − 3)² − 4 is *y* = *x*² moved by (3, −4) | Stretch by a must be done first; order of operations hidden |
| Completing the square with tiles | `area-model` (planned) | *x*² − 6*x* + 9 as a square: where the vertex form comes from | Negative coefficients clumsy |

Until the function-plot scene exists, items stay symbolic and the graph appears only in lessons as a
static picture *(check what the scene catalog allows)*.

## 5. Strategies and procedures

- **Vertex:** vertex form → read S(u|v), with u the number that makes the bracket 0. Normal form →
  u = −b/(2a), v = *f*(u) (first choice); completing the square as the second method and as the
  explanation. Factored form → u = (*x*₁ + *x*₂)/2, v = *f*(u).
- **Zeros:** factored form → read off; vertex form → a(*x* − u)² = −v, then the pure method; normal
  form → formula (or factoring when it works). Check the count first: does the vertex lie on the other
  side of the *x*-axis from where the parabola opens?
- **Forms:** to normal form: expand and collect. To vertex form: vertex, then a(*x* − u)² + v. To
  factored form: zeros, then a(*x* − *x*₁)(*x* − *x*₂). Always keep a in front.
- **Which form answers what:** *y*-intercept → normal; extremum, axis, range → vertex; zeros, sign of
  *f* → factored.

## 6. Typical mistakes

| Tag | Example | Thinking behind it | What helps |
|---|---|---|---|
| `fn.quad.vertex.sign-of-u` | *f*(*x*) = (*x* − 3)² + 2 → S(−3\|2) | Copies the number from the bracket | "For which *x* is the bracket 0?" |
| `fn.quad.vertex.minus-b-forgotten` | *f*(*x*) = 2*x*² − 8*x* + 3 → u = −2, S(−2\|27) | Uses b/(2a) | Midpoint of the zeros; check with symmetry |
| `fn.quad.vertex.a-ignored` | 2*x*² − 8*x* + 3 → u = 4, S(4\|3) | Uses −b/2 as for a = 1 | The 2a in the formula; factor out a first |
| `fn.quad.vertex.y-is-c` | 2*x*² − 8*x* + 3 → S(2\|3) | Takes c as the height of the vertex | c = *f*(0), not *f*(u) |
| `fn.quad.vertex.completion-not-times-a` | 2(*x*² − 4*x* + 4) + 3 − 4 → S(2\|−1) | Subtracts the added 4 without the factor a | Expand the vertex form back to check |
| `fn.quad.zeros.signs-kept` | *f*(*x*) = 2(*x* − 1)(*x* + 3) → zeros −1 and 3 | Copies the numbers from the brackets | Each bracket: when is it 0? |
| `fn.quad.zeros.y-intercept` | *x*² − 6*x* + 5: "zero at (0\|5)" | Confuses where the graph meets the axes | Zero: *y* = 0; *y*-intercept: *x* = 0 |
| `fn.quad.zeros.vertex-root-sign` | (*x* − 3)² − 4 = 0 → *x* = 3 ± √(−4), "no zeros" | Takes √(v/a) instead of √(−v/a) | Move v first: (*x* − 3)² = 4 |
| `fn.quad.forms.a-not-distributed` | 2(*x* − 3)² + 1 → 2*x*² − 6*x* + 10 | Multiplies only *x*² by a | Expand the square first, then multiply the whole bracket |
| `fn.quad.forms.middle-term-lost` | 2(*x* − 3)² + 1 → 2*x*² + 19 | (*x* − 3)² = *x*² + 9 | Binomial formula; test *x* = 1 |
| `fn.quad.forms.factored-a-dropped` | 2*x*² − 4*x* − 6 → (*x* − 3)(*x* + 1) | Zeros right, factor a forgotten | Test *x* = 0: −6 against −3 |
| `fn.quad.forms.vertex-sign` | *x*² − 6*x* + 5 → (*x* + 3)² − 4 | Sign of u inside the bracket | Bracket 0 at the vertex |

Rules for `bugs` (f given with a, b, c or a, u, v or a, *x*₁, *x*₂; drop a bug equal to the correct
answer or to an earlier bug):
- `vertex.sign-of-u`: from vertex form: the point (−u | v).
- `vertex.minus-b-forgotten`: from normal form: (b/(2a) | *f*(b/(2a))).
- `vertex.a-ignored`: only a ≠ 1: (−b/2 | *f*(−b/2)).
- `vertex.y-is-c`: (u | c).
- `vertex.completion-not-times-a`: only a ≠ 1, completing-the-square items: (u | c − u²) with
  u = −b/(2a); the correct v is c − a·u² (the student subtracts the added u² once, not a times).
- `zeros.signs-kept`: from factored form: the zeros negated (−*x*₁, −*x*₂).
- `zeros.y-intercept`: point items: (0 | c); number items: c.
- `zeros.vertex-root-sign`: from vertex form with −v/a > 0: "no zeros" (choice items only); with
  −v/a < 0 (correct "no zeros"): u ± √(v/a) if v/a is a perfect square.
- Zeros from normal form also take the `eq.quad.formula.*` bugs (sign-of-b-kept, denominator-a,
  half-divided) with their rules.
- `forms.a-not-distributed`: a(*x* − u)² + v → a*x*² − 2u*x* + u² + v.
- `forms.middle-term-lost`: a(*x* − u)² + v → a*x*² + (a·u² + v).
- `forms.factored-a-dropped`: only a ≠ 1: (*x* − *x*₁)(*x* − *x*₂).
- `forms.vertex-sign`: a(*x* + u)² + v (as an expression or as the parameters a, −u, v).

## 7. Good problems

**Answer design.**
- Vertex: **point** S(u|v). Axis of symmetry, extreme value, *y*-intercept: **number**. Minimum or
  maximum, opens up or down, number of zeros: **choice**.
- Zeros: as in `eq.quad.formula` section 7: **compound** "*x*₁ (smaller), *x*₂ (larger)" for rational
  zeros; **expression** "the larger zero exactly" for root zeros; **choice** of the zero set when there
  may be none or one. The point form N(*x*|0) is not asked: it adds a field that is always 0.
- Normal form: **expression** with the `collected` form check. Factored form: **expression** with the
  `factored` check (compared by value, so a forgotten a is caught). Vertex form: no form check exists
  for it, and a value comparison would accept the normal form; ask **compound** (a, u, v) with the
  labels of a(*x* − u)² + v shown, or the **point** S plus the number a *(suggestion: a `vertex-form`
  check in core)*.

| Skill | Level | Item family | Numbers |
|---|---|---|---|
| `fn.quad.vertex` | 1 | vertex form a(*x* − u)² + v → S; opens up/down (choice) | u, v integers −9…9; a ∈ {±1, ±2, ±1/2} |
| | 2 | normal form with a = 1, even b → S via −b/2 and *f*(u) | b even −12…12, \|c\| ≤ 30 |
| | 3 | a ≠ 1, integer u → S; extreme value and min/max | a ∈ {±2, ±3, ±1/2}, u −5…5 |
| | 4 | rational vertex: *x*² − 3*x* + 1 → S(1.5\|−1.25); point with decimals | u halves, v quarters |
| | 5 | vertex from factored form or from two points with equal *y* (symmetry) | zeros −8…8 |
| `fn.quad.zeros` | 1 | factored form → zeros; compound | zeros −9…9 |
| | 2 | vertex form → zeros (integer) | −v/a a perfect square ≤ 81 |
| | 3 | normal form, integer or rational zeros; compound | as `eq.quad.formula` levels 1–2 |
| | 4 | number of zeros (choice 0/1/2) from vertex form or from D | a third each |
| | 5 | root zeros exact (1 ± √2) or rounded to 2 decimals | d ∈ {2, 3, 5, 6, 7} |
| `fn.quad.forms` | 1 | vertex form → normal form (expression, collected) | as vertex level 1 |
| | 2 | factored form → normal form | zeros −9…9, a ∈ {1, −1, 2} |
| | 3 | normal form → vertex form (compound a, u, v) | as vertex levels 2–3 |
| | 4 | normal form → factored form (expression, factored) | integer zeros, a ∈ {1, 2, 3, −1} |
| | 5 | find *f* from data: vertex and one point, or zeros and *y*-intercept; normal form | integers |
| | 6 | which form shows …? (choice), and modelling with a maximum (section 11) | CHF, m |

**Building items.** Start from the factored or vertex form with chosen integers and expand. Keep at
least one of zeros or vertex integer at levels 1–3.

**Avoid.** u = 0 or v = 0 at levels 1–2 (hides sign mistakes); u = v; vertex on the *y*-axis when
testing `y-is-c`; a = 1 at vertex level 3 (hides `a-ignored`); parabolas whose zeros are opposite
numbers when testing `signs-kept`.

**Contexts.** A fountain jet, a thrown ball, a bridge arch, the largest enclosure for a given fence,
the price that brings the most revenue (section 11). Real data come in rounded numbers; ask rounded
answers there.

## 8. Ways to explain it

**A. Move the standard parabola (first choice).** "*y* = (*x* − 3)² − 4 is *y* = *x*² moved. Where is the
bracket 0? At *x* = 3, so the lowest point is at *x* = 3, and there the value is −4. S(3|−4)."

**B. Symmetry.** "A parabola is symmetric. *f*(*x*) = *x*² − 6*x* + 5 has *f*(0) = 5 and *f*(6) = 5, so the
axis is in the middle at *x* = 3. Height there: *f*(3) = −4."

**C. Complete the square.** "Make a square from the first two terms: *x*² − 6*x* is (*x* − 3)² minus 9. So
*x*² − 6*x* + 5 = (*x* − 3)² − 9 + 5 = (*x* − 3)² − 4. A square is never negative, so the least value is −4."

## 9. Vocabulary

| EN | DE | FR | IT | RM *(check all)* |
|---|---|---|---|---|
| quadratic function | quadratische Funktion | fonction du second degré | funzione quadratica | funcziun quadratica |
| parabola | Parabel | parabole | parabola | parabla |
| standard parabola *y* = *x*² | Normalparabel | parabole de base *(check)* | parabola fondamentale *(check)* | parabla normala |
| vertex | Scheitelpunkt, Scheitel | sommet | vertice | piz |
| axis of symmetry | Symmetrieachse | axe de symétrie | asse di simmetria | axa da simmetria |
| zero (root) | Nullstelle | zéro | zero | punct zero |
| *y*-intercept | *y*-Achsenabschnitt | ordonnée à l'origine | intercetta | intercepziun cun l'axa *y* |
| normal form | Normalform, allgemeine Form | forme développée | forma normale | furma normala |
| vertex form | Scheitelpunktform | forme canonique | forma canonica | furma dal piz |
| factored form | Nullstellenform, Produktform | forme factorisée | forma fattorizzata | furma da puncts zero |
| opens upwards | nach oben geöffnet | tournée vers le haut | concava verso l'alto *(check)* | averta ensi |

## 10. Open questions and sources

- **Function-plot scene.** Most of section 4 needs it; until it exists, no graph-reading items.
- **Vertex form answer.** Compound (a, u, v) works now; a form check would allow free entry.
- **Names:** "Nullstellenform" vs "Produktform", "Scheitelform" vs "Scheitelpunktform" in Swiss
  textbooks *(check)*; fr-CH "forme canonique" *(check)*.
- **Order:** some schools teach parabolas before the formula and get zeros by completing the square.
  Then `fn.quad.vertex` (now 10.3) could move before `eq.quad.formula` (10.2); it does not need the
  formula, only `fn.notation` and `term.binomial` *(check with a teacher)*.
- **Sources read (2026-12-06):** docs/curriculum-notes.md section 7, packs/math-ch-sek2/src/curriculum.ts,
  packs/math-ch/topics/eq-quadratic/theory.md. Otherwise general knowledge. Not reviewed by a teacher.

## 11. Where it is used

| Years | Who | Situation | Numbers | Source |
|---|---|---|---|---|
| 10 | Landwirt EFZ / Landwirtin EFZ | 100 m of electric fence along a straight wall (wall forms one side): which rectangle gives the largest pasture? | A(*x*) = *x*(100 − 2*x*), S(25\|1250): 25 m × 50 m, 1250 m² | common knowledge |
| 10 | Detailhandelsfachfrau / Detailhandelsfachmann EFZ | At CHF *p* per item about 400 − 20*p* items sell; which price gives the most revenue? | R(*p*) = *p*(400 − 20*p*), maximum at *p* = 10 CHF, R = 2000 CHF | invented model *(check realism)* |
| 10 | Everyday: at the lake | A jet of water at the Jet d'eau in Geneva rises about 140 m; its path is close to a parabola | height as a parabola in time, vertex = highest point | Geneva tourist information *(check figures)* |
| 10–12 | Step to later mathematics | Extrema in curve analysis, motion with constant acceleration (*s* = *v*₀*t* + a*t*²/2), quadratic inequalities | – | RLP 2024, 2.1–2.2 |
