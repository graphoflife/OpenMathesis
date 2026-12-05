---
topic: term.expand
title: Expanding and factoring
title_de: Klammern auflösen und ausklammern
area: MA.1
years: [8, 9]
lp21: [MA.1.A.4.i, MA.1.A.4.j, MA.1.A.4.l, MA.1.C.1.h]
skills: [term.expand, term.factor, term.binomial, term.binomial-formulas, term.factor.binomial]
status: draft
---

## 1. The mathematics

- **Distributive law (Distributivgesetz).** *a*·(*b* + *c*) = *ab* + *ac* and *a*·(*b* − *c*) = *ab* − *ac*. A
  rectangle *a* high and *b* + *c* wide falls into two rectangles *ab* and *ac*. Students know it from mental
  arithmetic: 7·13 = 7·(10 + 3) = 70 + 21 = 91.
- **Expanding (ausmultiplizieren, Klammern auflösen).** Every summand in the bracket, with its sign, is multiplied
  by the factor: 3(*x* + 4) = 3*x* + 12; −2(*x* − 5) = −2*x* + 10; *x*(*x* + 3) = *x*² + 3*x*;
  2*a*(3*a* − *b*) = 6*a*² − 2*ab*.
- **Minus or plus before a bracket.** −(*a* − *b*) = (−1)·(*a* − *b*) = −*a* + *b*: every sign inside changes.
  +(*a* − *b*) = *a* − *b*: the brackets just go. 7*x* − (2*x* + 3) = 7*x* − 2*x* − 3 = 5*x* − 3.
- **Finished form after expanding:** expanded and fully collected (`term.collect`): a sum of monomials, no
  brackets, each kind once. The order of the summands is free. This is the checker's `collected` form
  (docs/specs/answers.md); a bracket left over or 3*x* + 5*x* uncollected is right value, wrong form.
- **Factoring out (ausklammern).** The distributive law read backwards: *ab* + *ac* = *a*(*b* + *c*). The largest
  common factor is the gcd of the coefficients times each variable that is in every summand, with its smallest
  exponent: 6*x* + 9 = 3(2*x* + 3); 4*x*² − 6*x* = 2*x*(2*x* − 3); 12*a*²*b* + 8*ab*² = 4*ab*(3*a* + 2*b*). A
  summand equal to the factor leaves 1: 5*x* + 5 = 5(*x* + 1). Finished form: fully factored, no common factor
  left in the bracket: 12*x* + 18 = 6(2*x* + 3), not 2(6*x* + 9). With a leading minus the negative factor is
  usually taken out: −4*x* − 8 = −4(*x* + 2) *(check)*.
- **Product of two sums (Binome multiplizieren).** (*a* + *b*)(*c* + *d*) = *ac* + *ad* + *bc* + *bd*: each summand
  of the first bracket times each of the second (the distributive law twice). The rectangle has four parts.
  (*x* + 3)(*x* + 5) = *x*² + 5*x* + 3*x* + 15 = *x*² + 8*x* + 15; (*x* − 2)(*x* + 7) = *x*² + 5*x* − 14.
- **Binomial formulas (binomische Formeln)**, special cases of that product:
  (*a* + *b*)² = *a*² + 2*ab* + *b*²; (*a* − *b*)² = *a*² − 2*ab* + *b*²; (*a* + *b*)(*a* − *b*) = *a*² − *b*².
  The middle term 2*ab* is the two equal rectangles in a square of side *a* + *b*; in the third formula +*ab* and
  −*ab* cancel. (*x* + 3)² = *x*² + 6*x* + 9; (2*x* − 5)² = 4*x*² − 20*x* + 25; (*x* + 4)(*x* − 4) = *x*² − 16.
  Mental arithmetic: 21² = 400 + 40 + 1 = 441; 19·21 = 20² − 1 = 399.
- **Factoring with the formulas** reads them backwards: *x*² − 49 = (*x* + 7)(*x* − 7); *x*² + 10*x* + 25 = (*x* + 5)²;
  9*a*² − 12*a* + 4 = (3*a* − 2)². Three summands form a square only if the outer ones are squares *p*², *q*² and
  the middle one is ±2*pq* (*x*² + 10*x* + 16 is not). A sum of two squares (*x*² + 9) cannot be factored. A common
  factor comes out first: 2*x*² − 18 = 2(*x*² − 9) = 2(*x* + 3)(*x* − 3).
- Expanding and factoring are one equality read in two directions, so each checks the other.

## 2. Place in the curriculum

- **Before:** `term.collect`, `term.mul` (3*x*·2*x* = 6*x*², −2·4*y* = −8*y*), `num.ops.laws` (distributive law
  with numbers), `int.muldiv` (signs), `pow.eval` (squares to 20²); `num.gcd` for `term.factor`.
- **Inside the topic:** `term.expand` → `term.factor`; `term.expand` → `term.binomial` → `term.binomial-formulas`
  → `term.factor.binomial` (which also needs `term.factor`).
- **After:** equations with brackets (`eq.brackets`), quadratic equations by factoring (`eq.quadratic.factored`),
  algebraic fractions (MA.1.A.4.m), quadratic functions, area formulas.
- **School year:** `term.expand` 8 (a number times a bracket in some textbooks already in 7 *(check)*);
  `term.factor` and `term.binomial` 8; the formulas and factoring with them 9 (curriculum-notes: 8–9).
- **LP21:** the distributive law is a bullet of MA.1.A.4.i without the Erweiterung mark; "expand and factor" is in
  MA.1.A.4.j, where every bullet is Erweiterung; the binomial formulas are in MA.1.A.4.l, after the Grundanspruch;
  operations with variables shown as areas are MA.1.C.1.h (Grundanspruch, the area model).
- **Tier:** `term.expand` basic, the other four extended. Read strictly, the basic part is the distributive law
  with a number factor (stages 1–3); a variable factor and two brackets in one term (stages 4–5) may already be
  A.4.j Erweiterung *(check; see section 10)*.

## 3. How understanding develops

`term.expand` (basic):
1. Number times bracket, all positive: 3(*x* + 4) = 3*x* + 12; 5(2*a* + 1) = 10*a* + 5; (*x* + 2)·4 = 4*x* + 8.
2. Minus in the bracket or a negative factor: 4(*x* − 3) = 4*x* − 12; −2(*x* + 5) = −2*x* − 10; −3(2*a* − 4) = −6*a* + 12.
3. Minus or plus before a bracket in a sum, then collect: 7*x* − (2*x* + 3) = 5*x* − 3; 4*a* + (*a* − 6) = 5*a* − 6;
   10 − (*x* − 4) = 14 − *x*; 5 − 2(*x* + 1) = 3 − 2*x*.
4. Variable factor: *x*(*x* + 3) = *x*² + 3*x*; 2*a*(3*a* − *b*) = 6*a*² − 2*ab*.
5. Two brackets, then collect: 3(*x* + 2) − 2(*x* − 1) = *x* + 8; 2(3*a* − 1) + 4(*a* + 2) = 10*a* + 6.

`term.factor` (extended):
1. A number factor from two summands: 6*x* + 9 = 3(2*x* + 3); 10*a* − 15 = 5(2*a* − 3).
2. A variable factor: *x*² + 4*x* = *x*(*x* + 4); 3*ab* − 5*a* = *a*(3*b* − 5).
3. Number and variable, three summands: 4*x*² − 6*x* = 2*x*(2*x* − 3); 2*x*³ + 4*x*² − 6*x* = 2*x*(*x*² + 2*x* − 3).
4. A summand that becomes 1, a negative factor: 5*x* + 5 = 5(*x* + 1); *a*² − *a* = *a*(*a* − 1); −4*x* − 8 = −4(*x* + 2).

`term.binomial` (extended):
1. (*x* + *a*)(*x* + *b*) with positive numbers: (*x* + 3)(*x* + 5) = *x*² + 8*x* + 15, with the area model.
2. With minus: (*x* − 2)(*x* + 7) = *x*² + 5*x* − 14; (*x* − 3)(*x* − 4) = *x*² − 7*x* + 12.
3. Coefficients, two variables: (2*x* + 1)(3*x* − 4) = 6*x*² − 5*x* − 4; (*a* + 2*b*)(3*a* − *b*) = 3*a*² + 5*ab* − 2*b*².

`term.binomial-formulas` (extended):
1. *x* and a number: (*x* + 3)² = *x*² + 6*x* + 9; (*x* − 5)² = *x*² − 10*x* + 25; (*x* + 4)(*x* − 4) = *x*² − 16.
2. Coefficients and two variables: (2*x* − 5)², (3*a* + 2*b*)² = 9*a*² + 12*ab* + 4*b*²; (4 − *y*)(4 + *y*) = 16 − *y*².
3. Missing parts and mental arithmetic: (*x* + □)² = *x*² + 10*x* + □; 21², 49² = 2401, 31·29 = 899.

`term.factor.binomial` (extended):
1. Difference of squares: *x*² − 49 = (*x* + 7)(*x* − 7); 4*a*² − 9 = (2*a* + 3)(2*a* − 3).
2. Squares: *x*² + 10*x* + 25 = (*x* + 5)²; *x*² − 6*x* + 9 = (*x* − 3)²; 9*a*² − 12*a* + 4 = (3*a* − 2)².
3. Common factor first, and "not factorable": 2*x*² − 18 = 2(*x* + 3)(*x* − 3); 3*x*² + 12*x* + 12 = 3(*x* + 2)²; *x*² + 9.

Each stage is one level. The hurdles a teacher would name: the minus before a bracket (stage 3 of `term.expand`)
and the middle term (stage 1 of `term.binomial-formulas`).

**As built (phase 4).** One generator per skill, one level per stage. `term.expand` stages 4 and 5 are marked
extended (section 10, tier). Missing-part forms mix in where one number is asked: 3(*x* + □) = 3*x* + 12 at
`term.expand` stage 1; 6*x* + 9 = 3(□) and □(2*x* + 3) at `term.factor`; the middle coefficient
(*x* + 3)(*x* + 5) = *x*² + □*x* + 15 at `term.binomial` stages 1–2 (not ±1); (*x* + 5)² = *x*² + □*x* + 25,
(*x* + □)² = *x*² + 6*x* + 9 and *x*² − □ = (*x* + 6)(*x* − 6) next to mental arithmetic (20² to 90² ± 1 or 2,
91·89) at `term.binomial-formulas` stage 3. `term.binomial` leaves out squares and (*p* + *q*)(*p* − *q*) (they
belong to the formulas) and needs a middle term. The formulas use only *x*, *y*, *m*, *n* in items, so *a* and *b*
stay the letters of the formulas. `term.factor.binomial` stage 3 is a choice of four ("factor as far as
possible"): the full factorisation, the common factor only (2(*x*² − 9)), a formula slip and "not factorable";
about one item in ten is a sum of squares, where "not factorable" is right. It is a choice because the form check
accepts 2(*x*² − 9) as factored (section 10). Stages 1–2 ask for the product, checked as `factored`.

## 4. Models and representations

| Model | Scene | Shows well | Breaks down |
|---|---|---|---|
| Area model: rectangle split into parts | planned `area-model` | 3(*x* + 4) as 3*x* and 12; (*x* + 3)(*x* + 5) as four parts; (*a* + *b*)² as *a*², *b*² and two *ab*: the middle term is visible | Negative summands have no area; (*a* − *b*)² as "cut away" confuses |
| Multiplication grid (Malkreuz) | planned `area-model` as a grid without proportions | Every with every, also with minus: row *x*, −2 and column *x*, 7 give *x*², 7*x*, −2*x*, −14 | Bookkeeping only, no meaning |
| Arcs (Bögen) from the factor to each summand | none yet *(candidate: step decoration)* | One arc, one product; the forgotten second product shows as a missing arc | Busy with two brackets of three summands |
| Algebra tiles | planned `area-model` | Factoring *x*² + 5*x* + 6 by laying a rectangle (*x* + 2) by (*x* + 3) | Negative tiles are clumsy |
| Check with a number | none yet (a table) | *x* = 4: (*x* + 3)² = 49 but *x*² + 9 = 25; the gap 24 is the middle term | Refutes, never proves |

Start with the area model for stage 1 and for the first binomials, switch to the grid as soon as minus signs
appear, and keep the number check as the habit for every result.

## 5. Strategies and procedures

- **Arcs, then collect.** Draw an arc from the factor to each summand, write one product per arc with its sign,
  then collect. With two brackets: four arcs, every summand with every summand. Teach first.
- **Minus before a bracket = times (−1):** every sign inside flips. Write the step out until it is safe.
- **Factoring:** gcd of the coefficients, then each common variable with its smallest exponent; divide every
  summand; check by expanding. Ask "Is anything still common inside the bracket?"
- **Binomial formulas:** "first squared, twice the product, last squared"; the sign of the middle term is the sign
  in the bracket, the last term is always +. For (*a* + *b*)(*a* − *b*) the middle terms cancel.
- **Factoring with formulas:** common factor first; two summands with minus → third formula; three summands →
  are the outer ones squares and is the middle twice their product?
- **Check with a number** that is not 0, 1 or 2 (*x* = 3 or 4), for expanding and for factoring.

## 6. Typical mistakes

| Tag | Example | Thinking behind it | What helps |
|---|---|---|---|
| `term.expand.first-only` | 3(*x* + 4) = 3*x* + 4 | The factor stands next to the first summand, so only that one is multiplied | Arcs; area model: the 4-part of the rectangle is also 3 high |
| `term.expand.sign-kept` | −(*a* − *b*) = −*a* − *b*; 7*x* − (2*x* + 3) = 5*x* + 3; −2(*x* − 5) = −2*x* − 10 | The brackets are removed and the signs inside copied; only the first summand gets the minus | (−1)·( ); one arc with its sign to each summand |
| `term.expand.left-to-right` | 5 − 2(*x* + 1) = 3(*x* + 1) = 3*x* + 3 | Subtracts first: Punkt vor Strich forgotten in front of a bracket | Underline the product 2(*x* + 1) first; check with *x* = 3 |
| `term.factor.one-dropped` | 5*x* + 5 = 5*x*; *a*² − *a* = *a*·*a* | "5 divided by 5 leaves nothing" | Check by expanding: 5·*x* is not 5*x* + 5; 5 = 5·1 |
| `term.factor.first-only-divided` | 6*x* + 9 = 3(2*x* + 9) | Divides only the first summand by the factor | Check by expanding: 6*x* + 27 |
| `term.binomial.firsts-and-lasts` | (*x* + 3)(*x* + 5) = *x*² + 15 | Multiplies first with first and last with last | Four arcs; the grid has four cells |
| `term.binomial.last-sign` | (*x* − 2)(*x* + 7) = *x*² + 5*x* + 14 | Sign rule lost in the last product | Grid cell (−2)·7 = −14 |
| `term.binomial-formulas.middle-missing` | (*x* + 3)² = *x*² + 9; (*x* − 3)² = *x*² − 9 | Squares each summand, as if (*ab*)² = *a*²*b*² held for sums | Area model: two rectangles 3*x* are missing; check *x* = 4 |
| `term.binomial-formulas.middle-not-doubled` | (*x* + 3)² = *x*² + 3*x* + 9 | Knows there is a middle term, forgets that the rectangle comes twice | Write (*x* + 3)(*x* + 3) with four arcs |
| `term.binomial-formulas.last-sign` | (*x* − 3)² = *x*² − 6*x* − 9 | The minus of the bracket is carried to every term | (−3)·(−3) = +9 in the grid |
| `term.binomial-formulas.coefficient-not-squared` | (2*x* + 5)² = 2*x*² + 20*x* + 25 | The exponent is applied to the letter only (as `pow.laws.coefficient-not-raised`) | (2*x*)² = 2*x*·2*x* = 4*x*² |
| `term.factor.binomial.difference-as-square` | *x*² − 49 = (*x* − 7)² | Mixes the second and third formula | Expand back: (*x* − 7)² = *x*² − 14*x* + 49 |
| `term.factor.binomial.sign-ignored` | *x*² − 6*x* + 9 = (*x* + 3)² | Takes the roots of the outer terms and ignores the middle sign | Expand back; the middle sign is the sign in the bracket |
| `term.factor.binomial.sum-of-squares` | *x*² + 9 = (*x* + 3)² | Two squares are seen, so a formula is applied | Expand back: 6*x* appears; a sum of squares cannot be factored |

Rules for `bugs` (wrong answers are expressions, matched by equivalence; drop a bug equivalent to the answer or to
an earlier bug):
- `term.expand.sign-kept`: for a negative factor −*k* or a minus before a bracket: the first summand correct, every
  later summand *k*·|*s*| with the sign written inside the bracket. List it before `first-only`: for a plain minus
  before a bracket the two rules give the same expression, and that is a sign mistake.
- `term.expand.first-only`: *k*·(*s*₁ + *s*₂ + …) → *k*·*s*₁ + *s*₂ + … (later summands as written); also for
  (*s*₁ + *s*₂)·*k*. With several brackets, apply it to each.
- `term.expand.left-to-right`: for *c* ± *k*(*B*) with *c* a number: (*c* ± *k*)·*B* expanded.
- `term.factor.one-dropped`: a summand equal to the factor (up to sign) becomes 0 in the bracket: 5*x* + 5 → 5*x*.
- `term.factor.first-only-divided`: *k*·(*s*₁/*k* + *s*₂ + …).
- `term.binomial.firsts-and-lasts`: (*a* + *b*)(*c* + *d*) → *ac* + *bd*.
- `term.binomial.last-sign`: the correct expansion with a negative constant *bd* replaced by |*bd*|.
- `term.binomial-formulas.middle-missing`: (*p* ± *q*)² → *p*² ± *q*²; (*p* + *q*)(*p* − *q*) has no middle term,
  so not used there.
- `term.binomial-formulas.middle-not-doubled`: (*p* ± *q*)² → *p*² ± *pq* + *q*².
- `term.binomial-formulas.last-sign`: (*p* − *q*)² → *p*² − 2*pq* − *q*².
- `term.binomial-formulas.coefficient-not-squared`: for *p* = *c*·*x* with *c* ≠ ±1: first term *c*·*x*², rest correct.
- `term.factor.binomial.difference-as-square`: *p*² − *q*² → (*p* − *q*)².
- `term.factor.binomial.sign-ignored`: *p*² − 2*pq* + *q*² → (*p* + *q*)².
- `term.factor.binomial.sum-of-squares`: only in "factor if possible" items with *p*² + *q*²: (*p* + *q*)².
- Missing parts and mental arithmetic (as built): the same rules give numbers. The middle box of a binomial is 0
  for `firsts-and-lasts`; the middle box of a formula is *q* for `middle-not-doubled`; 21² gives 401, 421 and, for
  19² = (20 − 1)², 359 for `middle-missing`, `middle-not-doubled` and `last-sign`. In the choice of
  `term.factor.binomial` stage 3 the options carry the tags: *k*(*p* − *q*)² for a difference, *k*(*p* + *q*)² for
  *p*² − 2*pq* + *q*², (*p* + *q*)² for a sum of squares.

Also seen, not tagged yet: *x*(*x* + 3) = 2*x* + 3*x* (*x*·*x* = 2*x*, a `term.mul` slip); 2*x*² − 18 factored
only as 2(*x*² − 9) at `term.factor.binomial`. Right value, wrong form (not mistakes): 12*x* + 18 = 2(6*x* + 9)
(not fully factored), (*x* + 5)(*x* + 5) for (*x* + 5)² (accepted), a bracket left in an expansion (`notCollected`).

## 7. Good problems

- **Numbers.** Factors −9 to 9 (±1 only as a minus or plus before a bracket); coefficients inside brackets 1 to 9;
  binomials with numbers 1 to 12; formulas with *q* ≤ 12 and coefficients of *x* from 1 to 5; result coefficients
  at most 150. Factoring: common factor 2 to 12, the bracket's coefficients coprime.
- **Build from the factored form.** Choose factor and bracket (or the two binomials), expand to get the item. For
  factoring items the student sees the expanded form; for expanding items the factored one.
- **Avoid.** A summand 0 or a factor 1 in a bracket; items where a bug is equivalent to the answer; more than one
  "not factorable" item in ten; letters that look like digits or signs (*z*, *t*, *o*, *l*, *s*, *g*, *q*);
  "fruit salad" readings of letters; × next to letters in the en locale (use ·); fractions before the top level.
- **Satisfying.** 19·21 = 399; 99² = 9801; (*x* + 1)² − *x*² = 2*x* + 1, the odd numbers between squares; a frame
  whose area comes out the same both ways.
- **Surface forms.** Expand; factor; missing part (3(*x* + □) = 3*x* + 12; *x*² − □ = (*x* + 6)(*x* − 6)); fill a
  Malkreuz; match equivalent terms; check with a number; find the mistake; mental arithmetic with the formulas;
  the area of a figure as a term in two ways.
- **Contexts.** Four people each pay a ticket *x* and a drink of Fr. 3.–: 4(*x* + 3) = 4*x* + 12; a square garden
  of side *x* grown by 2 m in length and width: (*x* + 2)² = *x*² + 4*x* + 4, the extra area is 4*x* + 4, not 4;
  a border around a picture or a table top; buying 6 items at Fr. 4.95 in the head.

## 8. Ways to explain it

**A. Area (first choice).** "3(*x* + 4) is a rectangle 3 high and *x* + 4 wide. It falls into a part 3 by *x* and a
part 3 by 4. Together 3*x* + 12. No part of the rectangle is left out, so the 4 is multiplied by 3 as well."

**B. Every with every.** "The factor in front multiplies every summand in the bracket: one arc to each. With two
brackets, each summand of the first goes to each summand of the second: two times two arcs, four products."

**C. Test with a number.** "Is (*x* + 3)² = *x*² + 9? Take *x* = 4: 7² = 49, but 16 + 9 = 25. The 24 that is missing
is 2·3·4, the middle term 6*x*."

**D. Backwards (for factoring).** "Factoring is expanding backwards. Which factor is in every summand? 6*x* = 3·2*x*
and 9 = 3·3, so 6*x* + 9 = 3(2*x* + 3). Expand to check."

## 9. Vocabulary

| EN | DE | FR | IT | RM *(check all)* |
|---|---|---|---|---|
| distributive law | Distributivgesetz | distributivité | proprietà distributiva | lescha distributiva |
| to expand | ausmultiplizieren, Klammern auflösen | développer | sviluppare, moltiplicare | multiplitgar ora |
| to factor out | ausklammern | mettre en évidence | raccogliere a fattore comune | metter avant la parantesa |
| to factorise | faktorisieren | factoriser | scomporre in fattori | factorisar |
| common factor | gemeinsamer Faktor | facteur commun | fattore comune | factur cuminaivel |
| binomial | Binom | binôme | binomio | binom |
| binomial formulas | binomische Formeln | identités remarquables *(check: produits remarquables)* | prodotti notevoli | furmlas binomicas |
| middle term | mittleres Glied *(check)* | double produit | doppio prodotto | commember central |
| difference of squares | Differenz von Quadraten | différence de deux carrés | differenza di quadrati | differenza da quadrats |
| bracket | Klammer | parenthèse | parentesi | parantesa |

## 10. Open questions and sources

- **Form check for factoring (engine).** A factoring answer is equivalent to the item's own term, so the checker
  accepts 6*x* + 9 typed back unchanged. Needed: a `factored` form: a product; no sum factor with a common factor
  in all its summands; at `term.factor.binomial` also no sum factor that matches a binomial formula. Until it
  exists, factoring items need missing-part forms (6*x* + 9 = 3(□)) with the bracket checked as `collected`.
  **Built in phase 4:** core's `isFactored` checks the first two conditions and the generators use it. It
  accepts 1(*x*² − 49) and 2(*x*² − 9) (no check for a sum that still matches a formula), so
  `term.factor.binomial` stage 3 is a choice. A stricter check would let stage 3 ask for the product.
- **Built in phase 4, scenes:** the Malkreuz is the `area-model` scene with `cross`; its text description
  reads a negative part as "+ −2" (scene catalog). Arcs are explained in words only (no step decoration yet).
  The check with a number is in feedback and lessons, not as a table scene.
- Is −4(*x* + 2) required, or is 4(−*x* − 2) also fully factored? Is (*x* + 5)(*x* + 5) accepted for (*x* + 5)²?
  *(teacher decision)*
- **Tier (graph):** LP21 places the distributive law in A.4.i (basic) but "expand and factor" in A.4.j
  (Erweiterung). Proposal: keep `term.expand` basic for a number factor (stages 1–3) and move the variable factor
  and two brackets (stages 4–5) into an extended skill, or mark those levels extended *(decide)*.
- **Graph:** `term.factor` needs dividing a monomial by a monomial (12*a*²*b* : 4*a* = 3*ab*), which no skill
  covers (`term.mul` multiplies only); suggest a stage there or a prerequisite. `eq.quadratic.factored` also uses
  `term.factor` (*x*² − 5*x* = 0), which it reaches through `term.factor.binomial`.
- Do Swiss textbooks say "Binome multiplizieren" and teach the formulas in year 8 or 9? Which word for the middle
  term? French "identités remarquables" or "produits remarquables" in Suisse romande?
- Romansh and the terms marked above need a native speaker. Scene names refer to the planned catalog.
- Sources read 2026-12-04: the project's own-words LP21 MA.1 map (made from v-fe.lehrplan.ch and zh.lehrplan.ch;
  I did not open lehrplan.ch myself), docs/curriculum-notes.md, docs/specs/answers.md, docs/architecture/core.md,
  `packages/core/src/answer.ts` (form checks), the term-simplify and pow-basics notes. Written from general
  knowledge of mathematics teaching, not from a specific textbook. Not yet reviewed by a teacher.

## 11. Where it is used

| Years | Who | Situation | Numbers | Source |
|---|---|---|---|---|
| 7–8 | Everyday | Paying for 6 items at Fr. 4.95 in the head: 6·(5 − 0.05) | 30 − 0.30 = Fr. 29.70 | common knowledge |
| 8 | Detailhandelsfachmann EFZ | Tells a customer the price of 4 articles at Fr. 19.90 without a calculator | 4·20 − 4·0.10 = Fr. 79.60 | common knowledge |
| 8–9 | Landschaftsgärtnerin EFZ | A path 1 m wide around a square lawn of side *x*: paving area (*x* + 2)² − *x*² = 4*x* + 4 | *x* = 12 m: 52 m² | common knowledge |
| 8–9 | Schreiner EFZ | A border 5 cm wide around a square panel of side *x* cm: (*x* + 10)² − *x*² = 20*x* + 100 | *x* = 80: 1700 cm² | common knowledge |
| 9 | Kauffrau EFZ | A gross price with 8.1 % VAT: *x* + 0.081*x* = 1.081*x*, the net price factored out | Fr. 200.– net: Fr. 216.20 | Swiss standard VAT rate since 2024, common knowledge |
| 9 | Step to later mathematics | Solving *x*² − 5*x* = 0 as *x*(*x* − 5) = 0; quadratic equations and functions | | `eq.quadratic.factored`, Gymnasium |
