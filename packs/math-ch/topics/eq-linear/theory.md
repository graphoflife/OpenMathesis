---
topic: eq.linear
title: Linear equations
title_de: Lineare Gleichungen
area: MA.1
years: [6, 8]
lp21: [MA.1.A.4.h, MA.1.A.4.j, MA.1.B.2.i]
skills: [eq.try, eq.onestep, eq.linear, eq.brackets, eq.word, eq.fractions]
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
- **Trying** (`eq.try`, year 6): put a number in for *x* and see whether both sides agree. Trying with
  a system (Probieren mit System) uses each result: 4·*x* + 3 is 23 at *x* = 5 (too small) and 35 at
  *x* = 8 (too big), so the solution lies between; *x* = 7 gives 31. Every check uses the order of
  operations. Trying also works where no inverse operation is known yet (*x*·*x* = 144,
  *x*·(*x* + 1) = 56); there it finds a natural solution but cannot show that there is no other one
  (−12 also solves *x*·*x* = 144).
- **Brackets** (`eq.brackets`): a minus before a bracket changes the sign of every summand inside,
  because −(*x* − 2) = (−1)·(*x* − 2) = −*x* + 2. A negative factor multiplies every summand with its
  sign: −2(*x* − 4) = −2*x* + 8. Multiplication binds first: 10 − 2(*x* − 4) is 10 minus a product, never
  8(*x* − 4). Example: 3(*x* − 2) − 2(*x* + 1) = 5 → 3*x* − 6 − 2*x* − 2 = 5 → *x* − 8 = 5 → *x* = 13.
- **Word equations** (`eq.word`, Textgleichungen): name the unknown with meaning and unit
  ("*x*: number of students"), write the other quantities as terms in *x* (`term.write`), and find one
  quantity written in two ways; that is the equation. Bus 600 Fr. plus 45 Fr. per student, total
  1680 Fr.: 600 + 45*x* = 1680, *x* = 24. The answer is a sentence about the situation, and the check is
  made against the text: a wrongly set-up equation passes its own check.
- **Fraction coefficients** (`eq.fractions`): multiply both sides by a common multiple of all
  denominators (Hauptnenner). This is an allowed transformation (the number is not 0) and leaves no
  fractions. *x*/3 + *x*/4 = 7 | ·12 → 4*x* + 3*x* = 84 → *x* = 12. Every summand on both sides is
  multiplied, and a numerator with two summands acts as a bracket:
  (*x* + 1)/2 = (*x* + 4)/3 | ·6 → 3(*x* + 1) = 2(*x* + 4) → *x* = 5. The unknown in a denominator
  (2/*x* = 5) is not part of this topic (LP21 MA.1.A.4.m).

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
- **Skills added in phase 4** (graph draft):
  - `eq.try` (year 6, basic; MA.1.A.4.h: solving by trying, substituting or inverse operations). Before:
    order of operations (`num.ops.order`). It is the year-6 "trying or undoing" above and now the
    prerequisite of `eq.onestep`. Number riddles into mathematics (MA.1.C.2.h) fit its word items.
  - `eq.brackets` (year 8, extended; MA.1.A.4.j). Before: `eq.linear`, `term.expand`. Boundary:
    `eq.linear` stage 4 keeps one bracket with a positive factor; `eq.brackets` takes a minus before a
    bracket, negative factors and two or more brackets.
  - `eq.word` (year 8, extended; MA.1.A.4.j names word equations). Before: `eq.linear`, `term.write`.
    After: systems from word problems (`eq.system`), formulas in physics and geometry.
  - `eq.fractions` (year 8, extended). LP21 does not name fraction coefficients in equations; they
    follow from MA.1.A.4.j with the fraction coefficients of MA.1.A.4.k *(check)*. Before: `eq.linear`,
    `frac.add.unlike` (with `num.lcm`). After: formulas with quotients, the unknown in the denominator
    (A.4.m). MA.1.B.2.i (checking transformations by a test calculation) runs through all of them.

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

`eq.try` (natural numbers; the dot is always written, 4·*x*, because the convention 4*x* comes with
terms in year 7):
1. One operation, with a box or a letter: □ + 27 = 63; 8·*x* = 56; *x* : 6 = 9.
2. Two operations, solutions 2–20: 4·*x* + 3 = 31; 50 − 3·*x* = 26; 5 + 3·*x* = 32.
3. Is it a solution? Check one candidate, or choose the solution among four: 5·*x* − 7 = 2·*x* + 11.
4. *x* twice, solved with a table: *x* + *x* + 5 = 17; 3·*x* + 4 = *x* + 20.
5. Only trying helps: *x*·*x* = 144; *x*·(*x* + 1) = 56 (the question asks for a natural number).

`eq.brackets` (every line integer, solutions −12 to 12):
1. Minus before a bracket without a factor: 10 − (*x* − 2) = 2*x* + 3; 3*x* − (*x* + 4) = 10.
2. A negative factor, or a number before the product: −2(*x* − 4) = 3*x* − 7; 10 − 2(*x* − 4) = 4.
3. Two brackets: 3(*x* − 2) − 2(*x* + 1) = 5; 2(3*x* − 1) = 4(*x* + 2).
4. Brackets on both sides, negative numbers and solutions: 5(2 − *x*) − (3*x* − 4) = 2(*x* + 17).

`eq.word` (the answer is the asked quantity; at stages 1–3 the equation may be chosen first):
1. Number riddles: "I think of a number, multiply it by 4 and add 7. I get 43."
2. A fixed amount plus a rate: class camp bus, taxi, mobile plan (600 + 45*x* = 1680).
3. Parts of a total: "one share is 12 Fr. more than the other", "three times as many"; consecutive
   numbers.
4. Geometry: perimeter with sides *x* and *x* + 3; angles *x*, 2*x* and *x* + 20 of a triangle.
5. The same quantity in two situations: two offers cost the same; two savings meet (*x* on both sides).

`eq.fractions` (integer solutions, common denominators up to 24):
1. One fraction: 2*x*/3 = 10; *x*/4 + 5 = 9.
2. Two fractions, *x* on one side: *x*/3 + *x*/4 = 7; *x*/2 − *x*/5 = 6.
3. Fractions and *x* on both sides: *x*/2 + 3 = *x*/3 + 5; 3*x*/4 − 1 = *x*/2 + 4.
4. Numerators with two summands: (*x* + 1)/2 = (*x* + 4)/3; *x* − (*x* − 2)/3 = 4.

## 4. Models and representations

| Model | Scene | Shows well | Breaks down |
|---|---|---|---|
| Balance scale with boxes (*x*) and unit weights | `balance-scale` | Equality as balance; the same change on both pans keeps it level; removing 2 boxes from each pan; sharing into 3 equal groups | Negative numbers and solutions (weights cannot be negative), fractions; fade after stage 2 |
| Rectangle with labelled sides | `area-model` | 4(*x* − 2) = 12 as a rectangle 4 by (*x* − 2) with area 12, so *x* − 2 = 3 | Only positive values |
| Number line | `number-line` | *x* + 7 = 12 as a missing jump; placing a candidate solution | Not for *x* on both sides |
| Arrow chain (·3, +4, then backwards) | none yet | Undoing for one-occurrence equations | Fails when *x* appears twice |
| Table of values for both sides | none yet (a table) | The solution is where both sides agree; prepares linear functions | Slow; only works well for integer solutions |
| Bar model: quantities as strips under a total | none yet: needs a new `bar-model` scene | `eq.word`: shares *x*, *x* + 12 and 2*x* under a total of 92 Fr.; which share is bigger | Negative numbers; more than four parts |
| One bar for *x*, cut into twelfths | `fraction-bars` | `eq.fractions`: *x*/3 and *x*/4 are 4 and 3 twelfths of the same bar; 7 twelfths are 7, so one twelfth is 1 | Only positive values; common denominators up to 60 |

Use the balance for stages 1–2 of both skills, the rectangle for brackets, then the written method alone.
`eq.try` uses the number line at stage 1, the table of values throughout and the balance at stage 4.
`eq.brackets` has no picture of its own: the rectangle breaks down at a minus before a bracket.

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
- **`eq.try`:** guess, check, improve in a table (candidate, value of each side, too small or too big);
  start at 10, then move by halves. Undoing is the shortcut when *x* occurs once. A spreadsheet that
  lists many candidates is the same idea (LP21 MA.1.B.3.h).
- **`eq.brackets`:** first remove every bracket, reading a minus before a bracket as ·(−1), then the
  standard order. Dividing first stays better when one side is only a bracket with a factor.
- **`eq.word`:** (1) write what *x* stands for, with unit; (2) write every other quantity as a term;
  (3) set two terms for the same quantity equal; (4) solve; (5) answer in a sentence and check against
  the text. Estimate first: a number of students must be a whole number.
- **`eq.fractions`:** bracket every numerator with two summands, multiply both sides by the least common
  denominator, then the standard order. When all fractions stand on one side alone, adding the
  coefficients first (*x*/3 + *x*/4 = (7/12)·*x*) is as quick.

## 6. Typical mistakes

| Tag | Example | Thinking behind it | What helps |
|---|---|---|---|
| `eq.onestep.same-operation` | *x* + 7 = 12, so *x* = 19 | Uses the operation it sees instead of undoing it | Balance: take 7 off both pans; check: 19 + 7 is not 12 |
| `eq.onestep.coefficient-subtracted` | 3*x* = 21, so *x* = 18 | Removes the 3 by subtracting, as if it were added | Read 3*x* as 3·*x*: three equal boxes weigh 21 |
| `eq.linear.constant-sign-kept` | 3*x* + 5 = 2*x* − 4, so *x* = 1 | "Moves" +5 to the other side as +5 | Write the step: \| −5 on both sides |
| `eq.linear.variable-sign-kept` | 3*x* + 5 = 2*x* − 4, so 5*x* = −9 | "Moves" 2*x* to the left side as +2*x* | Write the step: \| −2*x*; balance with boxes |
| `eq.linear.bracket-partial` | 4(*x* − 2) = 12, so 4*x* − 2 = 12, *x* = 3.5 | Multiplies only the first summand in the bracket | Rectangle model; or divide by 4 first |
| `eq.linear.negative-divisor-sign` | −3*x* = 12, so *x* = 4 | Divides by 3 and forgets the sign of the coefficient | Check: −3·4 = −12; subtract the smaller *x*-term instead |
| `eq.try.last-step-only` | 4·*x* + 3 = 31, so *x* = 28 | Undoes the last operation and stops | Put 28 in: 4·28 + 3 is not 31 |
| `eq.try.undo-wrong-order` | 2·*x* + 4 = 20: 20 : 2 − 4, so *x* = 6 | Undoes in reading order, not backwards | Arrow chain backwards; check: 2·6 + 4 = 16 |
| `eq.try.left-to-right` | 5 + 3·*x* = 32, so *x* = 4 | Checks from left to right: (5 + 3)·4 = 32 | Multiplication first: 5 + 3·4 = 17 |
| `eq.brackets.sign-second-kept` | 10 − (*x* − 2) = 2*x* + 3 → 10 − *x* − 2 = 2*x* + 3, *x* = 5/3 | The minus changes only the first summand | Write (−1)·(*x* − 2); give each summand its sign |
| `eq.brackets.difference-times-bracket` | 10 − 2(*x* − 4) = 4 → 8(*x* − 4) = 4, *x* = 4.5 | Calculates 10 − 2 first | Multiplication first; underline 2(*x* − 4) as one product |
| `eq.word.answered-x` | Two shares of 92 Fr., the first 12 Fr. more; asked for the first: 40 | Stops at *x*, which was the second share | Write "*x*: second share" first; read the question again |
| `eq.word.part-left-out` | 600 + 45*x* = 1680 set up as 45*x* = 1680, *x* ≈ 37.3 | Leaves out one amount of the text | Mark every amount in the text; check with the text |
| `eq.word.rate-fixed-swapped` | 600*x* + 45 = 1680, *x* = 2.725 | Attaches *x* to the wrong number | Ask "what is paid for each student?" |
| `eq.fractions.whole-not-multiplied` | *x*/3 + *x*/4 = 7 → 4*x* + 3*x* = 7, *x* = 1 | Multiplies only the fractions | Balance: every summand on both sides; 12·7 = 84 |
| `eq.fractions.numerator-bracket-lost` | (*x* + 1)/2 = (*x* + 4)/3 → 3*x* + 1 = 2*x* + 4, *x* = 3 | The fraction bar hides a bracket | Bracket the numerator before multiplying |
| `eq.fractions.minus-before-fraction` | *x* − (*x* − 2)/3 = 4 → 3*x* − *x* − 2 = 12, *x* = 7 | The minus changes only the first summand of the numerator | Bracket first: 3*x* − (*x* − 2) |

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

Rules for the skills added in phase 4 (same conventions; each wrong equation is solved exactly, so a
wrong value may be a fraction; skip a bug whose wrong equation has no single solution):
- `eq.try.last-step-only`: two-operation items only; the value of the inner term: *a*·*x* + *b* = *c* gives
  *c* − *b*; *a*·*x* − *b* = *c* gives *c* + *b*; *b* − *a*·*x* = *c* gives *b* − *c*.
- `eq.try.undo-wrong-order`: *a*·*x* + *b* = *c* gives *c* : *a* − *b*; *a*·*x* − *b* = *c* gives *c* : *a* + *b*. Only when *a*
  divides *c*.
- `eq.try.left-to-right`: *b* + *a*·*x* = *c* gives *c* : (*b* + *a*); *b* − *a*·*x* = *c* gives *c* : (*b* − *a*). Only when the
  divisor is positive and divides *c*. Stage 2 builds about half of its items so that one of the three
  `eq.try` bugs is a whole number; the candidates of stage 3 include the bug values.
- `eq.brackets.sign-second-kept`: every −*k*(*p*·*x* + *m*), also −(…) with *k* = 1, is expanded as
  −*k*·*p*·*x* + *k*·*m*; solve.
- `eq.brackets.difference-times-bracket`: a number *a* written directly before ± *k*(*p*·*x* + *m*) is combined
  first: (*a* ± *k*)(*p*·*x* + *m*); solve. Skip if *a* ± *k* = 0.
- `eq.brackets` items also produce `eq.linear.bracket-partial` (every bracket *k*(*p*·*x* + *m*) written as
  *k*·*p*·*x* + *m*) and the `eq.linear` sign bugs, computed on the expanded and collected form.
- `eq.word` items come from templates: (F) fixed amount *f* plus rate *r* per unit gives total *T*; (P)
  shares of a total; (G) a perimeter with sides *x* and *x* + *d*; (O) two offers.
  `eq.word.answered-x`: the value of *x*, when the question asks for another term in *x* (the larger
  share, the length *x* + *d*). `eq.word.part-left-out`: (F) *T* : *r*; (G) *x* + (*x* + *d*) = *P*, half the
  perimeter forgotten; then the asked quantity from that *x*. `eq.word.rate-fixed-swapped`: (F) only,
  (*T* − *r*) : *f*.
- `eq.fractions.whole-not-multiplied`: with the least common denominator *L*, every summand with a
  denominator *n* becomes (*L* : *n*)·numerator, while summands without a denominator stay unchanged;
  solve.
- `eq.fractions.numerator-bracket-lost`: a summand (*p*·*x* + *m*)/*n* becomes (*L* : *n*)·*p*·*x* + *m*; solve.
- `eq.fractions.minus-before-fraction`: a summand −(*p*·*x* + *m*)/*n* becomes −(*L* : *n*)·*p*·*x* + (*L* : *n*)·*m*;
  solve.

The answer is the solution; "−9", "*x* = −9" and "L = {−9}" are all correct *(check with the answer
spec)*. An equivalent but unfinished answer (3*x* = 15, or *x* = 15/3) is right value, wrong form: the
student is asked to finish.
The new skills also answer with one number: `eq.try` a natural number (stage 3 a choice), `eq.word` the
asked quantity with its unit shown after the field ("Fr.", "cm", "students"). In `eq.word` a value that
cannot fit the context (37.3 students) is a sign of a wrongly set-up equation; the feedback says so.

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
- **New skills.** `eq.try`: numbers to 100, solutions 2–20 (stages 1–4), squares up to 400 at stage 5.
  `eq.brackets`: factors 2–6 and −6 to −2, solutions −12 to 12 without 0 and ±1, every line integer.
  `eq.word`: answers natural and plausible (11–30 students, 2–9 Fr. per visit, lengths in cm or m),
  built from the answer like the other skills. `eq.fractions`: denominators 2, 3, 4, 5, 6, 8, 10, 12,
  common denominator at most 24 *(check)*, solutions chosen so that every line stays integer.
- **Contexts for `eq.word` and `eq.try`.** Class camp and Schulreise costs; entry plus a price per ride at
  the Chilbi; a ski day (lift pass plus rental); a mobile plan with a fixed fee; the perimeter of a
  garden bed or fence; the angles of a triangle or a gable; shares of money or points between groups;
  consecutive house numbers. From `eq.word` stage 3 on the text must not be quicker to solve by guessing.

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

**E. Try, check, improve (`eq.try`).** "Put a number in for *x* and calculate. Too small? Take a bigger
number. Too big? A smaller one. Write each try in the table, and you see where the solution must lie."

**F. The minus is a −1 (`eq.brackets`).** "−(*x* − 2) means (−1)·(*x* − 2). The −1 multiplies every
summand in the bracket: −1·*x* is −*x*, and −1·(−2) is +2."

**G. Strips first, then the equation (`eq.word`).** "Draw each amount as a strip. The second share is
*x*; the first is the same strip and 12 Fr. more. Both together are 92 Fr. Now write what the picture
says: *x* + *x* + 12 = 92." Alternative: "What is the unknown? What do you know about it? Which amount
can you write in two ways?"

**H. Make the fractions disappear (`eq.fractions`).** "Thirds and quarters are awkward; twelfths are
whole pieces. Multiply both sides by 12, every summand, as on a balance; then no fractions are left."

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
| to solve by trying | durch Probieren lösen | résoudre par essais | risolvere per tentativi | schliar cun empruvar |
| minus before a bracket | Minusklammer | parenthèse précédée d'un signe moins *(check)* | parentesi preceduta dal segno meno | parantesa cun minus davant |
| word problem | Textaufgabe, Sachaufgabe | problème | problema | problem |
| to set up an equation | Gleichung aufstellen | mettre en équation | impostare un'equazione | formular ina equaziun |
| number riddle | Zahlenrätsel | devinette (de nombres) *(check)* | indovinello numerico | enigma da dumbers |
| least common denominator | Hauptnenner | dénominateur commun | minimo comune denominatore | numnader cuminaivel |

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
- **Skills added in phase 4.** Does year 6 write 4·*x* or 4*x*, a letter or a box, in equations solved
  by trying? Is "Probieren mit System" the usual Swiss term?
- `eq.brackets` overlaps `eq.linear` stage 4 (one bracket with a positive factor). Keep the boundary of
  section 2, or move all bracket items to `eq.brackets` *(decide)*.
- Graph: `eq.fractions` stage 4 needs a bracketed numerator and a minus before it; suggest adding
  `eq.brackets` as a prerequisite (both are extended, year 8.3 before 8.8). Common denominator limit 24
  or up to 60 as in fractions?
- Graph: `eq.word` (8.6) comes almost a year after `eq.linear` (7.8 in the graph); in between, word
  items appear only in `eq.try`. A teacher should say whether simple word equations belong earlier.
- `eq.word` might also ask for the equation itself as a first step; that needs an answer kind for
  equations (matched up to equivalence) *(design decision)*.
- Sources read for the phase 4 additions (2026-12-04): the project's LP21 MA.1 map (lp21-ma1.md, own-words
  paraphrase of v-fe.lehrplan.ch and zh.lehrplan.ch), the phase 4 skill graph draft and
  packs/math-ch/src/curriculum.ts, this topic's generators.ts, docs/authoring/scene-catalog.md.
- Written from general knowledge of mathematics teaching, not from a specific textbook. Not yet reviewed
  by a teacher.
- **As built in phase 4 (content batch B11).** Deviations and choices to review:
  - `eq.try`: always the letter *x*, never a box; the dot is written (4·*x*) in prompts and steps.
    Stage 1 uses numbers to 100. Stage-1 items carry `eq.onestep.same-operation` (the rule of
    `eq.onestep`), so a slip there counts a little against `eq.onestep`. Stage 3 offers 3–4 candidates.
    Stage 5 (*x*·*x* = *c*, *x*·(*x* + 1) = *c*, up to about 400) has only about 35 different items.
  - `eq.word`: templates by stage: riddles (1); (F) class camp, Chilbi rides, taxi (2); (P) shares
    "*d* Fr. more" or "*k* times as much", and three consecutive numbers (3); (G) a rectangle's perimeter
    and the angles *x*, *k*·*x*, *x* + *e* of a triangle (4); (O) two pool rates, and two savings that
    meet (5). The equation is chosen first only at stage 2 (a third of the items, three options: right,
    the fixed amount left out, fixed amount and rate swapped). Riddles carry the `eq.try` tags
    `last-step-only` and `undo-wrong-order`. `eq.word.answered-x` applies to every asked quantity
    other than *x* (larger share, length, second or third angle, largest number, the equal amount of
    two offers or savings). The unit stands after the field (Fr., m, cm, °, people, rides, km, visits,
    weeks). There is no bar-model scene yet, so the steps write the other quantities as terms (the
    alternative of way G); the check against the text is its own step. Ski day and mobile plan are not
    built yet.
  - `eq.fractions`: at most two different denominators. The common-denominator step opens `num.lcm`
    when there are two. Stages 1–2 have natural solutions, stages 3–4 also negative ones (−18 to 15);
    numbers after multiplying stay at most 300, and no numerator shares a factor with its denominator.
    Adding the coefficients first (*x*/3 + *x*/4 = (7/12)·*x*) is not shown.
  - Lessons: `eq.try.table` (ways E and B), `eq.linear.clear-the-way` (way C, the second variant next to
    the balance), `eq.brackets.minus-one` (F), `eq.word.steps` (G without strips),
    `eq.fractions.common-denominator` (H, with fraction bars cut into twelfths).
  - Uses: the half-fare card appears without its product name and with an example price of 200 Fr. a
    year (the real price is marked *(check)*). The drip-rate card is left out because 20 drops per ml is
    marked *(check)*.

## 11. Where it is used

| Years | Who | Situation | Numbers | Source |
|---|---|---|---|---|
| 6 | Everyday: a class | The class needs 360 Fr. for the Schulreise; the class fund gives 15 Fr., and the 23 students pay equal shares. Trying finds the share | 23·*x* + 15 = 360, *x* = 15 Fr. | common knowledge |
| 7–9 | Everyday: train travel | Does a half-fare card pay off? A year of full fares *x* costs either *x* or 190 Fr. + *x*/2 | equal at *x* = 380 Fr. | SBB price list, adult half-fare card about 190 Fr. a year *(check the current and the youth price)* |
| 8–9 | Kauffrau EFZ or Kaufmann EFZ | Break-even: from how many pieces does the income cover the fixed costs? | fixed costs 1200 Fr., 8 Fr. per piece, sold at 14 Fr.: 14*x* = 1200 + 8*x*, *x* = 200 | common knowledge (break-even in commercial training) |
| 8–9 | Fachmann Gesundheit EFZ or Fachfrau Gesundheit EFZ | The drip-rate formula (drops per minute = ml·20 : minutes) solved for the running time of an infusion | 500 ml at 25 drops/min: 400 min | common knowledge; 20 drops per ml for a standard infusion set *(check)* |
| 8–9 | Elektroinstallateurin EFZ | The power formula *P* = *U*·*I* solved for the current, to choose the fuse | kettle 2300 W at 230 V: *I* = 10 A | common knowledge (230 V mains in Switzerland) |
