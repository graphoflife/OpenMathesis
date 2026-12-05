---
topic: eq.quadratic
title: Quadratic equations
title_de: Quadratische Gleichungen
area: MA.1
years: [9, 9]
lp21: [MA.1.A.4.l]
skills: [eq.quadratic.pure, eq.quadratic.factored]
status: draft
---

## 1. The mathematics

A quadratic equation (quadratische Gleichung) contains the square of the unknown and no higher power:
*x*² = 49, *x*² − 5*x* = 0, *x*² + 5*x* + 6 = 0. In general a·*x*² + b·*x* + c = 0 with a ≠ 0. It has
two, one or no solutions, and the answer is always a solution set: L = {−7, 7}, L = {3}, L = { }.

- **Pure quadratic equations (reinquadratisch, `eq.quadratic.pure`)** have no *x*-term. Bring them to
  *x*² = d with equivalence transformations (3*x*² − 12 = 63 → 3*x*² = 75 → *x*² = 25). Then:
  - d > 0: two solutions, √d and −√d, because (−5)² = 25 as well as 5² = 25. Written *x*₁ = 5,
    *x*₂ = −5, or *x* = ±5, L = {−5, 5}.
  - d = 0: one solution, 0.
  - d < 0: no solution, because the square of a number is never negative (*x*² = −25, L = { }).
  - "Taking the root" is not a step done to both sides like the others: *x*² = 25 means
    *x* = 5 or *x* = −5. The same holds for a square of a bracket: (*x* − 3)² = 16 means *x* − 3 = 4 or
    *x* − 3 = −4, so L = {−1, 7}.
- **Product-zero rule (Satz vom Nullprodukt, `eq.quadratic.factored`).** A product is 0 exactly when at
  least one factor is 0 (3·0 = 0, but 3·4 is never 0). So (*x* − 3)(*x* + 5) = 0 means *x* − 3 = 0 or
  *x* + 5 = 0, and L = {−5, 3}. It works only with 0 on the other side: (*x* − 3)(*x* + 5) = 9 says
  nothing about the single factors, since 9 is 1·9, 3·3, 2·4.5 and so on.
- **Getting a product.** Bring every term to one side (… = 0), then factor (faktorisieren):
  - common factor (ausklammern): *x*² − 5*x* = 0 → *x*(*x* − 5) = 0 → L = {0, 5}. Dividing both sides by
    *x* is not allowed: *x* may be 0, and the solution 0 would be lost.
  - third binomial formula: *x*² − 9 = 0 → (*x* + 3)(*x* − 3) = 0 → L = {−3, 3}, the same as the pure
    method.
  - first or second binomial formula: *x*² − 6*x* + 9 = 0 → (*x* − 3)² = 0 → L = {3}, one (double)
    solution.
  - two brackets (Zweiklammeransatz): (*x* + p)(*x* + q) = *x*² + (p + q)·*x* + p·q, so for
    *x*² + 5*x* + 6 = 0 look for two numbers with sum 5 and product 6: 2 and 3. (*x* + 2)(*x* + 3) = 0,
    L = {−3, −2}. Only for a = 1; 2*x*² + 10*x* + 12 = 0 is divided by 2 first.
- **Check (Probe).** Put each solution into the original equation: (−2)² + 5·(−2) + 6 = 4 − 10 + 6 = 0.
- **Not part of this topic:** the quadratic formula (Lösungsformel, "Mitternachtsformel"). It solves
  every case but is not named by LP21 and belongs to a later Gymnasium phase (graph draft decision).
  Items are therefore built so that factoring or a square root of a perfect square always works.

## 2. Place in the curriculum

- **Before:** square roots of perfect squares and simple decimals (`root.square`); one-step equations
  (`eq.onestep`), and two-step undoing for 2*x*² − 3 = 47; factoring out (`term.factor`); binomial
  formulas and factoring with them (`term.binomial-formulas`, `term.factor.binomial`); multiplying two
  brackets (`term.binomial`, for the two-bracket method); integer arithmetic.
- **After:** zeros of quadratic functions (parabolas); the quadratic formula at the Gymnasium; motion
  in physics; equations that lead to quadratic ones (fractions with the unknown in the denominator).
  Pythagoras (MA.2, year 8) already uses *x*² = 144 → *x* = 12, there only with the positive root
  because *x* is a length.
- **School year:** 9 (curriculum notes: year 9, extended, grade unsure). `eq.quadratic.pure` at 9.3,
  `eq.quadratic.factored` at 9.6 after factoring with binomial formulas.
- **Tier:** extended. LP21 MA.1.A.4.l names quadratic equations solved by factoring, together with
  binomial formulas; the step lies after the cycle-3 Grundanspruch (A.4.k). Pure equations are not named
  separately; they combine the square root (A.1.i, A.3.i) with equations *(check)*.

## 3. How understanding develops

`eq.quadratic.pure`:
1. *x*² = d with d a perfect square from 4 to 225: *x*² = 49, *x*² = 121. Two solutions every time.
2. Isolate first, and meet the special cases: 3*x*² = 75; *x*² + 9 = 25; *x*² − 20 = 16; *x*² + 16 = 0
   (no solution); 5*x*² = 0 (one solution).
3. Two steps and rational solutions: 2*x*² − 3 = 47; 4*x*² = 9 (L = {−3/2, 3/2}); *x*² = 0.36
   (L = {−0.6, 0.6}).
4. A square of a bracket: (*x* − 3)² = 16 (L = {−1, 7}); (*x* + 2)² = 25 (L = {−7, 3});
   (*x* − 1)² = 0 (L = {1}).

`eq.quadratic.factored`:
1. The product is given: (*x* − 3)(*x* + 5) = 0; *x*(*x* − 4) = 0; (2*x* − 6)(*x* + 1) = 0.
2. Common factor: *x*² − 5*x* = 0; 3*x*² + 12*x* = 0 (L = {−4, 0}); *x*² = 7*x* (bring to one side).
3. Binomial formulas: *x*² − 49 = 0; 4*x*² − 25 = 0 (L = {−5/2, 5/2}); *x*² − 6*x* + 9 = 0 (L = {3});
   *x*² + 10*x* + 25 = 0 (L = {−5}).
4. Two brackets: *x*² + 5*x* + 6 = 0 (L = {−3, −2}); *x*² − *x* − 12 = 0 (L = {−3, 4});
   *x*² − 8*x* + 15 = 0 (L = {3, 5}).
5. Bring to "= 0" first: *x*(*x* + 2) = 24 (L = {−6, 4}); (*x* − 2)(*x* + 1) = 4 (L = {−2, 3});
   *x*² + 3*x* = 10 (L = {−5, 2}).

Each stage is one level. Stage 2 of `pure` (the cases with one or no solution) and stage 5 of `factored`
(the zero is not given) are the hurdles teachers expect.

## 4. Models and representations

| Model | Scene | Shows well | Breaks down |
|---|---|---|---|
| A square with a given area | `area-model` (planned, not in catalog v1) | *x*² = 49 as a square of area 49 with side 7 | A side is never negative, so the solution −7 is invisible; use it to say why contexts keep only one solution, and that the equation still has two |
| Number line, symmetric around 0 | `number-line` | 7 and −7 lie at the same distance from 0, and both squared give 49 | Does not help with factoring |
| Algebra tiles laid out to a rectangle | `area-model` (planned) | *x*² + 5*x* + 6 as one big square, 5 strips and 6 unit squares forming a rectangle (*x* + 2) by (*x* + 3): why sum 5 and product 6 | Negative p and q need a second colour; clumsy |
| Graph of *y* = *x*² with a horizontal line | none yet: needs the planned function-plot scene | Two crossings at height 49, one at 0, none at −25 | Belongs to functions; reading off is exact only at grid points |
| Table of squares | none yet (a table) | Which numbers give 49? Both 7 and −7 appear | Only perfect squares |

Use the number line and the table for the pure skill, the tile rectangle for two brackets, the graph as
an explanation variant once the scene exists.

## 5. Strategies and procedures

- **Pure:** isolate *x*² with the steps of `eq.linear`, then "plus or minus the root". Check the sign
  of d before taking the root: d < 0 means no solution, d = 0 one solution.
- **All others:** bring everything to one side so that the other side is 0; factor; set each factor to
  0; solve each small equation; check.
- **Which way to factor:**
  1. no number term (*x*² − 5*x*): factor out *x*;
  2. no *x*-term (*x*² − 9): third binomial formula, or the pure method;
  3. three terms with a square at both ends (*x*² − 6*x* + 9): first or second binomial formula;
  4. otherwise two brackets: list the factor pairs of the number term with their signs and take the pair
     whose sum is the coefficient of *x*.
- **Never divide by *x*** (or by a term with *x*): factor it out instead.
- **Read off with care:** from (*x* − 3) comes the solution +3, from (*x* + 5) the solution −5.

## 6. Typical mistakes

| Tag | Example | Thinking behind it | What helps |
|---|---|---|---|
| `eq.quadratic.pure.negative-root-lost` | *x*² = 49, so L = {7} | The root gives one number, so there is one solution | (−7)·(−7) = 49 too; number line |
| `eq.quadratic.pure.halved` | *x*² = 36, so *x* = 18 | Reads the square as doubling | *x*² = *x*·*x*; 18·18 = 324 |
| `eq.quadratic.pure.root-of-negative` | *x*² = −25, so L = {−5, 5} | Takes the root of the number and ignores the sign | (−5)² = +25; a square is never negative |
| `eq.quadratic.pure.root-of-summands` | *x*² + 9 = 25, so *x* + 3 = 5 and *x* = 2 | Takes the root of each summand | Check: 2² + 9 = 13; isolate *x*² first |
| `eq.quadratic.factored.signs-kept` | (*x* − 3)(*x* + 5) = 0, so L = {−3, 5} | Copies the numbers from the brackets | Ask each bracket "when is it 0?": *x* − 3 = 0 |
| `eq.quadratic.factored.zero-lost` | *x*² − 5*x* = 0, divided by *x*: L = {5} | Divides by *x* as by a number | Factor out *x*; check *x* = 0 |
| `eq.quadratic.factored.product-not-zero` | (*x* − 2)(*x* + 1) = 4, so *x* − 2 = 4 or *x* + 1 = 4, L = {3, 6} | Uses the zero rule with another number | 4 = 1·4 = 2·2 = …; expand and bring to 0 |

Rules for `bugs` (wrong answers are sets; drop a bug equal to the correct set or to an earlier bug):
- `eq.quadratic.pure.negative-root-lost`: after isolating, *x*² = d with d > 0 gives {√d};
  (*x* − m)² = d gives {m + √d}. `factored` items of the form *x*² − d = 0 also produce it.
- `eq.quadratic.pure.halved`: after isolating *x*² = d with d > 0: {d : 2}. (A student who reads
  a·*x*² as 2a·*x* gets the same value.)
- `eq.quadratic.pure.root-of-negative`: after isolating *x*² = d with d < 0 and |d| a perfect square:
  {−√|d|, √|d|}.
- `eq.quadratic.pure.root-of-summands`: *x*² + b = c with b and c perfect squares, 0 < b < c:
  {√c − √b}; *x*² − b = c with b and c perfect squares: {√c + √b}.
- `eq.quadratic.factored.signs-kept`: the correct set with every element negated ({0, 5} becomes
  {0, −5}). Dropped automatically when the set is symmetric ({−3, 3}).
- `eq.quadratic.factored.zero-lost`: only when 0 is a solution: the correct set without 0.
- `eq.quadratic.factored.product-not-zero`: only for items written (*x* + p)(*x* + q) = k with k ≠ 0
  (p may be 0, as in *x*(*x* + 2) = 24): {k − p, k − q}.

**Answer form.** The answer is a solution set, but there is no answer kind for a set of numbers (decision
log, phase 4). As built, an item does one of two things:

- **Choose the set.** Three or four solution sets to choose from, written L = {−3; 3} (semicolon between
  the elements, the empty set as L = { }). The options always mix sizes: the empty set is always there,
  and sets with one and with two elements are added, so the count of solutions is not given away. The
  bug sets above come first, then sets of other sizes.
- **Give one named solution.** "Give the positive (negative) solution" for *x*² = d, "the larger
  (smaller) solution" otherwise, with a number field labelled "*x* =" that takes a minus sign. Only for
  items with two whole solutions; about half of those items ask this way.

A set input (one field, "another solution", "no solution") is still the better form once the answer
kind exists. Context items (a side length, a time) ask for one number.

## 7. Good problems

- **Build from the solutions.** Pure: choose r from 2 to 15 and d = r², then wrap it (a·*x*² + b with
  a from 2 to 5 and b up to 50). Factored: choose r₁ and r₂ (integers −9 to 9), expand
  (*x* − r₁)(*x* − r₂) = *x*² − (r₁ + r₂)·*x* + r₁·r₂, and at stage 5 move a part to the other side.
- **Numbers.** Perfect squares up to 225; at pure stage 3 squares of halves, quarters and tenths
  (9/4, 0.36). Factored: solutions −9 to 9, number terms up to 72 in size.
- **Avoid.** d = 4 (the halved bug equals the root); r = 1 too often (*x*² = 1); r₁ = r₂ except in the
  binomial-formula items; r₂ = −r₁ in two-bracket items (that is the third binomial formula); the pair
  2 and 2 (sum equals product, so a mix-up stays hidden); non-perfect squares such as *x*² = 20, which
  need a calculator and rounding *(check whether they belong here)*; stage 5 items whose factors happen
  to give the right side by luck.
- **Surface forms.** Bare equation; "Which of these numbers solve …?" (choose all); check given
  candidates; the square-area picture; "Which way to factor?" (choice, never rated); number riddles ("The
  square of a number is three times the number": *x*² = 3*x*, L = {0, 3}); find the wrong line in a
  worked solution (top level only).
- **Contexts.** A square terrace or room of a given area; a round pond; a rectangle whose length is 2 m
  more than its width with area 24 m² (*x*(*x* + 2) = 24: width 4 m, the solution −6 dropped with a
  reason); braking distance (section 11). In contexts discuss why the negative solution is dropped; do not
  hide it.

## 8. Ways to explain it

**A. Which numbers squared give 49? (pure, first choice).** "*x*² = 49 asks: which numbers times
themselves give 49? 7·7 = 49, and (−7)·(−7) = 49 too. So there are two solutions. For *x*² = −25 there is
none: a number times itself is never negative."

**B. Zero is special (factored, first choice).** "If a product is 0, one factor must be 0. 3·4 is never 0,
but 3·0 is. So (*x* − 3)(*x* + 5) = 0 means: *x* − 3 = 0 or *x* + 5 = 0. Ask each bracket on its own:
when are you 0?"

**C. The rectangle puzzle (two brackets).** "*x*² + 5*x* + 6 is one big square, five strips and six small
squares. Lay them into a rectangle: the sides become *x* + 2 and *x* + 3. In numbers: which two numbers
add to 5 and multiply to 6?"

**D. The curve (for curious students, once the scene exists).** "Draw *y* = *x*². Where does the curve
reach the height 49? At 7 and at −7. It touches 0 only once and never reaches −25."

## 9. Vocabulary

| EN | DE | FR | IT | RM *(check all)* |
|---|---|---|---|---|
| quadratic equation | quadratische Gleichung | équation du second degré | equazione di secondo grado | equaziun quadratica |
| pure quadratic equation | reinquadratische Gleichung | équation du type *x*² = a *(check)* | equazione pura | equaziun quadratica pura |
| square root | Quadratwurzel | racine carrée | radice quadrata | ragisch quadrata |
| product-zero rule | Satz vom Nullprodukt | règle du produit nul | legge di annullamento del prodotto | regla dal product nulla |
| to factor | faktorisieren, in Faktoren zerlegen | factoriser | scomporre in fattori | factorisar |
| to factor out | ausklammern | mettre en évidence | raccogliere a fattor comune | metter avant parantesa |
| binomial formulas | binomische Formeln | identités remarquables | prodotti notevoli | formlas binomicas |
| solution set | Lösungsmenge | ensemble des solutions | insieme delle soluzioni | quantitad da soluziuns |
| double solution | doppelte Lösung | solution double | soluzione doppia | soluziun dubla |
| empty set | leere Menge | ensemble vide | insieme vuoto | quantitad vida |

## 10. Open questions and sources

- **Set notation.** L = {−7, 7} or {−7; 7}? With the decimal comma (fr-CH, it-CH) a semicolon is safer
  between elements. How is a double solution written (L = {3} or *x*₁ = *x*₂ = 3)?
- **Answer kind.** A solution-set answer would need a new answer kind in core (section 6). Until it
  exists, items offer sets to choose from or ask for one named solution (built in phase 4, batch B11).
- **As built in phase 4 (content batch B11).** Generators `eq.quadratic.pure.basic` (4 levels, the
  stages of section 3) and `eq.quadratic.factored.basic` (5 levels). Deviations from this note:
  - Set notation L = {−3; 3} with a semicolon in every locale; the letter is L in de-CH and rm, S in
    fr-CH, it-CH and en *(check with a teacher and native speakers)*.
  - Pure stage 3 uses halves, fifths and tenths only (4*x*² = 9 → *x*² = 2.25; *x*² = 0.36), shown as
    decimals; quarters (*x*² = 25/16 = 1.5625) are left out because of four decimals. The `halved` bug
    is only offered while d : 2 has at most two decimals.
  - `root-of-summands` items use legs of right triangles (*x*² + 9 = 25, *x*² − 16 = 9) besides
    *x*² + b = c with perfect squares.
  - Factored stage 3 allows *x*² − d = 0 with d up to 144, above the 72 of section 7.
  - In named-solution items, `signs-kept` is dropped when its value is the other correct solution.
  - Products of two brackets are rendered (*x* − 3) · (*x* + 5) with a dot, by core's rule for
    brackets; the usual (*x* − 3)(*x* + 5) would need a change in core.
  - The tile rectangle (way C) uses the `area-model` scene; the graph (way D) is not built (no
    function-plot scene).
  - The braking-distance card of section 11 is left out (its numbers are marked *(check)*).
- **Graph: two brackets.** `eq.quadratic.factored` stage 4 needs factoring *x*² + b·*x* + c into two
  brackets. `term.factor.binomial` (its prerequisite) only covers the binomial formulas, and
  `term.binomial` goes the other way. Suggest either a top level "two brackets" in
  `term.factor.binomial`, or a new extended skill (for example `term.factor.trinomial`, year 9.5, after
  `term.binomial` and `term.factor`), or teaching it inside stage 4 only. Is factoring *x*² + 5*x* + 6 in
  year 9 at all, or only binomial formulas and common factors *(check with a teacher and LP21 A.4.l)*?
- **Graph: pure.** Stage 3 (2*x*² − 3 = 47) is two steps of undoing; `eq.onestep` as the only equation
  prerequisite is thin. Both skills are extended, so adding `eq.linear` is possible *(suggestion)*.
  Stage 3 also needs roots of 9/4 and 0.36: does `root.square` cover them *(check)*?
- **Non-perfect squares** (*x*² = 20): exact √20, rounded 4.47, or not at all in year 9?
- **Squares of a bracket** ((*x* − 3)² = 16): taught in year 9 Sek, or later?
- **Sources read (2026-12-04):** the project's LP21 MA.1 map (own-words paraphrase of v-fe.lehrplan.ch
  and zh.lehrplan.ch, lp21-ma1.md), docs/curriculum-notes.md, the phase 4 skill graph draft and
  packs/math-ch/src/curriculum.ts, the eq-linear and term-simplify theory notes and generators,
  docs/authoring/scene-catalog.md. The rest is written from general knowledge of mathematics teaching,
  not from a specific textbook. Romansh and the terms marked above need a native speaker. Not yet
  reviewed by a teacher.

## 11. Where it is used

| Years | Who | Situation | Numbers | Source |
|---|---|---|---|---|
| 9 | Everyday: future learner drivers | The driving-theory rule of thumb: braking distance (v/10)² m. At what speed is it 36 m? And the stopping distance 3·(v/10) + (v/10)² = 40 m, with u = v/10: u² + 3u − 40 = 0, (u + 8)(u − 5) = 0 | 60 km/h; 50 km/h | Swiss driving theory rule of thumb *(check the current teaching material)* |
| 8–9 | Plattenlegerin EFZ | A square room has a floor of 20.25 m²; how long is a side? Only the positive solution is a length | *x*² = 20.25, *x* = 4.5 m | common knowledge |
| 9 | Gärtner EFZ, Garten- und Landschaftsbau | A round pond should cover 12.57 m²; which radius to mark out? | π·r² = 12.57, r² ≈ 4, r = 2 m | common knowledge |
| 9 | Everyday: swimming pool | How long does a jump from the 10 m platform last? (free fall, *g* ≈ 10 m/s²) | 5*t*² = 10, *t* ≈ 1.4 s | common knowledge |
| 9 | Step to later mathematics | Zeros of quadratic functions, the quadratic formula at the Gymnasium, motion in physics. Most real uses need the formula or a calculator; factoring is mainly the way into that | – | PLAN.md (quadratic formula dropped from the graph) |
