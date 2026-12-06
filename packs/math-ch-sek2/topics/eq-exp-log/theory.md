---
topic: eq.exp-log
title: Exponential and logarithmic equations
title_de: Exponential- und Logarithmusgleichungen
area: MA.1
years: [11, 11]
lp21: []
skills: [eq.exp.same-base, eq.exp.log, eq.log]
status: draft
---

## 1. The mathematics

An exponential equation (Exponentialgleichung) has the unknown in an exponent: 2^x = 32,
3·1.05^x = 6, 2^x = 3^(x−1). A logarithmic equation (Logarithmusgleichung) has the unknown inside a
logarithm: log₂(x + 1) = 3, log x + log(x − 3) = 1.

- **Same base (`eq.exp.same-base`).** For b > 0, b ≠ 1 the map x ↦ b^x is one-to-one (strictly
  increasing or decreasing), so b^u = b^v exactly when u = v. Write both sides as powers of one base and
  compare exponents: 4^x = 8 → 2^(2x) = 2³ → 2x = 3 → x = 3/2. 2^(3x−1) = 4^(x+2) → 2^(3x−1) = 2^(2x+4)
  → x = 5. Brackets matter: 4^(x+2) = (2²)^(x+2) = 2^(2(x+2)).
- **Taking logarithms (`eq.exp.log`).** When no common base exists, isolate the power and apply log
  (or ln) on both sides; log(b^x) = x·log b turns the exponent into a factor:
  - b^x = c (c > 0): x = log c / log b = ln c / ln b. 2^x = 10 → x = ln 10 / ln 2 ≈ 3.32.
  - a·b^x = c: divide first, b^x = c/a. 3·1.05^x = 6 → 1.05^x = 2 → x = ln 2 / ln 1.05 ≈ 14.21.
  - b^(px+q) = c: (px + q) = ln c / ln b, then solve the linear equation. 5^(2x−1) = 40 →
    2x − 1 ≈ 2.292 → x ≈ 1.65.
  - two bases: 2^x = 3^(x−1) → x·ln 2 = (x − 1)·ln 3 → x = ln 3 / (ln 3 − ln 2) ≈ 2.71.
  - base e: e^x = 7 → x = ln 7 ≈ 1.95.
  - b^x = c with c ≤ 0 has no solution, since b^x > 0 always.
  - substitution (extended): 4^x − 3·2^x − 4 = 0 with u = 2^x gives u² − 3u − 4 = 0, u = 4 or u = −1;
    2^x = −1 is impossible, so x = 2.
- **Logarithmic equations (`eq.log`).** Domain first (Definitionsmenge): every Numerus must be > 0.
  Then:
  - log_b(u) = k ⇔ u = b^k: log₂(x + 1) = 3 → x + 1 = 8 → x = 7. ln x = 2 → x = e² ≈ 7.39.
  - log_b(u) = log_b(v) ⇔ u = v (one-to-one again): log(2x + 1) = log(x + 4) → x = 3.
  - combine with the laws to one log first: log x + log(x − 3) = 1 → log(x(x − 3)) = 1 →
    x² − 3x − 10 = 0 → x = 5 or x = −2. The law log u + log v = log(uv) holds only for u, v > 0, so the
    step can create a false solution (Scheinlösung): −2 is not in the domain. L = {5}.
  - 2·log x = log(4x) → x² = 4x → x = 0 or x = 4; 0 is not in the domain. L = {4}.
  - A negative number can be a real solution: log₃(x² − 7) = 2 → x² = 16 → x = ±4; both give
    x² − 7 = 9 > 0, L = {−4; 4}. The test is the Numerus, not the sign of x.
- **Check (Probe)** is part of the procedure for logarithmic equations, not an extra.

## 2. Place in the curriculum

- **RLP 2024 Grundlagenfach:** Teilgebiet 1.3 Gleichungen ("exponential equations" named as a basic
  competence); logarithmic equations are not named separately, hence `eq.log` is extended.
- **Before:** `alg.pow.rational`, `alg.log.def`, `alg.log.laws` (this pack); `eq.linear` (math-ch, 7.8);
  `eq.quad.formula` (10.2) for the quadratic step in `eq.log` and for substitution.
- **After:** `fn.exp.halflife` (doubling time and half-life are solutions of b^t = 2 or b^t = 1/2),
  growth modelling, `seq.geom` (which term exceeds a bound), finance (how long until…), later e^x and
  ln x in calculus.
- **Years and tiers:** `eq.exp.same-base` 11.1 basic, `eq.exp.log` 11.3 basic, `eq.log` 11.5 extended.

## 3. How understanding develops

`eq.exp.same-base`: (1) b^x = c with c a power of b; (2) negative and zero exponents (3^x = 1/27,
5^x = 1); (3) a common base other than b (4^x = 8, 9^x = 1/27); (4) linear exponents on both sides
(2^(3x−1) = 4^(x+2)); (5) quadratic exponent (5^(x² − x) = 25, two solutions).

`eq.exp.log`: (1) b^x = c, rounded; (2) a·b^x = c; (3) linear exponent; (4) unknown on both sides with
two bases; (5) substitution u = b^x.

`eq.log`: (1) log_b(linear) = k; (2) log u = log v; (3) two logs combined, one false solution;
(4) choose the domain and the solution set, including a valid negative solution.

Students first see exponential equations as "guess the exponent"; the step to taking logs is the main
hurdle (stage 1 of `eq.exp.log`). For logarithmic equations the hurdle is the domain.

## 4. Models and representations

| Model | Scene | Shows well | Breaks down |
|---|---|---|---|
| Table of powers | none (a table) | 2^x = 32 read off; 2^x = 10 lies between 3 and 4, so a decimal is expected | Only bounds, not the value |
| Graph of y = b^x with a horizontal line y = c | function plot *(check that a plot scene exists in this pack)* | One crossing for c > 0, none for c ≤ 0; the solution as an x-value | Reading off is approximate |
| Two graphs y = log x + log(x − 3) and y = 1 | function plot | Only one crossing: the false solution −2 is visibly absent | Needs a plot of a sum of logs |
| Interval nesting with the calculator | none | 2^3.3 ≈ 9.85, 2^3.4 ≈ 10.56: the meaning of 3.32 | Slow; motivation only |

## 5. Strategies and procedures

- **Is there a common base?** If c and the base are powers of one small number (2, 3, 5, 10), compare
  exponents; otherwise take logs.
- **Isolate the power before taking logs.** Divide by the coefficient; never take the log of a sum term
  by term.
- **ln or log:** either works; ln is natural when the base is e. The exact answer can be left as
  ln c / ln b.
- **Logarithmic equations:** (1) domain; (2) bring to one log on each side or log = number; (3) remove
  the log; (4) solve; (5) keep only solutions in the domain, checked in the original equation.
- **Rounding:** keep full calculator precision in between; round once at the end.

## 6. Typical mistakes

| Tag | Example | Thinking behind it | What helps |
|---|---|---|---|
| `eq.exp.same-base.divide-values` | 2^x = 32 → x = 16 | Exponent equation read as a product 2·x = 32 | 2^16 is huge; count the doublings |
| `eq.exp.same-base.exponent-of-value-only` | 4^x = 8 → x = 3 | Writes 8 = 2³ but leaves 4 unchanged | Both sides to base 2 |
| `eq.exp.same-base.bracket-dropped` | 2^(3x−1) = 4^(x+2) → 3x − 1 = 2x + 2, x = 3 | (2²)^(x+2) read as 2^(2x+2) | Brackets in the exponent; check 2^8 vs 4^5 |
| `eq.exp.same-base.sign-lost` | 9^x = 1/27 → x = 3/2 | Ignores the reciprocal | 1/27 = 3^(−3) |
| `eq.exp.log.coefficient-into-base` | 3·1.05^x = 6 → 3.15^x = 6, x ≈ 1.56 | Multiplies coefficient and base | Order of operations: power first |
| `eq.exp.log.coefficient-subtracted` | 3·1.05^x = 6 → 1.05^x = 3, x ≈ 22.52 | Undoes the factor by subtracting | Factor 3 is undone by dividing |
| `eq.exp.log.quotient-merged` | 2^x = 10 → x = log(10/2) ≈ 0.70 | Quotient of logs read as log of quotient | log 10 / log 2 = 1/0.301 |
| `eq.exp.log.exponent-not-solved` | 5^(2x−1) = 40 → x ≈ 2.29 | Stops at the value of the whole exponent | 2x − 1 = 2.29, then solve for x |
| `eq.log.log-dropped` | log₂(x + 1) = 3 → x = 2 | Removes "log₂" like a factor | log₂ 3 ≠ 3; use the definition |
| `eq.log.base-times` | log₂(x + 1) = 3 → x + 1 = 6, x = 5 | b^k computed as b·k | 2³ = 8 |
| `eq.log.sum-merged` | log x + log(x − 3) = 1 → log(2x − 3) = 1, x = 6.5 | Sum of logs as log of the sum | Product law; check log 6.5 + log 3.5 ≈ 1.36 |
| `eq.log.false-solution-kept` | L = {−2; 5} | Forgets the domain | log(−2) does not exist |
| `eq.log.negative-dropped` | log₃(x² − 7) = 2 → L = {4} | Thinks negative x is never allowed | Check the Numerus: (−4)² − 7 = 9 |

Rules for `bugs` (drop a bug equal to the correct answer or an earlier bug, or not a finite number;
round like the correct answer):
- `eq.exp.same-base.divide-values`: b^x = c → c/b.
- `eq.exp.same-base.exponent-of-value-only`: b^x = c with b = g^k, c = g^m, k ≥ 2 → m (instead of m/k).
- `eq.exp.same-base.bracket-dropped`: in rewriting (g^k)^(px+q) use g^(kpx+q) instead of g^(k(px+q));
  solve the resulting linear equation.
- `eq.exp.same-base.sign-lost`: when c < 1 → −(correct).
- `eq.exp.log.coefficient-into-base`: a·b^x = c → ln c / ln(a·b).
- `eq.exp.log.coefficient-subtracted`: a·b^x = c with c > a → ln(c − a) / ln b.
- `eq.exp.log.quotient-merged`: final step ln q / ln b (q the isolated right side) → log₁₀(q/b).
- `eq.exp.log.exponent-not-solved`: b^(px+q) = c with (p, q) ≠ (1, 0) → ln c / ln b.
- `eq.log.log-dropped`: log_b(u) = k → solve u = k.
- `eq.log.base-times`: log_b(u) = k → solve u = b·k; only when b·k ≠ b^k.
- `eq.log.sum-merged`: log_b u + log_b v = k → solve u + v = b^k.
- `eq.log.false-solution-kept`: all roots of the polynomial step, as a set (only for choice items).
- `eq.log.negative-dropped`: the correct set without its negative elements (only when one is valid).

**Answer form.** No set answer kind exists (as in eq.quadratic). Items with exactly one solution ask
"x = …" (number, fraction or expression). Items with a false solution or two solutions offer three or four
sets to choose from, written L = {−4; 4}, always including the empty set and sets of other sizes.

## 7. Good problems

**`eq.exp.same-base`** (answers whole numbers or fractions; no calculator)
| L | Family | Example | Ranges | Answer |
|---|---|---|---|---|
| 1 | b^x = b^k | 2^x = 32; 10^x = 10000 | b = 2, 3, 5, 10; k = 2–7 | number |
| 2 | k ≤ 0, linear exponent | 3^x = 1/27; 3^(x+1) = 81 | k = −4–0 | number |
| 3 | common base g | 4^x = 8 → 3/2; 9^x = 1/27 → −3/2; 8^x = 16 → 4/3 | g = 2, 3, 5; powers up to g^6 | fraction |
| 4 | linear exponents both sides | 2^(3x−1) = 4^(x+2) → 5 | p, q from −5 to 5; whole or half solution | number or fraction |
| 5 | quadratic exponent | 5^(x² − x) = 25 → L = {−1; 2} | whole roots −5 to 5 | choice (sets) |

**`eq.exp.log`** (answers: "x = exact expression" or "round to 2 decimals", stated per item; both
families at every level, half and half)
| L | Family | Example | Ranges | Answer |
|---|---|---|---|---|
| 1 | b^x = c | 2^x = 10 → ln 10 / ln 2 ≈ 3.32; e^x = 7 → ln 7 | b 1.5–9 or e; c 2–1000, not a power of b | expression or number 2 dp |
| 2 | a·b^x = c | 3·1.05^x = 6 → 14.21 | a 2–5000, b 1.01–1.10 or 0.80–0.99, c/a 0.1–10 | as L1 |
| 3 | b^(px+q) = c | 5^(2x−1) = 40 → 1.65 | p 2–4, q −3–3 | as L1 |
| 4 | two bases | 2^x = 3^(x−1) → 2.71 | bases 2–7, shift 1–3 | as L1 |
| 5 | substitution | 4^x − 3·2^x − 4 = 0 → 2 | u-roots whole, one negative | number |

**`eq.log`** (answers whole numbers or simple fractions; e^k rounded to 2 dp)
| L | Family | Example | Ranges | Answer |
|---|---|---|---|---|
| 1 | log_b(px + q) = k | log₂(x + 1) = 3 → 7; log(2x) = 2 → 50; ln x = 2 → 7.39 | b = 2, 3, 5, 10, e; k = 1–4 | number |
| 2 | log u = log v | log(2x + 1) = log(x + 4) → 3 | linear u, v; solution 1–20 | number |
| 3 | two logs, one false root | log x + log(x − 3) = 1 → 5; 2 log x = log(4x) → 4 | roots whole, −9 to 12 | number or choice |
| 4 | domain and set | log₃(x² − 7) = 2 → {−4; 4} | x² − d with d 1–20 | choice (sets) |

- **Satisfying results:** whole numbers in `same-base` and `eq.log`; in `eq.exp.log` contexts with
  recognisable answers (about 14 years).
- **Avoid:** c = 2b in `divide-values` (bug equals 2: 2^x = 4 gives x = 2 correct and 4/2 = 2);
  log₂(x + q) = 2 (b·k = b^k); quotient-merged items with q/b = 1.
- **Surface forms:** bare equation; "between which whole numbers lies x?" (choice); "how many
  solutions?" (choice); find the false line in a worked solution (top level).
- **Contexts:** savings with interest (how many years until CHF 5000 becomes CHF 6000 at 1.5 %?),
  population, medication level, pH (find the concentration). Context items ask for a rounded number with a
  unit; whole years: say whether to round up.

## 8. Ways to explain it

**A. Same base, same exponent.** "2^x = 32 asks for an exponent. 32 is 2⁵, so 2^x = 2⁵: two powers of 2
are equal only when the exponents are equal. x = 5."

**B. Bring the exponent down.** "2^x = 10 has no nice exponent. The logarithm turns exponents into
factors: log(2^x) = x·log 2. So x·log 2 = log 10, and x = log 10 / log 2 ≈ 3.32. Check: 2^3.32 ≈ 10."

**C. The log has a gate (logarithmic equations).** "Only positive numbers may enter a logarithm. Before
solving, write down which x pass the gate; after solving, send each solution through it again."

## 9. Vocabulary

| EN | DE | FR | IT | RM *(check all)* |
|---|---|---|---|---|
| exponential equation | Exponentialgleichung | équation exponentielle | equazione esponenziale | equaziun exponenziala |
| logarithmic equation | Logarithmusgleichung | équation logarithmique | equazione logaritmica | equaziun logaritmica |
| take logarithms | logarithmieren | passer au logarithme | applicare il logaritmo | logaritmar |
| common base | gemeinsame Basis | base commune | base comune | basa cuminaivla |
| domain | Definitionsmenge | ensemble de définition | dominio | quantitad da definiziun |
| false solution | Scheinlösung | solution parasite *(check)* | soluzione estranea | soluziun apparenta |
| substitution | Substitution | changement de variable | sostituzione | substituziun |
| solution set | Lösungsmenge | ensemble des solutions | insieme delle soluzioni | quantitad da soluziuns |
| check | Probe | vérification | verifica | prova |

## 10. Open questions and sources

- Is the exact form ln c / ln b, log c / log b or log_b c expected in Swiss classes? The checker compares
  by value, so all pass, but the worked solution shows one; this note uses ln *(check)*.
- Substitution (L5 of `eq.exp.log`): basic or extended? It needs the quadratic formula.
- `eq.log` as extended: RLP 2024 does not name logarithmic equations; confirm they are optional.
- Rounding of whole-year answers in contexts (up, or to the nearest year).
- Sources: docs/curriculum-notes.md section 7, packs/math-ch-sek2/src/curriculum.ts, the eq-quadratic
  note (answer-form decision). Standard mathematics written from general knowledge. Not reviewed by a
  teacher.
- **Build (2026-12-06), deviations from this note:**
  - `eq.exp.same-base` L1 also uses the bases 4, 6, 7 and L3 also the common base 10 (100ˣ = 1000), for
    larger problem pools. Negative fractional results at L3 (9ˣ = 1/27 → −3/2) are typed in an expression
    field, not fraction boxes (negative fractions do not round-trip there). L4 answers (whole or half)
    are typed as decimals. L5 offers the correct set, one root, the empty set and the sign-swapped pair.
  - `eq.exp.log` L5 (substitution) is marked extended (open question above). L2 includes savings items
    (capital, rate, target) answered in years to 2 decimals; whole-year rounding is not asked. L4 (two
    bases) has no bug tag of section 6 that applies; it carries none.
  - `eq.log` L2 (log u = log v) has no applicable bug tag. `false-solution-kept` and `negative-dropped`
    exist only as choice options (as the rules say); `log-dropped` and `base-times` also appear as set
    options at L4 when they give whole square roots. L4 mixes x² − d items (60 %) with set items of L3.
  - Not built: the surface forms "between which whole numbers lies x?", "how many solutions?" and
    "find the false line", the c ≤ 0 (no solution) items, and the function-plot model (no plot scene).
  - The worked solutions use ln throughout; exact answers are compared by value, so log forms pass.

## 11. Where it is used

| Years | Who | Situation | Numbers | Source |
|---|---|---|---|---|
| 11 | Everyday: savings account | How many years until CHF 8000 grows to CHF 10 000 at 1 % interest? | 1.01^n = 1.25, n ≈ 22.43, so 23 years | common knowledge |
| 11 | Kauffrau EFZ (bank) | At 8 % yearly return, when has a sum doubled? | 1.08^n = 2, n ≈ 9.01 | common knowledge |
| 11 | Fachmann Gesundheit EFZ | A drug level falls by 20 % per hour; when is it below a quarter of the start? | 0.8^t = 0.25, t ≈ 6.21 h | common knowledge *(check)* |
| 11 | Laborantin EFZ, chemistry | From pH 4.5 find the H⁺ concentration: log c = −4.5 | c ≈ 3.16·10^(−5) mol/l | common knowledge |
| 11 | Archaeologist (after university) | Radiocarbon dating: 0.5^(t/5730) = 0.6, t ≈ 4220 years | half-life 5730 years | common knowledge |
