---
topic: calc.curves
title: Curve analysis and optimisation
title_de: Kurvendiskussion und Optimierung
area: MA.3
years: [12, 12]
lp21: []
skills: [calc.curve.monotony, calc.curve.extrema, calc.curve.inflection, calc.optimize]
status: draft
---

## 1. The mathematics

All statements are for a function f that is differentiable (twice, where f'' is used) on an interval.

- **Monotony (`calc.curve.monotony`, Monotonie).** If f'(x) > 0 on an interval, f is strictly increasing
  there (steigend); if f'(x) < 0, strictly decreasing (fallend). Why: f'(x) is the slope of the tangent;
  positive slope everywhere means the graph keeps climbing. The converse is false in a point: x³ is
  increasing although f'(0) = 0. A point with f'(x₀) = 0 is a **stationary point** (stationäre Stelle,
  Stelle mit waagrechter Tangente). Between two neighbouring stationary points (and poles) f' does not
  change sign (for continuous f'), so one test value per interval decides (**sign chart**,
  Vorzeichentabelle).
  - f(x) = x³ − 6x² + 9x + 1, f' = 3x² − 12x + 9 = 3(x − 1)(x − 3). Stationary at x = 1 and x = 3.
    f' > 0 for x < 1, f' < 0 for 1 < x < 3, f' > 0 for x > 3. So f is decreasing exactly between 1 and 3.
- **Extrema (`calc.curve.extrema`, Extremstellen).** A local maximum (Hochpunkt) at x₀ needs f'(x₀) = 0
  and f' changing from + to −; a local minimum (Tiefpunkt) f' from − to +. Shortcut: f'(x₀) = 0 and
  f''(x₀) < 0 gives a maximum (graph bends down, "∩"), f''(x₀) > 0 a minimum ("∪"). If f''(x₀) = 0 the
  shortcut says nothing: use the sign change of f'. The point is written (x₀ | f(x₀)): the y-value comes
  from f, not from f'. Same example: f''= 6x − 12, f''(1) = −6 → maximum H(1|5); f''(3) = 6 → minimum
  T(3|1).
  - **Local, not global.** H(1|5) is the highest point only near x = 1: f(5) = 21. On a closed interval
    [a, b] the largest value is at a stationary point or at an endpoint (Randextremum): compare.
  - x⁴: f'(0) = 0, f''(0) = 0, f' changes − to +: minimum although f'' gives nothing.
- **Inflection (`calc.curve.inflection`, Wendepunkt).** The graph changes from curving one way to the
  other: f'' changes sign (f' has a local extremum). Necessary: f''(x₀) = 0; sufficient: f'' changes sign
  at x₀ (or f''(x₀) = 0 and f'''(x₀) ≠ 0). The point is (x₀ | f(x₀)). A **saddle point**
  (Terrassenpunkt, Sattelpunkt) is an inflection point with f'(x₀) = 0. Example above: f'' = 6x − 12 = 0 at
  x = 2, sign change −/+, so W(2|3); the tangent there has the extreme slope of the graph (here the
  steepest downhill, f'(2) = −3). Warning: f''(x₀) = 0 alone is not enough: f = x⁴, f'' = 12x², zero at 0 with no
  sign change, no inflection.
  - Curvature: f'' > 0 left curve (Linkskurve, convex), f'' < 0 right curve (Rechtskurve, concave).
    *(check: Swiss books say Links-/Rechtskurve; konvex/konkav is also common)*
- **Optimisation (`calc.optimize`, Extremalaufgabe).** Method: (1) name the quantity to maximise or
  minimise (Zielgrösse); (2) write it with two or more variables; (3) use the condition
  (Nebenbedingung) to eliminate all but one variable; (4) state the domain (Definitionsbereich); (5)
  find stationary points, decide max/min (f'' or sign change), check the endpoints of the domain; (6)
  compute the other quantities and answer the question in words with units.
  - Sheet 24 cm × 24 cm, square x cut from each corner, folded to an open box: base side 24 − 2x, height
    x, V(x) = x(24 − 2x)², 0 < x < 12. V' = (24 − 2x)(24 − 6x) = 0 → x = 4 (x = 12 gives V = 0).
    V(4) = 4·16² = 1024 cm³.
  - Fence along a wall, 40 m of fencing, three sides: A = x(40 − 2x), A' = 40 − 4x = 0, x = 10, other side
    20, A = 200 m².
  - Closed can of volume 1000 cm³: V = πr²h gives h = 1000/(πr²); surface A = 2πr² + 2πrh = 2πr² +
    2000/r. A' = 4πr − 2000/r² = 0 → r³ = 500/π, r ≈ 5.42 cm, h = 2r ≈ 10.84 cm, A ≈ 553.6 cm².

## 2. Place in the curriculum

- **RLP 2024 Grundlagenfach:** Teilgebiet 2.2 Differenzialrechnung: curve analysis and optimisation are
  basic competences (BfKA).
- **Before:** `calc.diff.power` (derivatives of polynomials), `fn.quad.zeros` (solving f' = 0 for
  quadratic f'), `eq.word` and the volume/area formulas (`geo.cylinder`) for optimisation.
- **After:** `calc.int.*` (areas between curves, with zeros and extrema as limits), differential
  equations and numerical methods (university), curve sketching with rational, trigonometric and exp
  functions (needs `calc.diff.rules`).
- **Years and tiers:** monotony 12.4, extrema 12.5, inflection 12.6, optimisation 12.7, all basic as
  placed. Observations for the orchestrator: (a) `calc.curve.monotony` lists `calc.diff.power` but not
  `calc.diff.rate`/`calc.diff.tangent`; the slope idea is implied, fine. (b) `calc.optimize` has
  `eq.word` and `calc.curve.extrema` as prerequisites; the can and box problems also use `geo.cylinder`
  and volume of a prism, so add `geo.cylinder` or restrict early items to rectangles and boxes *(check)*.
  (c) Monotony at 12.4 equals `calc.diff.rules` in year: with only `calc.diff.power` as prerequisite the
  skill is polynomial-only, which is intended; sin, exp, quotients come with later levels of the same
  skills once `calc.diff.rules` is known *(check)*.

## 3. How understanding develops

`calc.curve.monotony`: (1) read the sign of f' at a point ("f'(2) = −3: increasing or decreasing?");
(2) stationary points of a quadratic or cubic; (3) sign chart: decide on which interval f falls;
(4) cubic with a double zero of f' (no sign change) and parameter problems ("for which a is f' ≥ 0 for all
x?" as a number).

`calc.curve.extrema`: (1) classify a given stationary point with f''; (2) find x of the maximum or minimum
of a quadratic or cubic; (3) the point (x|y); (4) f'' = 0 cases (x⁴, x³) decided by the sign change;
(5) a parameter: "f(x) = x³ − 3ax has its minimum at x = 2: find a"; (6) global extremum on a closed
interval (compare endpoints).

`calc.curve.inflection`: (1) quadratic has none, cubic always one at the midpoint of its stationary points;
(2) find x with f'' = 0; (3) the point (x|y); (4) distinguish inflection, no inflection (x⁴), saddle point;
(5) the slope of the inflecting tangent.

`calc.optimize`: (1) function already given ("V(x) = x(24 − 2x)²: find x for maximum V"); (2) one variable
elimination with a simple condition (rectangle with fixed perimeter); (3) box from a sheet, fence along a
wall; (4) can and cone (two relations); (5) distance of a point to a curve, profit functions.

Key conceptual steps: f' = 0 is only a candidate; "increasing" is a statement about an interval, not a
point; the answer of an optimisation problem is the original quantity, not x.

## 4. Models and representations

| Model | Scene | Shows well | Breaks down |
|---|---|---|---|
| Sign chart of f', f'' | none (a table in the prompt) | where f rises/falls, which sign changes | Does not show the size of values |
| Graph with tangents | function plot *(check: no plot scene yet; propose a static graph, section 10)* | slope sign, flat tangent, bending type | Reading exact coordinates is impossible |
| Column of values x, f(x), f'(x) | value table | f' changes sign where f peaks; numerical evidence | Misses points between rows |
| Paper box from a sheet | none (a figure of the net) | Why the base is 24 − 2x | Only for box problems |
| Car on a road (f = position, f' = speed, f'' = acceleration) | none | f'' > 0: accelerating; inflection = steepest | Mixes derivative levels |

## 5. Strategies and procedures

- **Standard scheme for curve analysis:** f', f'' → solve f' = 0 → test with f'' (or sign chart) → y-values
  from f → solve f'' = 0 → point. Teach this order first.
- **Sign chart** when f'' = 0 or when asked about intervals; **f''-test** when f'' is easy.
- **Cubic shortcut:** the inflection point lies halfway between the stationary points (x₀ = (1 + 3)/2 = 2
  above): a check, not a method.
- **Optimisation:** draw a figure, name variables with units, write the condition, eliminate, domain,
  derive. Verify with a value left and right of the optimum *(check: how Swiss books ask for the Randwerte
  check)*.

## 6. Typical mistakes

| Tag | Example | Thinking behind it | What helps |
|---|---|---|---|
| `calc.curve.monotony.f-sign` | f = x² − 4 is "decreasing where f < 0", i.e. on (−2, 2) | Sign of f instead of sign of f' | f < 0 means below the axis, not falling |
| `calc.curve.monotony.sign-flipped` | f = x³ − 6x² + 9x + 1: "decreasing for x < 1 and x > 3" | Increasing/decreasing exchanged | Test point x = 2: f'(2) = −3 < 0 |
| `calc.curve.monotony.zeros-of-f` | stationary points of f = x³ − 6x² + 9x + 1 at x = 0 and 3 (zeros of f) | Solves f = 0 instead of f' = 0 | f' = 0: flat tangent |
| `calc.curve.extrema.max-min-swapped` | f''(1) = −6: "minimum" | Reads the sign of f'' as the sign of "height" | f'' < 0 bends down: ∩ |
| `calc.curve.extrema.y-from-f-prime` | maximum written (1\|0) | Inserts x into f' | y is the height: f(1) = 5 |
| `calc.curve.extrema.coordinates-swapped` | maximum written (5\|1) | Orders (y\|x) | Point = (x\|f(x)) |
| `calc.curve.extrema.stationary-is-extremum` | f = x³: "minimum at 0" | f' = 0 is taken as sufficient | f' does not change sign |
| `calc.curve.extrema.local-is-global` | maximum of f on [0, 6] is H(1\|5) | Ignores the endpoint f(6) = 55 | Compare the endpoints |
| `calc.curve.inflection.f-prime-zero` | inflection of f at x = 1 (or 3): the stationary point | Uses f' = 0 instead of f'' = 0 | Bending, not slope, changes |
| `calc.curve.inflection.y-from-f-double-prime` | W(2\|0) | f''(2) = 0 inserted as height | f(2) = 3 |
| `calc.curve.inflection.zero-enough` | f = x⁴: "inflection at 0" | f'' = 0 taken as sufficient | f'' = 12x² ≥ 0 never changes sign |
| `calc.optimize.second-variable` | box: answers x = 4 when V (1024) is asked | Stops at the variable | Read the question |
| `calc.optimize.constraint-slip` | box from 24 cm sheet: V = x(24 − x)², x = 8, V = 2048 | Cuts x from one side only | Two cuts per side: 24 − 2x |
| `calc.optimize.perimeter-sides` | fence along a wall (40 m): A = x(40 − x), x = 20, A = 400 | Counts a wall side and the opposite side as one length | Three sides: 2x + y = 40 |
| `calc.optimize.surface-missing-lid` | can: A taken as 2πr² + 2πrh with only one base or lateral area | Forgets part of the surface | Closed can: two bases and the lateral surface |

Rules for `bugs` (same format as the exp-log note; drop a bug that equals the correct answer or an
earlier bug):
- `monotony.f-sign`: choice item "where is f decreasing": offer the interval where f < 0; for
  "x where f increases" the numeric form uses the zeros of f.
- `monotony.sign-flipped`: choice: the complement interval, written as an option; numeric: the other
  endpoint is not changed, so the bug exists only in choices.
- `monotony.zeros-of-f`: solve f(x) = 0 and take the corresponding root (same position as the correct
  stationary point: smaller root if the correct one is smaller); only when f has an integer zero.
- `extrema.max-min-swapped`: choice item max/min inverted; for a point item the other extremum
  (x₂ | f(x₂)).
- `extrema.y-from-f-prime`: point (x₀ | 0); only when f(x₀) ≠ 0.
- `extrema.coordinates-swapped`: point (f(x₀) | x₀); only when f(x₀) ≠ x₀.
- `extrema.stationary-is-extremum`: choice: "extremum" for a saddle point.
- `extrema.local-is-global`: closed interval where an endpoint beats the stationary value: the stationary
  point (x₀ | f(x₀)).
- `inflection.f-prime-zero`: (x_s | f(x_s)) at a stationary point x_s (the one nearer the inflection;
  in a cubic the smaller one).
- `inflection.y-from-f-double-prime`: (x_w | 0).
- `inflection.zero-enough`: choice "inflection point" for f'' = 0 without sign change.
- `optimize.second-variable`: the optimal x instead of the target quantity (or other dimension).
- `optimize.constraint-slip`: use V = x(a − x)² instead of x(a − 2x)²: x = a/3, V = 4a³/27 (24 → 8 and 2048).
- `optimize.perimeter-sides`: A = x(L − x): x = L/2, A = L²/4; for the fence this means 20 and 400.
- `optimize.surface-missing-lid`: compute with 2πr h + πr² (one base) for the same volume; the optimum
  is r = (V/π)^(1/3), h = r.

## 7. Good problems

**Answer limits.** No interval or set answers and no sketches. Interval questions become: a choice among
intervals written in words ("for 1 < x < 3"), or the number of one endpoint, or the length of the
interval, or "number of stationary points". Several extrema become a compound of 2-3 numbers in fixed
order (smaller x first). A classic sketch of the curve does not fit; a table of values or a sign chart
with blanks does not fit either (no table input), so such items are replaced by two or three single-answer
questions on the same function.

**`calc.curve.monotony`**
| L | Family | Example | Ranges | Answer |
|---|---|---|---|---|
| 1 | sign of f' at a point | f = x³ − 3x, x = 2: f'(2) = 9; "rising or falling?" | integer coefficients, small | choice or number |
| 2 | stationary points | f = x² − 6x + 5 → x = 3; cubic with f' = 3(x − p)(x − q) | roots −5–5 | number or compound |
| 3 | where decreasing | f = x³ − 6x² + 9x + 1: "decreasing for ...": 4 interval options | p < q integers | choice |
| 4 | endpoint, length | "the interval of decrease has length ..."; parameter a such that f' ≥ 0 | polynomial of degree ≤ 3 | number |

**`calc.curve.extrema`**
| L | Family | Example | Ranges | Answer |
|---|---|---|---|---|
| 1 | classify | f'(2) = 0, f''(2) = −4: max, min or unclear? | small integers | choice |
| 2 | x of the extremum | f = −x² + 4x + 1 → 2 | quadratic | number |
| 3 | the point | cubic: Hochpunkt (1\|5) | cubics with integer stationary points | point |
| 4 | f'' = 0 cases | x⁴, x³, x⁴ − 2x² | choice | choice |
| 5 | parameter; interval | x³ − 3ax with minimum at x = 2: a = 4; max on [0, 6] | a 1–6 | number or point |

**`calc.curve.inflection`**
| L | Family | Example | Ranges | Answer |
|---|---|---|---|---|
| 1 | does f have one? | x² (no), x³ (yes), x⁴ (no) | choice | choice |
| 2 | x of the inflection | f = x³ − 6x² + 9x + 1 → 2 | integer, cubic | number |
| 3 | the point | W(2\|3) | cubic and quartic with simple f'' roots | point |
| 4 | tangent slope at W; saddle point | f'(2) = −3; "is it a saddle?" | | number or choice |

**`calc.optimize`**
| L | Family | Example | Ranges | Answer |
|---|---|---|---|---|
| 1 | given function | V(x) = x(24 − 2x)², maximise | quadratic or cubic given | number |
| 2 | rectangle, fixed perimeter or fence | 40 m of fence along a wall → 10 m, 200 m² | L multiples of 4, 8, 20 | number or compound (x, A) |
| 3 | box from a sheet | 24 cm sheet: 4 cm, 1024 cm³ | a multiple of 6 (24, 30, 36, 60) | number or compound |
| 4 | can, two relations | 1000 cm³ → r ≈ 5.42 cm, A ≈ 553.6 cm² | V in cm³, calculator tolerance | number (tolerance) |
| 5 | profit, distance to a curve | price p, demand → profit maximum | integers | number |

- **Satisfying results:** whole-number x and extreme values (the multiples of 6 for sheets make x a whole
  number); stationary points at integers; Hoch/Tiefpunkt with whole coordinates; inflection at the
  midpoint.
- **Avoid:** problems with a stationary point at a non-real or negative physical value; decimals of more
  than 2 places in a question; "show that" tasks (no proof input); f' or f'' expressed only as graphs;
  ask the student to differentiate here (that is `calc.diff.*`): give f' (and f'') in the prompt in the
  lower levels *(check: whether to state f' for monotony L1-2)*.
- **Surface forms:** bare function, given f' and f'', value table of f' (read the sign change), word
  problem with figure described in words.
- **Contexts:** box from a sheet (carton, Verpackung), enclosure for chickens along a wall, can of
  Ovomaltine or soup, a company's profit function, a mountain railway's profile (height as f(x)),
  speed as derivative.

## 8. Ways to explain it

**A. Slope tells the story.** "Walk along the graph from left to right. Uphill: f' > 0. Downhill: f' < 0.
At the top the road is flat for a moment: f' = 0, and before the top you go up, after it down."

**B. How the bend changes.** "f'' tells whether the slope grows (f'' > 0, curve like a bowl: minimum if
flat) or shrinks (f'' < 0, like a cap: maximum). The inflection point is where the curve switches from
left bend to right bend: you turn the steering wheel through straight."

**C. Optimisation as a recipe.** "Write what you want as a formula. Use the condition to make it a
function of one variable. Then it is a curve analysis: where is the highest (or lowest) point? Finally
answer the actual question."

## 9. Vocabulary

| EN | DE | FR | IT | RM *(check all)* |
|---|---|---|---|---|
| increasing / decreasing | steigend / fallend | croissant / décroissant | crescente / decrescente | crescent / descrescent |
| stationary point | stationäre Stelle | point stationnaire | punto stazionario | punct stazionar |
| local maximum / minimum | Hochpunkt / Tiefpunkt | maximum / minimum local | massimo / minimo locale | maximum / minimum local |
| extremum | Extremum, Extremstelle | extremum | estremo | extrem |
| point of inflection | Wendepunkt | point d'inflexion | punto di flesso | punct da volta |
| saddle point | Terrassenpunkt, Sattelpunkt | point selle, point d'inflexion horizontal | punto di sella, flesso orizzontale | punct da sella |
| sign chart | Vorzeichentabelle | tableau de signes | tabella dei segni | tabella dals segns |
| second derivative | zweite Ableitung | dérivée seconde | derivata seconda | segunda derivaziun |
| left / right curve | Linkskurve / Rechtskurve | convexe / concave *(check)* | convessa / concava | curva a sanestra / dretga |
| optimisation | Extremalaufgabe, Optimierung | problème d'optimisation | problema di ottimizzazione | problem d'optimaziun |
| objective / constraint | Zielfunktion / Nebenbedingung | fonction objectif / contrainte | funzione obiettivo / vincolo | funcziun finala / cundiziun |
| domain | Definitionsbereich | ensemble de définition | dominio | champ da definiziun |

## 10. Open questions and sources

- **Answer forms.** Intervals only as a choice among written options, an endpoint, or a length. The
  engine cannot ask for "all x with f' > 0". A static graph input or a sign-chart input would add real
  curve sketching: propose a static graph for reading max/min/inflection *(check priority)*.
- Does the student differentiate in this topic or is f' given? Proposed: levels 1-2 give f' (and f''),
  levels 3+ ask for the point from f only, since `calc.diff.power` is already a prerequisite.
- `calc.optimize` prerequisites: add `geo.cylinder` (can problems) or limit levels 1-3 to boxes and
  rectangles.
- Is "Randwerte check" (endpoints of the domain) basic? *(check)*
- Concave/convex vs Links-/Rechtskurve: which term do Swiss schools use? *(check)*
- Parameter problems (L5 extrema, L4 monotony) may be extended rather than basic *(check)*.
- Can problems need a calculator for r = (500/π)^(1/3): tolerance 0.05 on r, 0.5 on A *(check)*.
- Sources: docs/curriculum-notes.md section 7, packs/math-ch-sek2/src/curriculum.ts, the exp-log note for
  format. Standard analysis from general knowledge. Not reviewed by a teacher.
- **Build (phase 11).** Decisions taken: f′ (and f″) are given in the prompt only at the lowest level of
  each skill (monotony L1, extrema L1, inflection L1 with f″, optimize L1 with the derivative);
  parameter problems only at the top level (monotony L4, extrema L6), kept basic; de-CH says
  Links-/Rechtskurve, the lesson and the summary mention konvex/konkav. Deviations: extrema has six
  levels (L5 of section 7 split into the closed interval, L5, and the parameter, L6); several extrema
  are asked as one named point or one named x (the Hochpunkt, the larger stationary point), not as a
  compound; intervals are choices among four written intervals or the length/right end as a number.
  `monotony.sign-flipped` exists only in choices, `monotony.zeros-of-f` only where f has an integer
  zero. Monotony L4 parameter is "the smallest k with x³ + 3sx² + kx increasing everywhere" (k = 3s²)
  and its mirror −x³; extrema L6 uses x³ − 3kx + c and ±x² + kx + c. The can (L4) asks r or h to two
  decimals (tolerance 0.05 and 0.1) or the surface to one decimal (tolerance 0.5), with a calculator.
  Optimize L5 has the profit problem only (price function p(x) = P − kx, costs F + vx); distance to a
  curve is left out. Optimize L3 also asks the side of the base (2a/3) for a larger pool. A static
  graph of x³ − 6x² + 9x + 1 with H, W, T (plane scene) is shown in the lessons and the summary, not
  used for reading answers. No bug tags for the parameter items and the slope of the inflecting
  tangent (section 6 has none that applies).

## 11. Where it is used

| Years | Who | Situation | Numbers | Source |
|---|---|---|---|---|
| 12 | Everyday: packaging | A box from a 24 cm sheet of carton: cut size for the largest volume | x = 4 cm, V = 1024 cm³ | common knowledge |
| 12 | Everyday: garden | Chicken run of 40 m fencing along a barn wall: largest area | 10 m × 20 m, 200 m² | common knowledge |
| 12 | Polymechaniker EFZ | Tin can or tank of fixed volume with least sheet metal | r ≈ 5.4 cm for 1 L, h = 2r | common knowledge *(check an EFZ source)* |
| 12 | Kauffrau EFZ, Detailhandel | Price that maximises profit from a demand curve | revenue minus cost, derivative zero | *(check)* |
| 12 | Civil engineer after ETH | Road or railway profile: where the slope is steepest (inflection) | f'' = 0 | *(check)* |
| 12 | Economist, physicist after Uni | Maxima and minima of cost, energy, potential | f' = 0, f'' sign | step towards university |
