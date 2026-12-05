---
topic: pow.basics
title: Powers
title_de: Potenzen
area: MA.1
years: [7, 8]
lp21: [MA.1.A.1.i, MA.1.A.1.j, MA.1.A.4.i, MA.1.A.3.i, MA.1.A.4.l]
skills: [pow.eval, pow.ten, pow.sci]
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
- **Scientific notation (`pow.sci`).** Every number ≥ 1 has exactly one such form, since
  10ⁿ ≤ *a*·10ⁿ < 10ⁿ⁺¹: the exponent gives the Grössenordnung, the factor the place within it. *n* is
  one less than the digits before the point (320'000 has 6 digits: 3.2·10⁵). Normalising: 25·10⁶ =
  2.5·10·10⁶ = 2.5·10⁷; a factor 10 times smaller needs an exponent 1 larger. Comparing: the larger
  exponent wins whatever the factors (3·10⁸ > 9·10⁷, as 9·10⁷ < 10⁸); equal exponents leave it to the
  factors. Positive exponents only; negative ones (small numbers) come later.
- **Number words.** German, French and Italian use the long scale: Milliarde, milliard, miliardo = 10⁹ and
  Billion, billion, bilione = 10¹². English "billion" is 10⁹. A word is not a safe translation of a number.

## 2. Place in the curriculum

- **Before:** multiplication facts and multiplying two-digit numbers (`num.mul.facts`); place value to a
  million and to a Milliarde (`num.place1e6`, `num.place1e9`); multiplying decimals by 10, 100, 1000
  (`dec.pow10`); multiplying negative numbers (`int.muldiv`, needed for negative bases); order of
  operations with brackets (`num.ops.brackets`). Ids updated to the phase 4 skill graph.
- **Inside the topic:** `pow.eval` → `pow.ten` → `pow.sci`, which also lists `dec.pow10` (topic
  `dec.mul-div`, 5.3): converting is moving digits. Rounding real data first is `num.round.large`.
- **After:** square roots (year 8, `root.square`); power laws and terms with powers (year 9,
  `pow.laws`); negative exponents and scientific notation for small numbers (`pow.negative`,
  MA.1.A.1.k); calculating in scientific notation (MA.1.A.3.j); area and volume formulas; (*a* + *b*)²;
  exponential growth.
- **School year:** 7 for powers of natural numbers, powers of ten and numbers to a Milliarde; negative
  and rational bases, *a*⁰ and scientific notation in 7–8 *(check)*. The skill graph puts `pow.sci` in
  year 8 (8.2).
- **Tier:** basic. LP21 lists writing equal factors as a power (MA.1.A.4.i), reading powers with a
  rational base (MA.1.A.1.j) and numbers to a Milliarde (MA.1.A.1.i) without an Erweiterung mark. The
  words Basis and Exponent themselves are marked Erweiterung (MA.1.A.1.i). So prompts for all students
  should work with "hoch" and "Potenz"; Basis and Exponent are introduced, not required *(check)*.
  "Potenz vor Punkt" appears as a later step (MA.1.A.4.l *(check)*), now in the front matter for stage 4
  of `pow.eval`. `pow.sci` is basic: MA.1.A.1.j is the cycle 3 Grundanspruch.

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
4. Scientific notation: 48'000'000 = 4.8·10⁷; comparing 3·10⁸ with 9·10⁷. Now `pow.sci`, below.

`pow.sci`:
1. Notation → number: 3.2·10⁵ = 320'000, 4.05·10⁴ = 40'500.
2. Number → notation, round numbers: 48'000'000 = 4.8·10⁷, 5'600 = 5.6·10³; is 32·10⁴ one? (no).
3. More digits and normalising: 3'456'000 = 3.456·10⁶, 125.5 = 1.255·10²; 25·10⁶ = 2.5·10⁷.
4. Comparing and ordering, also across notations: 3·10⁸ vs 9·10⁷; 7'200'000, 6.9·10⁶, 7.02·10⁶.
5. Real data from tables or a calculator display (1.5E8), rounded first: 8'962'000 ≈ 9.0·10⁶.

Each stage is one level. Stage 1 of `pow.eval` is the concept; the sign rule (3) and the scope rule (4)
are the two hurdles a teacher would name; in `pow.sci`, normalising (3) and comparing (4).

## 4. Models and representations

| Model | Scene | Shows well | Breaks down |
|---|---|---|---|
| Square of dots | `dot-array` | 4² as a 4 by 4 square: 16 dots, not 8; the name "square" | Only exponent 2; no negative bases |
| Square with labelled side | `area-model` | *a*² as an area (a room 4 m by 4 m is 16 m²); (2·3)² against 2·3² | Only exponent 2 |
| Base-ten blocks | `base-ten-blocks` | Unit, rod, flat, cube as 10⁰, 10¹, 10², 10³: the exponent counts dimensions | Ends at 10³ |
| Place-value table | `place-value-table` | Multiplying by 10ⁿ shifts digits *n* columns; 2.5·10³ without "adding zeros" | Very wide beyond 10⁹ |
| Size ladder: rungs 10⁰, 10¹, … 10¹², each ten times the one below, with Swiss things on them | none yet *(new scene: a number line with a ×10 scale)* | `pow.sci`: the exponent is the rung, the factor the place between two rungs; comparing by rung first | Spacing inside a rung is not even; students may read it as an ordinary number line |
| Calculator display | none yet (text) | `pow.sci` stage 5: 1.5E8 means 1.5·10⁸ | E looks like a variable; displays differ |
| Number line | `number-line` | (−2)¹, (−2)², (−2)³, … land on alternating sides of 0, further out each time | Values grow too fast after about (−2)⁵ |
| Halving staircase | none yet (a table) | *a*⁰ = 1 from the pattern; sign pattern of (−2)ⁿ | Pattern, not a reason students always accept |
| Doubling tree, folded paper | none yet | 2ⁿ: rounds of a knockout tournament, layers after folding | Only base 2 |

Use dot squares and blocks for the idea, the table for powers of ten, the number line for signs. The
calculation itself soon needs no picture. For `pow.sci`, the table converts and the ladder compares.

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
- **Scientific notation (`pow.sci`):** put the decimal point after the first digit that is not zero and
  count how many places it moved. Teach notation → number, number → notation, normalising in two steps
  (25·10⁶ = 2.5·10·10⁶), then comparing, exponents first. **Check:** the factor lies between 1 and 10;
  *k* digits before the point give exponent *k* − 1.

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
| `pow.sci.digits-counted` | 48'000'000 = 4.8·10⁸; 3.2·10⁵ = 32'000 | Takes the exponent as the number of digits | Count the jumps of the point, not the digits; 10⁸ itself has 9 digits |
| `pow.sci.zeros-counted` | 320'000 = 3.2·10⁴ | "10ⁿ has *n* zeros", so counts the zeros of the number; the 2 is forgotten | Place-value table: count the columns from the 3 to the ones |
| `pow.sci.exponent-wrong-way` | 25·10⁶ = 2.5·10⁵; 0.4·10³ = 4·10⁴ | "The factor got smaller, so the exponent gets smaller too" | Write both as numbers: 25'000'000 and 2'500'000 |
| `pow.sci.compare-by-factor` | 9·10⁷ > 3·10⁸ | Compares the factors as if the powers were equal | Size ladder: 9·10⁷ is still below the rung 10⁸; the exponent decides first |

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
  `pow.sci` notation → number items may produce it too (3.2·10⁵ → 3'200'000).
- `pow.sci.digits-counted`: number → notation: correct factor, exponent *n* + 1; notation → number:
  the correct value : 10.
- `pow.sci.zeros-counted`: number → notation, whole numbers whose factor has two or more significant
  digits: correct factor, exponent = the count of zeros at the end of the number.
- `pow.sci.exponent-wrong-way`: normalising *a*·10ⁿ with *a* = *b*·10ᵏ (1 ≤ *b* < 10, *k* ≠ 0): *b*·10ⁿ⁻ᵏ.
- `pow.sci.compare-by-factor`: *a*·10ᵐ against *b*·10ⁿ with *m* ≠ *n*: the relation between *a* and *b*;
  so in most pairs give the larger exponent the smaller factor.

Also seen, not tagged yet: 2⁵ = 25 (base and exponent swapped; avoid pairs like 2⁴ = 4²) and 7⁰ = 7;
in `pow.sci`, normalising with the exponent left unchanged (25·10⁶ = 2.5·10⁶).
An answer left as a power (3⁴ instead of 81) or a correct value not in scientific notation where it was
asked (25·10⁶ instead of 2.5·10⁷) is right value, wrong form, not a mistake.

## 7. Good problems

- **Numbers per stage (`pow.eval`).** Stage 1: bases 2–10, exponents 2–5. Stage 2: results at most 1024,
  so no 7⁴ = 2401 without a calculator. Stages 3–4: bases −1 to −5, exponents 2–5, |result| ≤ 1024.
  Stage 5: fractions with numerator and denominator at most 5, decimals 0.1 to 0.9 and 1.1, 1.2,
  exponent at most 3.
- **Numbers per stage (`pow.ten`).** Exponents 1–9 (LP21 reads numbers to a Milliarde); up to 12 at stage
  4, which is now `pow.sci`. Factors with at most three significant digits.
- **Numbers per stage (`pow.sci`).** Exponents 2–9, up to 12 at stages 4–5 where a context needs it;
  factors with at most three significant digits (four at stage 3). Some comparing pairs with equal
  exponents or one number written out. Avoid factor 1 (that is `pow.ten`), exponents 0 and 1, numbers
  below 1 (MA.1.A.1.k) and long digit strings that only test copying.
- **Answers in `pow.sci`.** Two boxes □·10^□, or typed "4.8·10^7", "4.8*10^7", "4.8e7" *(check the
  checker spec)*. Forms: both directions; "Is 32·10⁴ scientific notation?"; 48'000'000 = 4.8·10^□;
  ordering cards; a calculator display; "320'000 = 3.2·10⁴. What went wrong?".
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
  9·10⁶ people *(check current figure)*); distances in space (Earth to Sun about 1.5·10⁸ km); the area
  of Switzerland (41'285 km² ≈ 4.13·10⁴ km²); the Gotthard base tunnel (57 km = 5.7·10⁴ m).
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

**E. Short and readable (`pow.sci`, first choice).** "48'000'000 has so many zeros that they are easy to
miscount. Keep one digit before the point and say how far the point jumped: 4.8·10⁷. Let it jump
7 places back and the zeros return."

**F. Size ladder (`pow.sci`, comparing).** "Each rung is ten times the one below. 9·10⁷ is still below
the rung 10⁸, 3·10⁸ is above it. Look at the rung first, at the factor only on the same rung."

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
| order of magnitude | Grössenordnung | ordre de grandeur | ordine di grandezza | urden da grondezza |
| calculator | Taschenrechner | calculatrice | calcolatrice | maschina da quintar |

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
- How does `pow.ten` split with the later scientific-notation skill (MA.1.A.1.j, MA.1.A.1.k)? The phase
  4 graph answers it: `pow.sci` takes stage 4 and A.1.j; A.1.k goes with `pow.negative`.
- Prerequisite skill ids are provisional until the skill graph exists. Scene names refer to the planned
  catalog. Romansh and the French and Italian terms marked above need a native speaker. (Ids now follow
  the phase 4 graph draft; LP21 codes compared on 2026-12-04 with the project's own-words LP21 map.)
- Skill graph: stage 3 of `pow.eval` (7.4, negative bases) needs `int.muldiv`, which comes at 7.6.
  `pow.ten` lists only `pow.eval`, but stage 3 needs `dec.pow10` and its Milliarde `num.place1e9`.
  Calculating in scientific notation (A.3.j) has no skill yet.
- "Wissenschaftliche Schreibweise" or "Exponentialschreibweise" in de-CH books, "notation" or "écriture
  scientifique" in fr-CH? Section 11 figures (population, blood count) are from memory *(check)*.
- Written from general knowledge of mathematics teaching, not from a specific textbook. Not yet reviewed
  by a teacher.
- **As built in phase 4 (content batch B10b).** Deviations and choices to review:
  - `pow.eval`: the decimal explanation now drops all decimal places of the base (0.03² → 3² = 9,
    four places), not only one.
  - `pow.ten` (four levels): powers of ten to 10⁶, then to 10⁹ (with hundred, thousand, a million and a
    Milliarde by name), whole factors 2–999, then decimal factors with one or two places. Value items
    (number field) and missing-exponent items (*m*·10^□, number field). Decimal factors always have an
    exponent of at least 2, so 0.3·10¹ does not appear. The pools of the first two levels are small
    (15 items each).
  - `pow.sci` (five levels): notation → number; number → notation (missing exponent, typed notation,
    "is this scientific notation?"); three or four significant digits and normalising *a*·10ⁿ (missing
    exponent); comparing (<, =, > and the largest of three, as choices); rounding the factor to one
    decimal place and reading a calculator display (`1.5E8`, written in a typewriter font). A whole
    notation is typed only where the factor has one digit (3·10⁸): the term keypad has no decimal point,
    so "4.8·10^7" cannot be typed yet. The answer must then be in scientific notation (core form check
    `scientific`); 30·10⁷ is right value, wrong form. The two-box answer □·10^□ is not built (no answer
    kind with two numbers); the factor and the exponent are asked in separate items. Rounding items
    carry no bug tag.
  - Explanations: E (point jumps, with the place-value table) and F (exponents first) as in section 8;
    the size ladder has no scene, so F is text only.
  - Lessons: `pow.eval.shorthand` (A), `pow.eval.owner` (D, with the sign pattern of (−2)ⁿ on the number
    line from C), `pow.ten.place-value`, `pow.sci.short` (E), `pow.sci.ladder` (F).
  - Uses: tiles, PIN, Switzerland and Earth–Sun. Left out: the phone (what a device shows depends on its
    system), the electrician (a physics formula beyond the topic) and the blood count *(check)*.
    Switzerland's population is given only as "about 9 million".

## 11. Where it is used

Squares and cubes come with every area and volume; powers of ten and scientific notation wherever
numbers are too large to read with all their zeros: data, populations, laboratories, space.

| Years | Who | Situation | Numbers | Source |
|---|---|---|---|---|
| 7–8 | Trade: Plattenlegerin EFZ | Tiles a square shower floor with square tiles and works out how many she needs | 1.2² = 1.44 m²; 0.3² = 0.09 m²; 1.44 : 0.09 = 16 tiles | common knowledge |
| 7–9 | Everyday: a student choosing a phone | The box says 128 GB, but the phone shows only about 119 GB | 128 GB = 128·10⁹ bytes = 1.28·10¹¹ bytes; the phone counts in units of 2³⁰ = 1'073'741'824 bytes | common knowledge (decimal and binary prefixes) |
| 8–9 | Trade: Elektroinstallateur EFZ | Explains why a cable carrying twice the current gets four times as warm: the heat is P = I²·R | 8 A: 8² = 64; 16 A: 16² = 256 = 4 · 64 | physics formula, common knowledge |
| 8–9 | Trade: Informatikerin EFZ | Shows a customer why a four-digit PIN is weak and a long password strong | 10⁴ = 10'000 PINs; 26⁸ ≈ 2.1·10¹¹ passwords of eight small letters | common knowledge |
| 8–9 | Everyday: a student reading the news | Writes the population and the area of Switzerland in scientific notation | about 9.0·10⁶ people on 4.13·10⁴ km² | Federal Statistical Office *(check)* |
| 8–9 | Profession after further schooling: Biomedizinischer Analytiker HF | Reads a blood count, where cells per litre are given as powers of ten | red cells about 4.8·10¹² per litre, white cells about 6·10⁹ per litre | common knowledge *(check)* |
| 8–9 | Profession after further schooling: Astrophysikerin | Works with distances that are only readable in scientific notation | Earth to Sun 1.5·10⁸ km; light 3·10⁵ km/s, so it takes 500 s, a little over 8 minutes | common knowledge |

- **Skills.** Tiles and current: `pow.eval`. Phone and PIN: `pow.eval`, `pow.ten`. News, blood count,
  space: `pow.sci`; the 500 s is calculating in scientific notation (A.3.j), shown, not asked.
- **To play with.** A size ladder with Swiss things on its rungs (a class 2·10¹, a village 10³, the city
  of Zurich about 4·10⁵, Switzerland 9·10⁶); a lock where each extra digit multiplies the codes by 10.
- **Avoid.** "Billion" in de, fr, it and rm cards; chain messages as threats; data of real people.
- **Later mathematics.** `root.square`, `pow.laws`, exponential growth (MA.1.C.2.k), Natur und Technik.
