---
topic: calc.limits
title: Limits and continuity
title_de: Grenzwerte und Stetigkeit
area: MA.3
years: [11, 12]
lp21: []
skills: [calc.limit.point, calc.limit.infinity, calc.continuity]
status: draft
---

## 1. The mathematics

- **Limit at a point (`calc.limit.point`, Grenzwert).** lim_{x→a} f(x) = L means: f(x) gets as close to L
  as we like when x gets close enough to a, with x ≠ a. The value f(a) plays no part (f need not even be
  defined at a). Working picture: approach a from both sides and watch the values.
  - **One-sided limits (einseitige Grenzwerte).** lim_{x→a⁻} (from the left, x < a) and lim_{x→a⁺}
    (from the right, x > a). The limit exists exactly when both exist and are equal.
  - **Limit laws.** For existing limits: the limit of a sum, difference, product and (denominator limit
    ≠ 0) quotient is the sum, difference, product, quotient of the limits. So for polynomials and any
    term defined at a, the limit is just f(a) (substitution).
  - **0/0 and removable gaps (hebbare Lücke).** If substitution gives 0/0, the numerator and the
    denominator both have the factor (x − a). Factor, cancel, substitute:
    (x² − 4)/(x − 2) = (x − 2)(x + 2)/(x − 2) = x + 2 for x ≠ 2, so the limit at 2 is 4. The graph is the
    line y = x + 2 with a hole at (2|4).
  - **Pole (Polstelle).** If the numerator tends to c ≠ 0 and the denominator to 0, |f| grows without
    bound: a vertical asymptote x = a. The limit does not exist as a number; one-sided it can be +∞ or
    −∞ (1/(x − 2): −∞ from the left, +∞ from the right). With an even power, e.g. 1/(x − 2)², both sides
    give +∞. Sign rule: sign of the numerator limit times sign of the small denominator on that side.
  - **Jump.** One-sided limits both exist but differ (|x|/x: −1 left, +1 right): no limit.
  - Rigorous ε–δ is not part of this topic *(check: not in the basic RLP, belongs to the university
    years)*.
- **Behaviour at infinity (`calc.limit.infinity`).** lim_{x→∞} f(x) = L: f(x) gets close to L as x grows
  beyond all bounds; then y = L is a **horizontal asymptote**. Basic facts: 1/xⁿ → 0 for n ≥ 1; xⁿ → ∞;
  eˣ → ∞, e^(−x) → 0, ln x → ∞ (slowly).
  - **Rational function** p(x)/q(x), degrees m = deg p, n = deg q, leading coefficients a and b:
    m < n: limit 0 (asymptote y = 0); m = n: limit a/b (asymptote y = a/b); m > n: no finite limit
    (|f| → ∞; for m = n + 1 an oblique asymptote, Schiefasymptote, not a horizontal one).
    Reason: divide numerator and denominator by the highest power xⁿ, all other terms contain 1/x^k → 0.
  - Same limit for x → +∞ and x → −∞ for rational functions; not in general (arctan, eˣ).
  - **Vertical asymptotes** of a rational function: zeros of the denominator that are not zeros of the
    numerator after cancelling. Zeros of both: hole, not asymptote.
  - Limit of a geometric sequence qⁿ: 0 for |q| < 1 (link to `seq.geom.infinite`).
- **Continuity (`calc.continuity`, Stetigkeit).** f is continuous at a if (1) f(a) is defined, (2) the
  limit lim_{x→a} f(x) exists, (3) it equals f(a). Equivalently: left limit = right limit = f(a).
  Sums, products, quotients (denominator ≠ 0), compositions of continuous functions are continuous;
  polynomials, eˣ, ln x (x > 0), sin, cos, |x|, √x (x ≥ 0) are continuous on their domains. Hence a
  rational function is continuous on its whole domain; its discontinuities are the holes and poles.
  - Types of discontinuity (Unstetigkeitsstellen): removable (limit exists ≠ f(a) or f(a) undefined),
    jump (one-sided limits differ), pole (infinite).
  - **Piecewise functions (abschnittweise definierte Funktionen).** f(x) = g(x) for x < a, h(x) for
    x ≥ a is continuous at a exactly when g(a) = h(a) (both pieces continuous there).
  - **Choosing a parameter.** Set the two one-sided limits equal and solve: g(a, k) = h(a, k).
    f(x) = kx + 1 for x < 2, x² − 3 for x ≥ 2: 2k + 1 = 1 gives k = 0. With a removable gap:
    f(x) = (x² − 9)/(x − 3) for x ≠ 3, f(3) = k: continuous iff k = 6.
  - Why it matters: intermediate value theorem (Zwischenwertsatz) *(check whether taught in the basic
    course)*; differentiability implies continuity (the derivative topic).

## 2. Place in the curriculum

- **RLP 2024 Grundlagenfach:** Teilgebiet 2.1 names "asymptotic behaviour" of functions; limits as such
  are not listed separately, they are the preparation for 2.2 Differenzialrechnung *(check: how
  much formal continuity is expected; many schools treat it informally)*.
- **Before:** `fn.notation`, `term.factor.binomial` (for factoring and cancelling), `seq.geom.infinite`
  (a limit already met for sequences), `eq.quad.formula` (factoring quadratics).
- **After:** `calc.diff.rate` (derivative as limit of the difference quotient), curve analysis
  (asymptotes), integrals (improper integrals, university), Analysis I (ε–δ, uniform continuity).
- **Years and tiers (curriculum.ts):** `calc.limit.point` 11.8 basic, `calc.limit.infinity` 11.9 basic,
  `calc.continuity` 12.0 extended. Topic years [11, 12]. See section 10 for two doubts.

## 3. How understanding develops

`calc.limit.point`: (1) read the limit from a value table approaching a (numbers 1.9, 1.99, 1.999 …);
(2) limit of a term that can be substituted (continuous case); (3) 0/0 with a factorable quadratic over
a linear factor: factor, cancel; (4) one-sided limits of |x − a|/(x − a), of piecewise functions, and of
1/(x − a) (choice: +∞, −∞, no limit); (5) harder cancelling (difference of squares with coefficients,
shifted variable).

`calc.limit.infinity`: (1) limit of 1/x, 1/x², eˣ, e^(−x) (choice or number); (2) rational function with
m < n (answer 0); (3) m = n: ratio of leading coefficients; (4) horizontal or vertical asymptote of a
given rational term: the equation, as a number (y = c → c, x = a → a); (5) m ≥ n mixed with a choice
"which of the three cases".

`calc.continuity`: (1) is f continuous at a? from a short description (values f(a−), f(a+), f(a)) as
choice; (2) value of a piecewise function's limit from each side; (3) parameter k from g(a) = h(a);
(4) parameter with a removable gap (value f(a) so that the gap is filled); (5) two parameters from two
joins (compound of two numbers).

The conceptual step: the limit is about what the values do near a, not at a; students confuse L with f(a).

## 4. Models and representations

| Model | Scene | Shows well | Breaks down |
|---|---|---|---|
| Value table, x approaching a from both sides | none (a table in the prompt) | The idea of "approaching"; one-sided limits; hole vs. pole | Only finitely many steps; can suggest a wrong limit (sin(1/x)) |
| Graph with an open circle (hole) | function plot *(no scene yet, see section 10)* | Removable gap, jump, pole as pictures | Students read off limits imprecisely |
| Factor, cancel, substitute (algebra) | none | Exact limit for 0/0 | Fails for non-factorable cases (needs roots or L'Hôpital, university) |
| Dividing by the highest power | none | Why the leading coefficients decide at infinity | Longer than "compare degrees" |
| Function machine with a missing input | none | f(a) can be undefined while the limit exists | Weak for infinite limits |

## 5. Strategies and procedures

- **Limit at a point:** (1) substitute a. A number: done. c/0 with c ≠ 0: pole, check the sides. 0/0:
  (2) factor numerator and denominator (difference of squares, quadratic formula, common factor), cancel
  (x − a), substitute again.
- **One-sided limits:** replace |…| by the correct sign on each side; for a pole use the sign table.
- **At infinity (rational):** compare degrees first (quick); divide by the highest power when a reason or
  a non-obvious case is needed. For terms with eˣ: the exponential beats every power.
- **Asymptotes:** horizontal from the limit at ±∞; vertical from denominator zeros after cancelling.
- **Continuity:** write left value, right value, f(a); they must be equal. For a parameter: equation
  g(a) = h(a), solve.

## 6. Typical mistakes

| Tag | Example | Thinking behind it | What helps |
|---|---|---|---|
| `calc.limit.point.zero-over-zero` | lim_{x→2} (x² − 4)/(x − 2) → 0 | "0/0 = 0" | 0/0 is a signal to factor; the table approaches 4 |
| `calc.limit.point.sign-in-factor` | (x² − 5x + 6)/(x − 3): factors (x − 3)(x − 2) → limit 1; with (x + 2) instead: 5 | Wrong sign in the second factor | Expand the factors back to check |
| `calc.limit.point.at-value` | limit equals f(a) for a function with a hole, f(a) given as another value | Limit = value | The limit ignores f(a) |
| `calc.limit.point.abs-sign` | lim_{x→2⁻} \|x − 2\|/(x − 2) → +1 | \|…\| always positive | Left of 2: x − 2 < 0, \|x − 2\| = −(x − 2) |
| `calc.limit.infinity.degree-leading` | (3x² + 1)/(2x² − 5) → 3 − 2 = 1 | Subtracts the leading coefficients instead of dividing | m = n: ratio a/b, here 3/2 |
| `calc.limit.infinity.reciprocal-ratio` | (3x² + 1)/(2x² − 5) → 2/3 | Ratio upside down | Numerator coefficient on top: 3/2 |
| `calc.limit.infinity.lower-term` | (3x + 1)/(x + 5) → 1/5 | Compares constants | The constants matter for x → 0, not for x → ∞ |
| `calc.limit.infinity.degree-smaller-one` | (x + 1)/(x² + 1) → 1 | Leading coefficient ratio 1/1 though m < n | m < n: the denominator wins, limit 0 |
| `calc.limit.infinity.hole-as-pole` | vertical asymptote of (x² − 4)/(x − 2) → x = 2 | Denominator zero = pole | After cancelling no zero is left: a hole |
| `calc.continuity.sign-slip` | g(a) = h(a) solved with sign error in the constants | Moves terms wrongly | Substitute the result back |

Rules for `bugs` (drop a bug equal to the correct answer or to an earlier bug):
- `zero-over-zero`: 0, for any 0/0 item.
- `sign-in-factor`: (x − a)(x − s)/(x − a) with the second root s: answer a + s instead of a − s
  (only s ≠ 0).
- `at-value`: for a piecewise item with f(a) given, answer f(a).
- `abs-sign`: one-sided limit of |x − a|/(x − a) with the sign of the other side.
- `degree-leading`: m = n: a − b (difference of leading coefficients); skip when equal to a/b.
- `reciprocal-ratio`: m = n: b/a.
- `lower-term`: m = n: ratio of the constants c₁/c₂.
- `degree-smaller-one`: m < n: ratio of leading coefficients a/b.
- `hole-as-pole`: asymptote item where a factor cancels: the cancelled zero as the asymptote.
- `value-from-one-side`: k from the wrong equation: g(a) = left constant only, i.e. k such that the left piece
  at a equals the left piece's own constant term (k = 0 for kx + 1); skip when it equals the correct k.
- `sign-slip`: the correct equation with one constant's sign flipped.

## 7. Good problems

Answer kinds are a number, a fraction, a choice, a point, a term, or a compound of 2–3 numbers. Infinite
limits are asked as a choice (+∞, −∞, no limit, a finite value), never typed. No sketching, no graphs:
the value table or the term in the prompt carries the information.

**`calc.limit.point`**
| L | Family | Example | Ranges | Answer |
|---|---|---|---|---|
| 1 | value table | f(1.9) = 3.9, f(1.99) = 3.99, f(2.01) = 4.01 … limit at 2? | integer result 1–12 | number |
| 2 | substitutable | lim_{x→3} (x² − 2x + 1)/(x + 1) | a −5–5 | number or fraction |
| 3 | removable gap | lim_{x→2} (x² − 4)/(x − 2) = 4; (x² − 5x + 6)/(x − 3) = 1 | roots −6–6, integer result | number |
| 4 | one-sided | lim_{x→2⁻} \|x − 2\|/(x − 2); piecewise at the join; sign of 1/(x − a) | a −5–5 | number, compound (left, right) or choice |
| 5 | harder | (2x² − 8)/(x² − 2x): factor with coefficient; (x³ − 8)/(x − 2) *(check: sum/difference of cubes)* | integer or fraction | number or fraction |

**`calc.limit.infinity`**
| L | Family | Example | Ranges | Answer |
|---|---|---|---|---|
| 1 | basic functions | lim_{x→∞} 1/x² ; e^(−x) ; ln x | list of six | choice (0, 1, ∞, no limit) |
| 2 | m < n | (3x + 1)/(x² − 5) | coefficients ±1–9 | number (0) with distractors as choice |
| 3 | m = n | (3x² + 1)/(2x² − 5) → 3/2 | coefficients ±1–9, up to degree 3 | fraction |
| 4 | asymptotes | equation of the horizontal asymptote of (6x − 1)/(2x + 7): y = 3; vertical asymptote x = a | integer | number (the c or a) |
| 5 | mixed | which case: limit 0, a/b, or ±∞ | m, n up to 3 | choice |

**`calc.continuity`**
| L | Family | Example | Ranges | Answer |
|---|---|---|---|---|
| 1 | is f continuous at a? | f(a⁻) = 3, f(a⁺) = 3, f(a) = 5 | values 1–9 | choice (continuous, removable gap, jump) |
| 2 | one-sided limits of a piece | g(x) = x² + 1 (x < 2), h(x) = 5x − 5 (x ≥ 2) | join at a | compound (left, right) |
| 3 | parameter | kx + 1 (x < 2), x² − 3 (x ≥ 2): k = 0 | integer k −6–6 | number |
| 4 | fill the gap | f(x) = (x² − 9)/(x − 3), f(3) = k: k = 6 | integer | number |
| 5 | two parameters | joins at two points | small integers | compound of 2 numbers |

- **Satisfying results:** integer limits, a/b with small a, b, the graph's hole at an integer point.
- **Avoid:** limits that need L'Hôpital, trigonometric limits (sin x / x is a university item) *(check)*,
  ε–δ, an answer ±∞ typed (use a choice), the same factor as numerator and denominator at an end point
  that equals the answer's coincidence, negative-zero results (0 and "−0").
- **Surface forms:** bare limit, value table, piecewise definition, short description, word problem
  (rarely natural: average speed over shrinking time interval is the classical context).
- **Contexts:** speed from distance over a shrinking interval (preview of the derivative), a tank
  filling towards a capacity (limit at infinity), a tariff with a jump (parking fee in steps),
  concentration of a drug tending to a stable level.
- A classic form that does not fit: "sketch the graph and read the limit" and "write the asymptote as a
  line y = …" as free text; the number form (c or a) is used instead.

## 8. Ways to explain it

**A. Approach from both sides.** "Make a table: x = 1.9, 1.99, 1.999 and 2.1, 2.01, 2.001. The values come
ever closer to the same number: that is the limit, no matter what happens at 2 itself."

**B. Cancel the troublemaker.** "0/0 tells you that (x − 2) is in the numerator and the denominator. Factor,
cancel, then put the number in. The function has a hole where the factor was cancelled."

**C. Leading terms win.** "For huge x the biggest power decides. 3x² + 1 behaves like 3x², and 2x² − 5
like 2x². The ratio 3x²/2x² is 3/2. The small terms matter less the larger x gets."

**D. No lifting the pencil.** "A function is continuous at a if its graph there can be drawn without lifting
the pencil: left and right meet at the value at a." *(Only as a first picture; the three conditions follow.)*

## 9. Vocabulary

| EN | DE | FR | IT | RM *(check all)* |
|---|---|---|---|---|
| limit | Grenzwert, Limes | limite | limite | limit |
| one-sided limit | einseitiger Grenzwert | limite à gauche / à droite | limite sinistro / destro | limit d'ina vart |
| left / right limit | linksseitig / rechtsseitig | à gauche / à droite | da sinistra / da destra | da sanestra / da dretga |
| removable gap | hebbare Lücke | trou, discontinuité supprimable | discontinuità eliminabile | largia | 
| pole | Polstelle | pôle | polo | plaz da pol |
| vertical asymptote | senkrechte Asymptote | asymptote verticale | asintoto verticale | asimptota verticala |
| horizontal asymptote | waagrechte Asymptote | asymptote horizontale | asintoto orizzontale | asimptota orizontala |
| continuous | stetig | continu | continuo | cuntinuant |
| continuity | Stetigkeit | continuité | continuità | cuntinuitad |
| piecewise function | abschnittweise definierte Funktion | fonction définie par morceaux | funzione definita a tratti | funcziun definida per part |
| jump | Sprung(stelle) | saut | salto | siglia |
| leading coefficient | Leitkoeffizient | coefficient dominant | coefficiente direttivo | coefficient directiv |
| tends to | strebt gegen | tend vers | tende a | tenda a |

## 10. Open questions and sources

- **Skill order:** `calc.continuity` at 12.0 extended depends only on `calc.limit.point`; it could stand
  at 11.9 or be basic, since a Gymnasium course treats continuity before the derivative
  (`calc.diff.rate` does not list it as a prerequisite). *(check with a teacher)*
- **Missing prerequisite:** no skill for rational functions (domain, zeros, poles) exists in this
  pack; `calc.limit.infinity` L4 (asymptotes of rational functions) assumes the term can be factored
  with `term.factor.binomial`. Suggest `fn.rational` (year 11) or accept the limits topic covering it.
- `calc.limit.infinity` is 11.9, before `calc.diff.rate` 12.0; fine, but `seq.geom.infinite` is extended
  while this skill is basic: the prerequisite is a soft one. Consider dropping it from the list.
- Is a static function-plot scene planned? With it, L1 of `calc.continuity` and the hole/jump/pole
  family would be much better (read the limit from the graph). Without it, all items go through terms,
  tables and choices. **Propose** a plot scene with open and filled points.
- How much sin x / x and other trigonometric limits belong here? *(check; left out for now)*.
- Is ε–δ taught in the Gymnasium? Assumed no.
- The intermediate value theorem is left out; a choice item "does f(x) = 0 have a solution in [a, b]?"
  could be added later *(check)*.
- Core has no symbolic limit engine: generators know their answers by construction (they build the
  quotient from chosen factors), and the answer is a number, fraction or compound.
- Sources: docs/curriculum-notes.md section 7, packs/math-ch-sek2/src/curriculum.ts; mathematics from
  general knowledge. Not reviewed by a teacher.
- **Build (2026-12-06).** Decisions: this topic introduces the rational terms it needs (no
  `fn.rational` skill); `calc.continuity` stays extended; no trigonometric limits, no ε–δ, no
  intermediate value theorem. Deviations from sections 3, 6 and 7:
  - `calc.limit.point` L1 shows the value table as a table scene, sometimes with a different value
    f(a) in the middle column (bug `at-value`); L2 has integer results only; L3 also gives f(a) as
    another value; L4 asks one side at a time (a number), never a compound (left, right); the pole
    family is a choice of +∞, −∞, 0 and "does not exist", also two-sided. L5 has no cubes
    (x³ − 8)/(x − 2): it uses k(x − a)(x − s) over m(x − a) or m(x − a)(x − r); `sign-in-factor`
    there flips the sign of the second root in numerator and denominator.
  - `calc.limit.infinity` L1 adds a coefficient and a constant (k + c·g(x)), options 0, k (or c),
    +∞, −∞; L2 is a choice (0, a/b, +∞, −∞) with `degree-smaller-one` on a/b; L5 offers the same
    four options with degrees up to 3, at most 2 apart, for x → ±∞.
  - `calc.continuity` L2 asks one one-sided limit (a number), not a compound (left, right): a
    compound's unit labels cannot say "left" and "right" in every language. L5 joins two pieces
    with a middle piece a·x + b (compound a, b). Bug `value-from-one-side` is dropped: its rule
    (k from the left piece's own constant) gives the right answer in the note's own example and has
    no exact form. `sign-slip` is exact: slope layout k = (h(a) + c)/a (c moved without its sign),
    shift layout the q·a term with the wrong sign, two parameters b = g(p) + a·p.
  - `at-value` also appears in `calc.continuity` L2 (the value f(a) of the right piece given for the
    left limit), and `zero-over-zero` and `sign-in-factor` in L4 (filling the gap).
  - "Wozu?": the tank uses the rational model 1000t/(t + 10) (use models have no eˣ); the trade
    card is a stepped postage tariff (jumps) without prices; the pharmacy card is left out.

## 11. Where it is used

| Years | Who | Situation | Numbers | Source |
|---|---|---|---|---|
| 11–12 | Everyday: car | Average speed over shorter and shorter stretches approaches the speed shown now | 100 m in 6.0 s, 10 m in 0.5 s … ≈ 72 km/h | common knowledge |
| 11–12 | Everyday: tank | A tank fills with a rate that decreases; the level approaches the capacity | V(t) = 1000·(1 − e^(−0.1t)) litres → 1000 l | common knowledge |
| 11–12 | Polymechaniker EFZ | A part with a tolerance: the target size is approached, never needed exactly; stepped tariff jumps (machine hour rate) are discontinuities | e.g. 0.01 mm | *(check a trade source)* |
| 11–12 | Pharmacist, doctor | Drug concentration with regular dosing approaches a stable level | c(n) = c₀(1 − qⁿ)/(1 − q) → c₀/(1 − q) | *(check a pharmacology source)* |
| 11–12 | Engineer (ETH) | Continuity of a signal or of a material model; stable value of a controller | none | mainly a step to Analysis I |

Mainly a step to the derivative (limit of the difference quotient) and to integrals; the everyday uses
above are illustrations, not frequent real tasks.
