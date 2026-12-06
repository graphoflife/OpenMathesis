---
topic: alg.powers-logs
title: Powers, roots and logarithms
title_de: Potenzen, Wurzeln und Logarithmen
area: MA.1
years: [10, 11]
lp21: []
skills: [alg.pow.rational, alg.log.def, alg.log.laws]
status: draft
---

## 1. The mathematics

- **Rational exponents (`alg.pow.rational`).** For a > 0 and whole numbers m, n with n ≥ 2:
  a^(1/n) = ⁿ√a and a^(m/n) = (ⁿ√a)^m = ⁿ√(a^m). Why: the power laws from year 9 should keep working.
  If (a^(1/n))^n = a^(1/n · n) = a¹ = a, then a^(1/n) must be the positive number whose n-th power is a,
  which is ⁿ√a. Negative exponents as before: a^(−m/n) = 1/a^(m/n). Example: 8^(2/3) = (∛8)² = 2² = 4;
  27^(−2/3) = 1/9.
- **All power laws hold** for rational exponents (base positive): a^r·a^s = a^(r+s), a^r : a^s = a^(r−s),
  (a^r)^s = a^(r·s), a^r·b^r = (ab)^r. So √x·∛x = x^(1/2 + 1/3) = x^(5/6), and ∜(x³) = x^(3/4).
- **Root laws** are the same laws in root notation: √a·√b = √(ab), √a : √b = √(a/b),
  ᵐ√(ⁿ√a) = ᵐⁿ√a. Partial root extraction (teilweise Wurzelziehen): √50 = √(25·2) = 5√2. There is **no**
  law for sums: √(9 + 16) = 5, but √9 + √16 = 7.
- **Base restriction.** Non-integer exponents are defined only for a > 0 (a ≥ 0 for positive
  exponents). ∛(−8) = −2 is a root, but (−8)^(1/3) is left undefined in most Swiss textbooks, because
  (−8)^(1/3) = (−8)^(2/6) would otherwise give +2 *(check the convention used in class)*.
- **Logarithm (`alg.log.def`).** For b > 0, b ≠ 1 and a > 0: log_b(a) is the exponent x with b^x = a.
  "To which power must I raise b to get a?" log₂(8) = 3 because 2³ = 8; log₃(1/9) = −2; log₉(3) = 1/2;
  log₄(8) = 3/2 because 4^(3/2) = 8. Special values: log_b(1) = 0, log_b(b) = 1, log_b(b^x) = x,
  b^(log_b a) = a. There is no log of 0 or of a negative number: no power of a positive base gives them.
- **Notation.** log means base 10 (also lg, Zehnerlogarithmus, dekadischer Logarithmus); ln means base e
  (natürlicher Logarithmus), e ≈ 2.718. Here e and ln are calculator keys; the meaning of e follows in
  `fn.exp-log`. log_b(a) is spoken "Logarithmus von a zur Basis b"; a is the Numerus.
- **Logarithm laws (`alg.log.laws`).** For u, v > 0 and any real r:
  - log_b(u·v) = log_b u + log_b v
  - log_b(u/v) = log_b u − log_b v
  - log_b(u^r) = r·log_b u
  - change of base (Basiswechsel): log_b a = log a / log b = ln a / ln b.
  Why: write u = b^p and v = b^q. Then u·v = b^(p+q), so log_b(uv) = p + q. The others follow the same
  way from the power laws. Change of base: from b^x = a take log on both sides, x·log b = log a. This is
  how a calculator with only log and ln gives log₃(20) = ln 20 / ln 3 ≈ 2.73.
- **No laws for** log(u + v), log u · log v, (log u)^r, log u / log v. Each has a typical wrong use (section 6).

## 2. Place in the curriculum

- **RLP 2024 Grundlagenfach:** Teilgebiet 1.2 Terme ("laws for powers, roots, logarithms"), marked as a
  basic competence (BfKA) for general study readiness.
- **Before:** `pow.laws` (year 9.2) and `pow.negative` (9.5) from math-ch, `root.square` (8.1). Fractions
  as exponents use fraction arithmetic (adding 1/2 + 1/3).
- **After:** `eq.exp.same-base`, `eq.exp.log`, `eq.log` (equations), `fn.exp.growth` and
  `fn.exp.halflife` (growth needs b^(t/T) and solving for t), `fn.log.graph`, `seq.geom`; later
  derivatives of x^(1/2) and of ln x, power functions x^r.
- **Years and tiers:** `alg.pow.rational` 10.2, `alg.log.def` 10.8, `alg.log.laws` 11.0, all basic.
  Some schools introduce logarithms only in year 11 together with exponential functions *(check)*.

## 3. How understanding develops

`alg.pow.rational`: (1) unit fractions as roots: 16^(1/2), 27^(1/3), 32^(1/5); (2) m/n with whole
results, root first: 8^(2/3), 16^(3/4); (3) negative rational exponents: 27^(−2/3), (1/4)^(−3/2);
(4) laws with variables: √x·∛x as one power, ∜(x³)·x^(1/4); (5) roots simplified and combined:
√50 = a√2, √12 + √27 = 5√3.

`alg.log.def`: (1) powers of the base with positive exponent: log₂ 32, log 1000; (2) zero, one and
negative exponents: log₅ 1, log 0.01, log₃(1/9); (3) translating b^x = a ⇄ log_b a = x (choice);
(4) fractional results: log₉ 3, log₄ 8, log₈ 4; (5) the unknown elsewhere: log_x 64 = 3, log₂ x = −3.

`alg.log.laws`: (1) one law at a time with exact values: log₂(4·8), log₂(32/4), log₂(8⁵);
(2) combine to one log or split (with variables, by value); (3) mixed: log 25 + log 4, log₃ 54 − log₃ 2;
(4) change of base with the calculator, 2 decimals; (5) which statement is true (choice among the wrong
laws).

## 4. Models and representations

| Model | Scene | Shows well | Breaks down |
|---|---|---|---|
| Table of powers of 2 (or 3, 10) | none (a table) | log as "find the exponent in the row"; log₂(4·8) = 2 + 3 because 2²·2³ = 2⁵ | Only exact powers |
| Number line with a log scale | none yet *(check scene catalog for a log axis)* | Equal steps for equal factors; why log(100) − log(10) = log(1000) − log(100) | Abstract before the definition is clear |
| Repeated halving of a square side (√2) | none | A4 paper: side ratio √2, A3 = two A4; 2^(1/2) as "half a doubling" | Only square roots |
| Slide rule (Rechenschieber) picture | none | Multiplication becomes addition of lengths | Few students have seen one |

Teach the table of powers first; it carries both the definition and the first three laws.

## 5. Strategies and procedures

- **Rational power without calculator:** root first, then power: 64^(2/3) = (∛64)² = 16 keeps numbers
  small. Negative sign: take the reciprocal at the end.
- **Simplify with variables:** rewrite every root as a power, then use the power laws, then (if asked)
  back to roots.
- **log_b a by hand:** write a as a power of b (or of a common base): log₄ 8: 4 = 2², 8 = 2³, so
  4^x = 8 means 2x = 3, x = 3/2.
- **Laws:** check by an exact example (log₂ 4 + log₂ 8 = 5 = log₂ 32) before trusting a transformation.
- **Calculator:** log_b a = ln a / ln b; round only at the end, to the asked places.

## 6. Typical mistakes

| Tag | Example | Thinking behind it | What helps |
|---|---|---|---|
| `alg.pow.rational.exp-as-factor` | 8^(1/3) = 8/3 | Power read as multiplication | 8^(1/3)·8^(1/3)·8^(1/3) = 8; check the cube |
| `alg.pow.rational.root-index-swapped` | 64^(2/3) = 512 | Root and power index confused | Denominator = root, "the root is downstairs" |
| `alg.pow.rational.negative-sign` | 27^(−2/3) = −9 | Minus in the exponent makes the result negative | 2^(−1) = 1/2 from year 9 |
| `alg.pow.rational.root-of-sum` | √(9 + 16) = 7 | Root distributed over a sum | 5² = 25; no law for sums |
| `alg.pow.rational.exp-fraction-add` | x^(1/2)·x^(1/3) = x^(2/5) | Adds numerators and denominators | Common denominator: 3/6 + 2/6 |
| `alg.pow.rational.exp-multiplied` | x^(1/2)·x^(1/3) = x^(1/6) | Product law confused with power of a power | x^(1/6) is smaller than x^(1/2) for x > 1 |
| `alg.log.def.quotient` | log₂ 8 = 4 | log read as division | 2⁴ = 16, not 8 |
| `alg.log.def.base-arg-swapped` | log₉ 3 = 2 | Knows 3² = 9, reads it the wrong way | Ask "9 to the what is 3?" |
| `alg.log.def.sign-lost` | log₃(1/9) = 2 | Ignores that 1/9 = 3^(−2) | 3² = 9, not 1/9 |
| `alg.log.def.log-one` | log₅ 1 = 1 | 1 looks like "the base once" | 5⁰ = 1 |
| `alg.log.def.form-swapped` | 2⁵ = 32 → log₅ 32 = 2 | Base and exponent exchanged | The base stays the base |
| `alg.log.laws.log-of-sum` | log(100 + 1000) = 5 | Product law used for a sum | log 1100 ≈ 3.04 |
| `alg.log.laws.product-multiplied` | log₂(4·8) = 6 | log of product as product of logs | 2⁶ = 64, not 32 |
| `alg.log.laws.quotient-divided` | log₂(32/4) = 5/2 | log of quotient as quotient of logs | log₂ 8 = 3 |
| `alg.log.laws.power-outside` | log₂(8²) = 9 | Exponent applied to the log | log₂ 64 = 6 |
| `alg.log.laws.base-change-inverted` | log₃ 20 = ln 3 / ln 20 ≈ 0.37 | Fraction upside down | 3^0.37 ≈ 1.5, far from 20 |

Rules for `bugs` (drop a bug equal to the correct answer or to an earlier bug; drop it when it is not a
finite number):
- `alg.pow.rational.exp-as-factor`: a^(m/n) → a·m/n (as a fraction); with a negative exponent a·(−m/n).
- `alg.pow.rational.root-index-swapped`: a^(m/n) → a^(n/m); only when that is a whole number or a
  fraction with denominator up to 100.
- `alg.pow.rational.negative-sign`: a^(−m/n) → −a^(m/n).
- `alg.pow.rational.root-of-sum`: √(p + q) with p, q perfect squares → √p + √q (also ⁿ√ with n-th powers).
- `alg.pow.rational.exp-fraction-add`: x^(p/q)·x^(r/s) → x^((p+r)/(q+s)).
- `alg.pow.rational.exp-multiplied`: x^(p/q)·x^(r/s) → x^(pr/(qs)).
- `alg.log.def.quotient`: log_b a → a/b.
- `alg.log.def.base-arg-swapped`: log_b a → log_a b = 1/(correct); only when correct ≠ 0, ±1.
- `alg.log.def.sign-lost`: log_b a with a < 1 → −(correct).
- `alg.log.def.log-one`: log_b 1 → 1; log_b b → 0.
- `alg.log.def.form-swapped` (choice): b^x = a is offered as log_x a = b.
- `alg.log.laws.log-of-sum`: log_b(u + v) → log_b u + log_b v.
- `alg.log.laws.product-multiplied`: log_b(u·v) → log_b u · log_b v.
- `alg.log.laws.quotient-divided`: log_b(u/v) → log_b u / log_b v.
- `alg.log.laws.power-outside`: log_b(u^r) → (log_b u)^r.
- `alg.log.laws.base-change-inverted`: log_b a → ln b / ln a, rounded like the correct answer.

## 7. Good problems

Item families (L = level). Exact items expect no calculator; rounded items say "round to 2 decimals".

**`alg.pow.rational`**
| L | Family | Example | Ranges | Answer |
|---|---|---|---|---|
| 1 | a^(1/n), whole result | 32^(1/5) = 2 | root value 2–10, n = 2–5, a ≤ 1000 | number |
| 2 | a^(m/n), whole result | 16^(3/4) = 8 | root value 2–5, m = 2–4, result ≤ 1000 | number |
| 3 | negative or fraction base | 27^(−2/3) = 1/9; (4/9)^(3/2) = 8/27 | as L2 | fraction |
| 4 | write as one power | √x·∛x = x^(5/6); ∜(x³) : √x | denominators 2–6 | expression, form check positive exponents |
| 5 | partial root, combine | √72 = a·√2, a = 6; √12 + √27 = a·√3 | square factor 4–100, radicand ≤ 300 | number |

**`alg.log.def`**
| L | Family | Example | Ranges | Answer |
|---|---|---|---|---|
| 1 | b^k, k ≥ 1 | log₂ 32 = 5; log 1000 = 3 | b = 2, 3, 5, 10; k = 1–6 | number |
| 2 | k ≤ 0 | log 0.01 = −2; log₃(1/9) = −2; log₇ 1 = 0 | k = −4–0 | number |
| 3 | translate the forms | 2⁵ = 32 ⇔ ? (4 options) | as L1 | choice |
| 4 | fractional result | log₉ 3 = 1/2; log₄ 8 = 3/2; log₈ 4 = 2/3 | bases 4, 8, 9, 16, 25, 27 | fraction |
| 5 | unknown base or Numerus | log_x 64 = 3 → 4; log₂ x = −3 → 1/8 | as L1–L2 | number or fraction |

**`alg.log.laws`**
| L | Family | Example | Ranges | Answer |
|---|---|---|---|---|
| 1 | one law, exact | log₂(4·8); log₂(32/4); log₂(8⁵) | powers of 2, 3, 10 with exponents ≤ 6 | number |
| 2 | two logs to one value | log 25 + log 4 = 2; log₃ 54 − log₃ 2 = 3 | product or quotient a power of the base | number |
| 3 | one log ⇄ sum (variables) | log(x²y) = 2 log x + log y | x, y > 0 | expression *(check that the checker samples positive x, y)* |
| 4 | change of base | log₃ 20 ≈ 2.73 | b 2–9, a 2–500, a not a power of b | number, 2 decimals |
| 5 | which law is true | log(u+v) = …? | 4 statements, the wrong ones from section 6 | choice |

- **Satisfying results:** whole numbers and simple fractions at L1–L3; at L4 values between 1 and 10.
- **Avoid:** a = 4 with 4^(1/2) = 2 (exp-as-factor 2 and root coincide: 4·1/2 = 2); log₂ 4 = 2 (quotient
  bug also 2); log₂ 2 and log_b 1 too often; u = v = 2 in law items (2 + 2 = 2·2).
- **Surface forms:** bare term; missing number (8^(?) = 4); "Which is equal?" choice; find the wrong line
  in a worked transformation (top level).
- **Contexts:** pH, decibel, A-format paper, semitones (section 11). Keep them short; the topic is mainly
  algebra.

## 8. Ways to explain it

**A. Keep the laws working (rational exponents).** "What could 9^(1/2) be? Square it: (9^(1/2))² = 9¹ = 9.
So 9^(1/2) is the number whose square is 9: it is 3. The denominator is the root, the numerator the power."

**B. The exponent question (logarithm).** "log₂ 8 asks: 2 to the power of what gives 8? Count: 2, 4, 8,
three times. log₂ 8 = 3. A logarithm is always an exponent."

**C. Multiply becomes add (laws).** "In the table of powers of 2, multiplying two numbers means adding
their exponents: 4·8 = 2²·2³ = 2⁵. The log reads off the exponents, so log₂(4·8) = 2 + 3."

## 9. Vocabulary

| EN | DE | FR | IT | RM *(check all)* |
|---|---|---|---|---|
| power | Potenz | puissance | potenza | potenza |
| base | Basis | base | base | basa |
| exponent | Exponent, Hochzahl | exposant | esponente | exponent |
| n-th root | n-te Wurzel | racine n-ième | radice n-esima | ragisch n-avla |
| radicand | Radikand | radicande | radicando | radicand |
| rational exponent | rationaler Exponent | exposant rationnel | esponente razionale | exponent raziunal |
| logarithm | Logarithmus | logarithme | logaritmo | logaritmus |
| argument (of log) | Numerus | argument | argomento | numerus |
| common logarithm | Zehnerlogarithmus | logarithme décimal | logaritmo decimale | logaritmus decimal |
| natural logarithm | natürlicher Logarithmus | logarithme naturel (népérien) | logaritmo naturale | logaritmus natural |
| laws of logarithms | Logarithmengesetze | propriétés des logarithmes | proprietà dei logaritmi | leschas dals logaritmus |
| change of base | Basiswechsel | changement de base | cambiamento di base | midada da basa |

## 10. Open questions and sources

- (−8)^(1/3): undefined or −2 in Swiss Gymnasium classes? The note assumes positive bases only.
- Is log_b written with a subscript in all four language regions, and is lg used for base 10 in fr/it?
- Logarithms in year 10 (end) or only year 11? Placement 10.8 is a guess *(check)*.
- Expression checking of logs with variables needs positive sample values; confirm the checker does that.
- Calculator in the app: rounded items assume a calculator is allowed (TI-30 or similar in class).
- **Build notes (first content run).** Where the generators deviate from sections 6 and 7:
  - `alg.pow.rational` level 4 asks for the exponent as a fraction (√x · ∛x = x^□, □ = 5/6), not for an
    expression: core's one-power form check reads only whole exponents. Level 5 also has the root of a sum
    (√(9 + 16)) for `root-of-sum`. Levels 1 and 2 sometimes ask for the missing exponent (8^□ = 4).
  - `alg.log.def` levels 1 and 2 also use the bases 4, 6, 7 and 8 (larger problem pool); level 4 also
    32 and 81 and only positive Numerus exponents (a negative fraction cannot be checked by the validator
    yet, see below).
  - `alg.log.laws` level 3 is a missing number (log₂(8x³) = □ + 3 · log₂ x) with one variable x: typing the
    given term back would pass the numerical check of an expression answer, and two positive variables
    leave too few sample points. Level 2 and 3 items have no exact bug values.
  - Negative non-whole bug values in fraction boxes (125 · (−1/3) for `exp-as-factor`, −8/27 for
    `negative-sign` with a fraction base) are left out: the validator writes them as −(1/9), which core does not read back.
  - No scenes: there is no table or log-scale scene; the table of powers is written as a row of equations.
- Sources: docs/curriculum-notes.md section 7 (RLP 2024 summary), packs/math-ch-sek2/src/curriculum.ts,
  the eq-quadratic note for format. The mathematics is standard; written from general knowledge, not from
  a specific textbook. Not reviewed by a teacher.

## 11. Where it is used

| Years | Who | Situation | Numbers | Source |
|---|---|---|---|---|
| 10–11 | Everyday: chemistry, swimming pool | pH = −log of the H⁺ concentration; pool water around pH 7.2 | 10^(−7.2) mol/l; one pH step is a factor 10 | common knowledge |
| 10 | Drucktechnologin EFZ | A-format paper: side ratio √2, each size halves the area | A4 210 × 297 mm, 297/210 ≈ 1.414 | ISO 216 |
| 10–11 | Musikinstrumentenbauer EFZ (piano tuning) | Each semitone multiplies the frequency by 2^(1/12) | 440 Hz · 2^(3/12) ≈ 523 Hz (C) | common knowledge |
| 11 | Akustiker (Audioakustikerin EFZ) | Sound level in dB is 10·log of the intensity ratio; +10 dB is ten times the intensity | 80 dB vs 90 dB | common knowledge |
| 11 | Seismologist (after university) | Earthquake magnitude is logarithmic; one step means about 32 times more energy | 10^1.5 ≈ 31.6 | Swiss Seismological Service *(check)* |
