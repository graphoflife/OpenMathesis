---
topic: fn.exp-log
title: Exponential and logarithmic functions
title_de: Exponential- und Logarithmusfunktionen
area: MA.3
years: [11, 11]
lp21: []
skills: [fn.exp.growth, fn.exp.halflife, fn.log.graph]
status: draft
---

## 1. The mathematics

- **Exponential function (Exponentialfunktion).** f(x) = a·b^x with a ≠ 0, b > 0, b ≠ 1. a = f(0) is the
  start value (Anfangswert), b the growth factor (Wachstumsfaktor). Each step of 1 in x multiplies the
  value by b: f(x + 1) = b·f(x). This is the defining property, in contrast to linear functions, where
  each step adds the same amount.
- **Growth and decay (`fn.exp.growth`).** A change of p % per step gives b = 1 + p/100 (growth,
  b > 1) or b = 1 − p/100 (decay, Zerfall/Abnahme, 0 < b < 1). 1.5 % interest: b = 1.015; 20 % loss per
  hour: b = 0.8. After n steps: a·b^n. CHF 5000 at 1.5 % for 10 years: 5000·1.015^10 ≈ CHF 5802.70.
  - From two values: f(0) = 200, f(2) = 450 → b² = 2.25 → b = 1.5, f(x) = 200·1.5^x. In general from
    f(x₁) and f(x₂): b = (f(x₂)/f(x₁))^(1/(x₂ − x₁)).
  - Other time units: a rate per year used over months gives b^(t/12).
  - Base e: every a·b^x can be written a·e^(kx) with k = ln b (k > 0 growth, k < 0 decay). e ≈ 2.71828
    is the base for which the graph of e^x has slope 1 at (0|1); its full meaning comes with derivatives.
    In this topic e appears as a given base (continuous growth, physics formulas) *(check how much of e
    is taught before calculus)*.
- **Doubling time and half-life (`fn.exp.halflife`).** The doubling time T_d (Verdoppelungszeit) solves
  b^T = 2, so T_d = ln 2 / ln b; the half-life T_½ (Halbwertszeit) solves b^T = 1/2, so
  T_½ = ln 0.5 / ln b = −ln 2 / ln b. These times do not depend on the start value or the moment: from
  any time on, the amount doubles (halves) after T. Hence f(t) = a·2^(t/T_d) and f(t) = a·(1/2)^(t/T_½).
  - 5 % growth: T_d = ln 2 / ln 1.05 ≈ 14.21. Rule of 70 (Faustregel): T_d ≈ 70/p, here 14.
  - Cs-137, T_½ = 30 years: per year b = 0.5^(1/30) ≈ 0.9772, about 2.28 % decay per year; 10 % is left
    after 30·ln 0.1 / ln 0.5 ≈ 99.66 years.
- **Logarithm function (`fn.log.graph`).** g(x) = log_b x is the inverse function of f(x) = b^x: it
  undoes it (log_b(b^x) = x and b^(log_b x) = x). Its graph is the mirror image of y = b^x at the line
  y = x. Properties, read from the mirror:

  | | y = b^x (b > 1) | y = log_b x (b > 1) |
  |---|---|---|
  | domain | all real x | x > 0 |
  | range | y > 0 | all real y |
  | fixed point | (0\|1) | (1\|0) |
  | another point | (1\|b) | (b\|1) |
  | asymptote | y = 0 (x-axis), for x → −∞ | x = 0 (y-axis), for x → 0⁺ |
  | monotony | increasing | increasing, ever more slowly |

  For 0 < b < 1 both are decreasing. log_(1/b) x = −log_b x: the graph is mirrored at the x-axis.
- **Transformations** (from fn.concept): y = log_b(x − h) + k is shifted h right and k up: domain x > h,
  asymptote x = h, zero where log_b(x − h) = −k, i.e. x = h + b^(−k). For y = a·b^x + k the horizontal
  asymptote is y = k.
- **Inverse of an exponential term:** y = b^x + k ⇒ x = log_b(y − k), so f⁻¹(x) = log_b(x − k)
  = ln(x − k) / ln b.

## 2. Place in the curriculum

- **RLP 2024 Grundlagenfach:** Teilgebiet 2.1 Funktionen: "exponential and logarithmic functions" are a
  basic competence (BfKA); transformations, inverse functions and modelling are also named in 2.1.
- **Before:** `alg.pow.rational`, `alg.log.def` (this pack); `pct.change` (math-ch, 7.8) for growth
  factors; `fn.inverse` (10.8) for the logarithm as an inverse; `eq.exp.log` for times.
- **After:** derivatives of e^x and ln x, integration, differential equations of growth (university),
  logistic growth, `seq.geom` (an exponential function sampled at whole numbers), statistics with log
  scales.
- **Years and tiers:** `fn.exp.growth` 11.1 basic, `fn.exp.halflife` 11.4 basic, `fn.log.graph` 11.6
  extended. The RLP lists logarithmic functions as basic; `fn.log.graph` is extended here because the
  graph work is lighter in some schools *(check: maybe basic)*.

## 3. How understanding develops

`fn.exp.growth`: (1) from a percentage to the factor and back (3 % → 1.03, 0.85 → −15 %); (2) value after
n steps; (3) term a·b^x from a start value and a percentage, or from two values; (4) other time units and
base e; (5) linear or exponential? from a table (choice).

`fn.exp.halflife`: (1) whole multiples of T (80 g, T = 5 years, after 15 years: 10 g); (2) T from b or p
(rounded), the rule of 70 as a check; (3) amount after any time with a·(1/2)^(t/T); (4) b or p per unit
from T; (5) time until a fraction remains.

`fn.log.graph`: (1) points and properties of y = b^x and y = log_b x; (2) the mirror: inverse of b^x and
of b^x + k; (3) shifted logs: domain, asymptote, zero; (4) match term and graph (choice).

The main conceptual step is from "adding a fixed amount" to "multiplying by a fixed factor"; students
keep falling back to linear thinking (section 6).

## 4. Models and representations

| Model | Scene | Shows well | Breaks down |
|---|---|---|---|
| Table with a ×b column | none (a table) | f(x + 1) = b·f(x); ratios constant, differences not | Hides values between steps |
| Graph of a·b^x | function plot *(check that a plot scene exists in this pack)* | Fast growth, asymptote y = 0, (0\|a) | Students read off values imprecisely |
| Graph of b^x and log_b x with y = x | function plot | Mirror image, swapped points (0\|1) ↔ (1\|0) | Needs equal axis scales |
| Paper folding / halving a bar | none | Half-life: each step halves what is left, never zero | Only whole steps |
| Account statement over years | none | Compound interest as repeated multiplication | Real interest is tiny in CHF today |

## 5. Strategies and procedures

- **Percent to factor:** growth 1 + p/100, decay 1 − p/100. Check: factor > 1 means growth.
- **Value after n steps:** a·b^n, never a + n·(p % of a).
- **Term from two values:** divide the values to get b^(Δx), take the root, then a = f(x₁)/b^(x₁).
- **Times:** solve b^T = 2 (or 1/2) with logs; for a known T use a·2^(t/T) or a·(1/2)^(t/T) directly.
- **Rule of 70** for a quick check, exact within about 5 % for p up to 10.
- **Graph facts of the log:** start from the exponential and swap x and y.

## 6. Typical mistakes

| Tag | Example | Thinking behind it | What helps |
|---|---|---|---|
| `fn.exp.growth.linear` | 5000 at 1.5 % for 10 y → 5750 | Adds the same interest each year | Interest also grows on the interest |
| `fn.exp.growth.decay-factor-is-rate` | 2000 with −20 % per step, 5 steps → 2000·0.2⁵ = 0.64 | Uses the rate as factor | What is left: 80 % |
| `fn.exp.growth.start-times-factor` | 200·1.5^3 computed as (200·1.5)^3 | Power applied to the product | Power first, then multiply |
| `fn.exp.growth.factor-as-percent` | b = 1.08 → "108 % growth" | Reads the factor as the rate | 1.08 = 100 % + 8 % |
| `fn.exp.growth.root-skipped` | f(0) = 200, f(2) = 450 → b = 2.25 | Ratio taken as one step | Two steps: b·b = 2.25 |
| `fn.exp.halflife.linear-halving` | 80 g, three half-lives → 80/6 ≈ 13.33 g | "Half three times" as dividing by 2·3 | 80 → 40 → 20 → 10 |
| `fn.exp.halflife.time-not-scaled` | 80·0.5^10 after 10 years with T = 5 | Exponent in years, not in half-lives | t/T counts the half-lives |
| `fn.exp.halflife.hundred-over-rate` | 5 % → doubles in 20 years | 5 % of the start, 20 times | Compound growth is faster: 14.2 |
| `fn.exp.halflife.ln-inverted` | T_d = ln 1.05 / ln 2 ≈ 0.07 | Fraction upside down | Doubling at 5 % cannot take 0.07 years |
| `fn.exp.halflife.rate-linear` | T_½ = 30 y → 50/30 ≈ 1.67 % per year | Shares the 50 % equally | 0.5^(1/30) |
| `fn.log.graph.zero-at-shift` | y = log(x − 2): zero at x = 2 | Zero placed at the shift | log 1 = 0, so x − 2 = 1 |
| `fn.log.graph.shift-sign` | y = log(x − 2): asymptote x = −2 | Reads the sign from the term | Where is x − 2 = 0? |
| `fn.log.graph.inverse-reciprocal` | inverse of 2^x is 1/2^x | f⁻¹ read as 1/f | f⁻¹ undoes f: f⁻¹(8) = 3 |
| `fn.log.graph.inverse-order` | inverse of 2^x + 1 is log₂ x − 1 | Undoes the steps in the wrong order | Undo the last step first: subtract 1 |

Rules for `bugs` (round like the correct answer; drop a bug equal to the correct answer or an earlier
bug, or rounding to 0):
- `fn.exp.growth.linear`: a·(1 + n·p/100) (decay: a·(1 − n·p/100), only while positive).
- `fn.exp.growth.decay-factor-is-rate`: decay by p % → a·(p/100)^n.
- `fn.exp.growth.start-times-factor`: a·b^n → (a·b)^n; only when the result is below 10⁹.
- `fn.exp.growth.factor-as-percent`: from factor b → 100·b (instead of 100·(b − 1)).
- `fn.exp.growth.root-skipped`: from f(x₁), f(x₂) with x₂ − x₁ ≥ 2 → b = f(x₂)/f(x₁).
- `fn.exp.halflife.linear-halving`: after k = t/T half-lives (k ≥ 2 whole) → a/(2k).
- `fn.exp.halflife.time-not-scaled`: a·(1/2)^t (or a·2^t for doubling) instead of t/T in the exponent.
- `fn.exp.halflife.hundred-over-rate`: T = 100/p.
- `fn.exp.halflife.ln-inverted`: T = ln b / ln 2 (half-life: ln b / ln 0.5).
- `fn.exp.halflife.rate-linear`: p per unit from T_½ → 50/T (doubling: 100/T).
- `fn.log.graph.zero-at-shift`: zero of log_b(x − h) + k → x = h (point (h|0)).
- `fn.log.graph.shift-sign`: asymptote or domain bound of log_b(x − h) → −h.
- `fn.log.graph.inverse-reciprocal`: inverse of f → 1/f(x) (expression; differs by value).
- `fn.log.graph.inverse-order`: inverse of b^x + k → log_b(x) − k.

## 7. Good problems

**`fn.exp.growth`**
| L | Family | Example | Ranges | Answer |
|---|---|---|---|---|
| 1 | percent ⇄ factor | 3 % growth → 1.03; factor 0.85 → −15 % | p 0.5–50, one decimal | number |
| 2 | value after n steps | CHF 5000, 1.5 %, 10 y → 5802.70 | a 100–50 000, p 0.5–25, n 2–30 | number, 2 dp (CHF to 0.05 *(check)*) |
| 3 | term from start and rate, or two values | f(0) = 200, f(2) = 450 → 200·1.5^x | b with a nice root (1.5, 1.2, 0.8), Δx 1–3 | expression |
| 4 | other units, base e | 6 % per year, after 18 months; 50·e^(0.3·4) | t in months or hours | number, 2 dp |
| 5 | linear or exponential? | table of 4 values | ratios constant or differences constant | choice |

**`fn.exp.halflife`**
| L | Family | Example | Ranges | Answer |
|---|---|---|---|---|
| 1 | whole half-lives / doublings | 80 g, T = 5 y, after 15 y → 10 g | a a multiple of 2^k, k 1–6 | number |
| 2 | T from p or b | 5 % → 14.21 | p 1–20 (growth), 1–50 (decay) | number, 2 dp |
| 3 | amount at any time | 80 g, T = 5 y, after 7 y → 30.31 g | t/T not whole, 0.2–6 | number, 2 dp |
| 4 | rate per unit from T | T_½ = 30 y → 2.28 % per year | T 2–10 000 | number, 2 dp |
| 5 | time until a fraction is left | 10 % of Cs-137 → 99.66 y | fraction 1–90 % | number, 2 dp |

**`fn.log.graph`**
| L | Family | Example | Ranges | Answer |
|---|---|---|---|---|
| 1 | points and properties | "Which point lies on y = log₃ x?" (3\|1); range of 2^x | b = 2, 3, 10, e, 1/2 | choice or point |
| 2 | inverse | of 2^x → log₂ x = ln(x)/ln(2); of 3^x + 1 → ln(x − 1)/ln 3 | b 2–10, k −5–5 | expression |
| 3 | shifted log | y = log₂(x − 3) + 1: asymptote x = 3, zero (3.5\|0) | h −5–5, k −3–3 | number or point |
| 4 | match term and graph | 4 graphs (shift, mirror, base < 1) | as L3 | choice *(needs a plot scene)* |

- **Satisfying results:** whole half-lives, doubling times near whole numbers (b = 1.0718 doubles in 10),
  growth factors with exact roots.
- **Avoid:** n = 1 (linear bug equals the correct value); p = 50 decay with a/(2k) items (coincidences);
  money values with more than 2 decimals in the question; stock market contexts (no investment advice).
- **Surface forms:** bare term, table, graph (choice), word problem.
- **Contexts:** interest, population of a Swiss town, caffeine in the body, bacteria in the lab,
  radioactive isotopes (Cs-137, I-131, C-14), cooling coffee (exponential approach to room temperature,
  top level only).

## 8. Ways to explain it

**A. Same factor each step.** "Linear: each year adds the same amount. Exponential: each year multiplies by
the same factor. 1.5 % interest means: next year's amount is 1.015 times this year's."

**B. Count the half-lives.** "After one half-life half is left, after two a quarter, after three an
eighth. In t years there are t/T half-lives, so the amount is a·(1/2)^(t/T)."

**C. The mirror (logarithm function).** "log₂ undoes 2^x. Every point (x|y) of y = 2^x becomes (y|x) on
y = log₂ x: (0|1) becomes (1|0), the x-axis asymptote becomes the y-axis asymptote."

## 9. Vocabulary

| EN | DE | FR | IT | RM *(check all)* |
|---|---|---|---|---|
| exponential function | Exponentialfunktion | fonction exponentielle | funzione esponenziale | funcziun exponenziala |
| logarithm function | Logarithmusfunktion | fonction logarithme | funzione logaritmica | funcziun logaritmus |
| start value | Anfangswert | valeur initiale | valore iniziale | valur iniziala |
| growth factor | Wachstumsfaktor | facteur de croissance | fattore di crescita | factur da creschientscha |
| growth / decay | Wachstum / Zerfall, Abnahme | croissance / décroissance | crescita / decrescita | creschientscha / diminuziun |
| doubling time | Verdoppelungszeit | temps de doublement | tempo di raddoppio | temp da dublar |
| half-life | Halbwertszeit | demi-vie, période | tempo di dimezzamento | temp da mesadad |
| asymptote | Asymptote | asymptote | asintoto | asimptota |
| inverse function | Umkehrfunktion | fonction réciproque | funzione inversa | funcziun inversa |
| compound interest | Zinseszins | intérêts composés | interesse composto | tschains da tschains |

## 10. Open questions and sources

- How much of e and e^x is taught in year 11, before derivatives?
- `fn.log.graph`: basic or extended? The RLP names logarithmic functions as basic.
- Is a function-plot scene available for this pack (L4 of `fn.log.graph`, section 4)? If not, L4 waits.
- Money rounding: 2 decimals or to 5 Rappen in context items.
- Context numbers marked *(check)* below need a source before they go into a card.
- Sources: docs/curriculum-notes.md section 7, packs/math-ch-sek2/src/curriculum.ts, the eq-quadratic
  note for format. Standard mathematics written from general knowledge. Not reviewed by a teacher.
- **Build (2026-12-06), deviations:** `fn.exp.growth` L2 has three contexts (savings in CHF to 2
  decimals, not 5 Rappen; a town rounded to whole people, tolerance 1; a drug in mg); L4 has months and
  base-e terms only (no hours family); L5 offers three options (linear, exponential, neither);
  `start-times-factor` is also used for e-terms. `fn.exp.halflife`: `linear-halving` only for halving,
  `hundred-over-rate` only for doubling; L4 asks for the percentage only (not b) with T 2–100 (larger T
  give rates that round together with the `rate-linear` bug); at L5 `time-not-scaled` (forgot × T) and
  `ln-inverted` (fraction upside down) are used for the time until a share is left. `fn.log.graph`: L1
  choices carry no bug tags (no section 6 mistake fits); L2 takes k from −5 to 1 only, because core's
  numeric check needs ln(x − k) defined at six of its sample points; a log to base b is typed as
  ln(x)/ln(b) (core has log base 10 and ln only); the `inverse-reciprocal` bug is left out for base e
  (a typed e counts as Euler's number only when the expected answer has e); L4 has no plot scene: the
  graph is described in words (asymptote, a point, increasing or decreasing) and four terms are
  offered. Cards: caffeine, dosing and Cs-137 numbers are *(check)*, so the nurse card is generic and
  the others are left out; the savings card has no slider (1.015ⁿ overflows core's exact arithmetic).

## 11. Where it is used

| Years | Who | Situation | Numbers | Source |
|---|---|---|---|---|
| 11 | Everyday: savings | CHF 5000 at 1.5 % for 10 years | ≈ CHF 5802.70 | common knowledge |
| 11 | Everyday: coffee | Caffeine halves in the body in about 5 hours; how much of 100 mg is left after 12 h? | 100·0.5^(12/5) ≈ 19 mg | half-life varies widely *(check)* |
| 11 | Laborant EFZ, Biologie | A bacteria culture doubles every 20 minutes; growth in 3 hours | 2^9 = 512 times | common knowledge |
| 11 | Pflegefachfrau HF | Dosing interval from a drug's half-life | T_½, a·0.5^(t/T) | *(check a pharmacology source)* |
| 11 | Physicist, radiation protection | Cs-137 from 1986 in Swiss soil: share left after 40 years | 0.5^(40/30) ≈ 40 % | BAG / ENSI *(check)* |
