---
topic: num.large-numbers
title: Large numbers
title_de: Grosse Zahlen
area: MA.1
years: [4, 7]
lp21: [MA.1.A.1.f, MA.1.A.2.f, MA.1.A.3.e, MA.1.A.1.i, MA.1.B.3.c]
skills: [num.place1e6, num.order1e6, num.addsub.large, num.place1e9]
status: draft
---

## 1. The mathematics

**Places in groups of three (`num.place1e6`).** Each place is still worth ten times the place to its right.
After the thousands the place names repeat in groups of three: E Z H, then T ZT HT (Tausender,
Zehntausender, Hunderttausender), then millions, then billions (Milliarden). Each group is read as a number
from 1 to 999 followed by the name of its group: 345'678 is "dreihundertfünfundvierzigtausend
sechshundertachtundsiebzig". 1000 thousands are one million: 1'000'000 = 10^6.
- **Grouping.** Digits are grouped in threes from the right. App defaults (`packages/core/src/notation.ts`):
  de-CH, it-CH and rm an apostrophe (34’560), fr-CH and en a narrow no-break space (34 560), grouped from
  five digits on (10'000, but 4560). Typed input accepts apostrophes and spaces only in correct groups of
  three, and never a comma as a thousands separator ("1,234" is 1.234 in every locale).
- **Zeros inside a group.** Every group after the first has exactly three digits: 205'030, not 205'30.
  A group can be all zeros: 3'000'250'000.

**Order (`num.order1e6`).** More digits means larger; with equal length, compare from the left. 34'560 lies
between the neighbouring thousands 34'000 and 35'000 and the ten-thousands 30'000 and 40'000. Across a
boundary all full places roll over: 34'999 + 1 = 35'000, 100'000 − 1 = 99'999. On a number line to a
million the value of a tick depends on the zoom (100'000, 10'000, 1'000).

**Mental calculation with round numbers (`num.addsub.large`).** Choose a unit in which both numbers are
whole, calculate as in the range to 1000, and name the unit again: 34'000 + 5'600 = 340 H + 56 H =
396 H = 39'600; 70'000 − 2'500 = 700 H − 25 H = 675 H = 67'500. Filling up to a round number works in the
unit: 63'000 + 37'000 = 100'000 because 63 + 37 = 100. LP21 asks for mental addition and subtraction with
up to four significant digits (45'600 − 18'700 = 456 H − 187 H).

**Millions and billions (`num.place1e9`).** 1000 millions are one Milliarde: 1'000'000'000 = 10^9, as are
French milliard, Italian miliardo, Romansh milliarda *(check)* and English billion. German Billion, French
billion and Italian bilione mean 10^12, so "3 billion people" in English is "3 Milliarden". Large numbers
often carry a decimal and a unit word: 2.5 Mio. = 2'500'000 (fr-CH and it-CH: 2,5). Abbreviations: Mio.,
Mrd. (de-CH); mio, mrd (fr-CH); mio., mia. (it-CH); m, bn (en) *(check all but de-CH)*.

## 2. Place in the curriculum

- **Before:** numbers to 1000 (`num.place1000`, `num.order1000`), mental calculation with hundreds and tens
  (`num.addsub1000.mental`); decimals (`dec.place-value`, year 5) before unit words like 2.5 Mio.
- **After:** written addition and subtraction (`num.add.written`), rounding large numbers
  (`num.round.large`), estimating (`num.estimate`), multiplying with place values (`num.mul.place`),
  powers of ten and scientific notation (`pow.ten`, `pow.sci`); data and statistics in MA.3.
- **School year:** `num.place1e6` 4.1, `num.order1e6` 4.3, `num.addsub.large` 4.5 (before the orientation
  point at the end of year 4, which names the million; the curriculum notes say "4 or 5, unsure");
  `num.place1e9` 7.0.
- **LP21:** MA.1.A.1.f (read and write numbers to a million), MA.1.A.2.f (count in sensible steps, order
  numbers to a million and place them on the number line), MA.1.A.3.e (mental addition and subtraction with
  up to four significant digits), MA.1.A.1.i (numbers to a billion, cycle 3), MA.1.B.3.c (place-value
  table).
- **Tier:** basic, all four skills.

## 3. How understanding develops

1. Thousands: four-digit numbers, 1000 = 10 H, the place-value table T H Z E (written 4560, no grouping).
2. Five and six digits with grouping (34'560, 205'000); place-value table HT ZT T | H Z E; expanded form.
3. Zeros inside groups (205'030, 40'007, 300'300); heard number → digits; unusual bundles
   (34 T 15 H = 35'500); 1'000'000 = 1000 T.
4. Neighbours and steps of 1 to 10'000 across boundaries; neighbouring thousands and ten-thousands.
5. Number line to a million in zoom steps; reading and choosing marks.
6. Comparing and ordering, including different lengths and equal leading digits.
7. Whole thousands and ten-thousands by analogy (34'000 + 5'000, 70'000 − 20'000, 300'000 + 400'000).
8. Two units without crossing (34'000 + 5'600, 39'600 − 5'600).
9. With crossing and filling up (34'800 + 5'600, 70'000 − 2'500, 63'000 + □ = 100'000).
10. Up to four significant digits (45'600 − 18'700), missing numbers, word problems.
11. Millions and billions: groups Mrd | Mio | T | E, empty groups, heard numbers.
12. Unit words with decimals (2.5 Mio.), Million against Milliarde, English billion; comparing sizes.

Levels (four per skill): `num.place1e6` = stages 1–3, with bundles and the million as level 4;
`num.order1e6` = stages 4–6, comparing as level 4; `num.addsub.large` = stages 7–10; `num.place1e9` =
stages 11–12 (reading, empty groups, unit words, comparing sizes).

## 4. Models and representations

| Model | Scene | Shows well | Breaks down |
|---|---|---|---|
| Place-value table with groups (Stellenwerttafel) | `place-value-table`, places [5, 4, 3, 2, 1, 0], up to [9 … 0] | Every place, empty places, the repeat of E Z H in each group | The text alternative knows place names only up to thousands (10^4 is spoken "10^4") and an empty cell is "–"; group headings (Mio, T, E) are missing. Needs an extension before use beyond four places |
| Number line in zoom steps | `number-line`, 0–1'000'000 tick 100'000; 300'000–400'000 tick 10'000; 340'000–350'000 tick 1'000 | Order, neighbouring thousands, where a number lies roughly | One line cannot show the whole and the detail; a zoom scene would help. At most 200 ticks; marks to be read need the label "?" |
| Base-ten blocks | `base-ten-blocks` | Up to 1000 only; a thousand cube (Tausenderwürfel) is not in the scene | Beyond 1000 the blocks would be too many to draw; describe them in words (ten cubes make a bar of 10'000) |
| Size anchors (Stützpunkte) | none | A stadium with about 30'000 seats, a town of 10'000, Switzerland with about 9 million people, a square metre of millimetre paper with 1'000'000 small squares | Must be real and rounded; check figures before use |
| Money: 1000-Fr. notes | `coins` (planned) | 1'000'000 Fr. = 1000 notes of 1000 Fr. | Only as a thought picture; too many to draw |

Answers are typed numbers (separators optional) or choices; tapping a point on the line needs a new input.

## 5. Strategies and procedures

- **Reading.** From the right, mark groups of three. Read the left group with its name (tausend,
  Millionen, Milliarden), then the next group.
- **Writing a heard number.** Draw the groups first (□□□'□□□ for "…tausend …"). Fill each group with three
  digits; a short group gets zeros in front (dreissig → 030); a group not named gets 000.
- **Neighbours and steps.** Change the counted place; when it rolls over, the next place goes up by one.
- **Comparing.** Count the digits or the groups; then compare from the left.
- **Mental calculation.** Name a unit (thousand or hundred), calculate as in the range to 1000, name the
  unit again; or stepwise (70'000 − 2'000 − 500). Estimate first: 34'000 + 5'600 is about 40'000.
- **Million and Milliarde.** Count the groups of zeros: a million has two (1'000'000), a Milliarde three.

**Worked solution for `num.addsub.large`** (34'000 + 5'600): (1) "Which unit fits both?" Both are whole
hundreds: 340 H and 56 H. (2) 340 + 56 = 396 — `uses` `num.addsub1000.mental`. (3) 396 H = 39'600.
(4) Check: 34'000 + 5'000 = 39'000, so the result lies just above 39'000. **Hints**, graded: "Think in
thousands: 34 thousand plus 5 thousand 6 hundred." → "34 thousand plus 5 thousand is how much?" →
"39 thousand and 6 hundred more: write it with groups."

## 6. Typical mistakes

Notation: n = 1000·A + B with B from 0 to 999; z_x is the number of zeros at the end of x; x' = x / 10^z_x.

| Tag | Example | Thinking behind it | What helps |
|---|---|---|---|
| `num.place1e6.group-not-padded` | "zweihundertfünftausenddreissig" → 20'530 | Writes 205 and 30 side by side; the second group gets only two digits | Draw the groups first; every group after the first has three digits |
| `num.place1e6.written-as-heard` | "fünfundzwanzigtausenddreihundert" → 25'000'300 | Writes 25'000 for "fünfundzwanzigtausend", then 300 | "tausend" only marks the group; the 300 goes into the last group |
| `num.place1e6.group-digits-reversed` | "vierunddreissigtausendfünfhundertsechzig" → 43'560 | Writes the digits in the order of the German word within a group | Write the tens of each group first; read the number back |
| `num.order1e6.first-digit-only` | 98'500 □ 102'000 → ">" | Compares the first written digits, 9 against 1 | Count the digits or groups first |
| `num.order1e6.carry-not-made` | 34'999 + 1 → 34'000; 100'000 − 1 → 199'999 | The full places roll over, the next place is not changed | Place-value table: ten thousands make a new ten-thousand |
| `num.order1e6.tick-one-place-too-small` | 300'000–400'000, ticks of 10'000, mark at 370'000 → 307'000 | Takes a tick to be one place smaller than it is | From 300'000 to 400'000 are 10 ticks; 100'000 : 10 = 10'000 |
| `num.order1e6.neighbour-wrong-place` | Next full thousand after 34'560 → 40'000 | Rounds at the first digit instead of the place asked | Underline the thousands digit; only it goes up |
| `num.addsub.large.places-misaligned` | 34'000 + 5'600 → 90'000 | Adds the digits as written, 34 + 56, as if both were thousands | Name the unit: 34 thousand, 5 thousand 6 hundred |
| `num.addsub.large.smaller-from-larger` | 70'000 − 2'500 → 68'500 | 70 − 2 thousands, then "0 − 500 does not work", so 500 | Size check: more than 2'000 was taken, so less than 68'000 is left; stepwise 68'000 − 500 |
| `num.addsub.large.complement-each-digit` | 63'000 + □ = 100'000 → 47'000 | Fills every digit up to 10 | 63 + 37 = 100: the tens go up to 9, only the last digit to 10 |
| `num.place1e9.million-milliarde-confused` | "3 Milliarden" → 3'000'000 | Million and Milliarde sound alike (milione, miliardo) | Count the groups of zeros: Milliarde has three |
| `num.place1e9.decimal-point-ignored` | 2.5 Mio. → 25'000'000 | Reads 2.5 as 25 | 2.5 Mio. is 2 million and half a million |
| `num.place1e9.empty-group-dropped` | "drei Milliarden zweihundertfünfzigtausend" → 3'250'000 | No millions are named, so the millions group is left out | Draw all groups first; a group not named gets 000 |

Rules for the generator:
- `group-not-padded`: the digits of A followed by the digits of B without leading zeros (A·10^d + B, d the
  number of digits of B); only when 0 < B < 100. Typing "205'30" is refused by the number parser (groups of
  three), so the student sees a format message, not this tag.
- `written-as-heard`: the digits of 1000·A followed by the digits of B; only when B > 0.
- `group-digits-reversed`: in every group swap the tens and ones digits where both are non-zero and
  different; skip when no group qualifies.
- `first-digit-only`: compare the numbers as digit strings from the left, like words in a dictionary; only
  when the lengths differ.
- `carry-not-made`: a forward step gives the correct answer − 10^p, a backward step + 10^p, where p is the
  highest place whose digit changes; skip when the result would lose its first digit (99'000 + 1'000).
- `tick-one-place-too-small`: L + (n − L) / 10, L the largest label below n *(check: or ticks as ones?)*.
- `neighbour-wrong-place`: asked for the next (previous) multiple of 10^p, the next (previous) multiple of
  10^(p+1); only when it differs from the correct one.
- `places-misaligned`: (a' ± b') · 10^max(z_a, z_b); only when z_a ≠ z_b and the result is positive.
- `smaller-from-larger`: split both numbers at 10^(z_b + 1) into a high and a low part; the answer is
  (a_high − b_high) + |a_low − b_low|; only when a_low < b_low (63'200 − 5'600 → 58'000 + 400 = 58'400).
- `complement-each-digit`: to fill a up to a power of ten, each digit d of a' becomes 10 − d, times
  10^z_a; only when a' has at least two digits and no 0.
- `million-milliarde-confused`: x Milliarden answered as x Millionen (÷ 1000), and the other way round.
- `decimal-point-ignored`: the digits of the decimal without the point, times the unit (0.75 Mrd. →
  75'000'000'000); only when the decimal has a fractional part.
- `empty-group-dropped`: remove each group of 000 that has a non-zero group on both sides.

Leave out a bug whose value equals the correct answer or an earlier bug in this table. Size bugs on < > =
win over `num.compare20.sign-reversed`. Zero padding beyond a million is tagged
`num.place1e6.group-not-padded`, the skill where it is learned.

## 7. Good problems

- **`num.place1e6`.** (1) 1000–9999, place-value table and words. (2) 10'000–999'999 without inner zeros.
  (3) One group with an inner or leading zero (205'030, 40'007, 300'300), heard numbers. (4) Bundles
  (34 T 15 H), 1'000'000 = □ T, 10 HT = □.
- **`num.order1e6`.** (1) Neighbours and steps across one or two boundaries (34'999, 59'990 + 10,
  100'000 − 1). (2) Neighbouring thousands, ten-thousands, hundred-thousands. (3) Zoomed number lines,
  marks never on a label. (4) < > = and ordering four numbers, with different lengths (98'500, 102'000) or
  equal leading digits (345'600, 354'600).
- **`num.addsub.large`.** (1) One significant digit or two in the same unit (40'000 + 30'000, 34'000 +
  5'000). (2) Two units, no crossing (34'000 + 5'600, 39'600 − 5'600). (3) Crossing and filling up
  (34'800 + 5'600, 70'000 − 2'500, 63'000 + □ = 100'000). (4) Up to four significant digits, missing
  numbers, word problems; results below 1'000'000.
- **`num.place1e9`.** (1) 7–10 digits, reading and writing with groups. (2) Empty or padded groups
  (3'000'250'000, 2'005'000'000). (3) Unit words with one or two decimals (2.5 Mio., 0.75 Mrd.), Million
  against Milliarde. (4) Comparing sizes in context (9 Mio. people in Switzerland, 8.2 Mrd. in the world).
- **Avoid.** Pattern numbers (111'111); more than one inner zero group before level 3; results above a
  million in `num.addsub.large`; unit words with three decimals; invented precise statistics.
- **Surface forms.** Number ↔ words (heard number); place-value table → number; expanded form; zoomed
  number line; rows in steps of 1'000 or 10'000; < > =; mental calculation bare, with a missing number, as
  a word problem; find the mistake ("A child wrote 20'530. What was meant?").
- **Contexts.** A car's odometer (135'000 km), the price of a car (34'000 Fr.) or a flat (850'000 Fr.),
  museum visitors in a year, stadium seats (about 30'000), inhabitants of towns, Switzerland about
  9 million *(check)*, kWh on a meter, the Gotthard base tunnel (57 km = 57'000 m). No rankings.
- **Notation.** Always through the locale toolkit; never build separators by hand.

## 8. Ways to explain it

**A. Groups of three (first choice).** "Look at 205030. From the right, put a mark after every three digits:
205'030. The left group is 205: two hundred five thousand. The right group is 030: thirty. Every group
after the first always has three digits, even if it starts with zeros."

**B. Think in a unit.** "34'000 is 34 thousand. 5'600 is 5 thousand and 6 hundred. 34 thousand plus 5
thousand is 39 thousand; 6 hundred more is 39'600. You calculate with small numbers and keep the unit."

**C. Zoom and anchors.** "On a line from 0 to a million, 370'000 lies a bit after the middle. Zoom into
300'000–400'000: each tick is 10'000. A big stadium has about 30'000 seats; a million is more than thirty
full stadiums."

## 9. Vocabulary

| EN | DE | FR | IT | RM *(check all)* |
|---|---|---|---|---|
| thousand, ten thousand, hundred thousand | Tausender, Zehntausender, Hunderttausender | unités de mille, dizaines de mille, centaines de mille | migliaia, decine di migliaia, centinaia di migliaia | millers, diesch millers, tschient millers |
| million, billion (10^9) | Million (Mio.), Milliarde (Mrd.) | million, milliard | milione, miliardo | milliun, milliarda |
| 10^12 (false friend) | Billion | billion | bilione | billiun |
| group of three digits | Dreiergruppe | classe, tranche de trois chiffres | classe, gruppo di tre cifre | gruppa da trais cifras |
| thousands separator | Tausendertrennzeichen (Apostroph) | espace (séparateur des milliers) | apostrofo | apostrof |
| neighbouring thousand | Nachbartausender | millier voisin *(check)* | migliaio vicino | miller vischin |
| round number | runde Zahl | nombre rond | numero tondo | dumber radund |
| mental calculation | Kopfrechnen | calcul mental | calcolo mentale | quintar a chau |
| size anchor | Stützpunkt, Grössenvorstellung | point de repère | punto di riferimento | punct da referenza |

## 10. Open questions and sources

- **Graph draft.** (a) `num.order1e6` depends only on `num.place1e6`; suggest adding `num.order1000`, so the
  ordering chain (number line, comparing) stays connected. (b) `num.place1e9` uses unit words with decimals
  (2.5 Mio.); suggest adding `dec.place-value` as a prerequisite, or moving that stage to a later skill.
  (c) Years look right against LP21 (orientation point end of year 4; billion in cycle 3).
- **Scenes.** The place-value table needs place names above thousands, group headings and a spoken word for
  empty cells; a zoom number line would serve this topic and `num.order1000`.
- **Four-digit numbers.** The app writes 4560 but 10'000. Do Swiss year-4 textbooks write 4'560 when
  they introduce the thousands? If yes, a teaching option may be needed *(check)*.
- **Input.** "205'30" is refused by the parser; its format message should explain the groups of three.
- **Words and facts.** Abbreviations in fr-CH, it-CH, rm and en; Romansh milliun, milliarda; "classe des
  millions" *(check all)*. Population, stadium and tunnel figures must be checked before use.
- **Sources read on 2026-12-04:** `docs/curriculum-notes.md`; the project's own-words map of LP21 MA.1
  (from v-fe.lehrplan.ch and zh.lehrplan.ch, read 2026-12-04); `packages/core/src/notation.ts`;
  `docs/authoring/scene-catalog.md` and `packages/pack-sdk/src/scenes.ts`; the theory note of
  `num.add-sub-1000`. Everything else is general knowledge. Not yet reviewed by a teacher.
- Phase 4 build (2026-12-05), where the generators differ from the text above:
  - Heard numbers are written as group values with their group word ("205 Tausend 30", "3 Milliarden
    250 Tausend"), not as number words: there is no number-word helper, and Swiss French (septante,
    huitante) and Romansh number words need native checks. Spoken aloud they sound like the number.
    Number words for the prompts are open for the teacher and the native reviewers (G3, G4).
  - Unit words: de-CH writes "Mio." and "Mrd." (spoken in full); fr-CH, it-CH, en and rm write the full
    words, because their abbreviations are unchecked (see above). A sentence never ends on "Mio." or
    "Mrd.", so no double full stop appears.
  - `num.place1e6`: P1 four-digit numbers (table, heard, value of a digit), P2 five and six digits
    without zeros, P3 a zero inside a group (heard and table), P4 bundles (34 T 15 H, up to 29 small
    units) and the million (1'000'000 = □ T, 1000 T = □). A digit's value is asked only for a digit that
    occurs once. `group-digits-reversed` is offered in every locale; outside German its feedback says
    "write the digits in the order you say them".
  - `num.order1e6`: P1 steps of 1 to 10'000 across a boundary, P2 the next or previous full thousand,
    ten-thousand or hundred-thousand, P3 zoomed lines (ticks 100'000, 10'000, 1'000; the mark never on
    a label), P4 < > = as a choice and "largest / smallest of four" as a choice. `neighbour-wrong-place`
    is not offered when it would give 0; `tick-one-place-too-small` uses the label below (the open
    *(check)* in section 6 stays).
  - `num.addsub.large`: results up to and including 1'000'000 (filling up to a million is allowed).
    P3 has 30 % filling up (a + □ = 10^k); P4 has 20 % missing numbers and 30 % word problems: an odometer
    (service at most 300'000 km), museum visitors, and a town's playground (20'000–300'000 Fr.). The
    worked solution names `num.addsub1000.mental` with `uses`, without a sub-step (that skill has no
    generator yet).
  - `num.place1e9`: P1 reading 7–10 digits (heard, value of a digit) without short groups, P2 empty or
    short groups, P3 unit words with one or two decimals both ways (2.5 Mio. → digits; 4'400'000 → □ Mio.
    with a decimal keypad), P4 comparing amounts (Mrd. against Mio., Mio. with a decimal against a
    number) as < > =. No real statistics are used.
  - Section 8 C says 370'000 lies "a bit after the middle" of 0–1'000'000; it lies before the middle,
    and the lesson says so.
  - Lessons: `num.place1e6.groups` (A), `num.place1e6.table` (second variant of the key skill: the
    table, 1000 T = 1 Mio. and bundles), `num.order1e6.zoom` (C with comparing),
    `num.addsub.large.unit` (B and stepwise), `num.place1e9.groups` (groups, unit words, the false friend
    billion).
  - Uses cards as in section 11; the electricity meter is shown as an example reading (usage *(check)*),
    and the journalist card leaves out the population figure.

## 11. Where it is used

| Years | Who | Situation | Numbers | Source |
|---|---|---|---|---|
| 4–5 | Everyday life | Reading the price of a used car and the kilometres it has driven | 14'500 Fr., 135'000 km | common knowledge |
| 4–6 | Automobil-Mechatronikerin EFZ | The next big service is due at 150'000 km; the odometer shows 135'000 km | 150'000 − 135'000 = 15'000 | common knowledge |
| 4–6 | Elektroinstallateur EFZ | Reads an electricity meter at 34'560 kWh, a year after 30'060 kWh: the household used 4'500 kWh | 34'560 − 30'060 | common knowledge *(check usage)* |
| 5–7 | Kaufmann EFZ (Gemeindeverwaltung) | Enters a school renovation of 2.4 Mio. Fr. in the budget table as 2'400'000 | 2.4 Mio. = 2'400'000 | common knowledge |
| 7–9 | Journalistin (after studies or a journalism school) | Turns "3 billion" in an English report into "3 Milliarden" and writes that Switzerland has about 9 million inhabitants | 10^9, 9'000'000 | common knowledge *(check figure)* |
