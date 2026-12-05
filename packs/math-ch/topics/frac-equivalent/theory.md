---
topic: frac.equivalent
title: "Equivalent fractions: expanding and reducing"
title_de: Brüche erweitern und kürzen
area: MA.1
years: [5, 6]
lp21: [MA.1.A.2.g, MA.1.A.3.f, MA.1.C.2.g]
skills: [frac.expand, frac.reduce, frac.compare]
status: draft
---

## 1. The mathematics

A fraction a/b is a number: a parts of a whole that is cut into b equal parts. Different fractions can name
the same number. 3/4, 6/8 and 15/20 are equal (gleichwertig): they mark the same point on the number line.

- **Expanding (erweitern).** Multiply numerator and denominator by the same natural number k ≥ 2:
  a/b = (a·k)/(b·k). Why the value stays: every part is cut into k equal smaller parts, so the whole has
  k times as many parts and k times as many are taken. Example: 3/4 = 15/20 (k = 5).
- **Expanding to a given denominator.** 3/4 = ?/20 works because 20 is a multiple of 4. The factor
  (Erweiterungszahl) is 20 : 4 = 5, so the numerator is 3·5 = 15. If the target is not a multiple of the
  denominator (3/4 = ?/10), there is no answer in natural numbers; such items are not posed.
- **Reducing (kürzen).** Divide numerator and denominator by a common divisor k: (a : k)/(b : k). It is
  expanding backwards: k small parts are joined into one larger part. 18/24 = 9/12 (k = 2) = 3/4 (k = 3).
- **Fully reduced (vollständig gekürzt).** Numerator and denominator have no common divisor except 1.
  Dividing by the greatest common divisor (ggT) gets there in one step: ggT(18, 24) = 6, so 18/24 = 3/4.
  Reducing step by step by any common divisors reaches the same fraction. Every fraction has exactly one
  fully reduced form; only the number of steps differs.
- **Comparing (vergleichen).** Same denominator: compare the numerators (3/8 < 5/8). Same numerator: the
  larger denominator means smaller parts (3/5 < 3/4). Otherwise expand both to a common denominator
  (2/3 = 8/12 and 3/4 = 9/12, so 2/3 < 3/4) or compare each with a benchmark such as 1/2 or 1.
- **Equality test.** a/b = c/d exactly when a·d = b·c. A check for authors and for extended items, not
  the first thing to teach. *(check whether Swiss textbooks use it in years 5–6)*

The German words mislead: kürzen ("shorten") does not make the fraction smaller and erweitern ("widen")
does not make it larger. Only the numbers change, never the value. Adding the same number above and below
does change the value (3/4 ≠ 4/5); only multiplying or dividing both keeps it.

## 2. Place in the curriculum

- **Before:** a fraction as part of a whole: `frac.parts` (topic `frac.basics`, year 4.6) is now a
  prerequisite of `frac.expand`, so expanding starts from shaded parts a student can already name
  (3 of 4 equal parts is 3/4); a fraction as a point on the number line (`frac.number-line`, 5.2);
  multiplication and division facts; divisors, multiples and the divisibility rules for 2, 3, 5 and 10
  (topic `num.multiples-divisors`).
- **Inside the topic:** `frac.expand` first; `frac.reduce` as its reverse; `frac.compare` uses both.
- **Sub-skills in worked solutions:** the factor is a division fact (20 : 4); reducing by the gcd expands
  into `num.gcd`; the common denominator for comparing expands into `num.lcm`.
- **After:** `frac.add-sub`, which lists `frac.expand` and `frac.reduce` as prerequisites; fraction ↔
  decimal ↔ percent through denominators 10 and 100 (3/4 = 75/100 = 0.75 = 75 %; topic `frac.convert`:
  `frac.to-dec` lists `frac.expand`, `dec.to-frac` lists `frac.reduce`); `frac.mul.whole` and
  `pow.negative`, which list `frac.reduce`; ratios and proportional reasoning; reducing fractions with
  variables (extended, cycle 3).
- **School year:** 5–6 *(check)*. curriculum-notes puts gcd and lcm in year 6, so in year 5 students reduce
  step by step with small common divisors; reducing by the gcd in one step follows once `num.gcd` is known.
- **Tier:** basic with the denominators LP21 lists in MA.1.A.3.f: 2, 3, 4, 5, 6, 8, 10, 20, 50, 100. Other
  denominators (12, 15, 24, 36 …), common divisors of 7 or more and the cross-product test are extended
  *(check)*.
- **LP21:** MA.1.A.3.f (expanding and reducing, cycle 2 Grundanspruch) and MA.1.A.2.g (ordering
  fractions) for the skills; MA.1.C.2.g for showing fractions with denominators up to 10 as rectangle,
  circle and number line, the pictures of section 4. The project's LP21 map puts the list of
  denominators under MA.1.A.1.h (converting, with 1000) and MA.1.C.2.g (2 to 10), not under A.3.f
  *(check which step names the list above)*.

## 3. How understanding develops

The order across the topic: the same amount under different names in a picture (halves re-cut into
quarters), then expanding without a picture, then reducing as its reverse, then comparing, which needs
both. The levels per skill, each one a teacher could name:

- `frac.expand`: (1) by a given factor, with a picture; (2) missing numerator, 3/4 = ?/20; (3) missing
  numerator or denominator (3/4 = 15/?), targets up to 100; (4) two fractions to a common denominator,
  chains (2/3 = 4/? = ?/15).
- `frac.reduce`: (1) by a given number; (2) fully, one step by 2, 5 or 10 (6/8, 15/20, 30/50); (3) fully,
  two steps or the gcd 4 to 12 (18/24, 24/36); (4) hidden divisors 3, 7, 9 (27/45, 42/56) and "Is 14/15
  fully reduced?".
- `frac.compare`: (1) same denominator or same numerator; (2) one denominator a multiple of the other
  (2/3 vs 5/6); (3) unrelated denominators, by common denominator (2/3 vs 3/4) or benchmark
  (3/7 < 1/2 < 5/8).

**As built (`frac.compare.basic`, phase 4).** Four levels, each item a choice: "Which is true:
a < b, a = b, a > b?" or "Which is larger?" (two options), and at level 4 also "Which is the largest?"
(three options). (1) same denominator (3 to 10) or same numerator (1 to 3); (2) one denominator a
multiple of the other, pairs from 2/4 to 6/12; (3) unrelated denominators from 2, 3, 4, 5, 6, 8, 10,
explained by the lowest common denominator with `num.lcm.basic` and `frac.expand.basic` as worked
sub-problems; (4) extended: benchmark one half with even denominators 6 to 16 (one fraction below, one
above a half), two equivalent fractions (2/4 vs 3/6, the "=" answer), or the largest of three fractions
with denominators from 2, 3, 4, 6, 8, 12. The benchmark and three-fraction items moved from level 3 to the
extended level 4, so that level 3 practises one method only. The fractions are proper and fully reduced,
except the two equivalent ones of level 4.

## 4. Models and representations

| Model | Scene | Shows well | Breaks down |
|---|---|---|---|
| Rectangle cut one way, then re-cut across (a chocolate bar) | `area-model` | Why expanding keeps the value: k cuts across multiply both the pieces and the shaded pieces by k. LP21 names a rectangle model for this step | Reducing is only visible if pieces are regrouped; large denominators |
| Bars of equal length, one under the other | `fraction-bars` | Equal fractions end at the same point; comparing by length | Clutter beyond about four bars or denominators above 12 |
| Number line | `number-line` | One point, several names; comparing; fractions above 1 | Does not show why the factor applies to both numbers |
| Circle | `fraction-circles` | Halves, quarters, eighths; same numerator, larger denominator gives a smaller piece (1/3 > 1/5) | Re-cutting into thirds or fifths is imprecise; avoid for expanding by 3 or 5 |

Start with `area-model` for expanding, use `fraction-bars` for equality and comparing, and end with
`number-line` as the summary picture. For reducing, animate the reverse: k pieces merge into one.

As built (phase 4): the scene catalog has `fraction-bars` and `fraction-shape` but no `area-model` or
`fraction-circles`. Comparing, the summary and the cards use `fraction-bars` only (bars of up to 60
parts); the explanation of a comparison shows both fractions as bars once they have the same
denominator.

## 5. Strategies and procedures

- **Expand to a target:** ask "4 times what is 20?", get 5, multiply the numerator by 5. Always write the
  factor on both: 3/4 = (3·5)/(4·5) = 15/20.
- **Reduce step by step:** both even → divide by 2; both end in 0 or 5 → by 5; both digit sums in the
  3-row → by 3. Repeat until no common divisor is left. Teach first (year 5): it needs only the times tables.
- **Reduce by the gcd:** find ggT(a, b) (`num.gcd`), divide once. Faster; taught once the gcd is known.
  The worked solution for 18/24 shows the sub-problem: divisors of 18 are 1, 2, 3, 6, 9, 18; of 24 are
  1, 2, 3, 4, 6, 8, 12, 24; the largest common one is 6.
- **Fully reduced?** Try 2, 3, 5 and 7 as common divisors, or check that the gcd is 1.
- **Compare:** (a) same denominator or numerator → read off; (b) common denominator via `num.lcm` or the
  product of the denominators; (c) benchmark 1/2 or 1. Teach (a), then (b), then (c) as a shortcut.
- **Check:** expand the result back by the same factor (3/4 → 18/24) or compare on the number line.

## 6. Typical mistakes

Data: a/b is the given fraction, N a target denominator, M a target numerator, g = ggT(a, b). A bug whose
value equals the correct value is dropped.

| Tag | Example | Rule for `bugs` | Thinking behind it | What helps |
|---|---|---|---|---|
| `frac.expand.den-only` | 3/4 = 3/20 | Missing numerator: a. Missing denominator: b. Two fractions: both numerators kept | Changes the denominator, keeps the count of pieces | Re-cut the rectangle and count the shaded pieces again |
| `frac.expand.additive` | 3/4 = 19/20 | Missing numerator: a + (N − b). Missing denominator: b + (M − a) | "4 became 20 by adding 16, so add 16 on top too" | Size check: 19/20 is almost a whole, 3/4 is not; ask "4 times what?" |
| `frac.expand.wrong-factor` | 1/4 and 1/6 to twelfths: 3/12 and 3/12 | Two fractions a/b, c/d to N: second numerator c·(N : b), the first factor reused | Finds one factor and uses it for both | Ask "times what?" for each denominator separately |
| `frac.reduce.one-part-only` | 18/24 = 3/24 or 18/4 | (a : g)/b and a/(b : g); with "reduce by k" use k for g; in 18/24 = 3/? the answer b | Divides only one of the two numbers | "Fewer, bigger pieces": both numbers must shrink by the same factor |
| `frac.reduce.cancel-digits` | 12/24 = 1/4; 14/42 = 1/2 | a and b two-digit with exactly one digit in common: delete that digit once from each | Takes kürzen ("shorten") literally and strikes out digits | Value check: 12 is half of 24, so the fraction is 1/2 |
| `frac.compare.larger-den-larger` | 1/3 < 1/5 | Comparison item with b ≠ d: the relation between the denominators | Whole-number thinking: 5 is more than 3 | Circles or bars: a fifth is a smaller piece than a third |

As built for `frac.compare.larger-den-larger`: in a "<, =, >" item the bug is the relation of the two
denominators (2/3 vs 7/12 → "2/3 < 7/12"); in a "larger" or "largest" item it is the fraction with the
largest denominator. The bug is dropped when that option is the correct one (3/8 vs 1/6 has no bug).

A correct but not fully reduced answer (9/12 for 18/24) is the right value in the wrong form: the checker
returns `wrongForm` ("Correct so far. Can you reduce further?"), not a bug. Comparing by the gap to the
whole (2/3 = 3/4 "because each is one piece short") is also common; it can become a tag once comparison
items with equal gaps are generated.

## 7. Good problems

- **Numbers.** Basic denominators 2, 3, 4, 5, 6, 8, 10, 20, 50, 100; 12 and 24 from level 3; others up to 100
  only as extended. Factors 2 to 6 early, up to 10 later, and 25 or 50 when expanding to 100 (3/4 = 75/100).
- **Build from the result.** Expanding: choose a/b with gcd 1 and a factor k. Reducing: choose a fully
  reduced p/q, multiply by k; k prime (2, 3, 5) for one-step items, k composite (4, 6, 8, 9, 12) where
  step-by-step reducing needs two steps; keep both numbers ≤ 100. Comparing: avoid pairs that are very close
  (7/9 vs 8/10) before level 3.
- **Satisfying.** Reductions that land on 1/2, 2/3, 3/4 or 4/5; expansions to 100 as a bridge to percent;
  a rectangle whose re-cut "just fits".
- **Avoid.** k = 1; "reduce fully" items that are already fully reduced (except "Can it be reduced?");
  a = 0 or a = b; targets that are not multiples of the denominator; the digit-cancelling coincidences
  16/64, 19/95, 26/65, 49/98 and shared final zeros (30/50), where striking out digits gives the right
  answer; common divisors of 7 or more at basic level; improper fractions before level 3.
- **Surface forms.** Missing number (3/4 = ?/20; 18/24 = 3/?); chains; "Expand 2/5 by 3"; "Write three
  fractions equal to 3/4" (open answer, checked by value); shade the same amount in a rectangle cut
  differently (widget); sort cards into groups of equal value (matching); "Is 6/9 = 8/12? Why?"; <, >, =;
  order three fractions.
- **Contexts.** A chocolate bar (Schoggitafel) of 3 × 8 pieces, 18 eaten = 3/4 of the bar; a Wähe cut into
  8 or 12 slices; a class of 20 or 24 where 15 or 18 come by bike; Fr. 1.– = 100 Rp., so 1/4 Fr. = 25/100 Fr.
  = 25 Rp.; parts of an hour (15/60 h = 1/4 h, extended because of the denominator 60).

## 8. Ways to explain it

**A. Re-cut the rectangle (first choice).** "This bar is cut into quarters and three are shaded. Now cut it
across into five strips. Every quarter becomes five small pieces: 20 pieces in all, 15 shaded. The shaded
part has not changed, so 3/4 = 15/20. More cuts multiply both numbers by the same number."

**B. Join pieces (for reducing).** "18 of 24 pieces are shaded. Put the pieces together in groups of 6:
now there are 4 big pieces and 3 are shaded. 18/24 = 3/4. Reducing makes fewer, bigger pieces of the same
chocolate."

**C. One point, many names.** "3/4, 6/8 and 15/20 sit on the same point of the number line. A fraction has
many names. The fully reduced one is the name with the smallest numbers."

**D. Same factor above and below (procedure).** "Whatever you multiply the denominator by, multiply the
numerator by the same. 4 times 5 is 20, so 3 times 5 is 15." For reducing: "18 and 24 are both even:
9/12. 9 and 12 are both in the 3-row: 3/4. 3 and 4 share no divisor: done. Faster: the largest number that
divides both is 6."

## 9. Vocabulary

| EN | DE | FR | IT | RM *(check all)* |
|---|---|---|---|---|
| fraction | Bruch | fraction | frazione | fracziun |
| numerator | Zähler | numérateur | numeratore | dumbrader |
| denominator | Nenner | dénominateur | denominatore | numnader |
| equivalent | gleichwertig | équivalent | equivalente | equivalent |
| to expand | erweitern | amplifier | amplificare *(check)* | extender |
| to reduce | kürzen | simplifier | semplificare | scursanir |
| fully reduced | vollständig gekürzt | irréductible | ridotta ai minimi termini | scursanì cumplettamain |
| common divisor | gemeinsamer Teiler | diviseur commun | divisore comune | divisur cuminaivel |
| greatest common divisor | grösster gemeinsamer Teiler (ggT) | plus grand diviseur commun (pgdc) *(check)* | massimo comune divisore (MCD) | il pli grond divisur cuminaivel |
| common denominator | gemeinsamer Nenner | dénominateur commun | denominatore comune | numnader cuminaivel |
| to compare | vergleichen | comparer | confrontare | cumparegliar |

## 10. Open questions and sources

- LP21 codes checked on v-fe.lehrplan.ch (the Lehrplan 21 template) on 2026-12-04: MA.1.A.3.f covers
  expanding, reducing, adding and subtracting fractions with a rectangle model and lists the denominators
  above; MA.1.A.2.g covers ordering such fractions. Cantonal versions, the PER (Romandie) and the Ticino
  plan are not mapped. *(check)*
- Denominators 12 and 24, used here and in frac-add-sub, are not in the LP21 list. Basic or extended in
  Swiss textbooks?
- Reducing by the gcd in year 5 or only in year 6? Is the cross-product test taught at all?
- Is digit cancelling frequent enough to keep as a tag? Is gap thinking frequent enough to add one?
- Swiss French "amplifier" and "pgdc" (France: pgcd), Italian "amplificare", and all Romansh terms need a
  native speaker.
- Scene names refer to the planned scene catalog; see the as-built note in section 4.
- Found while building `frac.compare` (phase 4): Romansh has no common abbreviation for the gcd in the
  word list, so the summary spells it out *(check)*; the club vote, gears and tablets rows of section 11
  have no card yet (four cards: bus, free throws, plan scale, video).
- LP21 codes compared on 2026-12-04 with the project's own-words map of LP21 MA.1 (built from
  v-fe.lehrplan.ch and zh.lehrplan.ch); MA.1.C.2.g added from it.
- Skill graph: comparing with a benchmark (3/7 < 1/2 < 5/8, level 3 of `frac.compare`) uses the number
  line, so `frac.compare` (5.7) could also list `frac.number-line` (5.2).
- Section 11: the trade title "Fahrradmechaniker EFZ" *(check the current name of the training)*; the
  two-thirds rule is typical of Swiss club statutes, not a law.
- Written from general knowledge of mathematics teaching and the misconception literature on fractions
  (whole-number bias, additive expanding), not from a specific textbook. Not yet reviewed by a teacher.

## 11. Where it is used

Equal fractions matter wherever a part is given in awkward numbers (20 of 60 minutes, 250 of 1000 mg)
and someone needs the simple name, or wherever two shares must be compared.

| Years | Who | Situation | Numbers | Source |
|---|---|---|---|---|
| 5–6 | Everyday: a student reading the bus timetable | The bus runs every 20 minutes: what part of an hour is that, and how many buses come in an hour? | 20/60 h = 1/3 h, three buses; 45/60 h = 3/4 h | common knowledge |
| 5–7 | Everyday: a basketball player in the school sport club | Compares her own free throws in two weeks, nobody else's | 18 of 24 = 3/4 = 15/20 against 14 of 20: the first week was better | common knowledge |
| 6–9 | Everyday: a member at a club's general assembly (Generalversammlung) | A change of the statutes needs two thirds of the votes: are 45 yes votes of 66 enough? | 2/3 = 44/66, and 45/66 > 44/66, so yes | common knowledge *(check)* |
| 7–9 | Trade: Zeichnerin EFZ, Fachrichtung Architektur | Chooses between a plan at 1:50 and one at 1:100 for drawing a detail | 1/50 = 2/100 > 1/100: a 1 m wall is 2 cm long at 1:50 and 1 cm at 1:100 | common knowledge |
| 7–9 | Trade: Fahrradmechaniker EFZ | Shows a customer which gear combinations are equally hard and which one is harder | 40/16 = 5/2 = 50/20; 34/14 = 17/7 is lighter, because 34/14 < 35/14 | common knowledge |
| 7–9 | Trade: Pharma-Assistent EFZ | A prescription says 250 mg; the tablets contain 1000 mg and have a cross-shaped score | 250/1000 = 1/4 tablet | common knowledge *(check)* |
| 8–9 | Trade: Mediamatikerin EFZ | Checks that two videos have the same aspect ratio before cutting them together | 1920/1080 = 16/9 = 1280/720; an old 1024/768 = 4/3 = 12/9 is narrower | common knowledge |

- **Which skill each row trains.** Reducing: timetable, tablets, videos. Expanding to compare: free
  throws, the club vote, gears. Plan scales are the trap of `frac.compare.larger-den-larger` in real
  life: 1:100 sounds larger than 1:50 but shows everything half as large.
- **Numbers.** Videos and gears go beyond the basic range (ggT 120 for 1920/1080); use them at level 4
  of `frac.reduce` or reduce in steps (1920/1080 → 192/108 → 16/9).
- **Something to play with.** A clock face whose 60 minutes are grouped into 2, 3, 4 or 6 equal parts;
  a screen frame to stretch until it shows 16:9. Neither is in the scene catalog yet.
- **Later mathematics.** Scale and proportional reasoning (MA.3), probabilities given as reduced
  fractions, and every topic that ends with "reduce the result".
