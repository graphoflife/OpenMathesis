---
topic: stoch.combinatorics
title: Counting and combinatorics
title_de: Kombinatorik
area: MA.3
years: [10, 11]
lp21: []
skills: [comb.product, comb.permutation, comb.binomial, comb.mixed]
status: draft
---

## 1. The mathematics

Combinatorics counts the possibilities without listing them. Everything rests on one rule and one
correction.

- **Product rule (Produktregel, Zählprinzip).** If a choice is made in steps, with n₁ options in the
  first step, n₂ in the second (whatever was chosen first), …, there are n₁ · n₂ · … · n_k outcomes.
  Why: every first choice opens a branch with the same number of continuations (tree diagram).
  3 shirts, 4 trousers, 2 pairs of shoes: 3 · 4 · 2 = 24 outfits. Sum rule (Summenregel): if the cases
  exclude each other, add them.
- **Ordered with repetition (Variation mit Wiederholung).** k places, each from n options: n^k.
  A 4-digit PIN: 10⁴ = 10 000.
- **Arrangements of all n (Permutation).** n · (n − 1) · … · 1 = n! (n factorial, Fakultät), 0! = 1.
  8 people in a row: 8! = 40 320. Factorials grow fast: 10! = 3 628 800.
- **Ordered without repetition (Variation ohne Wiederholung).** k of n in order:
  n · (n − 1) · … · (n − k + 1) = n!/(n − k)!. Podium of 8 runners: 8 · 7 · 6 = 336.
- **Arrangements with identical objects.** n objects, a of one kind, b of another …: n!/(a! · b! · …),
  because swapping identical objects gives no new arrangement. ANANAS: 6!/(3! · 2!) = 60.
- **Unordered without repetition (Kombination).** k of n, order irrelevant: each set of k was counted
  k! times among the ordered choices, so
  C(n, k) = n!/(k! · (n − k)!) = n(n − 1)…(n − k + 1)/k!, the **binomial coefficient** (Binomial-
  koeffizient), written (n over k) and read "n tief k" or "k aus n" in German Switzerland
  *(check)*. 10 people shaking hands: C(10, 2) = 45.
- **Properties.** C(n, k) = C(n, n − k) (choosing who goes = choosing who stays);
  C(n, 0) = C(n, n) = 1; Pascal: C(n, k) = C(n − 1, k − 1) + C(n − 1, k) (a fixed person is either in
  or out); sum of row n is 2ⁿ.
- **Binomial theorem.** (a + b)ⁿ = Σ C(n, k) a^(n − k) b^k, because each term picks b from k of the n
  brackets. Coefficient of x² in (2x + 1)⁴: C(4, 2) · 2² = 24.
- **Unordered with repetition** (extended): C(n + k − 1, k). 3 scoops from 5 flavours: C(7, 3) = 35.
- **Counting in steps.** Real problems combine these: choose a group from each part and multiply;
  count the complement ("at least one" = all − none); fix the special places first. Laplace
  probabilities (prob.laplace) then follow as favourable/possible.

## 2. Place in the curriculum

- **RLP 2024:** Grundlagenfach, Lerngebiet 4 Stochastik, Teilgebiet **4.1 Kombinatorik**: counting
  principles and formulas are BfKA (basic competences); combinatorial problems in general are not.
  It prepares 4.2 Wahrscheinlichkeit (binomial distribution).
- **Before:** counting outcomes with lists and trees (`prob.count`, 6.6), Laplace probability
  (`prob.laplace`, 7.2), tree diagrams (`prob.tree`, 8.4, extended), reducing fractions
  (`frac.reduce`, 5.5) for cancelling factorials.
- **After:** probability with counts, binomial distribution (C(n, k) p^k (1 − p)^(n − k)), the
  binomial theorem in algebra and in derivatives of powers.
- **School year:** year 11 (product rule 10.9 to mixed problems 11.4).
- **Tier:** product rule, factorials, arrangements and binomial coefficients are basic (BfKA); counting
  in several steps, identical objects and repetition-combinations are extended.

## 3. How understanding develops

1. Listing and drawing trees for small cases (2 × 3 outfits); seeing the product.
2. Product rule with more steps and with repetition (codes, plates).
3. Fewer options each step: n!, then stopping after k places.
4. Order does not matter: dividing by k!; the binomial coefficient as a number on the calculator
   (nCr) and by cancelling.
5. Choosing the model: ordered or not, repetition or not.
6. Several steps, restrictions and complements; counts turned into probabilities.

## 4. Models and representations

| Model | Scene | Shows well | Breaks down |
|---|---|---|---|
| Tree diagram (Baumdiagramm) | none *(check catalog; prob.tree may have one)* | Product rule; why the branches multiply | More than ~30 leaves |
| Boxes / slots ("_ _ _ _") | none (text) | Options per place, written above each slot | Unordered choices |
| Table of pairs | `table` | Two-step choices; ordered pairs vs pairs counted twice | Three or more steps |
| Pascal's triangle | `table` *(check)* | C(n, k) and the addition rule, symmetry | n above ~12 |
| Urn model (Urnenmodell) | none (text) | The four cases: with/without order, with/without putting back | Pupils mix up "put back" and "order" |

**Item families per skill** (L1 … L5 are difficulty levels; all answers `number` unless said; large
counts are typed as plain integers).

- `comb.product`: L1 two steps, 2–6 options each (outfits, menu with starter and main); L2 three or
  four steps, 2–8 options (Menü with drink and dessert); L3 with repetition n^k: codes with n in
  {2, 10, 26} and k ≤ 6 (bike lock 10³, binary strings 2⁸); L4 with a restriction on one place
  (4-digit numbers without leading 0: 9 · 10³; even numbers; codes with distinct digits 10 · 9 · 8 · 7);
  L5 sum rule across exclusive cases (codes of length 3 or 4: 10³ + 10⁴), or "how many have at least
  one 7?" as 10⁴ − 9⁴ = 3439.
- `comb.permutation`: L1 n! for n ≤ 6 in context (people in a row); L2 n! for n ≤ 12 (10! as plain
  integer) and the row with one person fixed ((n − 1)!); L3 ordered k of n, n ≤ 20, k ≤ 4 (podium,
  president/vice/treasurer); L4 cancelling quotients 10!/8! = 90, 12!/(10! · 2!) = 66, n ≤ 15;
  L5 (extended) words with repeated letters, length ≤ 8, at most three repeated kinds (ANANAS 60,
  AABBC 30; letter strings, not locale words, see section 7), and round tables (n − 1)!.
- `comb.binomial`: L1 C(n, 2) for handshakes or matches, n ≤ 20; L2 C(n, k), n ≤ 15, k ≤ 5; L3
  symmetry and large n with small k: C(20, 18) = 190, C(42, 6) = 5 245 786 (Swiss Lotto, calculator
  nCr allowed); L4 Pascal: the missing entry of a row (`table`) or C(n, k) + C(n, k + 1) = ?;
  L5 binomial theorem: coefficient of x^k in (ax + b)ⁿ, n ≤ 6, a, b in −3…3 (answer may be negative).
- `comb.mixed` (extended): L1 one group from each of two parts: 2 of 6 women and 3 of 5 men =
  15 · 10 = 150; L2 "at least one" by complement: 4 from 10 with at least one of the 4 women:
  210 − 15 = 195; L3 roles and a group: a president and a committee of 3 from 10: 10 · C(9, 3) = 840;
  L4 Laplace probability from counts (`fraction`): 3 balls from 5 red and 4 blue, exactly 2 red:
  C(5, 2) · C(4, 1)/C(9, 3) = 40/84 = 10/21; Lotto jackpot 1/31 474 716; L5 choose the model
  (`choice` among n^k, n!/(n − k)!, C(n, k), C(n + k − 1, k)) for a described situation, and
  repetition-combinations (ice-cream scoops 35).

## 5. Strategies and procedures

- **Ask two questions:** does order matter (is "Anna, Ben" different from "Ben, Anna")? Can an option
  be used again? The answers pick the formula (table: ordered & repeat → n^k; ordered & no repeat →
  n!/(n − k)!; unordered & no repeat → C(n, k); unordered & repeat → C(n + k − 1, k)).
- **Slots first:** draw the k slots, write the number of options above each, multiply. Handle
  restricted slots (first digit, fixed person) first.
- **Unordered = ordered divided by k!.**
- **Cancel before computing:** 12!/(10! · 2!) = 12 · 11/2. Use nCr on the calculator for large n.
- **Complement** for "at least one", "not all the same".
- **Check with a small case** by listing (C(4, 2) = 6 pairs from ABCD).

## 6. Typical mistakes

| Tag | Example | Thinking behind it | What helps |
|---|---|---|---|
| `comb.product.added` | 3 shirts, 4 trousers, 2 shoes → 9 | Adds the options | Tree: each shirt opens 4 branches |
| `comb.product.power-swapped` | 4-digit PIN → 4¹⁰ = 1 048 576 | Swaps base and exponent | 10 options in each of 4 slots |
| `comb.product.restriction-ignored` | 4-digit numbers → 10 000 | Allows a leading 0 | 0123 is a 3-digit number |
| `comb.permutation.n-times-k` | Podium of 8 → 24 | Multiplies n by k | Slots: 8 · 7 · 6 |
| `comb.permutation.with-repetition` | Podium of 8 → 512 | Lets one runner take two places | Each runner once |
| `comb.permutation.factorial-subtract` | 10!/8! → 2 | Treats n!/m! as (n − m)! | Write out and cancel: 10 · 9 |
| `comb.permutation.duplicates-ignored` | ANANAS → 720 | Treats equal letters as different | Swapping the two N's gives the same word |
| `comb.binomial.ordered` | 4 of 12 → 11 880 | Counts ordered choices | Each group counted 4! = 24 times |
| `comb.binomial.k-factorial-only` | C(12, 4) → 12!/4! = 19 958 400 | Divides by k! only | Formula has (n − k)! too |
| `comb.binomial.coefficient-power-ignored` | x² in (2x + 1)⁴ → 6 | Takes C(4, 2) and forgets 2² | Each chosen 2x brings a factor 2 |
| `comb.mixed.added-cases` | 2 of 6 women and 3 of 5 men → 25 | Adds the two group counts | Each pair of women combines with each trio |
| `comb.mixed.at-least-one-fixed` | 4 of 10, at least 1 of 4 women → 336 | Fixes one woman, chooses the rest freely | Groups with two women are counted twice; use the complement |
| `comb.mixed.complement-only` | Same → 15 | Gives the "no woman" count | 15 is what you subtract |

Rules (n options or people, k chosen or slots, special subgroup of size w, parts a and b with picks
i and j, word of length n with multiplicities m₁, m₂, …):

- `comb.product.added`: n₁ + n₂ + … . `comb.product.power-swapped`: k^n, when k ≠ n.
  `comb.product.restriction-ignored`: the count without the restriction (10^k instead of 9 · 10^(k−1)).
- `comb.permutation.n-times-k`: n · k. `comb.permutation.with-repetition`: n^k.
  `comb.permutation.factorial-subtract`: (n − m)! for n!/m!. `comb.permutation.duplicates-ignored`: n!.
- `comb.binomial.ordered`: n!/(n − k)!. `comb.binomial.k-factorial-only`: n!/k! (only for n ≤ 15 so it
  stays readable). `comb.binomial.coefficient-power-ignored`: C(n, k) · b^(n − k) without a^k, or just
  C(n, k) when b = 1.
- `comb.mixed.added-cases`: C(a, i) + C(b, j). `comb.mixed.at-least-one-fixed`: w · C(n − 1, k − 1).
  `comb.mixed.complement-only`: C(n − w, k). For L4 probabilities, `comb.binomial.ordered` in the
  numerator only (numerator ordered, denominator unordered) is a further wrong fraction *(check if
  worth tagging)*.

## 7. Good problems

- **Numbers.** Products below 10⁶ at L1–L3; n ≤ 20 for factorials and ordered choices (20! is a
  19-digit integer: only in L2 as "how many digits?" if at all, so avoid); binomial coefficients up to
  C(45, 6). Answers are exact integers; no rounding.
- **Satisfying.** C(n, k) = C(n, n − k) checked by counting who stays home; Pascal's row adding to 2ⁿ;
  the Lotto odds showing why a jackpot is rare.
- **Surface forms.** Bare formula value (C(9, 4)); slots picture; word problem; "which formula fits?"
  (`choice`); Pascal row with a gap.
- **Contexts.** Outfits for a Schulreise; Menü in the Mensa; 4-digit bike-lock codes; Swiss Lotto
  (6 of 42 plus a lucky number 1–6: C(42, 6) · 6 = 31 474 716 *(check current rules)*); Jass with 36
  cards, a hand of 9: C(36, 9) = 94 143 280, and hands with exactly 4 trumps C(9, 4) · C(27, 5) =
  10 171 980; a class council (Klassenrat) with president and members; matches in a league round
  (each pair once: C(10, 2) = 45); seating order at a Fondue table (round table, (n − 1)!).
- **Words with repeated letters.** Use letter strings that are the same in every locale (ANANAS,
  BANANA, ABBA) or plain codes (AABBC), so translations do not change the
  answer.
- **Avoid.** Ambiguous wording about order ("choose 3 people for the roles" vs "for the team"); always
  say whether roles differ and whether repetition is allowed at L1–L4; at L5 the model choice is the
  point, so the wording must still be unambiguous to an adult.

## 8. Ways to explain it

**A. Slots (first choice).** "Draw one box per place. In the first box: how many choices? In the
second, after the first is taken? Multiply. 8 runners, 3 podium places: 8 · 7 · 6 = 336."

**B. Count ordered, then forget the order.** "Choosing a team of 3 from 8 is like the podium, but gold,
silver and bronze no longer matter. Every team appears 3! = 6 times among the 336 podiums, so there are
336 : 6 = 56 teams. That is C(8, 3)."

**C. Who stays home.** "Choosing 18 of 20 for the trip is the same as choosing the 2 who stay at home:
C(20, 18) = C(20, 2) = 190. Pick the smaller side."

## 9. Vocabulary

| EN | DE | FR | IT | RM *(check all)* |
|---|---|---|---|---|
| combinatorics | Kombinatorik | combinatoire (dénombrement) | calcolo combinatorio | combinatorica |
| product rule | Produktregel (Zählprinzip) | principe multiplicatif | principio di moltiplicazione | regla dal product |
| factorial | Fakultät | factorielle | fattoriale | facultad |
| permutation | Permutation | permutation | permutazione | permutaziun |
| ordered selection | Variation | arrangement | disposizione | variaziun |
| combination | Kombination | combinaison | combinazione | cumbinaziun |
| with / without repetition | mit / ohne Wiederholung (Zurücklegen) | avec / sans répétition (remise) | con / senza ripetizione (reimmissione) | cun / senza repetiziun |
| binomial coefficient | Binomialkoeffizient | coefficient binomial | coefficiente binomiale | coefficient binomial |
| Pascal's triangle | Pascalsches Dreieck | triangle de Pascal | triangolo di Tartaglia | triangul da Pascal |
| tree diagram | Baumdiagramm | arbre | diagramma ad albero | diagram da planta |
| urn model | Urnenmodell | modèle d’urne | modello dell’urna | model d’urna |

## 10. Open questions and sources

- `comb.product` sits at 10.9 while the topic says years [11, 11]; either the topic starts in year 10
  or the skill moves to 11.0 *(check; curriculum.ts is not edited here)*.
- Notation: Romandie may write C_n^k or "k parmi n" *(check)*; Ticino calls it "triangolo di Tartaglia".
  How is (n over k) read in German-speaking Gymnasien: "n tief k" or "n über k"? *(check)*
- Are words with repeated letters and repetition-combinations taught in the Grundlagenfach, or only as
  enrichment? The note puts both in extended levels *(check with a Gymnasium teacher)*.
- Swiss Lotto rules (6 of 42 plus Glückszahl 1–6) to be checked against Swisslos before use.
- Should calculators be assumed (nCr)? The proposal: yes from L3 of `comb.binomial`; earlier levels
  stay computable by hand *(check)*.
- Sources: RLP 2024 summary in docs/curriculum-notes.md section 7.2; general knowledge. Not reviewed
  by a teacher.
- **Build (2026-12-06), deviations from this note:**
  - Notation: core has no factorial or binomial expression; n! and (n over k) are LaTeX with a spoken
    form from messages. German reads (n over k) as "k aus n", English "n choose k" (open question
    above).
  - `comb.product`: L3 also has dice sequences 6^k and binary strings up to k = 8 (the note's own 2⁸
    example); L4 also codes of different letters (26 · 25 · …). L5 (sum rule, complement) is not
    marked extended. "At least one 7" tags the "none" count with `comb.mixed.complement-only` and all
    codes with `comb.product.restriction-ignored`; the sum-rule items have no tag.
  - `comb.permutation`: n! items tag n^n as `with-repetition`; the fixed-place row tags n! as
    `comb.product.restriction-ignored`; n!/(m! · j!) tags n!/m! as `comb.binomial.ordered`; the round
    table tags n! as `duplicates-ignored` (rotations counted as different). L5 is extended.
  - `comb.binomial`: L3 bare items are symmetry items C(n, n − j); `ordered` is only tagged where the
    ordered count stays below 10¹² and not for symmetry items. L4 Pascal rows go up to n = 7 (the
    `table` scene has at most 8 cells per row); no tags at L4. L5 (binomial theorem) is basic, with
    |b| ≠ |a| unless 1 so there is no common factor.
  - `comb.mixed`: the role item tags n + C(n − 1, k) as `added-cases`; L4 uses urn and drawing lots
    (no Lotto jackpot, rules unchecked) and accepts the fraction in any form; the ordered-numerator
    fraction is not tagged. L5 model choice tags the ordered formula for unordered situations as
    `comb.binomial.ordered` and n^k for ordered situations without repetition as
    `comb.permutation.with-repetition`; the scoop counts (C(n + k − 1, k)) are explained with balls
    and bars and have no tag. L5 is extended.
  - Lotto appears only as "6 of 42" mathematics (one uses card) without Swiss Lotto rules
    or the lucky number; Jass contexts are not used yet. No tree scene: the product-rule lesson shows a
    `table` of pairs.
  - Problem pools are small where the note's ranges are narrow: `comb.product` L3/L4 (about 12–15
    distinct items) and `comb.permutation` L1/L2 (12–13).

## 11. Where it is used

| Years | Who | Situation | Numbers | Source |
|---|---|---|---|---|
| 11 | Everyday: buying a Lotto ticket | Chance of the jackpot | 1 in 31 474 716 | Swisslos rules *(check)* |
| 11 | Everyday: setting a phone PIN | How many PINs a thief would have to try | 6 digits: 10⁶ = 1 000 000 | common knowledge |
| 11 | Trade: Informatikerin EFZ | Strength of a password policy: characters per place to the power of length | 62⁸ ≈ 2.2 · 10¹⁴ | common knowledge |
| 11 | Trade: Koch EFZ | Number of different three-course menus from a weekly card | 4 starters, 5 mains, 3 desserts: 60 | common knowledge |
| 11–12 | Profession after further schooling: Biologe | Possible DNA sequences of length n from 4 bases | 4ⁿ; for n = 10: 1 048 576 | common knowledge |

- **Later mathematics.** Laplace probability with counts, binomial distribution, binomial theorem in
  algebra and calculus.
