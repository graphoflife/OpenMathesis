---
topic: eq.systems
title: Systems of linear equations
title_de: Lineare Gleichungssysteme
area: MA.1
years: [9, 9]
lp21: [MA.1.A.4.m]
skills: [eq.system]
status: draft
---

## 1. The mathematics

A linear equation in two variables, such as 2*x* + 3*y* = 19, has infinitely many solutions: every pair
(*x* | *y*) that makes it true, for example (2 | 5), (5 | 3), (8 | 1). Two such equations together form a
system of equations (Gleichungssystem). A solution of the system is a pair that makes both equations
true at the same time. The equations are numbered I and II and written one under the other:

| | |
|---|---|
| I | 2*x* + 3*y* = 19 |
| II | *x* − *y* = 2 |

The pair (5 | 3) solves the system: 2·5 + 3·3 = 19 and 5 − 3 = 2. The solution set is L = {(5 | 3)}.
The order in a pair is fixed: first *x*, then *y*.

- **The idea of every method.** Combine the two equations into a new equation with only one variable,
  solve it as in `eq.linear`, then put the value back into one of the equations to get the other
  variable (zurück einsetzen), and check the pair in both original equations (Probe).
- **Substitution (Einsetzungsverfahren).** Solve one equation for one variable and put that term, in
  brackets, into the other equation. From II: *x* = *y* + 2. Into I: 2(*y* + 2) + 3*y* = 19, so
  5*y* + 4 = 19 and *y* = 3; back into II: *x* = 3 + 2 = 5.
- **Equating (Gleichsetzungsverfahren).** Solve both equations for the same variable and set the two
  terms equal. For *y* = 2*x* − 1 and *y* = −*x* + 8: 2*x* − 1 = −*x* + 8, so *x* = 3 and *y* = 5. It is
  substitution in the special case that both equations are already solved.
- **Equal coefficients, addition (Additionsverfahren).** Multiply one or both equations so that one
  variable gets opposite coefficients, then add the equations. II·3: 3*x* − 3*y* = 6. I + II:
  5*x* = 25, so *x* = 5, and from II *y* = 3. With equal coefficients one subtracts instead.
- **Why adding equations is allowed.** For the solution pair, each side of I is the same number, and so
  is each side of II. Adding equal numbers to equal numbers gives equal numbers. The step can be undone
  (subtract II again), so no solution is lost and none is gained.
- **Picture.** Each equation is a straight line in the coordinate plane (I: *y* = −2/3·*x* + 19/3,
  II: *y* = *x* − 2). The solution is the point where the lines cross. Two lines cross once (exactly one
  solution), are parallel (no solution: *x* + *y* = 5 and *x* + *y* = 7 lead to 0 = 2), or are the same
  line (every pair on it: *x* + *y* = 5 and 2*x* + 2*y* = 10 lead to 0 = 0). With a₁·*x* + b₁·*y* = c₁
  and a₂·*x* + b₂·*y* = c₂ there is exactly one solution when a₁·b₂ − a₂·b₁ ≠ 0.

## 2. Place in the curriculum

- **Before:** linear equations by equivalence transformations (`eq.linear`); collecting like terms
  (`term.collect`); expanding a bracket with a factor, which substitution always needs
  (`term.expand`, `eq.brackets`; not yet a listed prerequisite, see section 10); integer arithmetic.
  For the picture: coordinates and linear functions (MA.3, not yet in the graph).
- **After:** intersection points of linear functions; word problems with two unknowns in physics,
  chemistry and economics; at the Gymnasium systems with three variables, the Gauss method and matrices.
- **School year:** 9 (curriculum notes: year 9, extended, grade unsure). LP21 MA.1.A.4.m is the last
  step of A.4 and names 2×2 linear systems.
- **Tier:** extended. MA.1.A.4.m has no Erweiterung mark, but it lies after the cycle-3 Grundanspruch
  (A.4.k), which the project reads as extended. Basic-track students meet two conditions at once only
  through tables and trying.

## 3. How understanding develops

`eq.system` is one skill with six levels:

1. **A pair, both equations.** "Is (4 | 1) a solution of 2*x* + 3*y* = 11 and *x* + *y* = 6?" (no: the
   second fails). Find the pair from two tables of natural pairs: *x* + *y* = 9 and *x* − *y* = 3 give
   (6 | 3).
2. **One equation already solved:** *y* = 2*x* and *x* + *y* = 15 give (5 | 10); *y* = *x* + 3 and
   2*x* + *y* = 18 give (5 | 8). Both solved for *y* (equating): *y* = 2*x* − 1 and *y* = −*x* + 8 give
   (3 | 5). Natural solutions.
3. **Ready to add or subtract:** *x* + *y* = 12 and *x* − *y* = 4 (add: (8 | 4)); 3*x* + 2*y* = 18 and
   *x* + 2*y* = 10 (subtract: (4 | 3)).
4. **Multiply one equation first:** 2*x* + 3*y* = 19 and *x* − *y* = 2 (II·3, (5 | 3));
   4*x* + 3*y* = 5 and 2*x* − *y* = 5 (II·3, (2 | −1)). Negative coefficients and values from here.
5. **Free choice of method:** both equations multiplied (3*x* + 4*y* = 10 and 2*x* − 3*y* = 18: I·3 and
   II·4, (6 | −2)); substitution with a bracket (3*x* − 2*y* = 4 and *y* = 2*x* − 1, (−2 | −5)); an
   equation not in standard form (2*x* = 3*y* + 1 and *x* + *y* = 8, (5 | 3)).
6. **Word problems:** tickets, coins, mixtures (section 7); set up both equations, solve, answer.

Every solution is a pair of integers, natural up to level 3 and from −10 to 10 at levels 4–5. Level 2
connects directly to `eq.linear`; level 3 is where the new idea (adding equations) appears; level 4 is
the real hurdle, because the student must decide what to multiply. The special cases (no solution,
infinitely many) are not a level until a teacher confirms they are taught *(check)*.

## 4. Models and representations

| Model | Scene | Shows well | Breaks down |
|---|---|---|---|
| Two shopping baskets with prices | none (text, or a small table) | Addition method: two baskets that differ only by 2 Gipfeli differ in price by the price of 2 Gipfeli | Only positive amounts; no help for multiplying equations |
| Two tables of pairs | none yet (a table) | Each equation alone has many pairs; the solution is the pair in both tables | Only small natural solutions |
| Two lines in a coordinate plane | none yet: needs the planned coordinate-plane / function-plot scene | The solution as a crossing point; parallel lines mean no solution | Reading off is exact only at grid points; it is not a method for arbitrary numbers |
| Balance scales with two kinds of boxes | `balance-scale` has one variable only | Taking one scale's contents from the other | Would need a second box type in the scene schema; negative numbers impossible; not worth it |

Use the baskets and the tables for levels 1–3, then the written methods alone. The line picture belongs
to an explanation variant as soon as the coordinate scene exists.

## 5. Strategies and procedures

- **Choose the method from the form** (teach in this order, after the table of level 1):
  1. one equation already solved for a variable (*y* = …, *x* = …): substitution;
  2. both solved for the same variable: equating;
  3. both in standard form a·*x* + b·*y* = c: addition.
- **Addition, step by step:** number the equations; choose the variable whose coefficients are easier
  to match; multiply to opposite coefficients (the least common multiple of the two coefficients);
  write the operation next to the line ("II·3", "I + II"); add; solve; put the value back into the
  simpler original equation; check the pair in both original equations; write L = {(*x* | *y*)}.
- **Prefer adding over subtracting.** Multiply by a negative number to get opposite coefficients;
  subtracting a whole equation is where most sign mistakes happen.
- **Substitution:** the inserted term always goes into brackets: 3*x* − 2·(2*x* − 1) = 4.
- **Check in both original equations,** not in the multiplied ones: a slip in multiplying is caught
  only there.
- **Word problems:** name both unknowns with meaning and unit ("*x*: number of adult tickets"), find two
  facts in the text, one equation each.

## 6. Typical mistakes

| Tag | Example | Thinking behind it | What helps |
|---|---|---|---|
| `eq.system.subtraction-sign` | 3*x* + 2*y* = 12 and 3*x* − *y* = 3; I − II gives *y* = 9, pair (−2 \| 9) | Subtracts what is written: 2*y* − *y*, as if the minus of −*y* were not there | Write I + (−1)·II; prefer opposite coefficients and adding |
| `eq.system.substitution-bracket-missing` | 3*x* − 2*y* = 4 and *y* = 2*x* − 1: 3*x* − 2·2*x* − 1 = 4, pair (−5 \| −11) | Puts the term in without brackets; only its first summand gets the factor | Always write the inserted term in brackets |
| `eq.system.right-side-not-multiplied` | II *x* − *y* = 2 times 3 written as 3*x* − 3*y* = 2; then 5*x* = 21 | Multiplies only the terms with letters | Multiply every summand on both sides; arrows from the factor |
| `eq.system.pair-swapped` | (3 \| 5) instead of (5 \| 3) | Writes the values in the order they were found | First *x*, then *y*; label the values before writing the pair |

Rules for `bugs`. Bring the item to standard form I: a₁·*x* + b₁·*y* = c₁, II: a₂·*x* + b₂·*y* = c₂
with solution (*s* | *t*). Every bug is a pair of rational numbers; its second value comes from putting
the first wrong value back into the equation the plan uses (I unless stated). Drop a bug whose pair has
no single solution, equals (*s* | *t*), or equals an earlier bug.
- `eq.system.subtraction-sign`: only when the plan eliminates by subtracting II from I and a remaining
  term of II is negative. Every term of II is subtracted as if it were positive: the remaining
  coefficient is b₁ − |b₂| and the constant c₁ − |c₂| (with *x* and *y* exchanged when *y* is
  eliminated). *y* = (c₁ − |c₂|) : (b₁ − |b₂|), then *x* from I. Example: 9 : 1 = 9, 3*x* + 18 = 12.
- `eq.system.substitution-bracket-missing`: for an item with *y* = m·*x* + q (q ≠ 0) and
  a·*x* + b·*y* = c with b ≠ 1: *x* = (c − q) : (a + b·m), then *y* = m·*x* + q. Skip if a + b·m = 0.
  Example: (4 + 1) : (3 − 4) = −5, *y* = −11.
- `eq.system.right-side-not-multiplied`: when the plan multiplies an equation by k ≠ ±1, the wrong pair
  is the solution of the other equation together with the multiplied one whose right side stayed
  unchanged (equivalently, its right side divided by k). Example: I with *x* − *y* = 2/3 gives
  (21/5 | 53/15).
- `eq.system.pair-swapped`: (*t* | *s*). Skip if *s* = *t*.

A pair with one value right (for example *x* right after a slip in putting back) is not a tag: the
feedback says which value is right and asks to check the other.

**Answer form.** The answer is a pair, but there is no answer kind for an ordered pair (decision log,
phase 4). As built, an item does one of three things:

- **Give one value.** "What is *x*?" (or *y*) with one number field labelled "*x* =" or "*y* =" that
  takes a minus sign. The other value of the pair is the `pair-swapped` bug.
- **Choose the pair.** Three or four pairs to choose from, written (5 | 3): the solution, the bug pairs
  above, then whole pairs near the solution. About three items in ten at levels 2–5 ask this way.
- **Level 1.** Either "Is (4 | 1) a solution?" with four fixed options (yes, both hold; no, only I
  holds; no, only II holds; no, neither holds), or "Which pair fits both equations?" with four pairs.

Word problems (level 6) ask for one quantity, with the unit or the name after the field ("Erwachsene",
"Fr."). A pair input (two fields "*x* =", "*y* =", or two named fields in word problems) is still the
better form once the answer kind exists.

## 7. Good problems

- **Build from the solution.** Choose (*s* | *t*) first, then the coefficients, and compute
  c₁ = a₁·*s* + b₁·*t* and c₂ = a₂·*s* + b₂·*t*. Reject a₁·b₂ − a₂·b₁ = 0. For level 3 make one pair of
  coefficients equal or opposite; for level 4 make one coefficient a multiple of the other (2 or 3
  times); for level 5 choose coefficients with a least common multiple up to 20.
- **Numbers.** Levels 1–3: *s*, *t* from 1 to 12, coefficients 1–5, constants up to 60. Levels 4–5:
  *s*, *t* from −10 to 10, coefficients −9 to 9 (not 0), multipliers 2–5, every number in every line at
  most 200 in size. Level 6: natural answers that fit the context (tickets up to 300, prices in whole
  francs or 50 Rp.).
- **Avoid.** *s* = *t* (the pair cannot show the order, and the swap bug disappears); 0 as a value
  before level 4; coefficients that are all 1 from level 4 on; one equation a multiple of the other;
  intermediate numbers above 200; word problems quicker by guessing than by the method.
- **Satisfying results.** The elimination step ends in a clean line such as 5*x* = 25; about one item in
  four at levels 4–5 has a negative value.
- **Surface forms.** Bare system with I and II; "Is (4 | 1) a solution?"; complete two tables of pairs;
  enter the missing step ("I + II", "II·3"); word problem to system to pair; read the crossing point of
  two drawn lines and check it (once the coordinate scene exists); find the wrong line in a worked
  solution (top level only).
- **Contexts.** Entry tickets to a museum in Bern: adults 18 Fr., children 8 Fr., 45 people paid 560 Fr.
  (20 adults, 25 children); 17 coins of 2 Fr. and 5 Fr. worth 55 Fr. (10 and 7); a coffee blend from two
  sorts at 24 Fr. and 36 Fr. per kg; Gipfeli and coffee at the school kiosk; two numbers with a given
  sum and difference. Avoid age puzzles: they feel artificial. A letter is always a number (the number
  of adult tickets), never an object ("*a* for adults").

## 8. Ways to explain it

**A. Two baskets (first choice, addition method).** "Basket I: 3 Gipfeli and 2 coffees cost 15 Fr.
Basket II: 1 Gipfeli and 2 coffees cost 11 Fr. The baskets differ only by 2 Gipfeli, and the prices by
4 Fr. So one Gipfeli costs 2 Fr. Basket II then says: 2 coffees cost 9 Fr., one costs 4.50 Fr."
Then: "Subtracting basket II from basket I is exactly I − II."

**B. Put in what you know (substitution).** "Equation II says: *x* is the same as *y* + 2. So wherever
*x* stands in equation I, we may write (*y* + 2) instead. Now equation I has only *y* in it, and that
is an equation we can solve."

**C. Two lines meet (picture, once the scene exists).** "All pairs that fit equation I lie on one line,
all pairs that fit equation II on another. The pair that fits both is where the lines cross. Parallel
lines never cross: then no pair fits both."

**D. Two tables (level 1).** "List pairs for *x* + *y* = 9: (0 | 9), (1 | 8), … and for *x* − *y* = 3:
(3 | 0), (4 | 1), … The pair in both lists is (6 | 3)."

## 9. Vocabulary

| EN | DE | FR | IT | RM *(check all)* |
|---|---|---|---|---|
| system of equations | Gleichungssystem | système d'équations | sistema di equazioni | sistem d'equaziuns |
| pair (of numbers) | Zahlenpaar | couple (de nombres) | coppia (di numeri) | pèr da dumbers |
| substitution method | Einsetzungsverfahren | méthode de substitution | metodo di sostituzione | metoda da substituziun |
| equating method | Gleichsetzungsverfahren | méthode de comparaison *(check)* | metodo del confronto | metoda da cumparegliaziun |
| addition method | Additionsverfahren | méthode de combinaison linéaire, par addition *(check)* | metodo di riduzione *(check)* | metoda d'addiziun |
| to eliminate | eliminieren | éliminer | eliminare | eliminar |
| to substitute back | zurück einsetzen | remplacer dans l'autre équation | sostituire nell'altra equazione | remplazzar enavos |
| intersection point | Schnittpunkt | point d'intersection | punto d'intersezione | punct d'intersecziun |
| coefficient | Koeffizient | coefficient | coefficiente | coefficient |
| solution set | Lösungsmenge | ensemble des solutions | insieme delle soluzioni | quantitad da soluziuns |

## 10. Open questions and sources

- **Pair notation.** L = {(5 | 3)}, (5; 3) or (5/3)? The slash collides with fractions and the comma
  with the decimal comma in fr-CH and it-CH. Which form do Swiss Sek textbooks use, per language?
- **Step notation.** Is "II·3" and "I + II" next to the lines the usual Swiss form?
- **Methods.** Do Swiss Sek textbooks teach all three methods, and which first? Is the graphical method
  taught in MA.1 here or later with linear functions (MA.3)?
- **Special cases.** Are systems with no solution or infinitely many solutions part of year 9?
- **Answer kind.** A pair answer would need a new answer kind in core (section 6). Until it exists,
  items ask for one value or offer pairs to choose from (built in phase 4, batch B11).
- **As built in phase 4 (content batch B11).** Generator `eq.system.basic` with six levels, the stages
  of section 3. Lessons `eq.system.two-baskets` (ways D and A) and `eq.system.put-in` (way B, then
  multiplying one equation). Deviations from this note:
  - Pair notation (5 | 3) in every locale, the solution set L = {(5 | 3)} with L in de-CH and rm, S in
    fr-CH, it-CH and en *(check with a teacher and native speakers)*.
  - Step notation: the multiplied lines are labelled "I · 3", "II · (−2)" in a two-line array; "I + II"
    and "I − II" are said in the step text, not written next to a line.
  - Level 1 "Is it a solution?" has four options (both, only I, only II, neither) instead of yes / no,
    so the student says which equation fails.
  - When two plans are equally short, the explanation prefers a positive and smaller multiplier;
    adding after a negative multiplier is still preferred over subtracting (section 5).
  - Bug pairs are shown as options only if both values have at most one decimal and are at most 60 in
    size; the extra options are whole pairs near the solution, so no option gives itself away.
  - Word contexts: museum tickets, coins (2 Fr. and 5 Fr.), the school kiosk (Gipfeli and Kakao, prices
    in half francs, example prices) and two numbers from their sum and difference. No mixture problems
    in the generator; mixtures appear on the use cards.
  - Not built: the special cases (no solution, infinitely many), the surface forms "enter the missing
    step", "find the wrong line" and reading a crossing point, and way C (needs the coordinate-plane
    scene).
  - Use cards: concert (everyday), coffee blend (trade, the prices are examples), solution mix (trade),
    circuit (study, without numbers). The feed mixture is left out because its numbers are marked
    *(check)*.
- **Graph.** Substitution always needs a bracket with a factor (b·(m·*x* + q)), and level 5 needs a
  negative factor before a bracket. Suggest adding `eq.brackets` (or at least `term.expand`) as a
  prerequisite of `eq.system`. A linear-functions skill (MA.3) would be a natural companion once it
  exists.
- **Sources read (2026-12-04):** the project's LP21 MA.1 map (own-words paraphrase of v-fe.lehrplan.ch
  and zh.lehrplan.ch, lp21-ma1.md), docs/curriculum-notes.md, the phase 4 skill graph draft, the
  eq-linear and term-simplify theory notes and generators, docs/authoring/scene-catalog.md. The rest is
  written from general knowledge of mathematics teaching, not from a specific textbook. Romansh and the
  terms marked above need a native speaker. Not yet reviewed by a teacher.

## 11. Where it is used

| Years | Who | Situation | Numbers | Source |
|---|---|---|---|---|
| 9 | Everyday: class treasurer | After a school concert the cash box and the ticket count are known; how many adult and how many child tickets were sold? | 18 Fr. and 8 Fr., 45 tickets, 560 Fr.: 20 and 25 | common knowledge |
| 9 | Detailhandelsfachmann EFZ in a coffee shop | Blending two coffees into a house blend with a target price | 24 Fr./kg and 36 Fr./kg to 12 kg at 28 Fr./kg: 8 kg and 4 kg | common knowledge |
| 9 | Landwirtin EFZ | Mixing a basic feed and a protein concentrate to the protein content the animals need (Mischungsrechnen) | 10 % and 40 % protein to 600 kg with 16 %: 480 kg and 120 kg | common knowledge *(check with agricultural training material)* |
| 9 | Laborant EFZ, Fachrichtung Chemie | Mixing two solutions to a required concentration | 5 % and 25 % to 400 ml of 10 %: 300 ml and 100 ml | common knowledge |
| 9 | Elektroingenieurin (FH or ETH) | Two unknown currents in a circuit with two loops: Kirchhoff's rules give two linear equations | voltages of 12 V and 9 V, resistances of a few ohms | common knowledge |
| 9 | Step to later mathematics | Crossing points of linear functions; larger systems, the Gauss method and matrices at the Gymnasium | – | PLAN.md phase roadmap |
