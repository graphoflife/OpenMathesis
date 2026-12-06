---
topic: calc.derivative
title: The derivative
title_de: Die Ableitung
area: MA.3
years: [12, 12]
lp21: []
skills: [calc.diff.rate, calc.diff.power, calc.diff.tangent, calc.diff.functions, calc.diff.rules]
status: draft
---

## 1. The mathematics

- **Average rate of change (mittlere Änderungsrate, `calc.diff.rate`).** For f between a and b:
  (f(b) − f(a)) / (b − a). It is the slope of the secant (Sekante) through (a|f(a)) and (b|f(b)). With
  b = a + h it is the difference quotient (Differenzenquotient) (f(a + h) − f(a)) / h. Units: quotient
  of the units (CHF per month, m per s).
- **Derivative at a point.** The limit of the difference quotient for h → 0, if it exists:
  f'(a) = lim (f(a + h) − f(a)) / h. It is the instantaneous rate of change (momentane Änderungsrate) and
  the slope of the tangent at (a|f(a)). Example: f(x) = x², a = 1: ((1 + h)² − 1)/h = 2 + h → 2.
  The derivative function f' assigns f'(a) to every a where the limit exists. Notation f'(x), df/dx.
- **Power rule (Potenzregel, `calc.diff.power`).** (xⁿ)' = n·x^(n−1), for every real n. Justification for
  whole n: (x + h)ⁿ = xⁿ + n·x^(n−1)·h + terms with h², so the quotient is n·x^(n−1) + h·(…) → n·x^(n−1).
  Rewrite first: √x = x^(1/2), 1/x = x^(−1), 1/xⁿ = x^(−n), ⁿ√x = x^(1/n).
  - (c)' = 0; (c·f)' = c·f'; (f + g)' = f' + g' (constant factor and sum rule, Faktor- und Summenregel).
  - 3x⁴ − 2x² + 7x − 5 → 12x³ − 4x + 7. 4√x → 2/√x. 1/x → −1/x². 1/x³ → −3/x⁴.
- **Tangent (`calc.diff.tangent`).** At (a|f(a)): y = f'(a)·(x − a) + f(a), i.e. y = m·x + q with
  m = f'(a) and q = f(a) − m·a. The normal (Normale) has slope −1/m (extended, not in the skill).
  Example: f(x) = x² + x, a = 2: f(2) = 6, f'(x) = 2x + 1, m = 5, q = 6 − 10 = −4, y = 5x − 4.
  Use: the tangent is the best linear approximation near a; its zero is the first step of Newton's method
  *(check: not in the basic plan)*.
- **sin, cos, eˣ, ln (`calc.diff.functions`).** (sin x)' = cos x, (cos x)' = −sin x (x in radians),
  (eˣ)' = eˣ, (ln x)' = 1/x for x > 0. The number e is the base for which the slope of bˣ at (0|1) is
  exactly 1; this is why (eˣ)' = eˣ, and for bˣ = e^(x·ln b) the derivative is ln b·bˣ. ln x is the
  inverse of eˣ; its slope 1/x follows from the chain rule applied to e^(ln x) = x. The proofs of the
  sine and cosine rules need lim sin h / h = 1 and are usually shown geometrically or only stated
  *(check)*. Example: 3eˣ − 2 sin x + ln x → 3eˣ − 2 cos x + 1/x.
- **Product, quotient and chain rule (`calc.diff.rules`).**
  - Product (Produktregel): (u·v)' = u'·v + u·v'. (x²·eˣ)' = 2x·eˣ + x²·eˣ = (2x + x²)·eˣ.
  - Quotient (Quotientenregel): (u/v)' = (u'·v − u·v') / v², v ≠ 0. (sin x / x)' = (x·cos x − sin x)/x².
  - Chain (Kettenregel): (f(g(x)))' = f'(g(x))·g'(x), "outer derivative times inner derivative"
    (äussere mal innere Ableitung). (sin 3x)' = 3·cos 3x; ((2x + 1)⁵)' = 10·(2x + 1)⁴;
    (e^(x²))' = 2x·e^(x²); (ln(x² + 1))' = 2x/(x² + 1).
  - The quotient rule is the product rule with v⁻¹ and the chain rule; students may use either.
- **Differentiable.** A function has a derivative where the graph has no kink (|x| at 0) and no jump.
  Differentiable implies continuous (from `calc.continuity`), not the other way round.

## 2. Place in the curriculum

- **RLP 2024 Grundlagenfach:** Teilgebiet 2.2 Differenzialrechnung, basic competence (BfKA):
  interpreting the derivative; product, quotient and chain rule; curve analysis and optimisation (the
  last two are the next topic, `calc.curves`).
- **Before:** `calc.limit.point` (limit of a quotient, here as h → 0), `fn.slope` (slope of a line),
  `alg.pow.rational` (rewriting roots and reciprocals), `fn.linear`, `fn.exp.growth`, `trig.unit-circle`,
  `fn.compose`. Not yet in the pack as prerequisites: radians and the logarithm graph (section 10).
- **After:** `calc.curves` (monotony, extrema, inflection, optimisation), `calc.int.antiderivative`
  (reverses `calc.diff.functions` and `calc.diff.power`), differential equations and Taylor series
  (university), physics (velocity, acceleration, current).
- **Years and tiers (as in the plan):** `calc.diff.rate` 12.0, `calc.diff.power` 12.1,
  `calc.diff.tangent` 12.2, `calc.diff.functions` 12.3, `calc.diff.rules` 12.4, all basic. The whole
  topic sits in year 12 *(check: some cantons start the derivative in year 11, the Kurzgymnasium in year
  12, the Langzeitgymnasium in year 12 or 13)*. Extended material left out: the limit proof of
  (xⁿ)', the normal, derivatives of other bases, implicit and inverse-function differentiation.

## 3. How understanding develops

`calc.diff.rate`: (1) average rate from a table or two function values ("CHF per month"); (2) difference
quotient with h, as a term; (3) h gets smaller: 4, 3, 2.1, 2.01 … ; the numbers approach 2; (4) derivative
as the limit and as the slope of the tangent; (5) numeric values: f'(a) from a rule that is given
(use after `calc.diff.power`).

`calc.diff.power`: (1) xⁿ for n = 2, 3, 4; (2) constants, factors and sums of such terms; (3) roots and
reciprocals after rewriting as powers; (4) mixed polynomials with negative and fractional exponents;
(5) f'(a) as a number.

`calc.diff.tangent`: (1) slope m = f'(a) and point (a|f(a)); (2) q from m·a + q = f(a); (3) the whole
equation y = m·x + q; (4) tangent of terms with roots or 1/x; (5) questions about the tangent (zero of the
tangent, tangent with a given slope: solve f'(x) = m, which needs `eq.quadratic`).

`calc.diff.functions`: (1) sin, cos, eˣ alone; (2) with factors and sums; (3) ln x and mixed terms;
(4) numeric f'(a) with a in multiples of π or a = 0, 1, e.

`calc.diff.rules`: (1) recognise the outer and the inner function; (2) the product rule on a simple
factor pair; (3) chain rule with a linear inner function (3x, 2x + 1); (4) chain rule with a power or eˣ,
sin, cos, ln of an inner term; (5) quotient rule; (6) a rule inside a rule.

The main conceptual step is the move from a slope between two points to a slope at one point; the main
procedural step is choosing which rule applies (section 5).

## 4. Models and representations

| Model | Scene | Shows well | Breaks down |
|---|---|---|---|
| Table of values with ratios of differences | none (a table) | Average rate on intervals; the numbers settle as the interval shrinks | Cannot show the limit itself |
| Secant turning into the tangent | function plot *(none in the app yet; proposal in section 10)* | The picture behind the limit | Static pictures cannot move |
| Speedometer vs. trip distance | none | Derivative as instantaneous speed from distance | Only for time-dependent motion |
| Rule tree for products and chains | none | Outer/inner function; which rule to apply | Long for three nested layers |
| Slope of a line (`fn.slope`) | none | The tangent is the line with slope f'(a) | Hides why the limit exists |

## 5. Strategies and procedures

- **Rewrite before differentiating:** √x → x^(1/2), 1/x² → x^(−2), (x² + 1)/x → x + 1/x. Often removes the
  need for the quotient rule.
- **Choosing the rule.** Sum of terms: differentiate each. Product of two factors with x: product rule.
  Fraction with x in the denominator: rewrite, else quotient rule. Function inside a function: chain rule
  (ask: "what do I compute last?" The last operation is the outer function).
- **Tangent in three steps:** f(a), f'(a), then q = f(a) − m·a. Check by putting a into the tangent: it
  must give f(a).
- **Numeric f'(a):** differentiate first, then substitute; do not substitute first and differentiate
  the number (that gives 0).
- **Plausibility checks:** f increasing ⇒ f' > 0; power rule lowers the degree by 1; (eˣ)' has no
  new terms; the quotient rule result has denominator v².

## 6. Typical mistakes

| Tag | Example | Thinking behind it | What helps |
|---|---|---|---|
| `calc.diff.rate.no-division` | f(x) = x², a = 1, b = 3: 8 | Takes f(b) − f(a) as the rate | Per unit: divide by b − a = 2 |
| `calc.diff.rate.reversed` | same: −4 | f(a) − f(b) over b − a | Same order top and bottom |
| `calc.diff.rate.average-of-values` | same: (1 + 9)/2 = 5 | Mean of the two values | A rate is a slope, not a mean value |
| `calc.diff.power.exponent-kept` | (x⁴)' → 4x⁴ | Factor taken, exponent not lowered | Degree goes down by 1 |
| `calc.diff.power.factor-forgotten` | (x⁵)' → x⁴ | Exponent lowered, factor n forgotten | Take n down in front |
| `calc.diff.power.constant-kept` | (3x² + 5)' → 6x + 5 | Constant term differentiated as itself | A constant has slope 0 |
| `calc.diff.power.exponent-up` | (x⁻³)' → −3x⁻² | Adds 1 to a negative exponent | −3 − 1 = −4 |
| `calc.diff.power.root-exponent` | (√x)' → ½x^(3/2) | ½ + 1 instead of ½ − 1 | ½ − 1 = −½ |
| `calc.diff.tangent.slope-is-value` | f = x² + x, a = 2: y = 6x − 6 | m = f(a) instead of f'(a) | The slope is the derivative |
| `calc.diff.tangent.q-is-value` | same: y = 5x + 6 | q = f(a) | q is where the line meets the y-axis, not at x = a |
| `calc.diff.tangent.no-intercept` | same: y = 5x | Forgets q | The line passes (2\|6), so 5·2 ≠ 6 |
| `calc.diff.tangent.point-form-no-value` | same: y = 5x − 10 | Writes m·(x − a), omits + f(a) | At x = 2 the line must give 6 |
| `calc.diff.functions.cos-sign` | (cos x)' → sin x | Sign of the minus lost | cos falls at 0, so slope < 0 |
| `calc.diff.functions.exp-power-rule` | (eˣ)' → x·e^(x−1) | Power rule on the exponent | The variable is in the exponent |
| `calc.diff.functions.ln-as-exp` | (ln x)' → ln x | Treats ln like eˣ | Slope of ln at 1 is 1, ln 1 = 0 |
| `calc.diff.rules.product-factorwise` | (x²·eˣ)' → 2x·eˣ | u'·v' | One factor changes at a time |
| `calc.diff.rules.quotient-factorwise` | (sin x / x)' → cos x | u'/v' | Quotient rule |
| `calc.diff.rules.quotient-sign` | (x cos x − sin x)/x² → (sin x − x cos x)/x² | Numerator terms swapped | u'v − uv', in this order |
| `calc.diff.rules.quotient-no-square` | → (x cos x − sin x)/x | Denominator not squared | v² in the denominator |
| `calc.diff.rules.chain-outer-only` | (sin 3x)' → cos 3x; ((2x + 1)⁵)' → 5(2x + 1)⁴ | Inner derivative forgotten | Multiply by the inner derivative |

Rules for `bugs` (wrong answers are terms of the same shape as the right answer; drop a bug equal to
the correct answer by value or to an earlier bug):
- `rate.no-division`: f(b) − f(a). `rate.reversed`: −(correct). `rate.average-of-values`:
  (f(a) + f(b))/2 (numeric only when different from the correct rate).
- `power.exponent-kept`: n·x^n for the term with the largest exponent. `factor-forgotten`: x^(n−1) with
  the factor n dropped for one term (n ≥ 3; for n = 2 the bug x is fine but coincides at x = 1, so avoid a = 1).
  `constant-kept`: add the constant of f to f'. `exponent-up`: n·x^(n+1) for negative n.
  `root-exponent`: (1/n)·x^(1/n + 1).
- `tangent.slope-is-value`: m = f(a) and q = f(a) − f(a)·a. `q-is-value`: q = f(a). `no-intercept`: q = 0.
  `point-form-no-value`: y = m·x − m·a. Used only for tangent asked as a term; when only m or q is asked
  the answer is a number: `slope-is-value` gives f(a), `q-is-value` gives f(a), `no-intercept` gives 0 and
  is not used.
- `functions.cos-sign`: (cos x)' → sin x (also c·cos x → c·sin x). `exp-power-rule`: eˣ → x·e^(x−1).
  `ln-as-exp`: ln x → ln x.
- `rules.product-factorwise`: u'·v'. `quotient-factorwise`: u'/v'. `quotient-sign`: (u·v' − u'·v)/v².
  `quotient-no-square`: (u'·v − u·v')/v. `chain-outer-only`: f'(g(x)) without g'(x); not used when
  g'(x) = 1.

## 7. Good problems

What the app can check: a number with a tolerance, a term compared by value, a point, one choice, a
compound of 2 or 3 numbers. All derivative questions are answered as terms. Questions that need a sketch,
an interval ("where is f' > 0?") or the sentence "explain the tangent" do not fit; limits-by-table work
uses a value table and a number.

**`calc.diff.rate`**
| L | Family | Example | Ranges | Answer |
|---|---|---|---|---|
| 1 | average rate from a table | t: 0, 2, 5 s; s: 0, 6, 30 m → rate on [2, 5] = 8 m/s | whole numbers, 3 columns | number |
| 2 | average rate of a term | f(x) = x² on [1, 3] → 4 | quadratic or cubic, a, b 0–6 | number |
| 3 | difference quotient as a term in h | f(x) = x², a = 1 → 2 + h | quadratic, a 1–5 | term in h *(check the variable name)* |
| 4 | limit of the quotient | ((1 + h)² − 1)/h for h → 0 → 2 | a 1–5 | number |
| 5 | f'(a) from a term, numerically | f(x) = x³, a = 2 → 12 (answer after `calc.diff.power`) | a −3–4 | number |
| 6 | meaning (choice) | "f'(3) = 2 means …" four options | interpretation | choice |

**`calc.diff.power`**
| L | Family | Example | Ranges | Answer |
|---|---|---|---|---|
| 1 | one power | (x⁵)' → 5x⁴ | n 2–6 | term |
| 2 | factor and sum | 3x⁴ − 2x² + 7x − 5 → 12x³ − 4x + 7 | 2–4 terms, coefficients ±1–9 | term |
| 3 | roots and reciprocals | 4√x → 2/√x; 1/x³ → −3/x⁴ | n 2–4 | term |
| 4 | mixed | 5x² − 6/x + 2√x | all kinds | term |
| 5 | numeric f'(a) | f(x) = x² − 3x, a = 4 → 5 | a −3–4 | number |

**`calc.diff.tangent`**
| L | Family | Example | Ranges | Answer |
|---|---|---|---|---|
| 1 | slope of the tangent | f(x) = x² + x, a = 2 → m = 5 | polynomial, a −3–4 | number |
| 2 | q of the tangent | → q = −4 | | number |
| 3 | whole equation | → y = 5x − 4 | | term |
| 4 | with roots or 1/x | f(x) = 1/x, a = 2: y = −x/4 + 1 | a with exact values | term |
| 5 | zero of the tangent | f(x) = x², a = 3: tangent y = 6x − 9 meets the x-axis at (1.5\|0) | | point or number |

**`calc.diff.functions`**
| L | Family | Example | Ranges | Answer |
|---|---|---|---|---|
| 1 | one function | (cos x)' → −sin x; (eˣ)' → eˣ | sin, cos, eˣ | term |
| 2 | factors and sums | 3eˣ − 2 sin x + 5 → 3eˣ − 2 cos x | integer coefficients | term |
| 3 | with ln and powers | ln x + x² − cos x → 1/x + 2x + sin x | | term |
| 4 | numeric f'(a) | f(x) = 2 sin x + x, a = 0 → 3; f(x) = ln x, a = e → 1/e ≈ 0.37 | a ∈ {0, 1, π/2, π, e} | number or fraction |

**`calc.diff.rules`**
| L | Family | Example | Ranges | Answer |
|---|---|---|---|---|
| 1 | outer and inner function (choice) | "e^(x²) is: outer eˣ, inner x²" | | choice |
| 2 | product | x²·eˣ → (2x + x²)·eˣ; x·sin x → sin x + x cos x | | term |
| 3 | chain, linear inner | sin(3x) → 3cos(3x); (2x + 1)⁵ → 10(2x + 1)⁴ | inner ax + b, a 2–5 | term |
| 4 | chain, general | e^(x²), ln(x² + 1), cos(x³) | | term |
| 5 | quotient | sin x / x → (x cos x − sin x)/x² | numerator and denominator simple | term |
| 6 | mixed | x·e^(2x), sin²x | one rule in the other | term |
| 7 | numeric f'(a) | f(x) = x·eˣ, a = 1 → 2e ≈ 5.44 | | number |

- **Satisfying results:** small integer coefficients, a with exact f(a) and f'(a), tangents with slope an
  integer or simple fraction, products whose result factors (e.g. (x + 2)·eˣ).
- **Avoid:** a = 0 for tangent q (then q = f(0), and `q-is-value` equals the correct answer); n = 1 in
  `factor-forgotten` (x⁰); problems whose correct answer coincides with a bug by value.
- **Surface forms:** bare term, value table for rate, word problem for rate and tangent, choice for
  meaning. No graph reading until a static graph exists (section 10).
- **Contexts:** a runner's distance in m over s, tram speed from a position table, cost or revenue in CHF
  per unit, filling a tank in litres per minute, temperature in °C over hours *(check all numbers)*.

## 8. Ways to explain it

**A. Zooming in on a curve.** "Between two points the curve is a slanted line with slope
(f(b) − f(a))/(b − a). Move b to a: the slope settles at one number. That number is the slope at a."

**B. Speed.** "Distance divided by time is the average speed. The speedometer shows the speed right now:
the average speed over an ever shorter time. The derivative of distance by time is the speed."

**C. Rules as moves.** "xⁿ: take n down, subtract 1 from the exponent. Products change one factor at a
time. Chain: peel from the outside in and multiply the slopes (outer · inner)."

## 9. Vocabulary

| EN | DE | FR | IT | RM *(check all)* |
|---|---|---|---|---|
| derivative | Ableitung | dérivée | derivata | derivaziun |
| to differentiate | ableiten | dériver | derivare | derivar |
| average rate of change | mittlere Änderungsrate | taux de variation moyen | tasso di variazione medio | rata da midada media |
| difference quotient | Differenzenquotient | taux d’accroissement | rapporto incrementale | quozient da differenza |
| limit | Grenzwert | limite | limite | limit |
| secant | Sekante | sécante | secante | secanta |
| tangent | Tangente | tangente | tangente | tangenta |
| slope | Steigung | pente | pendenza | pendenza |
| power rule | Potenzregel | dérivée d’une puissance | derivata della potenza | regla da la potenza |
| product rule | Produktregel | dérivée d’un produit | derivata del prodotto | regla dal product |
| quotient rule | Quotientenregel | dérivée d’un quotient | derivata del quoziente | regla dal quozient |
| chain rule | Kettenregel | dérivée d’une composée | derivata della funzione composta | regla da la chadaina |
| outer / inner function | äussere / innere Funktion | fonction extérieure / intérieure | funzione esterna / interna | funcziun exteriura / interna |

## 10. Open questions and sources

- **Skill placement.** `calc.diff.functions` has `fn.exp.growth` as prerequisite but needs the logarithm
  for ln x (`fn.log.graph`) and radians for sin and cos; suggest adding `fn.log.graph` and the radian
  skill (id to be confirmed from the trig topics) as prerequisites. `calc.diff.tangent` could add
  `fn.slope` (already a prerequisite of `calc.diff.rate`). `calc.diff.rate` is 12.0, the same year as
  its prerequisite `calc.limit.point` (11.8), fine. Tiers: all basic, matches the RLP.
- **Order inside the topic.** Many schools teach the derivative of eˣ and ln only after the chain rule;
  here sin, cos, eˣ, ln come before the rules. `calc.diff.rules` L4 then re-uses these functions.
- **Static graph.** A function plot would help `calc.diff.rate` and `calc.diff.tangent` (secant and
  tangent, reading a slope). Propose a static function-plot scene; until then these skills are built
  from terms and tables.
- Tangent as the answer: a term in x is compared by value; check that `y = 5x − 4` and `5x − 4` are both
  accepted (the left side "y =" must be optional or not shown).
- A "difference quotient in h" answer needs h as a variable in the term; check what core allows.
- Where numeric derivative at a = π/2 etc. is asked, choose tolerance or exact fraction (π appears).
- Teaching practice marked *(check)*: the year of the derivative, the order of rules, whether the
  difference-quotient limit is proved or only shown numerically.
- Sources: docs/curriculum-notes.md section 7, packs/math-ch-sek2/src/curriculum.ts, the fn-exp-log note
  for format. Standard mathematics written from general knowledge. Not reviewed by a teacher.
- **Build (2026-12-06), deviations from this note:**
  - Tangent: m and q are asked as numbers after a printed "m =" / "q ="; the whole tangent is the
    term after a printed "y =" (the parser rejects "="). For q, `slope-is-value` gives f(a) − f(a)·a
    (q computed with m = f(a)); `no-intercept` is used only for the whole equation.
  - Tangent L5 asks for the x-coordinate of the zero as a number (not a point); it also carries
    `slope-is-value` (the line with slope f(a) has its zero at a − 1) and `point-form-no-value`
    (m·(x − a) has its zero at a).
  - `calc.diff.rate`: L3 uses c·x² + p·x (a 1–5), the answer a term in h. L4 (limit) has no bug.
    L5 is the difference quotient of x² or x³ for h = 0.1 or 0.01 (stage 3 of section 3) instead of
    f'(a) from a rule, which needs `calc.diff.power`; numeric f'(a) lives in power L5, functions L4
    and rules L6. L6 (meaning) offers the rate, the value, the average over [0, a] and the swapped
    numbers; none of these matches a tag of section 6, so the choice has no bug.
  - `calc.diff.power`: roots are √x only (core has no n-th root); f'(a) with a in {−3, −2, −1, 2, 3, 4}.
  - `calc.diff.functions` L4: a in {0, π/2, π, 1, e}; a result that is not whole (with eˣ at 1, ln at e)
    is asked rounded to two decimals with tolerance 0.01, not as a fraction.
  - `calc.diff.rules`: the validator allows six levels, so the note's L7 (numeric f'(a)) is part of L6
    (about a third of its items: xⁿ·eˣ at 1, (kx + b)ⁿ at a, c·x·ln x at e). L1 is a choice of three
    (correct, outer and inner swapped, "a product"), without bug. Product: c·xⁿ (n 1–3) times eˣ,
    sin, cos or ln. Quotient: sin, cos, ln, eˣ over x; x, x², sin, eˣ over x + m or x² + m.
  - Uses: the drug and bridge rows (check) are left out; the slide and the marginal cost use the
    note's terms, the cost term marked as an example.
  - `curriculum.ts` lists `fn.linear` (a topic id) as a prerequisite of `calc.diff.tangent`; the
    validator reports it as an unknown skill. Suggest `fn.equation`. Not changed here.

## 11. Where it is used

| Years | Who | Situation | Numbers | Source |
|---|---|---|---|---|
| 12 | Everyday: car | Speed from a trip log: distance 12 km after 10 min, 30 km after 25 min; average speed on the stretch | 18 km / 15 min = 72 km/h | common knowledge |
| 12 | Everyday: road gradient | A road sign says 8 % uphill; the tangent slope of the road profile is 0.08 | 8 m up per 100 m | common knowledge |
| 12 | Polymechanikerin EFZ, Maschinenbau | Speed of a slide along a rail from its position term s(t) = 0.5·t²; the speed is s'(t) | s'(4) = 4 m/s | *(check a vocational source)* |
| 12 | Kauffrau EFZ, Betriebswirtschaft | Marginal cost (Grenzkosten): cost K(x) = 0.02x² + 5x + 800 CHF; K'(100) is the cost of one more unit | K'(100) = 9 CHF per unit | common knowledge |
| 12 | Pflegefachmann HF | Drug concentration c(t) = 8·e^(−0.2t) mg/l; the rate of fall at t = 3 | c'(3) = −1.6·e^(−0.6) ≈ −0.88 mg/l per hour | *(check a pharmacology source)* |
| 12 | Civil engineer | Slope of a bridge arch at a point, from its height term | slope in % | *(check a source)* |
