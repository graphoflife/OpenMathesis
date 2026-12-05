---
topic: num.mul-semi
title: Semi-written multiplication
title_de: Halbschriftlich multiplizieren
area: MA.1
years: [4, 5]
lp21: [MA.1.A.3.e, MA.1.A.4.e, MA.1.A.4.f, MA.1.C.1.e, MA.1.C.2.f]
skills: [num.mul.place, num.mul1.semi, num.mul2.semi]
status: draft
---

## 1. The mathematics

Semi-written (halbschriftlich) multiplication splits a factor into its place values, multiplies each part
in the head and writes every partial product (Teilprodukt) down. Two rules make it work.

- **Place-value factors (`num.mul.place`).** 30 · 40 = 3 · 10 · 4 · 10 = (3 · 4) · (10 · 10) = 12 · 100 =
  1'200. Order and grouping of factors do not matter (commutative and associative laws), so the small fact
  and the powers of ten can be multiplied separately. In words: "3 tens times 4 tens are 12 hundreds".
  7 · 300 = 7 · 3 hundreds = 21 hundreds = 2'100. The number of zeros of the product is the number of zeros
  of the factors, plus any zero of the small fact: 50 · 40 = 20 hundreds = 2'000 (a hidden zero).
- **Splitting a factor (`num.mul1.semi`, distributive law).** a · (b + c) = a · b + a · c, because 6 rows of
  247 dots can be cut into 6 rows of 200, 6 rows of 40 and 6 rows of 7: 6 · 247 = 6 · 200 + 6 · 40 + 6 · 7 =
  1'200 + 240 + 42 = 1'482. Every part of the split factor is multiplied by the whole other factor.
- **Both factors split (`num.mul2.semi`).** (20 + 3) · (40 + 5) gives four partial products, one for each
  pair of parts: 20 · 40 + 20 · 5 + 3 · 40 + 3 · 5 = 800 + 100 + 120 + 15 = 1'035. The rectangle 23 by 45
  cut into four pieces shows why there are four and not two. 20 · 40 + 3 · 5 = 815 misses two pieces.
- **Splitting only one factor** also works: 23 · 45 = 20 · 45 + 3 · 45 = 900 + 135 = 1'035.
- **Compensating (Hilfsaufgabe).** 6 · 198 = 6 · 200 − 6 · 2 = 1'188: the whole difference of 2 is taken
  six times. 19 · 25 = 20 · 25 − 25 = 475.
- **Doubling and halving (gegensinniges Verändern).** a · b = (2a) · (b : 2): 25 · 16 = 50 · 8 = 100 · 4 = 400.
  LP21 names doubling and halving inside products (MA.1.A.4.f).
- **Estimate (Überschlag).** 23 · 45 ≈ 20 · 50 = 1'000; 6 · 247 ≈ 6 · 250 = 1'500.

Semi-written layout, one true equation per line (the same habit as in semi-written division):

```
6 · 247 = 1482
6 · 200 = 1200
6 ·  40 =  240
6 ·   7 =   42
```

The Malkreuz for 23 · 45 (rows and columns are the parts, cells the partial products):

```
  ·  |  40 |   5 |
 20  | 800 | 100 |  900
  3  | 120 |  15 |  135
                   1035
```

## 2. Place in the curriculum

- **Before:** the times tables (`num.mul.facts`) and the tens facts (`num.mul.tens`: 3 · 40, 60 · 7);
  semi-written addition (`num.add1000.semi`) to add the partial products; place value to 10'000 and to a
  million (`num.place1e6`).
- **After:** written multiplication (`num.mul.written`, extended, note num-written-mul-div); semi-written
  and written division, which multiply back; area of rectangles; decimals times whole numbers
  (`dec.mul.whole`); the distributive law in terms (`num.ops.laws`, `term.expand`); binomials later use the
  same four-cell rectangle.
- **School year:** 4 for `num.mul.place` and `num.mul1.semi`, 5 for `num.mul2.semi`. LP21 MA.1.A.3.e asks
  for multiplication up to four digits, mentally or with own written steps, by the orientation point at
  the end of year 4 *(check the exact wording)*; MA.1.A.4.e links the times table to the tens table;
  MA.1.A.4.f names the associative law and doubling and halving; MA.1.C.1.e asks students to show
  calculation strategies; MA.1.C.2.f names the multiplication grid as a representation.
- **Inverse.** Dividing with place values (`num.div.place`, 1'200 : 40) is the inverse of
  `num.mul.place` and lives in the num-div-1digit topic.
- **Tier:** basic. Two-digit times three-digit is the top level.

## 3. How understanding develops

1. One-digit factor times hundreds or thousands: 7 · 300 = 2'100, 4 · 2'000 = 8'000.
2. Tens times tens: 30 · 40 = 1'200, 60 · 70 = 4'200.
3. Tens or hundreds times hundreds: 30 · 400 = 12'000, 200 · 300 = 60'000 (products to 810'000).
4. Hidden zeros: 50 · 40 = 2'000, 500 · 60 = 30'000, 80 · 50 = 4'000.
5. Missing factor and mixed: □ · 40 = 2'800, 20 · □ = 1'800.
6. One-digit times two-digit, split by place: 7 · 38 = 210 + 56 = 266.
7. One-digit times three-digit: 3 · 214 = 642, then with carrying in the sum: 6 · 247 = 1'482,
   8 · 365 = 2'920.
8. Zero digits and four digits: 4 · 1'208 = 4'832, 7 · 3'046 = 21'322; compensation 6 · 198 = 1'188.
9. Two-digit times full tens and small two-digit pairs: 23 · 40 = 920, 12 · 34 = 408, 21 · 13 = 273.
10. Any two two-digit numbers: 23 · 45 = 1'035, 37 · 64 = 2'368.
11. Choosing the way: 19 · 25 = 20 · 25 − 25, 25 · 16 = 50 · 8; two-digit times three-digit:
    24 · 135 = 3'240.

Stages 1–5 are the five levels of `num.mul.place`. `num.mul1.semi` has four levels: stage 6; stage 7
without carrying in the sum (3 · 214); stage 7 with carrying (6 · 247); stage 8. Stages 9–11 are the
three levels of `num.mul2.semi`.

## 4. Models and representations

| Model | Scene | Shows well | Breaks down |
|---|---|---|---|
| Tens rods and hundred flats | `base-ten-blocks` | 3 · 40 as 12 rods; 30 · 40 as 12 flats (a 30 by 40 piece is 12 flats of 10 by 10) | Only one layer; beyond about 20 flats it is a picture, not a count |
| Malkreuz (cross table), rectangle cut into pieces | `area-model` (`cross: true` for the Malkreuz) | The four partial products of 23 · 45; why 20 · 40 + 3 · 5 is not enough; 6 · 247 as a strip cut into 200, 40 and 7; drawn to scale, the big piece 20 · 40 shows the estimate | Needs the area idea |
| Dot field with a cover | `dot-field` | Splitting rows: 6 · 17 = 6 · 10 + 6 · 7 | Only small factors |
| Place-value table | `place-value-table` | Multiplying by 10 or 100 moves each digit one or two places; adding the partial products in columns (`op` rows) | Does not show why the parts are multiplied |

Built (phase 4, scene catalog v2): the Malkreuz is the main picture. `num.mul2.semi` shows it at every
step, filling one cell per step (heads are the parts, cells the partial products); level 1 and half of
level 2 show the empty Malkreuz with the parts in the prompt. `num.mul1.semi` shows the strip (one row,
the parts as columns, widths to scale with a minimum width for the small part) at the split step and
filled at the sum step. The lesson of `num.mul2.semi` draws the rectangle 23 by 45 to scale, then the
Malkreuz. `num.mul.place` shows hundred flats (`base-ten-blocks`) for tens times tens up to 20 flats and
for one digit times hundreds up to six groups. The dot field and the place-value table are not used.

## 5. Strategies and procedures

- **`num.mul.place`:** multiply the small numbers, then count the place: "3 tens times 4 tens = 12
  hundreds". The zero-counting shortcut comes after the tens language and must be checked against the
  hidden-zero items (50 · 40).
- **`num.mul1.semi`, split by place (teach first):** largest place first, one line per part, then add:
  6 · 200, 6 · 40, 6 · 7. Fixed order keeps the partial products easy to check.
- **Compensation** when a factor is 1–2 below a full hundred or ten (6 · 198, 4 · 49).
- **`num.mul2.semi`:** (a) split one factor (20 · 45 + 3 · 45) when the other is easy to multiply;
  (b) Malkreuz, both factors split, four cells (the safe default, closest to written multiplication);
  (c) compensation (19 · 25) or doubling and halving (25 · 16) when the numbers invite it.
- **Estimate first:** round one factor or both; the result must be near.
- **Check:** swap the factors and calculate again, or check the last digit (3 · 5 ends in 5, so 23 · 45
  ends in 5).

**Worked solution for `num.mul1.semi`** (6 · 247): (1) split 247 = 200 + 40 + 7; (2) 6 · 200 = 1'200 —
`sub` → `num.mul.place`; (3) 6 · 40 = 240 — `sub` → `num.mul.tens`; (4) 6 · 7 = 42 — `uses`
`num.mul.facts`; (5) 1'200 + 240 + 42 = 1'482 — `uses` semi-written addition; (6) estimate 6 · 250 =
1'500. **For `num.mul2.semi`** (23 · 45): Malkreuz; each cell a `sub` → `num.mul.place` or `num.mul.facts`;
row sums 900 and 135; total 1'035. **Hints**, graded: "Split 247 into hundreds, tens and ones." →
"Multiply each part by 6 and write each result on its own line." → "Now add 1'200, 240 and 42."

## 6. Typical mistakes

Notation: in place items, s is the product of the factors with their final zeros removed and z the total
number of final zeros of both factors (correct answer s · 10ᶻ). In `num.mul1.semi`, d · n with n's leading
part P (leading digit times its place value), tens digit t and ones digit u. In `num.mul2.semi`, the
factors are 10a + b and 10c + e.

| Tag | Example | Thinking behind it | What helps |
|---|---|---|---|
| `num.mul.place.zero-missing` | 30 · 40 = 120; 50 · 40 = 200 | Attaches one zero too few, or counts the zero of 20 as one of the factors' zeros | Say it in tens: 3 tens · 4 tens = 12 hundreds; blocks |
| `num.mul.place.zero-extra` | 7 · 300 = 21'000; 50 · 40 = 20'000 | Attaches one zero too many, often after a hidden zero | Estimate: 7 · 300 is 7 times about 300, so about 2'000 |
| `num.mul1.semi.only-first-part` | 6 · 247 = 1'247 | Multiplies only the first part and adds the rest, as in stepwise addition | Rectangle: every part of 247 has 6 rows; estimate 6 · 250 = 1'500 |
| `num.mul1.semi.ones-part-dropped` | 6 · 247 = 1'440 | Loses the last partial product | Tick off each part of 247 when multiplied; check 200 + 40 + 7 = 247 |
| `num.mul1.semi.tens-part-as-ones` | 6 · 247 = 1'266 | Writes 6 · 40 as 24 | "6 times 4 tens are 24 tens, that is 240"; place-value table |
| `num.mul2.semi.tens-and-ones-only` | 23 · 45 = 815 | Multiplies tens by tens and ones by ones, as in adding | Malkreuz: four cells; estimate 20 · 50 = 1'000 |
| `num.mul2.semi.ones-part-dropped` | 23 · 45 = 1'020 | Computes 3 · 45 as 3 · 40, or forgets one cell when adding | Fill all four cells before adding; last digit: 3 · 5 ends in 5 |

Rules for the generator (drop a bug whose value equals the correct answer or an earlier bug):
- `num.mul.place.zero-missing`: s · 10ᶻ⁻¹. Also produced by `num.mul2.semi` items when the tens-times-tens
  cell loses a zero: correct − 90 · a · c (23 · 45 → 800 becomes 80 → 315).
- `num.mul.place.zero-extra`: s · 10ᶻ⁺¹.
- `num.mul1.semi.only-first-part`: d · P + (n − P) (6 · 247 → 1'200 + 47).
- `num.mul1.semi.ones-part-dropped`: only when u ≠ 0: d · (n − u).
- `num.mul1.semi.tens-part-as-ones`: only when t ≠ 0: d · n − 9 · d · t.
- `num.mul2.semi.tens-and-ones-only`: 100 · a · c + b · e.
- `num.mul2.semi.ones-part-dropped`: only when b · e ≠ 0: correct − b · e.
- Two-digit times three-digit (level 3, second factor n with ones digit e and tens digit d):
  tens-and-ones-only is 10 · a · (n − e) + b · e, and zero-missing is correct − 90 · a · d (only when
  a · d ≠ 0). Both reduce to the rules above for two-digit n. Missing-factor items of `num.mul.place`:
  zero-missing is the missing factor / 10 (only when it has a zero), zero-extra the missing factor · 10.
- `num.mul1.semi` items that ask for the missing tens line (6 · 247 = 1200 + □ + 42): tens-part-as-ones
  is d · t (24 for 240).

Not tagged: a wrong times-table fact inside one part (it belongs to `num.mul.facts`), and adding the
partial products wrongly. An answer written as a sum of correct partial products is right value, wrong form.

## 7. Good problems

- **`num.mul.place`.** One factor with one non-zero digit (2–9) and 0–3 zeros, the other likewise;
  products up to 810'000 (LP21 year 4: numbers to a million). About a third of stage-4 items have a hidden
  zero (small facts 2 · 5, 4 · 5, 5 · 6, 5 · 8). Missing-factor items only with a unique answer.
- **`num.mul1.semi`.** d from 3 to 9 (2 is doubling); n two- to four-digit, product ≤ 9'999 at levels 1–3,
  up to 99'999 at level 4. Level 3 needs carrying in the sum of partial products; level 4 has a zero digit
  in n (1'208, 3'046) or n 1–2 below a full hundred (198, 399) for compensation.
- **`num.mul2.semi`.** Factors 11–99, at least one ones digit ≥ 3, product ≤ 9'999; avoid factors that are
  full tens except at level 1. Level 3: one factor 1–2 below a full ten (19, 29, 48) or a pair for
  doubling and halving (25 · 16, 15 · 18, 50 · 24), and two-digit times three-digit up to 99'999.
- **Satisfying.** Operative packages: 6 · 247, 6 · 248, 6 · 249 (each 6 more); 12 · 25, 24 · 25, 48 · 25;
  11 · 23 = 253, 11 · 45 = 495 (the digits spread apart). Results that land on full hundreds (25 · 36 = 900).
- **Avoid.** Factor 1 or 10 at the semi-written levels; two identical factors except as a square on
  purpose; factors whose split gives only one part; d = 2 above level 1; any timer.
- **Surface forms.** Bare; the semi-written layout with some lines given; a Malkreuz with empty cells or
  empty row and column heads; missing part (6 · 247 = 6 · 200 + □ + 6 · 7); estimate ("more or less than
  1'000?"); find the mistake with a bug answer; word problems.
- **Contexts.** Tickets for the Schulreise (23 pupils at Fr. 45); egg boxes of 6 at the Hofladen; seats in a
  Singsaal with 24 rows of 18; Schoggi bars with 4 rows of 6 pieces in boxes of 12; tiles on a wall;
  apple trees in an orchard in rows; litres of water a day over weeks (7 · 145 l). Names from the pool.

## 8. Ways to explain it

**A. Rectangle and Malkreuz (first choice for `num.mul2.semi`).** "23 · 45 is a rectangle 23 long and 45
wide. Cut 23 into 20 and 3 and 45 into 40 and 5. Now there are four pieces: 20 · 40 = 800, 20 · 5 = 100,
3 · 40 = 120 and 3 · 5 = 15. The whole rectangle is all four together: 1'035."

**B. Split and write each line (first choice for `num.mul1.semi`).** "6 · 247 means 6 times 200, 6 times 40
and 6 times 7. Write each on its own line: 1'200, 240, 42. Add them: 1'482. Each part of 247 must be
multiplied by 6, not just the first."

**C. Speak in units (for `num.mul.place`).** "40 is 4 tens. 30 is 3 tens. Tens times tens are hundreds:
3 · 4 = 12, so 12 hundreds, 1'200. 50 · 40: 5 · 4 = 20, so 20 hundreds, 2'000. The zero of 20 belongs to
the answer too."

**D. Make it easier.** "6 · 198: 198 is almost 200. 6 · 200 = 1'200. We took 6 times 2 too many, so take
12 away: 1'188." And: "25 · 16: halve 16 and double 25: 50 · 8, again: 100 · 4 = 400."

## 9. Vocabulary

| EN | DE | FR | IT | RM *(check all)* |
|---|---|---|---|---|
| semi-written multiplication | halbschriftliches Multiplizieren | multiplication en ligne, calcul réfléchi *(check)* | moltiplicazione semiscritta *(check)* | multiplicaziun mez en scrit |
| partial product | Teilprodukt | produit partiel | prodotto parziale | product parzial |
| split a factor | einen Faktor zerlegen | décomposer un facteur | scomporre un fattore | decumponer in factur |
| multiplication grid | Malkreuz | tableau de multiplication (en croix) *(check)* | tabella della moltiplicazione, griglia *(check)* | crusch da multiplitgar *(check)* |
| rectangle (area) model | Rechteckmodell, Flächenmodell | modèle de l'aire *(check)* | modello dell'area *(check)* | model da rectangul |
| tens, hundreds, thousands | Zehner, Hunderter, Tausender | dizaines, centaines, milliers | decine, centinaia, migliaia | dieschinas, tschientainas, millieras |
| tens table | Zehnereinmaleins | livret des dizaines *(check)* | tabellina delle decine *(check)* | tabella dals diesch |
| auxiliary task, compensation | Hilfsaufgabe | calcul auxiliaire *(check)* | calcolo ausiliario *(check)* | quint d'agid |
| double and halve | verdoppeln und halbieren | doubler et diviser par deux | raddoppiare e dimezzare | dublar e mesar |
| estimate | Überschlag | estimation | stima | stima |
| factor, product | Faktor, Produkt | facteur, produit | fattore, prodotto | factur, product |

## 10. Open questions and sources

- **LP21.** Whether MA.1.A.3.e means four-digit factors or four significant digits in the product needs
  the original text *(check)*.
- **Graph.** `num.mul2.semi` at 5.2: is 23 · 45 a year-4 or year-5 task in Swiss textbooks? LP21's
  "up to four digits" by the end of year 4 suggests 4.8 *(check)*. `num.mul1.semi` with four-digit
  factors needs numbers to 10'000; suggest adding `num.place1e6` (4.1) as a prerequisite of
  `num.mul1.semi`, or keeping its levels 1–3 below 10'000 (as proposed here).
- Is the Malkreuz drawn with the row parts left and the column parts on top in all Swiss textbooks?
  Which order of cells do they add (rows first)? *(check)*
- `num.mul.place.zero-missing` is also produced by `num.mul2.semi` items; the validator accepts a tag of
  another skill (checked in phase 4: it attributes tags to the longest matching skill prefix).
- Romansh terms and the marked French and Italian terms need a native speaker. The French and Italian
  name of the Malkreuz is "tableau en croix" and "tabella a croce" in the app *(check)*.
- Phase 4 build (2026-12-05), where the generators differ from the text above:
  - `num.mul.place`: levels 1–3 have no hidden zero; level 4 draws a third of its items with one (2 · 5,
    4 · 5, 5 · 6, 5 · 8), level 5 too, and two thirds of level 5 are missing-factor items. Level 1 puts
    the one-digit factor first in two thirds of the items. One digit times tens (7 · 30) stays with
    `num.mul.tens`. The explanation speaks in units when one factor has one digit (7 times 3 hundreds
    are 21 hundreds); when both have zeros it multiplies the digits, then the units (10 · 100 = 1000),
    because "ten-thousands" is not a usable word at this age. Missing-factor items look for the fact
    that fits ("4 · 7 = 28 fits 2800"), then scale it.
  - `num.mul1.semi`: d is 3–9 at all levels. "Carrying in the sum" means a carry when the partial
    products are added in columns, so 6 · 247 (1200 + 240 + 42) is a level 2 item and 8 · 365 a level 3
    item. A quarter of levels 2 and 3 ask for the missing tens line. Level 4 is a third compensation
    (n = 198–899, 1–2 below a full hundred), a third a zero digit (3 or 4 digits), a third four digits.
    The estimate rounds two-digit numbers to tens and larger ones to the first of one significant
    digit, a half step (250) or two significant digits that is within 12 %.
  - `num.mul2.semi`: level 1 is half "two-digit times full ten" (either order) and half small pairs
    (11–19 times a two-digit number, product up to 999). Level 3 is a third compensation (one factor
    18–89 and 1–2 below a full ten), a third doubling and halving (15, 25, 35, 45 or 50 with an even
    factor whose chain ends in a full ten times one digit or 100 times a number), a third two-digit
    times three-digit without zero digits (product up to 99'999). Compensation and doubling items keep
    the Malkreuz bug tags, since a student may still use the Malkreuz.
  - Lessons: one for `num.mul.place` (hundred flats, hidden zero), one for `num.mul1.semi` (lines and
    6 · 198), two for the key skill `num.mul2.semi` (rectangle and Malkreuz; compensation and doubling).
  - Uses cards: the Schulreise, the Bäcker, the Plattenlegerin (with the rectangle 15 by 24), the
    Gärtner (16 · 25 by halving and doubling) and the Detailhandelsfachfrau. The football shirts card
    is left out until the price is checked.
- Sources read on 2026-12-04: the project's LP21 MA.1 map (zh.lehrplan.ch: MA.1.A.3.e, A.4.e, A.4.f,
  C.1.e, C.2.f as paraphrased in section 2); K. Hess (2023), Beilage 2 (PH Zug), on the times table and
  tens table as key competences by year 4. Otherwise written from general knowledge of mathematics
  teaching. Not yet reviewed by a teacher.

## 11. Where it is used

| Years | Who | Situation | Numbers | Source |
|---|---|---|---|---|
| 4–5 | Everyday: a school class | The teacher and class work out the cost of the Schulreise for everyone | 23 pupils · Fr. 45 = Fr. 1'035 | common knowledge |
| 4–6 | Everyday: a football club | The juniors order new shirts | 18 shirts · Fr. 35 = Fr. 630 | common knowledge *(check typical price)* |
| 5–7 | Bäcker-Konditor-Confiseur EFZ | He plans the trays for the morning: 12 trays of 24 Gipfeli | 12 · 24 = 288 Gipfeli | common knowledge |
| 5–7 | Plattenlegerin EFZ | She counts the tiles for a bathroom wall: 15 tiles across, 24 rows high | 15 · 24 = 360 tiles, plus some reserve for cuts | common knowledge *(check usual reserve)* |
| 5–7 | Gärtner EFZ | He plants a bed with 16 rows of 25 seedlings | 16 · 25 = 400 plants | common knowledge |
| 6–8 | Detailhandelsfachfrau EFZ | She checks a delivery: 36 cartons of 6 bottles | 36 · 6 = 216 bottles | common knowledge |
