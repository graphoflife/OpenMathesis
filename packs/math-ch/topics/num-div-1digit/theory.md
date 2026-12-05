---
topic: num.div-1digit
title: Dividing by a one-digit number
title_de: Halbschriftliches Dividieren durch einstellige Zahlen
area: MA.1
years: [3, 4]
lp21: [MA.1.A.3.e, MA.1.A.4.e, MA.1.B.2.e]
skills: [num.div.place, num.div1.semi, num.div1.remainder]
status: draft
---

## 1. The mathematics

a : d = q means q · d = a. The dividend (Dividend) a is divided by the divisor (Divisor) d; the result q is
the quotient (Quotient). Here d is 2–9 and a has two to four digits.

- **Whole tens, hundreds and thousands (`num.div.place`).** 240 : 6 = 40, because 240 is 24 tens and
  24 tens : 6 = 4 tens. 3500 : 7 = 500, because 3500 is 35 hundreds and 35 hundreds : 7 = 5 hundreds. The
  times-table fact gives the digit, the unit gives the size. A hidden zero needs care: 4000 : 8 = 500,
  since 4000 is 40 hundreds and 40 : 8 = 5. Check by multiplying back: 500 · 8 = 4000.
- **Split the dividend.** If a = a₁ + a₂ + a₃, then a : d = a₁ : d + a₂ : d + a₃ : d. Reason: sharing
  Fr. 456 among 3 children can be done in rounds. First each gets 100 (300 are gone), then each gets 50
  (150 more), then each gets 2 (the last 6). Each child has 100 + 50 + 2 = 152.
- **Which parts.** The parts must be multiples of d that are easy to divide: 300 = 100 · 3, 150 = 50 · 3.
  Splitting by place value (400 + 50 + 6) only works when each digit is a multiple of d (84 : 4 = 80 : 4 +
  4 : 4). Otherwise part of each place is left over and must move on to the next part.
- **Only the dividend is split.** 456 : 6 is not 456 : 3 + 456 : 3. Splitting the divisor does not work.
- **Remainder (Rest).** If no multiple of d hits a exactly, a = q · d + r with 0 ≤ r < d. Written
  38 : 7 = 5 R 3, because 5 · 7 + 3 = 38. The remainder must be smaller than d; otherwise one more group
  would fit. The remainder is part of the answer, not an extra.
- **Careful with "=".** 38 : 7 = 5 R 3 and 33 : 6 = 5 R 3 have the same written result but are not equal
  divisions. Never chain a remainder result into a further "=". The equation form 38 = 5 · 7 + 3 is
  always exact and is the best check.
- **Check (Probe).** Multiply back: 152 · 3 = 456; with remainder 152 · 3 + 1 = 457.

Semi-written layout (one line per part, then the sum):

```
456 : 3 = 152
300 : 3 = 100
150 : 3 =  50
  6 : 3 =   2
```

## 2. Place in the curriculum

- **Before:** all multiplication and division facts (`num.mul.facts`, `num.div.facts`); tens facts and
  their inverse (`num.mul.tens`: 150 : 3 = 50); place value to 1000 and to 10'000; addition of the parts.
  Dividing whole tens, hundreds and thousands (`num.div.place`: 240 : 6, 3500 : 7) is now the first skill
  of this topic and a prerequisite of `num.div1.semi`.
- **After:** written division (schriftliches Dividieren; not required by LP21, offered as `extended`);
  division by two-digit numbers and by tens; division of decimals; fractions as division (3 : 4 = 3/4);
  divisibility and divisors (`num.divisibility`, `num.divisors`); mean value.
- **School year:** LP21 asks for division of natural numbers by a one-digit divisor, mentally or with own
  written steps, with an orientation point at the end of year 4 (MA.1.A.3.e). Explaining why a division
  leaves a remainder by the inverse operation is in cycle 2 (MA.1.B.2.e). Proposed: two-digit dividends at
  the end of year 3, three- and four-digit dividends and remainders in year 4. *(check: curriculum notes
  place semi-written division in year 4 only)* `num.div.place` at 4.1, just before `num.div1.semi` (4.2).
  Division as the inverse of multiplication and the link between the times table and the tens times
  table (MA.1.A.4.e) carry `num.div.place`; now in `lp21:`.
- **Tier:** basic, all three skills. Four-digit dividends and quotients with a zero digit are the top level.

## 3. How understanding develops

1. Tens and hundreds from facts: 80 : 4 = 20, 240 : 6 = 40, 600 : 3 = 200 (prerequisite, warm-up level).
2. Two-digit dividend, each digit divisible: 48 : 4, 69 : 3, 86 : 2. Splitting by place value works.
3. Two-digit dividend, split into multiples: 72 : 3 = 60 : 3 + 12 : 3 = 24; 96 : 4; 84 : 6; 91 : 7.
4. Three-digit dividend, divisors 3–9: 456 : 3, 738 : 6, 952 : 7. Two or three parts.
5. Quotient with a zero digit and four-digit dividends: 618 : 6 = 103, 832 : 8 = 104, 2'436 : 4 = 609.

Remainders:
- R1. Facts with remainder, dividend up to 89: 38 : 7 = 5 R 3.
- R2. Semi-written with remainder: 457 : 3 = 152 R 1.
- R3. The remainder in a story: round up (27 children, 4 per cabin → 7 cabins), round down (27 francs,
  tickets at 4 francs → 6 tickets), or share the rest.

Stages 1–5 are the levels of `num.div1.semi`; R1–R3 are the levels of `num.div1.remainder`. In the
generator, stage 1 keeps the dividend below 1000 (hundreds only for d ≤ 4: 600 : 3, 800 : 4), and stage 5
draws half of its items with a zero digit in the quotient and half with a four-digit dividend.

Levels of `num.div.place` (stage 1 taken further; stage 1 stays the warm-up level of `num.div1.semi`):
P1 tens (80 : 4 = 20, 240 : 6 = 40, 560 : 8 = 70) · P2 hundreds (600 : 3, 2400 : 6, 3500 : 7) · P3 hidden
zero (300 : 6 = 50, 2000 : 5 = 400, 4000 : 8 = 500) · P4 thousands from one-digit facts (8000 : 4 = 2000),
missing dividend or divisor (□ : 7 = 500, 3500 : □ = 500), all mixed.

## 4. Models and representations

| Model | Scene | Shows well | Breaks down |
|---|---|---|---|
| Sharing notes and coins among children | `coins` | Verteilen in rounds: 100-franc notes first, then 10s, then 1s; exchanging a leftover note | Only for sharing; slow for large divisors |
| Hundreds, tens and ones blocks shared out | `base-ten-blocks` | Why leftovers of one place move to the next (a leftover hundred becomes 10 tens) | Leads to the written algorithm more than to smart splitting |
| Jumps of known multiples | `empty-number-line` | Aufteilen: from 0, jump 300 (100 threes), 150 (50 threes), 6 (2 threes); the remainder is the gap at the end | Needs the student to choose the jumps |
| Rectangle with one known side | `area-model` | Division as the missing side: area 456, side 3, cut into areas 300, 150, 6 with widths 100, 50, 2 | Abstract in year 3; better as a second view |
| Rows of dots | `dot-array` | R1: 38 dots in rows of 7 give 5 full rows and 3 left over | Only small dividends |
| Place-value table | `place-value-table` | Place value of the partial quotients (50, not 5) | Invites digit-by-digit division and its errors |

Start with money for sharing (familiar, exchanging is natural), use the empty number line for grouping and
remainders, and the rectangle as the second explanation.

Built (phase 4, scene catalog v2; there is still no coins scene): the generator's split step shows the
jumps on an empty `number-line` (`empty: true`), labelled 100 · 3, 50 · 3, 2 · 3; with a remainder the
last mark stands at the dividend and the gap is the remainder. The lessons tell the money story in words
with the same picture; the second lesson of `num.div1.semi` is the rectangle with one known side
(`area-model`). Each part step ("15 tens : 3 = 5 tens") expands into the times-table fact with a missing
factor (□ · 3 = 15, `num.mul.core` or `num.mul.facts`), following "think the multiplication".

For `num.div.place`: `base-ten-blocks` show the units dealt into d groups (240 : 6 as 6 groups of 4 rods)
when d ≤ 6 and the unit is tens or hundreds; thousands have no picture. The money story (3500 Fr. in
100-Fr. notes) is told in words in the lesson. `num.div1.remainder` shows a fact with remainder as a
`dot-field` with rows of d (5 full rows of 7 and 3 dots in the last row).

## 5. Strategies and procedures

- **Divide with the unit (`num.div.place`).** Say the dividend in tens or hundreds so that a times-table
  fact appears: 3500 = 35 hundreds, 35 : 7 = 5, so 5 hundreds. "Cover the zeros" is a shortcut only after
  the unit way is secure; it fails at hidden zeros (4000 : 8). Check the size by multiplying back.
- **Split into easy multiples (teach first).** Take the largest easy multiple of d (a hundreds or tens
  multiple), then the next, until the rest is a fact: 456 : 3 → 300 + 150 + 6.
- **Take away chunks.** 456 − 300 = 156; 156 − 150 = 6; 6 − 6 = 0; quotient 100 + 50 + 2. Same idea,
  written as subtraction; good for remainders, because what is left at the end is the remainder.
- **One smart split.** Use a nearby multiple: 456 = 450 + 6, so 150 + 2. Better when a fact is visible.
- **Multiply up (ergänzen).** 3 · 100 = 300, 3 · 150 = 450, 3 · 152 = 456.
- **Halve repeatedly** for d = 2, 4, 8: 456 : 4 = 228 : 2 = 114. An alternative, not the main method.
- **Estimate first.** 456 : 3 lies between 100 (300 : 3) and 200 (600 : 3). Check by multiplying back.
- **Remainder.** Find the largest multiple of d not above a; the difference is the remainder; check r < d.

## 6. Typical mistakes

| Tag | Example | Thinking behind it | What helps |
|---|---|---|---|
| `num.div1.semi.dropped-part-remainder` | 456 : 3 = 112 | Splits by place value (400 + 50 + 6), divides each part as far as it goes, forgets what is left. Rule: answer = Σ ⌊digit / d⌋ · place value | Split into multiples of 3 (300 + 150 + 6); multiply back: 112 · 3 = 336 |
| `num.div1.semi.tens-as-ones` | 456 : 3 = 107 | Wrote 150 : 3 = 5 instead of 50. Rule: answer = q − 9 · t, where t is the tens digit of q (t ≠ 0) | Say "15 tens : 3 = 5 tens = 50"; estimate first |
| `num.div1.semi.zero-dropped` | 624 : 6 = 14 | Works digit by digit and skips the place where d does not fit. Rule: answer = q with its zero digits removed (only if q has one) | Estimate: 624 : 6 is more than 100; write 600 : 6 = 100 as a part |
| `num.div1.remainder.too-large` | 38 : 7 = 4 R 10 | Stopped one group too early. Rule: answer = (q − 1) R (r + d) | "Does another 7 fit into 10?" The remainder must be smaller than 7 |
| `num.div1.remainder.dropped` | 38 : 7 = 5 | Thinks the leftover does not count. Rule: answer = q with no remainder or remainder 0 (bare items) | Multiply back: 5 · 7 = 35, 3 are missing |
| `num.div1.remainder.context-not-rounded-up` | 27 children, 4 per cabin: "6 cabins" | Gives the quotient where the story needs one more. Rule: answer = q in a round-up story | Act it out: 3 children are still waiting |
| `num.div.place.zero-dropped` | 240 : 6 = 4; 3500 : 7 = 50 | Divides the fact and loses the unit, or drops one zero. Rule: answer = q / 10; for a missing dividend (□ : 7 = 500), answer = dividend / 10 | Say the unit: 24 tens : 6 = 4 tens; multiply back: 4 · 6 = 24, not 240 |
| `num.div.place.hidden-zero-copied` | 4000 : 8 = 5000 | Covers all zeros, uses 40 : 8 = 5, then puts all three zeros back. Rule: answer = q · 10, only when the fact's dividend ends in 0 (40 : 8, 30 : 6, 20 : 5) | 4000 is 40 hundreds; 40 hundreds : 8 = 5 hundreds; multiply back: 5000 · 8 is far too large |

If two rules give the same number, the first row wins. `num.div1.semi.tens-as-ones` assumes the
canonical split (largest multiple of 100 · d, then of 10 · d, then of d); a student's own split may
differ, so the tag only fires when the wrong answer matches.

## 7. Good problems

- **Numbers.** Build from the result: choose d (2–9) and q, then a = q · d (+ r). Stage 2: q 11–49 with
  every digit of a divisible by d. Stage 3: a ≤ 99, q ≥ 12, not every digit divisible. Stage 4: a 100–999, q ≥ 20, at least one digit
  of a not divisible by d. Stage 5: q with a zero digit (103, 104, 609) and a up to 9'999 (LP21: up to four
  digits). R1: a ≤ 89, q 2–9, r 1 to d − 1, roughly evenly spread.
- **`num.div.place`.** d 2–9; a times-table fact q₀ · d with q₀ 2–9; dividend = fact · 10 (P1, up to 810),
  · 100 (P2, up to 8'100) or · 1000 only for one-digit facts (P4: 8'000 : 4, 6'000 : 3). About a third
  hidden-zero items from P3 on. Avoid facts outside the times table (4200 : 8), remainders, and d = 1.
- **Satisfying.** Operative packages with a pattern: 369 : 3, 396 : 3, 639 : 3; 128 : 4, 256 : 4, 512 : 4
  (double the dividend, double the quotient). Results that check neatly by multiplying back.
- **Avoid.** d = 1; q = 1; a < d (0 R a) except as a deliberate item; d = 2 above stage 2 (it is only
  halving); stage 3+ items where every digit is divisible (then nothing is practised); remainders before
  stage R1; any division by 0.
- **Surface forms.** Bare; the semi-written layout with some parts given and some empty; missing part
  (456 : 3 = 300 : 3 + □ : 3 + 6 : 3); choose a good split from three offered; estimate ("more or less
  than 100?"); true or false with a check by multiplying back; word problems for aufteilen and verteilen.
- **Notation.** de-CH writes 2'436 : 4; the remainder as "R" (an LP21 example writes 100 : 9 = 11 R1).
  fr-CH and it-CH likely spell it out ("reste", "resto") *(check per region)*; rm "R" *(check)*; en "R".
  The answer input has two fields, quotient and remainder, so the notation only affects rendering.
- **Contexts.** Sharing the class fund (Klassenkasse) among 3 projects; 96 pupils on a Schulreise in groups
  of 8; packing 456 eggs in boxes of 6; a cable car (Gondelbahn) with 4 seats per cabin; tables of 6 in the
  Skilager; sharing a bag of 75 Guetzli among 6 children. Names from the diverse pool (Lea, Arben, Chiara,
  Noah, Elif, Luca).

## 8. Ways to explain it

**A. Sharing money in rounds (first choice).** "Three children share Fr. 456. First give each child a
100-franc note: 300 are gone, 156 are left. Now give each 50 francs: 150 more are gone, 6 are left. Each
gets 2 francs more. Each child has 100 + 50 + 2 = 152 francs."

**B. Big jumps on the empty number line.** "How many threes fit into 456? A hundred threes are 300, that
is one big jump. From 300 to 456 are 156; fifty threes are 150. 6 are left: two threes. Altogether
100 + 50 + 2 = 152 threes."

**C. The missing side.** "A rectangle has area 456 and one side 3. Cut it into pieces you can divide
easily: 300, 150 and 6. Their widths are 100, 50 and 2. The whole width is 152."

**D. What is left over.** "38 : 7. Go along the seven row: 35 is the last one before 38. That is 5 sevens,
and 3 are left. 3 is less than 7, so no more seven fits: 38 : 7 = 5 R 3. Check: 5 · 7 + 3 = 38."

**E. Units make it a fact (`num.div.place`).** "3500 Fr. in 100-franc notes are 35 notes. Share 35 notes
among 7 people: each gets 5 notes. 5 notes are 500 Fr. So 3500 : 7 = 500."

## 9. Vocabulary

| EN | DE | FR | IT | RM *(check all)* |
|---|---|---|---|---|
| division | Division | division | divisione | divisiun |
| dividend | Dividend | dividende | dividendo | dividend |
| divisor | Divisor | diviseur | divisore | divisur |
| quotient | Quotient | quotient | quoziente | quozient |
| remainder | Rest | reste | resto | rest |
| semi-written | halbschriftlich | calcul réfléchi avec traces écrites *(check)* | calcolo semiscritto *(check)* | mez en scrit |
| split | zerlegen | décomposer | scomporre | decumponer |
| part, partial result | Teilaufgabe, Teilergebnis | calcul partiel, résultat partiel | calcolo parziale, risultato parziale | quint parzial |
| share out | verteilen | partager | distribuire | distribuir |
| make groups of | aufteilen | grouper par *(check)* | raggruppare per *(check)* | gruppar |
| check by multiplying back | Probe, Umkehraufgabe | preuve par la multiplication *(check)* | prova con la moltiplicazione | cumprova |
| estimate | überschlagen | estimer | stimare | stimar |
| exchange (one hundred for ten tens) | wechseln, entbündeln | échanger | cambiare | barattar |
| whole tens, hundreds, thousands | Zehner-, Hunderter-, Tausenderzahlen | dizaines, centaines, milliers entiers *(check)* | decine, centinaia, migliaia intere | dieschinas, tschientainas, millieras entiras |
| hidden zero | versteckte Null | zéro caché *(check)* | zero nascosto *(check)* | nulla zuppada |

## 10. Open questions and sources

- LP21 codes were checked on zh.lehrplan.ch and lu.lehrplan.ch on 2026-12-04 through page summaries:
  MA.1.A.3.e (one-digit divisor, mentally or with own written steps, orientation point after it) and
  MA.1.B.2.e (justify a remainder by the inverse operation). LP21 does not use the word "halbschriftlich";
  it speaks of noting one's own steps. A person should confirm the step letters on the page itself.
- Years: the topic is set to 3–4; the curriculum notes say 4. Does year 3 already practise 72 : 3 in the
  common textbooks? *(check)*
- Remainder notation in Romandie, Ticino and Romansh schools: "R", "r", "reste"/"resto", or only the
  equation form? *(check per region)*
- Should interpreting the remainder in stories (R3) be its own skill?
- Is `num.div1.semi.zero-dropped` common in semi-written work, or mostly in the written algorithm?
- Scene names refer to the planned scene catalog and must match it once it exists.
- Phase 4 update (2026-12-04): new skill `num.div.place`, a prerequisite of `num.div1.semi`. MA.1.A.4.e
  added from the project's LP21 MA.1 map (own-words paraphrase of v-fe.lehrplan.ch and zh.lehrplan.ch,
  read 2026-12-04).
- Overlap: stage 1 of this note (warm-up level of `num.div1.semi`) and level 4 of `num.mul.tens`
  (240 : 6, 420 : 7) already ask such divisions. With `num.div.place` in the graph, the inverse tens facts
  could leave the top level of `num.mul.tens`, which answers the open question in the times-tables note
  *(check)*.
- `num.div.place` is placed at 4.1 while `num.mul.tens` (its prerequisite) is at 3.6; the two-digit P1
  items would suit late year 3 as well *(check)*.
- Also read 2026-12-04: docs/curriculum-notes.md and the phase 4 skill graph draft.
- Phase 4 build (2026-12-05), where the generators differ from the text above:
  - `num.div.place`: P3 draws half of its items with a hidden zero (the level is about it), P4 a third;
    P4 has a quarter thousands items (one-digit facts only) and half missing-number items (dividend or
    divisor). Missing-divisor items have no bug tag (no rule in section 6).
  - `num.div1.remainder`: divisors 3–9 at all levels (with 2 the remainder is always 1). R3 uses R1
    numbers (dividend up to 89) in five stories: cabins and tables (round up), entry tickets and bags of
    Guetzli (round down), marbles shared out (asks the remainder). Prompts of R1 and R2 say "with a
    remainder". The notation is "R" in de-CH, en and rm (spoken "Rest", "remainder", "rest"), ", reste" in
    fr-CH and ", resto" in it-CH *(check per region, as above)*.
  - The second lesson of the key skill `num.div1.semi` is the missing side of a rectangle (section 8 C).
  - Uses cards: the holiday flat, the class fund, the cable car, the Zopf dough and the farm shop. The
    Schreiner card (boards must be subtracted first) and the Logistikerin card are left out for now.
- Written from general knowledge of mathematics teaching, not from a specific textbook. Not yet reviewed
  by a teacher.

## 11. Where it is used

| Years | Who | Situation | Numbers | Source |
|---|---|---|---|---|
| 3–4 | Everyday: holiday | Six friends rent a holiday flat for 2400 Fr. and share the cost | 2400 : 6 = 400 Fr. each | common knowledge |
| 3–4 | Everyday: school | The class fund of 456 Fr. is shared among 3 projects | 456 : 3 = 152 Fr. | common knowledge |
| 4 | Everyday: cable car | 27 children, 4 seats per cabin: how many cabins? | 27 : 4 = 6 R 3, so 7 cabins | common knowledge |
| 4 | Trade: Bäckerin-Konditorin-Confiseurin EFZ | Divides 3000 g of Zopf dough into 6 Zöpfe of equal weight | 3000 : 6 = 500 g | common knowledge (500 g is a usual Zopf size) |
| 4 | Trade: Landwirt EFZ with a farm shop | Packs 480 eggs into boxes of 6 | 480 : 6 = 80 boxes | common knowledge |
| 4 | Trade: Schreiner EFZ | Divides a 2400 mm wide cupboard into 4 equal compartments | 2400 : 4 = 600 mm, before subtracting the board thicknesses | common knowledge *(check: real plans subtract the boards first)* |
| 4 | Trade: Logistikerin EFZ | Spreads 1250 kg of goods evenly over 5 pallets | 1250 : 5 = 250 kg | common knowledge |
