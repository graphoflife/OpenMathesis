---
topic: num.round-estimate
title: Rounding and estimating
title_de: Runden und Überschlagen
area: MA.1
years: [3, 5]
lp21: [MA.1.A.1.g, MA.1.A.2.g, MA.1.A.2.h, MA.1.A.4.f, MA.1.A.4.g, MA.1.B.2.f]
skills: [num.round, num.round.large, num.estimate, dec.round]
status: draft
---

## 1. The mathematics

**Rounding (runden)** replaces a number by the nearest multiple of a place value: of 10, 100, 1000 … or of
0.1, 0.01. The task names the place (Rundungsstelle): "Runde 368 auf Hunderter."

- **Two neighbours.** 368 lies between the neighbouring hundreds 300 and 400 (Nachbarhunderter). Halfway is
  350. 368 is past the middle, so 400 is nearer: 368 ≈ 400. The sign ≈ (ungefähr gleich) says that the
  rounded number is close, not equal.
- **The deciding digit.** Only the digit just right of the rounding place decides which half the number is
  in: 0–4 round down (abrunden), 5–9 round up (aufrunden); everything right of the rounding place becomes
  0. 349 rounds to 300 although "49 is almost 50": 349 is below the middle 350. A number exactly in the
  middle (350) is equally far from both; the school rule rounds it up (kaufmännisches Runden), a
  convention, not something one can see.
- **Carrying.** Rounding up can change digits further left: 396 ≈ 400 (tens), 961 ≈ 1000 (hundreds).
- **Never round twice (Kettenrunden).** 349 → 350 → 400 is wrong; always start from the original number.
- **Large numbers (`num.round.large`).** Same rule at thousands, ten thousands, hundred thousands:
  347'812 ≈ 348'000 (T) ≈ 350'000 (ZT) ≈ 300'000 (HT).
- **Decimals (`dec.round`).** Round to wholes, tenths or hundredths: 3.47 ≈ 3.5 (tenths) ≈ 3 (wholes).
  Digits right of the rounding place are dropped, not replaced by zeros. A zero at the rounding place
  stays, because it shows the precision: 2.97 ≈ 3.0 (tenths), 4.996 ≈ 5.00 (hundredths).
- **Rounding by the situation.** "How many buses of 50 seats for 130 people?" is always up (3); "How many
  tickets at Fr. 4.– for Fr. 15.–?" is always down (3). Cash in Switzerland is rounded to 5 Rappen, the
  smallest coin: Fr. 12.43 ≈ Fr. 12.45, Fr. 12.42 ≈ Fr. 12.40. These are top-level variations.

**Estimating (überschlagen)** means replacing the numbers by nearby round numbers that are easy to
compute with, then calculating exactly with them. The result is an estimate (Überschlag). It predicts the
size of a result, checks a written or calculator result, and answers questions like "Is Fr. 20.– enough?".

- **Sums and differences:** 368 + 275 ≈ 400 + 300 = 700 (coarse) or 370 + 280 = 650 (finer); exact 643.
  Round all numbers to the same place, the leading place of the smaller number: 2'468 + 375 ≈ 2'500 + 400
  = 2'900 (exact 2'843); rounding 2'468 to 2'000 would lose too much.
- **Products:** round each factor to one non-zero digit: 38 · 47 ≈ 40 · 50 = 2000 (exact 1786). Count the
  zeros: 40 · 50 = 4 · 5 · 10 · 10.
- **Quotients:** choose a nearby dividend that the divisor divides easily (passende Zahl):
  4'832 : 6 ≈ 4'800 : 6 = 800 (exact 805 R 2). Rounding to 5'000 : 6 makes the division hard.
- **Number of digits (B.2.f):** 386 · 7 ≈ 400 · 7 = 2'800, so the product has four digits.
- **Decimals (A.2.h):** 3.45 + 2.7 ≈ 3 + 3 = 6; Fr. 4.90 + Fr. 2.35 + Fr. 7.80 ≈ 5 + 2 + 8 = Fr. 15.–.
- **There is no single right estimate.** A good estimate is round (easy to compute) and close. Section 7
  gives the rule that decides which answers count as right.

## 2. Place in the curriculum

- **Before:** place value and ordering to 1000 (`num.place1000`, `num.order1000`): "Between which
  hundreds is 368?"; mental arithmetic with round numbers (`num.addsub1000.mental`, `num.addsub.large`,
  `num.mul.tens`, `num.div.place`); for decimals `dec.place-value`.
- **Inside the topic:** `num.round` (tens and hundreds, numbers to 1000) → `num.round.large` (thousands to
  hundred thousands) → `num.estimate` (four operations, whole numbers) → `dec.round`, whose top level
  estimates decimal sums and differences. The mental-arithmetic skills above are the sub-steps of worked
  solutions.
- **After:** written methods and the semi-written ones (estimate first, check after); multiplying and
  dividing decimals (where does the point go? B.2.h); estimating percentages (A.2.h, `pct.*`); sensible
  rounding of results in cycle 3 (A.4.i); `root.estimate`; scientific notation.
- **LP21:** MA.1.A.4.f (round to 10, 100, 1000), A.4.g (round decimals), A.2.g (estimate whole-number
  results of the four operations), A.2.h (estimate decimal sums and differences), B.2.f (check by
  estimating; number of digits), A.1.g (the words and the sign ≈).
- **School year:** `num.round` 3, `num.round.large` 4, `num.estimate` 4–5, `dec.round` 5–6 *(check)*.
- **Tier:** basic. Rounding by the situation, rounding to 5 Rappen and numbers above one million are
  extended levels.

## 3. How understanding develops

1. Neighbours on the number line: between which tens or hundreds, and which is nearer?
2. Round to tens (the ones decide), then hundreds; special cases: digit 5, carrying across 9, numbers
   already round, the inverse question ("Which numbers round to 400?").
3. Long numbers: find the place in a number with separators; carry into a new place.
4. Estimate sums and differences, then products, then quotients; count digits; judge results.
5. Decimals: round to wholes, tenths, hundredths; keep the zero (3.0); estimate decimal sums.

Levels per skill:
- `num.round`: (1) two-digit numbers to tens, with the number line; (2) three-digit numbers to tens;
  (3) three-digit numbers to hundreds; (4) mixed places, deciding digit 5, carries (396 → 400, 961 → 1000),
  the inverse question (smallest and largest number that rounds to 400).
- `num.round.large`: (1) four- and five-digit numbers to thousands; (2) six-digit numbers to ten and
  hundred thousands; (3) carries into a new place (999'600), one number rounded to three places, the
  inverse question; (4) numbers above one million to millions (extended, needs `num.place1e9`).
- `num.estimate`: (1) prescribed rounding ("Round both to hundreds, then add"): one exact answer;
  (2) free estimate of sums and differences of three- and four-digit numbers; (3) products (one-digit
  times up to three-digit, two-digit times two-digit); (4) quotients with a fitting dividend, number of
  digits; (5) judging: which of three results can be right, is Fr. 50.– enough (choice).
- `dec.round`: (1) to whole numbers; (2) to tenths; (3) to hundredths, money to 5 Rp. (extended);
  (4) carries and the kept zero (2.97 → 3.0, 9.96 → 10.0); (5) estimate decimal sums and differences.

**As built (phase 4).** Free estimates are not asked (no answer kind accepts a band, section 10; decision
log: estimates as choices or prescribed roundings). `num.estimate` levels: (1) sums and differences of
three-digit numbers, rounding place prescribed (tens or hundreds); (2) four-digit sums and differences,
rounded to the leading place of the smaller number, which the prompt names, or judged as a choice;
(3) products: prescribed rounding (each factor to its leading place), number of digits, or judging;
(4) quotients by a one-digit divisor: choose the fitting dividend (three options), number of digits, or
judging; (5) judging and number of digits across the operations, with two-digit divisors. Judge items
offer e, e : 10, e · 10 and one number with a wrong leading digit. `dec.round` has six levels: whole
numbers, tenths, hundredths, carries and the kept zero, estimating (two decimals, or three prices in a
shopping list, sometimes judged as a choice), and cash to 5 Rappen as an extended sixth level.
`num.round.large` level 3 also asks one number to be rounded and the result picked from the three places
(347'812 → 348'000, 350'000, 300'000).

## 4. Models and representations

| Model | Scene | Shows well | Breaks down |
|---|---|---|---|
| Number line cut out between the two neighbours, middle marked | `number-line` (min 300, max 400, tick 10, marks at 368 and 350) | Which neighbour is nearer; why 349 goes down; with two marks, how close an estimate is to the exact result | The rule "5 goes up" is not visible; for long numbers only a section can be shown |
| Number line between two decimals | `number-line` (min 3.4, max 3.5, tick 0.01) | 3.47 is nearer 3.5 | Hundredths need a zoom |
| Place-value table with the rounding place marked | `place-value-table` | Which digit decides; which digits become 0; long numbers by columns | Invites the digit rule without a sense of size. A highlight for one column would help *(scene option, check)* |
| Coins and notes | `coins` (planned) | Shopping estimates, rounding to 5 Rp. | Not a rounding picture by itself |

No new scene is needed. A "rounding hill" (numbers roll to the nearer valley) appears in some materials;
it is a lesson picture, not a scene *(check whether Swiss textbooks use it)*.

## 5. Strategies and procedures

- **Rounding, number line first:** name both neighbours and the middle, then decide. Always works.
- **Rounding, digit rule:** mark the rounding place, look only at the next digit, 0–4 keep, 5–9 add one
  (carrying if needed); set the rest to 0 or, for decimals, drop it. Taught after the number line. Check:
  the result must be one of the two neighbours.
- **Estimating:** sums and differences, all numbers to the leading place of the smaller one (one place
  finer if needed); products, one non-zero digit per factor, then attach the zeros (extended: one factor
  up, one down, 45 · 35 ≈ 50 · 30); quotients, the divisor to one digit and a dividend it divides (4'800
  for 4'832 : 6). Then compute, compare, and compute again if far apart.

**Worked solution for `num.estimate`** (368 + 275): (1) round to hundreds: 368 ≈ 400, 275 ≈ 300 —
`sub` → `num.round`; (2) 400 + 300 = 700 — `uses` `num.addsub1000.mental`; (3) "The result is about 700.
Closer: 370 + 280 = 650." **Hints:** "Make both numbers round, so you can add them in your head." →
"368 is about 400. What is 275 about?" → "Now add 400 + 300."

## 6. Typical mistakes

Data: n the number, p the rounding place (10, 100 … or 0.1, 0.01), d the digit right of the rounding
place, e the exact result of an estimate item, E the standard estimate (section 7).

| Tag | Example | Rule for `bugs` | Thinking behind it | What helps |
|---|---|---|---|---|
| `num.round.down-at-5` | 345 → 340 (tens) | When d = 5: round down. Inverse items: smallest number that rounds to m is m − p/2 + 1 (351 for 400); largest is m + p/2 (450) | "5 is still small"; the middle seems to belong below | The middle 345 is as far from 340 as from 350; the rule sends it up |
| `num.round.truncate` | 368 → 300 (hundreds) | When d ≥ 6: cut off, floor(n / p) · p | "Rounding means dropping digits" | Number line: 368 is nearer 400 |
| `num.round.chain` | 349 → 400 (hundreds) | Round to 10, then the result to 100, up to p; only when this differs from the correct value | Rounds the rounded number again | Always round from the original number; only one digit decides |
| `num.round.wrong-place` | 368 → 370 (hundreds asked) | Round to the other of the two places tens and hundreds | Mixes up Zehner and Hunderter, or the rounding place with the deciding digit | Mark the rounding place first, then the digit to its right |
| `num.round.large.place-misread` | 347'812 to ten thousands → 348'000 or 300'000 | Round to the place one step finer and one step coarser than p (two bugs) | Miscounts the places in a long number | Read in groups: 347 thousand 812; table with T, ZT, HT |
| `num.round.large.zero-lost` | 347'812 to thousands → 34'800 | The correct result divided by 10 | Writes the leading digits right but one zero too few *(check frequency)* | Size check: 347'812 is about three hundred thousand; count the places |
| `num.estimate.zeros-miscounted` | 38 · 47 ≈ 40 · 50 = 200 or 20'000 | E : 10 and E · 10 (products and quotients only) | Multiplies the digits, then attaches the zeros wrongly | 40 · 50 = 4 · 5 · 10 · 10: two zeros |
| `num.estimate.truncated` | 368 + 275 ≈ 300 + 200 = 500 | Cut every number to its leading place, then compute; only if outside the accepted band | Uses the front digits only | "Is 368 nearer 300 or 400?" |
| `dec.round.truncate` | 3.47 → 3.4 (tenths) | When d ≥ 6: drop the digits after the rounding place | "Rounding = removing the extra decimals" | Number line between 3.4 and 3.5 |
| `dec.round.tens-tenths` | 34.67 to tenths → 30 | Round to 10 when 0.1 is asked, to 100 when 0.01 is asked; only for n ≥ 10 | Zehner/Zehntel and Hunderter/Hundertstel sound alike | Place-value table on both sides of the point |
| `dec.round.nine-to-ten` | 4.96 to tenths → 4.10 | Digit at the rounding place is 9 and d ≥ 5: keep the digits left of it and write "10" there; value L + p, L = n cut off left of the rounding place (4.1) | Adds 1 to the 9 without carrying *(check frequency)* | 10 tenths are 1 whole: 4.96 ≈ 5.0 |

As built: `num.round.wrong-place` only for numbers from 100 (a two-digit number has no hundreds to
round to); `dec.round.nine-to-ten` only when tenths or hundredths are kept; for cash to 5 Rappen,
`dec.round.truncate` is the lower 5-Rappen amount when the right answer is the upper one (62.48 → 62.45);
on estimate items `dec.round.truncate` cuts every term to a whole number. `num.estimate.truncated` is used
on prescribed roundings only (there is no band), `num.estimate.zeros-miscounted` also on the
number-of-digits items (one digit too few or too many).

Rules for the generator: compute bugs from the data; drop a bug that is 0 or equal to the correct answer
or to an earlier bug in this table. `dec.round` generators also produce `num.round.down-at-5` and `num.round.chain`
(3.449 → 3.5 to tenths); `num.round.large` generators also produce `num.round.down-at-5` and
`num.round.truncate`. Level 4 of `num.round` must contain numbers where chain rounding differs (345–349
to hundreds). Not mistakes of this kind: 3 for 3.0 when tenths were asked (`wrongForm`, *(check)*); the
exact result or an estimate that is close but not round (section 7, `wrongForm`).

## 7. Good problems

- **`num.round` numbers.** Level 1: 11–99 without multiples of 10. Levels 2–3: 101–999. About one item in
  five has d = 5 from level 2 on, so `down-at-5` can show. Level 4: carries (96, 396, 961, 995), already
  round numbers (370 to tens), inverse items (answer 350 or 449).
- **`num.round.large` numbers.** 1'000–999'999; the toolkit writes the separators (de-CH 347'812).
  Real sizes: mountain heights (Säntis 2'502 m, Dufourspitze 4'634 m), town populations, distances in m.
- **Acceptance rule for free estimates (`num.estimate`, `dec.round` level 5).** e ≥ 100 (decimals: e ≥ 1).
  S is the set of results when each number is rounded to its standard place (sums and differences: the
  leading place of the smaller number; products: each factor to one non-zero digit; quotients: the
  divisor to one non-zero digit and the dividend to the nearest multiple of that with at most two
  non-zero digits) or one place finer (sums, differences, products; only where that is not the number
  itself). E is the result with all standard places.
  u = 10^(k − 2) for an e with k digits before the point (u = 1 for decimal items).
  tol = max(largest |s − e| over S, u, e / 10). An answer x is **right** when x is in S, or x is a
  multiple of u and |x − e| ≤ tol; **`wrongForm`** when |x − e| ≤ tol otherwise (the exact result or a
  too-fine estimate: "Good, but an estimate uses round numbers"); otherwise wrong.
  Examples: 368 + 275 (e = 643, S = {700, 680, 670, 650}, u = 10, tol ≈ 64): 580 … 700 in steps of 10 are
  right, 643 is `wrongForm`, 500 is wrong. 38 · 47 (e = 1786, S = {2000}, u = 100, tol = 214): 1600 … 2000.
  4'832 : 6 (e ≈ 805, u = 10, tol ≈ 81): 730 … 880.
- **Build the data.** Choose numbers whose leading digits are not all 1 or 9; check that both bugs fall
  outside the band (else drop that bug); for quotients choose a dividend near, but not on, a multiple of
  the divisor.
- **Choice items.** "Which result can be right? 38 · 47 = 1786, 178, 17'860, 2786": options e, e : 10,
  e · 10, and one with a wrong leading digit at least 30 % away from e. Only one option is near E.
- **Avoid.** Numbers that are already round (300 + 200); tiny numbers; showing the exact result first;
  estimates exact by chance (402 + 298); any time limit: estimating is about judgement, never speed.
- **Surface forms.** Bare ("Runde 368 auf Hunderter"); number line (which neighbour?); inverse; estimate
  first, then compute; which result can be right; is the money enough; find the mistake ("Mia rounded 345
  to 340. What happened?", name from the pool); word problems.
- **Contexts.** Shopping and Fr. 20.–; Klassenlager budget (23 children at Fr. 185.–); km on a family
  trip; mountain heights; visitors at a Schwingfest; price tags rounded to 5 Rp. No races or rankings.
- **Notation.** ≈ in all five locales; separators and the decimal comma (fr-CH, it-CH) from the locale
  toolkit; accept 3.0 and 3,0. Answers to "round to tenths" use `places: 1`.

## 8. Ways to explain it

**A. Number line (first choice).** "368 lies between 300 and 400. Halfway is 350. 368 is past the middle,
so it is nearer to 400. Rounded to hundreds, 368 is about 400."

**B. The deciding digit.** "Find the hundreds digit: 3. Look only at the next digit to the right: 6. Five or
more: go up to 400. Four or less: stay at 300. All digits after the hundreds become 0."

**C. Estimate as a safety check.** "Before you calculate, ask: about how much? 368 + 275 is about
400 + 300 = 700, closer 370 + 280 = 650. If you get 533, something went wrong. Look again."

**D. Money in the head.** "Fr. 4.90 is almost 5 francs, Fr. 2.35 about 2, Fr. 7.80 about 8. Together
about Fr. 15.–, so the 20-franc note is enough."

## 9. Vocabulary

| EN | DE | FR | IT | RM *(check all)* |
|---|---|---|---|---|
| to round | runden | arrondir | arrotondare | arrundar |
| to round up / down | aufrunden / abrunden | arrondir au-dessus / au-dessous *(check)* | arrotondare per eccesso / per difetto | arrundar ensi / engiu |
| rounding place | Rundungsstelle | rang d'arrondi *(check)* | posizione di arrotondamento *(check)* | posiziun d'arrundar |
| approximately equal (≈) | ungefähr gleich, rund | environ, à peu près égal | circa, approssimativamente uguale | circa, var |
| estimate (noun / verb) | Überschlag / überschlagen | estimation / estimer | stima / stimare | stima / stimar |
| exact result | genaues Resultat | résultat exact | risultato esatto | resultat exact |
| neighbouring ten / hundred | Nachbarzehner / Nachbarhunderter | dizaine / centaine voisine *(check)* | decina / centinaio vicino *(check)* | diesch / tschient vischin |
| thousands, ten thousands | Tausender, Zehntausender | milliers, dizaines de mille | migliaia, decine di migliaia | millieras, dieschmillieras |
| tenths, hundredths | Zehntel, Hundertstel | dixièmes, centièmes | decimi, centesimi | dieschavels, tschientavels |
| fitting (compatible) number | passende Zahl | nombre adapté *(check)* | numero adatto *(check)* | dumber adattà |
| to check | überprüfen | vérifier | verificare | verifitgar |

## 10. Open questions and sources

- **No answer kind accepts a band.** `AnswerSpec` (packages/core/src/answer.ts) has no range or estimate
  kind. The rule of section 7 needs one (for example `estimate` with e, tol and u, and `wrongForm` as
  described) before free estimates can be generated; until then only prescribed roundings and choice
  items work. Decision for core and the checker spec.
- **Graph:** `num.estimate` lists only `num.round` and `num.mul.tens`. Levels 2–4 also need adding and
  dividing round numbers and rounding four-digit numbers. Suggested prerequisites: `num.round.large`
  (4.6, it includes `num.round`), `num.addsub.large` (4.5) and `num.div.place` (4.1); year 4.8 still fits.
- **Graph:** LP21 A.2.h (estimating decimal sums and differences) has no skill. This note makes it level 5
  of `dec.round`; the alternative is a separate skill `dec.estimate` (year 6, after `dec.round` and
  `dec.addsub`).
- LP21 A.4.f also names rounding to thousands, which needs numbers beyond 1000 and so sits in
  `num.round.large`. Is year 3.6 right for `num.round`, or is rounding taught in year 4? *(check)*
- Do Swiss textbooks accept 3 for "2.97 to tenths", or only 3.0? Is rounding to 5 Rappen taught? Do they
  demand the leading place for an Überschlag, or accept any sensible round numbers? The rule of section 7
  is deliberately generous *(check with a teacher)*.
- Frequencies of `chain`, `zero-lost` and `nine-to-ten` are unverified. Romansh terms and the marked
  French and Italian terms need a native speaker.
- **Build notes (phase 4, 2026-12-05).** The section 7 acceptance rule is not built (see the first
  point); estimates are prescribed roundings, choices of results, fitting dividends or a number of
  digits. The place-value table has no column highlight, so the lesson on the deciding digit shows the
  number and its rounded value in two rows. The `coins` scene does not exist; money items have no
  picture. `dec.place-value` has no generator, so decimal rounding steps are explained in words, with
  the number line; estimate steps use `dec.round` itself as the sub-step. Fitting dividends are
  times-table products t · d · 10^m (two non-zero digits at most). The "Wozu?" cards leave out the
  population of Switzerland, the tile layer and the electrician (unverified numbers, later years).
  To check with a teacher: whether `dec.round` should keep the shopping estimates or move them to a
  `dec.estimate` skill, and whether cash to 5 Rappen is taught.
- Read on 2026-12-04: theory template; notes frac-add-sub, num-add-sub-1000, dec-add-sub; curriculum
  notes; skill graph draft; LP21 MA.1 map; scene catalog; answer.ts. Mountain heights from general
  knowledge *(check)*. Written from general knowledge of mathematics teaching, not from a specific
  textbook. Not yet reviewed by a teacher.

## 11. Where it is used

| Years | Who | Situation | Numbers | Source |
|---|---|---|---|---|
| 3–5 | Everyday: shopping | Before paying, round the prices to whole francs to see whether a 20-franc note is enough | Fr. 4.90 + 2.35 + 7.80 ≈ 5 + 2 + 8 = 15 | common knowledge |
| 4–6 | Everyday: news, geography | Numbers in the news and on maps are rounded | Switzerland about 9 million inhabitants; Säntis 2'502 m ≈ 2'500 m | BFS population figures *(check current value)*; swisstopo |
| 5–6 | Detailhandelsfachfrau EFZ / Detailhandelsfachmann EFZ | Cash totals are rounded to 5 Rappen, because there are no 1- and 2-Rappen coins any more | Fr. 12.43 → 12.45; Fr. 12.42 → 12.40 | common knowledge *(check)* |
| 5–6 | Koch EFZ / Köchin EFZ | Estimates the pasta for a Lager kitchen before ordering | 48 portions · 120 g ≈ 50 · 120 g = 6 kg (exact 5.76 kg) | common kitchen practice *(check portion size)* |
| 6–9 | Plattenlegerin EFZ / Plattenleger EFZ | Orders tiles: area plus about 10 % for cutting, boxes always rounded up | 23 m² + 2.3 m² = 25.3 m²; boxes of 1.5 m²: 16.9 → 17 boxes | common practice *(check the cutting allowance)* |
| 7–9 | Elektroinstallateurin EFZ / Elektroinstallateur EFZ | Checks by estimate whether the devices on one circuit exceed what its fuse allows | 230 V · 10 A = 2'300 W; kettle 2'000 W + toaster 900 W = 2'900 W: too much | common knowledge *(check usual fuse sizes)* |
