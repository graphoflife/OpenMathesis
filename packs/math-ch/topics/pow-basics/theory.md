---
topic: pow.basics
title: Powers
title_de: Potenzen
area: MA.1
years: [7, 8]
lp21: [MA.1.A.1.i, MA.1.A.1.j, MA.1.A.4.i, MA.1.A.3.i]
skills: [pow.eval, pow.ten]
status: draft
---

## 1. The mathematics

A power *a*ⁿ (Potenz) with a natural exponent *n* ≥ 1 is a product of *n* equal factors *a*:
3⁴ = 3·3·3·3 = 81. The repeated factor *a* is the base (Basis, also Grundzahl), the number of factors *n*
is the exponent (Exponent, also Hochzahl). Read "3 hoch 4". A power is to multiplication what
multiplication is to addition: 3 + 3 + 3 + 3 = 4·3, but 3·3·3·3 = 3⁴.

- **Squares and cubes.** *a*² ("im Quadrat") is the area of a square with side *a*; *a*³ ("hoch drei",
  Kubikzahl) is the volume of a cube with edge *a*. This is where the names come from.
- **Growth.** Each step up in the exponent multiplies by the base once more, so powers grow fast:
  2¹⁰ = 1024, roughly a thousand.
- **Negative base.** (−3)² = (−3)·(−3) = 9 and (−2)³ = (−2)·(−2)·(−2) = −8. Two negative factors give a
  positive product, so an even exponent gives a positive result and an odd exponent keeps the minus.
- **What the exponent applies to.** An exponent applies only to the number or bracket directly in front of
  it. −3² means −(3²) = −9, while (−3)² = 9. In the same way 2·3² = 2·9 = 18, but (2·3)² = 36. Powers are
  calculated before · and :, and these before + and − ("Potenz vor Punkt vor Strich"). This is a
  convention: some spreadsheet programs evaluate -3^2 as 9. In school mathematics −3² = −9.
- **Exponent 1 and 0.** *a*¹ = *a* (a single factor). *a*⁰ = 1 for *a* ≠ 0. Justification by pattern:
  2⁴ = 16, 2³ = 8, 2² = 4, 2¹ = 2; each step down divides by 2, so the next step gives 2⁰ = 2 : 2 = 1. The
  same value keeps the later rule *a*ᵐ·*a*ⁿ = *a*ᵐ⁺ⁿ true. 0⁰ is never asked.
- **Fraction and decimal bases.** (2/3)² = 4/9; 0.3² = 0.09 (the decimal places double); 0.1³ = 0.001.
- **Powers of ten (Zehnerpotenzen).** 10ⁿ is a 1 followed by *n* zeros: 10³ = 1000, 10⁶ = one million,
  10⁹ = one Milliarde. Multiplying by 10ⁿ moves every digit *n* places to the left in the place-value
  table: 2.5·10³ = 2500. A large number can be written as *a*·10ⁿ; with 1 ≤ *a* < 10 this is scientific
  notation (wissenschaftliche Schreibweise): 48'000'000 = 4.8·10⁷.
- **Number words.** German, French and Italian use the long scale: Milliarde, milliard, miliardo = 10⁹ and
  Billion, billion, bilione = 10¹². English "billion" is 10⁹. A word is not a safe translation of a number.

## 2. Place in the curriculum

- **Before:** multiplication facts and multiplying two-digit numbers (`num.mul.facts`); place value to a
  million (`num.large`); multiplying decimals by 10, 100, 1000 (`dec.shift10`); multiplying negative
  numbers (`int.mul`, needed for negative bases); order of operations with brackets (`num.order-ops`).
- **After:** square roots (year 8); power laws and terms with powers (year 9); negative exponents and
  scientific notation for small numbers; area and volume formulas; (*a* + *b*)²; exponential growth.
- **School year:** 7 for powers of natural numbers, powers of ten and numbers to a Milliarde; negative
  and rational bases, *a*⁰ and scientific notation in 7–8 *(check)*.
- **Tier:** basic. LP21 lists writing equal factors as a power (MA.1.A.4.i), reading powers with a
  rational base (MA.1.A.1.j) and numbers to a Milliarde (MA.1.A.1.i) without an Erweiterung mark. The
  words Basis and Exponent themselves are marked Erweiterung (MA.1.A.1.i). So prompts for all students
  should work with "hoch" and "Potenz"; Basis and Exponent are introduced, not required *(check)*.
  "Potenz vor Punkt" appears as a later step (MA.1.A.4.l *(check)*).

## 3. How understanding develops

`pow.eval`:
1. Power as shorthand: write 5·5·5 as 5³ and 2⁴ as 2·2·2·2. Squares shown as dot squares.
2. Evaluate small powers: squares to 15², cubes to 5³ and 10³, powers of 2 to 2¹⁰, of 3 to 3⁵; compare
   2⁵ with 5².
3. Negative bases in brackets: (−2)³, (−3)⁴. First decide the sign, then the value.
4. Scope: −3² next to (−3)²; powers inside terms: 2·3², 10 − 2³, 3² + 4², (2·3)².
5. Exponents 0 and 1; fraction and decimal bases: 7⁰, (−5)¹, (1/2)³, 0.2², (−2/3)².

`pow.ten`:
1. 10ⁿ and the number, for *n* = 1 to 9, with the names thousand, million, Milliarde.
2. Whole multiples: 7·10⁵ = 700'000, 36·10³ = 36'000, and back.
3. Decimal factors: 2.5·10⁶ = 2'500'000, 0.4·10³ = 400.
4. Scientific notation: 48'000'000 = 4.8·10⁷; comparing 3·10⁸ with 9·10⁷.

Each stage is one level. Stage 1 of `pow.eval` is the concept; the sign rule (3) and the scope rule (4)
are the two hurdles a teacher would name.

## 4. Models and representations

| Model | Scene | Shows well | Breaks down |
|---|---|---|---|
| Square of dots | `dot-array` | 4² as a 4 by 4 square: 16 dots, not 8; the name "square" | Only exponent 2; no negative bases |
| Square with labelled side | `area-model` | *a*² as an area (a room 4 m by 4 m is 16 m²); (2·3)² against 2·3² | Only exponent 2 |
| Base-ten blocks | `base-ten-blocks` | Unit, rod, flat, cube as 10⁰, 10¹, 10², 10³: the exponent counts dimensions | Ends at 10³ |
| Place-value table | `place-value-table` | Multiplying by 10ⁿ shifts digits *n* columns; 2.5·10³ without "adding zeros" | Very wide beyond 10⁹ |
| Number line | `number-line` | (−2)¹, (−2)², (−2)³, … land on alternating sides of 0, further out each time | Values grow too fast after about (−2)⁵ |
| Halving staircase | none yet (a table) | *a*⁰ = 1 from the pattern; sign pattern of (−2)ⁿ | Pattern, not a reason students always accept |
| Doubling tree, folded paper | none yet | 2ⁿ: rounds of a knockout tournament, layers after folding | Only base 2 |

Use dot squares and blocks for the idea, the table for powers of ten, the number line for signs. The
calculation itself soon needs no picture.

## 5. Strategies and procedures

- **Write it out, then multiply step by step:** 3⁴ = 3·3·3·3 = 9·3·3 = 27·3 = 81. Teach first.
- **Pair the factors** (for confident students): 3⁴ = 9·9, 2⁶ = 8·8. A preview of the power laws.
- **Doubling chain** for powers of 2: 2, 4, 8, 16, 32, …, counting the steps.
- **Sign first, then size.** Count the negative factors: even number → positive, odd → negative. Then
  calculate with the positive base. This separates two decisions that students otherwise mix.
- **Find the base before calculating.** Underline what the exponent applies to: in −3² the 3, in (−3)²
  the bracket. Then follow the order of operations.
- **Facts worth knowing by heart:** squares 1² to 15², cubes 1³ to 5³ and 10³, powers of 2 to 2¹⁰. They
  pay off later in roots and Pythagoras. The app trains them through retrieval, not as a separate topic.
- **Powers of ten:** count zeros; with a decimal factor, move the digits *n* places in the place-value
  table and fill with zeros. Do not teach "append *n* zeros"; it fails for 2.5·10³.
- **Scientific notation:** put the decimal point after the first digit that is not zero and count how
  many places it moved.

## 6. Typical mistakes

| Tag | Example | Thinking behind it | What helps |
|---|---|---|---|
| `pow.eval.base-times-exponent` | 3⁴ = 12 | Reads the power as a product of the two numbers | Write the factors out; dot square: 4² is 16 dots, 4·2 is 8 |
| `pow.eval.neg-base-wrong-sign` | (−3)² = −9; (−2)³ = 8 | "The minus stays", or "minus times minus is always plus" | Write out the factors with brackets; count the minus signs |
| `pow.eval.minus-taken-into-base` | −3² = 9 | Treats the minus as part of the base | Underline the base; "the exponent only sees the 3" |
| `pow.eval.zero-exponent-zero` | 7⁰ = 0 | "No factors means nothing" | Halving staircase: 7⁰ = 7 : 7 = 1 |
| `pow.eval.product-before-power` | 2·3² = 36 | Works from left to right and squares the product, as if it were (2·3)² | "Potenz vor Punkt"; underline what the exponent belongs to |
| `pow.ten.exponent-is-digit-count` | 100'000 = 10⁶ | Counts all digits instead of the zeros | Write 10·10·… and count the factors; place-value table |
| `pow.ten.zeros-appended` | 2.5·10³ = 25'000 | Drops the decimal point and appends three zeros | Place-value table: the digits move, the point stays |

Rules for `bugs` (values computed from the data; drop a bug whose value equals the correct value):
- `pow.eval.base-times-exponent`: *a*·*n*. Never generate *a* = 2 with *n* = 2 or *n* = 1, where it coincides.
- `pow.eval.neg-base-wrong-sign`: only for the form (−*a*)ⁿ with *a* > 0: the negative of the correct value.
- `pow.eval.minus-taken-into-base`: only for the form −*a*ⁿ with *a* > 0 and *n* even: *a*ⁿ. With *n* odd both
  readings give the same value, so such an item tests nothing.
- `pow.eval.zero-exponent-zero`: only for *n* = 0: 0.
- `pow.eval.product-before-power`: only for the form *c*·*a*ⁿ: (*c*·*a*)ⁿ.
- In terms (stage 4), `pow.eval.base-times-exponent` replaces every power *a*ⁿ by *a*·*n* and keeps the
  rest of the calculation (2·3² → 2·6 = 12, 10 − 2³ → 10 − 6 = 4).
- `pow.ten.exponent-is-digit-count`: number to power: exponent *n* + 1; power to number: 10ⁿ⁻¹.
- `pow.ten.zeros-appended`: for *m*·10ⁿ where *m* has *d* ≥ 1 decimal places: the correct value times 10ᵈ.

Also seen, not tagged yet: 2⁵ = 25 (base and exponent swapped; avoid pairs like 2⁴ = 4²) and 7⁰ = 7.
An answer left as a power (3⁴ instead of 81) or a correct value not in scientific notation where it was
asked (25·10⁶ instead of 2.5·10⁷) is right value, wrong form, not a mistake.

## 7. Good problems

- **Numbers per stage (`pow.eval`).** Stage 1: bases 2–10, exponents 2–5. Stage 2: results at most 1024,
  so no 7⁴ = 2401 without a calculator. Stages 3–4: bases −1 to −5, exponents 2–5, |result| ≤ 1024.
  Stage 5: fractions with numerator and denominator at most 5, decimals 0.1 to 0.9 and 1.1, 1.2,
  exponent at most 3.
- **Numbers per stage (`pow.ten`).** Exponents 1–9 (LP21 reads numbers to a Milliarde); up to 12 at stage
  4. Factors with at most three significant digits.
- **Satisfying results.** Pairs that surprise: 2⁵ > 5², 3² + 4² = 5², 2¹⁰ ≈ 1000. The sign pattern of
  (−1)ⁿ. Show (−3)² and −3² side by side at stage 4: the contrast is the point.
- **Avoid.** 2² (2·2 = 2 + 2 = 2² hides every mistake); exponent 1 before stage 5; bases 0 and 1 except
  at stage 5 and in (−1)ⁿ; −*a*ⁿ with odd *n* in scope items; results above four digits; the word
  "Billion" in de, fr, it or rm items unless the word itself is the topic.
- **Surface forms.** Evaluate; write as a power or as a product; missing exponent (2^□ = 64); missing
  base (□³ = 125); compare with <, >, =; sign only ("Is (−2)⁷ positive or negative?", choice); power of
  ten to number and back; place a number on a "size ladder"; word problem.
- **Contexts for teenagers.** Data sizes (kB, MB, GB; 2¹⁰ = 1024); knockout tournaments (32 teams, 5
  rounds); a post shared with 3 friends each round; square rooms and tiles in m²; cube-shaped boxes and
  litres (1 dm³); PIN codes (10⁴ possibilities for four digits); population figures (Switzerland about
  9·10⁶ people *(check current figure)*); distances in space (Earth to Sun about 1.5·10⁸ km).
- **Read-aloud and pen.** The spoken form must keep (−3)² and −3² apart (see section 10). A superscript
  the recognizer put on the baseline (34 for 3⁴) is a recognition error, never `base-times-exponent`.

## 8. Ways to explain it

**A. Shorthand (first choice).** "Adding the same number again and again is written as a product:
3 + 3 + 3 + 3 = 4·3. Multiplying the same number again and again is written as a power: 3·3·3·3 = 3⁴.
The small raised number counts the factors. So 3⁴ is not 12 but 81."

**B. Shapes.** "4² is a square of 4 rows of 4 dots: 16. 10³ is the big cube of the base-ten blocks:
10 by 10 by 10, a thousand small cubes. That is why we say 'squared' and 'cubed'."

**C. Staircase.** "Go down the stairs: 2⁴ = 16, 2³ = 8, 2² = 4, 2¹ = 2. Each step divides by 2. One step
more gives 2⁰ = 1." The same stairs for −2: 16, −8, 4, −2, 1. "The sign flips at every step, so even
exponents are positive."

**D. Who owns the exponent.** "The exponent belongs to what stands directly to its left. In −3² that is
the 3: square it, then put the minus in front: −9. If the minus should be squared too, it needs a
bracket: (−3)² = 9." Animate the base being highlighted before anything is calculated.

## 9. Vocabulary

| EN | DE | FR | IT | RM *(check all)* |
|---|---|---|---|---|
| power | Potenz | puissance | potenza | potenza |
| base | Basis, Grundzahl | base | base | basa |
| exponent | Exponent, Hochzahl | exposant | esponente | exponent |
| three to the power of four | drei hoch vier | trois exposant quatre *(check)* | tre elevato alla quarta | trais a la quarta *(check)* |
| squared | im Quadrat, hoch zwei | au carré | al quadrato | al quadrat |
| cubed | hoch drei | au cube | al cubo | al cubus |
| square number | Quadratzahl | carré parfait *(check)* | quadrato perfetto *(check)* | dumber quadrat |
| power of ten | Zehnerpotenz | puissance de dix | potenza di dieci | potenza da diesch |
| billion (10⁹) | Milliarde | milliard | miliardo | milliarda |
| scientific notation | wissenschaftliche Schreibweise | notation scientifique | notazione scientifica | notaziun scientifica |
| order of operations | Rechenregeln, Potenz vor Punkt vor Strich | priorité des opérations | ordine delle operazioni | urden da las operaziuns |

## 10. Open questions and sources

- LP21 codes were read on zh.lehrplan.ch (the Zurich edition of the LP21 template; v.lehrplan.ch was not
  reachable) on 2026-12-04 through an automated page summary. A person should confirm the step letters,
  which bullets carry the Erweiterung mark, and where the cycle-3 orientation point sits.
- Do Swiss textbooks say Basis/Exponent or Grundzahl/Hochzahl in year 7, given that LP21 marks the words
  as Erweiterung? Which does the app use in de-CH prompts?
- Is −3² (without bracket) taught in year 7 or only with the order-of-operations step in year 8 or 9?
- Read-aloud: "minus drei hoch zwei" is ambiguous. Proposed spoken forms: "minus drei in Klammern, hoch
  zwei" for (−3)² and "minus, drei hoch zwei" for −3². Needs a teacher and native speakers in all five
  languages.
- How does `pow.ten` split with the later scientific-notation skill (MA.1.A.1.j, MA.1.A.1.k)?
- Prerequisite skill ids are provisional until the skill graph exists. Scene names refer to the planned
  catalog. Romansh and the French and Italian terms marked above need a native speaker.
- Written from general knowledge of mathematics teaching, not from a specific textbook. Not yet reviewed
  by a teacher.
