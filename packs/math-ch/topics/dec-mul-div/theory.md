---
topic: dec.mul-div
title: Multiplying and dividing decimals
title_de: Dezimalzahlen multiplizieren und dividieren
area: MA.1
years: [5, 7]
lp21: [MA.1.A.3.g, MA.1.A.3.i, MA.1.A.2.i, MA.1.B.2.h]
skills: [dec.pow10, dec.mul.whole, dec.div.whole, dec.mul, dec.div]
status: draft
---

## 1. The mathematics

A decimal with p decimal places is a whole number of 10^p-ths: 2.35 = 235 hundredths, 0.8 = 8 tenths.
Every rule below comes from this, or from changing to a smaller unit (Fr. → Rp., m → cm).

- **Times and divided by 10, 100, 1000.** Times 10 moves every digit one place to the left, to a place
  worth ten times as much: 3.45 · 10 = 34.5. Times 100 two places, times 1000 three. Divided by 10, 100,
  1000 moves the digits to the right: 3.45 : 100 = 0.0345. Empty places are filled with 0 (0.7 · 100 = 70;
  7 : 100 = 0.07). "Add a zero" is wrong for decimals: 3.450 is the same number as 3.45. Moving the
  separator instead of the digits is an equivalent shortcut once the shift is understood.
- **Decimal times whole number.** 2.35 · 4 = 235 hundredths · 4 = 940 hundredths = 9.40. The product has
  as many decimal places as the decimal factor before trailing zeros are dropped (9.40 = 9.4).
- **Decimal divided by whole number.** 9.6 : 4 = 96 tenths : 4 = 24 tenths = 2.4. When the digits run out,
  write zeros and go on: 1.8 = 1.80, 180 hundredths : 4 = 45 hundredths = 0.45. Some quotients never end
  (10 : 3 = 3.333…); then the answer is rounded (money to Rp., in cash to 5 Rp.).
- **Decimal times decimal.** a · b = (A/10^p) · (B/10^q) = (A·B)/10^(p+q), so the product has p + q decimal
  places: 0.3 · 0.2 = 3 tenths of 2 tenths = 6 hundredths = 0.06. Count the places before dropping
  trailing zeros: 0.4 · 0.5 = 20 hundredths = 0.2. In a unit square cut into 10 × 10, 0.3 · 0.2 is a block
  of 3 by 2 small squares, 6 of 100.
- **Size.** Times a number below 1 gives less (24 · 0.8 = 19.2 < 24); divided by a number below 1 gives
  more (3 : 0.5 = 6: six halves fit into 3). "Times makes bigger" holds only for factors above 1.
- **Dividing by a decimal.** A quotient does not change when dividend and divisor are multiplied by the same
  number: a : b = (a·10^q) : (b·10^q). So 4.8 : 0.6 = 48 : 6 = 8 and 0.36 : 0.08 = 36 : 8 = 4.5. It is the
  same as expanding the fraction 4.8/0.6, or as changing both amounts to Rappen (Fr. 4.80 : Fr. 0.60 =
  480 Rp. : 60 Rp.).
- **Decimal places of a quotient are not counted.** 4.8 : 0.6 = 8 has none, 0.48 : 0.6 = 0.8 has one. The
  rule p + q belongs to products only (LP21 MA.1.B.2.h asks students to find and justify this).

## 2. Place in the curriculum

- **Before:** decimal place value, comparing, adding (`dec.place-value`, `dec.addsub`); multiplying and
  dividing by tens (`num.mul.tens`, `num.div.place`); semi-written multiplication and division
  (`num.mul1.semi`, `num.mul2.semi`, `num.div1.semi`); rounding decimals (`dec.round`); estimating
  (`num.estimate`); Fr./Rp. and m/cm.
- **Inside the topic:** `dec.pow10` → `dec.mul.whole` and `dec.div.whole` → `dec.mul` → `dec.div`. Worked
  solutions expand into the whole-number product or quotient, `dec.pow10` and `dec.round`.
- **After:** fraction → decimal by division (`frac.to-dec`); percentages (`pct.of`: 8.1 % of a price);
  scientific notation (`pow.sci`); rational numbers (`rat.ops`); areas and volumes with decimal lengths
  (MA.2); unit conversion, prices per kg and other rates (MA.3).
- **School year.** Graph draft: `dec.pow10` 5.3, `dec.mul.whole` 5.8, `dec.div.whole` 6.1, `dec.mul` 6.3,
  `dec.div` 7.2. LP21 MA.1.A.3.g (cycle 2/3) asks for multiplying decimals of up to five significant digits
  mentally or with own written steps; dividing by a decimal falls under the four operations with rational
  numbers (MA.1.A.3.i, cycle 3). MA.1.B.2.h: the number of decimal places in products and quotients.
  MA.1.A.2.i: estimating decimal products and quotients (Erweiterung). curriculum-notes: multiplying
  decimals in year 6. Decimal times whole in year 5 with money *(check)*.
- **Tier:** basic. Estimating products and quotients of decimals (A.2.i) is extended, as are the written
  algorithms (LP21 names none; `num.mul.written`, `num.div.written` are extended in the graph).

## 3. How understanding develops

The order: shifting by powers of ten in the place-value table; a decimal times and divided by a one-digit
number with money and lengths; larger whole numbers and zeros to append; decimal times decimal with
counted places and an estimate; dividing by a decimal, first "how many fit", then expanding both numbers.
Each skill's levels, each one a teacher could name:

- `dec.pow10`: (1) times 10, 100 with one or two places; (2) divided by 10, 100, zeros to fill
  (7 : 100 = 0.07); (3) 1000 both ways and unit conversion (2.5 km = 2500 m; 450 g = 0.45 kg);
  (4) missing operator or factor (3.6 · □ = 360; 0.48 = 48 : □).
- `dec.mul.whole`: (1) tenths times one digit (0.3 · 4 = 1.2); (2) hundredths and money times one digit
  (Fr. 2.35 · 4); (3) times tens and two-digit numbers (0.75 · 20; 2.4 · 12); (4) word problems up to five
  significant digits, estimate first.
- `dec.div.whole`: (1) exact, digits divisible (8.4 : 4; Fr. 12.60 : 3); (2) quotient below 1 or with a
  zero (2.45 : 5 = 0.49; 0.24 : 6 = 0.04); (3) zeros to append (1.8 : 4 = 0.45; 4.2 : 4 = 1.05);
  (4) two-digit divisors and rounding (10 : 3 ≈ 3.33; sharing Fr. 50.– among 3).
- `dec.mul`: (1) tenths times tenths (0.3 · 0.2); (2) one place each with whole parts (1.5 · 2.4);
  (3) up to two places each (2.45 · 3.2); (4) factors below 1 and "more or less than?" items.
- `dec.div`: (1) dividing by 0.1, 0.5, 0.25 (3 : 0.5 = 6); (2) whole results (4.8 : 0.6); (3) decimal
  results (0.36 : 0.8 = 0.45); (4) word problems and estimating quotients (extended).

## 4. Models and representations

| Model | Scene | Shows well | Breaks down |
|---|---|---|---|
| Place-value table with digits moving | `place-value-table` | Times or divided by 10, 100, 1000 as a shift of every digit; zeros filling empty places | Shows nothing for decimal times decimal |
| Blocks with the flat as 1 | `base-ten-blocks` | 0.3 · 4 = 12 rods = 1 flat and 2 rods; sharing 9.6 into 4 groups with exchanging | The unit is redefined; say so. Only small factors |
| Coins and notes | `coins` (planned) | Fr. 2.35 · 4; sharing a bill; how many 50-Rp. coins in Fr. 3.– (3 : 0.5 = 6) | Only two places, multiples of 5 Rp. |
| Unit square of 10 × 10 | `area-model` (planned, new scene) | 0.3 · 0.2 = 6 hundredths; why p + q places; area of a 1.5 m by 2.4 m floor | Only factors up to about 2 |
| Jumps on a number line | `number-line` | n · 0.25 as jumps; 3 : 0.5 as counting jumps of 0.5; estimating | Long jump chains clutter |
| Metre stick, measuring jug | `number-line` with unit labels *(check)* | 1.8 m : 4 = 45 cm; 0.25 l · 6 = 1.5 l | Only tenths and hundredths |

Use the place-value table for `dec.pow10`, money and lengths for `dec.mul.whole` and `dec.div.whole`, the
10 × 10 square for `dec.mul`, and "how many fit" on the number line before expanding in `dec.div`.

## 5. Strategies and procedures

- **Times or divided by 10, 100, 1000:** shift the digits in the table, fill empty places with 0. Check by
  size with a unit: 3.45 m = 345 cm, so 3.45 · 100 = 345.
- **Decimal times whole (teach first by places):** 2.35 · 4 = 2 · 4 + 0.3 · 4 + 0.05 · 4 = 8 + 1.2 + 0.2 =
  9.4 (LP21's "own written steps"). **By unit:** Fr. 2.35 · 4 = 235 Rp. · 4 = 940 Rp. **By whole numbers
  and places:** 235 · 4 = 940, one factor has 2 places, so 9.40. Halving and doubling: 0.75 · 20 =
  1.5 · 10 = 15.
- **Decimal divided by whole:** split by places (9.6 = 8 + 1.6, so 2 + 0.4), or change the unit
  (Fr. 12.60 : 3 = 1260 Rp. : 3 = 420 Rp.); append zeros when the digits run out. Check by multiplying
  back: 0.45 · 4 = 1.8.
- **Decimal times decimal:** multiply as whole numbers, give the product p + q places, check with an
  estimate (2.45 · 3.2 ≈ 2.5 · 3 = 7.5). Fractions as a reason: 3/10 · 2/10 = 6/100. Shortcuts: · 0.5 is
  halving, · 0.25 is quartering, · 0.1 is : 10.
- **Dividing by a decimal:** multiply both numbers by 10 or 100 until the divisor is whole, then divide.
  For 0.5, 0.25, 0.1 think "how many fit": : 0.5 is doubling, : 0.25 is times 4, : 0.1 is times 10.
- **Estimate first (Überschlag)** before every product and quotient; the estimate places the separator.

## 6. Typical mistakes

| Tag | Example | Thinking behind it | What helps |
|---|---|---|---|
| `dec.pow10.wrong-direction` | 3.45 · 10 = 0.345; 34.5 : 10 = 345 | Moves the separator the wrong way | Size check with a unit: 3.45 m · 10 is more than 3 m |
| `dec.pow10.zero-appended` | 3.45 · 10 = 3.450 | "Times 10: add a zero", a rule from whole numbers | Table: 3.450 is the same number; the digits must move |
| `dec.pow10.no-placeholder-zeros` | 0.7 · 100 = 7; 3 : 100 = 0.3 | Moves only as far as there are digits | Table: empty places get a 0; 70 cm = 0.7 m |
| `dec.mul.whole.separate-parts` | Fr. 2.35 · 4 = Fr. 8.140; 0.8 · 3 = 0.24 | Multiplies francs and Rappen as two numbers; no carry across the separator | Money: 4 · 35 Rp. = 140 Rp. = Fr. 1.40 |
| `dec.mul.whole.point-dropped` | 2.35 · 4 = 940 | Multiplies the digits and forgets the separator | Estimate: about 2 · 4 = 8 |
| `dec.div.whole.point-dropped` | 9.6 : 4 = 24 | Divides the digits and forgets the separator | Estimate: 9.6 : 4 is a bit more than 2 |
| `dec.div.whole.zero-dropped` | 4.2 : 4 = 1.5; 0.24 : 6 = 0.4 | Skips the place where the divisor does not fit | Multiply back: 1.5 · 4 = 6; keep every place |
| `dec.div.whole.stopped-early` | 1.8 : 4 = 0.4; 9 : 4 = 2 | Stops when the digits run out, drops the rest | Write 1.80; multiply back: 0.4 · 4 = 1.6 |
| `dec.mul.places-as-addition` | 0.3 · 0.2 = 0.6; 1.5 · 2.4 = 36.0 | Keeps as many places as the longer factor, as in adding | 10 × 10 square: 3 tenths of 2 tenths are 6 hundredths |
| `dec.mul.separate-parts` | 2.5 · 1.5 = 2.25 | Wholes times wholes, decimals times decimals | Rectangle with four parts; estimate 2.5 · 1.5 > 3 |
| `dec.mul.trailing-zero-dropped` | 0.4 · 0.5 = 0.02 | Drops the zero of 20 before counting places | Count places first, then drop zeros: 0.20 = 0.2 |
| `dec.mul.makes-bigger` | "24 · 0.8 is more than 24" | Times always makes bigger | 0.8 is less than 1 whole: 24 times "almost 1" |
| `dec.div.one-side-expanded` | 4.8 : 0.6 = 4.8 : 6 = 0.8 | Makes the divisor whole, leaves the dividend | Money: 480 Rp. : 60 Rp.; both must change |
| `dec.div.makes-smaller` | 3 : 0.5 = 1.5 | Divides by 2 ("dividing makes smaller") or multiplies | "How many 50-Rp. coins are Fr. 3.–?" |
| `dec.div.places-as-mul` | 4.8 : 0.6 = 0.08 | Uses the product rule p + q for a quotient | Multiply back: 0.08 · 0.6 is far from 4.8 |

Rules for `bugs`. Data: a with p decimal places and digit integer A = a·10^p, whole part w and decimal
digits D (read as a whole number); b likewise with q, B; n a whole number; k = 1, 2, 3 for 10, 100, 1000.
A bug whose value equals the correct value is dropped.
- `dec.pow10.wrong-direction`: a · 10^k item → a : 10^k; a : 10^k item → a · 10^k.
- `dec.pow10.zero-appended`: times items with p ≥ 1 → a (unchanged value).
- `dec.pow10.no-placeholder-zeros`: times → shift by min(k, p) places; divided → shift by min(k, number of
  digits of w) places.
- `dec.mul.whole.separate-parts`: m = D·n; answer w·n + m/10^(digits of m).
- `dec.mul.whole.point-dropped`: A · n.
- `dec.div.whole.point-dropped`: A : n.
- `dec.div.whole.zero-dropped`: delete every 0 in the decimal digits of the correct quotient that stands
  before a non-zero digit (1.05 → 1.5; 0.04 → 0.4).
- `dec.div.whole.stopped-early`: correct quotient cut off (not rounded) after p places.
- `dec.mul.places-as-addition`: (A·B)/10^max(p, q).
- `dec.mul.separate-parts`: w_a·w_b + m/10^(digits of m) with m = D_a·D_b.
- `dec.mul.trailing-zero-dropped`: A·B with its trailing zeros removed, divided by 10^(p+q); only if A·B
  ends in 0.
- `dec.mul.makes-bigger`: choice items "more or less than a?" with 0 < b < 1: the option "more".
- `dec.div.one-side-expanded`: a : B (B = b·10^q).
- `dec.div.makes-smaller`: a · b.
- `dec.div.places-as-mul`: (A : B)/10^(p+q).

Not mistakes of this kind: 9.40 for 9.4, a comma for a point, a money answer without the second decimal
(`wrongForm` or accepted, as in dec-add-sub), a correctly rounded value where rounding was asked.

## 7. Good problems

- **Numbers.** LP21 limits products to five significant digits; keep factors and results below 10'000 and
  at most three decimal places in results before `dec.mul` level 3. `dec.pow10`: numbers with up to four
  significant digits. Divisors 2–9 at `dec.div.whole` levels 1–3; two-digit divisors at level 4.
- **Build from the result.** Choose the quotient first and multiply back (0.45 · 4 = 1.8). For products,
  choose factors so that at least one bug differs from the correct value: a carry across the separator
  for `separate-parts`, a product ending in 0 for `trailing-zero-dropped` in about one item in four.
- **Satisfying.** Results that land on a whole or a round amount: 1.25 · 8 = 10, 0.75 · 4 = 3,
  Fr. 2.50 · 4 = Fr. 10.–, 2 : 0.25 = 8; exact shares of a bill.
- **Avoid.** Times or divided by 1; a factor 0; trailing zeros in given numbers except money; prices that
  are not multiples of 5 Rp. in cash contexts; non-ending quotients without an instruction to round;
  long whole-number work that hides the decimal point; dividing by a decimal with more than two places.
- **Surface forms.** Bare; missing factor (□ · 0.6 = 4.8); place-value table → number; "Where does the
  point go?" with the digits given (2.45 · 3.2 = 784, place the point); estimate ("more or less than
  24?"); find the mistake ("A pupil wrote 0.3 · 0.2 = 0.6. What went wrong?"); word problem.
- **Contexts.** Four Gipfeli at Fr. 1.35; sharing the bill of a class outing (Fr. 87.60 among 4); 0.65 kg
  of cheese at Fr. 24.80 per kg; cutting 1.8 m of ribbon into 4 pieces; a 4 × 100-m relay at Sporttag
  (four legs, about 15.5 s each); 6 bottles of 0.75 l; how many 0.25-l cups from 3 l of Sirup; a floor of
  4.25 m by 3.6 m. Names come from the generator's pool.
- **Notation.** Display per locale as in dec-add-sub (de-CH, rm, en point; fr-CH, it-CH comma); · and : in
  the Swiss locales, × and ÷ in en. Money answers use the answer spec with places 2; a rounding instruction
  says where ("auf Rappen", "auf 5 Rappen") and the spec asks for that value exactly.

## 8. Ways to explain it

**A. Digits move (first choice for `dec.pow10`).** "Times 10 makes every digit ten times as much, so every
digit moves one place to the left. The 3 ones become 3 tens. Nothing is added, the digits move. If a
place stays empty, we write a 0 there."

**B. Money and units (for times and divided by a whole).** "Four Nussgipfel at Fr. 2.35: that is 235 Rappen
four times, 940 Rappen, so Fr. 9.40. Share 1.8 m of ribbon among 4: 180 cm : 4 = 45 cm = 0.45 m."

**C. Hundredths in the square (for `dec.mul`).** "The square is 1. Ten columns are tenths, a hundred
small squares are hundredths. Take 0.3 of one side and 0.2 of the other: 3 times 2 small squares, 6 of
100. Tenths times tenths give hundredths, so one place and one place give two places."

**D. How many fit, then make it whole (for `dec.div`).** "3 : 0.5 asks how many halves fit into 3: six.
For 4.8 : 0.6 think of money: 480 Rp. : 60 Rp. = 8. Multiplying both by 10 does not change how often one
fits into the other, and now we divide by a whole number."

## 9. Vocabulary

| EN | DE | FR | IT | RM *(check all)* |
|---|---|---|---|---|
| decimal number | Dezimalzahl | nombre décimal | numero decimale | dumber decimal |
| decimal place | Dezimalstelle, Nachkommastelle | décimale, chiffre après la virgule | cifra decimale | plazza decimala |
| power of ten | Zehnerpotenz | puissance de dix | potenza di dieci | potenza da diesch |
| to multiply / to divide | multiplizieren / dividieren | multiplier / diviser | moltiplicare / dividere | multiplitgar / divider |
| product / quotient | Produkt / Quotient | produit / quotient | prodotto / quoziente | product / quozient |
| factor | Faktor | facteur | fattore | factur |
| divisor | Divisor | diviseur | divisore | divisur |
| to estimate / rough estimate | überschlagen / Überschlag | estimer / estimation | stimare / stima | stimar / stima |
| to round | runden | arrondir | arrotondare | arrundar |
| to expand both numbers | beide Zahlen erweitern *(check)* | multiplier les deux nombres | moltiplicare entrambi i numeri | extender omadus dumbers |

## 10. Open questions and sources

- LP21 steps read on v-fe.lehrplan.ch (template) on 2026-12-04 from the saved page text: MA.1.A.3.g
  (multiplying decimals with up to five significant digits, checking the result), MA.1.A.3.i (four
  operations with rational numbers), MA.1.A.2.i (estimating decimal products and quotients, Erweiterung),
  MA.1.B.2.h (decimal places in products and quotients), MA.1.B.2.f (checking by estimating). Unit
  conversion with powers of ten also belongs to MA.3.A *(check the code)*.
- Graph years: `dec.mul.whole` (5.8) comes before LP21's A.3.g step, and LP21 names decimal division only
  through A.3.i, yet `dec.div.whole` is 6.1. Both fit money contexts; a teacher should confirm *(check)*.
- Is `dec.div.places-as-mul` frequent enough to keep? Is `dec.pow10.zero-appended` mostly a year-5 error?
- Cash rounding to 5 Rp. in school items: only in cash contexts, or always for money? *(check)*
  `coins` and `area-model` are planned scenes, not in catalog v1.
- Written from general knowledge of mathematics teaching and the research on decimal misconceptions
  ("multiplication makes bigger, division makes smaller", separator as a boundary), not from a specific
  textbook. Not yet reviewed by a teacher.

**Build notes (2026-12-05).** Where the content deviates from this note:

- Scenes: `area-model` is now in the catalog but draws no grid of 100 small squares. The 10 × 10 square
  is an area model split at x and 10 − x tenths with the product in the top-left cell; the four-part
  rectangle (2.5 · 1.5 = 2 + 1 + 0.5 + 0.25) uses the same scene. `coins` does not exist: money items have
  no picture, and "how many fit" uses jumps on the number line.
- `dec.pow10`: levels as in section 3; unit pairs km–m, m–cm, m–mm, cm–mm, kg–g, l–ml. Level 4 mixes a
  missing factor (keypad for digits, answer 10, 100 or 1000) with a choice of four operators.
- `dec.mul.whole`: decimals above 9 only with full-ten factors at level 3, so estimates stay mental.
- `dec.div.whole`: level 4 has two-digit divisors with ending quotients, "round to hundredths" and a bill
  shared to the Rappen (rounded to 1 Rp., not 5 Rp.; the open point on cash rounding above stands).
  Rounded items show the working to three places and accept only the rounded value.
- `dec.mul`: level 3 is two places times one place (products up to three places), not two places
  each; 40 % of its items ask "where does the point go?" with the digit product given. Level 4 mixes
  "more or less than a?" choices with bare items whose second factor is below 1. "Find the mistake" is not
  built.
- `dec.div`: level 1 also divides by 0.2 (a larger pool). Level 4 (extended) has word problems only
  (cups from a jug, pieces of ribbon, price per 100 g in 10-Rp. steps); estimating quotients is not built.
  `dec.div.one-side-expanded` and `dec.div.places-as-mul` are offered only when their value ends; for a
  divisor above 1 the `makes-smaller` feedback says "multiplied instead of divided".
- Estimates round each factor to a whole number (at least 1), below 1 to one significant digit; for a
  division by a whole number the estimate uses the nearest multiple of the divisor.
- Uses cards: Gipfeli, restaurant bill, Elektroinstallateurin, Bodenleger. The cheese label, Logistikerin,
  Fachmann Gesundheit and the shelf-label rule are not used (the last two are marked *(check)*); the price
  per 100 g appears only as a word problem, without the legal claim.

## 11. Where it is used

| Years | Who | Situation | Numbers | Source |
|---|---|---|---|---|
| 5–6 | Everyday life | Paying for four Gipfeli at the bakery | 4 · Fr. 1.35 = Fr. 5.40 | common knowledge *(check price)* |
| 6–7 | Everyday life | Splitting a restaurant bill evenly among four | Fr. 87.60 : 4 = Fr. 21.90 | common knowledge |
| 6–7 | Everyday life | The scale label for cheese sold by weight | 0.65 kg · Fr. 24.80/kg = Fr. 16.12 | common knowledge |
| 6–8 | Elektroinstallateurin EFZ | Cable for 12 sockets at 3.5 m each | 12 · 3.5 m = 42 m | common knowledge |
| 7–9 | Bodenleger EFZ | Floor area of a room before ordering parquet | 4.25 m · 3.6 m = 15.3 m² | common knowledge |
| 7–9 | Logistikerin EFZ | Weight of a pallet of 48 cartons of 12.5 kg | 48 · 12.5 kg = 600 kg | common knowledge |
| 7–9 | Fachmann Gesundheit EFZ | An infusion of 0.5 l runs evenly over 4 hours | 0.5 l : 4 = 0.125 l = 125 ml per hour | common knowledge *(check with a nurse)* |
| 7–9 | Detailhandelsfachfrau EFZ | Price per 100 g on a shelf label: 250 g cost Fr. 3.45 | 3.45 : 2.5 = Fr. 1.38 per 100 g | Swiss price-display rules require unit prices *(check)* |
