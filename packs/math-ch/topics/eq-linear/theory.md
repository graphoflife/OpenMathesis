---
topic: eq.linear
title: Linear equations
title_de: Lineare Gleichungen
area: MA.1
years: [7, 8]
lp21: [MA.1.A.4.h, MA.1.A.4.j]
skills: [eq.onestep, eq.linear]
status: draft
---

## 1. The mathematics

An equation (Gleichung) states that two terms have the same value: 3*x* + 5 = 2*x* − 4. A number is a
solution (Lösung) if both sides have the same value when it is put in for *x*. Solving means finding all
solutions; together they form the solution set (Lösungsmenge), here L = {−9}. In a linear equation the
variable appears only to the first power: no *x*², no *x* in a denominator.

- **Equivalence transformations (Äquivalenzumformungen)** change the equation but not its solutions:
  add or subtract the same number or term on both sides; multiply or divide both sides by the same number
  other than 0; rewrite one side as an equivalent term (collect, expand a bracket).
- **Why they are safe.** If two sides are equal, they stay equal after the same change. And every one of
  these changes can be undone (−5 by +5, :3 by ·3), so no solution is lost and none is gained.
  Multiplying by 0 cannot be undone: it turns any equation into 0 = 0. That is why it is excluded.
- **Notation.** The operation applied to both sides is written to the right of the line after a vertical
  bar; the next line shows the result. The aim is a line of the form *x* = number.

  | Equation | Step |
  |---|---|
  | 3*x* + 5 = 2*x* − 4 | \| −2*x* |
  | *x* + 5 = −4 | \| −5 |
  | *x* = −9 | |

- **Brackets.** 4(*x* − 2) = 12. Expand: 4*x* − 8 = 12 | +8, then 4*x* = 20 | :4, so *x* = 5. Or divide
  first: *x* − 2 = 3 | +2, so *x* = 5.
- **Check (Probe).** Put the solution into both sides of the original equation:
  3·(−9) + 5 = −22 and 2·(−9) − 4 = −22. Equal, so −9 is the solution.
- **How many solutions.** Every linear equation can be brought to the form *a*·*x* = *b*. If *a* ≠ 0 there
  is exactly one solution, *b* : *a*. If *a* = 0 there is none (0 = 7) or every number is a solution
  (0 = 0). These two special cases are not part of this topic's levels *(check)*.
- **One-step equations** (`eq.onestep`): *x* + 7 = 12, *x* − 4 = 9, 3*x* = 21, *x* : 4 = 5. One inverse
  operation solves them, and that operation is exactly one equivalence transformation. In year 6 they are
  solved by trying or undoing; in year 7 the same equations introduce the bar notation.

## 2. Place in the curriculum

- **Before:** evaluating terms (`term.evaluate`, for the check); collecting like terms (`term.collect`);
  integer arithmetic (`int.addsub`, `int.mul`, `int.div`); equations solved by trying or undoing in year
  6; expanding a bracket with a number factor (`term.expand`, for stage 4).
- **After:** equations from word problems; rearranging formulas (Formeln umstellen); linear functions
  (where two lines meet); systems of linear equations (year 9); inequalities; equations with fractions.
- **School year:** 7 *(check: some textbooks place it in 8)*. `eq.onestep` repeats year-6 content at the
  start of year 7, now with the bar notation.
- **Tier:** `eq.onestep` is basic (LP21 MA.1.A.4.h, end of cycle 2: equations by trying or inverse
  operations). `eq.linear` is extended: solving by equivalence transformations is an Erweiterung bullet
  in MA.1.A.4.j. Basic-track students meet equations mainly through trying, undoing and tables, so no
  basic skill may have `eq.linear` as a prerequisite.

## 3. How understanding develops

`eq.onestep`:
1. *x* + *a* = *b* and *x* − *a* = *b* with natural numbers and a positive solution.
2. *a*·*x* = *b* and *x* : *a* = *b* within the times tables.
3. Variable on the right, negative numbers: 15 = *x* + 9, *x* − 7 = −2, −4 = *x* + 3; the step is
   written with the bar.

`eq.linear`:
1. Two steps, *x* on one side only, positive numbers: 3*x* + 4 = 25, 4*x* − 7 = 13. Undoing and the
   balance both work; the bar notation is introduced here.
2. *x* on both sides, positive numbers, larger coefficient on the left: 5*x* + 3 = 2*x* + 21. Undoing no
   longer works; the balance shows why taking 2*x* from both sides is allowed.
3. Negative numbers and negative solutions: 3*x* + 5 = 2*x* − 4; 6*x* − 7 = 2*x* − 19.
4. Collect or expand first: 4(*x* − 2) = 12; 2(*x* + 3) = *x* + 10; 7*x* − 4 − 2*x* = 3*x* + 6.
5. Larger coefficient on the right (2*x* + 1 = 5*x* − 8 gives −3*x* = −9 or 9 = 3*x*) and solutions
   that are fractions (2*x* + 1 = 6, *x* = 5/2) *(check whether fraction solutions belong to year 7)*.

Each stage is one level. Up to stage 4 every solution is an integer, and so is every number in every line.
Integers keep the attention on the transformations instead of on a hard final division, and make the
check quick in the head. Stage 2 is the real hurdle: it is the first equation that needs the method.

## 4. Models and representations

| Model | Scene | Shows well | Breaks down |
|---|---|---|---|
| Balance scale with boxes (*x*) and unit weights | `balance-scale` | Equality as balance; the same change on both pans keeps it level; removing 2 boxes from each pan; sharing into 3 equal groups | Negative numbers and solutions (weights cannot be negative), fractions; fade after stage 2 |
| Rectangle with labelled sides | `area-model` | 4(*x* − 2) = 12 as a rectangle 4 by (*x* − 2) with area 12, so *x* − 2 = 3 | Only positive values |
| Number line | `number-line` | *x* + 7 = 12 as a missing jump; placing a candidate solution | Not for *x* on both sides |
| Arrow chain (·3, +4, then backwards) | none yet | Undoing for one-occurrence equations | Fails when *x* appears twice |
| Table of values for both sides | none yet (a table) | The solution is where both sides agree; prepares linear functions | Slow; only works well for integer solutions |

Use the balance for stages 1–2 of both skills, the rectangle for brackets, then the written method alone.

## 5. Strategies and procedures

- **Undo in reverse order (Rückwärtsrechnen)** when *x* occurs once: 3*x* + 4 = 25: 25 − 4 = 21,
  21 : 3 = 7. Fine for `eq.onestep` and stage 1; it breaks as soon as *x* is on both sides.
- **Equivalence transformations, standard order** (main method from stage 2, notation from stage 1):
  1. simplify each side (expand, collect);
  2. bring the *x*-terms to one side by subtracting the smaller one, so the coefficient stays positive;
  3. bring the numbers to the other side;
  4. divide by the coefficient;
  5. check in the original equation.
  Each step is written after the bar: | −2*x*, | −5, | :3.
- **"Move it across and change the sign"** (auf die andere Seite bringen): a shortcut for steps 2 and 3
  that parents and older siblings often know. Accept it from fluent students; do not teach it first, it
  hides why the sign changes and causes the two sign-kept mistakes below.
- **Brackets:** divide first when the other side is a multiple of the factor (4(*x* − 2) = 12), expand
  first otherwise or when *x* also appears outside the bracket.
- **Trying with a table (Probieren):** good for intuition and for checking, too slow as the method.

## 6. Typical mistakes

| Tag | Example | Thinking behind it | What helps |
|---|---|---|---|
| `eq.onestep.same-operation` | *x* + 7 = 12, so *x* = 19 | Uses the operation it sees instead of undoing it | Balance: take 7 off both pans; check: 19 + 7 is not 12 |
| `eq.onestep.coefficient-subtracted` | 3*x* = 21, so *x* = 18 | Removes the 3 by subtracting, as if it were added | Read 3*x* as 3·*x*: three equal boxes weigh 21 |
| `eq.linear.constant-sign-kept` | 3*x* + 5 = 2*x* − 4, so *x* = 1 | "Moves" +5 to the other side as +5 | Write the step: \| −5 on both sides |
| `eq.linear.variable-sign-kept` | 3*x* + 5 = 2*x* − 4, so 5*x* = −9 | "Moves" 2*x* to the left side as +2*x* | Write the step: \| −2*x*; balance with boxes |
| `eq.linear.bracket-partial` | 4(*x* − 2) = 12, so 4*x* − 2 = 12, *x* = 3.5 | Multiplies only the first summand in the bracket | Rectangle model; or divide by 4 first |
| `eq.linear.negative-divisor-sign` | −3*x* = 12, so *x* = 4 | Divides by 3 and forgets the sign of the coefficient | Check: −3·4 = −12; subtract the smaller *x*-term instead |

Rules for `bugs`. Bring the item to *a*·*x* + *b* = *c*·*x* + *d* after expanding and collecting. Drop a
bug whose value equals the correct solution or an earlier bug's value, and prefer instances where the
bugs of the item give different values.
- `eq.onestep.same-operation`: *x* + *b* = *c* gives *c* + *b*; *x* − *b* = *c* gives *c* − *b*; *b*·*x* = *c* gives
  *b*·*c*; *x* : *b* = *c* gives *c* : *b*.
- `eq.onestep.coefficient-subtracted`: *a*·*x* = *c* gives *c* − *a*. In `eq.linear` items, applied to the last
  step: (*d* − *b*) − (*a* − *c*).
- `eq.linear.constant-sign-kept`: (*d* + *b*) : (*a* − *c*).
- `eq.linear.variable-sign-kept`: (*d* − *b*) : (*a* + *c*); skip if *a* + *c* = 0.
- `eq.linear.bracket-partial`: for *k*(*x* + *m*) on the left (*m* may be negative): treat it as *k*·*x* + *m* and
  solve: (*d* − *m*) : (*k* − *c*). For 4(*x* − 2) = 12: (12 + 2) : 4 = 3.5.
- `eq.linear.negative-divisor-sign`: only when the last step is *a*·*x* = *c* with *a* < 0: the negative of the
  correct solution.

The answer is the solution; "−9", "*x* = −9" and "L = {−9}" are all correct *(check with the answer
spec)*. An equivalent but unfinished answer (3*x* = 15, or *x* = 15/3) is right value, wrong form: the
student is asked to finish.

## 7. Good problems

- **Build from the solution.** Choose the solution *s* first, then *a* > *c* (*a* < *c* only at stage 5)
  and *b*, and compute
  *d* = (*a* − *c*)·*s* + *b*. Then *a*·*x* + *b* = *c*·*x* + *d* has solution *s*, and the last division
  is exact. For brackets choose *k*, *m*, *s* and set the right side to *k*·(*s* + *m*).
- **Numbers.** `eq.onestep`: numbers to 100, solutions 2–50 (stage 1); times tables (stage 2); integers
  −20 to 20 (stage 3). `eq.linear`: solutions 2–12 (stages 1–2), −12 to 12 without 0 and ±1 (stages 3–4),
  also halves, thirds, quarters at stage 5. Coefficients 2–9; *a* − *c* from 2 to 6, sometimes 1 at
  stage 2; constants up to 50 in size; bracket factors 2–6.
- **Avoid.** Solutions 0 and 1 before stage 5 (*x* = 1 makes *a*·*x* = *a*; *x* = 0 makes *b* = *d*); a
  solution that appears as a number in the equation; *a* = *c*; the same constant on both sides; decimals
  before stage 5. From stage 2, avoid equations so small that the solution is seen at a glance: the method
  should visibly beat guessing.
- **Surface forms.** Bare equation; fill in the missing step (two lines given, enter the "| −5"); "is
  *x* = 4 a solution?" (check by substituting); balance picture to equation to solution; word problem to
  equation (later, with MA.1.C); find the wrong line in a worked solution (top level only, since correct
  examples teach better than faulty ones).
- **Contexts.** Number puzzles ("I think of a number …"); class camp costs (bus 600 Fr. plus 45 Fr. per
  student, total 1680 Fr.); two gym offers (40 Fr. a month plus 5 Fr. a visit, or 10 Fr. a visit: when do
  they cost the same?); savings (Lena has 120 Fr. and saves 15 Fr. a week, Amir has 300 Fr. and spends
  15 Fr. a week); a rectangle with sides *x* and *x* + 3 and perimeter 34 cm. Use the diverse name pool;
  use ages only rarely, they feel childish.

## 8. Ways to explain it

**A. Balance (first choice, stages 1–2).** "The scale is level: both pans weigh the same. Whatever you do
to one pan, do to the other, and it stays level. Take 2 boxes off each pan. Take 3 weights off each pan.
Now 3 boxes balance 18 weights, so one box weighs 6."

**B. Undo (stage 1 only).** "First *x* was multiplied by 3, then 4 was added, and the result is 25. Go
backwards: take away the 4, then divide by 3. *x* = 7."

**C. Clear the way to *x* (main method).** "Ask: what is still in the way of *x*? Do the opposite on both
sides and write it after the bar. Line by line, until *x* stands alone. Then put the number into the
original equation to check."

**D. Two terms, one number (for curious students).** "The left side and the right side are two terms. Make
a table: for which *x* do they give the same value? At *x* = 0 they are 5 and −4, and each step to the
left brings them 1 closer. At *x* = −9 they meet." This prepares linear functions.

## 9. Vocabulary

| EN | DE | FR | IT | RM *(check all)* |
|---|---|---|---|---|
| equation | Gleichung | équation | equazione | equaziun |
| solution | Lösung | solution | soluzione | soluziun |
| solution set | Lösungsmenge | ensemble des solutions | insieme delle soluzioni | quantitad da soluziuns |
| unknown | Unbekannte | inconnue | incognita | incognita |
| to solve | lösen | résoudre | risolvere | schliar |
| equivalence transformation | Äquivalenzumformung | transformation équivalente *(check)* | trasformazione equivalente, principi di equivalenza *(check)* | transfurmaziun equivalenta |
| side of an equation | Seite | membre | membro | vart |
| check (by substituting) | Probe | vérification | verifica | prova |
| balance scale | Balkenwaage | balance | bilancia a bracci | stadaira |
| to expand a bracket | Klammer auflösen, ausmultiplizieren | développer | sviluppare, togliere le parentesi *(check)* | dissolver la parantesa |

## 10. Open questions and sources

- LP21 codes were read on zh.lehrplan.ch (the Zurich edition of the LP21 template; v.lehrplan.ch was not
  reachable) on 2026-12-04 through an automated page summary. A person should confirm the step letters
  and that the equivalence-transformation bullet of MA.1.A.4.j carries the Erweiterung mark. Word
  problems to equations probably also belong to an MA.1.C competence *(code not checked)*.
- Bar notation: is "| −5" the usual form in Swiss textbooks, and how is a simplification step marked (no
  entry, "| T", "| zusammenfassen")? Does fr-CH and it-CH teaching use the bar at all?
- Year 7 or 8 for `eq.linear`, and do fraction solutions belong here or to a later skill?
- Are the special cases (no solution, every number a solution) taught in year 7–8 or later?
- Which answer forms does the checker accept for a solution ("−9", "*x* = −9", "L = {−9}")?
- Prerequisite skill ids are provisional until the skill graph exists. Scene names refer to the planned
  catalog. Romansh and the terms marked above need a native speaker.
- Written from general knowledge of mathematics teaching, not from a specific textbook. Not yet reviewed
  by a teacher.
