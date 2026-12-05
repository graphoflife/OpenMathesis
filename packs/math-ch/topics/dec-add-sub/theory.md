---
topic: dec.add-sub
title: Adding and subtracting decimals
title_de: Dezimalzahlen addieren und subtrahieren
area: MA.1
years: [5, 6]
lp21: [MA.1.A.1.g, MA.1.A.2.g, MA.1.A.2.h, MA.1.A.3.f, MA.1.C.1.f, MA.1.B.2.g]
skills: [dec.place-value, dec.compare, dec.addsub]
status: draft
---

## 1. The mathematics

Decimals continue the place-value system to the right of the ones. Each place is worth a tenth of the place
to its left: ones, tenths (Zehntel), hundredths (Hundertstel), thousandths (Tausendstel).
3.45 = 3 + 4/10 + 5/100 = 345/100. The decimal separator marks where the ones end. It does not split the
number into two whole numbers.

- **Place value.** In 3.45 the 4 means 4 tenths, which is 40 hundredths. Zeros at the end of the decimal
  part change nothing (0.5 = 0.50 = 0.500); zeros inside do (3.05 ≠ 3.5).
- **Comparing.** Write both with the same number of decimal places, then compare from the left:
  0.5 = 0.50 > 0.45. A longer decimal part does not make a number larger.
- **Adding and subtracting.** As with whole numbers, only equal places are combined. Writing the separators
  under each other puts equal places under each other; an empty place counts as 0 (2.7 = 2.70,
  5 = 5.00). Carrying (Übertrag) and exchanging (entbündeln) also cross the separator: 0.8 + 0.5 is
  13 tenths = 1.3.
- **Why it works.** 3.45 + 2.7 = 345 hundredths + 270 hundredths = 615 hundredths = 6.15. Changing to a
  smaller unit (Fr. → Rp., m → cm) turns every such sum into a whole-number sum; the column method does
  the same thing silently.
- **Result.** At most as many decimal places as the longer number. Trailing zeros may go (6.10 = 6.1),
  but money is written with two decimals (Fr. 6.10) and whole francs as Fr. 6.–.

## 2. Place in the curriculum

- **Before:** place value of whole numbers to 1 million; written or semi-written addition and subtraction
  with carrying and exchanging; tenths and hundredths as fractions; money in Fr. and Rp.; m and cm.
- **Inside the topic:** `dec.place-value` → `dec.compare` → `dec.addsub`.
- **Sub-skills in worked solutions:** column addition and subtraction of whole numbers; changing units
  (Fr./Rp., m/cm, an MA.3 topic). *(check the skill ids once those topics exist)*
- **After:** multiplying and dividing decimals (year 6); fraction ↔ decimal ↔ percent; rounding; unit
  conversion with decimals (MA.3); negative decimals (cycle 3). Two skills follow directly on this
  topic: `dec.pow10` (topic `dec.mul-div`, 5.3: multiplying and dividing by 10, 100, 1000, which opens
  that topic) and `dec.round` (topic `num.round-estimate`, 5.6: rounding decimals, which makes the
  estimate of section 5 a skill of its own). Both list `dec.place-value`, not `dec.addsub`. Then
  `frac.to-dec` and `dec.to-frac` (topic `frac.convert`) and `rat.ops` (negative decimals, 8.3).
- **School year:** 5 *(check; curriculum-notes marks it unsure)*. In LP21, MA.1.A.3.f is the Grundanspruch
  step of cycle 2 (the minimum by the end of year 6); the orientation point at the end of year 4 sits one
  step earlier, at MA.1.A.3.e (whole numbers), according to the project's LP21 map.
- **LP21, further codes:** MA.1.C.1.f (cycle 2, Grundanspruch) for showing and using strategies with
  decimals, which is section 5; MA.1.B.2.g (cycle 2, Grundanspruch) for checking by the inverse operation
  and by splitting, including decimals, which is the check by adding back.
- **Tier:** basic for numbers of up to five digits (123.45, 12.345), the size LP21 names. Three terms and
  thousandths in word problems are the top level.

## 3. How understanding develops

1. Place value: read, write and build decimals; 3.45 is 3 ones, 4 tenths, 5 hundredths; 0.5 = 0.50.
2. Same number of decimal places, nothing crosses the separator: 2.3 + 4.5, 7.8 − 3.2, Fr. 2.40 + Fr. 1.30.
3. Carrying or exchanging across the separator: 2.8 + 1.5 = 4.3, 0.9 + 0.1 = 1, 5.2 − 1.7 = 3.5.
4. Different numbers of decimal places and whole numbers: 3.45 + 2.7, 6.4 − 2.35, 4 + 0.75, 5 − 1.25,
   change from Fr. 10.–: 10 − 3.65.
5. Three terms, thousandths, word problems with money and measures, estimate first:
   2.35 km + 0.875 km + 1.4 km.

Levels per skill:
- `dec.place-value`: tenths → hundredths with zeros inside (3.05) → thousandths, value of a digit,
  composing (3 + 0.4 + 0.05).
- `dec.compare`: same number of decimal places → different lengths (0.5 vs 0.45; 3.09 vs 3.1) → ordering
  several and placing them on a number line.
- `dec.addsub`: stages 2 to 5 as four levels.

Stage 2 hides the two main misconceptions: aligning at the right and treating the parts as two numbers
both give the correct answer there. Only stages 3 and 4 show them, so diagnosis needs those items.

## 4. Models and representations

| Model | Scene | Shows well | Breaks down |
|---|---|---|---|
| Place-value table with ones, tenths, hundredths | `place-value-table` | Why equal places go under each other; 10 tenths are exchanged for 1 one | Turns into a ritual if the separator column is not marked |
| Base-ten blocks: flat = 1, rod = 0.1, small cube = 0.01 | `base-ten-blocks` | Exchanging across the separator: 13 rods = 1 flat + 3 rods | The unit is redefined (the small cube was 1 before); say so |
| Coins and notes | `coins` | Familiar; Fr. 1.– = 100 Rp., 10 Rp. = Fr. 0.10; giving change | Two decimals only, multiples of 5 Rp. only; invites "francs and rappen are two numbers" (Fr. 3.5 read as 3 Fr. 5 Rp.) |
| Number line zoomed between two whole numbers | `number-line` | Comparing (0.45 lies left of 0.5); size of a result; estimating | Hundredths need a second zoom |
| Empty number line | `empty-number-line` | Mental jumps: 3.45 + 2 = 5.45, + 0.55 = 6, + 0.15 = 6.15 | Not a written method; messy with thousandths |
| Metre stick or tape (m, dm, cm) | `number-line` with metre labels *(check: scene variant)* | 1.35 m = 1 m 35 cm; adding lengths | Same trap as money: 1.5 m read as 1 m 5 cm |

Use the table and blocks for stages 1 to 3, money and lengths as the main contexts, the number line for
comparing and estimating.

## 5. Strategies and procedures

- **Column method:** Punkt unter Punkt (de-CH), virgule sous virgule (fr-CH); fill empty places with
  zeros; compute as with whole numbers; the separator in the result stays in its column. Teach first from
  stage 3 on: it works in every case.
- **Change the unit:** Fr. 3.45 + Fr. 2.70 = 345 Rp. + 270 Rp. = 615 Rp. = Fr. 6.15. Up to two decimals;
  a good bridge from whole numbers.
- **Places as numbers (mental):** 3.45 + 2.7 = 5 + 0.45 + 0.7 = 5 + 1.15 = 6.15. Correct only if 0.45 and
  0.7 are treated as numbers, not as 45 and 7.
- **Complementing (Ergänzen) for change:** Fr. 10.– minus Fr. 3.65: count up 3.65 → 3.70 → 4.– → 10.–,
  that is 0.05 + 0.30 + 6 = Fr. 6.35, as a cashier gives change. The better choice when subtracting from
  a whole number.
- **Estimate first (Überschlag):** 3.45 + 2.7 ≈ 3 + 3 = 6 catches 3.72; 2.8 + 1.5 ≈ 3 + 2 = 5 catches
  3.13. Make it a habit before every column calculation.
- **Check:** subtraction by adding back (6.35 + 3.65 = 10).

## 6. Typical mistakes

Data: two numbers with p and q decimal places. A bug that equals the correct value is dropped; at stage 2
this drops the first two.

| Tag | Example | Rule for `bugs` | Thinking behind it | What helps |
|---|---|---|---|---|
| `dec.addsub.align-right` | 3.45 + 2.7 = 3.72 | Drop the separators, add or subtract the digit strings as whole numbers (345 + 27), give the result max(p, q) decimal places; skip if the difference is negative | Lines up the last digits, as with whole numbers | Estimate (about 6); write 2.70; Punkt unter Punkt |
| `dec.addsub.separate-parts` | 3.45 + 2.7 = 5.52; 0.9 + 0.1 = 0.10; Fr. 3.50 + Fr. 2.80 = Fr. 5.130 | Whole parts combined; decimal digit strings read as whole numbers and combined (45 + 7 = 52); write wholes.result; skip if negative | The separator splits two numbers ("francs and rappen") | Place-value table: 9 tenths and 1 tenth are 10 tenths, which is 1 one |
| `dec.addsub.empty-place-copied` | 5 − 1.25 = 4.25 | Subtraction: where the first number has no digit, copy the second number's digit; other places subtract normally | An empty place seems to have nothing to take from | Fill with zeros first (5.00 − 1.25); complementing |
| `dec.addsub.smaller-from-larger` | 6.15 − 2.38 = 4.23 | Pad to equal length; each column \|top − bottom\|, no exchanging | Whole-number habit that avoids exchanging | Blocks: exchange 1 tenth for 10 hundredths; check by adding |
| `dec.compare.longer-is-larger` | 0.45 > 0.5 | Equal whole parts: compare the decimal digit strings as whole numbers (45 > 5) | Reads the decimal part as a whole number | Write 0.50; number line; Fr. 0.45 vs Fr. 0.50 |
| `dec.place-value.zero-dropped` | 3 ones and 5 hundredths = 3.5; table 1 · 0 · 8 read as 1.8 | Delete every 0 after the point that stands before a digit other than 0 (3.05 → 3.5, 4.205 → 4.25) | Writes the digits it sees or hears and leaves no place for the empty tenths | Table: every column gets a digit, the 0 holds the place; 3.05 m is 3 m 5 cm |
| `dec.place-value.tens-for-tenths` | The 4 in 3.45 is worth 40 | Choice items: the option at the mirrored place (tenths → tens, hundredths → hundreds) | Zehntel / Zehner, dixièmes / dizaines sound alike | Table: everything right of the point is less than 1 |
| `dec.place-value.digit-only` | 0.45 has 5 hundredths; 3.45 = 3 + □ + 0.05 gives 4 | Counting items: the last digit; missing-part items: the bare digit | Reads one column's digit instead of the amount it stands for | 4 tenths are 40 hundredths, so 0.45 is 45 hundredths; 4 tenths are 0.4 |

Not mistakes of this kind: 6.1 for 6.10, a comma instead of a point, a missing unit where one was asked
(`wrongForm`).

## 7. Good problems

- **Numbers.** Stages 2–3: one or two decimal places, results below 20. Stage 4: two decimal places, below
  100. Stage 5: up to three decimal places, at most five digits per number. Keep every value below 1000 so
  thousands separators never appear in this topic.
- **Build from the result.** Choose the result, then split it so the intended feature occurs: a carry
  across the separator, unequal lengths, an empty place in the first number. From stage 3 on, make sure at
  least one listed bug differs from the correct value.
- **Satisfying.** Results that land on a whole (2.35 + 1.65 = 4), on Fr. 10.– or on 1 m.
- **Avoid.** Adding or subtracting 0; identical terms; trailing zeros in given numbers except money;
  negative results; long carry chains that test whole-number arithmetic; amounts in single Rappen (prices
  are multiples of 5 Rp.); two units in one item (1.2 m + 35 cm) before the top level.
- **Surface forms.** Bare, in a row and in columns; missing number (3.45 + □ = 6); change from a note;
  coins or table → number; estimate ("more or less than 6?"); find the error ("Lea wrote 3.45 + 2.7 =
  3.72. What went wrong?"); word problem.
- **Contexts.** Shopping at the village shop or kiosk (no brand names); change from Fr. 5.–, 10.–, 20.–;
  pocket money (Sackgeld); Sporttag: own long jumps (3.45 m, then 3.6 m) and 60 m times (9.85 s); heights
  (1.42 m); a hike of 2.35 km + 0.875 km; a recipe with 0.75 l and 1.5 l (dl is familiar); a school bag
  of 4.6 kg. Compare a child with their own earlier result, never with others.

**Notation by locale.** Generators store numbers; `render` formats them with the locale toolkit.
- Display: de-CH, en and rm write 3.45 (rm assumed); fr-CH and it-CH write 3,45 (it-CH *(check)*).
- Money: amounts are commonly written with a point in all Swiss language regions (Fr. 3.50, CHF 3.50)
  and whole francs as Fr. 5.– *(check what Romandie and Ticino maths books use)*.
- Input: accept "3.45" and "3,45" in every locale (PLAN 7.4); a single separator followed by digits is
  always decimal; "Fr. 5.–" and "5.-" are 5 in money answers; ".5" is 0.5; reject input with both a point
  and a comma instead of guessing *(check against the checker spec)*.
- Money answers without the second decimal (6.1 for Fr. 6.10) count as correct; feedback shows Fr. 6.10
  *(check with a teacher whether this should be `wrongForm`)*.
- Spoken: read digits after the separator one by one ("drei Komma vier fünf", "trois virgule quatre
  cinq"); reading "fünfundvierzig" invites separate-parts. Money is read "3 Franken 45" only in money items.

## 8. Ways to explain it

**A. Place-value table (first choice).** "Every place has its own column: tenths under tenths, hundredths
under hundredths. 2.7 has no hundredths, so we write a 0 there: 2.70. Now add column by column as always.
10 hundredths make 1 tenth, 10 tenths make 1 one."

**B. Money.** "Fr. 3.45 and Fr. 2.70. Count everything in Rappen: 345 Rp. plus 270 Rp. are 615 Rp., that
is Fr. 6.15. Careful: Fr. 2.7 means Fr. 2.70, two francs seventy, not two francs seven."

**C. Estimate and check.** "3.45 is a bit more than 3, 2.7 is almost 3, so the result is about 6. 3.72
cannot be right. The 7 of 2.7 is 7 tenths, but it was put under the hundredths."

**D. Jumps on the empty number line.** "Start at 3.45 and jump 2: 5.45. Then 0.7 in two jumps: 0.55 to
reach 6, then 0.15 more. The result is 6.15."

## 9. Vocabulary

| EN | DE | FR | IT | RM *(check all)* |
|---|---|---|---|---|
| decimal number | Dezimalzahl | nombre décimal | numero decimale | dumber decimal |
| decimal point / comma | Dezimalpunkt, Komma *(check)* | virgule | virgola | punct decimal |
| place value | Stellenwert | valeur de position | valore posizionale | valur da posiziun |
| place-value table | Stellenwerttafel | tableau de numération | tabella dei valori posizionali *(check)* | tabella da posiziuns |
| tenth | Zehntel | dixième | decimo | dieschavel |
| hundredth | Hundertstel | centième | centesimo | tschientavel |
| thousandth | Tausendstel | millième | millesimo | millavel |
| carry | Übertrag | retenue | riporto | transport |
| to exchange (regroup) | entbündeln | échanger *(check)* | cambiare *(check)* | barattar |
| to estimate | überschlagen | estimer | stimare | stimar |
| franc / rappen | Franken / Rappen | franc / centime | franco / centesimo | franc / rap |

## 10. Open questions and sources

- LP21 codes checked on v-fe.lehrplan.ch (the Lehrplan 21 template) on 2026-12-04: MA.1.A.3.f (adding and
  subtracting decimals with up to five digits), MA.1.A.2.g (ordering decimals), MA.1.A.2.h (estimating
  sums and differences of decimals), MA.1.A.1.g (reading and writing decimals). Decimals with units belong
  to MA.3.A *(check the exact code)*. PER and the Ticino plan are not mapped.
- Year 5 or 6 for adding decimals?
- Decimal separator in Ticino schools and in Romansh schools (assumed point); money notation in fr-CH and
  it-CH maths books; whether German-Swiss teachers say "Komma" or "Punkt" when reading 3.45 aloud.
- Money answers with one decimal: correct or `wrongForm`?
- Is "entbündeln" the usual term in German-Swiss textbooks (or "wechseln")?
- The `coins` scene must show only coins in use: 5, 10, 20 Rp. and 1/2, 1, 2, 5 Fr.
- LP21 codes compared on 2026-12-04 with the project's own-words map of LP21 MA.1 (built from
  v-fe.lehrplan.ch and zh.lehrplan.ch): MA.1.C.1.f and MA.1.B.2.g added; the orientation-point question
  above is answered from the map *(check on lehrplan21.ch)*.
- Skill graph: `dec.mul.whole` (5.8) lists `dec.pow10` and `num.mul1.semi` but not `dec.addsub`, yet its
  partial products are added as decimals (3.6 · 4 = 12 + 2.4 = 14.4). Adding `dec.addsub` there would
  also put this topic below `dec.mul` and `rat.ops`, which now do not reach it.
- Build notes (phase 4): the three `dec.place-value` tags above were added with the generator (the
  note listed none). `dec.compare` places numbers on the number line in the worked solution of its
  ordering level, not as an item (no tap-on-the-line input yet). Its "different lengths" level has an
  equal pair now and then (0.5 and 0.50, relation items only): the one place where a given number
  keeps a trailing zero, against section 7's "avoid", because 0.5 = 0.50 is the idea of section 3.
  The second `dec.addsub` lesson takes the money way of section 8 B and complementing of section 5.
  *(check with a teacher)*
- Written from general knowledge of mathematics teaching and the research on decimal misconceptions
  ("longer is larger", the separator as a boundary), not from a specific textbook. Not yet reviewed by a
  teacher.

## 11. Where it is used

Money and measurements in Switzerland are decimals, so this is one of the most used topics of all. The
cards show three kinds of use: paying and giving change, adding lengths and masses, and checking that a
measured value stays within limits.

| Years | Who | Situation | Numbers | Source |
|---|---|---|---|---|
| 5–6 | Everyday: a student buying a snack at the bakery | Pays two items with a Fr. 5.– coin and checks the change | Fr. 2.80 + Fr. 1.95 = Fr. 4.75; change Fr. 0.25 | common knowledge |
| 5–7 | Everyday: a family planning a hike on yellow-signposted paths | Adds the lengths of two stages from the map | 4.2 km + 3.85 km = 8.05 km | common knowledge |
| 6–9 | Trade: Detailhandelsfachmann EFZ at the till | Hands out the change by counting up from the price, so the customer can follow it | Fr. 50.– − Fr. 37.65: 37.65 → 37.70 → 38.– → 40.– → 50.–, that is Fr. 12.35 | common knowledge |
| 7–9 | Trade: Kauffrau EFZ | Keeps the cash book (Kassabuch) of a small firm: start, one expense, one income | Fr. 250.00 − Fr. 37.80 + Fr. 120.50 = Fr. 332.70 | common knowledge |
| 7–9 | Trade: Polymechanikerin EFZ | Measures a turned part with a calliper (Messschieber) and checks it against the drawing: 25.00 mm ± 0.05 mm | Limits 24.95 mm and 25.05 mm; 24.97 mm is inside | common knowledge |
| 7–9 | Trade: Fachmann Gesundheit EFZ | Notes how far a patient's fever has dropped since the morning | 38.6 °C − 37.4 °C = 1.2 °C | common knowledge |
| 8–9 | Trade: Laborant EFZ | Weighs a sample on an analytical balance: full beaker minus empty beaker (tare) | 15.082 g − 12.345 g = 2.737 g | common knowledge |

- **Which stage each row trains.** Bakery, hike and cash book: different numbers of decimal places and
  carrying across the separator (stages 3–4); the till: subtracting from a whole by complementing
  (stage 4, section 5); calliper, fever and balance: thousandths and limits (stage 5). The balance row
  uses three decimals, so it belongs to the top level only.
- **Something to play with.** A till where coins are dragged onto the counter while counting up; a
  calliper whose jaw slides and shows 24.97 mm next to the limits. The `coins` scene is planned; the
  calliper would be a new scene.
- **Avoid.** Brand names of shops; prices in single Rappen; a fever or a hospital setting that frightens
  (keep it to a cold that gets better).
- **Later mathematics.** Every calculation with money and measures in MA.3, and estimating sums of
  decimals (`dec.round`) before using a calculator.
