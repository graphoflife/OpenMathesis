---
topic: num.written-add-sub
title: Written addition and subtraction
title_de: Schriftlich addieren und subtrahieren
area: MA.1
years: [3, 4]
lp21: [MA.1.A.3.d, MA.1.B.2.f]
skills: [num.add.written, num.sub.written]
status: draft
---

## 1. The mathematics

Written (column) calculation (schriftliches Rechnen) works on single digits, place by place, starting with
the ones. It is correct because of place value: a number is the sum of its digits times 1, 10, 100, …, so
ones are added to ones, tens to tens, and ten of one place make one of the next.

- **Layout.** The numbers are written right-aligned, ones under ones (stellengerecht untereinander), the
  operation sign in front of the last number, a line, the result below. Without this alignment every later
  step goes wrong.
- **Addition (`num.add.written`).** Add each column from the right. When a column sum is 10 or more, write
  its ones digit and carry (Übertrag) the tens to the next column as a small digit. 368 + 275: ones 8 + 5 =
  13, write 3, carry 1; tens 6 + 7 + 1 = 14, write 4, carry 1; hundreds 3 + 2 + 1 = 6. Result 643. With
  three or more addends a column sum can reach 20 or more; then the carry is 2 or 3.
- **Subtraction by adding on (Ergänzungsverfahren, `num.sub.written`).** In each column ask what must be
  added to the lower digit to reach the upper one. If the upper digit is smaller, add on up to the upper
  digit plus 10 and carry 1 to the next digit of the lower number (Ergänzen mit Erweitern). 643 − 275:
  "5 plus 8 is 13", write 8, small 1 next to the 7; "7 plus 1 is 8, 8 plus 6 is 14", write 6, small 1 next
  to the 2; "2 plus 1 is 3, 3 plus 3 is 6", write 3. Result 368. Two reasons make it correct: the
  difference is what must be added to the subtrahend to reach the minuend; and the borrowed ten is added
  to both numbers (10 ones to the minuend, 1 ten to the subtrahend), which leaves the difference unchanged
  (Konstanz der Differenz: 643 − 275 = 653 − 285).
- **Subtraction by unbundling (Abziehen mit Entbündeln).** Take away column by column; if the upper digit
  is too small, exchange one unit of the next place for ten: 643 = 6 H + 3 Z + 13 E, 13 − 5 = 8; then
  3 Z is too small, 5 H + 13 Z, 13 − 7 = 6; 5 − 2 = 3. Same digits. It matches base-ten blocks closely, but
  a zero in the minuend forces an exchange across several places (503 − 268).
- **Checking.** Estimate first or after (Überschlag): 368 + 275 ≈ 370 + 280 = 650. Use the inverse (Probe):
  368 + 275 = 643 confirms 643 − 275 = 368. LP21 asks students to check results by estimating (MA.1.B.2.f).

**Method the generators follow:** subtraction by Ergänzen mit Erweitern, the carry written small at the
bottom next to the next digit of the subtrahend, taken here as the most common German-Swiss practice
*(check with teachers and the current Swiss textbooks; some classes use Entbündeln, and Romandie and
Ticino may teach other methods)*. Entbündeln is lesson variant B. Every method gives the same digits, and
the mistakes in section 6 give the same wrong numbers in each, so the method changes only the explanation.
A bonus of Ergänzen: zeros in the minuend need no special case (503 − 268: "8 plus 5 is 13", "6 plus 1 is
7, 7 plus 3 is 10", "2 plus 1 is 3, 3 plus 2 is 5": 235).

**As built (phase 4).** The layout is the `column-calc` scene (squared paper): operand rows, the sign at
the left edge of the last row, a small carry row, the rule and the result. The scene has no place "next to
a digit", so the carries stand in the small row below the last number for subtraction too, not beside the
next subtrahend digit *(check with teachers whether this reads as the familiar layout)*. Each step of an
explanation shows the layout with the columns done so far. In the last column of an addition the whole
sum is written (21, not 1 and a carry of 2).

## 2. Place in the curriculum

- **Before:** semi-written addition and subtraction to 1000 (`num.add1000.semi`, `num.sub1000.semi`, note
  num-add-sub-1000; the strategies are not repeated here), facts to 20 (`num.add20.cross`,
  `num.sub20.cross`) and adding on to 20 (`num.missing20`), place value to 1000 (`num.place1000`),
  rounding (`num.round`) for the estimate.
- **After:** written addition and subtraction of decimals (`dec.addsub`), large numbers
  (`num.addsub.large`), written multiplication (adding the partial products) and written division
  (subtracting them), money and measures.
- **School year:** LP21 MA.1.A.3.d names written addition and subtraction in cycle 2, before the
  orientation point at the end of year 4; a PH Zug paper lists it as a step below that point. The graph
  places `num.add.written` at 3.8 and `num.sub.written` at 4.2.
- **Tier:** basic. Four addends and numbers up to a million are the top levels.
- **Emphasis.** The same PH Zug paper warns that written methods practised as bare recipes add little to
  later learning, and recommends linking them to place value, estimating and explaining. So lessons start
  from place value (blocks, table), and items offer the estimate. Semi-written work stays the first way.

## 3. How understanding develops

1. The layout: right-aligned, place by place, no carry (324 + 152, 687 − 254).
2. One carry or one exchange, in the ones or the tens column (346 + 238, 643 − 218).
3. Several carries; four-digit numbers; a carry into a new place (368 + 275, 868 + 275 = 1'143,
   643 − 275, 8'352 − 4'687).
4. Numbers of different length and zero digits (4'073 + 958; 503 − 268, 5'003 − 2'768, 1'043 − 275).
5. Three or four addends with carries of 2 or 3 (486 + 379 + 258); numbers up to a million; differences
   from a full thousand (10'000 − 3'486); missing digits; checking by the inverse.

Stages 1–5 are the five levels of `num.add.written` and of `num.sub.written` (subtraction has no third
addend: its level 5 is large numbers, full thousands and missing numbers). Level 5 needs numbers to a
million (`num.place1e6`); levels 1–4 stay below 10'000.

As built: `num.add.written` levels (1) two three-digit numbers, no carry; (2) two numbers of 3–4 digits,
one carry, no carry into a new place; (3) two or three carries, result to 9'999; (4) a four-digit number
plus one of 2–4 digits, or zero digits, at least one carry; (5) three or four three-digit addends, or two
five- or six-digit numbers, at least two carries. `num.sub.written` levels (1)–(3) equal lengths of 3–4
digits with 0, 1 and 2–3 carries; (4) zeros in the minuend or a shorter subtrahend, at least one carry;
(5) five- or six-digit numbers, a full thousand from 2'000 to 10'000 minus a 3–4 digit number, or
□ − s = d (3–4 digits). Subtrahends never end in 0 and no number has all digits equal.

## 4. Models and representations

| Model | Scene | Shows well | Breaks down |
|---|---|---|---|
| Place-value table with the numbers in rows | `place-value-table` | The layout itself; one column per place; `op` rows give + or − and the result row | v1 has no carry row: small carry digits need a new option (a `carries` row drawn small, at the bottom for Ergänzen) |
| Base-ten blocks | `base-ten-blocks` | A carry as ten cubes becoming a rod; Entbündeln as a rod opened into ten cubes | Bulky beyond 1000; shows Entbündeln, not Ergänzen |
| Notes and coins (100, 10, 1 Fr.) | `coins` (planned) | Exchanging a 10-Fr. note for ten 1-Fr. coins; adding on as giving change | Real money has 20-, 50-, 200-Fr. notes; restrict to 100, 10, 1 |
| Number line, empty or to 10'000 | `number-line` | Adding on in one column (5 → 10 → 13: "plus 8", `empty: true`); where the result should land | Not a picture of the column method |

Use blocks or coins once to show why a carry works, then the place-value table for the layout, then the
bare column. Each step of the explanation can show the table with the columns done so far.

As built: the lessons use base-ten blocks and the place-value table (with its `+` and `=` rows); the
explanations of the items use the `column-calc` scene, since the table has no carry row. Coins are not
used (no `coins` scene yet).

## 5. Strategies and procedures

- **Procedure, addition:** align → add the ones → write the ones digit, carry the tens → next column with
  the carry → … → compare with the estimate.
- **Procedure, subtraction (Ergänzen):** align → in each column say "lower digit (plus carry) plus □ is
  upper digit (or upper digit plus 10)" → write □ → carry 1 if 10 was added → … → check by adding.
- **Before writing, think.** Some items are faster in the head: 2'000 − 1'998 is adding on 2; 4'500 + 3'500
  is 8'000. Offer such items now and then with the question "In the head or in columns?". LP21 values
  choosing a good way over always using the algorithm.
- **Estimate** with rounded numbers before or after; a result far from it means a misplaced column or a
  lost carry.
- **Several addends:** add the whole column at once, or in pairs; the carry can be 2 or 3.

**Worked solution for `num.add.written`** (368 + 275): (1) write 275 under 368, ones under ones; (2) ones
8 + 5 = 13 — `sub` → `num.add20.cross` — write 3, carry 1; (3) tens 6 + 7 + 1 = 14, write 4, carry 1;
(4) hundreds 3 + 2 + 1 = 6; (5) estimate 370 + 280 = 650, so 643 fits. **For `num.sub.written`**
(643 − 275): ones "5 plus □ is 13" — `sub` → `num.missing20` — □ = 8, carry 1; tens "8 plus □ is 14",
□ = 6, carry 1; hundreds "3 plus □ is 6", □ = 3; check 368 + 275 = 643. **Hints**, graded: "Write the
numbers ones under ones." → "Start with the ones. Is the column sum 10 or more?" → "Write 3 and carry
the 1 into the tens column."

As built: the check step of an addition estimates by rounding every addend to the leading place of the
smallest one (368 + 275 ≈ 400 + 300 = 700, as in `num.estimate`, not 370 + 280), and says the result
fits. A subtraction is checked by the inverse addition (Probe). Sub-steps: an addition column with two
different digits from 2, no carry in and a sum of 11–17 opens `num.add20.cross`; a subtraction column that
adds on past ten opens `num.missing20` (the empty number line from the lower digit to the upper one plus
10); the missing minuend (□ − 275 = 368) opens the written addition 368 + 275 itself. Subtraction hints
ask "5 plus what makes 3? Does that work?" and then name the step.

## 6. Typical mistakes

Notation: digits from the right a₀ a₁ a₂ … and b₀ b₁ b₂ …; m is the minuend, s the subtrahend, L the
number of digits of s.

| Tag | Example | Thinking behind it | What helps |
|---|---|---|---|
| `num.add.written.carry-dropped` | 368 + 275 = 533 | Writes the ones digit of each column sum and forgets the carry | Write the small 1 at once; estimate: 533 is far from 650 |
| `num.add.written.column-sum-written` | 368 + 275 = 51313 | Writes each column sum in full instead of carrying | Blocks: 13 ones are 1 ten and 3 ones; one digit per column |
| `num.add.written.misaligned` | 368 + 75 = 1'118 | Aligns the numbers on the left, so 75 is added as 750 | Place-value table; "ones under ones"; estimate |
| `num.sub.written.smaller-from-larger` | 643 − 275 = 432 | In each column takes the smaller digit from the larger, whichever is on top | Say it as adding on: "5 plus what is 3?" does not work, so 13; inverse check 432 + 275 ≠ 643 |
| `num.sub.written.carry-forgotten` | 643 − 275 = 478 | Adds on to 13 but forgets the small 1 in the next column (in Entbündeln: forgets to reduce the digit after exchanging) | Write the carry before saying the next column; check by adding |
| `num.sub.written.carry-lost-past-subtrahend` | 1'043 − 275 = 1'768 | Where the subtrahend has no more digits, copies the minuend and forgets the carry waiting there | Write a 0 in the empty place of the subtrahend; estimate: 1'000 − 300 is about 700 |

Rules for the generator (drop a bug whose value equals the correct answer or an earlier bug):
- `num.add.written.carry-dropped`: each column keeps (aᵢ + bᵢ) mod 10, no carries; the leftmost column
  is written in full (868 + 275 → 10|3|3 = 1033).
- `num.add.written.column-sum-written`: the column sums without carries, written side by side from the
  left (5, 13, 13 → 51313). For three addends the same with three digits per column.
- `num.add.written.misaligned`: only when the addends differ in length: the shorter addend is multiplied
  by 10ᵏ, k = difference in digit count, then added correctly (368 + 75 → 368 + 750).
- `num.sub.written.smaller-from-larger`: each column |mᵢ − sᵢ|, no carries (missing digits of s are 0).
- `num.sub.written.carry-forgotten`: each column (mᵢ − sᵢ) mod 10, no carries.
- `num.sub.written.carry-lost-past-subtrahend`: only when m has more digits than s and a carry leaves the
  top column of s: correct answer + 10ᴸ (1'043 − 275 → 768 + 1'000; 5'003 − 268 → 4'735 + 1'000).

Not tagged: a wrong fact inside one column (8 + 5 = 12), and a carry written in the wrong column; both are
too varied to compute. A result typed with or without thousands separator is not a mistake.

As built: the rules above, with one addition: in a digit puzzle (one addend digit missing),
`num.add.written.carry-dropped` is the digit found when the carry into that column is forgotten. "Find the
mistake" items show a named child's wrong result in the layout and ask which of the three mistakes of the
operation gave it (a choice of three descriptions); `misaligned` is shown only when the addends differ in
length, `carry-lost-past-subtrahend` only when the subtrahend is shorter.

## 7. Good problems

- **Levels of `num.add.written`.** (1) Two three-digit numbers, every column sum ≤ 9. (2) Exactly one
  carry. (3) Two or three carries, three- and four-digit numbers, result ≤ 9'999, sometimes a carry into a
  new place (868 + 275). (4) Different lengths (4'073 + 958, 2'486 + 67) and zero digits (3'608 + 1'497).
  (5) Three or four addends, column sums up to 30 (486 + 379 + 258 = 1'123); two five- or six-digit
  numbers (48'365 + 27'908 = 76'273).
- **Levels of `num.sub.written`.** (1) No carry (687 − 254, 3'968 − 1'524). (2) One carry (643 − 218).
  (3) Two or three carries (643 − 275, 8'352 − 4'687 = 3'665). (4) Zeros in the minuend and different
  lengths (503 − 268, 5'003 − 2'768 = 2'235, 1'043 − 275). (5) Up to a million; from a full thousand
  (10'000 − 3'486 = 6'514); missing number (□ − 275 = 368).
- **Build the data place by place** to match the level's carry pattern (as in the semi-written note),
  then check the length of the result. This guarantees the level's bugs differ from the correct answer.
- **Avoid.** One-digit second numbers; numbers where mental work is clearly better (2'000 − 1'998) except
  in "head or columns?" items; repeated digits that let the result be read off (444 + 222); differences of
  0; negative results; more than four addends; numbers beyond the level's range.
- **Surface forms.** Bare horizontal (the student writes the columns on paper or in the column input, only
  the result is checked); column layout with empty result cells, filled right to left, carries optional;
  estimate first ("more or less than 1'000?"); find the mistake with a bug answer ("[name] got 533. What
  happened?", name from the pool); digit puzzles with one solution (Ziffernrätsel: 3□8 + 27□ = 643).
- **Contexts.** The Klassenlager budget (Fr. 1'240 for the house, Fr. 865 for food); kilograms at the
  Altpapiersammlung; heights of Swiss mountains (Säntis 2'502 m, Rigi Kulm 1'798 m: 704 m difference;
  Dufourspitze 4'634 m, Lago Maggiore 193 m: 4'441 m); visitors at a Schulhausfest; steps counted on a school
  hike; money saved for a bike. No races, scores or rankings.
- **As built: forms.** Bare (only the result is checked); the layout with "?" in the result cells;
  digit puzzles (addition, levels 2–3: one digit of an addend is "?", the answer is that digit); find the
  mistake (choice, levels 3–4 of addition and 2–4 of subtraction); the missing minuend (subtraction,
  level 5). Not built: "In the head or in columns?" (a judgement with no single answer) and "more or less
  than 1'000?" (covered by `num.estimate`); a column input (open question below).
- **Notation.** Column layouts carry no thousands separators. In text de-CH writes 2'486 (whether school
  books use the apostrophe from four or from five digits *(check)*); fr-CH a space *(check)*. The carry is
  small, below the second number for addition *(check: some classes write it above)* and next to the next
  subtrahend digit for subtraction.

## 8. Ways to explain it

**A. Adding on, column by column (first choice for subtraction).** "We go from 275 up to 643, one place
at a time. Ones: from 5 to 3 does not work, so we go to 13: 5 plus 8 is 13. Write 8. We used one ten too
many, so we note a small 1 next to the 7. Tens: 7 and 1 are 8; 8 plus 6 is 14. Write 6, note 1. Hundreds:
2 and 1 are 3; 3 plus 3 is 6. The difference is 368."

**B. Exchanging with blocks (Entbündeln).** "643 is 6 flats, 4 rods, 3 cubes. Take away 5 cubes: only 3
are there. Open one rod into ten cubes: now 13 cubes, take 5, 8 are left. Take 7 rods from 3 rods: open a
flat, 13 rods, take 7, 6 are left. Take 2 flats from 5: 3 are left. 368."

**C. Bundling in the table (addition).** "Put 368 and 275 in the table. Ones: 8 and 5 are 13 ones. Ten
ones make a ten, so 3 ones stay and 1 ten moves to the tens column. Tens: 6 + 7 + 1 = 14 tens: 4 stay,
1 hundred moves on. Hundreds: 3 + 2 + 1 = 6. Each column may hold only one digit."

**D. Estimate, then check.** "368 + 275 is about 370 + 280 = 650. Our result must be near 650. 643 fits;
533 does not, so look for a lost carry. For a subtraction, add the result and the subtrahend: you must get
the minuend back."

As built: three lessons. C is `num.add.written.bundling` (blocks, the table, then the layout with the
estimate); A is `num.sub.written.adding-on` (the layout column by column, then why the small 1 works:
643 − 275 = 653 − 285, and the Probe); B is `num.sub.written.exchanging` (blocks), which ends by saying
that both methods give the same digits, that the item explanations add on, and that students work the
way they learned at school. D is the last step of every item and a block of the summary.

## 9. Vocabulary

| EN | DE | FR | IT | RM *(check all)* |
|---|---|---|---|---|
| written (column) addition | schriftliche Addition, schriftlich addieren | addition en colonnes | addizione in colonna | adiziun en scrit |
| written (column) subtraction | schriftliche Subtraktion | soustraction en colonnes | sottrazione in colonna | subtracziun en scrit |
| column, place | Kolonne, Stelle | colonne, rang | colonna, posto | colonna, posiziun |
| write ones under ones | stellengerecht untereinanderschreiben | aligner les unités sous les unités | incolonnare | scriver unitad sut unitad |
| carry | Übertrag ("1 im Sinn") | retenue | riporto | transport |
| adding on (method) | Ergänzungsverfahren, ergänzen | méthode par complément *(check)* | metodo del complemento *(check)* | cumplettar |
| equal additions (carry added to both) | Erweitern, Erweiterungstechnik | méthode par compensation *(check)* | metodo della compensazione *(check)* | extender |
| exchange, unbundle | entbündeln | échanger, casser une dizaine *(check)* | prestito, cambio | barattar |
| addend, sum | Summand, Summe | terme, somme | addendo, somma | addend, summa |
| minuend, subtrahend, difference | Minuend, Subtrahend, Differenz | premier terme, second terme, différence *(check)* | minuendo, sottraendo, differenza | minuend, subtrahend, differenza |
| estimate | Überschlag, überschlagen | estimation, ordre de grandeur | stima, stimare | stima, stimar |
| check by the inverse | Probe, Umkehraufgabe | preuve, calcul inverse | prova, operazione inversa | cumprova |

## 10. Open questions and sources

- **Subtraction method.** This note follows Ergänzen mit Erweitern as the common German-Swiss practice,
  not confirmed from a textbook. Which method do the current Schweizer Zahlenbuch and "Mathematik 3/4"
  (Lehrmittelverlag Zürich) teach, and where do they write the carry? *(check)* Romandie (PER) may teach
  the French "par compensation" (Abziehen mit Erweitern) and Ticino the "prestito" (Entbündeln) *(check)*.
  The tag values are the same in each method; if regions differ, the explanation follows the locale.
- **Graph.** `num.add.written` (3.8) has only `num.add1000.semi` as prerequisite; levels 1–4 stay below
  10'000 for that reason, and level 5 needs `num.place1e6` (4.1). Suggest adding `num.place1e6` as a
  prerequisite of the top level or of `num.sub.written` (4.2), and `num.round` for the estimate.
  `num.sub.written` needing `num.add.written` fits the Ergänzen method well.
- Should the app offer a column input (one cell per digit, carries optional), so that a bug can be seen
  digit by digit? This note assumes the final result plus an optional column form.
- Romansh terms and the marked French and Italian terms need a native speaker. The carry row is not in
  scene catalog v1.
- Sources read on 2026-12-04: the project's LP21 MA.1 map (zh.lehrplan.ch: MA.1.A.3.d written addition
  and subtraction, MA.1.B.2.f checking by estimating; no PER or Ticino codes); K. Hess (2023), "Wenn es
  harzt und stockt beim Mathelernen", Beilage 2 (PH Zug), on written addition and subtraction before the
  year-4 orientation point; search summaries (not full texts) of German and Austrian didactics papers
  naming the subtraction methods (Abziehen or Ergänzen; Entbündeln, Erweitern or Auffüllen). Otherwise
  written from general knowledge of mathematics teaching. Not yet reviewed by a teacher.

## 11. Where it is used

Honest framing: at work these sums are done by the till, a calculator or software. Column methods are the
way to calculate when no device is at hand and to check a printed total; they also prepare written work
with decimals (`dec.addsub`).

| Years | Who | Situation | Numbers | Source |
|---|---|---|---|---|
| 3–4 | Everyday: a school class | The class adds up the costs of the Klassenlager to see if the class fund is enough | Fr. 1'240 + Fr. 865 + Fr. 486 + Fr. 312 = Fr. 2'903; fund Fr. 3'200, Fr. 297 left | common knowledge |
| 3–5 | Everyday: hiking | How many metres higher is the Säntis than the Rigi? | 2'502 m − 1'798 m = 704 m | common knowledge (summit heights) |
| 4–6 | Everyday: saving | A child saves for a bike and subtracts what is still missing | Fr. 649 − Fr. 385 = Fr. 264 | common knowledge |
| 5–7 | Detailhandelsfachmann EFZ | At closing he adds the counted notes and coins and compares the total with the till's printout | Fr. 1'350 + Fr. 187 = Fr. 1'537; printout Fr. 1'552, so Fr. 15 are missing | common knowledge *(check)* |
| 6–8 | Logistikerin EFZ | She adds the weights of the pallets for a van and checks the payload | 385 kg + 412 kg + 298 kg = 1'095 kg; payload 1'250 kg, 155 kg to spare | common knowledge *(check typical van payload)* |
| 6–8 | Landwirt EFZ | He adds the milk collected on three days from the delivery slips | 512 l + 498 l + 527 l = 1'537 l (about 25 cows) | common knowledge *(check herd size and yield)* |

As built: four cards. The Klassenlager (years 3–4, money, with the written layout as picture); the Säntis
and Rigi Kulm (3–5, nature); the Detailhandelsfachmann counting the till (5–7, retail, with the honest
framing); the Logistikerin loading pallets (5–8, retail, with a slider for the third pallet's weight; the
1'250 kg are the van of the story, not a claimed payload). The bike and the milk are not built: the bike
repeats the money card, and the milk needed the unchecked herd size.
