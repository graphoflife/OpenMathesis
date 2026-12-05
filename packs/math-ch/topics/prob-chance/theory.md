---
topic: prob.chance
title: Chance and probability
title_de: Zufall und Wahrscheinlichkeit
area: MA.3
years: [4, 8]
lp21: [MA.3.C.2, MA.3.B.1]
skills: [prob.likely, prob.count, prob.laplace, prob.tree]
status: draft
---

## 1. The mathematics

A random experiment (Zufallsexperiment) is one whose outcome (Ergebnis) cannot be predicted, although
the possible outcomes are known: rolling a die, spinning a spinner, drawing a ball from an urn without
looking. An event (Ereignis) is a set of outcomes ("an even number").

- **Words for chance.** An event is impossible (unmöglich), unlikely, likely, or certain (sicher).
  Probability puts these on a scale from 0 (impossible) to 1 (certain); 1/2 is "as likely as not".
- **Counting outcomes (Kombinatorik).** With a choices for one thing and b for another, there are
  a · b combinations (3 shirts, 4 trousers: 12 outfits), because each of the a choices combines with
  each of the b. Arranging n different things in a row: n · (n − 1) · … · 1. Pairs from n people where
  order does not matter (handshakes): n · (n − 1) : 2.
- **Laplace probability.** If all outcomes are equally likely, P(E) = number of favourable outcomes :
  number of possible outcomes (günstige : mögliche). Urn with 2 red and 3 blue balls: P(red) = 2/5.
  This needs equally likely outcomes: the sums of two dice are not (7 comes in 6 of 36 ways, 2 in 1).
- **Complement (Gegenereignis).** P(not E) = 1 − P(E).
- **Frequency.** Repeating an experiment many times, the relative frequency of an event settles near
  its probability (law of large numbers). Short runs vary a lot; a die has no memory.
- **Two stages (tree diagram, Baumdiagramm).** Multiply along a path (product rule: 3/5 of the time red
  first, and then 2/4 of those times red again: 3/5 · 2/4 = 3/10). Add the paths that belong to the same
  event (sum rule). Without replacement (ohne Zurücklegen) the second-stage fractions change.

## 2. Place in the curriculum

- **Before:** comparing numbers (`num.compare100`) for "more likely"; times tables (`num.mul.facts`) for
  counting; reducing fractions (`frac.reduce`) for probabilities; multiplying fractions (`frac.mul`) for
  trees.
- **After:** statistics and probability in upper secondary school (binomial distribution, expected
  value); genetics in biology; risk in everyday decisions.
- **School year:** chance words in years 4–5; counting outcomes in year 6; Laplace probability in year 7;
  tree diagrams in year 8 (curriculum-notes: 4–5, 7, 8 trees).
- **Romandie and Ticino:** PER treats "hasard" and probabilities in cycle 3 *(check)*; Ticino likewise.
- **Tier:** chance words, counting and Laplace are basic; tree diagrams are extended (row tier).

## 3. How understanding develops

1. Sorting events into impossible, possible, certain (year 4).
2. Comparing chances: which urn, which spinner gives the better chance? First by counting with equal
   totals, then with different totals (needs the share, not the count).
3. Systematic counting: lists, tables, small trees for outfits, codes, ice cream.
4. Probability as a fraction for one die, one urn, one spinner with equal sectors.
5. Complement, unequal sectors, two dice with a 6 × 6 table.
6. Two-stage experiments with a tree: with and without replacement, adding paths.

**Item families per skill.** (L1, L2 … are difficulty levels.)

- `prob.likely` (answer `choice`; scene `chance`): L1 impossible / possible / certain for one urn or die;
  L2 likely or unlikely (spinner mostly blue); L3 which of two urns or spinners gives the better chance,
  same total; L4 different totals (3 of 4 against 4 of 10); L5 "after four 6s in a row, is a 6 now less
  likely?".
- `prob.count` (`number`; scene `table` for two-way grids, `tree` (Rechenbaum) as a counting tree
  *(check the scene fits)*): L1 combinations of two choices (a · b, up to 6 · 6); L2 three choices;
  L3 arrangements of 3 or 4 different things; L4 codes with or without repeated digits; L5 pairs where
  order does not matter.
- `prob.laplace` (`fraction`, `reduced: true`, `mixed: forbid`; scene `chance`): L1 one die (P(4),
  P(even)); L2 urn with two or three colours; L3 spinner with equal sectors in colours; L4 complement
  ("not red"); L5 two dice, sums, with the 6 × 6 table.
- `prob.tree` (extended; `fraction` as above; scene `chance` for the urn, the tree as text with
  fraction labels *(new scene needed)*): L1 two coins or a coin and a die (equal branches);
  L2 two draws with replacement; L3 without replacement, one path; L4 an event of two paths ("one red,
  one blue"); L5 three stages or "at least one" through the complement.

## 4. Models and representations

| Model | Scene | Shows well | Breaks down |
|---|---|---|---|
| Urn (bag of balls, Säckchen) | `chance` (urn) | Favourable and possible as counts; without replacement visibly changes the bag | Large numbers of balls |
| Spinner (Glücksrad, Drehrad) | `chance` (spinner) | Probability as a share of the circle; unequal sectors | Sectors that are not simple fractions |
| Die and coin | `chance` (dice, coin) | Equally likely outcomes; two dice as a 6 × 6 grid | Suggests every experiment is fair |
| Table of outcomes | `table` | All pairs of two dice or two choices; counting cells | Three stages |
| Tree diagram | text / `tree` | Systematic counting; product and sum rule | Grows fast; three stages fill the screen |
| Probability scale 0 to 1 | `number-line` | Placing events from impossible to certain | Only rough positions for words |

## 5. Strategies and procedures

- **Compare chances:** compare the share of favourable outcomes, not the count. With different totals,
  write both as fractions with a common denominator (3/4 = 15/20, 4/10 = 8/20).
- **Count:** list systematically (fix the first choice, vary the second); use a table for two stages;
  multiply when every choice combines with every other.
- **Laplace:** check equal likelihood, count possible, count favourable, write the fraction, reduce.
- **Complement:** when "not …" or "at least one" is asked, compute the other event and subtract from 1.
- **Tree:** write the fraction on each branch, multiply along, add across; check that all paths add to 1.

## 6. Typical mistakes

| Tag | Example | Thinking behind it | What helps |
|---|---|---|---|
| `prob.likely.more-balls-better` | Urn A 3 red 1 blue, urn B 4 red 6 blue; picks B for red | Compares counts, not shares | Count the blue ones too: B has more blue than red |
| prob.likely.sector-count (not built: the chance scene draws equal sectors only) | Red half, three small blue sectors (1/8 each); picks blue | Counts sectors, not their size | Colour the area; red covers half the wheel |
| `prob.likely.possible-as-certain` | Spinner 7 of 8 sectors blue: "blue is certain" | Very likely taken as certain | Is there any way to get red? Then it is not certain |
| `prob.likely.due-outcome` | After four 6s: "a 6 is now less likely" | Believes the die balances out | The die has no memory; each roll is new |
| `prob.count.added` | 3 shirts, 4 trousers → 7 | Adds the choices | Table: every shirt with every pair of trousers |
| `prob.count.pairs-twice` | 5 children each shake hands once → 20 | Counts A–B and B–A as two | List them: Ana–Ben is the same handshake as Ben–Ana |
| `prob.count.order-ignored` | 2-digit codes from 1, 2, 3, 4, no repeats → 6 | Treats 12 and 21 as the same | 12 and 21 open different locks |
| `prob.count.repeats-allowed` | Arrange 3 different books → 27 | Allows a book twice | Once a book is on the shelf it is gone: 3 · 2 · 1 |
| `prob.laplace.odds` | 2 red, 3 blue; P(red) → 2/3 | Favourable over unfavourable | Count all balls in the bag: 5 |
| `prob.laplace.inverted` | 2 red, 3 blue; P(red) → 5/2 | Possible over favourable | A probability is never more than 1 |
| `prob.laplace.one-over-kinds` | 2 red, 3 blue; P(red) → 1/2 | Two colours, so half | More blue balls make blue more likely |
| `prob.laplace.complement-missed` | 2 red, 3 blue; P(not red) → 2/5 | Answers the event itself | "Not red" means blue here: 3/5 |
| `prob.laplace.sums-equal` | Two dice, P(sum 7) → 1/11 | Takes the 11 sums as equally likely | 6 × 6 table: 7 appears 6 times of 36 |
| `prob.tree.with-replacement` | 3 red 2 blue, two red without replacement → 9/25 | Ignores that the first ball is gone | Draw the bag after the first draw: 2 red of 4 |
| `prob.tree.denominator-kept` | Same → 6/25 | Takes one red away but not one ball | After one draw there are 4 balls |
| `prob.tree.added-along-path` | Same → 3/5 + 2/4 = 11/10 | Adds along the path | "Of the 3/5, 2/4 again": that is a product |
| `prob.tree.one-path` | One red and one blue → 3/10 | Counts only red-then-blue | Blue-then-red also counts: add both paths |
| `prob.tree.multiplied-across` | One red and one blue → 9/100 | Multiplies the two paths | Different paths are added |

Rules (urn with r favourable of n, u = n − r; choices a and b; n people or digits; two draws):

- `prob.likely.*`: `choice` options. more-balls-better: the urn with more favourable balls but the smaller
  share; sector-count: the colour with more sectors but less area; possible-as-certain: "certain" when
  the event has probability between 1/2 and 1; due-outcome: "less likely".
- `prob.count.added`: a + b. `prob.count.pairs-twice`: n(n − 1) when order does not matter.
  `prob.count.order-ignored`: n(n − 1) : 2 when order matters. `prob.count.repeats-allowed`: nᵏ for k
  places without repetition.
- `prob.laplace.odds`: r/u. `prob.laplace.inverted`: n/r. `prob.laplace.one-over-kinds`: 1 : (number of
  colours), when it differs. `prob.laplace.complement-missed`: r/n when u/n is asked.
  `prob.laplace.sums-equal`: 1/11 for one sum of two dice.
- `prob.tree.with-replacement`: (r/n)². `prob.tree.denominator-kept`: r/n · (r − 1)/n.
  `prob.tree.added-along-path`: r/n + (r − 1)/(n − 1). `prob.tree.one-path`: r/n · u/(n − 1).
  `prob.tree.multiplied-across`: the product of the two path probabilities.
- Bugs are compared as values, so 6/20 and 3/10 match the same bug. A bug equal to the correct value or
  an earlier bug is dropped.

## 7. Good problems

- **Numbers.** Urns with 2 to 12 balls in 2 or 3 colours; spinners with 2, 3, 4, 6, 8 or 12 equal
  sectors; one or two dice; counting results up to 120 (5!).
- **Satisfying.** Two urns that look different but give the same chance (2 of 3 and 4 of 6); a tree whose
  paths add to exactly 1; a 6 × 6 table that makes the 7 visible.
- **Surface forms.** Picture of the urn or spinner with a `choice`; "how many possibilities?"; "P = ?" as
  a fraction; filling a 6 × 6 table; a tree with one asked branch or path.
- **Contexts.** Drawing lots for who reads first or which group goes to which post at the Sporttag;
  choosing an ice-cream cone (2 scoops of 5 flavours); outfits for the Schulreise; lock codes for a
  bike; the weather forecast ("30 % rain" from MeteoSchweiz); the colour of a sweet drawn from a bag;
  which of four Wanderwege the class takes, decided with a spinner.
- **Avoid.** Lotto, betting, casinos, scratch cards, slot machines, prizes for winning a draw; dice with
  money at stake; urns with too many balls to picture; a Glücksrad framed as a fair-booth prize wheel.

## 8. Ways to explain it

**A. Fair share of the outcomes (first choice).** "In the bag are 5 balls, 2 of them red. If you draw many
times and always put the ball back, about 2 draws out of 5 are red. So P(red) = 2/5."

**B. The spinner as a cake.** "The red part is half of the wheel. Whatever the number of pieces, the
pointer lands on red half of the time."

**C. Count with a table.** "Write the first die on top, the second on the side. Every cell is one
outcome; there are 36. Colour the cells where the sum is 7: six cells, 6/36 = 1/6."

**D. Paths in the tree.** "Of all tries, 3/5 start with red. Of those, 2/4 go on with red. 2/4 of 3/5
is 3/5 · 2/4 = 3/10. Different paths to the same event are added."

## 9. Vocabulary

| EN | DE | FR | IT | RM *(check all)* |
|---|---|---|---|---|
| chance, randomness | Zufall | hasard | caso | casualitad |
| probability | Wahrscheinlichkeit | probabilité | probabilità | probabilitad |
| certain | sicher | certain | certo | segir |
| likely / unlikely | wahrscheinlich / unwahrscheinlich | probable / peu probable | probabile / poco probabile | probabel / improbabel |
| impossible | unmöglich | impossible | impossibile | nunpussaivel |
| outcome | Ergebnis | issue | esito | resultat |
| event | Ereignis | événement | evento | eveniment |
| favourable / possible outcomes | günstige / mögliche Ergebnisse | issues favorables / possibles | casi favorevoli / possibili | resultats favuraivels / pussaivels |
| die (dice) | Würfel | dé | dado | dad |
| spinner | Glücksrad (Drehrad) | roue *(check)* | ruota *(check)* | roda |
| urn (bag) | Urne (Säckchen) | urne (sac) | urna (sacchetto) | urna (satg) |
| tree diagram | Baumdiagramm | arbre de probabilités | diagramma ad albero | diagram da planta |
| with / without replacement | mit / ohne Zurücklegen | avec / sans remise | con / senza reimmissione | cun / senza remetter |

## 10. Open questions and sources

- LP21 codes: probability and combinatorics may be MA.3.B.2 and MA.3.C.2 rather than MA.3.B.1 *(check on
  lehrplan21.ch)*.
- `prob.count` at 6.6: Swiss textbooks count outcomes from year 5 or 6 *(check)*.
- `prob.laplace` asks for a reduced fraction; are decimals and percent (0.4, 40 %) to be accepted as
  equal? The answer spec gives `fractionExpected` for a decimal, not a mistake.
- Is "Glücksrad" acceptable given the no-gambling rule? It is the usual textbook word; the scene shows
  a plain coloured wheel without prizes *(check with a teacher)*.
- The tree diagram needs its own scene; the `tree` scene is a calculation tree *(check)*.
- Written from general knowledge; not reviewed by a teacher.

## 11. Where it is used

| Years | Who | Situation | Numbers | Source |
|---|---|---|---|---|
| 4–6 | Everyday: a class drawing lots | Who presents first: names on slips in a bag | 1/22 for each child | common knowledge |
| 6–8 | Everyday: a student with a bike lock | How many 3-digit codes exist, and why guessing is hopeless | 10 · 10 · 10 = 1000 | common knowledge |
| 7–9 | Everyday: a family planning a hike | Reads "rain probability 30 %" and decides to take a jacket | 0.3 = 3/10 | MeteoSchweiz forecasts |
| 8–9 | Trade: Laborantin EFZ (Fachrichtung Biologie) | Expects the share of offspring with a trait in a crossing experiment | Aa × Aa → 1/4 aa | Mendel's rules, biology textbooks |
| 8–9 | Trade: Produktionsmechaniker EFZ | Two checks in a row each miss 1 in 10 faults: how many faults pass both? | 1/10 · 1/10 = 1/100 | common knowledge *(check)* |

- **Later mathematics.** Binomial distribution, expected value, statistics in upper secondary school.
