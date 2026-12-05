---
topic: num.multiples-divisors
title: Multiples and divisors
title_de: Vielfache und Teiler
area: MA.1
years: [5, 7]
lp21: [MA.1.A.1.g, MA.1.A.1.h, MA.1.A.3.h, MA.1.A.4.g, MA.1.A.4.h, MA.1.B.2.h]
skills: [num.multiples, num.divisors, num.divisibility, num.primes, num.gcd, num.lcm, num.prime-factors]
status: draft
---

## 1. The mathematics

All numbers here are natural numbers from 1 upwards.

- **Multiple (Vielfaches).** m is a multiple of n if m = k · n. Multiples of 6: 6, 12, 18, 24 … (the times
  row continued). There are infinitely many. School lists start at 1 · n; 0 is left out.
- **Divisor (Teiler).** d is a divisor of n if n : d leaves no remainder. "d divides n" and "n is a multiple
  of d" say the same thing. Divisors come in pairs: 36 = 1 · 36 = 2 · 18 = 3 · 12 = 4 · 9 = 6 · 6, so the
  divisors of 36 are 1, 2, 3, 4, 6, 9, 12, 18, 36. Search pairs from 1 upwards; stop when the pair meets.
  A square has an odd number of divisors, because one divisor pairs with itself (6 · 6). Sets: T(36), V(6) *(check notation)*.
- **Divisibility rules (Teilbarkeitsregeln).** A number is hundreds + tens + ones.
  - By 10, 5, 2: look at the last digit (0; 0 or 5; even), because every ten is divisible by 10, 5 and 2.
  - By 100, 4, 25, 50: look at the last two digits, because every hundred is divisible by 4, 25 and 50.
  - By 8: the last three digits (1000 = 8 · 125).
  - By 3 and 9: the digit sum (Quersumme). 372 = 3 · 100 + 7 · 10 + 2 = 3 · 99 + 7 · 9 + (3 + 7 + 2).
    The first two parts are multiples of 9 (and of 3), so only the digit sum 12 decides: divisible by 3,
    not by 9.
  - By 6: by 2 and by 3.
- **Prime (Primzahl).** A number with exactly two divisors, 1 and itself. 1 is not prime (one divisor);
  2 is the only even prime. Primes to 50: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47; there are
  25 primes below 100. To test n < 100, try 2, 3, 5 and 7 (11 · 11 is already above 100).
- **Greatest common divisor (ggT).** The largest number dividing both. ggT(12, 18) = 6. If ggT is 1, the
  numbers are coprime (teilerfremd): ggT(8, 15) = 1. If a divides b, ggT(a, b) = a.
- **Least common multiple (kgV).** The smallest number that is a multiple of both. kgV(4, 6) = 12. If a
  divides b, kgV(a, b) = b; if they are coprime, kgV(a, b) = a · b: kgV(3, 5) = 15.
- **Size check.** The ggT is never larger than the smaller number; the kgV is never smaller than the larger.
  ggT(a, b) · kgV(a, b) = a · b: 2 · 12 = 4 · 6.
- **Prime factorisation (Primfaktorzerlegung, `num.prime-factors`).** Every number from 2 on is a product
  of primes in exactly one way, apart from the order: 60 = 2 · 2 · 3 · 5 = 2² · 3 · 5. Split into any two
  factors and split again until only primes are left (factor tree: 60 = 6 · 10 = 2 · 3 · 2 · 5), or divide
  by the smallest prime again and again (60, 30, 15, 5, 1). Every tree ends with the same primes. The
  divisors of 60 are exactly the products of some of these primes. ggT takes the primes both numbers
  share, kgV each prime as often as the number that has it most: 60 = 2² · 3 · 5 and 84 = 2² · 3 · 7 give
  ggT = 2² · 3 = 12 and kgV = 2² · 3 · 5 · 7 = 420.
- **Why fractions need them.** Any common multiple of two denominators is a common denominator; the kgV
  keeps the numbers smallest (1/4 + 1/6 = 3/12 + 2/12). Dividing numerator and denominator by their ggT
  reduces a fraction completely in one step: 12/18 = 2/3.

## 2. Place in the curriculum

- **Before:** all times-table and division facts (`num.mul.facts`, `num.div.facts`); division with remainder
  (`num.div1.remainder`): "divisible" means remainder 0; place value.
- **After:** expanding and reducing fractions (`frac.expand`, `frac.reduce`), whose worked solutions expand
  into `num.gcd`; adding unlike fractions (`frac.add.unlike`), which expands into `num.lcm`; comparing
  fractions; prime factorisation (cycle 3, extended, MA.1.A.3.h; now `num.prime-factors` in this topic,
  after `num.primes` and `num.divisibility`); algebraic fractions, which `num.prime-factors` prepares.
- **School year:** year 5 for multiples, divisors and the rules for 2, 5, 10; year 6 for 3 and 9, primes,
  ggT and kgV alongside fractions. LP21: the terms divisor and multiple (MA.1.A.1.g) and prime number
  (MA.1.A.1.h) in cycle 2; divisibility by 2, 5, 10, 100, 1000 (MA.1.A.4.g); the rules for 3, 4, 6, 8, 9,
  25, 50 and finding the divisors of a number are marked as extension (MA.1.A.4.h). `num.prime-factors`
  in year 7 (7.2): prime factorisation is the extension bullet of MA.1.A.3.h; proving or refuting
  divisibility rules is MA.1.B.2.h. Both now in `lp21:`, and the topic's years become 5–7.
- **Tier (proposed):** `num.multiples`, `num.primes` basic; `num.divisibility` basic for 2, 5, 10, extended
  for the other rules; `num.divisors` (all divisors) extended. LP21 does not name ggT and kgV; they are
  tools for reducing and adding fractions (MA.1.A.3.f, basic). Proposed: `num.gcd` and `num.lcm` basic for
  two numbers within the fraction range, extended for three numbers. *(check with a teacher)*
  `num.prime-factors` extended (LP21 Erweiterung).

## 3. How understanding develops

1. Multiples as a times row continued past 10 · n: 7, 14, … 70, 77, 84. Colour them on a hundred chart.
2. Divisors as factor pairs: all rectangles of 24 squares (1 × 24, 2 × 12, 3 × 8, 4 × 6). Systematic search.
3. Divisibility rules: last digit (2, 5, 10), last two digits (4, 25, 100), digit sum (3, 9), combined (6).
4. Primes: numbers with only one rectangle; sieve on the hundred chart.
5. Common multiples and kgV; common divisors and ggT; first by lists, then with shortcuts.
6. Use in fractions and in stories (buses meeting again; cutting into equal pieces).
7. Year 7: prime factorisation (`num.prime-factors`) with factor trees, then the division ladder, power
   form, and ggT and kgV of larger numbers from the factorisations.

Levels for `num.lcm` (focus):
1. One number divides the other: (4, 12) → 12; (3, 9) → 9.
2. Small coprime pairs, kgV = product: (3, 4) → 12; (2, 5) → 10; (4, 5) → 20.
3. Common factor, kgV smaller than the product: (4, 6) → 12; (6, 8) → 24; (6, 9) → 18; (10, 15) → 30.
4. Fraction denominators and three numbers: (8, 10) → 40; (20, 50) → 100; (12, 18) → 36; (2, 3, 4) → 12;
   (4, 6, 8) → 24.

Levels for `num.gcd` (focus):
1. One number divides the other: (6, 18) → 6; (7, 35) → 7.
2. ggT visible from a times row: (12, 18) → 6; (16, 24) → 8; (15, 25) → 5.
3. Less obvious, with some coprime pairs: (14, 21) → 7; (18, 24) → 6; (24, 36) → 12; (9, 16) → 1.
4. Larger numbers and three numbers: (36, 48) → 12; (45, 60) → 15; (12, 18, 30) → 6.

Levels for `num.prime-factors`:
1. Numbers to 60 with two or three small prime factors: 12, 18, 30, 45 (= 3 · 3 · 5).
2. Repeated factors in power form, numbers to 200: 72 = 2³ · 3², 100 = 2² · 5², 96 = 2⁵ · 3.
3. Larger numbers with a prime from 7 to 19: 126 = 2 · 3² · 7, 154 = 2 · 7 · 11, 260 = 2² · 5 · 13.
4. ggT and kgV from factorisations: (60, 84) → 12 and 420; (72, 120) → 24 and 360; (84, 126) → ggT 42.

## 4. Models and representations

| Model | Scene | Shows well | Breaks down |
|---|---|---|---|
| Hundred chart, multiples coloured | `hundred-chart` | Patterns of multiples; common multiples are cells with two colours, the kgV is the first; sieve for primes | Only up to 100 |
| Two frogs jumping from 0 | `number-line` | kgV as the first spot where jumps of 4 and of 6 both land | Shows nothing about divisors |
| All rectangles of n dots | `dot-array` | Divisors as factor pairs; a prime gives only one rectangle (one row) | Tedious above about 40 |
| Square tiles on a rectangle | `area-model` | ggT as the largest square tile that covers a 12 × 18 rectangle exactly (6 × 6) | Needs a drawing to scale; abstract |
| Fraction bars re-cut | `fraction-bars` | kgV as the common denominator (quarters and sixths → twelfths); ggT as the coarsest re-cut when reducing | Needs fractions first |
| Blocks with one unit taken off | `base-ten-blocks` | Digit-sum rule: each hundred is 99 + 1, each ten 9 + 1; the leftover units are the digit sum | For confident students only |

Start with the hundred chart for multiples and the rectangles for divisors; use frogs for kgV and tiles
for ggT as second views; connect to fraction bars once fractions are known.

For `num.prime-factors` a factor tree needs a new scene (a tree of numbers whose leaves are marked as
primes) *(new scene)*; the division ladder (60 | 2, 30 | 2, 15 | 3, 5 | 5, 1) fits the planned table
scene. Trees show that different first splits (6 · 10 or 4 · 15) end in the same primes; the ladder is
more systematic and gives the primes in order. Rectangles (`dot-array`) only work for small numbers.

## 5. Strategies and procedures

- **kgV.** (a) Is the larger a multiple of the smaller? Then it is the kgV. (b) List multiples of the larger
  and test each against the smaller: (6, 8): 8 no, 16 no, 24 yes. Teach first. (c) Coprime: the product.
  (d) For strong students: product divided by ggT (6 · 8 : 2 = 24).
- **ggT.** (a) Does the smaller divide the larger? Then it is the ggT. (b) Write both divisor sets and take
  the largest in both (visible, teach first). (c) Faster: test the divisors of the smaller number from the
  top down: (18, 24): 18 no, 9 no, 6 yes. (d) The ggT divides the difference: ggT(18, 24) divides 6, so
  test 6, 3, 2. Optional.
- **All divisors.** Pairs from 1 upwards, stop when they meet; then read the list in order.
- **Divisibility.** Use the rule for the divisor; for 6 check 2 and 3; for a large number the digit sum is
  faster than dividing (4'572: digit sum 18, divisible by 9).
- **Prime test.** For n < 100: divisible by 2, 3, 5 or 7? If none, it is prime.
- Prime factorisation is cycle 3 and not used for years 5–6.
- **Prime factorisation (`num.prime-factors`, year 7).** (a) Factor tree: split into any known product
  (60 = 6 · 10), split each factor until all are prime, collect the leaves. (b) Division ladder: divide by
  2 as long as possible, then by 3, 5, 7 … until 1. Teach the tree first, the ladder for larger numbers;
  sort the primes and write repeated ones as powers. (c) ggT: the shared primes, each with the smaller
  exponent; kgV: every prime, each with the larger exponent. Worth it for large numbers (ggT(84, 126) =
  42); for small pairs the lists above are faster.

## 6. Typical mistakes

| Tag | Example | Thinking behind it | What helps |
|---|---|---|---|
| `num.lcm.product` | kgV(4, 6) = 24 | Takes the product, which is always a common multiple. Rule: answer = a · b (only when ggT(a, b) > 1) | "Is there a smaller one?" List multiples of 6: 6, 12 |
| `num.lcm.gave-gcd` | kgV(4, 6) = 2 | Mixes up the two terms. Rule: answer = ggT(a, b) | Size check: the kgV is at least the larger number |
| `num.gcd.gave-lcm` | ggT(12, 18) = 36 | Same mix-up the other way. Rule: answer = kgV(a, b) | Size check: the ggT is at most the smaller number |
| `num.gcd.common-not-greatest` | ggT(12, 18) = 2 | Stops at the first common divisor found. Rule: answer is a common divisor of a and b smaller than ggT(a, b) | Reduce 12/18 by 2: 6/9 can still be reduced, so 2 was not the greatest |
| `num.divisibility.last-digit-for-3` | "46 is divisible by 3"; "72 is not" | Uses a last-digit rule for 3 or 9. Rule: the yes/no answer equals "the last digit is divisible by 3 (or 9)" and is wrong | Digit sum; counter-example 13 |
| `num.primes.odd-is-prime` | 51, 57 or 91 marked as prime | Takes "odd and not in a familiar row" for prime. Rule: an odd composite number is marked prime | Test 3 and 7: 51 = 3 · 17, 91 = 7 · 13 |
| `num.prime-factors.composite-left` | 60 = 2 · 3 · 10 | Stops the tree at a factor that is not prime. Rule: for the generator's first split n = a · b with b composite, answer = primes of a times b unsplit | Test every leaf: is it prime? 10 = 2 · 5 |
| `num.prime-factors.factor-lost` | 60 = 2 · 3 · 5 | Writes each prime once: lists the primes that divide n, not the factorisation. Rule: the distinct primes, each once (only when a prime repeats) | Multiply back: 2 · 3 · 5 = 30, not 60 |
| `num.prime-factors.one-included` | 60 = 1 · 2 · 2 · 3 · 5 | Counts 1 as a prime. Rule: the correct factors plus a factor 1 | 1 has only one divisor and changes no product |
| `num.prime-factors.base-exponent-swapped` | 40 = 3² · 5 | Writes "three twos" as 3². Rule: each p^k with k ≥ 2 written as k^p (only when the value changes) *(check how common)* | Read 2³ as 2 · 2 · 2; multiply back: 3² · 5 = 45 |
| `num.multiples.divisor-not-multiple` | "3 is a multiple of 12" | Mixes up multiple and divisor. Rule: in a choice, the option that is a divisor of n below n | Multiples of 12 are 12 and larger: 12, 24, 36 |
| `num.divisors.multiple-not-divisor` | "48 is a divisor of 24" | Same mix-up the other way. Rule: in a choice, the option that is a multiple of n above n | A divisor of 24 is at most 24 |
| `num.divisors.half-pairs` | 36 has 5 divisors (1, 2, 3, 4, 6) | Lists only the small number of each divisor pair. Rule: answer = number of pairs d · e = n with d ≤ e | Write each pair in full: 4 · 9 gives 4 and 9 |
| `num.primes.one-is-prime` | 1 marked as prime; 1 to 20 has 9 primes | Reads "divisible only by 1 and itself" as true for 1. Rule: 1 marked as prime; a count that starts at 1 is one too high | A prime has exactly two different divisors; 1 has only one |

If two rules give the same number, the first row wins. Listing only the small half of the divisor pairs
and calling 1 a prime became tags in phase 4 (the last four rows). A common denominator that is not the
least is correct in a fraction sum; only the kgV task itself marks it.

A factorisation is checked as a list of factors, not as a value: the right value with a 1 or a composite
factor is still wrong. Level 4 of `num.prime-factors` asks for ggT and kgV and reuses `num.gcd.*` and
`num.lcm.*` (taking only the shared primes for the kgV gives `num.lcm.gave-gcd`).

## 7. Good problems

- **Numbers.** Multiples: n 2–12, lists up to 100 (later up to 150). Divisors: n ≤ 60 at first (24, 36,
  48, 60 have many), later ≤ 100. Divisibility: two- and three-digit numbers for 2, 5, 10; up to five
  digits for 3 and 9, where the rule beats dividing. Primes: up to 50, then up to 100.
- **kgV.** Pairs from 2–12 with kgV ≤ 60; at the top level pairs from the LP21 fraction denominators (2, 3,
  4, 5, 6, 8, 10, 20, 50, 100) with kgV ≤ 100, and three numbers with kgV ≤ 60. Mix the three kinds (one
  divides the other, coprime, common factor) in about equal parts from level 3 on.
- **ggT.** Both numbers ≤ 60 (top level ≤ 100); ggT ≥ 2 in most items, coprime in about one in five.
  Prefer pairs that appear as fractions to reduce: (12, 18), (16, 24), (18, 27), (24, 36), (45, 60).
- **`num.prime-factors`.** Numbers to 60 (level 1), 200 (level 2), 1000 (levels 3–4); all prime factors
  ≤ 19, at most one of them ≥ 11; a repeated prime in most items from level 2 on (needed for
  `factor-lost`); a prime itself only now and then as a trap (91 = 7 · 13 next to 97). Input: the factors
  as a product, any order accepted; power form required from level 2 *(check)*. Mostly bare tasks; level 4
  takes the ggT and kgV contexts below with larger numbers (gears with 36 and 48 teeth: kgV 144).
- **Avoid.** a = b; 1 as one of the numbers; a ggT that needs a fact outside the times table (84 and 98)
  below the top level; too many "one divides the other" items after level 1; 0 as a multiple; prime items
  that are all small primes (include traps like 51, 57, 87, 91).
- **Surface forms.** Bare (kgV(4, 6) = ?); list the multiples or divisors; pick all numbers that are
  divisible by 3 from a set; true or false with a reason; colour the hundred chart; complete a divisor
  pair; word problems. Argument separator: comma in de-CH and en; where the comma is the decimal sign
  (fr-CH, it-CH) a semicolon, ppmc(4 ; 6) *(check)*.
- **Contexts.** Two Postauto lines leave the station every 12 and every 18 minutes: when together again
  (36 min)? Training every 3rd and every 4th day. Packing 24 Mailänderli and 36 Brunsli into equal bags
  with nothing left: at most 12 bags. Cutting ribbons of 48 cm and 60 cm into equal pieces, as long as
  possible (12 cm). Square tiles on a 120 cm × 90 cm board (30 cm). Lining up a class of 24 in equal rows.

## 8. Ways to explain it

**A. Lists side by side (first choice for kgV).** "Multiples of 6: 6, 12, 18, 24. Multiples of 8: 8, 16,
24. 24 is the first number in both lists, so kgV(6, 8) = 24. Shortcut: go along the larger row and ask
each time: does 6 go in?"

**B. Frogs on the number line.** "One frog jumps 6, the other 8. Both start at 0. Where do they land on the
same spot for the first time? At 24. Every later meeting is a multiple of 24."

**C. Tiles (first choice for ggT).** "A rectangle 12 by 18 is to be covered with equal square tiles, as
large as possible. A side of 6 fits twice into 12 and three times into 18. A side of 9 does not fit into
12. So the largest tile has side 6: ggT(12, 18) = 6."

**D. Fractions as the reason.** "To reduce 12/18 in one step, divide by the largest number that divides
both: ggT(12, 18) = 6, so 12/18 = 2/3. To add 1/6 + 1/8, the smallest common denominator is kgV(6, 8) =
24." Close with the size check: the ggT is small (at most the smaller number), the kgV is large (at least
the larger number).

**E. Prime building blocks (`num.prime-factors`).** "Split 60 into two factors you know: 6 · 10. Split
again: 6 = 2 · 3 and 10 = 2 · 5. All the ends are primes, so stop: 60 = 2 · 2 · 3 · 5. Start with 4 · 15
instead and you reach the same primes. Every number has exactly one set of prime building blocks."

## 9. Vocabulary

| EN | DE | FR | IT | RM *(check all)* |
|---|---|---|---|---|
| multiple | Vielfaches | multiple | multiplo | multipel |
| divisor | Teiler | diviseur | divisore | divisur |
| divisible by | teilbar durch | divisible par | divisibile per | divisibel tras |
| set of divisors | Teilermenge | ensemble des diviseurs | insieme dei divisori | quantitad da divisurs |
| set of multiples | Vielfachenmenge | ensemble des multiples | insieme dei multipli | quantitad da multipels |
| divisibility rule | Teilbarkeitsregel | critère de divisibilité | criterio di divisibilità | regla da divisibilitad |
| digit sum | Quersumme | somme des chiffres | somma delle cifre | summa da las cifras |
| prime number | Primzahl | nombre premier | numero primo | dumber primar |
| coprime | teilerfremd | premiers entre eux | primi tra loro | primars tranter els |
| common | gemeinsam | commun | comune | cuminaivel |
| greatest common divisor | grösster gemeinsamer Teiler (ggT) | plus grand diviseur commun (pgdc) *(check; France: PGCD)* | massimo comune divisore (MCD) | il pli grond divisur cuminaivel |
| least common multiple | kleinstes gemeinsames Vielfaches (kgV) | plus petit multiple commun (ppmc) *(check; France: PPCM)* | minimo comune multiplo (mcm) | il pli pitschen multipel cuminaivel |
| factor pair | Zerlegung in zwei Faktoren | paire de facteurs *(check)* | coppia di fattori | pèr da facturs |
| prime factorisation | Primfaktorzerlegung | décomposition en facteurs premiers | scomposizione in fattori primi | decumposiziun en facturs primars |
| prime factor | Primfaktor | facteur premier | fattore primo | factur primar |
| factor tree | Faktorbaum | arbre de facteurs *(check)* | albero dei fattori *(check)* | planta da facturs |
| power, exponent | Potenz, Exponent | puissance, exposant | potenza, esponente | potenza, exponent |

## 10. Open questions and sources

- LP21 codes were checked on zh.lehrplan.ch and lu.lehrplan.ch on 2026-12-04 through page summaries:
  MA.1.A.1.g (terms divisor, multiple), MA.1.A.1.h (term prime number), MA.1.A.4.g (divisible by 2, 5, 10,
  100, 1000), MA.1.A.4.h (rules for 3, 4, 6, 8, 9, 25, 50 and divisors, marked as extension). ggT and kgV
  are not named in LP21. A person should confirm the step letters on the page itself.
- Tier of `num.gcd`, `num.lcm` and `num.divisors`: LP21 marks finding divisors as extension, but reducing
  fractions (basic) needs common divisors. Which tier do teachers expect? *(check)*
- Are primes and ggT/kgV taught in year 6 in the common textbooks, or partly in year 7? *(check)*
- Notation: T(36) or T₃₆; kgV(4, 6) or kgV(4; 6); Swiss French ppmc/pgdc or PPCM/PGCD; separator with a
  decimal comma. *(check per region)*
- Romansh terms need a native speaker; French and Italian terms marked above too.
- Scene names refer to the planned scene catalog and must match it once it exists.
- Phase 4 update (2026-12-04): new skill `num.prime-factors` (7.2, extended). MA.1.A.3.h and MA.1.B.2.h
  added from the project's LP21 MA.1 map (own-words paraphrase of v-fe.lehrplan.ch and zh.lehrplan.ch,
  read 2026-12-04); years now 5–7.
- Power form (2² · 3 · 5) is cycle 3 notation (MA.1.A.1.i, A.4.i), but `pow.eval` (7.4) comes after
  `num.prime-factors` (7.2) and is not a prerequisite. Either teach the power form inside level 2 (this
  note's choice) or add `pow.eval` and move the skill later *(check)*.
- `num.prime-factors.base-exponent-swapped`: how common? *(check)*
- Also read 2026-12-04: docs/curriculum-notes.md and the phase 4 skill graph draft.
- Written from general knowledge of mathematics teaching, not from a specific textbook. Not yet reviewed
  by a teacher.
- Phase 4 build (2026-12-05), where the generators differ from the text above:
  - An answer is one number or one choice. Tasks that ask for a list become one field: the number of
    divisors, the largest divisor below n, "which of four numbers is a multiple, a divisor, divisible,
    a prime", and yes/no. The prime factorisation is picked from four products whose wrong ones are the
    mistakes of section 6, or one box of a factor tree is asked, or how often a prime appears. Typing the
    factorisation as a product ("any order accepted", section 7) needs an answer kind for a list of
    factors that does not exist yet.
  - `num.multiples`: the row past 10 · n (2–12, the asked number at most 150, the hundred chart while it
    fits); which of four numbers is a multiple (one distractor is a divisor of n); the largest multiple
    up to 50, 60, 80 or 100; which number is a common multiple (kgV ≤ 50).
  - `num.divisors`: completing a divisor pair (dot field); which of four numbers is a divisor (one
    distractor is 2n); the number of divisors of a number up to 60, then up to 100, and the largest
    divisor below n (odd composite numbers 21–99, found through the smallest prime).
  - `num.divisibility`: 2, 5, 10 with two- and three-digit numbers; 10, 100, 1000 (with 2 and 5) with four-
    to six-digit numbers, often near misses such as …70 or …500; 3 and 9 with three- to five-digit
    numbers, most yes/no items traps where the last digit misleads; 4, 25, 50, 8 and 6 with four- and
    five-digit numbers. The worked solution states the rule, the end or the digit sum, and the verdict.
  - `num.primes`: yes/no up to 50 (now and then 1); a prime or a non-prime among four up to 50; the same
    up to 100 with the traps of section 7; then completing a split of a trap (91 = 7 · □), counting the
    primes in one or two rows of the hundred chart, and yes/no up to 100. A prime as a trap among
    factorisation items is not built.
  - `num.prime-factors`: the factor tree always splits as evenly as possible (60 = 6 · 10, 72 = 8 · 9);
    `composite-left` keeps the larger factor of that first split unsplit (the smaller one if the larger
    is prime). Level 1 shows products, levels 2 and 3 power form; level 3 takes three or more prime
    factors and a repeated prime in about three items in four. Level 4 gives both factorisations and
    asks for the ggT or the kgV of g · p and g · q (g from 6 to 42, p and q coprime, kgV ≤ 1000), bare
    only; `num.gcd.common-not-greatest` is the shared primes taken once each (60 and 84: 2 · 3 = 6), or
    the smallest shared prime when that already is the ggT.
  - New tags in section 6: `num.multiples.divisor-not-multiple`, `num.divisors.multiple-not-divisor`,
    `num.divisors.half-pairs`, `num.primes.one-is-prime`.
  - Lessons: one per skill; `num.lcm` (focus) has a second lesson with the two frogs (section 8 B).
    Uses cards from section 11 except the clapping card; the gears card leaves out the "ggT 1 spreads
    the wear" remark (marked *check*), the tiles card says the joints are not counted.
  - The argument separator stays a comma in all languages, as in the existing ggT and kgV messages
    (open question above).

## 11. Where it is used

| Years | Who | Situation | Numbers | Source |
|---|---|---|---|---|
| 5–6 | Everyday: public transport | A train leaves every 30 minutes and a bus every 20 minutes; both leave at 7:00. When together again? | kgV(30, 20) = 60: at 8:00 | common knowledge (Swiss clock-face timetable) |
| 5–6 | Everyday: music | One group claps every 3rd beat, another every 4th: when do they clap together? | kgV(3, 4) = 12 | common knowledge |
| 5–6 | Everyday: baking | 24 Mailänderli and 36 Brunsli go into equal bags with nothing left over | ggT(24, 36) = 12 bags | common knowledge |
| 6–7 | Trade: Plattenleger EFZ | Picks the largest square tile that covers a 120 cm × 90 cm wall without cutting | ggT(120, 90) = 30 cm | common knowledge *(real walls also need joints)* |
| 7 | Trade: Polymechanikerin EFZ | Two gears with 12 and 18 teeth: after how many teeth do the same teeth meet again? Designers often choose tooth counts with ggT 1 so the wear spreads evenly | kgV(12, 18) = 36; 17 and 40 teeth: ggT 1 | common knowledge *(check)* |
| 7–9 | Further schooling: Informatiker EFZ, computer science | Secure connections (online banking) rely on how hard it is to factor a product of two huge primes | primes with hundreds of digits | common knowledge (RSA) |

For most students the topic matters mainly as a step: reducing and adding fractions (ggT, kgV) and later
algebraic fractions (prime factorisation).
