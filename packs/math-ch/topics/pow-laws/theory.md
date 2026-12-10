---
topic: pow.laws
title: Laws of powers
title_de: Potenzgesetze
area: MA.1
years: [9, 9]
lp21: [MA.1.A.4.m, MA.1.A.1.k, MA.1.A.3.j]
skills: [pow.laws, pow.negative]
status: draft
---

## 1. The mathematics

A power *a*ⁿ with a natural exponent is a product of *n* factors *a* (pow.basics). Every law below follows from
writing the factors out and counting them.

| Law | Example | Reason |
|---|---|---|
| Same base, multiply: *a*ᵐ·*a*ⁿ = *a*ᵐ⁺ⁿ | *a*³·*a*⁴ = *a*⁷ | (*a·a·a*)·(*a·a·a·a*): 3 + 4 factors |
| Same base, divide: *a*ᵐ : *a*ⁿ = *a*ᵐ⁻ⁿ (*a* ≠ 0) | *a*⁵ : *a*² = *a*³ | two factors above and below cancel |
| Same exponent, multiply: *a*ⁿ·*b*ⁿ = (*ab*)ⁿ | 2³·5³ = 10³ | regroup the factors in pairs 2·5 |
| Same exponent, divide: *a*ⁿ : *b*ⁿ = (*a* : *b*)ⁿ (*b* ≠ 0) | 15³ : 5³ = 3³ | the same pairing in a fraction |
| Power of a power: (*a*ᵐ)ⁿ = *a*ᵐ·ⁿ | (*a*²)³ = *a*⁶ | *a*²·*a*²·*a*²: three groups of two |

- **Read both ways.** (2*x*)³ = 2³·*x*³ = 8*x*³: the exponent applies to every factor inside the bracket.
  (−3*a*²)² = 9*a*⁴.
- **No law for sums.** *a*² + *a*³ stays as it is; *a*³ + *a*³ = 2*a*³ (collecting), not *a*⁶;
  2³ + 2⁴ = 8 + 16 = 24, which is no power of 2. Different base and different exponent (2³·3⁴): no law applies.
- **Exponent 0.** *a*³ : *a*³ = *a*⁰ and also = 1, which agrees with *a*⁰ = 1 from pow.basics.
- **Negative exponents.** The quotient law continued: *a*² : *a*⁵ = (*a·a*)/(*a·a·a·a·a*) = 1/*a*³, and the law
  says *a*⁻³. So *a*⁻ⁿ = 1/*a*ⁿ (*a* ≠ 0). Staircase: 10³ = 1000, 10² = 100, 10¹ = 10, 10⁰ = 1, 10⁻¹ = 0.1,
  10⁻² = 0.01; every step down divides by 10. A negative exponent makes a fraction, never a negative number:
  2⁻³ = 1/8 = 0.125. The sign comes from the base only: (−2)⁻³ = −1/8. (1/2)⁻¹ = 2; (2/3)⁻² = 9/4.
- **All five laws hold for integer exponents** (base ≠ 0): 10⁵·10⁻³ = 10²; (10⁻²)³ = 10⁻⁶; *a*⁴ : *a*⁻² = *a*⁶.
- **Scientific notation (wissenschaftliche Schreibweise) for small numbers:** *m*·10⁻ⁿ with 1 ≤ *m* < 10.
  0.00034 = 3.4·10⁻⁴: the decimal point moves 4 places to the right to give 3.4. Multiplying by 10⁻ⁿ moves every
  digit *n* places to the right. Unit prefixes: milli 10⁻³, micro (µ) 10⁻⁶, nano 10⁻⁹; 1 µm = 10⁻⁶ m.
- **Calculating in scientific notation:** multiply the numbers, add the exponents, normalise:
  (3·10⁻⁴)·(5·10⁶) = 15·10² = 1.5·10³; (8·10⁻³) : (2·10⁻⁵) = 4·10². Comparing: the exponent decides first,
  so 3·10⁻⁵ < 2·10⁻⁴.

## 2. Place in the curriculum

- **Before:** `pow.eval` (including *a*⁰ and negative bases), `pow.ten`, `pow.sci` (scientific notation with
  positive exponents); `term.mul` (3*x*·2*x* = 6*x*²); `frac.reduce` (cancelling, reciprocal); `dec.pow10`.
- **Inside the topic:** `pow.laws` → `pow.negative`.
- **After:** roots as powers and exponential functions (Gymnasium); exponential growth (MA.3, LP21 C.2.k);
  algebraic fractions (MA.1.A.4.m); units in physics, chemistry and biology.
- **School year:** 9.
- **LP21:** laws for powers in MA.1.A.4.m, scientific notation with negative exponents in MA.1.A.1.k, rewriting
  terms with powers and operating in scientific notation in MA.1.A.3.j. All three steps come after the
  Grundanspruch of their competence, so they go beyond the minimum.
- **Tier:** extended, both skills (graph draft). Numeric items with base 10 (stages 1–2 of `pow.negative`) are
  what most students meet in science lessons anyway *(check whether they should be basic)*.

## 3. How understanding develops

`pow.laws`:
1. Same base, multiply, numbers then letters, answer as one power: 2³·2⁴ = 2⁷; 10²·10³ = 10⁵; *a*³·*a*⁴ = *a*⁷;
   *x*·*x*⁵ = *x*⁶ (hidden exponent 1, at the end of the stage).
2. Same base, divide, with : and with a fraction bar: 5⁶ : 5² = 5⁴; *a*⁷ : *a*³ = *a*⁴; *a*⁷/*a*³; 10⁸ : 10⁸ = 1.
3. Power of a power and power of a product: (*a*²)³ = *a*⁶; (10³)² = 10⁶; (2*x*)³ = 8*x*³; (3*a*²)² = 9*a*⁴.
4. Same exponent: 2³·5³ = 10³ = 1000; 4²·25² = 100² = 10'000; 15³ : 5³ = 27; 0.5⁴·2⁴ = 1.
5. Coefficients, two variables, and sums that stay: 3*a*²·4*a*³ = 12*a*⁵; (2*x*²*y*)³ = 8*x*⁶*y*³;
   12*a*⁵*b* : (4*a*²*b*) = 3*a*³; *a*² + *a*³ is already as simple as possible.

`pow.negative`:
1. Meaning: 10⁻¹ = 0.1, 10⁻³ = 0.001; 2⁻¹ = 1/2, 2⁻³ = 1/8, 5⁻² = 1/25; and back: 1/1000 = 10⁻³.
2. Small numbers in scientific notation: 0.00034 = 3.4·10⁻⁴; 7.2·10⁻⁵ = 0.000072; 0.5 mm = 5·10⁻⁴ m.
3. Laws with negative exponents, numeric bases: 10⁵·10⁻³ = 10²; 2⁻²·2⁵ = 2³; 10⁻² : 10³ = 10⁻⁵; (10⁻²)³ = 10⁻⁶.
4. Letters: *a*⁻²·*a*⁵ = *a*³; *a*² : *a*⁵ = *a*⁻³ = 1/*a*³; (*x*⁻¹)² = *x*⁻²; 6*x*² : (3*x*⁵) = 2*x*⁻³.
5. Calculating and comparing in scientific notation: (3·10⁻⁴)·(5·10⁶) = 1.5·10³; (8·10⁻³) : (2·10⁻⁵) = 4·10²;
   25·10⁻⁴ = 2.5·10⁻³; 3·10⁻⁵ < 2·10⁻⁴.

Each stage is one level. The hurdle in `pow.laws` is telling the product law from the power-of-a-power law
(stage 3 against stage 1); in `pow.negative` it is "negative exponent, not negative number" (stage 1).

## 4. Models and representations

| Model | Scene | Shows well | Breaks down |
|---|---|---|---|
| Factors written out in a row, cancelled in a fraction | none yet *(candidate: a factor row with cancelling, or strike-through in steps)* | Every law as counting; *a*² : *a*⁵ leaves three *a* below the bar | Long for exponents above 6; the point is to stop needing it |
| Staircase of powers | none yet (a table) | 10³ … 10⁻³ and 2³ … 2⁻³: each step divides; negative exponents continue the pattern | A pattern, not a proof |
| Place-value table | `place-value-table` (places 0 to −6) | 10⁻ⁿ as columns; ·10⁻³ moves the digits three columns right; 0.00034 has its 3 in the 10⁻⁴ column | Very wide beyond 10⁻⁶ |
| Square and cube | planned `area-model` | (2*x*)² is four squares *x*², (2*a*)³ eight cubes *a*³: the coefficient is raised too | Only exponents 2 and 3 |
| Size ladder (orders of magnitude) | none yet *(candidate: logarithmic `number-line` option)* | From 10⁻⁹ m (nanometre) to 10⁷ m: each step is ·10 | A linear number line cannot show it |

## 5. Strategies and procedures

- **Write out, then count** (first, for small exponents): *a*³·*a*⁴ = *aaa*·*aaaa* = *a*⁷. The law is the summary
  of the counting, introduced after a few written-out examples.
- **Look before using a law:** same base? same exponent? power of a power? If none, no law applies (2³·3⁴,
  *a*² + *a*³).
- **Numbers with numbers, powers of the same letter with each other:** 3*a*²·4*a*³ = (3·4)·(*a*²·*a*³) = 12*a*⁵.
- **Negative exponent → fraction:** "a minus in the exponent moves the power below the fraction bar":
  *a*⁻³ = 1/*a*³.
- **Scientific notation:** count the places the point moves; multiply the numbers and add the exponents; then
  normalise so that 1 ≤ *m* < 10.
- **Check with a number:** *a* = 3 (not 0, 1 or 2): *a*³·*a*⁴ = 27·81 = 2187 = 3⁷, while 3¹² = 531'441.

## 6. Typical mistakes

| Tag | Example | Thinking behind it | What helps |
|---|---|---|---|
| `pow.laws.exponents-multiplied` | *a*³·*a*⁴ = *a*¹²; 2³·2⁴ = 2¹² | Mixes the product law with the power-of-a-power law | Write out: three *a* and four *a* are seven *a* |
| `pow.laws.bases-multiplied` | 2³·2⁴ = 4⁷ | "Multiply what stands there": bases multiplied, exponents added | Only factors 2 appear, so no 4 can arise; 8·16 = 128 = 2⁷ |
| `pow.laws.power-of-power-added` | (*a*²)³ = *a*⁵ | Mixes the power-of-a-power law with the product law | (*a*²)³ = *a*²·*a*²·*a*²: six *a* |
| `pow.laws.coefficient-not-raised` | (2*x*)³ = 2*x*³; (3*a*²)² = 3*a*⁴ | The exponent is applied to the letter only | Write (2*x*)(2*x*)(2*x*); the cube with edge 2*x* holds 8 small cubes |
| `pow.laws.sum-combined` | *a*² + *a*³ = *a*⁵; 2³ + 2⁴ = 2⁷ | The product law is used on a sum | Check with *a* = 3: 9 + 27 = 36, but 3⁵ = 243 |
| `pow.negative.negative-value` | 10⁻² = −100; 2⁻³ = −8 | A minus in the exponent makes the number negative | Staircase: each step down divides by 10; 10⁻² = 1/100 |
| `pow.negative.sign-dropped` | 10⁵·10⁻³ = 10⁸; 0.00034 = 3.4·10⁴ | The minus in the exponent is overlooked | Size check: is the result larger or smaller than 1? |
| `pow.negative.zeros-counted` | 0.00034 = 3.4·10⁻³; 7.2·10⁻⁵ = 0.0000072 | Counts the zeros after the point instead of the places the point moves | Place-value table: the 3 stands in the 10⁻⁴ column |
| `pow.negative.smaller-from-larger` | *a*² : *a*⁵ = *a*³ | "Subtract the smaller from the larger": an exponent may not become negative | Write out and cancel: three *a* remain below the bar, 1/*a*³ |

Rules for `bugs` (answers are expressions compared by equivalence, or numbers; drop a bug equivalent to the answer
or to an earlier bug):
- `pow.laws.exponents-multiplied`: *a*ᵐ·*a*ⁿ → *a*ᵐ·ⁿ. Coincides for *m* = *n* = 2, so never generate *a*²·*a*².
- `pow.laws.bases-multiplied`: numeric bases only: *a*ᵐ·*a*ⁿ → (*a*·*a*)ᵐ⁺ⁿ (2³·2⁴ → 4⁷ = 2¹⁴).
- `pow.laws.power-of-power-added`: (*a*ᵐ)ⁿ → *a*ᵐ⁺ⁿ. Coincides for *m* = *n* = 2: never (*a*²)².
- `pow.laws.coefficient-not-raised`: (*c*·*x*ᵐ)ⁿ → *c*·*x*ᵐ·ⁿ, the rest correct; only for *c* ≠ ±1.
- `pow.laws.sum-combined`: only in items whose answer is a sum of powers of one base with different exponents and
  coefficient 1 (already simplest): *a*ᵐ + *a*ⁿ → *a*ᵐ⁺ⁿ.
- `pow.negative.negative-value`: *a*⁻ⁿ → −(*a*ⁿ).
- `pow.negative.sign-dropped`: in law items replace every negative exponent by its absolute value and apply the
  law correctly (2⁻²·2⁵ → 2⁷); number → notation: *m*·10ⁿ instead of *m*·10⁻ⁿ; notation → number: the value of
  *m*·10ⁿ (3.4·10⁻⁴ → 34'000).
- `pow.negative.zeros-counted`: with *n* ≥ 2 the correct size of the exponent: number → notation *m*·10⁻⁽ⁿ⁻¹⁾;
  notation → number the value of *m*·10⁻⁽ⁿ⁺¹⁾ (as many zeros after the point as the exponent says).
- `pow.negative.smaller-from-larger`: *a*ᵐ : *a*ⁿ with *m* < *n* → *a*ⁿ⁻ᵐ.

Also seen, not tagged yet: *a*⁶ : *a*² = *a*³ (exponents divided; avoid *a*⁴ : *a*², where 4 : 2 = 4 − 2);
*a*³·*b*⁴ = (*ab*)⁷; 2⁻¹ = −2. Right value, wrong form (not mistakes): 128 typed where one power 2⁷ was asked;
15·10² where scientific notation was asked; 1/*a*³ against *a*⁻³ when the item says which form it wants.

## 7. Good problems

- **Numbers (`pow.laws`).** Bases 2, 3, 5, 10 and the letters *a*, *b*, *x*, *y*, *m*, *n*; exponents 2 to 9,
  result exponents at most 20; coefficients 1 to 12. Ask for a numeric value only when it is at most 1000 or a
  power of ten; otherwise the answer stays a power.
- **Numbers (`pow.negative`).** Exponents −1 to −9 (−12 at stage 5); bases 2, 3, 5, 10 and 1/2; numbers in
  scientific notation with at most three significant digits.
- **Satisfying.** 2⁵·5⁵ = 10⁵; 4³·25³ = 10⁶; 2¹⁰ = 1024 ≈ 10³; 10⁻⁶ is one millionth; a quotient that gives
  exactly 1.
- **Avoid.** *a*²·*a*² and (*a*²)² (a bug equals the answer); *a*⁴ : *a*²; bases 0 and 1; large powers to compute
  (3¹²); mixing different laws in one item before stage 5; the letters *z*, *t*, *o*, *l*, *s*, *g*, *q*; × in
  the en locale next to letters (use ·). About one item in ten at stage 5 is "already as simple as possible".
- **Surface forms.** Write as one power; missing exponent (*a*³·*a*^□ = *a*¹⁰; 10^□ = 0.001); true or false;
  check a rule with a number; convert between number and scientific notation; order sizes on a ladder; word
  problem.
- **Contexts.** Data sizes (2¹⁰ bytes, 2¹⁰·2¹⁰ = 2²⁰); a sheet of paper 0.1 mm = 10⁻⁴ m thick, doubled by each
  fold; a human hair about 7·10⁻⁵ m thick *(check)*; a red blood cell about 7.5·10⁻⁶ m *(check)*; fine dust PM10,
  particles smaller than 10 µm = 10⁻⁵ m (BAFU publishes the daily values); wavelengths of visible light, about
  4·10⁻⁷ to 7·10⁻⁷ m.

## 8. Ways to explain it

**A. Count the factors (first choice).** "*a*³·*a*⁴: three *a* times four *a*, all in one row. That is seven *a*:
*a*⁷. Twelve would be three groups of four, and that is (*a*⁴)³."

**B. Test with a number.** "Is 2³·2⁴ = 2¹²? 8·16 = 128, but 2¹² = 4096. No. 2⁷ = 128. Yes. A rule you are unsure
of can always be tested with a small number."

**C. Staircase (for negative exponents).** "10³ = 1000, 10² = 100, 10¹ = 10, 10⁰ = 1. Each step down divides by 10.
Keep going: 10⁻¹ = 0.1, 10⁻² = 0.01. The minus in the exponent means 'divide', not 'below zero'."

**D. Cancel in a fraction.** "*a*²/*a*⁵: two *a* above, five below. Two pairs cancel; three *a* remain below:
1/*a*³. The law says *a*²⁻⁵ = *a*⁻³, the same number."

## 9. Vocabulary

| EN | DE | FR | IT | RM *(check all)* |
|---|---|---|---|---|
| laws of powers | Potenzgesetze | propriétés des puissances *(check)* | proprietà delle potenze | leschas da las potenzas |
| same base | gleiche Basis | même base | stessa base | medema basa |
| same exponent | gleicher Exponent | même exposant | stesso esponente | medem exponent |
| power of a power | Potenz einer Potenz | puissance d'une puissance | potenza di una potenza | potenza d'ina potenza |
| negative exponent | negativer Exponent | exposant négatif | esponente negativo | exponent negativ |
| reciprocal | Kehrwert | inverse | reciproco | valur reciproca |
| scientific notation | wissenschaftliche Schreibweise | notation scientifique | notazione scientifica | notaziun scientifica |
| order of magnitude | Grössenordnung | ordre de grandeur | ordine di grandezza | urden da grondezza |
| micrometre | Mikrometer | micromètre | micrometro | micrometer |
| ten to the minus three | zehn hoch minus drei | dix exposant moins trois *(check)* | dieci alla meno tre | diesch a la minus trais |

## 10. Open questions and sources

- **Form checks:** "write as one power" needs a form check the checker does not have: 2⁷ and 128 are the same value,
  and *a*³·*a*⁴ typed back is equivalent to *a*⁷. Needed: one power per base, no product of equal bases left. The
  same for scientific notation (1 ≤ *m* < 10) and for "without negative exponents" (*a*⁻³ against 1/*a*³).
  *(engine)* Equivalence itself works: terms with negative exponents are compared at eight rational points.
- **Graph:** `pow.negative` (prerequisites `pow.laws`, `frac.reduce`) also needs `pow.sci` and `dec.pow10`.
  Calculating in scientific notation with positive exponents (LP21 A.3.j) has no skill; here it is folded into
  stage 5 of `pow.negative`, or it could be a top level of `pow.sci` *(decide)*. Laws for roots (A.4.m) are in no
  skill.
- Year 9 for both, or year 8 in the higher Sek levels? *(check with a teacher)* Should powers of ten with negative
  exponents (stages 1–2 of `pow.negative`) be basic, since science lessons use them?
- Read-aloud of 10⁻³ in all five languages; French "dix exposant moins trois" or "dix puissance moins trois".
- Sizes of hair and blood cells need a source. Romansh and the terms marked above need a native speaker.
- **As built in phase 4 (content batch B10b).** Deviations and choices to review:
  - Form checks: core now has the `expression` options `onePower`, `scientific` and `positiveExponents`
    (docs/specs/answers.md); "write as one power" uses `onePower`, "without negative exponents" uses
    `positiveExponents`.
  - `pow.laws` (generator `pow.laws.basic`, five levels = stages 1–5): bases 2, 3, 5, 10 and the letters
    a, b, x, y, m, n. No base 1/2 or decimal base in stages 1–3; the same-exponent pool (stage 4) has 24 fixed
    pairs, among them 1/2·2, 0.25·4 and 2.5·4. Missing-exponent items (*a*³·*a*^□ = *a*¹⁰, number field) in
    stages 1–2; equal exponents in a quotient give 1 (10⁸ : 10⁸), never as a missing exponent.
  - Exponent limits, because the checker compares exactly: letter powers (answer and every bug) at most 32
    (polynomial normal form), number powers at most 2⁵³. So 10ᵐ·10ⁿ needs *m* + *n* ≤ 7 when the bug
    (10·10)ᵐ⁺ⁿ is offered, and 6*a*⁶·5*a*⁶ (bug *a*³⁶) does not appear. Power of a power: result exponent
    at most 20.
  - Quotients (stage 2) and same-exponent items (stage 4) have no bug rule: exponents divided is untagged (see
    section 6), and *a*⁴ : *a*² is excluded as planned. `pow.laws.exponents-multiplied` on a missing
    exponent (*a*³·*a*^□ = *a*¹²: □ = 4) is offered only when it is a whole number.
  - `pow.negative` (generator `pow.negative.basic`, five levels = stages 1–5): stage 2 stays within the
    millionths (the place-value table ends at 10⁻⁶), and a typed scientific notation has a one-digit factor
    only (no decimal point on the term keypad); otherwise the exponent is asked as a missing number. Stage 5
    asks for the exponent of the normalised result, or <, =, > as a choice. It uses the `pow.sci` tags
    `pow.sci.exponent-wrong-way` (normalising) and `pow.sci.compare-by-factor` (comparing) next to
    the four `pow.negative` tags.
  - Read-aloud: core speaks 10⁻³ as "10 hoch minus 3" (fixed in the speech module in phase 18; the topic's own
    rewrite of core's speech is gone). Products of powers are core's dotted products (a³ · a⁴), the missing
    exponent is core's box (□, read "Kästchen").
  - Lessons: `pow.laws.count-factors` (A), `pow.laws.test-number` (B, with the power of a power),
    `pow.negative.staircase` (C) and `pow.negative.cancel` (D). Uses: photos on a phone (prefixes giga and
    mega), Polymechanikerin (0.02 mm), Elektronikerin (100 nF, 20 mA) and memory in powers of 2; dilution
    and tablets are left out (marked *(check)*).
- Sources read 2026-12-04: the project's own-words LP21 MA.1 map (made from v-fe.lehrplan.ch and zh.lehrplan.ch;
  I did not open lehrplan.ch myself), docs/curriculum-notes.md, docs/specs/answers.md, docs/architecture/core.md,
  `packages/core/src/poly.ts` (negative exponents), the pow-basics and term-simplify notes. Written from general
  knowledge of mathematics teaching, not from a specific textbook. Not yet reviewed by a teacher.

## 11. Where it is used

| Years | Who | Situation | Numbers | Source |
|---|---|---|---|---|
| 9 | Everyday | How many photos of 4 MB fit on a phone with 128 GB? | 128·10⁹ : (4·10⁶) = 3.2·10⁴ = 32'000 | common knowledge (decimal prefixes) |
| 9 | Polymechanikerin EFZ | A drawing allows ±0.02 mm; she converts to metres and micrometres | 0.02 mm = 2·10⁻⁵ m = 20 µm | common knowledge |
| 9 | Laborant EFZ (biology) | A sample is diluted 1 : 10 six times; 45 colonies grow from 1 ml of the last dilution | 10⁻⁶; 45·10⁶ = 4.5·10⁷ bacteria per ml | common knowledge (serial dilution) *(check)* |
| 9 | Elektronikerin EFZ | Capacitors in nanofarad and currents in milliampere, converted to base units | 100 nF = 10⁻⁷ F; 20 mA = 2·10⁻² A | common knowledge (SI prefixes) |
| 9 | Pharma-Assistent EFZ | Hormone tablets are dosed in micrograms | 125 µg = 1.25·10⁻⁴ g | common knowledge *(check typical doses)* |
| 9 | Informatiker (university or FH) | Memory sizes as powers of 2: 2¹⁰·2¹⁰ = 2²⁰ bytes | 2³⁰ ≈ 1.07·10⁹ | common knowledge |
