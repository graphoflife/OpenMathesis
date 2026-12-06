---
topic: calc.integral
title: Integration
title_de: Integralrechnung
area: MA.3
years: [12, 13]
lp21: []
skills: [calc.int.antiderivative, calc.int.definite, calc.int.area, calc.int.apply]
status: draft
---

## 1. The mathematics

- **Antiderivative (Stammfunktion, `calc.int.antiderivative`).** F is an antiderivative of f when F' = f.
  If F is one, so is F + C for every constant C, and there are no others (on an interval). The family
  F + C is the indefinite integral ∫f(x) dx. Every rule is a derivative rule read backwards:

  | f(x) | F(x) | Check by differentiating |
  |---|---|---|
  | x^n, n ≠ −1 (n rational) | x^(n+1)/(n+1) | (n+1)·x^n/(n+1) = x^n |
  | 1/x | ln\|x\| | (ln\|x\|)' = 1/x, also for x < 0 |
  | e^x | e^x | |
  | sin x | −cos x | (−cos x)' = sin x |
  | cos x | sin x | |
  | c (constant) | c·x | |

  Sums and constant factors pass through: ∫(3x² + 2x) dx = x³ + x² + C.
  - **Linear inner function:** for f(ax + b) an antiderivative is F(ax + b)/a, where F is one of f. Check by
    the chain rule: (F(ax + b)/a)' = F'(ax + b)·a/a. So ∫cos(3x) dx = sin(3x)/3, ∫e^(2x) dx = e^(2x)/2,
    ∫(2x + 1)³ dx = (2x + 1)⁴/8, ∫1/(2x − 1) dx = ln|2x − 1|/2. This is the only substitution in this
    topic; general substitution and integration by parts are not skills here.
  - Negative and fractional powers are rewritten first: 1/x² = x^(−2) → −1/x; √x = x^(1/2) → (2/3)·x^(3/2).
  - The constant: any single F passes in the app, with or without + C. A point condition fixes C:
    F(0) = 1 with f = 2x gives F = x² + 1.
- **Definite integral (bestimmtes Integral, `calc.int.definite`).** ∫ₐᵇ f(x) dx is the limit of sums of
  thin strips f(xᵢ)·Δx (Riemann sum); the strips count positive above the x-axis and negative below.
  **Fundamental theorem (Hauptsatz der Differenzial- und Integralrechnung):** for continuous f and any
  antiderivative F: ∫ₐᵇ f(x) dx = F(b) − F(a) =: [F(x)]ₐᵇ. Why: the accumulated amount A(x) = ∫ₐˣ f has
  A' = f (a strip of width h has area ≈ f(x)·h), so A is an antiderivative with A(a) = 0, hence
  A(b) = F(b) − F(a). C cancels, so it is left out.
  - Rules: ∫ₐᵇ (f + g) = ∫ₐᵇ f + ∫ₐᵇ g; ∫ₐᵇ k·f = k·∫ₐᵇ f; ∫ₐᵇ f = −∫ᵇₐ f; ∫ₐᶜ f = ∫ₐᵇ f + ∫ᵇᶜ f.
  - Exact values: ∫₁³ x² dx = [x³/3]₁³ = 9 − 1/3 = 26/3; ∫₀^π sin x dx = [−cos x]₀^π = 1 + 1 = 2;
    ∫₀¹ e^(2x) dx = (e² − 1)/2 ≈ 3.195; ∫₁^e 1/x dx = [ln x]₁^e = 1.
- **Area (`calc.int.area`).** The integral is a signed area. The area between the graph and the x-axis
  on [a, b] is ∫ₐᵇ |f(x)| dx: find the zeros of f in [a, b], integrate each piece, take each piece with
  a positive sign. Example: f = x³ − x on [−1, 1]: ∫₋₁¹ f = 0 (the two pieces cancel), but the area is
  2·1/4 = 1/2. Between two graphs with f ≥ g on [a, b]: A = ∫ₐᵇ (f − g) dx. If the graphs cross, split
  at the crossings. The limits of an enclosed area are the intersections: f = g solved for x.
  Example: y = 2x + 3 and y = x²: x² − 2x − 3 = 0 → x = −1, 3; A = ∫₋₁³ (2x + 3 − x²) dx = 32/3.
  Area between a parabola and the x-axis: y = x² − 4x on [0, 4]: ∫ = −32/3, area 32/3.
- **Applications (`calc.int.apply`, extended).**
  - **Accumulated quantity (Bestand aus Änderungsrate):** if r(t) is a rate (L/min, kW, people/year), then
    ∫ₐᵇ r dt is the net change from a to b; stock at time b = stock at a + ∫ₐᵇ r. Units: (L/min)·min = L.
  - **Mean value (Mittelwert einer Funktion):** m = 1/(b − a)·∫ₐᵇ f dx: the height of the rectangle on
    [a, b] with the same area. f = x² on [0, 3]: 9/3 = 3. f = sin on [0, π]: 2/π ≈ 0.637.
  - **Volume of a solid of revolution (Rotationsvolumen):** rotating y = f(x) ≥ 0 about the x-axis on
    [a, b]: slices are discs of radius f(x), volume π·f(x)²·dx, so V = π·∫ₐᵇ f(x)² dx. Check: f = r
    constant gives π·r²·(b − a), the cylinder. f = √x on [0, 4]: π·∫x dx = 8π. f = x² on [0, 1]: π/5.

## 2. Place in the curriculum

- **RLP 2024 Grundlagenfach, Teilgebiet 2.3 Integralrechnung:** meaning of the definite integral, antiderivatives
  of power, simple trigonometric and exponential functions (BfKA), fundamental theorem, applications.
  Order within 2.3 is not fixed *(check)*.
- **Before:** `calc.diff.functions` (derivative rules, read backwards), `fn.quad.zeros` and equation
  solving for the limits; for `calc.int.apply`: `geo.cylinder` (volume of a disc slice).
- **After:** differential equations (growth, `fn.exp.growth` as y' = ky), integration techniques and
  improper integrals (university, years 14-15), probability densities (normal distribution, 4.2), work and
  energy in physics.
- **Placement in curriculum.ts:** `calc.int.antiderivative` 12.6 basic, `calc.int.definite` 12.8 basic,
  `calc.int.area` 12.9 basic, `calc.int.apply` 13.1 extended. Proposed changes are in section 10.

## 3. How understanding develops

`calc.int.antiderivative`: (1) check a given F by differentiating; (2) powers and sums, constants;
(3) sin, cos, e^x, 1/x; (4) negative and fractional powers after rewriting; (5) linear inner function;
(6) F with a point condition (C from F(x₀) = y₀).

`calc.int.definite`: (1) value of a given F(b) − F(a) (substituting, with signs); (2) polynomials, small
whole bounds; (3) sin, cos, e^x, 1/x with exact values (π, e, ln); (4) linear inner function; (5) bounds
that make a negative result, reversed bounds, split at an intermediate point.

`calc.int.area`: (1) area between a positive graph and the x-axis; (2) between a parabola and the x-axis
(zeros as limits); (3) f changes sign: net integral versus area; (4) between two graphs, limits from the
intersections; (5) two crossings, three limits.

`calc.int.apply`: (1) stock = initial + ∫rate; (2) mean value; (3) volume of rotation with a power
function; (4) volume with √x or a sum; (5) a mix, units and interpretation (what does ∫₀⁶ r mean?).

The conceptual step is from "area" to "net accumulation": an integral can be zero or negative while the
area is not. A second step is that F(b) − F(a) needs no C.

## 4. Models and representations

| Model | Scene | Shows well | Breaks down |
|---|---|---|---|
| Strips under a graph (Riemann sum, upper/lower sum) | function plot *(check that a plot scene exists)* | Meaning of the integral, why strips shrink to the area | Hides the computation |
| Rate-versus-stock table (tank, minutes) | none (a value table) | ∫rate = change of stock, units | Only a few time steps |
| Graph with signed regions | function plot | Positive above, negative below, cancelling | Needs a plot; the app has none yet |
| Reverse derivative table | none | Rules as derivative rules backwards | Does not show the area meaning |
| Stack of discs | none *(sketch in a lesson)* | Slice volume π·f(x)²·dx | Hard to imagine for non-monotone f |

## 5. Strategies and procedures

- **Antiderivative:** rewrite (roots, fractions, brackets of a sum) → term by term → check by
  differentiating mentally. The check is the safety net and a lesson item of its own.
- **Definite integral:** write F, then [F]ₐᵇ, then substitute the upper bound first, put the lower bound in
  brackets: F(b) − (F(a)). Keep exact values (π, e, ln) until the end; the app compares by value.
- **Area:** (1) zeros of f (or intersections of f and g) inside the interval; (2) sign of f on each piece
  (test one value); (3) integrate each piece, take the absolute value; (4) add. For f ≥ g always top minus
  bottom. For a closed area (Fläche zwischen Kurve und x-Achse) the zeros are the limits.
- **Volume of rotation:** square the function first (as a term), then integrate, then multiply by π.
- **Mean value:** integral divided by the interval length, check that the result lies between min and max.
- **Sanity check by rough area:** a rectangle estimate shows a sign error or a missing factor.

## 6. Typical mistakes

| Tag | Example | Thinking behind it | What helps |
|---|---|---|---|
| `calc.int.antiderivative.derive-instead` | ∫x³ dx → 3x² | Applies the derivative rule | Differentiate the result: must give x³ |
| `calc.int.antiderivative.no-division` | ∫x³ dx → x⁴ | Raises the power but does not divide | (x⁴)' = 4x³, not x³ |
| `calc.int.antiderivative.divide-by-old` | ∫x³ dx → x⁴/3 | Divides by the old exponent | Divide by the new exponent |
| `calc.int.antiderivative.sin-sign` | ∫sin x dx → cos x | Forgets the minus sign | (cos x)' = −sin x |
| `calc.int.antiderivative.cos-sign` | ∫cos x dx → −sin x | Copies the minus sign of the derivative | (−sin x)' = −cos x |
| `calc.int.antiderivative.constant-dropped` | ∫5 dx → 5 | Constant stays a constant | (5)' = 0; 5x |
| `calc.int.antiderivative.inner-forgotten` | ∫cos(3x) dx → sin(3x) | Ignores the inner derivative | Chain rule gives 3cos(3x) |
| `calc.int.antiderivative.inner-multiplied` | ∫e^(2x) dx → 2e^(2x) | Multiplies where it should divide | Derivative of e^(2x) is already 2e^(2x) |
| `calc.int.antiderivative.power-of-minus-one` | ∫1/x dx → x⁰/0 or "1/x²/…" | Applies the power rule to n = −1 | 1/x is the exception: ln\|x\| |
| `calc.int.definite.bounds-swapped` | ∫₁³ x² dx → −26/3 | F(a) − F(b) | Upper bound first |
| `calc.int.definite.upper-only` | ∫₁³ x² dx → 9 | Forgets F(a) | The value is a difference |
| `calc.int.definite.integrand-at-bounds` | ∫₁³ x² dx → 9 − 1 = 8 | Substitutes into f instead of F | f is the height, F the accumulated area |
| `calc.int.definite.no-inner-division` | ∫₀¹ e^(2x) dx → e² − 1 | Forgets 1/a | Differentiate F |
| `calc.int.area.net-instead-of-area` | x³ − x on [−1, 1] → 0 | Integrates across the zeros | Split at the zeros |
| `calc.int.area.negative-area` | x² − 4x on [0, 4] → −32/3 | Reports the signed value | An area is not negative |
| `calc.int.area.swapped-graphs` | y = x and y = x² on [0, 1] → −1/6 | Bottom minus top | Top minus bottom |
| `calc.int.area.one-limit-missing` | y = x, y = x²: limits 0 and 2 (or only x = 1) | Solves x² = x as x = 1 | x² − x = 0 has two solutions |
| `calc.int.area.areas-added-wrong` | y = x and y = x² → area under each added: 1/2 + 1/3 = 5/6 | Adds instead of subtracts | Region between, not both under |
| `calc.int.apply.volume-no-pi` | f = √x on [0, 4] → 8 | Forgets π | Discs have area π·r² |
| `calc.int.apply.volume-not-squared` | f = √x on [0, 4] → π·∫√x = 16π/3 | Integrates f, not f² | Radius is squared |
| `calc.int.apply.volume-square-of-integral` | f = x² on [0, 1] → π·(1/3)² = π/9 | Squares after integrating | Square before |
| `calc.int.apply.stock-without-initial` | 50 L + ∫₀¹⁰ (0.3t² + 2) dt → 120 | Gives only the change | Stock = start + change |
| `calc.int.apply.rate-times-time` | same → r(10)·10 = 320 | Multiplies the end rate by time | The rate changes; accumulate |
| `calc.int.apply.mean-no-division` | mean of x² on [0, 3] → 9 | Gives the integral | Divide by b − a |
| `calc.int.apply.mean-of-endpoints` | mean of x² on [0, 3] → (0 + 9)/2 = 4.5 | Average of end values | Only exact for linear f |

Rules for `bugs` (exact wrong answers; drop a bug equal to the correct answer or an earlier bug):
- `derive-instead`: F = n·x^(n−1) (term by term). `no-division`: x^(n+1) (coefficient kept).
  `divide-by-old`: x^(n+1)/n (n ≠ 0, and ≠ n + 1). Not used when n + 1 = 1 (same as the correct answer).
- `sin-sign`: sin → cos, `cos-sign`: cos → −sin (antiderivative term, one-term items; compare by value, so
  sign of sum items is applied to the whole sine or cosine term only).
- `constant-dropped`: c → c (the term unchanged). `inner-forgotten`: drop the 1/a (F(ax + b) instead of
  F(ax + b)/a, a ≠ 1). `inner-multiplied`: a·F(ax + b) instead of F(ax + b)/a (a ≠ ±1).
- `power-of-minus-one`: not an answer form the app can offer; used only as a choice option or left out.
- `bounds-swapped`: F(a) − F(b) = −correct (not for results equal to 0). `upper-only`: F(b).
  `integrand-at-bounds`: f(b) − f(a). `no-inner-division`: correct·a for ∫ₐᵇ g(ax + c).
- `net-instead-of-area`: ∫ₐᵇ f over the whole interval (only when it differs from the area).
  `negative-area`: the signed result when negative. `swapped-graphs`: −correct.
  `one-limit-missing`: area with a lower limit 0 or one root dropped (computed from the problem's graphs).
  `areas-added-wrong`: ∫(f + g) over the limits.
- `volume-no-pi`: V/π as a number or the term without π. `volume-not-squared`: π·∫f.
  `volume-square-of-integral`: π·(∫f)².
- `stock-without-initial`: ∫ only. `rate-times-time`: r(b)·(b − a).
  `mean-no-division`: ∫ₐᵇ f. `mean-of-endpoints`: (f(a) + f(b))/2.

## 7. Good problems

Limits of the app: answers are a number, a fraction, a term (compared by value; π, e, ln, √ allowed), an
antiderivative term, a choice, a point, or a compound of 2–3 numbers. A "sketch the area", "shade the
region" or "read the area from the graph" item does not fit; a plot scene would allow graph reading and
matching (proposal in section 10). A graph is described by its term and a value table instead. No set or
interval answers: the items ask for a value, not for the limits as a set (a compound "a, b" of two numbers
in fixed order works for limits).

**`calc.int.antiderivative`**
| L | Family | Example | Ranges | Answer |
|---|---|---|---|---|
| 1 | check a given F | Is F = x⁴/4 an antiderivative of x³? | choice among 3 candidates | choice |
| 2 | powers and sums | 3x² + 2x → x³ + x² | exponents 0–5, coefficients −9–9 | antiderivative term |
| 3 | sin, cos, e^x, 1/x | 2cos x − 3e^x → 2 sin x − 3e^x | one or two terms | antiderivative term |
| 4 | negative and rational powers | 1/x², √x, 3/x → −1/x, (2/3)x^(3/2), 3 ln\|x\| | after rewriting | antiderivative term |
| 5 | linear inner function | cos(3x), e^(2x), (2x + 1)³, 1/(2x − 1) | a ∈ {±2, ±3, ±4, ½}, b −5–5 | antiderivative term |
| 6 | point condition | f = 2x + 1, F(1) = 4 → x² + x + 2 | C −9–9 | term (value-compared, so C must be right) |

**`calc.int.definite`**
| L | Family | Example | Ranges | Answer |
|---|---|---|---|---|
| 1 | evaluate F(b) − F(a) | F = x³/3, ∫₁³ → ? | given F | fraction |
| 2 | polynomial | ∫₀² (x³ − x) dx = 2 | bounds −3–5, results with small denominators | fraction or number |
| 3 | trig, exp, 1/x exact | ∫₀^π sin x = 2; ∫₁^e 1/x = 1; ∫₀² e^x = e² − 1 | bounds 0, π/2, π, 1, e | term |
| 4 | linear inner function | ∫₀¹ e^(2x) = (e² − 1)/2 | a, b small | term |
| 5 | negative results, split | ∫₃¹ x² = −26/3; ∫₀³ f = ∫₀¹ f + ∫₁³ f | bounds reversed, given partial integrals | number or fraction |

**`calc.int.area`**
| L | Family | Example | Ranges | Answer |
|---|---|---|---|---|
| 1 | positive graph and x-axis | y = x² + 1 on [0, 2] → 14/3 | polynomial | fraction |
| 2 | parabola and x-axis | y = x² − 4x → 32/3 | zeros integer | fraction |
| 3 | f changes sign | y = x³ − x on [−1, 1] → 1/2 | zeros inside the interval | fraction |
| 4 | between two graphs | y = x and y = x² → 1/6; y = 2x + 3 and y = x² → 32/3 | quadratic intersections with integer roots | fraction |
| 5 | three limits, crossing graphs | cubic and a line crossing twice *(check)* | integer roots in [−3, 3] | fraction |

**`calc.int.apply`**
| L | Family | Example | Ranges | Answer |
|---|---|---|---|---|
| 1 | stock from a rate | r(t) = 0.3t² + 2 L/min on [0, 10], 50 L at start → 170 L | polynomial rates, whole minutes | number |
| 2 | mean value | x² on [0, 3] → 3 | b − a ∈ {1, 2, 3, 4, 6} so the result is nice | fraction or term |
| 3 | volume of rotation, power | f = x² on [0, 1] → π/5 | exponents 1–3, bounds 0–3 | term with π |
| 4 | volume, √x or a sum | f = √x on [0, 4] → 8π | | term with π |
| 5 | mixed, interpretation | "What is ∫₀⁶ r dt?" as a choice among meanings; compound of volume and mean | | choice or compound |

- **Satisfying results:** fractions with denominators up to 12 (1/6, 32/3), exact π, e and ln values, a
  mean or area that is a whole number, a net value that cancels to 0 while the area does not.
- **Avoid:** definite integrals whose antiderivative needs a technique outside the skill list; areas that
  need unequal intercepts with irrational roots; ∫ with a pole inside [a, b] (1/x across 0); results where
  a bug coincides with the correct answer (n = 0 power items, a = 1 inner functions, symmetric cancellations
  in `bounds-swapped`).
- **Surface forms:** bare, with a value table of the function, missing bound (find b so that ∫₀ᵇ 2x dx = 9),
  word problem (rate and stock), choice.
- **Contexts:** a tank filling, a Matterhorn snow load per hour *(check)*, a hydropower plant's power in
  kW over a day, the cross-section of a river or a road embankment, the Swiss turned part (Drehteil) of a
  metalworker, a vase or glass whose profile is a curve.

## 8. Ways to explain it

**A. Accumulating a rate.** "A tap runs at r(t) litres per minute. In a short time Δt it adds r(t)·Δt
litres. Add all these small amounts from a to b: that is the integral. If you know a function F that
tells you the total so far, the total between a and b is F(b) − F(a), and F must have the tap's rate as its
derivative."

**B. Strips of area.** "Cut the region under the graph into thin strips. Each strip is about f(x) wide-high
times Δx. The sum of the strips comes closer to the area as the strips get thinner. The area function A(x)
grows by f(x)·h over a small step h, so A' = f: area and derivative are opposites."

**C. Undoing the derivative.** "Differentiating turns x³ into 3x². To go back from 3x², add 1 to the
power and divide by it. Always test your answer by differentiating it; if you get the original, you are
right. The constant disappears when differentiating, that is why + C appears, and why F(b) − F(a) does
not need it."

## 9. Vocabulary

| EN | DE | FR | IT | RM *(check all)* |
|---|---|---|---|---|
| antiderivative | Stammfunktion | primitive | primitiva | funcziun primitiva |
| indefinite integral | unbestimmtes Integral | intégrale indéfinie | integrale indefinito | integral nundeterminà |
| definite integral | bestimmtes Integral | intégrale définie | integrale definito | integral determinà |
| integrand | Integrand | fonction à intégrer | funzione integranda | funcziun integranda |
| limits of integration | Integrationsgrenzen | bornes d'intégration | estremi d'integrazione | cunfins d'integraziun |
| fundamental theorem of calculus | Hauptsatz der Differenzial- und Integralrechnung | théorème fondamental de l'analyse | teorema fondamentale del calcolo integrale | teorem fundamental dal calcul integral |
| area between graphs | Fläche zwischen zwei Kurven | aire entre deux courbes | area tra due curve | surfatscha tranter duas curvas |
| mean value | Mittelwert | valeur moyenne | valore medio | valur mesaun |
| solid of revolution | Rotationskörper | solide de révolution | solido di rotazione | corp da rotaziun |
| rate of change | Änderungsrate | taux de variation | tasso di variazione | rata da midada |
| net change / stock | Bestandsänderung / Bestand | variation nette / stock | variazione netta / quantità | midada netta / stock |

## 10. Open questions and sources

- Year, tier and prerequisites (the orchestrator decides):
  - `calc.int.antiderivative` has prerequisite `calc.diff.functions` only. Negative and rational powers
    need `alg.pow.rational`; the linear inner function needs the chain rule idea (`calc.diff.rules`, 12.4).
    Suggest adding `alg.pow.rational` as prerequisite, or moving L4–L5 content out of the skill's early levels.
  - `calc.int.area` has `fn.quad.zeros`. Intersections of two graphs need solving f = g (quadratics) and
    factoring cubics (`term.factor` skills *(check ids)*). Suggest adding a factoring skill.
  - `calc.int.apply` is extended 13.1. The RLP puts "applications" in the basic list for 2.3 (the
    accumulated quantity and the mean value are common in the Matura) *(check)*; volume of rotation is often
    only in the extended or Schwerpunkt level. Suggest splitting the skill: accumulation and mean value
    basic at 12.9-13.0, volume of rotation extended 13.1.
  - The years 12.6 to 13.1 seem right for the common four-year track; schools with the Matura after
    year 12 may place integrals in year 12 only *(check)*.
- Proposals for the pack: a static function-plot scene (reading areas, matching a graph to a term, signed
  regions); a "reverse differentiation" check item using `calc.diff.*` is already possible with the
  antiderivative answer kind.
- Items "find b such that ∫₀ᵇ f = value" often have two solutions (quadratic in b); restrict to one positive root.
- Whether Swiss schools teach substitution or integration by parts in the Grundlagenfach *(check)*; assumed
  not (only the linear inner function). Cantons differ.
- Sources: docs/curriculum-notes.md section 7, packs/math-ch-sek2/src/curriculum.ts, the fn-exp-log note for
  format. Standard mathematics from general knowledge. Not reviewed by a teacher.
- **Build (2026-12-06).** Decisions: prerequisites `alg.pow.rational` (antiderivatives) and `term.factor`
  (areas) are in curriculum.ts; `calc.int.apply` stays one extended skill; no substitution or integration
  by parts. Deviations from sections 6 and 7:
  - `power-of-minus-one` is only a choice option (level 1, f = c/x: "c·x⁰/0"); there is no exact term for it.
  - `calc.int.antiderivative` level 6 (point condition) has no bug: no tag of section 6 fits a wrong C.
  - Definite, area and mean values are exact terms compared by value (26/3, −26/3, e² − 1, 2 ln 3, 7π/12),
    not fraction boxes, because negative fractions do not round-trip as fraction answers.
  - `integrand-at-bounds` is left out where it contains e but the answer does not (∫ 1/x up to eᵏ): a typed
    e is only Euler's number when the answer has one.
  - `one-limit-missing` is the "lower limit 0" variant only, used when 0 is not an intersection and the upper
    one is positive; the "x² = x as x = 1 only" variant cannot be computed generally.
  - `swapped-graphs` and `one-limit-missing` only for two intersections; with three, `net-instead-of-area`
    and `areas-added-wrong`.
  - `bounds-swapped` also tags "∫ᵇₐ = p" answered with p in the split items; the split and missing-bound
    items have no other bug.
  - `calc.int.apply` level 5 has no compound "volume and mean" (a compound has no π and no tolerance); it is
    the meaning choice (`stock-without-initial`, `mean-no-division` as options) and the mean flow rate.
  - Contexts: a tank (L/min) and a bike's path (m/s) for stock; electricity, the turned part and the
    embankment are only on the "Wozu?" cards, without the numbers marked *(check)*.

## 11. Where it is used

| Years | Who | Situation | Numbers | Source |
|---|---|---|---|---|
| 12-13 | Everyday: filling a pool or tank | A tap's flow changes over time; how many litres are in the tank after 10 minutes | r(t) = 0.3t² + 2 L/min, 10 min → 120 L added | common knowledge |
| 12-13 | Everyday: electricity bill | Energy is the integral of power over time; a smart meter sums the kW over the hours | 2 kW for 3 h, varying → kWh, at about CHF 0.25/kWh *(check)* | ElCom price statistics *(check)* |
| 12-13 | Polymechaniker EFZ, Zeichner/in EFZ | Volume or mass of a turned part (Drehteil) whose profile is a curve | f = √x, 0 ≤ x ≤ 40 mm → π·∫x dx = 800π mm³ | Maschinenbau tables *(check)* |
| 12-13 | Bauingenieurin (ETH/FH) | Cross-section area of an embankment or a river bed for the flow volume | profile y = 0.02x², width 10 m | Tiefbau textbook *(check)* |
| 13 | Elektroingenieur FH, energy plant | Daily mean power and the energy of a hydropower plant from a power curve | P(t) in MW, t in hours → MWh | BFE statistics *(check)* |
| 13 | Physicist, any physics student | Distance from a velocity function; work from a force | v(t) = 2t m/s → s = t² | school physics |
