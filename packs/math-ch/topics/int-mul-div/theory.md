---
topic: int.mul-div
title: Multiplying and dividing negative numbers
title_de: Ganze Zahlen multiplizieren und dividieren
area: MA.1
years: [7, 8]
lp21: [MA.1.A.3.i]
skills: [int.muldiv, int.mixed, rat.ops]
status: draft
---

## 1. The mathematics

Multiplication and division are extended from the natural numbers to the integers (ganze Zahlen) so that the
known laws (commutative, associative, distributive) stay true. That single requirement fixes every sign.

- **Positive times negative.** 3·(−4) = (−4) + (−4) + (−4) = −12. Factors may be swapped, so (−4)·3 = −12 too.
- **Negative times negative.** (−3)·(−4) = 12. Pattern: (−4)·3 = −12, (−4)·2 = −8, (−4)·1 = −4, (−4)·0 = 0;
  each step down in the second factor adds 4, so (−4)·(−1) = 4, (−4)·(−2) = 8, (−4)·(−3) = 12. Reason with the
  distributive law: (−3)·(−4) + (−3)·4 = (−3)·(−4 + 4) = (−3)·0 = 0, so (−3)·(−4) is the opposite of
  (−3)·4 = −12, which is 12.
- **Sign rule (Vorzeichenregel).** Same signs give a positive product, different signs a negative one. With more
  factors, count the negative ones: even → positive, odd → negative. (−2)·3·(−5) = 30; (−1)·(−2)·(−3) = −6.
  A factor 0 gives 0, which has no sign.
- **Division** undoes multiplication, so the same rule holds: (−12) : 3 = −4 because (−4)·3 = −12;
  (−12) : (−3) = 4 because 4·(−3) = −12; 12 : (−3) = −4; 0 : (−5) = 0. Division by 0 is not defined.
- **Fraction bar.** −12/4 = (−12)/4 = 12/(−4) = −3: a minus in front of the fraction, in the numerator or in the
  denominator means the same, and two of them cancel: (−12)/(−4) = 3.
- **Opposite.** A minus directly before a bracket means "the opposite of": −(−5) = 5, −(3 − 7) = −(−4) = 4. It
  is the same as multiplying by −1.
- **Order of operations** is unchanged: brackets, then powers, then · and : (Punkt vor Strich), then + and −,
  each from left to right. −3 + 4·(−2) = −3 + (−8) = −11; (−6 + 2) : (−2) = (−4) : (−2) = 2. The exponent belongs
  to what stands directly before it: −2² = −4, but (−2)² = 4 (see pow.basics).
- **Notation.** A negative number after an operation sign is bracketed: 2·(−8), 10 − (−3), 12 : (−4). At the start
  of a calculation no bracket is needed: −3·4. In a term the minus sits before the coefficient: −3*a* = (−3)·*a*.
- **Rational numbers (rationale Zahlen)** are all numbers that can be written as a fraction of two integers:
  integers, positive and negative fractions, decimals that end or repeat. The sign rules of all four operations
  hold unchanged; the size is computed with the known fraction and decimal procedures: (−2/3)·(3/4) = −1/2;
  (−0.5)·(−0.4) = 0.2; (−1.2) : 0.3 = −4; −3/4 + 1/2 = −1/4. A minus belongs to the whole fraction or the whole
  mixed number: −1 1/2 = −(1 + 1/2) = −1.5, not −1 + 1/2.

## 2. Place in the curriculum

- **Before:** `int.addsub` and `int.order` (number line, opposite, adding signed numbers); `num.mul.facts`,
  `num.div.facts`; order of operations and brackets with natural numbers (`num.ops.order`, `num.ops.brackets`);
  for `rat.ops` also `frac.add.unlike`, `frac.mul`, `frac.div`, `dec.mul`, `dec.div`.
- **Inside the topic:** `int.muldiv` → `int.mixed` → `rat.ops`.
- **After:** terms with negative coefficients (`term.mul`: −2·4*y* = −8*y*); expanding −3(*x* − 2)
  (`term.expand`); linear equations with negative numbers (`eq.linear`); powers with negative bases (`pow.eval`);
  slopes, coordinates and means of temperatures in MA.3.
- **School year:** `int.muldiv` and `int.mixed` in year 7 with the integers, `rat.ops` in year 8 *(check: some
  textbooks treat integers and rational numbers together in year 8)*.
- **LP21:** MA.1.A.3.i (four operations with rational numbers, cycle 3, orientation point in the middle of year
  8). Its Erweiterung bullet (algebraic fractions) is not part of this topic, so all three skills are basic. The
  order of operations itself is MA.1.A.4.h (natural numbers); "powers before · and :" is MA.1.A.4.l, a step after
  the Grundanspruch, so items with powers are the top level of `int.mixed` only.
- **Tier:** basic. Larger numbers, four or more operations and nested brackets are the top levels.

## 3. How understanding develops

`int.muldiv`:
1. Positive times negative as repeated addition: 3·(−4) = −12; (−5)·2 = −10. Factors to ±10.
2. Negative times negative, mixed with stage 1 so the sign must be decided every time: (−3)·(−4) = 12; (−6)·7.
3. Division with all sign combinations; missing factor: (−24) : 6, 24 : (−6), (−24) : (−6); (−3)·□ = 15.
4. Three or four factors, tens and zero: (−2)·3·(−5) = 30; (−1)·(−1)·(−1) = −1; (−30)·(−20) = 600;
   (−84) : (−4) = 21; (−7)·0 = 0.

`int.mixed`:
1. Two operations, Punkt vor Strich: −3 + 4·(−2) = −11; 10 − (−12) : 3 = 14; (−5)·(−3) − 20 = −5.
2. Brackets and a minus before a bracket: (−6 + 2)·(−3) = 12; −2·(5 − 8) = 6; 5 − (3 − 7) = 9; −(4 − 9) = 5.
3. Three or four operations, a fraction bar as division: (−18 + 6)/(−4) = 3; 2·(−3) − (−4)·5 + (−8) : 2 = 10.
4. Top level, needs `pow.eval`: −2² + 5 = 1; (−2)³ − 3·(−2) = −2; (−1)⁴·(−3) = −3.

`rat.ops`:
1. Adding and subtracting negative fractions and decimals: −3/4 + 1/2 = −1/4; −1.5 − 2.3 = −3.8; 0.4 − 1.2 = −0.8.
2. Multiplying and dividing: (−2/3)·(3/4) = −1/2; (−0.5)·(−0.4) = 0.2; (−3/5) : (−6/5) = 1/2; (−1.2) : 0.3 = −4.
3. Mixed calculations: 1/2 − 3/4·2 = −1; (−0.5 + 2)·(−4) = −6; −2/3 + (−1/2) : 3 = −5/6.
4. Negative mixed numbers, fractions and decimals in one item: −1 1/2 + 2 = 1/2; −2 1/4·4 = −9; −0.25·4/5 = −1/5.

Each stage is one level, four per skill. The two hurdles a teacher would name: negative times negative (stage 2
of `int.muldiv`) and keeping the sign of an intermediate result in a mixed calculation (stage 1 of `int.mixed`).

## 4. Models and representations

| Model | Scene | Shows well | Breaks down |
|---|---|---|---|
| Number line with equal jumps | `number-line` | 3·(−4) as three jumps of −4 from 0 to −12; (−12) : 3 as cutting the way into three equal jumps | Negative times negative has no jump reading unless "−3 times" means "three jumps, then turn round" |
| Mirror at zero | `number-line` with marks at 4 and −4 *(check: a reflection arrow is not in the scene)* | Multiplying by −1 flips a number to the other side of 0; flipping twice comes back | A picture of the rule, not a reason |
| Pattern table (operatives Päckchen) | none yet (a table) | The sign rule continues the times table: each line adds 4 | Shows that the rule fits, not why it must |
| Times table in four quadrants (Malkreuz with −3 … 3 on both axes) | planned `area-model` as a grid | The whole sign pattern at a glance: top right and bottom left positive, the other two negative | Many numbers; for review after stage 2 |
| Time and rate (a water tank, a film run backwards) | `number-line`, vertical | (−4)·(−3): a tank losing 3 l per minute had 12 l more 4 minutes ago | Needs a clear "now" as 0 and a direction of time |
| Fraction bars | `fraction-bars` | The size part of `rat.ops`: 3/4 is more than 1/2, so −3/4 + 1/2 is negative | Bars have no sign; the sign is decided apart |

Start with jumps for stage 1, the pattern and the time story for stage 2, then the sign rule as a summary. For
`rat.ops` stage 1 place −3/4 and 1/2 on a number line with ticks of 1/4.

## 5. Strategies and procedures

- **Sign first, then size.** Count the negative factors, write the sign, then multiply or divide the absolute
  values. Teach first: it separates the one new decision from the known arithmetic.
- **Check a quotient by multiplying back:** (−24) : (−6) = 4 because 4·(−6) = −24.
- **Mixed calculations step by step.** Underline the · and : parts, compute each with its sign and write a
  negative intermediate result (Zwischenresultat) in brackets: −3 + 4·(−2) = −3 + (−8) = −11. Then finish with
  the rules of `int.addsub`. One operation per line until the student is safe.
- **Minus before a bracket:** compute the bracket, then take the opposite: 5 − (3 − 7) = 5 − (−4) = 9. In terms the
  minus is later distributed instead (`term.expand`).
- **Fraction bar:** numerator and denominator are each a bracket; compute both, then divide.
- **Rational numbers:** sign first, then the fraction or decimal procedure with the absolute values. For a sum with
  different signs compare the sizes first (3/4 > 1/2, so −3/4 + 1/2 is negative). Convert to one form when
  fractions and decimals meet: −0.25 = −1/4.
- **Estimate** sign and rough size before calculating: (−0.5)·(−0.4) is positive and smaller than 0.5.

## 6. Typical mistakes

| Tag | Example | Thinking behind it | What helps |
|---|---|---|---|
| `int.muldiv.minus-wins` | (−3)·(−4) = −12; (−12) : (−3) = −4; (−2)·3·(−5) = −30 | "A minus makes the result negative", carried over from adding: −3 + (−4) = −7 | Pattern series; count the minus signs; the time story |
| `int.muldiv.sign-dropped` | 3·(−4) = 12; (−20) : 5 = 4 | "Times makes plus" stretched to any minus, or the sign forgotten after the arithmetic | Write the sign first, then the number |
| `int.mixed.left-to-right` | −3 + 4·(−2) = (−3 + 4)·(−2) = −2 | Works left to right; Punkt vor Strich is lost under the load of the signs | Underline the · and : parts first |
| `int.mixed.product-sign-lost` | −3 + 4·(−2) = −3 + 8 = 5; 10 − (−12) : 3 = 10 − 4 = 6 | Computes the product as with natural numbers and keeps only the operation sign in front | Write the intermediate result with its sign in brackets: −3 + (−8) |
| `int.mixed.minus-before-bracket` | −(3 − 7) = −4; 5 − (3 − 7) = 1 | Takes the minus before the bracket for the minus of its result: two minus signs merge into one | Read −( ) as "the opposite of"; write 5 − (−4) first |
| `pow.eval.minus-taken-into-base` | −2² + 5 = 9 | The minus is taken into the base (tag of `pow.eval`, reused at stage 4 of `int.mixed`) | Underline the base: the exponent only sees the 2 |
| `rat.ops.add-magnitudes` | −3/4 + 1/2 = −5/4; −1.5 + 0.7 = −2.2 | The leading minus is read as applying to the whole sum | Number line: from −3/4 go 1/2 to the right |
| `rat.ops.sign-of-result` | −3/4 + 1/2 = 1/4; 0.4 − 1.2 = 0.8 | Size right, sign wrong: subtracts the smaller from the larger absolute value and loses track of which was negative | Compare the sizes and decide the sign before computing |
| `rat.ops.mixed-minus-whole-only` | −1 1/2 + 2 = 1 1/2 | Reads −1 1/2 as −1 + 1/2: the minus only for the whole number | −1 1/2 = −1.5 on the number line; write −(1 + 1/2) |

Rules for `bugs` (r is the correct value; drop a bug whose value equals r or an earlier bug):
- `int.muldiv.minus-wins`: only if at least one number is negative and r > 0: −r.
- `int.muldiv.sign-dropped`: only if r < 0: −r. Both rules also serve products and quotients in `rat.ops` items:
  the sign rule is the integer skill, so `rat.ops` has no tag of its own for it.
- `int.mixed.left-to-right`: evaluate strictly in written order, each bracket first (inside it also in written
  order). Only for terms with · or : after + or − on the same bracket level.
- `int.mixed.product-sign-lost`: evaluate every product and quotient, replace each negative one by its absolute
  value, finish correctly. Only when at least one product or quotient is negative.
- `int.mixed.minus-before-bracket`: for each minus sign directly before a bracket that contains an operation and
  has a negative value B, use +B instead of −B; finish correctly. Not for a bracketed single number (10 − (−12)).
- `pow.eval.minus-taken-into-base`: for each −*a*ⁿ with *a* > 0 and *n* even use +*a*ⁿ; finish correctly.
- `rat.ops.add-magnitudes`: for *x* + *y* with *x* < 0 < *y* after simplifying signs (−3/4 − (−1/2) becomes
  −3/4 + 1/2): −(|*x*| + |*y*|).
- `rat.ops.sign-of-result`: sums and differences only, r ≠ 0: −r.
- `rat.ops.mixed-minus-whole-only`: read each negative mixed number −*w* *n*/*d* as −*w* + *n*/*d*, finish
  correctly: −2 1/4·4 → (−2 + 1/4)·4 = −7.

Also seen, not tagged yet: (−3)·(−4) = 7 or −7 (adds instead of multiplying); (−0.5)·(−0.4) = 2 (decimal places,
a `dec.mul` mistake); (−2)³ = 8 (`pow.eval.neg-base-wrong-sign`). A positive result written as +12, an unreduced
fraction (−2/4) or −0.25 where −1/4 was asked are right value, wrong form (`notReduced`, `fractionExpected`).

## 7. Good problems

- **Numbers (`int.muldiv`).** Factors −10 to 10 without 0 and ±1 at stages 1–3, quotients from the times tables;
  stage 4 adds tens ((−30)·(−20)), two-digit by one-digit ((−84) : (−4)) and up to four factors, |r| ≤ 200.
- **Numbers (`int.mixed`).** Numbers −20 to 20, every intermediate result within −100 to 100, integer results only.
  Build from the result: choose r and the structure, then the numbers (choose each quotient first).
- **Numbers (`rat.ops`).** Denominators 2, 3, 4, 5, 6, 8, 10, 12 with common denominator ≤ 24; decimals with one
  place, products with at most two; results reduced, |r| ≤ 10. Items are all fractions or all decimals except at
  stage 4, and the answer is asked in the form of the item.
- **Balance.** In every level about half the results negative; vary which number is negative and where it stands.
  A result of 0 rarely.
- **Avoid.** Two signs without brackets (3·−4, 4 − −3); factors ±1 too often (they hide the size); (−*a*)·(−*a*)
  at stage 2 (a square, kept for `pow.eval`); division with remainder; contexts with a negative number of people
  or objects; "multiplying two debts", which has no meaning.
- **Surface forms.** Bare; missing factor ((−6)·□ = 42); sign only ("Is (−2)·(−3)·(−4)·5 positive or negative?",
  choice); pattern series to continue; mean of signed numbers; "Set brackets so that the result is 12" (top
  level); find the mistake in a worked line.
- **Contexts.** A freezer cooling by 3 °C per hour (−3 °C per hour) for 4 hours; morning temperatures of a winter
  week in Samedan and their mean; a lake level sinking 2 cm per day in a dry August; a cable car descending 4 m
  per second; "4 minutes ago" as time −4 in the water-tank story; a pocket-money balance changing by −Fr. 15.–
  per week. Keep money amounts small and neutral.
- **Notation by locale.** de-CH, fr-CH, it-CH and rm show 2·(−8) and 12 : (−4); en shows 2 × (−8) and 12 ÷ (−4).
  Negative fractions with the minus before the fraction bar: −3/4, not (−3)/4 *(check what `toLatex` does with a
  negative numerator)*.

## 8. Ways to explain it

**A. Pattern (first choice).** "(−4)·3 = −12, (−4)·2 = −8, (−4)·1 = −4, (−4)·0 = 0. The second factor gets one
smaller, the result gets 4 larger. Keep going: (−4)·(−1) = 4, (−4)·(−2) = 8. Negative times negative is
positive." Students know such series as schöne Päckchen from primary school.

**B. Time and rate.** "A water tank loses 3 litres per minute: the change is −3 per minute. In 4 minutes:
4·(−3) = −12, 12 litres less. And 4 minutes ago, at time −4? Then it held 12 litres more: (−4)·(−3) = 12."

**C. Opposite.** "A minus in front means 'the opposite of'. (−3)·4 is the opposite of 3·4, so −12. (−3)·(−4) is
the opposite of 3·(−4) = −12, so 12. Two opposites bring you back, just as −(−5) = 5."

**D. Undo (for division).** "(−24) : (−6) asks: which number times (−6) gives −24? 4·(−6) = −24, so 4. Division
follows the same sign rule as multiplication, because it undoes it."

## 9. Vocabulary

| EN | DE | FR | IT | RM *(check all)* |
|---|---|---|---|---|
| product | Produkt | produit | prodotto | product |
| quotient | Quotient | quotient | quoziente | quozient |
| factor | Faktor | facteur | fattore | factur |
| sign rule | Vorzeichenregel | règle des signes | regola dei segni | regla dals segns |
| rational number | rationale Zahl | nombre rationnel | numero razionale | dumber raziunal |
| negative fraction | negativer Bruch | fraction négative | frazione negativa | fracziun negativa |
| order of operations | Punkt vor Strich, Rechenregeln | priorité des opérations | ordine delle operazioni | urden da las operaziuns |
| bracket | Klammer | parenthèse | parentesi | parantesa |
| opposite number | Gegenzahl | nombre opposé | numero opposto | dumber cuntrari |
| intermediate result | Zwischenresultat | résultat intermédiaire | risultato intermedio | resultat intermediar |
| mean | Durchschnitt, Mittelwert | moyenne | media | media |

## 10. Open questions and sources

- LP21 MA.1.A.3.i names operations with rational numbers; integers are not named separately *(check that
  multiplying integers is meant there, as for `int.addsub`)*.
- Graph: stage 4 of `int.mixed` needs `pow.eval`, which is not among its prerequisites (`int.muldiv`,
  `num.ops.brackets`). Either add `pow.eval` as a prerequisite or drop powers from `int.mixed` and leave −2²
  against (−2)² to `pow.eval` *(decide)*. `pow.eval` in turn needs `int.muldiv` for negative bases.
- Graph: `rat.ops` lists `frac.add.unlike`, `frac.mul`, `dec.mul`; its division items also need `frac.div` and
  `dec.div`. `int.muldiv` could list `num.div.facts` next to `num.mul.facts` *(suggest)*.
- Input: fraction boxes take natural numbers, so −1/4 needs a sign before the boxes or typed text "-1/4". The spec
  says the sign of a whole box applies to the whole mixed number; confirm that −1 1/2 is read as −1.5, because the
  other reading is exactly `rat.ops.mixed-minus-whole-only` *(check the fraction input)*.
- Is `int.mixed` a skill of its own in Swiss textbooks, or practised inside `int.muldiv`? Which justification of
  negative times negative do they use: pattern, distributive law or a story?
- Romansh terms and "Zwischenresultat" in the other languages need a native speaker.
- **Build (phase 4).** `int.muldiv.basic` has the four levels of section 3 (positive times negative, negative
  times negative, division and missing factor, then the stage-4 numbers and the sign-only choice "positive,
  negative or zero?"); a factor ±1 appears at most once per item, never as a whole level. `int.mixed.basic`
  has four levels (Punkt vor Strich; brackets and the minus before a bracket; the fraction bar and longer
  chains; powers), the last marked `extended` because of the missing `pow.eval` prerequisite (see above).
  `rat.ops.basic` has four levels (sums, products and quotients, mixed chains, fractions and decimals in one
  item with negative mixed numbers). Answer forms, because the fraction boxes take no minus sign: every item
  written with fractions is answered as an expression ("as a reduced fraction or a whole number", −3/4 typed
  as text); decimal items with a whole-number result are a signed number, with a decimal result a choice of
  four (the result, its opposite, and a typical wrong size with both signs), since the signed keypad has no
  decimal separator. Expression answers are checked by value only: `collected: true` rejects the
  correct "−(1/4)" that core writes for a negative fraction, so an unreduced fraction is not marked yet
  (a core change). The explanations open the `int.muldiv`, `int.addsub`, `pow.eval`, `frac.*` and `dec.*`
  explanations as sub-steps. Section 7 "set brackets so that the result is 12", "find the mistake" and
  the pattern series as items are left out (no answer kind for them); the pattern lives in the lesson. The
  mean-temperature card names no village (the Samedan values are unchecked), and the Bergführer row is left
  out because its numbers need rounding and a calculator.
- Sources read 2026-12-04: the project's own-words LP21 MA.1 map (made from v-fe.lehrplan.ch and zh.lehrplan.ch;
  I did not open lehrplan.ch myself), docs/curriculum-notes.md, docs/specs/answers.md, docs/architecture/core.md,
  the notes int-add-sub, pow-basics and term-simplify. Written from general knowledge of mathematics teaching, not
  from a specific textbook. Not yet reviewed by a teacher.

## 11. Where it is used

| Years | Who | Situation | Numbers | Source |
|---|---|---|---|---|
| 7–8 | Everyday | The mean morning temperature of a winter week in Samedan | −12, −8, −5, −3, 0, 2, −2 °C: sum −28, mean −4 °C | common knowledge *(check typical values)* |
| 7–9 | Kältesystem-Monteurin EFZ | A cold room is pulled down from 6 °C at 3 °C per hour: where is it after 4 hours, and when does it reach −18 °C? | 6 + 4·(−3) = −6 °C; (−18 − 6) : (−3) = 8 h | common knowledge *(check rates with a refrigeration firm)* |
| 7–9 | Logistiker EFZ | The stock of an article changes by −24 pallets per working day; change over a 5-day week | 5·(−24) = −120 pallets | common knowledge |
| 8–9 | Bergführer (federal certificate) | Air cools by about 0.65 °C per 100 m of height: the temperature on the Jungfraujoch when Interlaken has 15 °C | about 2900 m higher: 29·(−0.65) ≈ −18.9; 15 − 18.9 ≈ −4 °C | standard atmosphere, common knowledge *(check)* |
| 7–9 | Informatikerin EFZ | In a game a figure moves −4 pixels per frame; its position after 15 frames from *x* = 200 | 200 + 15·(−4) = 140 | common knowledge |
| 8–9 | Step to later mathematics | Negative coefficients in terms and equations: −3(*x* − 2), slopes such as −1/2 | | `term.expand`, `eq.linear` |
