---
topic: term.simplify
title: Simplifying terms
title_de: Terme vereinfachen
area: MA.1
years: [7, 8]
lp21: [MA.1.A.1.i, MA.1.A.4.i, MA.1.A.4.k, MA.1.A.4.j]
skills: [term.evaluate, term.collect]
status: draft
---

## 1. The mathematics

A term (Term) is a calculation written with numbers, variables, operation signs and brackets, such as
3*x* + 5 or 2·(*a* − 1). A variable (Variable) stands for a number. Once every variable is given a number,
the term has a value (Termwert).

- **Writing conventions.** 3*x* means 3·*x*. The dot is left out between a number and a variable and
  between variables (*ab* = *a*·*b*), never between two numbers (34 is not 3·4). The number comes first:
  *x*·3 is written 3*x*; 1*x* is written *x*, and −1*x* is written −*x*.
- **Evaluating (einsetzen).** Replace each variable by its number in brackets, then calculate with the
  usual order of operations. 3*x* + 2 for *x* = 4: 3·4 + 2 = 14. For *x* = −2: 3·(−2) + 2 = −4.
  *x*² − *x* for *x* = −3: (−3)² − (−3) = 9 + 3 = 12. The brackets keep the minus with the number.
- **Equivalent terms (gleichwertige Terme).** Two terms are equivalent if they have the same value for
  every value of the variables. One value where they differ proves they are not equivalent; agreeing on a
  few values proves nothing. Equivalence is shown with the laws of arithmetic.
- **Like terms (gleichartige Terme)** have the same variable part: 3*x* and −*x*; 2*ab* and 5*ba*;
  *x*² and 4*x*². Not like: *x* and *y*; *x* and *x*²; *x* and a number.
- **Collecting (zusammenfassen).** Like terms are combined by adding their coefficients (Koeffizient):
  3*x* + 5*x* = 8*x*. Reason: three times a number plus five times the same number is eight times that
  number; formally the distributive law read backwards, 3*x* + 5*x* = (3 + 5)·*x*. Unlike terms stay
  apart: 2*x* + 3*y* cannot be shortened, and 4*x* + 3 is already as short as it gets.
- **Signs.** Every summand carries the sign in front of it. Summands may be reordered if they take their
  sign along, because subtracting is adding the opposite:
  3*x* + 5 − *x* + 2*y* − 4 = (3*x* − *x*) + 2*y* + (5 − 4) = 2*x* + 2*y* + 1.
- **Products.** Factors may be reordered and regrouped (commutative and associative laws), so numbers
  are multiplied with numbers and variables with variables: 2·3*a* = 6*a*; 4*a*·5*b* = 20*ab*;
  −2·4*y* = −8*y*; with powers, 3*x*·2*x* = 6*x*².
- **Fully collected (vollständig zusammengefasst)** means: no two like summands, no product or sum of
  plain numbers left, one coefficient per summand. The order of the summands is free: 2*x* + 2*y* + 1 and
  1 + 2*y* + 2*x* are both fully collected. The usual order is alphabetical with the number last.

## 2. Place in the curriculum

- **Before:** order of operations and brackets (`num.order-ops`); adding, subtracting and multiplying
  negative numbers (`int.addsub`, `int.mul`); letters as placeholders in simple equations (year 6);
  powers for *x*² (`pow.eval`).
- **After:** expanding brackets and factoring out (`term.expand`); binomials; linear equations
  (`eq.linear`, which collects each side first); perimeter and area formulas; linear functions.
- **School year:** 7, revisited in 8 together with brackets *(check)*.
- **Tier:** LP21 lists adding and subtracting terms with variables without an Erweiterung mark
  (MA.1.A.4.k), while simplifying with sign rules and adding polynomials is an Erweiterung bullet
  (MA.1.A.4.j). Read here as: stages 1–3 basic, stages 4–5 extended *(check)*. On the LP21 page,
  MA.1.A.4.k sits after the cycle-3 orientation point, so the basic track may meet it later than year 7
  *(check)*. `term.evaluate` is basic and underlies the check of every equation (Probe).

## 3. How understanding develops

`term.collect`:
1. One variable, additions only: 3*a* + 5*a* + 2*a* = 10*a*; 4*x* + 3 + 2*x* = 6*x* + 3.
2. Subtraction, the hidden coefficient 1, a number times a term: 7*x* − *x* = 6*x*;
   5*a* − 2*a* + *a* = 4*a*; 2·3*a* = 6*a*; 4·2*x* + *x* = 9*x*. All result coefficients positive.
3. Two variables and numbers in mixed order: 3*x* + 5 − *x* + 2*y* − 4 = 2*x* + 2*y* + 1; *ba* = *ab*;
   recognising a term that is already fully collected.
4. Negative coefficients and results: 2*x* − 5*x* = −3*x*; −4*a* + *a* − 3 + 7 = −3*a* + 4; a leading
   minus; summands that cancel (*x* − *x* = 0).
5. Products of variable terms and powers: 2*x*·3*y* = 6*xy*; *a*·*a* = *a*²;
   3*x*² + 2*x* − *x*² = 2*x*² + 2*x*.

`term.evaluate`:
1. Linear term, one variable, natural number: 3*x* + 2 for *x* = 4.
2. Brackets and squares: 2·(*x* + 3), *x*² + 1.
3. Negative values and simple fractions or decimals: *x* = −2, *x* = 0.5.
4. Two variables; tables of values; comparing two terms in one table (equivalent or not?).

Each stage is one level. Stage 3 of `term.collect` (two kinds of variables, mixed order) is the step
teachers name as "real" collecting; stage 4 adds the sign work.

## 4. Models and representations

| Model | Scene | Shows well | Breaks down |
|---|---|---|---|
| Strips and squares (algebra tiles): *x* a strip of unknown length, 1 a unit square, *x*² a large square | `area-model` | Like terms are pieces of the same shape and can be pushed together; *x* and *x*² differ | Negative terms need a second colour and "zero pairs"; clumsy after stage 3 |
| Number wall with terms | `number-wall` | A Swiss format: each brick is the sum of the two below; bottom row *a*, 2*a*, 3 gives 3*a*, 2*a* + 3, then 5*a* + 3 | Only addition; numbers grow with the rows |
| Figure with labelled sides | `area-model` | Perimeter *a* + *b* + *a* + *b* = 2*a* + 2*b*: a reason to collect | Only positive coefficients |
| Growing pattern | `dot-array` | A term counts something: squares of matchsticks need 3*n* + 1 sticks; evaluating has a meaning | Only natural values of *n* |
| Table of values | none yet (a table) | Equivalence: 2*x* + 3*y* and 5*xy* differ at *x* = 3, *y* = 5 | A table can refute, never prove |

Start with tiles and number walls, use the table to test simplifications, then drop the pictures.

## 5. Strategies and procedures

- **Mark, then collect.** Mark each summand together with the sign in front of it, one colour per kind;
  then add the coefficients of each colour. Teach first.
- **Sort, then collect.** Rewrite the term sorted by kind, each summand with its sign, then collect. One
  more line, but safer with five or more summands.
- **Coefficients are signed numbers.** Read 3*x* − *x* as (3 + (−1))·*x*. This hands the arithmetic to
  the integer sub-skill (`int.addsub`) in `explain`.
- **Products:** "numbers with numbers, letters with letters".
- **Check with a number.** Pick values that are not 0, 1 or 2 (e.g. *x* = 3, *y* = 5; 2 hides
  *x* + *x* = *x*²), evaluate the original and the result. Different values mean a mistake. This links
  `term.evaluate` to collecting.
- **Evaluating:** always write the substitution with brackets first, then calculate. Never substitute in
  the head into 3*x*.

## 6. Typical mistakes

| Tag | Example | Thinking behind it | What helps |
|---|---|---|---|
| `term.collect.constant-joined` | 4*x* + 3 + 2*x* = 9*x* | A result must be one single term, so the number is absorbed | Tiles: a strip and a square are different pieces; check with *x* = 3 |
| `term.collect.variables-joined` | 2*x* + 3*y* = 5*xy* | Same urge to close the sum; letters read as labels | Check with *x* = 3, *y* = 5: 21 against 75 |
| `term.collect.minus-to-rest` | 7*a* − 2*a* + 3*a* = 2*a* | Applies the minus to everything after it, as if bracketed | Mark each summand with its own sign; tiles |
| `term.collect.hidden-one-dropped` | 4*a* + *a* = 4*a* | A variable without a number counts as nothing | Write 1*a* first; "one *a* is still there" |
| `term.collect.product-added` | 2·3*a* = 5*a* | Combines the numbers by the wrong operation | Write 2·3·*a*; area model of 2 rows of 3*a* |
| `term.evaluate.digit-joined` | 3*x* for *x* = 4 gives 34 | Puts the number in place of the letter without the dot | Substitute with brackets: 3·(4) |

Rules for `bugs` (wrong answers are expressions, matched by equivalence; drop a bug equivalent to the
answer):
- `term.collect.constant-joined`: items with one variable: (sum of all coefficients + sum of all numbers)·*x*. Skip
  if the numbers sum to 0.
- `term.collect.variables-joined`: collect each kind correctly, then join all variable summands into one summand
  whose coefficient is the sum of their coefficients and whose variable part is the product of the
  variables; the number stays. 2*x* + 3*y* gives 5*xy*; 3*x* + 5 − *x* + 2*y* − 4 gives 4*xy* + 1.
- `term.collect.minus-to-rest`: items with one kind of term: the sum of the coefficients before the first minus,
  minus the sum of the absolute value of the first subtracted coefficient and all later coefficients as
  written. 7*a* − 2*a* + 3*a*: 7 − (2 + 3) = 2.
- `term.collect.hidden-one-dropped`: collect correctly but count every coefficient written as an invisible 1 (or −1)
  as 0. Only for kinds that also have a summand with a written coefficient.
- `term.collect.product-added`: for a product, the sum of the number factors times the variable part: 4*a*·5*b* = 9*ab*.
- `term.evaluate.digit-joined`: for a natural value *v*, replace each product *k*·*x* by the number written as the
  digits of *k* followed by the digits of *v*: 3*x* + 2 at *x* = 4 gives 34 + 2 = 36.

Also seen, not tagged yet: *x* + *x* = *x*² and *x*·*x* = 2*x*; 7*x* − *x* = 7; *x*² at *x* = −3 as −9
(substituted without brackets, see `pow.eval.minus-taken-into-base`).
An answer equivalent to the result but not fully collected (6*x* + 2*x* − 3, or 2·3*a*) is right value,
wrong form: the student is asked to finish. The order of summands never matters.

## 7. Good problems

- **Numbers.** Coefficients 1–9 at stages 1–3, −12 to 12 at stages 4–5. Three to six summands, at most two
  kinds of variable plus a number before stage 5. Values to substitute: 1–10, then −5 to 5, then halves
  and simple decimals.
- **Build from the result.** Choose the collected result first (2*x* + 2*y* + 1), split each coefficient
  into two or three summands with mixed signs, then shuffle. Each kind appears at least twice, except in
  deliberate "already fully collected" items (about one in ten from stage 3).
- **Avoid.** Result coefficients of 0 before stage 4; result coefficient 1 too often; summands already
  sorted at stage 3 and above; items where a bug's expression equals the answer. Letters that look like
  digits or signs in handwriting: *z* (2), *t* (+), *o* (0), *l* (1), *s* (5), *g* and *q* (9); use *x*,
  *y*, *a*, *b*, *m*, *n*. Always write multiplication as · (the en locale uses ×, which looks like *x*).
- **Avoid "fruit salad" contexts** (*a* for apples, *b* for bananas). They teach that a letter is an
  object, and then 2*a* + 3*b* = 5*ab* looks reasonable. A letter is always a number: the price of an
  apple, the number of apples.
- **Surface forms.** Bare collecting; "is this fully collected?" (choice); missing coefficient
  (4*x* + □*x* = 7*x*); number wall with terms; perimeter of a figure with labelled sides; match equivalent
  terms; evaluate a term; fill a table of values; find the error in a short collection (top level only).
- **Contexts.** Perimeters of rectangles, L-shapes and fences; costs with *x* = price of a cinema ticket
  and *y* = price of a drink; matchstick patterns (3*n* + 1); points in basketball (2-pointers, 3-pointers,
  free throws: 2*x* + 3*y* + *z*); a phone plan with a fixed monthly fee and a price per GB.

## 8. Ways to explain it

**A. The same unknown number (first choice).** "*x* is a number we do not know yet, say the price of a
cinema ticket. 3*x* is the price of three tickets, 5*x* of five tickets. Together: eight tickets, 8*x*.
The 3 francs for a drink are something else; they stay separate: 8*x* + 3."

**B. Pieces of the same shape.** "Every *x* is a strip, every 1 is a small square. Strips go with strips,
squares with squares. A strip and a square never become one piece, so 4*x* + 3 stays 4*x* + 3."

**C. Test it with a number.** "Is 2*x* + 3*y* the same as 5*xy*? Take *x* = 3 and *y* = 5. The first gives
6 + 15 = 21, the second 5·3·5 = 75. Different, so the step was wrong." Then use the same test to check
one's own correct collection.

**D. Signs travel with their summand (for confident students).** "Read 3*x* + 5 − *x* + 2*y* − 4 as a
list: +3*x*, +5, −*x*, +2*y*, −4. Sort the list, then add the numbers in front of each kind."

## 9. Vocabulary

| EN | DE | FR | IT | RM *(check all)* |
|---|---|---|---|---|
| term (whole expression) | Term | expression (littérale) | espressione (letterale) | term |
| summand | Summand, Glied | terme | termine | summand |
| variable | Variable | variable | variabile | variabla |
| coefficient | Koeffizient, Zahlfaktor *(check)* | coefficient | coefficiente | coefficient |
| like terms | gleichartige Terme | termes semblables | termini simili, monomi simili | terms sumegliants |
| to collect, to simplify | zusammenfassen, vereinfachen | réduire, simplifier | ridurre, semplificare | resumar, simplifitgar |
| to substitute | einsetzen | remplacer, substituer | sostituire | remplazzar |
| value of a term | Termwert | valeur (numérique) | valore (numerico) | valur dal term |
| equivalent | gleichwertig, äquivalent | équivalent | equivalente | equivalent |
| sign (+ or −) | Vorzeichen | signe | segno | segn |
| table of values | Wertetabelle | tableau de valeurs | tabella dei valori | tabella da valurs |

## 10. Open questions and sources

- English naming: in English, French and Italian school usage the whole is an "expression" (expression,
  espressione) and a "term" is one summand. The German "Term" is the whole. The en string for this topic
  should probably be "Simplifying expressions"; topic id and German title stay *(decide)*.
- LP21 codes were read on zh.lehrplan.ch (the Zurich edition of the LP21 template; v.lehrplan.ch was not
  reachable) on 2026-12-04 through an automated page summary. A person should confirm the step letters,
  the Erweiterung bullets in MA.1.A.4.i and MA.1.A.4.j, and where the orientation point sits.
- Do 1*x*, *x*·3 and 2*x* + (−3) count as fully collected (accepted and echoed in standard form) or as
  wrong form? Teacher decision.
- Which word do Swiss textbooks use for the coefficient: Koeffizient, Zahlfaktor or Vorzahl?
- Does stage 5 (products of variable terms, *x*²) belong here or with expanding brackets?
- Prerequisite skill ids are provisional until the skill graph exists. Scene names refer to the planned
  catalog. Romansh and the terms marked above need a native speaker.
- Written from general knowledge of mathematics teaching, not from a specific textbook. Not yet reviewed
  by a teacher.
