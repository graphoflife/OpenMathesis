---
topic: num.written-mul-div
title: Written multiplication and division
title_de: Schriftlich multiplizieren und dividieren
area: MA.1
years: [5, 6]
lp21: [MA.1.A.3.e, MA.1.B.2.f]
skills: [num.mul.written, num.div.written, num.div2]
status: draft
---

## 1. The mathematics

**Optional methods.** Lehrplan 21 names no written multiplication and no written division. It asks for
multiplying and for dividing by one-digit divisors, mentally or with one's own written steps
(MA.1.A.3.e), and for checking the number of digits of products and quotients (MA.1.B.2.f). The column
algorithms below are offered as `extended` skills off the main path, for classes and students who use
them. Nothing in the main path depends on them.

- **Long multiplication (`num.mul.written`).** It is the Malkreuz with one factor split by place and each
  row done digit by digit: 347 · 26 = 347 · 20 + 347 · 6. Each row multiplies the whole first factor by
  one digit, from the ones to the left, with carries: 347 · 6: 7 · 6 = 42, write 2, carry 4; 4 · 6 = 24,
  plus 4 is 28, write 8, carry 2; 3 · 6 = 18, plus 2 is 20. Row 2'082. The row for the tens digit is
  347 · 2 = 694 tens, so it is shifted one place to the left (its last digit stands under the 2). The rows
  are added in columns: 6'940 + 2'082 = 9'022.
- **Written division (`num.div.written`).** It is semi-written division with the largest possible parts,
  one place at a time. 7'452 : 6: 7 thousands : 6 = 1 thousand, 1 thousand left; 14 hundreds : 6 =
  2 hundreds, 2 hundreds left; 25 tens : 6 = 4 tens, 1 ten left; 12 ones : 6 = 2. Quotient 1'242. What is
  left of one place is exchanged into the next ("bring down the next digit"). The partial products
  6, 12, 24, 12 are subtracted, which is why each step needs a one-digit multiplication and a subtraction.
- **Zeros and remainders.** A part smaller than the divisor gives the quotient digit 0, which must be
  written: 6'318 : 6: 6 : 6 = 1; 3 : 6 = 0; 31 : 6 = 5, 1 left; 18 : 6 = 3; quotient 1'053, not 153. What is
  left after the last digit is the remainder: 7'453 : 6 = 1'242 R 1, because 1'242 · 6 + 1 = 7'453.
- **Two-digit divisors (`num.div2`).** The same layout; each quotient digit is estimated with the rounded
  divisor, then checked. 1'653 : 29: 165 : 30 gives 5, 5 · 29 = 145, 20 left; 203 : 30 gives 6, but
  6 · 29 = 174 leaves 29, not less than 29, so the digit is 7. Quotient 57. A digit is right when the
  product fits and what is left is smaller than the divisor.
- **Number of digits (MA.1.B.2.f).** 347 · 26 lies between 300 · 20 = 6'000 and 400 · 30 = 12'000.
  7'452 : 6 starts with thousands (7 : 6), so four digits; 1'476 : 6 starts with hundreds (14 : 6), so three.

Layout in German-Swiss schools *(check)*: one line holds the problem and the result, partial work below.

```
347 · 26              7452 : 6 = 1242
    694              −6
    2082              14
    ----             −12
    9022               25
                      −24
                        12
                       −12
                         0
```

The multiplication starts with the highest digit of the second factor; some classes start with the ones
or write 6940 with its zero *(check)*. Romandie and Ticino probably use other layouts (the French "potence")
*(check per region)*. The app checks only the result; layouts affect only the drawing of steps.

**As built (phase 4).** Both layouts are the `column-calc` scene (squared paper), as drawn above, in every
locale. Multiplication: the head "347 · 26", the rows from the highest digit of the second factor, each
ending under its digit (no trailing zero), the rule and the result. Carries are drawn small only for a
one-digit second factor (one row); a zero digit of the second factor gives no row. Division: the head
"7452 : 6 = 1242" (unknown quotient digits as "?"), then the staircase with minus signs, one free square
on the left for them. A quotient digit 0 writes no product line; its digit is brought down with the
next one. The scene has no "R": the remainder is the last line under the rule, and the text says
"R 1" (de-CH) or "reste 1" / "resto 1" (fr-CH, it-CH) through the shared remainder notation.

## 2. Place in the curriculum

- **Before:** semi-written multiplication (`num.mul1.semi`, `num.mul2.semi`, note num-mul-semi) and
  semi-written division with remainder (`num.div1.semi`, `num.div1.remainder`, note num-div-1digit);
  written addition and subtraction (`num.add.written`, `num.sub.written`) for adding rows and subtracting
  partial products; rounding (`num.round`) for estimating.
- **After:** written multiplication and division of decimals (`dec.mul`, `dec.div`); fraction to decimal
  by division (`frac.to-dec`: 3 : 8 = 0.375, 1 : 3 = 0.333…); later polynomial division (Gymnasium) uses the
  same layout.
- **School year:** 5–6, after the semi-written methods: `num.mul.written` 5.5, `num.div.written` 5.8,
  `num.div2` 6.2.
- **Tier:** `extended` for all three (not named in LP21). Two-digit divisors are the most demanding part.

## 3. How understanding develops

1. A multi-digit number times a one-digit number in columns: 347 · 6 = 2'082, 2'486 · 7 = 17'402.
2. Times a two-digit number: 347 · 26 = 9'022, 58 · 73 = 4'234.
3. Zeros in a factor: 305 · 48 = 14'640, 470 · 36 = 16'920, 347 · 206 = 71'482.
4. Three-digit times three-digit: 468 · 357 = 167'076.
5. Division by a one-digit number, first digit at least the divisor: 738 : 6 = 123, 9'648 : 4 = 2'412.
6. First digit smaller than the divisor: 1'476 : 6 = 246, 3'752 : 8 = 469.
7. Zeros in the quotient: 6'318 : 6 = 1'053, 2'436 : 4 = 609, 4'830 : 6 = 805.
8. Remainders and five-digit dividends: 7'453 : 6 = 1'242 R 1, 25'371 : 7 = 3'624 R 3.
9. Divisor a full ten: 840 : 40 = 21, 2'520 : 30 = 84.
10. Two-digit divisor where the rounded divisor gives the digit at once: 966 : 42 = 23, 1'312 : 32 = 41,
    7'452 : 23 = 324.
11. Digits that need correcting (divisor ones 6–9): 1'653 : 29 = 57, 8'478 : 27 = 314.
12. Zeros and remainders: 4'715 : 23 = 205, 1'000 : 24 = 41 R 16.

Stages 1–4 are the levels of `num.mul.written`, 5–8 of `num.div.written`, 9–12 of `num.div2`.

As built: the twelve stages are the twelve levels, in this order. Details in section 7.

## 4. Models and representations

| Model | Scene | Shows well | Breaks down |
|---|---|---|---|
| Malkreuz with one factor split | `area-model` (planned) | Why the tens row is shifted: 347 · 20 is a row of its own | Not the column layout itself |
| Column layout with shifted rows | `place-value-table` | Adding the rows (`op` `+`, then `=`), with `null` cells for the shift | v1 cannot show the factor line "347 · 26", carries, or the division layout |
| Notes and coins shared out in rounds (or `base-ten-blocks`) | `coins` (planned) | Division place by place: share thousands, exchange what is left into hundreds ("bring down") | Slow for large numbers; only sharing, not grouping |
| Multiples of the divisor on a line | `number-line` | 23, 46, 69, 92, …: which multiple fits under 74 | Only one step at a time |

A new scene is needed for the layouts: a column calculation (`written-calculation`, working name) with the
problem line, right-aligned rows, shifts, small carries, subtraction marks and the division staircase. The
same scene would serve the carry rows of written addition and subtraction. Until it exists, steps are
written as true equations in text ("14 hundreds : 6 = 2 hundreds, 2 hundreds left").

As built: that scene now exists as `column-calc` and draws every layout and every step (section 1). The
multiplication lesson starts from the Malkreuz (`area-model` with `cross`, 347 · (20 + 6)). The sharing
lesson uses the place-value table (7452) and base-ten blocks (14 hundreds, then 25 tens) in place of the
planned `coins` scene, which is not in the catalog. The multiples of the divisor are written as a list in
the text, not on a number line.

## 5. Strategies and procedures

- **Estimate first.** Round to one significant digit: 347 · 26 ≈ 300 · 30 = 9'000; 7'452 : 6 ≈ 7'200 : 6 =
  1'200. Decide the number of digits before calculating.
- **Long multiplication:** rows from the highest digit of the second factor (as in the layout above) or
  from the ones; each row shifted under its digit; add the rows with written addition. A zero digit in the
  second factor gives no row, but the next row shifts one more place.
- **Written division by a one-digit number:** first part = the leading digits that are at least the
  divisor → quotient digit by "think the multiplication" → multiply, subtract → bring down the next digit →
  repeat; write a 0 whenever the part is smaller than the divisor.
- **Two-digit divisors, two ways.** (a) Write the multiples of the divisor first (23, 46, 69, 92, 115, …):
  each step is a lookup, safe for all students. (b) Round the divisor to tens and estimate, then correct
  by one up or down. Teach (a) first, then (b) as the faster way.
- **Check:** multiply back (quotient · divisor + remainder = dividend); for products, compare with the
  estimate or swap the factors.

**Worked solution for `num.div.written`** (1'476 : 6): (1) estimate: 14 hundreds : 6 → three digits, about
240; (2) 14 : 6 = 2 — `sub` → `num.div.facts` (12 : 6) — 2 · 6 = 12, 14 − 12 = 2; (3) bring down 7: 27 : 6 =
4, 24, 3 left; (4) bring down 6: 36 : 6 = 6, 0 left; (5) 246; check 246 · 6 = 1'476 — `uses`
`num.mul1.semi`. **Hints**, graded: "How many digits will the result have?" → "14 hundreds shared by 6:
how many hundreds each, and how many are left?" → "Bring down the 7: now 27 tens."

As built:
- **Multiplication.** (1) The estimate, every factor rounded to its leading place (347 · 26 ≈ 300 · 30 =
  9'000). (2) For a one-digit second factor, one step per digit product with its carry, each with the
  times-table fact as a sub-step (`num.times.*` via `factStep`). For a longer second factor, one step per
  row from the highest digit ("694 tens: the row moves one place to the left"), each with the row as a
  sub-step (this generator, one-digit second factor); a zero digit gets a step of its own ("gives no
  row"); then the rows added, with `num.add.written` as a sub-step on the shifted values (6'940 + 2'082).
  (3) The result, compared with the estimate.
- **Division.** (1) Where the result starts and how many digits it has ("14 : 6, so with the hundreds:
  3 digits"); no separate rounded estimate. (2) One step per quotient digit: bring down, then divide,
  multiply and subtract. One-digit divisors: "27 : 6 = 4 R 3, because 4 · 6 = 24 and 27 − 24 = 3", the
  fact as a sub-step. Two-digit divisors: "Estimate with 30: 203 : 30 gives about 6. But 6 · 29 = 174 leaves
  29, not smaller than 29: the digit is too small. With 7: …", with `num.mul1.semi` as a sub-step for the
  product (digit ≥ 3, divisor not a full ten). A digit 0 says "4 is smaller than 9: 9 goes 0 times. Write
  0." (3) The result and the check by multiplying back (with "+ r" when there is a remainder).
- **Hints.** Multiplication: the estimate → the first row (or the first digit product) → how the rows
  shift. Division: the first part and the digit count → the first step worked out → "bring down the next
  digit; if the divisor does not go in, write 0". Two-digit divisors: the rounded divisor (or the tens
  digit, for a full-ten divisor) → the multiples of the divisor.

## 6. Typical mistakes

Notation: a · b with b's digits; a : d = q R r.

| Tag | Example | Thinking behind it | What helps |
|---|---|---|---|
| `num.mul.written.no-shift` | 347 · 26 = 2'776 | Writes the tens row right-aligned like the ones row | Malkreuz: the row is 347 · 20; estimate 9'000 |
| `num.mul.written.carry-dropped` | 347 · 26 = 8'682 | Writes the ones digit of each digit product and forgets the carries | Write the small carry at once; estimate |
| `num.mul.written.zero-row-skipped` | 347 · 206 = 9'022 | Skips the zero digit and does not shift the next row past it | Write a row of zeros, or shift two places; estimate 350 · 200 = 70'000 |
| `num.div.written.zero-dropped` | 6'318 : 6 = 153 | Does not write the 0 when a part is smaller than the divisor | Count the digits first: 6'318 : 6 has four digits |
| `num.div.written.step-remainder-dropped` | 9'648 : 4 = 2'112 | Divides each digit on its own and forgets what is left | Bring the left-over down with the next digit; multiply back |
| `num.div2.zero-dropped` | 4'715 : 23 = 25 | As above, with a two-digit divisor | Estimate: 4'715 : 23 is about 200 |
| `num.div2.digit-too-small` | 966 : 42 = 22 R 42 | The last estimate was one too small and the remainder is not compared with the divisor | "Is what is left smaller than 42?"; write the multiples of 42 |
| `num.div2.divisor-split` | 840 : 24 = 252 | Splits the divisor like a factor: 840 : 20 + 840 : 4 | Only the dividend may be split; multiply back: 252 · 24 is far from 840 |

Rules for the generator (drop a bug whose value equals the correct answer or an earlier bug):
- `num.mul.written.no-shift`: a · (sum of the digits of b).
- `num.mul.written.carry-dropped`: each row a · bᵢ is formed digit by digit, keeping only the ones digit of
  each digit product, the leftmost digit product written in full (347 · 6 → 18|4|2 = 1'842;
  347 · 2 → 684); the rows are then shifted and added correctly (6'840 + 1'842).
- `num.mul.written.zero-row-skipped`: only when b has a zero digit between non-zero digits: a · (b with
  that zero removed).
- `num.div.written.zero-dropped` and `num.div2.zero-dropped`: only when q has a zero digit: q with its
  zeros removed, same remainder.
- `num.div.written.step-remainder-dropped`: the first part is the shortest leading part ≥ d; every later
  digit is divided alone; each step writes ⌊part : d⌋ and drops what is left (9'648 : 4 → 2, 1, 1, 2;
  456 : 3 → 112). Remainder field: the last step's left-over.
- `num.div2.digit-too-small`: (q − 1) R (r + d).
- `num.div2.divisor-split`: only when d = 10t + u with u ≠ 0 and both a : 10t and a : u are whole:
  a : 10t + a : u *(check how common in written work; expected mainly in bare items)*.

Not tagged: a wrong times-table fact inside a step; a subtraction error in a step; a misread digit.

As built: the rules above, with these details. `zero-row-skipped` only for a three-digit second factor
with a zero in the middle (206). `step-remainder-dropped` needs a step before the last that leaves
something (every level of `num.div.written` has one); its feedback names the first step that wrote a
digit and left something, else the first that left something. `num.div2.divisor-split` is kept as
written *(check with a teacher)*; it fires only when both quotients are whole, so it is rare. In the
"find the mistake" items (section 7) the three multiplication tags are the answer choices.

## 7. Good problems

- **`num.mul.written`.** Level 1: three- or four-digit times 3–9, product ≤ 99'999. Level 2: two- or
  three-digit times 12–99, product ≤ 99'999. Level 3: a zero digit in either factor (305, 470, 206).
  Level 4: three-digit times three-digit, product < 1'000'000. Each row should have at least one carry.
- **`num.div.written`.** Build from q and d (3–9): a = q · d (+ r). Level 1: first digit of a ≥ d, q
  three- or four-digit. Level 2: first digit < d. Level 3: q with a zero digit. Level 4: r from 1 to d − 1,
  a up to five digits.
- **`num.div2`.** d from 12 to 99 without full tens (except level 1, where d is 20–90 in tens). Level 2:
  divisors whose ones digit is 1–4 (rounding down usually gives the right digit). Level 3: ones digit 6–9.
  Level 4: q with a zero, r ≠ 0. q at most three digits, a at most five.
- **Satisfying.** Packages that reveal a pattern: 1'443 · 7 = 10'101, 1'443 · 14 = 20'202,
  1'443 · 21 = 30'303; 9'999 : 9 = 1'111, 8'888 : 8 = 1'111. Checks that close neatly by multiplying back.
- **Avoid.** Divisors 1, 2, 10, 11; steps without any carry or left-over (the layout then teaches
  nothing); results above a million; items beyond the level ranges that a person would type into a
  calculator.
- **Surface forms.** Bare; the layout with some rows or digits given; "How many digits will the result
  have?" (choice); estimate first; find the mistake with a bug answer; multiply back; now and then a word
  problem whose remainder must be interpreted (the skill `num.div1.remainder`).
- **Contexts.** A yearly membership of Fr. 1'476 in 12 monthly instalments; 24 pupils share a bus for
  Fr. 1'080; a cycling holiday of 1'248 km in 16 days; 36 crates of 18 kg apples at the Mosterei; a train
  of 12 cars with 64 seats. Keep pairs realistic (no 468 crates of 357 apples).
- **Notation.** Remainder "R" in de-CH (LP21 example writes 11 R1); fr-CH and it-CH probably spell "reste",
  "resto" *(check)*. Answer fields: quotient and remainder.

As built:
- **Answers.** Every division item uses the existing `quotientRemainder` answer (an empty remainder
  counts as 0; the prompt says so). Multiplication items take a number, or a choice in mistake items.
- **Forms.** Bare (only the result is checked) and the layout with "?" in the result cells, about
  equally often. Multiplication levels 2–3 also have "find the mistake": a named student's layout with a
  wrong result, three causes to choose from (rows not shifted, carries forgotten, the zero row). Not
  built: "how many digits" choice items and estimate-first items (`num.estimate` and `num.round` cover
  them, and a result field cannot check an estimate band); layouts with some rows given (a puzzle would
  need several fields); word problems with a remainder to interpret (`num.div1.remainder` has them).
- **`num.mul.written` levels.** (1) 3–4 digits without zeros times 3–9, product to 99'999, at least one
  carry. (2) 2–3 digits times 12–99, no zeros, product to 99'999. (3) A three-digit factor with a zero
  times a two-digit number (305 · 48), or a three-digit number without zeros times one like 206. (4) Three
  digits times three digits, no zeros, product below a million. At every level the product lies within
  2/3 to 3/2 of the leading-place estimate, so the final "fits the estimate" stays true. "Each row has a
  carry" is checked only at level 1.
- **`num.div.written` levels** (divisor 3–9). (1) First digit at least d, quotient of 3–4 digits
  without zeros, no remainder. (2) First digit smaller than d, quotient of 3 digits. (3) A zero inside
  the quotient, dividend up to four digits, no remainder. (4) A remainder, dividend of 4–5 digits.
  Every level needs a step before the last that leaves something.
- **`num.div2` levels** (quotient of 2–3 digits, dividend up to five digits). (1) Full-ten divisors
  20–90, no remainder, dividend up to four digits. (2) Ones digit 1–4, every rounded estimate right at
  once. (3) Ones digit 6–9, at least one estimate to correct. (4) Any ones digit but 0, a zero in the
  quotient or a remainder. The estimate rounds the divisor to tens and is kept between 1 and 9.

## 8. Ways to explain it

**A. The Malkreuz, squeezed into columns (multiplication).** "347 · 26 is 347 · 20 plus 347 · 6. Do the
ones row: 2'082. The tens row is 347 · 2 tens = 694 tens. Tens belong one place further left, so the 4
stands under the tens. Add both rows: 9'022."

**B. Sharing notes in rounds (division).** "Share Fr. 7'452 among 6. Thousands: each gets 1, one
thousand-note is left. Change it into ten hundreds: 14 hundreds. Each gets 2 hundreds, 2 are left: 25 tens.
Each gets 4 tens, 1 ten is left: 12 ones. Each gets 2. Each person has 1'242 francs."

**C. How often does it fit? (two-digit divisors).** "1'653 : 29. Write the 29-row: 29, 58, 87, 116, 145,
174, 203, … Which is the largest under 165? 145, that is 5 · 29; 20 are left. Bring down the 3: 203. 203 is
exactly 7 · 29. So 57."

**D. Estimate, then count the digits.** "7'452 : 6 is a bit more than 6'000 : 6 = 1'000, so the result has
four digits and starts with 1. If you get 153 or 12'420, something went wrong."

As built: four lessons. A is `num.mul.written.rows` (the Malkreuz 347 · (20 + 6), the tens row 694
shifted, the ones row 2'082 with carries, the rows added and compared with the estimate; example at
level 2 with 347 · 26). B is `num.div.written.sharing` (7'452 francs in notes shared among 6: the
place-value table, 14 hundreds and 25 tens as blocks, then the staircase; example at level 1 with
7'452 : 6). D is `num.div.written.digits` (the estimate 6'000 : 6, where 1'476 : 6 starts, the 0 in
6'318 : 6 = 1'053, the check with and without remainder; example at level 3 with 6'318 : 6). C is
`num.div2.multiples` (the multiples of 29, 165 and 203, then the rounded divisor 30 and the correction
from 6 to 7; example at level 3 with 1'653 : 29). The multiplication lesson starts with the tens row
because the layout does (section 1); the theory text above starts with the ones row.

## 9. Vocabulary

| EN | DE | FR | IT | RM *(check all)* |
|---|---|---|---|---|
| written (long) multiplication | schriftliche Multiplikation | multiplication en colonnes | moltiplicazione in colonna | multiplicaziun en scrit |
| written (long) division | schriftliche Division | division en colonnes, division posée *(check)* | divisione in colonna | divisiun en scrit |
| row, partial product | Zeile, Teilprodukt | ligne, produit partiel | riga, prodotto parziale | lingia, product parzial |
| shift one place | um eine Stelle einrücken | décaler d'un rang | spostare di un posto | spustar per ina posiziun |
| carry | Übertrag | retenue | riporto | transport |
| bring down (a digit) | (die nächste Ziffer) herunterholen | abaisser (le chiffre suivant) | abbassare (la cifra seguente) | prender giu la proxima cifra |
| remainder | Rest | reste | resto | rest |
| two-digit divisor | zweistelliger Divisor | diviseur à deux chiffres | divisore di due cifre | divisur da duas cifras |
| multiples of the divisor | Einmaleins des Divisors, Vielfache | multiples du diviseur | multipli del divisore | multipels dal divisur |
| number of digits | Stellenzahl, Anzahl Stellen | nombre de chiffres | numero di cifre | dumber da cifras |
| check by multiplying back | Probe (Umkehraufgabe) | preuve par la multiplication | prova con la moltiplicazione | cumprova |

## 10. Open questions and sources

- **Optional status.** Confirmed in the project's LP21 map and curriculum notes: LP21 names no written
  multiplication or division. Do Swiss textbooks still teach them in year 5 or 6, and in which cantons?
  *(check)* If a teacher reports that most classes skip them, the skills stay but leave the default plan.
- **Layouts.** The one-line German-Swiss layout ("7452 : 6 = 1242" with partial products below), the
  order of rows in long multiplication, whether minus signs are written, and the layouts in Romandie and
  Ticino *(check per region)*. The step drawing should follow the locale.
- **Graph.** `num.div.written` has prerequisites `num.div1.remainder` and `num.mul.written`. It needs a
  one-digit multiplication and a written subtraction, not long multiplication: suggest `num.mul1.semi`
  and `num.sub.written` instead of `num.mul.written`. `num.mul.written` should also list `num.add.written`
  (adding rows). `num.div2` could list `num.round` (estimating quotient digits).
- How common is `num.div2.divisor-split` in Swiss classrooms? Keep it only if a teacher or data confirms.
- The column-calculation scene does not exist yet. Romansh terms and the marked French and Italian terms
  need a native speaker. *(As built: it exists, see section 1. The French and Italian layouts are drawn
  like the German-Swiss one until a teacher from Romandie or Ticino says otherwise; the words "abaisser"
  and "abbassare" follow the German "herunterholen".)*
- The uses card for Elektroinstallateur is filed under the field `construction`, the Kauffrau under
  `office`, the Zimmerin under `wood-metal`. The Landwirt card (milk per cow) was left out: the yield
  is not checked.
- Sources read on 2026-12-04: the project's LP21 MA.1 map (zh.lehrplan.ch: MA.1.A.3.e, MA.1.B.2.f) and
  curriculum notes; K. Hess (2023), Beilage 2 (PH Zug), on written methods as bare recipes; a search
  summary (not the full text) of German papers on dropping written division in some German states.
  Otherwise written from general knowledge of mathematics teaching. Not yet reviewed by a teacher.

## 11. Where it is used

Honest framing: at work, products and quotients of this size are done with a calculator, a till or a
spreadsheet. What stays useful is the estimate and the digit count that catch a typing error, and the
written methods prepare decimals (`dec.mul`, `dec.div`) and later polynomial division.

| Years | Who | Situation | Numbers | Source |
|---|---|---|---|---|
| 5–6 | Everyday: a family | A yearly club membership is paid in monthly instalments | Fr. 1'476 : 12 = Fr. 123 | common knowledge |
| 5–6 | Everyday: a school class | The bus for the Klassenlager is shared by all pupils | Fr. 1'080 : 24 = Fr. 45 | common knowledge |
| 6–8 | Kauffrau EFZ | She spreads a yearly software licence over the months for the budget | Fr. 4'260 : 12 = Fr. 355 | common knowledge |
| 6–8 | Elektroinstallateur EFZ | He works out how many 24 m cable runs he gets from a 500 m drum | 500 : 24 = 20 R 20: 20 runs, 20 m left | common knowledge |
| 7–9 | Zimmerin EFZ | She adds up the timber for 24 rafters of 4'350 mm | 24 · 4'350 mm = 104'400 mm ≈ 104.4 m | common knowledge |
| 6–8 | Landwirt EFZ | He estimates a day's milk: 18 cows at about 23 l | 18 · 23 l = 414 l | common knowledge *(check typical yield)* |

As built: five cards, the Landwirt left out (section 10). Music lessons for Fr. 1'476 a year in 12
instalments, with the check 123 · 12 (years 5–6, everyday, money; a family instead of a club, so that the
yearly sum does not claim a typical club fee); the Klassenlager coach, Fr. 1'080 : 24 (years 5–6,
everyday, travel; the staircase as picture); the Kauffrau's licence, 4'260 : 12 = 355, with the estimate
3'600 : 12 = 300 and the digit count (years 6–8, trade, office); the Elektroinstallateur's drum,
500 : 24 = 20 R 20 (years 6–8, trade, construction); the Zimmerin's 24 rafters of 4'350 mm for the
material list, with a slider for the number of rafters (years 7–9, trade, wood-metal). The Kauffrau card
says that the spreadsheet does the calculation and that the estimate catches a typing error.
