---
topic: qty.money
title: Money
title_de: Geld
area: MA.3
years: [1, 3]
lp21: [MA.3.A.1, MA.3.C.1]
skills: [qty.money.count20, qty.money.count100, qty.money.change, qty.money.convert]
status: draft
---

## 1. The mathematics

Swiss money has two units: the Franken (Fr.) and the Rappen (Rp.), with 1 Fr. = 100 Rp.

- **Coins (Münzen):** 5, 10, 20 Rp.; ½ Fr. (= 50 Rp., stamped "½"); 1, 2, 5 Fr. The 1 and 2 Rp. coins
  are gone, so cash amounts end in 0 or 5 Rappen (rounding to 5 Rp. is a `dec.round` matter, not here).
- **Notes (Noten):** 10, 20, 50, 100, 200, 1000 Fr. There is no 500 Fr. note.
- **Counting money** is adding values, not counting objects: a 5 Fr. coin is worth five 1 Fr. coins.
  The efficient way is to start with the largest value and count on (20, 30, 35, 37, 38 Fr.).
- **Change (Rückgeld)** is the difference between the amount paid and the price. Swiss shop practice
  counts it up from the price (Ergänzen): price 3.40 Fr., paid 10 Fr.: 3.40 + 0.60 = 4, + 6 = 10, so the
  change is 6.60 Fr. Counting up and subtracting give the same number because subtraction is the
  missing addend.
- **Decimal notation.** 3.50 Fr. means 3 Fr. and 50 Rp. = 350 Rp. The two digits after the point are
  always the Rappen, so 3.05 Fr. is 3 Fr. 5 Rp. and never 3 Fr. 50 Rp. Money is the first place where
  children meet a decimal point, long before decimals (`dec.place-value`, year 5); here it is read as a
  separator of two units, not as tenths and hundredths.

**Convention: "3.50 Fr."** The app writes the amount first and the unit after it (3.50 Fr., 80 Rp.,
5 Fr.), in every skill. Reasons: (1) it is the order in which the amount is spoken ("drei Franken
fünfzig", "trois francs cinquante"); (2) it is the same order as every other quantity in the app
(3.5 m, 80 Rp.), so the unit label always stands after the answer box; (3) it works unchanged for
whole francs in year 1 ("5 Fr."), where "Fr. 5.—" would be a foreign form. "Fr. 3.50" and "CHF 3.50"
are common on invoices and price tags; children should recognise them in pictures, and CHF is taught in
cycle 3 with other currencies (not in this topic). *(check: docs/curriculum-notes.md section 5 lists
"Fr. 3.50" for de-CH; one of the two must change. fr-CH and it-CH show 3,50 fr. with a decimal comma,
although Romandie price tags use a point — check with a teacher there.)*

## 2. Place in the curriculum

- **Before:** counting and adding to 20 (`num.add20.nocross` for `count20`); adding and subtracting to
  100 with crossing (`num.add100.cross`, `num.sub100.cross`); numbers to 1000 (`num.place1000`) for
  converting to Rappen.
- **After:** decimals (`dec.place-value`, `dec.addsub`) reuse money as their first model; rounding to 5 Rp.
  (`dec.round`); unit conversion in general (`qty.length.units` uses the same "1 unit = 100 smaller
  units" pattern); rule of three with prices (`qty.prop.rule3`); percent and discounts (`pct.calc`).
- **School years:** count20 in year 1 (1.5), count100 in year 2 (2.4), change at the end of year 2 (2.8),
  convert in year 3 (3.4). Cycle 1 per curriculum-notes: Fr. and Rp. with coins and notes, to 20 Fr.,
  then to 100 Fr.
- **Tier:** all basic. Change from 100 Fr. or more and three-item shopping lists are top levels.

## 3. How understanding develops

1. Franken coins only (1, 2, 5 Fr.), up to 10 Fr.; sort and count like values.
2. Franken coins and 10, 20 Fr. notes, up to 20 Fr.; start with the largest.
3. Amounts to 100 Fr. in whole francs with notes up to 50 Fr.
4. Rappen coins alone (5 to 50 Rp.), up to 1 Fr.; then francs and rappen together ("3 Fr. 40 Rp.").
5. Change in whole francs (from 10, 20, 50 Fr.); then change with rappen from a whole franc amount.
6. Decimal notation: 3.40 Fr. = 3 Fr. 40 Rp. = 340 Rp., and back; then 3.05 Fr., 0.80 Fr.
7. Totals of two or three prices, change from 50 or 100 Fr. (top level of `change`).

**Planned item families** (answer kind in brackets; the unit stands after the box):

- `count20`: (1) coins only, sum to 10 Fr., 2–4 coins [number, "Fr."]; (2) coins and notes to 20 Fr.,
  up to 6 pieces [number]; (3) "which purse holds more?" two `money` scenes [choice]; (4) "lay 13 Fr.":
  pick the pieces [choice of 3 pictured sets until a widget-state answer exists].
- `count100`: (1) whole francs to 100 Fr. with notes [number, "Fr."]; (2) rappen coins to 1 Fr.
  [number, "Rp."]; (3) francs and rappen: "3 Fr. □ Rp." where francs are pictured once and given
  [number, "Rp."]; (4) what is missing to 1 Fr. or to 10 Fr. [number].
- `change`: (1) paid 10/20 Fr., whole-franc price [number, "Fr."]; (2) paid with a round note, price with
  rappen, answer in decimal form [number, places 2, "Fr."]; (3) word problem with two items and one
  note; (4) top: paid 50 or 100 Fr., three items.
- `convert`: (1) Fr. → Rp. (4.50 Fr. = □ Rp.) [number]; (2) Rp. → Fr. (350 Rp. = □ Fr.) [number,
  places 2]; (3) with a zero (3.05 Fr., 905 Rp., 0.80 Fr.); (4) which is the same amount as 308 Rp.:
  3.08 Fr., 3.80 Fr. or 30.8 Fr.? [choice].

Mixed amounts like "3 Fr. 45 Rp." cannot be answered in one box: no multi-box answer kind exists
(docs/specs/answers.md). Ask for Rappen only, or give the francs and ask for the rappen part.

## 4. Models and representations

| Model | Scene | Shows well | Breaks down |
|---|---|---|---|
| Coins and notes, drawn to scale and by value | `money` (values in rappen) | Real recognition; value vs number of pieces | Above about 12 pieces it is a counting exercise, not money |
| Coins sorted into rows by value | `money` grouped | Counting on from the largest | Hides the "pick the largest first" step |
| Number line in francs | `number-line` | Change as a jump from price to paid amount | Rappen need a second scale |
| Place-value table Fr. / Rp. | `table` (headers Fr., 10 Rp., 1 Rp.) | 3.05 Fr.: why the zero is needed | `place-value-table` cannot label columns with units *(check)* |
| Receipt (Kassenzettel) | `table` | Totals of several prices, real layout | Text-heavy for year 2 |

Years 1–2: always the `money` scene; set `conceal: true` when the question is the total.

## 5. Strategies and procedures

- **Count from the largest:** sort, then count on (20, 25, 27, 28). Teach first.
- **Bundle:** two 50 Rp. make 1 Fr.; five 20 Rp. make 1 Fr.
- **Change by counting up (Ergänzen):** to the next franc, to the next 10 Fr., to the paid amount.
  This is how cashiers do it and avoids borrowing. Teach first; subtraction is the second way.
- **Convert:** 1 Fr. = 100 Rp.; francs times 100, plus the rappen. Back: the last two digits are the
  rappen.

## 6. Typical mistakes

| Tag | Example | Thinking behind it | What helps |
|---|---|---|---|
| `qty.money.count20.pieces-counted` | 5 Fr. + 2 Fr. + 1 Fr. → 3 | Counts the pieces, not their value | "How much can you buy?"; swap a 2 Fr. for two 1 Fr. |
| `qty.money.count20.note-as-one` | 10 Fr. note + 2 Fr. → 3 | A note looks like one thing, so it counts 1 | Number on the note; "a 10 Fr. note buys what ten 1 Fr. coins buy" |
| `qty.money.count100.rappen-as-francs` | 2 Fr. + 50 Rp. → 52 Fr. | Adds the numbers printed on the coins | Two rows: francs, rappen; say the unit with every number |
| `qty.money.count100.half-franc-as-one` | ½ Fr. + 1 Fr. → 2 Fr. | Reads the half-franc as a whole coin | Compare it with two 20 Rp. and a 10 Rp. |
| `qty.money.change.rappen-kept` | paid 10 Fr., price 3.40 → 7.40 Fr. | Subtracts francs, copies the price's rappen | Count up: 3.40 → 4 → 10 |
| `qty.money.change.borrow-forgotten` | paid 10 Fr., price 3.40 → 7.60 Fr. | 100 − 40 = 60 Rp., but no franc was exchanged | Exchange one franc first: 10 Fr. = 9 Fr. 100 Rp. |
| `qty.money.change.price-added` | paid 20 Fr., price 7 Fr. → 27 Fr. | Sees two amounts and adds | "Do you get more back than you paid?" |
| `qty.money.convert.factor-ten` | 4 Fr. = 40 Rp. | Uses the ten from tens and ones | Ten 10 Rp. coins make 1 Fr.; there are 100 Rp. |
| `qty.money.convert.zero-dropped` | 3.05 Fr. = 35 Rp. | Reads the digits without the empty place | Fr. / Rp. table with two rappen columns |
| `qty.money.convert.rappen-one-place` | 305 Rp. = 3.5 Fr. | Writes 5 Rp. as one digit after the point | "Two digits after the point are always rappen" |

Rules (P paid, p price, both in rappen; F, R the francs and rappen of an amount):

- `pieces-counted`: the number of pieces in the scene. Drop it when it equals the value.
- `note-as-one`: value with each note counted as 1 Fr. Only when a note is shown.
- `rappen-as-francs`: F + R, in francs (2 Fr. 50 Rp. → 52). Only when R > 0.
- `half-franc-as-one`: value + 50 Rp. per ½ Fr. coin.
- `rappen-kept`: (F(P) − F(p)) Fr. + R(p) Rp. Only when P is whole francs and R(p) > 0.
- `borrow-forgotten`: (F(P) − F(p)) Fr. + (100 − R(p)) Rp. Same condition.
- `price-added`: P + p.
- `factor-ten`: Fr. → Rp.: F · 10 + R. Rp. → Fr.: amount : 10, when that is a whole number.
- `zero-dropped`: Fr. → Rp.: F followed by the digit of R when R < 10 (3.05 → 35).
- `rappen-one-place`: Rp. → Fr.: F + R/10 when R < 10 (305 → 3.5). The value differs from 3.05, so
  the bug matches before the `places` form check could apply.

## 7. Good problems

- **Values.** Real coins and notes only; no 1 or 2 Rp.; amounts in rappen are multiples of 5.
- **Prices.** Realistic Swiss prices: Gipfeli 1.20 Fr., Apfel 0.60 Fr., Schoggistängeli 1.50 Fr.,
  Comic 7.90 Fr., Kinoeintritt 16 Fr., Velohelm 49 Fr., Busbillett Kind 2.40 Fr. *(check current prices)*.
  Never more than about 100 Fr. in cycle 1.
- **Satisfying results.** Change that is one coin or one note; totals that land on a round franc.
- **Surface forms.** Picture count; "lay this amount"; shop (Kiosk, Bäckerei, Flohmarkt, Schulreise
  Znüni); receipt; compare purses; missing amount to a goal (saving for a Velo).
- **Avoid.** Fractional rappen; discount and percent; CHF and foreign currency; rounding rules; prices
  ending in .99 (not Swiss practice for small items).
- **Years 1–2** (`count20`, `count100`, `change`): hints and feedback follow
  docs/authoring/young-learners.md: "Zähle zuerst die Noten." "Nimm die grösste Münze zuerst."
  Never the words Betrag, Differenz.

## 8. Ways to explain it

**A. Shop (first choice).** "You pay with a 10 Fr. note. The cashier counts: 3.40, then 60 Rp. to
make 4 Fr., then 6 Fr. to make 10 Fr. You get 6 Fr. 60 Rp. back."

**B. Exchange.** "You cannot take 40 Rp. away from a note. Change one franc into 100 Rp. first. Now you
have 9 Fr. and 100 Rp. Take away 3 Fr. and 40 Rp.: 6 Fr. and 60 Rp. are left."

**C. Two columns (convert).** "Francs on the left, rappen on the right. The rappen side always has two
digits. 3 Fr. 5 Rp. is 3.05 Fr.: the 0 holds the empty place."

## 9. Vocabulary

| EN | DE | FR | IT | RM *(check all)* |
|---|---|---|---|---|
| money | Geld | argent | denaro, soldi | daners |
| franc | Franken (Fr.) | franc (fr.) | franco (fr.) | franc (fr.) |
| rappen (centime) | Rappen (Rp.) | centime (ct.) | centesimo (ct.) | rap (rp.) |
| coin | Münze | pièce | moneta | munaida |
| banknote | Note, Banknote | billet | banconota | bancnota |
| price | Preis | prix | prezzo | pretsch |
| to pay | bezahlen | payer | pagare | pajar |
| change | Rückgeld | monnaie (rendue) | resto | daners returnads |
| to count up (to the paid amount) | ergänzen | compléter | completare | cumplettar |
| purse | Portemonnaie | porte-monnaie | portamonete | bursa |

## 10. Open questions and sources

- Convention "3.50 Fr." vs "Fr. 3.50" (curriculum-notes section 5): decide once for the whole app.
- fr-CH abbreviation of Rappen: "ct." or "c."? Romansh "rp." or "rap"? *(check)*
- LP21 codes: MA.3.A.1 (Grössen) fits counting and converting; is MA.3.C.1 right for change problems
  as Sachaufgaben? *(check on lehrplan21.ch)*
- Is `qty.money.change` at 2.8 right, or is change with rappen a year-3 matter? Items with rappen are
  planned as level 2 so that level 1 stays in whole francs.
- Coin and note series from general knowledge (SNB 9th series notes, 2016–2019). Prices are estimates.
- Not yet reviewed by a teacher.
- Build (2026-12-05): money is written "Fr. 3.50" / "Fr. 8.–" in the app (the build's convention;
  section 1 still argues for "3.50 Fr.", decide once). The `compound` answer kind now exists, so
  `count100` asks "3 Fr. 45 Rp." with two boxes (levels 4–5); `rappen-as-francs` is matched as
  "F + R Fr. 0 Rp.". `count20` choices with pictured sets show three `money` scenes with the options
  "the first / second / third". `change` level 1 (whole francs, paid 10 or 20 Fr.) has only 28
  possible items.

## 11. Where it is used

| Years | Who | Situation | Numbers | Source |
|---|---|---|---|---|
| 1–2 | Everyday: a child at the Kiosk | Buys a Gipfeli and pays with a 2 Fr. coin | 2 Fr. − 1.20 Fr. = 0.80 Fr. back | common knowledge |
| 2–3 | Everyday: a pupil at the school Flohmarkt | Sells toys and gives change from a 10 Fr. note | 10 − 3.50 = 6.50 Fr. | common knowledge |
| 2–3 | Everyday: a child saving pocket money (Sackgeld) | 5 Fr. a week for a 49 Fr. Velohelm | 10 weeks give 50 Fr. | common knowledge |
| 2–3 | Trade: Detailhandelsfachmann EFZ | Counts change up from the price at the till | price 17.35 Fr., paid 50 Fr. → 32.65 Fr. | common knowledge |
| 3 | Trade: Detailhandelsassistentin EBA | Counts the till at closing: rolls of 5 Fr. coins and stacks of notes | 4 rolls of 25 × 5 Fr. = 500 Fr. | common knowledge *(check roll sizes)* |
| 3 | Trade: Bäckerin-Konditorin EFZ in a village bakery | Adds a customer's order without a scanner | 2 × 1.20 + 4.80 = 7.20 Fr. | common knowledge |
