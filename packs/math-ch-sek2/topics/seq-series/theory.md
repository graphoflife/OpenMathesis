---
topic: seq.series
title: Sequences and series
title_de: Folgen und Reihen
area: MA.1
years: [11, 11]
lp21: []
skills: [seq.arith, seq.geom, seq.sum, seq.geom.infinite]
status: draft
---

## 1. The mathematics

A **sequence** (Folge) is a list of numbers a₁, a₂, a₃, … with a numbered place for each term (Glied);
formally a function from the natural numbers to the reals. It can be given **explicitly**
(a_n = 3n + 1, any term directly) or **recursively** (a₁ = 4, a_{n+1} = a_n + 3, each from the one
before).

- **Arithmetic sequence (arithmetische Folge).** Constant difference d = a_{n+1} − a_n. From a₁ to a_n
  there are n − 1 steps, so a_n = a₁ + (n − 1) · d. Between any two terms: a_m − a_k = (m − k) · d.
  Each term is the mean of its neighbours (hence the name).
- **Geometric sequence (geometrische Folge).** Constant ratio q = a_{n+1} : a_n (q ≠ 0). Again n − 1
  steps: a_n = a₁ · q^(n − 1); a_m : a_k = q^(m − k). Each positive term is the geometric mean of its
  neighbours. q > 1 grows, 0 < q < 1 shrinks, q < 0 alternates in sign. Growth by p % per step is
  q = 1 + p/100: the bridge to exponential functions (`fn.exp.growth`).
- **Series and partial sums (Reihe, Partialsumme).** s_n = a₁ + a₂ + … + a_n, written with the sum
  sign Σ_{k=1}^{n} a_k. Σ_{k=m}^{n} has n − m + 1 terms.
- **Arithmetic sum.** Write the sum forwards and backwards and add: each column gives a₁ + a_n, there
  are n columns, and every term was counted twice: s_n = n · (a₁ + a_n) / 2. Gauss's 1 + 2 + … + 100 =
  100 · 101 / 2 = 5050.
- **Geometric sum.** s_n − q · s_n = a₁ − a₁q^n, because all middle terms cancel; so for q ≠ 1
  s_n = a₁ · (q^n − 1)/(q − 1) = a₁ · (1 − q^n)/(1 − q). For q = 1, s_n = n · a₁.
- **Infinite geometric series.** If |q| < 1, q^n becomes as small as we like, so s_n approaches
  s = a₁ / (1 − q). If |q| ≥ 1 (and a₁ ≠ 0) the partial sums do not settle: the series diverges.
  1 + 1/2 + 1/4 + … = 2; 0.777… = 7/10 + 7/100 + … = (7/10)/(1 − 1/10) = 7/9. This is the first
  meeting with a limit (Grenzwert); the year 12 limit concept is built on it.

## 2. Place in the curriculum

- **RLP 2024:** sequences and series are **not** a Teilgebiet of the Grundlagenfach in the RLP 2024.
  Most Swiss Gymnasien still teach them in year 11, before limits and calculus (Lerngebiet 2 Analysis
  needs them for the limit concept), and growth problems use them (2.1 Funktionen: modelling). The
  Schwerpunktfach "Physik und Anwendungen der Mathematik" names difference equations, which build on
  recursive sequences. The app reuses Lehrplan 21 area MA.1 (Zahl und Variable) for the topic.
- **Before:** evaluating terms (`term.evaluate`, 7.5), linear equations (`eq.linear`, 7.8), rational
  exponents (`alg.pow.rational`, 10.2); for finding n in geometric sequences, logarithms
  (`eq.exp.log`, 11.3).
- **After:** limits of sequences, the derivative as a limit, the integral as a limit of sums, compound
  interest and annuities, Taylor series and first-year Analysis I (years 14–15).
- **School year:** year 11: arithmetic 11.4, geometric 11.5, sums 11.7, infinite series 11.9.
- **Tier:** arithmetic and geometric terms and finite sums are basic; infinite geometric series are
  extended (concept), though many schools teach them to all *(check)*.

## 3. How understanding develops

1. Continuing a list: spotting "+ 4 each time" or "· 3 each time".
2. Naming the place: a₅ is the fifth term; n − 1 steps lie between a₁ and a_n.
3. Jumping far ahead: a₁₀₀ without writing 100 terms; the explicit formula as a term in n.
4. Working backwards: d or q from two terms; n from a value.
5. Adding many terms: Gauss's pairing, then the geometric "shift and subtract" trick; Σ notation.
6. Adding infinitely many terms: partial sums settling to a value; when they do not.

## 4. Models and representations

| Model | Scene | Shows well | Breaks down |
|---|---|---|---|
| Table n ↦ a_n | `table` | Constant difference or ratio between columns; place number vs value | Hides the shape of growth |
| Points (n \| a_n) on a grid | `plane` | Arithmetic on a line, geometric on an exponential curve; discrete points, not a line | Large q leaves the window |
| Staircase / stacked pipes (1 + 2 + … + n) | none *(check catalog)* | Gauss's pairing as two staircases making a rectangle | Only for d = 1 |
| Square halved again and again | none *(check catalog)* | 1/2 + 1/4 + … filling a unit square: sum 1 | Only q = 1/2 |
| Fence posts and gaps | none (text) | n terms, n − 1 steps | — |

**Item families per skill** (L1 … L5 are difficulty levels).

- `seq.arith` (`number`; L3 `expression` in n, labelled "a_n ="): L1 next term(s) of a listed
  sequence, a₁ in −20…50, d in −9…9 \ {0}; L2 a_n from a₁ and d, n in 10…100; L3 explicit formula
  from a list (a_n = 4n + 3; any equivalent form passes); L4 d or a₁ from two given terms a_k, a_m
  (k < m ≤ 30, d whole), and from a recursive rule; L5 which place n has the value v ("Is 199 a term?
  Which one?"), and word problems (rows of seats, Fr. savings per month).
- `seq.geom` (`number`, or `fraction` when q is a fraction; L3 `expression`): L1 next term, q in
  {2, 3, 5, 10, −2, 1/2}; L2 a_n from a₁ and q, n ≤ 10, results below 10⁶; L3 explicit formula
  a_n = 3 · 2^(n − 1) *(check that the expression parser takes variable exponents)*; L4 q from a_k and
  a_m with m − k in {2, 3}; an even gap has two answers (a₂ = 6, a₄ = 54 gives q = ±3), so even gaps
  say "q > 0" in the text, odd gaps need no hint; and "arithmetic, geometric or neither?" (`choice`); L5 percent growth a_n = a₁ · 1.04^(n − 1) rounded
  to 2 decimals, and n from a value by logarithms (n ≤ 40, `number`).
- `seq.sum` (`number`; fractions only at L4): L1 1 + 2 + … + n and 2 + 4 + … + 2n, n ≤ 200; L2
  arithmetic sum from a₁, d, n (n ≤ 50); L3 Σ notation Σ_{k=1}^{n} (ak + b) and Σ_{k=m}^{n} with
  m > 1; L4 geometric sums, q in {2, 3, 1/2, −2}, n ≤ 12 (answer whole or a fraction); L5 savings
  plan with yearly deposit and interest (round to 2 decimals, Fr.), or n from s_n for an arithmetic sum.
- `seq.geom.infinite` (`fraction` or `number`; `choice` at L3): L1 a₁ whole, q = 1/2, 1/3, 1/4; L2
  q negative or decimal (8 − 4 + 2 − …, q = −1/2; a₁ = 6, q = 0.4); L3 "converges? If so, to what?"
  (`choice` with values and "diverges"), q in {−2, −1, 1/2, 1, 3/2, −3/4}; L4 repeating decimals as
  fractions (0.777…, 0.272727… = 3/11, 0.1666… = 1/6); L5 bouncing ball total distance, a₁ or q from s,
  squares or triangles nested in each other (total area).

## 5. Strategies and procedures

- **Classify first:** differences constant → arithmetic; quotients constant → geometric.
- **Count steps, not terms:** from a₃ to a₁₀ are 7 steps; from a₁ to a_n are n − 1.
- **Unknown n:** arithmetic, solve a₁ + (n − 1)d = v, linear; geometric, solve q^(n − 1) = v/a₁ by
  logarithm (or by trying small powers at lower levels).
- **Sums:** arithmetic by "number of terms times mean of first and last"; geometric by the formula
  with q^n; before using a formula with Σ, write out the first two terms and the last.
- **Infinite series:** check |q| < 1 first; then s = first term / (1 − q). For a bouncing ball, split
  the path into the first drop and the up-and-down pairs.

## 6. Typical mistakes

| Tag | Example | Thinking behind it | What helps |
|---|---|---|---|
| `seq.arith.off-by-one` | a₁ = 7, d = 4, a₂₀ → 87 | Counts n steps instead of n − 1 | Fence posts: 20 posts, 19 gaps |
| `seq.arith.no-start` | a₁ = 7, d = 4, a₂₀ → 80 | Uses only n · d | Start value first |
| `seq.arith.gap-as-terms` | a₁ = 5, a₅ = 21, d → 3.2 | Divides by the number of terms, not of steps | 4 steps from a₁ to a₅ |
| `seq.arith.index-forgot-one` | a₁ = 3, d = 4, which n gives 199? → 49 | Solves (v − a₁)/d and stops | Check a₄₉ = 195 |
| `seq.geom.off-by-one` | a₁ = 3, q = 2, a₈ → 768 | Exponent n instead of n − 1 | a₁ has q⁰ |
| `seq.geom.exponent-as-factor` | a₁ = 3, q = 2, a₈ → 42 | Computes a₁ · q · (n − 1) | Power means repeated multiplication |
| `seq.geom.ratio-divided` | a₂ = 6, a₅ = 162, q → 9 | Divides 27 by 3 instead of taking the cube root | 3 steps of · q is · q³ |
| `seq.sum.no-halving` | 1 + … + 100 → 10100 | Forgets each term was counted twice | Two staircases make the rectangle |
| `seq.sum.term-count` | Σ_{k=3}^{10} k → 42 | Takes 10 − 3 = 7 terms | Count: 3, 4, …, 10 is 8 terms |
| `seq.sum.geom-last-exponent` | 1 + 2 + … + 2⁹ → 511 | Uses q^(n − 1) (the last term's power) in the formula | n terms, so q^n |
| `seq.geom.infinite.sign-q` | 8 − 4 + 2 − … → 16 | Uses 1 + q, or ignores the sign of q | q = −1/2, so 1 − q = 3/2 |
| `seq.geom.infinite.diverges-anyway` | 1 + 2 + 4 + … → −1 | Applies a₁/(1 − q) with q ≥ 1 | Check \|q\| < 1 first |
| `seq.geom.infinite.first-term-missed` | 1 + 1/2 + 1/4 + … → 1 | Sums from the second term | Numerator is the first term |
| `seq.geom.infinite.bounce-down-only` | Ball from 2 m, q = 3/4, total → 8 | Counts only the drops | Each bounce goes up and down |

Rules (first term a₁, difference d, ratio q, place n, given terms a_k, a_m with k < m, value v):

- `seq.arith.off-by-one`: a₁ + n · d. `seq.arith.no-start`: n · d (only when a₁ ≠ d, else it equals
  the off-by-one or the correct answer). `seq.arith.gap-as-terms`: (a_m − a_k)/(m − k + 1).
  `seq.arith.index-forgot-one`: (v − a₁)/d.
- `seq.geom.off-by-one`: a₁ · q^n. `seq.geom.exponent-as-factor`: a₁ · q · (n − 1).
  `seq.geom.ratio-divided`: (a_m / a_k)/(m − k), when m − k ≥ 2.
- `seq.sum.no-halving`: n · (a₁ + a_n). `seq.sum.term-count`: the sum of the first n − m terms
  starting at k = m (drops the last term). `seq.sum.geom-last-exponent`: a₁(q^(n − 1) − 1)/(q − 1).
- `seq.geom.infinite.sign-q`: a₁/(1 + q) (for q < 0 this is a₁/(1 − |q|)). `diverges-anyway`:
  a₁/(1 − q) for |q| > 1, offered in the `choice`. `first-term-missed`: a₁q/(1 − q).
  `bounce-down-only`: h/(1 − q), correct h + 2hq/(1 − q).

## 7. Good problems

- **Numbers.** Arithmetic: a₁ in −20…50, d in −9…9, n up to 100, values below 10 000. Geometric: q in
  {±2, ±3, 5, 10, ±1/2, 1/3, 2/3, 3/2}, n ≤ 12; percent growth 1–8 %. Infinite: q in {1/2, 1/3, 1/4,
  2/3, 3/4, −1/2, −1/3, 0.1, 0.4}, a₁ chosen so the sum is a short fraction.
- **Satisfying.** 5050; 0.999… = 1; a ball that bounces forever but travels only 14 m; a geometric
  sequence that overtakes an arithmetic one.
- **Surface forms.** List with "?"; table; recursive rule to explicit; Σ notation; points on a grid;
  word problems.
- **Contexts.** Seats in a theatre or the KKL Luzern rising by a fixed number per row *(check numbers)*;
  stacked logs or pipes; pocket money growing by Fr. 2 per week; a savings plan at 2 % (Fr. 1000 at
  each year end, after 10 years Fr. 10 949.72); a ball dropped from 2 m bouncing to 3/4 of its height
  (total 14 m); medication halving every 6 hours; standard drill speeds on a machine (geometric).
- **Avoid.** Sequences that are neither arithmetic nor geometric at L1–L4 (pattern guessing has more
  than one answer); q = 1; geometric terms beyond 10⁷; mixing "the 10th term" and "after 10 steps" in
  one text without saying which is meant (a₁ is the start, "after 10 years" is a₁₁ when a₁ is today).

## 8. Ways to explain it

**A. Fence posts (first choice).** "a₁ is the first post. To reach a₂₀ you walk 19 gaps, each d long.
So a₂₀ = a₁ + 19d. Geometric: 19 times multiply by q, so a₂₀ = a₁ · q¹⁹."

**B. Gauss's trick.** "Write 1 + 2 + … + 100, and below it 100 + 99 + … + 1. Each column adds to 101,
there are 100 columns: 10 100. That counted everything twice, so the sum is 5050."

**C. Shift and subtract.** "s = 1 + 2 + 4 + … + 512. Then 2s = 2 + 4 + … + 1024. Subtract: everything
in the middle cancels, 2s − s = 1024 − 1, so s = 1023. When q is less than 1, q^n disappears as n grows
and what is left is a₁/(1 − q)."

## 9. Vocabulary

| EN | DE | FR | IT | RM *(check all)* |
|---|---|---|---|---|
| sequence | Folge | suite | successione | successiun |
| term (of a sequence) | Glied | terme | termine | commember *(check)* |
| arithmetic sequence | arithmetische Folge | suite arithmétique | successione (progressione) aritmetica | successiun aritmetica |
| common difference | Differenz d | raison r | ragione d | differenza d |
| geometric sequence | geometrische Folge | suite géométrique | successione (progressione) geometrica | successiun geometrica |
| common ratio | Quotient q | raison q | ragione q | quozient q |
| explicit / recursive | explizit / rekursiv | explicite / par récurrence | esplicita / ricorsiva | explicit / recursiv |
| series | Reihe | série | serie | seria |
| partial sum | Partialsumme (Teilsumme) | somme partielle | somma parziale | summa parziala |
| sum sign | Summenzeichen | symbole somme | simbolo di sommatoria | segn da summa |
| converge / diverge | konvergieren / divergieren | converger / diverger | convergere / divergere | convergir / divergir |
| limit | Grenzwert | limite | limite | limita |

## 10. Open questions and sources

- Not in the RLP 2024 Grundlagenfach: is year 11 still right, and are infinite series taught to all
  students or only in the Schwerpunktfach? *(check with a Gymnasium teacher)*
- French uses "raison" for both d and q; fr-CH texts must say "raison r" / "raison q" *(check letters
  used in Romandie: r for arithmetic?)*.
- Index start: some textbooks start at a₀ (especially for growth from "today"). The proposal is a₁
  everywhere, with explicit wording in word problems *(check)*.
- `seq.arith` lists `eq.linear` (extended in math-ch) as a prerequisite; same question as in fn.concept.
- `seq.geom` L5 (n by logarithm) needs `eq.exp.log` (11.3), which is not a listed prerequisite; the
  level can be built without it (small powers by trying) or the prerequisite added *(check)*.
- Expression answers with n as the variable and with variable exponents need a parser check.
- Sources: docs/curriculum-notes.md section 7; general knowledge of Swiss Gymnasium textbooks. Not
  reviewed by a teacher.
- **Build (2026-12-06).** Deviations of the generators from sections 4–7:
  - `seq.geom` L3 (explicit formula): q positive only (2, 3, 5, 1/2). Expressions with a variable
    exponent are compared numerically at non-whole n, where (−2)^(n − 1) is undefined.
  - `seq.geom` L4: q from a_k and a_m only with a whole q (2…5, and −2, −3 for a gap of 3); the even
    gap says "positive common ratio". L5 "n from a value" asks for the first term above a bound
    (a₁ in 100…1000, q from 1.05 to 3, n ≤ 40, by logarithms); answering n − 1 carries
    `seq.geom.off-by-one`. Percent growth is a `number` with tolerance 0.01 (calculator).
  - `seq.sum` L4: whole terms only (for q = 1/2, a₁ is a multiple of 2^(n − 1)), so the sums are
    whole. `seq.sum.term-count` also applies to sums written out up to the last term (L2). The
    savings plan is a `number` in Fr. with tolerance 0.01. "n from s_n" has no bug tag.
  - `seq.geom.infinite` L3: four options from the value (or "diverges"), a₁/(1 − q), a₁/(1 + q),
    a₁q/(1 − q) and fillers (2a₁, a₁, −a₁); for a divergent series every wrong value gets the
    "check |q| < 1" feedback. Bug values that would be negative non-whole fractions are left out
    (the validator cannot round-trip them). L5 covers the bouncing ball, a₁ from s, nested squares
    (q = 1/2) and midpoint triangles (q = 1/4); q from s is not built.
  - Scenes: only `table` (n ↦ a_n, partial sums of 1/2 + 1/4 + …); the plane, the staircase and the
    halved square are not used. The arithmetic L1 item is shown as a list or a table.
  - "Wozu?": the 2 % rate and the medication example (halving every 6 h) are stated as examples;
    the spindle card uses the R10 preferred numbers, q = 10^(1/10) ≈ 1.26.
  - fr-CH, it-CH and rm still hold the scaffold keys until the translation run; the validator
    reports those keys as missing in de-CH and en.

## 11. Where it is used

| Years | Who | Situation | Numbers | Source |
|---|---|---|---|---|
| 11 | Everyday: a student saving for a trip | Fixed yearly deposit with interest: a geometric sum | Fr. 1000 at 2 % for 10 years: Fr. 10 949.72 | common knowledge *(check rates)* |
| 11 | Everyday: taking a painkiller | The amount left in the body halves every few hours; repeated doses add up to a limit (geometric series) | 400 mg every 6 h, half-life 6 h: level tends to 800 mg | common knowledge *(check pharmacology)* |
| 11 | Trade: Polymechanikerin EFZ | Spindle speeds of machine tools follow a geometric sequence (Normzahlen, Renard series) | q = 10^(1/10) ≈ 1.26 | DIN 323 / ISO 3 *(check)* |
| 11 | Trade: Logistiker EFZ | Pipes stacked in a triangle: number = 1 + 2 + … + n | 10 rows: 55 pipes | common knowledge |
| 11–12 | Profession after further schooling: Aktuarin | Present value of a pension paid every year for 20 years is a geometric sum | 20 payments, discount factor 1/1.02 | common knowledge |

- **Later mathematics.** Limits of sequences and functions, the derivative and the integral as limits,
  Taylor series, convergence tests in Analysis I.
