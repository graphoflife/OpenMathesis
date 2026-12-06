---
topic: fn.poly
title: Power and polynomial functions
title_de: Potenz- und Polynomfunktionen
area: MA.3
years: [10, 11]
lp21: []
skills: [fn.power, fn.transform, fn.poly.zeros, fn.poly.division]
status: draft
---

## 1. The mathematics

- **Power function (Potenzfunktion) `fn.power`.** f(x) = x^n with n an integer. Two families decide the
  shape:
  - n > 0 even (x², x⁴): graph opens upward, passes (0|0), (1|1), (−1|1); f(−x) = f(x), so the graph is
    mirror-symmetric about the y-axis (gerade function). Range y ≥ 0. Larger n: flatter near 0, steeper
    beyond |x| = 1.
  - n > 0 odd (x, x³, x⁵): passes (0|0), (1|1), (−1|−1); f(−x) = −f(x), so the graph is point-symmetric
    about the origin (ungerade function). Range all real y.
  - n < 0: f(x) = 1/x^|n|, defined for x ≠ 0. Passes (1|1) too. Even |n| (x⁻², x⁻⁴): symmetric about the
    y-axis, y > 0, values grow without bound near 0 and tend to 0 for x → ±∞. Odd |n| (x⁻¹, x⁻³): point-
    symmetric, one branch in quadrant I, one in III. Asymptotes: the x-axis and the y-axis.
  - n = 0: constant 1 (x ≠ 0). Left out of the exercises.
  - Behaviour for x → ±∞ is that of the highest power: x³ → +∞ for x → +∞, → −∞ for x → −∞; x⁴ → +∞ both
    ways; x⁻² → 0⁺ both ways.
  - Why (1|1) for all: 1^n = 1 for every integer n. Why the symmetry: (−x)^n = (−1)^n x^n.
- **Transformations (Verschiebung, Streckung, Spiegelung) `fn.transform`.** From the graph of f get
  g(x) = a·f(b(x − c)) + d. A point (x|y) of f becomes ((x/b) + c | a·y + d):
  - d: shift up (d > 0) or down; c: shift right (c > 0) or left. Note: x − c shifts to the *right*.
  - a: stretch in y by |a| (|a| > 1 steeper, |a| < 1 flatter); a < 0 mirrors at the x-axis.
  - b: stretch in x by 1/|b| (|b| > 1 compresses); b < 0 mirrors at the y-axis.
  - Order: inside first (b, then c), then outside (a, then d). Example: f(x) = x³, g(x) = ½·f(2(x + 1)) − 3:
    c = −1, b = 2, a = ½, d = −3; (2|8) → (2/2 − 1 | ½·8 − 3) = (0|1). Check: g(0) = ½·2³ − 3 = 1.
  - Special points: the vertex or the point (0|0) of f goes to (c|d).
  - Quadratic case (`fn.quad.vertex`): a(x − c)² + d is exactly this with f = x².
- **Zeros of polynomials (Nullstellen) `fn.poly.zeros`.** A polynomial of degree n:
  p(x) = aₙxⁿ + … + a₀. Its zeros are the x with p(x) = 0.
  - Zero product law: a·b = 0 ⇒ a = 0 or b = 0. Factored form (x − x₁)(x − x₂)… gives the zeros at once.
  - Common factor x: x³ − 4x = x(x² − 4) = x(x − 2)(x + 2): zeros 0, 2, −2. Never divide by x: that loses
    the zero 0.
  - Biquadratic (biquadratische Gleichung): x⁴ − 5x² + 4 = 0, substitute u = x²: u² − 5u + 4 = 0,
    u = 1 or 4, then back: x = ±1, ±2. Each positive u gives two zeros, u = 0 gives one, u < 0 none.
  - Multiplicity (Vielfachheit): (x − 1)²(x + 2): zero 1 of multiplicity 2 (graph touches the axis, no
    sign change), zero −2 of multiplicity 1 (graph crosses, sign change). Odd multiplicity: sign change;
    even: none.
  - Degree and number of zeros: at most n different real zeros; an odd degree has at least one (the ends
    go to opposite infinities); counted with multiplicity and complex zeros, exactly n.
  - Sign by the highest term and the zeros: for aₙ > 0, p(x) > 0 for large x.
- **Polynomial division (Polynomialdivision), extended `fn.poly.division`.** If p(a) = 0 then
  p(x) = (x − a)·q(x) with deg q = deg p − 1 (factor theorem). Procedure for a cubic:
  1. Guess an integer zero: a divides the constant term a₀ (a₀ = −6: try ±1, ±2, ±3, ±6) *(rational
     zero theorem, only the integer case)*.
  2. Divide p by (x − a), by long division or the Horner scheme (Hornerschema).
  3. Solve the quadratic q(x) = 0.
  - Example: p = x³ − 6x² + 11x − 6, p(1) = 0. Horner with a = 1: coefficients 1, −6, 11, −6 →
    1, −5, 6, 0. q = x² − 5x + 6 = (x − 2)(x − 3). Zeros 1, 2, 3.
  - A missing power gets coefficient 0: x³ − 7x + 6 has 1, 0, −7, 6; a = 1 → 1, 1, −6, 0;
    q = x² + x − 6 = (x + 3)(x − 2). Zeros 1, 2, −3.
  - Remainder: p(x) = (x − a)q(x) + r with r = p(a); a nonzero remainder shows the guess was no zero.

## 2. Place in the curriculum

- **RLP 2024 Grundlagenfach, 2.1 Funktionen:** power and polynomial functions are basic competences
  (BfKA); transformations (shift, stretch, reflect) and asymptotic behaviour are named in the same
  Teilgebiet. Polynomial division is not named; it is a common school technique, treated here as extended
  *(check)*.
- **`fn.power`** 10.4, basic. Prerequisites: `fn.notation`, `alg.pow.rational` (negative integer
  exponents, powers of negative numbers).
- **`fn.transform`** 10.6, basic. Prerequisite: `fn.quad.vertex`. *Proposal:* also `fn.power`, since
  almost every example uses x³ or 1/x (see section 10).
- **`fn.poly.zeros`** 11.0, basic. Prerequisites: `fn.quad.zeros`, `term.factor`, `fn.power`.
- **`fn.poly.division`** 11.2, extended. Prerequisite: `fn.poly.zeros`.
- **After:** rational functions and asymptotes, `fn.trig.graph` (uses `fn.transform`), limits and
  derivatives of x^n, curve analysis (zeros, extrema of cubics), integration of powers, the fundamental
  theorem of algebra and complex zeros (extended, year 12–13), Taylor polynomials (university).

## 3. How understanding develops

`fn.power`: (1) values of x^n for small x including negatives and n < 0 (2⁻³ = 1/8, (−2)³ = −8);
(2) even or odd: which points lie on the graph, (−1|?); (3) symmetry as f(−x) = ±f(x), from a given value;
(4) behaviour for x → ±∞ and near 0 (choice); (5) match a term and a description of its graph.

`fn.transform`: (1) one change only, d or c, on a point of a known function; (2) a or b alone, including
a negative sign; (3) all four with a point; (4) read the parameters from a term; (5) find the term from
a transformed point, or the order of operations.

`fn.poly.zeros`: (1) factored form with linear factors; (2) common factor x (x³ − 4x) and
a quadratic factor; (3) biquadratic with substitution; (4) multiplicity and sign change; (5) degree and the
number of zeros (how many at most, at least).

`fn.poly.division`: (1) check that a given number is a zero by evaluating; (2) divide by a given (x − a)
and read the quotient; (3) guess the zero from the divisors of the constant term; (4) the whole chain to
all zeros; (5) a missing power (coefficient 0), and a non-zero remainder.

The conceptual hurdle in `fn.transform` is the inner part: x − c moves *right*, and b acts "the other
way round". In `fn.poly.zeros` it is the thought "divide both sides by x".

## 4. Models and representations

| Model | Scene | Shows well | Breaks down |
|---|---|---|---|
| Graph of x^n for several n | function plot *(check: none in the pack; the app has no plot scene to read from)* | Even/odd symmetry, flat near 0, steep beyond 1 | Cannot be used as an answer or read-off here |
| Value table | table in the prompt | f(−x) = ±f(x) as columns; x → ∞ trend | Misses behaviour between values |
| Point table of the transformation | table in the prompt | (x\|y) → ((x/b)+c \| a·y+d) point by point, order of operations | Few points hide the shape |
| Factor tree of a polynomial | formulas | Zeros read from linear factors; multiplicity as repeated factor | Only for factorable cases |
| Horner scheme | formulas / table | Short, mechanical, shows the remainder | Hides why it works; teach long division first *(check)* |
| Area/volume pictures for x², x³ | none | Why powers grow fast | Not for negative n |

## 5. Strategies and procedures

- **Power:** substitute for numbers; for negative n write 1/x^|n| first. Decide symmetry by (−1)^n.
  Asymptotic behaviour: look at the highest power's sign and parity.
- **Transformation:** transform key points ((0|0), (1|1), (−1|?)) in the order b, c, then a, d.
  Read off a term the other way round: inside brackets first.
- **Zeros:** (1) common factor, (2) factored form, (3) quadratic formula or substitution, (4) try integer
  zeros from the divisors of a₀, then divide. Check the count against the degree.
- **Zero guess:** try the divisors in the order 1, −1, 2, −2, …; evaluate p(a). Horner is best for the
  test, since it also gives the quotient.
- **Sign changes:** list the zeros with multiplicity; the sign flips at odd multiplicity.

## 6. Typical mistakes

| Tag | Example | Thinking behind it | What helps |
|---|---|---|---|
| `fn.power.negative-exponent-negative` | 2⁻³ → −8 | Minus sign of the exponent in front of the value | 2⁻³ = 1/2³ = 1/8 |
| `fn.power.odd-even-sign` | (−2)⁴ → −16 | Minus sign stays outside | Even power cancels the sign |
| `fn.power.symmetry-wrong` | odd function, f(3) = 5 ⇒ f(−3) = 5 | Mixes up the symmetries | Point mirror: (3\|5) ⇒ (−3\|−5) |
| `fn.transform.shift-sign` | g(x) = f(x − 3): point (2\|4) → (−1\|4) | Reads the sign as the direction | x − 3 = 0 at x = 3: shift right |
| `fn.transform.b-multiplied` | g(x) = f(2x): point (4\|y) → (8\|y) | x-coordinate multiplied by b | f(2x) reaches the value at half x: (2\|y) |
| `fn.transform.order-ad` | g = −2·f(x) + 3: point (1\|1) → (1\|−2·(1 + 3) = −8) | d added before a | Stretch first, then shift: −2 + 3 = 1 |
| `fn.transform.inner-shift-unscaled` | g(x) = f(2(x − 3)), point (4\|y): correct x = 4/2 + 3 = 5, wrong 4 + 3/2 = 5.5 | Multiplies out wrongly, shift becomes c/b | Brackets: first x/b, then + c |
| `fn.poly.zeros.divide-by-x` | x³ − 4x = 0: zeros 2, −2 | Divides by x, loses 0 | x(x² − 4) = 0 |
| `fn.poly.zeros.factor-sign` | (x − 3)(x + 2): zeros −3 and 2 | Takes the sign from the bracket | x − 3 = 0 at x = 3 |
| `fn.poly.zeros.biquad-no-back` | x⁴ − 5x² + 4: zeros 1, 4 | Stops at u | u = x², x = ±√u |
| `fn.poly.zeros.biquad-one-root` | x⁴ − 5x² + 4: 2 zeros | Takes only the positive root | Both ±√u |
| `fn.poly.zeros.multiplicity-count` | (x − 1)²(x + 2): "3 zeros" | Counts factors | Different zeros: 1 and −2 |
| `fn.poly.zeros.double-sign-change` | (x − 1)²(x + 2): sign change at 1 | Every zero is a crossing | Square never negative |
| `fn.poly.division.zero-sign` | p(x) = x³ − 6x² + 11x − 6 ÷ (x − 1) with a = −1 | Takes x − a ⇒ a negative | Zero of x − 1 is +1 |
| `fn.poly.division.missing-power` | x³ − 7x + 6 ÷ (x − 1) with coefficients 1, −7, 6 | Skips the zero coefficient | 1, 0, −7, 6 |
| `fn.poly.division.divisors-of-lead` | guess zeros from divisors of aₙ | Takes the leading coefficient | Constant term (for aₙ = 1 the same only by chance) |

Rules for `bugs` (drop a bug equal to the correct answer or an earlier bug):
- `fn.power.negative-exponent-negative`: x⁻ⁿ at a → −a^n (as a decimal or fraction; best a choice or a
  decimal).
- `fn.power.odd-even-sign`: (−a)^n with n even → −(a^n).
- `fn.power.symmetry-wrong`: odd function, given f(a) → f(−a) = f(a); even function → −f(a).
- `fn.transform.shift-sign`: x-coordinate of ((x/b) + c) → (x/b) − c (and the y part unchanged).
- `fn.transform.b-multiplied`: x-coordinate → b·x + c instead of x/b + c.
- `fn.transform.order-ad`: y-coordinate → a·(y + d) instead of a·y + d.
- `fn.transform.inner-shift-unscaled`: x-coordinate → x + c/b instead of x/b + c; only when the two differ.
- `fn.poly.zeros.divide-by-x`: list of zeros of x·q(x) without 0 (as count, or sum of the non-zero zeros;
  count n − 1 instead of n).
- `fn.poly.zeros.factor-sign`: each zero of (x − x_i) → −x_i (a list in the same order, or the largest
  zero).
- `fn.poly.zeros.biquad-no-back`: asked for the largest zero → u₂ instead of √u₂.
- `fn.poly.zeros.biquad-one-root`: number of zeros → number of positive u (instead of 2 per u).
- `fn.poly.zeros.multiplicity-count`: number of different zeros → number of linear factors.
- `fn.poly.zeros.double-sign-change`: choice "sign change at the double zero: yes".
- `fn.poly.division.zero-sign`: Horner with −a: quotient (p|q) of the monic quadratic (1, p, q) computed
  with −a; e.g. x³ − 6x² + 11x − 6, a = 1: correct (−5|6), wrong (−7|18).
- `fn.poly.division.missing-power`: coefficients without the 0, quotient read as the first two numbers
  of the scheme: x³ − 7x + 6, a = 1: correct (1|−6), wrong (−6|0).
- `fn.poly.division.divisors-of-lead`: first integer root offered from divisors of aₙ; for non-monic
  cubics only (aₙ ≠ ±1).

## 7. Good problems

**Answer limits.** No sketch or graph can be asked, and no plot is shown. Graph facts are asked as
numbers, points, terms or single choices, with the facts in words or a value table. A "sketch the graph"
or "read the zeros off the plot" form does not fit; a description in words (zeros, behaviour) stands in.

**`fn.power`**
| L | Family | Example | Ranges | Answer |
|---|---|---|---|---|
| 1 | value | f(x) = x⁻³: f(2) = 1/8; f(−2) for x³ | n −5…6, x −4…4 | number (fraction, or decimal) |
| 2 | point on the graph | "Which point lies on y = x⁵?" (−1\|−1) | n −4…6 | choice or point |
| 3 | symmetry | odd function, f(2) = 3.5 ⇒ f(−2) | any | number |
| 4 | behaviour x → ±∞, near 0 | "For x⁻² and x → 0: tends to…" | n −4…6 | choice |
| 5 | match term and description | "symmetric about origin, undefined at 0" | n | choice |

**`fn.transform`**
| L | Family | Example | Ranges | Answer |
|---|---|---|---|---|
| 1 | shift one point | f(x) = x², g = f(x − 3) + 1; (2\|4) → (5\|5) | c, d −5…5 | point |
| 2 | stretch or mirror | g = −2 f(x); (1\|1) → (1\|−2) | a −3…3, b −3…3 (b ≠ 0, ½ allowed) | point |
| 3 | all four | g = ½ f(2(x + 1)) − 3, (2\|8) → (0\|1) | a, b from ±½, ±1, ±2, ±3 | point |
| 4 | read the parameters | "g(x) = −3(x − 2)³ + 1: where does (0\|0) go?" | | point or compound (c\|d) |
| 5 | find the term | f = x³, image of (1\|1) is (3\|−1) with given a, b: c? | | number or term |

**`fn.poly.zeros`**
| L | Family | Example | Ranges | Answer |
|---|---|---|---|---|
| 1 | factored form | (x − 3)(x + 2)(x − 5): sum or smallest zero | integers −6…6 | number |
| 2 | common factor | x³ − 4x: the three zeros ascending | | compound of 2–3 numbers |
| 3 | biquadratic | x⁴ − 5x² + 4: zeros ascending | u integer roots 1–9 | compound of up to 3 numbers; or "largest zero" |
| 4 | multiplicity | (x − 1)²(x + 2): number of sign changes | | number or choice |
| 5 | degree and count | "at most how many zeros?" | degree 2–6 | number or choice |

**`fn.poly.division`**
| L | Family | Example | Ranges | Answer |
|---|---|---|---|---|
| 1 | zero test | p(2) for x³ − 6x² + 11x − 6 | monic cubic, integer zeros in −6…6 | number or choice |
| 2 | divide by (x − a) | quotient coefficients | | compound (p\|q) |
| 3 | guess the zero | "Which of ±1, ±2, ±3, ±6 is a zero?" | | choice |
| 4 | the whole chain | all three zeros ascending | cubic with three integer zeros | compound of 3 numbers |
| 5 | missing power / non-zero remainder | x³ − 7x + 6 ÷ (x − 1); remainder p(a) | | compound (p\|q) or number |

- **Satisfying results:** integer zeros in −6…6, no zero larger than 9, the quadratic after division
  factors over the integers; transformed points with integer coordinates (choose points that
  match b: x a multiple of b).
- **Avoid:** b = 0 and a = 0; (x/b)+c non-integer without need; exponents of the power function larger
  than 6; a double zero in `fn.poly.division`; n = 0 or 1 where symmetry is trivial; non-monic cubics with
  a zero guess before level 5.
- **Surface forms:** bare term, value table, word description of a graph, missing number.
- **Contexts:** Swiss school life is thin for pure polynomial work. Use volume of a box (x(10 − 2x)²)
  *(check)*, a cooling or braking curve as shifted quadratic, a bridge arch.

## 8. Ways to explain it

**A. Symmetry from the sign.** "(−x)^n = (−1)^n x^n. For an even n the minus disappears: the graph at −x is
at the same height. For an odd n the minus stays: the point flips through the origin."

**B. Move the point, not the curve.** "To see what g(x) = a f(b(x − c)) + d does, track one point (x|y):
first divide x by b, then add c; multiply y by a, then add d. The graph is made of these points."

**C. The zero product law.** "A product is zero if one factor is. So factor first: x³ − 4x = x(x − 2)(x + 2).
Every factor gives one zero. If you cannot factor, guess a zero and divide it out."

**D. Divide out a zero.** "If 1 is a zero, then (x − 1) fits into p. Divide, and what is left is one degree
lower: a cubic becomes a quadratic you can solve."

## 9. Vocabulary

| EN | DE | FR | IT | RM *(check all)* |
|---|---|---|---|---|
| power function | Potenzfunktion | fonction puissance | funzione potenza | funcziun da potenza |
| polynomial | Polynom | polynôme | polinomio | polinom |
| degree | Grad | degré | grado | grad |
| zero (root) | Nullstelle | zéro | zero | punct zero |
| multiplicity | Vielfachheit | multiplicité | molteplicità | multiplicitad |
| even / odd function | gerade / ungerade Funktion | fonction paire / impaire | funzione pari / dispari | funcziun pèra / dispèra |
| symmetric about the y-axis | achsensymmetrisch zur y-Achse | symétrique par rapport à l'axe des y | simmetrica rispetto all'asse y | simmetrica a l'axa y |
| point symmetric | punktsymmetrisch | symétrique par rapport à l'origine | simmetrica rispetto all'origine | simmetrica a l'origin |
| shift / stretch / reflect | verschieben / strecken / spiegeln | translater / étirer / réfléchir | traslare / dilatare / riflettere | spustar / stender / spievlar |
| biquadratic equation | biquadratische Gleichung | équation bicarrée | equazione biquadratica | equaziun biquadratica |
| polynomial division | Polynomdivision | division polynomiale | divisione tra polinomi | divisiun da polinoms |
| Horner scheme | Hornerschema | schéma de Horner | schema di Horner | scima da Horner |
| asymptote | Asymptote | asymptote | asintoto | asimptota |

## 10. Open questions and sources

- `fn.transform` has only `fn.quad.vertex` as prerequisite but most examples use x³, 1/x: propose adding
  `fn.power` (10.4 < 10.6, no cycle). The orchestrator decides.
- `fn.poly.zeros` is 11.0 basic. Its prerequisite `term.factor` lies in math-ch; check that the id resolves
  in this pack. The biquadratic and the multiplicity items could be extended *(check)*.
- `fn.poly.division`: extended. Many Gymnasien teach it in basic; the RLP does not name it *(check)*.
  Horner or long division first? *(check)*.
- No plot scene: `fn.power` L4, L5 and `fn.transform` L5 are worded with words and tables, not graphs.
  "Sketch" and "read off the graph" forms cannot be offered.
- Is the order (asymptotic behaviour: `fn.power` in 10.4, before rational functions) as in schools?
- Compound answers have no tolerance and a fixed order: zeros ascending, said in the prompt.
- Negative non-whole fractions: ask 2⁻³-type values as positive or as decimals.
- Sources: docs/curriculum-notes.md section 7, packs/math-ch-sek2/src/curriculum.ts, the fn.exp-log note
  for format. Standard mathematics written from general knowledge. Not reviewed by a teacher.

- **Build (phase 11).** Decisions taken: `fn.transform` also requires `fn.power`; `term.factor` resolves
  in this pack; `fn.poly.division` stays extended (its levels are not marked extended); long division
  first, Horner's scheme as the shortcut (lesson, and the explanation at level 5). Deviations:
  - `fn.power` L1: negative exponents are answered in fraction boxes, so an odd negative exponent only
    gets a positive x (no negative non-whole fraction); `odd-even-sign` only for n > 0. L2 is a choice
    of four points. L4 varies the factor k in k·xⁿ (a negative k flips ±∞) to widen the pool; its
    wrong choices carry `odd-even-sign`, `symmetry-wrong` and `negative-exponent-negative` by analogy.
    L5 tags the option with the same sign of n and the other parity as `symmetry-wrong`.
  - `fn.transform`: f is x², x³ or 1/x. L4 reads a, c, d from a written-out term (b = 1). L5 asks c or d
    from a point and its image (number); the "order of operations" form is left out. Bug points and
    numbers are only offered when they can be typed exactly (short decimals).
  - `fn.poly.zeros`: all zeros are a compound answer x₁ < x₂ < x₃ (2–3 boxes, so the box count shows
    how many zeros there are). Biquadratic items ask the largest zero or the number of zeros (four
    zeros do not fit a compound answer). `divide-by-x` is checked with "how many zeros" items of
    x·(x² + sx + t) with 0, 1 or 2 further zeros. L5 asks the most and the fewest zeros for the degree
    and the sign for large |x| (choice); the latter tags `fn.power.odd-even-sign`.
  - `fn.poly.division`: L1 (p(a)) has no bug; `zero-sign` is checked on the quotient (L2, L5) and on
    the remainder (L5). L4 tags negated zeros `fn.poly.zeros.factor-sign`. L5 mixes a missing power,
    a nonzero remainder and a guess with leading coefficient 2 or 3 (`divisors-of-lead`).
  - Uses: the bridge and spline card is left out (no source); the beam card uses the textbook rule for
    a single load in the middle (deflection ∝ span³).

## 11. Where it is used

| Years | Who | Situation | Numbers | Source |
|---|---|---|---|---|
| 10–11 | Everyday | A box from a sheet of cardboard: cut a square of side x from each corner of 30 cm × 20 cm, volume V = x(30 − 2x)(20 − 2x) | x = 4 cm gives 4·22·12 = 1056 cm³ | common knowledge |
| 10–11 | Zimmerin/Zimmermann EFZ | Stress and deflection of a beam grow with a power of its length; doubling the span multiplies deflection by 2³ = 8 *(check)* | exponent 3 or 4 | trade tables *(check)* |
| 11 | Physicist, engineer | Inverse-square laws: light intensity 1/r², r doubles, intensity ¼ | x⁻² | common knowledge |
| 11 | Civil engineer ETH | Bridge arch and cubic splines in road design | cubic polynomials | *(check a source)* |
| 10–11 | step to later mathematics | Transformations prepare the trigonometric graphs; zeros and division prepare curve analysis | | not a separate use |
