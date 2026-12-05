---
topic: term.simplify
title: Simplifying terms
title_de: Terme vereinfachen
area: MA.1
years: [7, 8]
lp21: [MA.1.A.1.i, MA.1.A.4.i, MA.1.A.4.k, MA.1.A.4.j, MA.1.C.2.j]
skills: [term.write, term.evaluate, term.collect, term.mul]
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
- **Writing terms** (`term.write`, Terme aufstellen): a term describes one calculation for every value
  of the variable. Word order and calculation order can differ: "5 less than *x*" is *x* − 5; "the
  double of the sum of *x* and 3" is 2(*x* + 3), while "the sum of the double of *x* and 3" is 2*x* + 3.
  A fixed amount plus an amount per unit is written fixed + rate·*n*: entry 6 Fr. plus 2 Fr. per ride
  is 6 + 2*n*.
- **Figure sequences (Figurenfolgen).** In a linear sequence every figure adds the same number *d* of
  pieces, so figure *n* has *d*·*n* + *c* pieces, where *c* is the count figure 0 would have (the first
  figure minus *d*). Squares of matchsticks in a row need 4, 7, 10, … sticks: 3*n* + 1. Counting the
  picture another way gives an equivalent term: 4 + 3(*n* − 1) = 3*n* + 1 (the first square, then 3
  sticks for each further one). Two correct counts are a natural reason for equivalence.
- **Multiplying monomials** (`term.mul`): 3*a*·4*b* is one long product 3·*a*·4·*b*; reordering it
  (commutative and associative laws) gives 3·4·*a*·*b* = 12*ab*. Equal letters become a power:
  2*a*·*a* = 2·*a*·*a* = 2*a*²; 3*a*·4*a* = 12*a*²; *a*·*a*·*a* = *a*³. Signs follow the integer rules:
  (−2*a*)·3*b* = −6*ab*, (−*y*)·(−4*y*) = 4*y*². A square of a product squares every factor:
  (3*a*)² = 3*a*·3*a* = 9*a*². As an area: a rectangle 3*a* by 4*b* holds 12 rectangles *a* by *b*.

## 2. Place in the curriculum

- **Before:** order of operations and brackets (`num.ops.order`, `num.ops.brackets`); adding, subtracting and multiplying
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
- **Skills added in phase 4** (graph draft):
  - `term.write` (year 7, basic; MA.1.C.2.j: read terms geometrically and write a linear figure
    sequence as a term, Grundanspruch; MA.1.A.4.i). Before: order of operations and brackets
    (`num.ops.brackets`). After: word equations (`eq.word`), formulas, linear functions. It opens year 7
    so that the later skills have a meaning. Terms for lengths and areas of figures (MA.1.C.2.i) carry
    the Erweiterung mark, so stages 4–5 below may go beyond the basic range *(check)*.
  - `term.mul` (year 7, basic; MA.1.A.4.i; operations with variables as areas, MA.1.C.1.h, is a
    Grundanspruch and fits the area picture *(check)*). Before: `term.collect`, multiplying integers
    (`int.muldiv`). After: expanding brackets (`term.expand`), binomials, power laws (`pow.laws`).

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

`term.write`:
1. One operation in words: "7 more than *x*", "3 times *n*", "*x* divided by 4", "5 less than *y*".
2. Two operations, with and without brackets: "the double of the sum of *x* and 5", "5 less than three
   times *y*"; prices: entry 6 Fr. plus 2 Fr. per ride.
3. Linear figure sequences: figures 1–3 drawn, a term for figure *n* (3*n* + 1, 2*n* + 2, 4*n* − 1).
4. Perimeters and areas of figures with labelled sides (a rectangle *a* by *a* + 3 has perimeter
   4*a* + 6; L-shapes).
5. Matching: which terms fit this figure or situation? Several equivalent ones (4 + 3(*n* − 1) and
   3*n* + 1) next to the wrong ones of section 6.

As built (phase 4), `term.write` swaps stages 4 and 5: level 4 is matching (choose the term that fits
a sequence or a two-operation phrase, checked with figure 3 or with 10), and level 5 is perimeter and
area of a rectangle *v* by *v* + *d* or *k* by *v* + *d*, marked extended (MA.1.C.2.i carries the
Erweiterung mark). L-shapes are left out. Figure sequences are given as the counts of figures 1–3 in
words, since there is no figure-sequence scene yet; a third of level 3 asks for the count of figure 10–25
instead of the term. `term.evaluate` stage 4 replaces the table of values by a choice: which term is
equivalent to this one? Test with *x* = 3 (and *y* = 5); there is no table scene yet.

`term.mul` (items use *a*, *b*, *m*, *n*, *y*, see section 7):
1. Number times monomial: 3·4*a* = 12*a*; 5·2*mn* = 10*mn*.
2. Two monomials with different letters: 3*a*·4*b* = 12*ab*; *m*·5*n* = 5*mn*.
3. The same letter: 2*a*·*a* = 2*a*²; 3*b*·4*b* = 12*b*²; *a*·*a*·*a* = *a*³.
4. Negative factors: (−2*a*)·3*b* = −6*ab*; (−*y*)·(−4*y*) = 4*y*².
5. Three factors and squares of monomials: 2*a*·3*b*·*a* = 6*a*²*b*; (3*a*)² = 9*a*²; (−2*m*)² = 4*m*².

`term.collect` stage 5 combines `term.mul` with collecting; the scheduler should reach it after
`term.mul` (section 10).

## 4. Models and representations

| Model | Scene | Shows well | Breaks down |
|---|---|---|---|
| Strips and squares (algebra tiles): *x* a strip of unknown length, 1 a unit square, *x*² a large square | `area-model` | Like terms are pieces of the same shape and can be pushed together; *x* and *x*² differ | Negative terms need a second colour and "zero pairs"; clumsy after stage 3 |
| Number wall with terms | `number-wall` | A Swiss format: each brick is the sum of the two below; bottom row *a*, 2*a*, 3 gives 3*a*, 2*a* + 3, then 5*a* + 3 | Only addition; numbers grow with the rows |
| Figure with labelled sides | `area-model` | Perimeter *a* + *b* + *a* + *b* = 2*a* + 2*b*: a reason to collect | Only positive coefficients |
| Growing pattern | `dot-array` | A term counts something: squares of matchsticks need 3*n* + 1 sticks; evaluating has a meaning | Only natural values of *n* |
| Table of values | none yet (a table) | Equivalence: 2*x* + 3*y* and 5*xy* differ at *x* = 3, *y* = 5 | A table can refute, never prove |
| Figure sequence (matchsticks, tiles, dots), figures 1–3 | none yet: a new `figure-sequence` scene, or the planned `dot-array` | `term.write`: what stays and what grows; colouring the added part shows *d*·*n* + *c* | Non-linear sequences; large *n* cannot be drawn |
| Rectangle 3*a* by 4*b* split into cells *a* by *b* | `area-model` (planned) | `term.mul`: 12 cells, so 12*ab*; 2*a* by *a* is two squares, 2*a*² | Negative factors; *a*³ needs a solid |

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
- **`term.write`: with a number first.** Replace the unknown by 10, calculate in words, then write the
  same steps with the letter: "5 less than 10" is 10 − 5, so "5 less than *x*" is *x* − 5.
- **Figure sequences:** a table figure number | count; the difference is *d*; go one figure back to find
  *c*; or read the structure from the picture. Check the term with figure 3.
- **`term.mul`:** the sign first (count the negative factors), then numbers with numbers, then letters
  with letters in alphabetical order, equal letters counted into a power.

## 6. Typical mistakes

| Tag | Example | Thinking behind it | What helps |
|---|---|---|---|
| `term.collect.constant-joined` | 4*x* + 3 + 2*x* = 9*x* | A result must be one single term, so the number is absorbed | Tiles: a strip and a square are different pieces; check with *x* = 3 |
| `term.collect.variables-joined` | 2*x* + 3*y* = 5*xy* | Same urge to close the sum; letters read as labels | Check with *x* = 3, *y* = 5: 21 against 75 |
| `term.collect.minus-to-rest` | 7*a* − 2*a* + 3*a* = 2*a* | Applies the minus to everything after it, as if bracketed | Mark each summand with its own sign; tiles |
| `term.collect.hidden-one-dropped` | 4*a* + *a* = 4*a* | A variable without a number counts as nothing | Write 1*a* first; "one *a* is still there" |
| `term.collect.product-added` | 2·3*a* = 5*a* | Combines the numbers by the wrong operation | Write 2·3·*a*; area model of 2 rows of 3*a* |
| `term.evaluate.digit-joined` | 3*x* for *x* = 4 gives 34 | Puts the number in place of the letter without the dot | Substitute with brackets: 3·(4) |
| `term.evaluate.no-brackets` | *x*² for *x* = −3 gives −9 | Substitutes without brackets, so the minus stays outside the power (see `pow.eval.minus-taken-into-base`) | Substitute with brackets: (−3)² = 9 |
| `term.write.order-reversed` | "5 less than *x*" → 5 − *x* | Writes the numbers in the order of the words | Try *x* = 10: 5 less than 10 is 5, and 5 − 10 is not |
| `term.write.brackets-missing` | "the double of the sum of *x* and 3" → 2*x* + 3 | Writes the operations in reading order | Test *x* = 10: the sum is 13, its double 26; 2·10 + 3 = 23 |
| `term.write.start-as-constant` | 4, 7, 10, … → 3*n* + 4 | Takes the first figure as the fixed part | Check figure 1: 3·1 + 4 = 7, not 4 |
| `term.write.step-as-addend` | 4, 7, 10, … → *n* + 3 | Writes "3 more each time" as + 3 | Table: *n* + 3 grows by 1 per figure, not by 3 |
| `term.mul.power-dropped` | 2*a*·3*a* = 6*a* | Equal letters merge into one | *a*·*a* is a square: *a*² |
| `term.mul.added-instead` | 2*a*·*a* = 3*a* | Collects as if it were 2*a* + *a* | Test *a* = 5: 2·5·5 = 50, but 3·5 = 15 |
| `term.mul.sign-lost` | (−2*a*)·3*b* = 6*ab* | Drops or misapplies the sign rule | Sign first: one negative factor gives minus |
| `term.mul.square-coefficient-kept` | (3*a*)² = 3*a*² | Squares only the letter | Write it out: (3*a*)² = 3*a*·3*a* |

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
- `term.evaluate.no-brackets`: for a negative value *v*, every even power of the variable is taken as
  −|*v*|^*p*, the minus outside the power: *x*² − *x* at *x* = −3 gives −9 + 3 = −6.
- `term.write.order-reversed`: for the phrases "*d* less than *X*" and "subtract *d* from *X*" (and each
  locale's phrases whose word order differs from the calculation order): *d* − *X*.
- `term.write.brackets-missing`: for "*k* times the sum (difference) of *X* and *d*": *k*·*X* + *d*
  (*k*·*X* − *d*); for "the sum of *X* and *d*, divided by *k*": *X* + *d* : *k*; for the area of a
  rectangle *k* (or *v*) by *v* + *d*: *k*·*v* + *d* (*v*·*v* + *d*).
- `term.write.start-as-constant`: for a sequence with first value *f* and step *d*: *d*·*n* + *f* (correct:
  *d*·*n* + *f* − *d*).
- `term.write.step-as-addend`: *n* + *d*; dropped when equivalent to the answer (*d* = 1, *f* = 2).
- `term.mul.power-dropped`: only when a letter occurs in two factors: correct coefficient, each letter
  with the highest exponent it has in a single factor (2*a*·3*a* = 6*a*; 2*a*·3*b*·*a* = 6*ab*).
- `term.mul.added-instead`: only when all factors have the same letter part: the sum of the coefficients
  with that letter part (2*a*·*a* = 3*a*). With different letters the numbers-added bug is the existing
  `term.collect.product-added` (3*a*·4*b* = 7*ab*), which `term.mul` items also produce.
- `term.mul.sign-lost`: only when a factor is negative: the negative of the correct product.
- `term.mul.square-coefficient-kept`: (*k*·*v*)² gives *k*·*v*², the coefficient as written; skip if *k* = 1.

Also seen, not tagged yet: *x* + *x* = *x*² and *x*·*x* = 2*x*; 7*x* − *x* = 7; base and rate swapped
in a price term (6*n* + 2 for entry 6 Fr. plus 2 Fr. per ride).
An answer equivalent to the result but not fully collected (6*x* + 2*x* − 3, or 2·3*a*) is right value,
wrong form: the student is asked to finish. The order of summands never matters.
In `term.mul` items *x*·*x* = 2*x* is `term.mul.added-instead`. `term.write` answers are matched by
equivalence too, so 4 + 3(*n* − 1) is right for 3*n* + 1; a figure-sequence answer that is right for
figure 1 only (4*n* for 4, 7, 10, …) is wrong, and the feedback checks it with figure 2.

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
- **`term.write`.** Numbers 1–12; prices in whole francs or with 50 Rp.; sequences with step *d* from 2
  to 6 and figure-0 count *c* from −2 to 6, the first figure at least 2, figures 1–3 drawn. Phrases are
  authored per locale, never translated word by word: word order changes between languages
  ("5 de moins que *x*", "*x* diminuito di 5"), and the order-reversed bug depends on it. Surface forms:
  words to term (expression input), situation to term, figure to term, choose all fitting terms, term to
  the next figure, check a term with figure 3. Contexts: matchstick and tile patterns, square tables
  pushed together in a row (*n* tables seat 2*n* + 2), fence posts, entry plus a price per ride at the
  Chilbi, a mobile plan. Never "fruit salad" here either.
- **`term.mul`.** Coefficients 2–9 (−9 to 9 from stage 4), at most two letters, exponents at most 3,
  products up to 81 in size. No *x* in items: the en locale writes × for times, and the `term.collect`
  generator already leaves *x* out of products. Avoid 2·2 (product equals sum, so the product-added bug
  hides) and coefficient 1 in most factors.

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

**E. With a number first (`term.write`).** "Say it with 10 instead of *x*: 5 less than 10 is 10 − 5. Now
write the same with *x*: *x* − 5. Check: does your term give 5 for *x* = 10?"

**F. See the structure (`term.write`).** "The first square needs 4 sticks, every further square 3 more.
Or: one stick at the start, then 3 for every square, 1 + 3*n*. Both ways count the same sticks, so both
terms are right."

**G. Write out every factor (`term.mul`).** "3*a*·4*b* is 3·*a*·4·*b*. Put the numbers together and the
letters together: 3·4·*a*·*b* = 12*ab*. Two equal letters make a square: *a*·*a* = *a*²." With the
rectangle of 12 cells as the picture.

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
| to write a term | Term aufstellen | écrire une expression littérale | scrivere un'espressione letterale | scriver in term |
| figure sequence | Figurenfolge | suite de figures | successione di figure | successiun da figuras |
| figure number | Figurennummer | numéro de la figure | numero della figura | numer da la figura |
| product | Produkt | produit | prodotto | product |
| power, square | Potenz, Quadrat | puissance, carré | potenza, quadrato | potenza, quadrat |
| monomial | Monom *(check: Swiss Sek usage)* | monôme | monomio | monom |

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
- **Skills added in phase 4.** `term.collect` stage 5 (products and powers) overlaps `term.mul`, but
  `term.mul` depends on `term.collect`. Suggest: keep stage 5 as the level that combines products with
  collecting and let the scheduler unlock it only after `term.mul`, or drop products from it
  *(decide)*.
- Graph: `term.mul` writes *a*² and *a*³, so `pow.eval` (7.4) should be a prerequisite *(suggestion)*.
  `term.write` (7.2) comes before `term.evaluate` (7.5), but checking a term with a figure is
  evaluating; fine if the check stays with natural numbers, otherwise reorder *(check)*.
- **Built in phase 4** *(check)*: `term.write` tries 12 instead of 10 when the divisor is 3, 4 or 6, so
  the trial stays whole. The Italian phrases "*x* aumentato di 5" and "*x* diminuito di 5" follow the
  calculation order, so `term.write.order-reversed` will be rarer in it-CH; the other locales keep the
  reversed word order of section 7. Price items have no tagged bug yet. A `figure-sequence` scene and a
  table scene would let `term.write` stage 3 and `term.evaluate` stage 4 show pictures and tables.
- Is "Monom" used in Swiss Sek textbooks, or only "Produkt" and "Term"? Is "Figurenfolge" the usual
  word? `term.write` phrases need native authors per locale (section 7).
- Sources read for the phase 4 additions (2026-12-04): the project's LP21 MA.1 map (lp21-ma1.md, own-words
  paraphrase of v-fe.lehrplan.ch and zh.lehrplan.ch), the phase 4 skill graph draft and
  packs/math-ch/src/curriculum.ts, this topic's generators.ts, docs/authoring/scene-catalog.md.
- Written from general knowledge of mathematics teaching, not from a specific textbook. Not yet reviewed
  by a teacher.

## 11. Where it is used

| Years | Who | Situation | Numbers | Source |
|---|---|---|---|---|
| 7 | Everyday: sports club | The club's spreadsheet computes each member's fee as a formula: a base fee plus a fee per training group | 80 + 25·*g* Fr. | common knowledge |
| 7–9 | Restaurationsfachmann EFZ | Square tables pushed together in a row for a group: how many tables for how many guests? | *n* tables seat 2*n* + 2; 30 guests need 14 tables | common knowledge |
| 7–9 | Plattenlegerin EFZ | Border tiles around a square floor of *n* by *n* tiles | 4*n* + 4 border tiles; *n* = 12 gives 52 | common knowledge |
| 8–9 | Zimmermann EFZ | A fence with *n* fields needs *n* + 1 posts and 2*n* rails; the material cost is a term in *n* | 25(*n* + 1) + 12·2*n* Fr. *(prices check)* | common knowledge |
| 8–9 | Informatikerin EFZ, Applikationsentwicklung | The price of a mobile plan is written as a formula in code | 15 + 2.50·*g* Fr. for *g* GB | common knowledge |
| 8–9 | Step to later mathematics | Products of terms (`term.mul`) are needed for expanding brackets, binomial formulas, power laws and area and volume formulas (*a*·*a*·*a* = *a*³) | – | phase 4 skill graph |
