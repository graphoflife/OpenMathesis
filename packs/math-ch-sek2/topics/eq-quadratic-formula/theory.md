---
topic: eq.quadratic-formula
title: Solving quadratic equations
title_de: Quadratische Gleichungen lösen
area: MA.1
years: [10, 10]
lp21: []
skills: [eq.quad.formula, eq.quad.discriminant, eq.quad.word]
status: draft
---

## 1. The mathematics

Every quadratic equation can be brought to the normal form (Normalform, allgemeine Form)
a·*x*² + b·*x* + c = 0 with a ≠ 0. Year 9 solved the special cases (pure, factorable); this topic solves
all of them.

- **Completing the square (quadratische Ergänzung).** Divide by a, move c/a, add (b/(2a))² on both
  sides: (*x* + b/(2a))² = (b² − 4ac)/(4a²). The left side is a square, so the right side decides
  everything. Example: *x*² − 6*x* + 5 = 0 → *x*² − 6*x* + 9 = 4 → (*x* − 3)² = 4 → *x* − 3 = ±2 →
  L = {1; 5}. This is the year-9 method "square of a bracket" (`eq.quadratic.pure`, stage 4).
- **The quadratic formula (Lösungsformel, "Mitternachtsformel", `eq.quad.formula`).** Doing the same
  with letters gives *x*₁,₂ = (−b ± √D) / (2a) with the discriminant (Diskriminante) D = b² − 4ac.
  *x*² − 2*x* − 15 = 0: a = 1, b = −2, c = −15, D = 4 + 60 = 64, *x* = (2 ± 8)/2, L = {−3; 5}.
  The formula only applies to the normal form: *x*² + 3*x* = 10 must first become *x*² + 3*x* − 10 = 0.
- **The discriminant decides the number of solutions (`eq.quad.discriminant`).** D > 0: two solutions;
  D = 0: one (double) solution −b/(2a); D < 0: none, since no real square is negative. Rational
  solutions exist exactly when D is the square of a rational number (with rational a, b, c); otherwise
  the solutions contain a root: *x*² − 4*x* + 1 = 0, D = 12, *x* = (4 ± √12)/2 = 2 ± √3.
- **Reading the formula.** −b/(2a) is the midpoint of the two solutions (later: the axis of the
  parabola, `fn.quad.vertex`); √D/(2a) is the distance of each solution from it.
- **Vieta (Satz von Vieta).** *x*₁ + *x*₂ = −b/a and *x*₁·*x*₂ = c/a. Useful as a check, and it is why
  the sum or product of the solutions is a poor question: it can be read off without solving.
- **Word problems (`eq.quad.word`).** Set up an equation (`eq.word`), bring it to normal form, solve,
  then test each solution against the situation: a length or a time cannot be negative, a number of
  people must be whole. The equation keeps both solutions; the answer to the question may keep one.
- **Not here:** equations with the unknown in a denominator or under a root (they lead to quadratics
  but need a domain check), equations of degree 4 by substitution (biquadratisch) *(check whether a
  later topic should take them)*, complex solutions (Schwerpunktfach, year 12–13).

## 2. Place in the curriculum

- **Framework:** RLP 2024 Grundlagenfach, Lerngebiet 1 Arithmetik und Algebra, Teilgebiet 1.3
  Gleichungen: quadratic equations are named among the basic competences (BfKA).
- **Before:** `eq.quadratic.factored` (year 9.6, product-zero rule, factoring), `eq.quadratic.pure`,
  `root.square` (8.1), `eq.word` (8.6). Integer and fraction arithmetic with negative numbers.
- **After:** zeros of quadratic functions (`fn.quad.zeros`), quadratic inequalities
  (`eq.ineq.quadratic`), logarithmic equations that become quadratic (`eq.log`), curve analysis
  (zeros and extrema of polynomials) in year 12, motion in physics.
- **Years and tiers:** `eq.quad.formula` 10.2, `eq.quad.discriminant` 10.4, `eq.quad.word` 10.6, all
  basic. Year 10 is the common placement in four-year Gymnasien *(check with a Gymnasium teacher; in
  some cantons part of this is already in the last year of Sek I)*.

## 3. How understanding develops

1. Year 9 methods first: when does factoring work, when not (*x*² − 4*x* + 1 = 0 does not factor nicely).
2. Completing the square on numbers, as a bridge (one worked example per lesson variant, not rated).
3. Formula with a = 1 and integer solutions: reading off a, b, c with their signs is the real hurdle.
4. a ≠ 1, rational solutions, and normal form first.
5. Solutions with roots: exact (2 ± √3) and rounded (2 decimals).
6. Number of solutions without solving: compute D, judge its sign, then parameter questions ("for
   which c exactly one solution?").
7. Word problems: set up, solve, select the solution that fits.

## 4. Models and representations

| Model | Scene | Shows well | Breaks down |
|---|---|---|---|
| Completing the square with tiles | `area-model` (planned) | *x*² + 6*x* as a square with two strips of 3; the missing corner is 9 | Negative b and c need a second colour; only for the derivation |
| Parabola *y* = a*x*² + b*x* + c and the *x*-axis | function-plot scene (not in the catalog yet *(check)*) | Two, one or no crossings = D > 0, D = 0, D < 0; the midpoint −b/(2a) | Reading is exact only at grid points; belongs to `fn.quadratic` |
| Number line: midpoint ± distance | `number-line` | −b/(2a) ± √D/(2a): two points symmetric about the midpoint | Says nothing about why D < 0 means none |
| Coefficient table a, b, c | none (a table in the item) | Copying the signs before computing | Becomes a crutch; drop it at level 4 |

The coefficient table is shown at levels 1–2 of `eq.quad.formula` as a hint, the number line in the
explanation of the formula, the parabola once the scene exists.

## 5. Strategies and procedures

- **Choosing a method.** No c: factor out *x*. No b: pure method. Small integer solutions visible:
  factor. Otherwise the formula. Teach the formula as the method that always works, and keep factoring
  as the faster one where it fits.
- **The formula step by step:** (1) normal form, "= 0" on the right; (2) write a, b, c with signs;
  (3) D = b² − 4ac, with brackets for negative b: (−2)² = 4; (4) sign of D → number of solutions;
  (5) √D; (6) both solutions; (7) check (Probe) or Vieta.
- **Simplify first:** divide by a common factor (3*x*² − 12*x* + 9 = 0 → *x*² − 4*x* + 3 = 0); multiply
  by −1 if a < 0; clear fractions and decimals by multiplying.
- **Small formula (pq-Formel)** for a = 1: *x* = −p/2 ± √((p/2)² − q). Common in Germany; in Swiss
  Gymnasien the general formula is the usual one *(check)*. Not taught separately.
- **Word problems:** name the unknown with its unit, write the equation, solve, keep the solutions
  that fit, answer in a sentence with the unit.

## 6. Typical mistakes

| Tag | Example | Thinking behind it | What helps |
|---|---|---|---|
| `eq.quad.formula.sign-of-b-kept` | *x*² − 2*x* − 15 = 0 → (−2 ± 8)/2, L = {−5; 3} | Writes b instead of −b | Write "−b = −(−2) = 2" as its own step |
| `eq.quad.formula.b-squared-negative` | *x*² − 6*x* + 5 = 0 → D = −36 − 20 < 0, "no solution" | −6² read as −(6²) | Brackets: (−6)² = 36; a square is never negative |
| `eq.quad.formula.minus-4ac-sign` | *x*² − 2*x* − 15 = 0 → D = 4 − 60 < 0, "no solution" | Loses the sign of c in −4ac | −4·1·(−15) = +60 as a separate line |
| `eq.quad.formula.half-divided` | *x*² − 2*x* − 15 = 0 → 2 ± 8/2, L = {−2; 6} | The fraction bar covers only the root | The bar covers the whole numerator; midpoint ± distance |
| `eq.quad.formula.denominator-a` | 2*x*² − *x* − 3 = 0 → (1 ± 5)/2, L = {−2; 3} | Divides by a instead of 2a | Derivation: the 2 comes from the doubled product |
| `eq.quad.formula.right-side-not-moved` | *x*² + 3*x* = 10 with c = 10 → D < 0, "no solution" | Takes the number on the right as c | Normal form first: "… = 0" |
| `eq.quad.formula.only-plus` | *x*² − 2*x* − 15 = 0 → L = {5} | Uses only + of ± | Number line: two points, one each side of the midpoint |
| `eq.quad.discriminant.zero-means-none` | *x*² − 6*x* + 9 = 0, D = 0 → "no solution" | √0 feels like "nothing" | D = 0: ± 0 gives the same number once |
| `eq.quad.discriminant.forgot-4a` | For which c has *x*² + 6*x* + c = 0 exactly one solution? c = 36 | Sets c = b² instead of solving b² − 4ac = 0 | Write D = 0 as an equation in c |
| `eq.quad.word.negative-kept` | Rectangle, width *x*, length *x* + 3, area 40 m² → width −8 m | Takes the solution the formula gave first | Ask: can a width be negative? |
| `eq.quad.word.other-quantity` | Same rectangle, "how long is it?" → 5 m | Answers *x* when the question asks for *x* + 3 | Write what *x* means; reread the question |

Rules for `bugs` (for equations a·*x*² + b·*x* + c = 0 after normal form; drop a bug equal to the correct
answer or to an earlier bug; "no solution" is a valid wrong answer in choice items only):
- `sign-of-b-kept`: solutions (b ± √D)/(2a), i.e. the correct solutions negated.
- `b-squared-negative`: only for b < 0: D' = −b² − 4ac; if D' < 0 the answer "no solution", if D' is
  a perfect square (−b ± √D')/(2a), otherwise drop.
- `minus-4ac-sign`: only for a·c < 0: D' = b² + 4ac; treated like D' above.
- `half-divided`: −b ± √D/(2a) (only √D divided).
- `denominator-a`: (−b ± √D)/a, the correct solutions doubled.
- `right-side-not-moved`: only for items written a·*x*² + b·*x* = k (k ≠ 0): D' = b² − 4ak, solutions
  (−b ± √D')/(2a), or "no solution" for D' < 0.
- `only-plus`: the set {(−b + √D)/(2a)}; in "larger/smaller solution" items: drop.
- `zero-means-none`: D = 0 items: the choice "no solution"; and D > 0 items: never.
- `forgot-4a`: parameter items "exactly one solution, find c": c = b² (correct b²/(4a)); "find b > 0":
  b = 4ac (correct √(4ac)).
- `negative-kept`: the other solution of the equation (the negative one), with the unit.
- `other-quantity`: the value of the unknown itself when the question asks for a derived quantity.

## 7. Good problems

**Building items.** Choose the solutions, then expand: (p₁*x* − q₁)(p₂*x* − q₂) with small integers gives
rational solutions q₁/p₁ and q₂/p₂. For root solutions choose m and d (d not a square) and expand
(*x* − m)² − d = 0, then multiply by a. Always check D before printing.

**Answer design for two solutions** (no set input exists; see the year-9 note, section 6):
- **Ordered pair (compound, default for D > 0 with rational solutions).** Two number fields labelled
  "*x*₁ =" (smaller) and "*x*₂ =" (larger). Fields take integers, fractions and decimals; the label says
  "smaller first" in every locale *(check that compound accepts fraction input such as 3/2 and whether
  it can accept either order; if it can, drop the ordering rule)*.
- **One named solution (expression).** For root solutions: "Give the larger solution exactly",
  expression field, compared by value, so 2 + √3, (4 + √12)/2 and 2 + √(3) are all accepted. Asking the
  smaller solution in the sibling item keeps both sides practised.
- **Rounded pair (compound).** "Both solutions, rounded to 2 decimal places", ordered as above.
- **Choose the set (choice).** Whenever D may be 0 or negative, and in all `eq.quad.discriminant` count
  items: four options L = {…; …} including L = { } and a one-element set, so the count is not given
  away. Bug sets first.
- **Not used:** sum or product of the solutions (Vieta gives them without solving).

| Skill | Level | Item family | Numbers |
|---|---|---|---|
| `eq.quad.formula` | 1 | a = 1, normal form given, integer solutions; compound | solutions −9…9, distinct, not opposite; \|c\| ≤ 72 |
| | 2 | a from 2 to 6 (and −1), rational solutions; compound | solutions integers or halves, thirds, fifths; \|b\|, \|c\| ≤ 40 |
| | 3 | normal form first: *x*² = 3*x* + 10; *x*(2*x* − 1) = 3 → L = {−1; 3/2}; common factor to divide out (3*x*² − 12*x* + 9 = 0) | as level 2 |
| | 4 | root solutions, exact; expression, one named solution | m from −5 to 5, d ∈ {2, 3, 5, 6, 7, 8, 12} |
| | 5 | root solutions rounded, decimal coefficients (0.5*x*² − 1.2*x* − 2 = 0); compound, 2 decimals | coefficients with one decimal; \|solutions\| ≤ 20 |
| | 6 | fraction coefficients or a < 0: *x*²/4 − *x*/2 − 2 = 0 → L = {−2; 4}; −2*x*² + 3*x* + 2 = 0 → L = {−1/2; 2} | as level 2 |
| `eq.quad.discriminant` | 1 | compute D (number) | \|a\| ≤ 5, \|b\| ≤ 12, \|c\| ≤ 20 |
| | 2 | how many solutions? (choice 0 / 1 / 2) from normal form | a third each of D < 0, D = 0, D > 0 |
| | 3 | the same, normal form first, or a < 0 | as level 2 |
| | 4 | parameter: exactly one solution, find c (or b > 0); number | *x*² + b*x* + c with even b ≤ 20; a*x*² + b*x* + 9 with a ∈ {1, 4, 9} |
| | 5 | parameter range: two solutions for which c? choice "c < 9", "c > 9", "c ≤ 9", "c = 9" | b even ≤ 20, a = 1 |
| `eq.quad.word` | 1 | number riddles: "the product of two consecutive whole numbers is 132" → smaller number | solutions 5…20, the negative pair dropped |
| | 2 | rectangle with sides *x* and *x* + d, area A; ask width or length | d 1…8, sides up to 20 m |
| | 3 | path or frame of constant width around a rectangle (see section 11) | widths 0.5…3 m |
| | 4 | vertical throw *h*(*t*) = *h*₀ + *v*₀*t* − 5*t*²: when does the ball land? rounded, 2 decimals | *h*₀ 1…20 m, *v*₀ 5…25 m/s, *g* rounded to 10 m/s² |
| | 5 | price and sales: (number sold)·(price) = revenue, two prices possible; ask the higher or lower | CHF, whole francs |

**Avoid.** b = 0 or c = 0 at formula levels (year-9 methods are faster); a pair of opposite solutions
(the b-term vanishes); solutions 0 or ±1 too often; D a perfect square at levels 4–5 by accident;
bug values that coincide (`sign-of-b-kept` equals the correct set when the solutions are opposite);
word problems where both solutions make sense and the question does not say which one.

**Contexts.** Gardens, terraces and frames in m and m²; throws in physics (Kugelstossen, a ball from
a balcony); a school trip whose cost per person changes with the number of people; braking distance from
the driving-theory rule of thumb (section 11).

## 8. Ways to explain it

**A. Complete the square, then it is year 9 (first choice).** "*x*² − 6*x* + 5 = 0. Add 4 on both sides:
*x*² − 6*x* + 9 = 4, that is (*x* − 3)² = 4. You know this one: *x* − 3 = 2 or *x* − 3 = −2. The formula
is nothing but this trick done once with letters."

**B. Midpoint plus or minus a distance.** "The two solutions lie symmetric about −b/(2a). For
*x*² − 2*x* − 15 = 0 the midpoint is 1, the distance √64/2 = 4. So 1 − 4 = −3 and 1 + 4 = 5. If D is 0 the
distance is 0: one solution. If D is negative there is no distance at all: no solution."

**C. The recipe with a checklist.** "Normal form. a, b, c with their signs. D in brackets. Sign of D.
Two solutions, both with the whole numerator over 2a. Check one of them in the original equation."

## 9. Vocabulary

| EN | DE | FR | IT | RM *(check all)* |
|---|---|---|---|---|
| quadratic formula | Lösungsformel, Mitternachtsformel | formule de résolution (du second degré) *(check)* | formula risolutiva | furmla da soluziun |
| discriminant | Diskriminante | discriminant | discriminante | discriminanta |
| normal form (= 0) | Normalform, allgemeine Form | forme générale | forma normale | furma normala |
| completing the square | quadratische Ergänzung | complétion du carré *(check)* | completamento del quadrato | cumpletaziun quadratica |
| coefficient | Koeffizient | coefficient | coefficiente | coefficient |
| double solution | doppelte Lösung | solution double | soluzione doppia | soluziun dubla |
| real number | reelle Zahl | nombre réel | numero reale | dumber real |
| solution set | Lösungsmenge | ensemble des solutions | insieme delle soluzioni | quantitad da soluziuns |
| check (substitute back) | Probe | vérification | verifica | prova |

## 10. Open questions and sources

- **Answer kinds.** Does compound accept a fraction (3/2) per field, and can it compare unordered? If
  not, the ordering label stays. A real solution-set answer kind would serve this topic, `fn.quad.zeros`
  and `eq.ineq.quadratic` together (suggestion for core).
- **Build (2026-12-06).** Compound fields read decimals only and compare exactly, so no item asks for
  the ordered pair: levels 1–3 and 6 ask for the larger or smaller solution (number at level 1,
  expression elsewhere, so 3/2 and 1.5 both pass) or offer four solution sets; level 4 asks for one
  exact solution; level 5 and the throw ask for one solution rounded to two places (tolerance 0.01).
  Discriminant level 5 offers c < k, c > k, c ≤ k or c = k and c < b² (the `forgot-4a` option).
  Word level 5 is a concert ticket price (x francs, (N − kx) people) instead of the school trip. The
  parabola scene does not exist; the number line appears in the lesson on way B and in the summary.
- **pq-formula and Vieta:** taught in Swiss Gymnasien, or only the general formula *(check)*?
- **Name.** "Mitternachtsformel" is German usage; is it common in Switzerland, or "Lösungsformel" only
  *(check)*? French and Italian names *(check with native teachers)*.
- **Placement.** Some cantons teach the formula already in the last Sek I year for the
  Gymnasium-bound track *(check)*.
- **Sources read (2026-12-06):** docs/curriculum-notes.md section 7 (RLP 2024 summary),
  packs/math-ch-sek2/src/curriculum.ts, the year-9 note packs/math-ch/topics/eq-quadratic/theory.md.
  The rest is written from general knowledge of mathematics teaching. Not reviewed by a teacher.

## 11. Where it is used

| Years | Who | Situation | Numbers | Source |
|---|---|---|---|---|
| 10 | Gärtnerin EFZ / Gärtner EFZ, Garten- und Landschaftsbau | A gravel path of constant width around an 8 m × 5 m lawn uses 30 m² of gravel; how wide is it? | (8 + 2*x*)(5 + 2*x*) − 40 = 30 → 2*x*² + 13*x* − 15 = 0 → *x* = 1 m | common knowledge |
| 10 | Everyday: learner drivers | Rule of thumb: stopping distance = 3·(v/10) + (v/10)² m. Up to which speed is it at most 50 m? | u² + 3u − 50 = 0, u ≈ 5.73 → about 57 km/h | Swiss driving theory rule of thumb *(check current material)* |
| 10–11 | Sport, physics lessons | A shot put leaves the hand at 2 m height with 8 m/s straight up; when does it land? | 2 + 8*t* − 5*t*² = 0 → *t* ≈ 1.82 s | common knowledge (*g* rounded) |
| 10–12 | Step to later mathematics | Zeros of parabolas, quadratic inequalities, extrema in curve analysis, equations that reduce to quadratics (log, exp with substitution) | – | RLP 2024, 1.3 and 2.1–2.2 |
