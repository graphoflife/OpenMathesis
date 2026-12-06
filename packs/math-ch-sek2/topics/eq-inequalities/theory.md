---
topic: eq.inequalities
title: Inequalities
title_de: Ungleichungen
area: MA.1
years: [10, 10]
lp21: []
skills: [eq.ineq.linear, eq.ineq.quadratic]
status: draft
---

## 1. The mathematics

An inequality (Ungleichung) compares two terms with <, ≤, > or ≥. Its solution set (Lösungsmenge) is
usually infinite: 3*x* − 5 < 7 holds for every *x* < 4, so L = {*x* ∈ ℝ | *x* < 4}, in interval notation
]−∞; 4[ *(check which notation Swiss Gymnasien use first)*.

- **Equivalence transformations (Äquivalenzumformungen) for inequalities.** Adding or subtracting the
  same term on both sides keeps the direction. Multiplying or dividing by a *positive* number keeps it.
  Multiplying or dividing by a *negative* number reverses it: −2*x* ≥ −6 → *x* ≤ 3. Why: 2 < 5, but
  −2 > −5; multiplying by −1 mirrors the number line at 0 and swaps the order. Swapping the two sides
  also reverses the sign (4 > *x* means *x* < 4).
- **Never multiply by a term with unknown sign** (such as *x*), because the direction would depend on *x*.
- **Strict and non-strict.** < and > exclude the boundary (Randpunkt), ≤ and ≥ include it. Equality is
  the boundary case: solving 3*x* − 5 = 7 gives the boundary 4; the inequality says on which side.
- **Linear inequalities (`eq.ineq.linear`)** a·*x* + b ⋚ c·*x* + d always end as *x* < r, *x* ≤ r,
  *x* > r, *x* ≥ r, or as "all *x*" (0 < 5) or "no *x*" (0 > 5) when the *x*-terms cancel.
- **Quadratic inequalities (`eq.ineq.quadratic`)** a*x*² + b*x* + c ⋚ 0. Look at the parabola
  *y* = a*x*² + b*x* + c: the inequality asks where it lies above or below the *x*-axis.
  - Find the zeros *x*₁ < *x*₂ (`eq.quad.formula`).
  - a > 0 (opens up): negative *between* the zeros, positive *outside*. So *x*² − *x* − 6 < 0
    (zeros −2 and 3) gives −2 < *x* < 3, and *x*² − *x* − 6 > 0 gives *x* < −2 or *x* > 3.
  - a < 0: the other way round; or multiply by −1 and reverse the sign first.
  - D = 0: the parabola touches the axis once. *x*² − 6*x* + 9 > 0: all *x* except 3;
    *x*² − 6*x* + 9 ≤ 0: only *x* = 3.
  - D < 0: no zeros; the sign is the sign of a everywhere. *x*² + 2*x* + 5 > 0: all *x*;
    *x*² + 2*x* + 5 < 0: no *x*.
- **Sign chart (Vorzeichentabelle).** In factored form (*x* + 2)(*x* − 3) < 0 the product is negative
  where exactly one factor is negative. The same idea solves products of linear factors and, later,
  fractional inequalities *(not in this topic)*.
- **The pure case:** *x*² < 9 means −3 < *x* < 3, not *x* < ±3 and not *x* < 3; *x*² ≥ 9 means *x* ≤ −3
  or *x* ≥ 3.

## 2. Place in the curriculum

- **Framework:** RLP 2024 Grundlagenfach, Lerngebiet 1 Arithmetik und Algebra, Teilgebiet 1.3
  Gleichungen: inequalities are named among the basic competences (BfKA).
- **Before:** `eq.brackets` (8.3) and `eq.linear` (7.8) for linear inequalities; the number line and
  comparing negative numbers; for quadratic ones `eq.quad.formula` (10.2) and the parabola picture
  (`fn.quad.zeros`, 10.5) *(suggestion: add `fn.quad.zeros` as a prerequisite of `eq.ineq.quadratic`;
  the graph is the main explanation)*.
- **After:** domains of functions with roots and logarithms (`fn.domain`, √(6 − 2*x*) needs
  6 − 2*x* ≥ 0), monotonicity and curvature in curve analysis (*f*'(*x*) > 0), estimates in sequences
  and limits, linear optimisation *(not in the RLP list)*.
- **Years and tiers:** `eq.ineq.linear` 10.1 basic; `eq.ineq.quadratic` 10.7 extended (the RLP names
  inequalities in general; whether quadratic ones are basic is open *(check with a teacher)*).

## 3. How understanding develops

1. What a solution of an inequality is: test numbers ("Is 2 a solution of 3*x* − 5 < 7?").
2. One-step inequalities with positive factors: *x* + 4 > 9, 3*x* ≤ 12.
3. The reversal: dividing by a negative number; −2*x* ≥ −6.
4. Two sides with *x*, brackets, fractions: 2(*x* − 3) > 5*x* + 3 → *x* < −3.
5. Word problems: "at least", "at most", "more than", and the largest or smallest whole number.
6. Quadratic: pure cases *x*² < d, then factored form, then normal form with zeros, then a < 0 and the
   special cases D = 0 and D < 0.

## 4. Models and representations

| Model | Scene | Shows well | Breaks down |
|---|---|---|---|
| Number line with a ray, open or filled boundary dot | `number-line` (rays and open dots needed *(check the scene can draw them)*) | Infinite solution set; < vs ≤ as open vs filled dot | Two-part sets (*x* < −2 or *x* > 3) need two rays |
| Mirror at 0 | `number-line` | Why multiplying by −1 reverses the order: 2 < 5 but −2 > −5 | Only for the sign rule |
| Balance scale tipped to one side | none (picture) | Adding and removing the same keeps the tilt | Has no picture for negative factors; drop it after level 2 |
| Parabola and the *x*-axis | function-plot scene (planned *(check)*) | Above / below the axis; between / outside the zeros | Needs the zeros first; reading off only at grid points |
| Sign chart | none (a table) | Product of two factors, signs per interval | Becomes a recipe without meaning if taught first |

## 5. Strategies and procedures

- **Linear:** solve like an equation (`eq.linear`), with one extra rule: reverse the sign when
  multiplying or dividing by a negative number. Prefer moving *x*-terms to the side where the
  coefficient stays positive: 7 − 2*x* ≥ 1 → 6 ≥ 2*x* → 3 ≥ *x* → *x* ≤ 3, with no reversal at all.
- **Check with one number** on each side of the boundary: *x* = 0 in 7 − 2*x* ≥ 1 gives 7 ≥ 1, true, so
  0 must be in the set.
- **Quadratic:** (1) bring everything to one side: … ⋚ 0; (2) if a < 0, multiply by −1 and reverse;
  (3) zeros; (4) sketch the parabola (up, through the zeros); (5) read between or outside; (6) boundary
  in or out by ≤ or <.
- **Do not divide by *x*:** *x*² > 4*x* → *x*² − 4*x* > 0 → *x*(*x* − 4) > 0 → *x* < 0 or *x* > 4.

## 6. Typical mistakes

| Tag | Example | Thinking behind it | What helps |
|---|---|---|---|
| `eq.ineq.linear.sign-not-reversed` | 7 − 2*x* ≥ 1 → *x* ≥ 3 | Treats it like an equation | Test *x* = 0; mirror picture |
| `eq.ineq.linear.reversed-for-negative-number` | 3*x* > −12 → *x* < −4 | Reverses whenever a minus sign appears | Only the factor you divide by counts |
| `eq.ineq.linear.strictness-changed` | 3*x* − 5 < 7 → *x* ≤ 4 | ≤ and < seen as the same | Test the boundary: 3·4 − 5 < 7? |
| `eq.ineq.linear.moved-without-sign` | 7 − 2*x* ≥ 1 → −2*x* ≥ 8 → *x* ≤ −4 | Moves 7 without changing its sign | Subtract 7 on both sides, written out |
| `eq.ineq.linear.boundary-as-integer` | Largest whole *x* with 3 − 2*x* > −7? → 5 | Gives the boundary although it is excluded | Is 5 itself a solution? |
| `eq.ineq.quadratic.inside-outside-swapped` | *x*² − *x* − 6 < 0 → *x* < −2 or *x* > 3 | Guesses the side; or reads the parabola upside down | Sketch; test *x* = 0 |
| `eq.ineq.quadratic.one-side-only` | *x*² < 9 → *x* < 3 | Takes the root as in an equation and forgets −3 | (−5)² = 25 > 9: is −5 a solution? |
| `eq.ineq.quadratic.a-negative-not-reversed` | −*x*² + *x* + 6 > 0 → *x* < −2 or *x* > 3 | Multiplies by −1 and keeps the sign | Same rule as linear: negative factor reverses |
| `eq.ineq.quadratic.divided-by-x` | *x*² > 4*x* → *x* > 4 | Divides by *x* as by a number | Test *x* = −1: 1 > −4 is true |
| `eq.ineq.quadratic.no-zeros-no-solution` | *x*² + 2*x* + 5 > 0 → no solution | No zeros feels like "nothing" | The parabola lies wholly above the axis |

Rules for `bugs` (linear items reduce to *x* ⋚ r; quadratic items to a set type and boundaries; drop a
bug equal to the correct answer or to an earlier bug):
- `sign-not-reversed`: only when the last step divides by a negative coefficient: boundary r, direction
  opposite (< ↔ >, ≤ ↔ ≥), strictness kept.
- `reversed-for-negative-number`: only when the coefficient is positive and the other side negative:
  boundary r, direction opposite.
- `strictness-changed`: boundary r, direction kept, < ↔ ≤ and > ↔ ≥.
- `moved-without-sign`: for b + a·*x* ⋚ c (or a·*x* + b ⋚ c): boundary (c + b)/a, direction handled
  correctly for the sign of a.
- `boundary-as-integer`: largest/smallest whole number items with a strict sign and an integer
  boundary r: r. With a non-integer r, the integer on the wrong side: ⌈r⌉ for "largest" (correct ⌊r⌋),
  ⌊r⌋ for "smallest" (correct ⌈r⌉).
- `inside-outside-swapped`: the other type with the same boundaries and the same strictness (between
  ↔ outside: −2 < *x* < 3 ↔ *x* < −2 oder *x* > 3).
- `one-side-only`: *x*² < d → *x* < √d; *x*² > d → *x* > √d (same strictness).
- `a-negative-not-reversed`: only a < 0: the solution set of −(a*x*² + b*x* + c) ⋚ 0 with the sign
  kept. It gives the same set as `inside-outside-swapped`; on a < 0 items record this tag instead.
- `divided-by-x`: a*x*² ⋚ b*x* with a > 0: *x* ⋚ b/a (same sign), the part beyond 0 lost.
- `no-zeros-no-solution`: D < 0 and the correct set "all *x*": "no *x*"; and the reverse.

## 7. Good problems

**Answer design (no set or interval input exists).**
- **Choose the set (choice), default.** Four or five options written *x* < 4, *x* ≥ 4, −2 < *x* < 3,
  *x* < −2 oder *x* > 3 (the word "or" localised), "alle *x*", "kein *x*". Options always include both
  directions or both types, so the shape is not given away; bug sets first.
- **Boundary plus direction.** Two parts: a **number** field "boundary" and a **choice** of <, ≤, >, ≥.
  This needs an item with a number part and a choice part *(check whether compound can hold a choice;
  if not, use the set choice with the boundary as distractor source)*.
- **Two boundaries (compound).** For quadratics, after the type is fixed by the item ("the solution set
  is an interval between two numbers"), ask both ends, smaller first. Used only at a level where the
  type was asked before, so the hint is not a give-away.
- **Whole numbers (number).** "Largest whole number that solves …", "How many whole numbers solve
  *x*² − *x* − 6 < 0?" (−1, 0, 1, 2: 4). Checks boundary and strictness at once.
- **Test a number (choice yes/no).** Level 1 only.

| Skill | Level | Item family | Numbers |
|---|---|---|---|
| `eq.ineq.linear` | 1 | is *x* = n a solution? yes/no; one-step with positive factor (set choice) | integers −20…20 |
| | 2 | divide by a negative number: −3*x* < 12 → *x* > −4; distractors from both reversal bugs | coefficients −9…−2, integer boundary |
| | 3 | two steps and *x* on both sides: 5 − 2*x* ≤ 3*x* − 10 → *x* ≥ 3 | integer boundary −10…10 |
| | 4 | brackets and fractions: *x*/2 − 1 ≤ (*x* + 4)/3 → *x* ≤ 14; boundary + direction | boundaries integers or halves |
| | 5 | whole-number questions and word problems (section 11): marks, subscriptions, budgets | CHF, Swiss marks 1–6 |
| | 6 | special results "all *x*" / "no *x*": 2(*x* + 1) > 2*x* + 5 | – |
| `eq.ineq.quadratic` | 1 | pure: *x*² < d, *x*² ≥ d (set choice) | d a perfect square 4…144 |
| | 2 | factored form (*x* − p)(*x* − q) ⋚ 0, a = 1 | p, q integers −9…9 |
| | 3 | normal form with a = 1, integer zeros; set choice or two boundaries | as `eq.quad.formula` level 1 |
| | 4 | a < 0, common factor *x* (*x*² > 4*x*), and rational zeros | zeros integers or halves |
| | 5 | D = 0 and D < 0 mixed in: "alle *x*", "kein *x*", "nur *x* = 3", "alle *x* ausser 3" | a third special cases |
| | 6 | root boundaries: *x*² − 2*x* − 1 ≤ 0 → 1 − √2 ≤ *x* ≤ 1 + √2; count of whole numbers | d ∈ {2, 3, 5, 7} |

**Avoid.** Boundary 0 at levels 1–3 (the reversal test becomes invisible); coefficient −1 only (students
learn "change all signs"); items where the bug set equals the correct set; quadratic items with
symmetric zeros (−3 and 3) outside level 1, since they hide `one-side-only`; mixing "oder" and "und" in
choices without explaining it once in the lesson.

**Contexts.** Swiss marks: three tests 3.5, 4 and 3.5, which mark is needed for an average of at least
4? (11 + *x*)/4 ≥ 4 → *x* ≥ 5. A ski season pass for CHF 480 against day passes at CHF 65: from how many
days is the pass cheaper? 65*n* > 480 → *n* ≥ 8. Mobile phone plans, a class trip budget, the stopping
distance limit (section 11).

## 8. Ways to explain it

**A. Like an equation, with one extra rule (first choice).** "Solve 7 − 2*x* ≥ 1 like an equation:
−2*x* ≥ −6. Now you divide by −2, a negative number, so the sign turns round: *x* ≤ 3. Check with 0:
7 ≥ 1, true, and 0 ≤ 3. Fits."

**B. The mirror.** "Multiplying by −1 mirrors the number line at 0. 2 lies left of 5; −2 lies right of
−5. What was smaller is now bigger, so < becomes >."

**C. Where is the parabola below the axis?** "*x*² − *x* − 6 < 0 asks where the parabola is below the
*x*-axis. It opens upwards and crosses at −2 and 3, so it is below in between: −2 < *x* < 3. For > 0 it
is the two outer parts."

## 9. Vocabulary

| EN | DE | FR | IT | RM *(check all)* |
|---|---|---|---|---|
| inequality | Ungleichung | inéquation | disequazione | inegualitad |
| less than / greater than | kleiner als / grösser als | plus petit que / plus grand que | minore di / maggiore di | pli pitschen che / pli grond che |
| at most / at least | höchstens / mindestens | au plus / au moins | al massimo / almeno | maximalmain / almain |
| to reverse the inequality sign | das Ungleichheitszeichen umkehren | changer le sens de l'inégalité | invertire il verso della disuguaglianza | invertir il segn |
| boundary point | Randpunkt, Grenze | borne *(check)* | estremo | punct da cunfin |
| interval | Intervall | intervalle | intervallo | interval |
| solution set | Lösungsmenge | ensemble des solutions | insieme delle soluzioni | quantitad da soluziuns |
| sign chart | Vorzeichentabelle | tableau de signes | tabella dei segni | tabella da segns |
| all real numbers | alle reellen Zahlen | tous les nombres réels | tutti i numeri reali | tut ils dumbers reals |

## 10. Open questions and sources

- **Notation.** Set-builder L = {*x* ∈ ℝ | *x* < 4}, intervals ]−∞; 4[ (French-style brackets, common in
  Switzerland) or (−∞, 4)? In choices the app shows the inequality form *x* < 4, which every locale
  reads. Separator in intervals with the decimal comma: semicolon *(check)*.
- **Answer kinds.** A two-part item (number + choice) or an interval answer kind would make the
  boundary-plus-direction form direct; a set-of-intervals kind would serve quadratic items.
- **Tier of quadratic inequalities** (extended here) and whether the sign chart is taught in year 10
  *(check with a Gymnasium teacher)*.
- **Prerequisite** `fn.quad.zeros` for `eq.ineq.quadratic` (see section 2), suggestion only.
- **Build (2026-12-06), deviations.** No number-plus-choice item and no set answer exist: every
  "boundary plus direction" item is a set choice (all four signs at the boundary, the bug sets
  tagged); the "two boundaries (compound)" form is not used, the count of whole solutions is asked
  instead. Linear level 5 mixes whole-number questions with word problems (marks, ski pass, heaters
  at 230 V and 10/13/16 A); level 6 is "all x" / "no x" only. Quadratic level 4 mixes a < 0
  (a = −1 or −2), a·x² ⋚ k·x and half zeros; level 5 mixes touching parabolas, D < 0 and normal
  items. No number-line or parabola scene (the parabola scene does not exist yet); explanations are
  in words. Quadratic counting items carry no bug tags.
- **Sources read (2026-12-06):** docs/curriculum-notes.md section 7, packs/math-ch-sek2/src/curriculum.ts,
  packs/math-ch/topics/eq-quadratic/theory.md. Otherwise general knowledge. Not reviewed by a teacher.

## 11. Where it is used

| Years | Who | Situation | Numbers | Source |
|---|---|---|---|---|
| 10 | Everyday: students | Which mark is needed on the last test for an average of at least 4? | 3.5, 4, 3.5 → *x* ≥ 5 | Swiss marks 1–6 |
| 10 | Everyday: winter sport | Season pass or day passes: from how many days does the pass pay off? | CHF 480 vs CHF 65 per day → 8 days | invented prices *(check typical prices)* |
| 10 | Elektroinstallateurin EFZ / Elektroinstallateur EFZ | How many 600 W heaters may run on a circuit fused at 10 A and 230 V? | 600*n* ≤ 2300 → *n* ≤ 3 | common knowledge *(check typical fuse ratings)* |
| 10 | Everyday: learner drivers | Up to which speed is the stopping distance 3*u* + *u*² (u = v/10) at most 40 m? | *u*² + 3*u* − 40 ≤ 0 → *u* ≤ 5 → at most 50 km/h | Swiss driving theory rule of thumb *(check)* |
| 10–12 | Step to later mathematics | Domains of roots and logarithms, where a function increases (*f*'(*x*) > 0), error bounds | – | RLP 2024, 1.3 and 2.1–2.2 |
