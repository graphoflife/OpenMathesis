---
topic: fn.trig
title: Trigonometric functions
title_de: Trigonometrische Funktionen
area: MA.3
years: [11, 11]
lp21: []
skills: [fn.trig.radian, fn.trig.graph, fn.trig.equation]
status: draft
---

## 1. The mathematics

- **Radian (Bogenmass, `fn.trig.radian`).** An angle at the centre of a circle of radius r cuts out an arc
  of length b. The ratio b/r does not depend on r; it is the angle in radians: α = b/r. A full turn has
  arc 2πr, so 360° = 2π; 180° = π; 1 rad = 180°/π ≈ 57.30°. Conversion: α_rad = α_deg · π/180 and
  α_deg = α_rad · 180/π. Radian is a ratio of two lengths, so it has no unit in calculation ("rad" is a
  reminder only).
  - **Arc length and sector.** b = r·α (α in rad); in degrees b = α/360° · 2πr. Sector area A = ½·r²·α.
    r = 6 cm, α = 2π/3 (120°): b = 4π ≈ 12.57 cm.
  - **Special angles** (Spezielle Winkel) as multiples of π:

    | deg | 0 | 30 | 45 | 60 | 90 | 120 | 135 | 150 | 180 | 270 | 360 |
    |---|---|---|---|---|---|---|---|---|---|---|---|
    | rad | 0 | π/6 | π/4 | π/3 | π/2 | 2π/3 | 3π/4 | 5π/6 | π | 3π/2 | 2π |

    Values of the first quadrant: sin = 0, 1/2, √2/2, √3/2, 1 for 0°, 30°, 45°, 60°, 90°; cos in
    reverse order.
- **Sine and cosine as functions.** For any real x (in rad) the point P(x) = (cos x | sin x) on the unit
  circle is reached by an arc of length x from (1|0), counted counter-clockwise (negative x clockwise).
  So sin and cos are defined for all x, with range [−1; 1] and period 2π (sin(x + 2π) = sin x).
  sin is odd (sin(−x) = −sin x, point symmetry at the origin), cos is even (cos(−x) = cos x, mirror
  symmetry at the y-axis); cos x = sin(x + π/2): the cosine graph is the sine graph shifted π/2 to the left.
  Zeros of sin: kπ; of cos: π/2 + kπ. tan x = sin x / cos x has period π, no value where cos x = 0.
- **The general form (`fn.trig.graph`).** f(x) = a·sin(b(x − c)) + d with a ≠ 0, b > 0 (from fn.transform):
  - **amplitude** (Amplitude) |a|: stretch in y; a < 0 mirrors at the midline.
  - **period** (Periode) p = 2π/b, so b = 2π/p; b is the number of periods in 2π.
  - **phase shift** (Phasenverschiebung) c: shift to the right by c (to the left if c < 0). In the
    factored form b(x − c) the shift is c; in sin(bx − φ) it is φ/b, not φ.
  - **vertical shift** d: the midline (Mittellinie) is y = d; maximum d + |a|, minimum d − |a|.
  - Reading from values: a = (max − min)/2, d = (max + min)/2, p = distance between two maxima (or
    twice the distance from a maximum to the next minimum), c = x of a point where the curve rises
    through the midline. Example: max 5, min −1 → a = 3, d = 2.
  - Cosine is the same with a different c: a·cos(b(x − c)) + d = a·sin(b(x − c + π/(2b))) + d.
- **Equations (`fn.trig.equation`).** sin x = c has solutions only for −1 ≤ c ≤ 1. Let x₀ = arcsin c (the
  calculator value, in [−π/2; π/2]). In [0, 2π) the solutions are:
  - sin x = c: x₁ = x₀ and x₂ = π − x₀ (mirror at x = π/2); for c < 0 add 2π to get values in [0, 2π):
    sin x = −1/2 → x₀ = −π/6, so 7π/6 and 11π/6. c = ±1: one solution (π/2, 3π/2). c = 0: 0 and π.
  - cos x = c: x₁ = arccos c in [0; π] and x₂ = 2π − x₁ (mirror at x = π). cos x = −1/2: 2π/3, 4π/3.
    c = 1: one solution (0); c = −1: one (π); c = 0: π/2 and 3π/2.
  - tan x = c: any real c; x₁ = arctan c (mod π) and x₂ = x₁ + π. tan x = 1: π/4 and 5π/4.
  - **General solution:** add 2πk (sin, cos) or πk (tan). In [0°, 360°) the same with 180° and 360°.
  - **Simple forms** such as 2 sin x − 1 = 0: first isolate sin x = 1/2, then x = π/6 or 5π/6. For
    sin(2x) = c: first solve 2x in [0, 4π), then halve: sin 2x = 1/2 → 2x ∈ {π/6, 5π/6, 13π/6, 17π/6},
    x ∈ {π/12, 5π/12, 13π/12, 17π/12} (four solutions in [0, 2π)). This is "simple" only as an extension.
  - Number of solutions in [0, 2π): sin x = c and cos x = c: 2 for |c| < 1, 1 for |c| = 1, 0 for |c| > 1;
    tan x = c: always 2.

## 2. Place in the curriculum

- **RLP 2024 Grundlagenfach:** Teilgebiet 2.1 Funktionen names "simple trigonometric functions" as a
  basic competence (BfKA); 1.3 Gleichungen names simple trigonometric equations (BfKA); 3.2
  Trigonometrie covers ratios and relations. Radians themselves are not named in the text we read
  *(check: where schools place the Bogenmass, often with the functions)*.
- **Before:** `trig.unit-circle` (10.7) for sin, cos on the circle and the special values;
  `geo.circle.circumference` for the arc; `fn.transform` (10.6) for shifting and stretching.
- **After:** `calc.diff.functions` (derivatives of sin and cos need radians), integrals of sin and cos,
  oscillations in physics, complex numbers (Euler's formula), Fourier series (university).
- **Skills, years, tiers** (as in curriculum.ts):

  | Skill | Year | Tier | Kind | Prerequisites |
  |---|---|---|---|---|
  | `fn.trig.radian` | 11.0 | basic | procedure | `trig.unit-circle`, `geo.circle.circumference` |
  | `fn.trig.graph` | 11.2 | basic | concept | `fn.trig.radian`, `fn.transform` |
  | `fn.trig.equation` | 11.4 | basic | procedure | `fn.trig.graph` |

  Basic for all three; the equations with an inner factor (sin 2x = c) and phase shifts that are not
  multiples of π/6 are extended within the skill. Open points in section 10.

## 3. How understanding develops

`fn.trig.radian`: (1) the idea: a full turn is 2π, a half-turn π; (2) convert the special angles in both
directions as multiples of π; (3) convert any angle with a calculator (rounded, e.g. 50° → 0.8727);
(4) arc length b = r·α with α in rad, and in degrees; (5) choose between degree and radian for a given
formula (choice).

`fn.trig.graph`: (1) sin and cos at special values, period 2π, range [−1; 1] (table values, e.g. sin(π/2)
= 1); (2) amplitude and vertical shift from a term, and max/min; (3) period from b, b from period;
(4) phase shift in factored form; (5) read a, b, c, d from given maxima, minima and points; (6)
unfactored form sin(bx − φ) (extended).

`fn.trig.equation`: (1) sin x = c for the special values, one solution from the calculator; (2) both
solutions in [0, 2π) with the mirror rule; (3) count the solutions, or choose the right solution set;
(4) equations like 2 sin x − 1 = 0, 2 cos x + √3 = 0; (5) tan x = c; (6) degrees in [0°, 360°); (7)
inner factor (extended).

The conceptual step: x is an arc length and not an angle in degrees. Many students do not "see" that
sin x is the same function whether x is called an angle or a time.

## 4. Models and representations

| Model | Scene | Shows well | Breaks down |
|---|---|---|---|
| Unit circle, arc rolled out | unit-circle scene *(check the scene catalog name)* | Radian as arc length; π = half circle; the 2π-periodicity | Negative x and x > 2π need extra care |
| Table of special values | value table (prompt) | sin, cos of x in π/6 steps; symmetries | Hides the shape |
| Wave from a rotating point (Ferris wheel) | none | Amplitude = radius, period = one turn, d = axle height, c = start position | Hard to relate to sin(b(x − c)) at first |
| Graph of a·sin(b(x − c)) + d | function plot: not available here | Parameters at a glance | The app cannot show a plot for reading; use value tables and described extremes |
| Mirror at x = π/2 (or π) | unit-circle scene | Two solutions x₀ and π − x₀ | Cosine mirror axis is different |

## 5. Strategies and procedures

- **Conversion:** deg → rad: multiply by π/180, simplify the fraction (60·π/180 = π/3). rad → deg:
  replace π by 180° (3π/4 → 3·180/4 = 135°). Check: π ≈ 3.14 is a bit more than half a turn.
- **Arc length:** use r·α with α in rad; in degrees α/360°·2πr. Choose by what is given.
- **Reading a graph from values:** first a and d from max and min, then p from two x-values, then b = 2π/p,
  then c as the x of an upward midline crossing (or b·c at the first maximum for cosine).
- **Solving sin x = c:** (1) isolate sin x; (2) arcsin c from the unit circle or calculator; (3) second
  solution π − x₀; (4) move into [0, 2π) with +2π; (5) check with a quick sketch of the unit circle.
- **Count first:** if the question is only "how many", argue with the range of the sine (|c| ≤ 1) and the
  circle: two points on the circle share each y (sin) or each x (cos).
- **Calculator mode:** degree and radian must match the problem; check by sin 90 = 1 (degree) or
  sin(π/2) = 1.
- Which first: special angles without calculator, then calculator work. Students should know
  the mirror rule before the general solution with 2πk.

## 6. Typical mistakes

| Tag | Example | Thinking behind it | What helps |
|---|---|---|---|
| `fn.trig.radian.factor-inverted` | 60° → 60·180/π ≈ 3437.75 | Converts with the wrong factor | 60° is a bit more than 1 rad; 3437 is absurd |
| `fn.trig.radian.pi-is-full-turn` | 90° → π/4 | Takes 360° = π | Half turn is π: 180° = π |
| `fn.trig.radian.arc-degrees` | r = 5, α = 60° → b = 300 | Uses the degree number in b = r·α | α must be 60·π/180 = π/3, b ≈ 5.24 |
| `fn.trig.radian.arc-no-two` | r = 6, α = 120°: b = 120/360·π·6 = 6π/3 ≈ 6.28 | Forgets the 2 in 2πr | 2πr is the full circle |
| `fn.trig.graph.period-is-b` | y = sin(2x): period 2 | Reads b as the period | Larger b means faster: 2π/2 = π |
| `fn.trig.graph.shift-unfactored` | y = sin(2x − π): shift π | Reads φ as the shift | Factor out: sin(2(x − π/2)): shift π/2 |
| `fn.trig.graph.shift-sign` | y = sin(x − π/3): shift to the left by π/3 | Reads the sign from the term | Which x makes the bracket 0? |
| `fn.trig.graph.amplitude-sign` | y = −3 sin x: amplitude −3 | Takes a as amplitude | Amplitude is a distance |
| `fn.trig.graph.max-without-d` | y = 2 sin x + 3: maximum 2 | Ignores the vertical shift | Midline 3, maximum 3 + 2 |
| `fn.trig.graph.period-from-half` | Max at x = 1 and min at x = 4 (period 6 time units): says 3 | Takes the max-min distance for a period | That is half a period |
| `fn.trig.equation.one-solution` | sin x = 1/2: "1 solution", or the smaller only, π/6, for "how many" gives 1 | Calculator gives one value | Two points on the circle |
| `fn.trig.equation.negative-start` | smallest positive solution of sin x = −1/2: −π/6 | Calculator value taken as is | Positive, in [0, 2π): 7π/6 |
| `fn.trig.equation.cos-sign-lost` | cos x = −1/2: smallest solution π/3 | Drops the minus sign | Cosine is negative in quadrants II and III: 2π/3 |
| `fn.trig.equation.isolate-wrong` | 2 sin x − 1 = 0 → sin x = 2 (or 0 solutions) | Moves terms without dividing | 2 sin x = 1, sin x = 1/2 |
| `fn.trig.equation.tan-count` | tan x = 1: two solutions in [0, 2π) counted as 1, or as 4 | Mixes the period π with 2π | Period π: x and x + π |

Rules for `bugs` (compute the exact wrong answer; drop a bug equal to the correct answer or an earlier
bug):
- `factor-inverted`: deg → rad gives α·180/π (rad → deg: α·π/180); as a decimal to 2 dp. Only for
  calculator conversions, since a term answer with π cannot be compared as a wrong "value" of the other kind.
- `pi-is-full-turn`: deg → rad gives α·π/360 (term). Special angles only.
- `arc-degrees`: b = r·α_deg (a number). `arc-no-two`: b = α_deg/360·π·r.
- `period-is-b`: for f = a·sin(b(x − c)) + d, "period" → b. For b = 2π/p given in time units, the
  question asks p; the bug is 2π/p taken as p: answer 2π/p.
- `shift-unfactored`: for sin(bx − φ) → φ (correct φ/b); only when b ≠ 1.
- `shift-sign`: for sin(b(x − c)), c ≠ 0 → −c.
- `amplitude-sign`: for a < 0 → a.
- `max-without-d`: maximum → |a|; the correct d + |a|; for d = 0 the bug is dropped.
- `period-from-half`: p → distance max to min (p/2).
- `one-solution`: count → 1 (for |c| < 1; for sin x = 0 and cos x = 0 too).
- `negative-start`: smallest positive of sin x = c with c < 0 → arcsin c (negative); degrees likewise
  (e.g. −30°).
- `cos-sign-lost`: cos x = c, c < 0 → arccos |c|.
- `isolate-wrong`: for k sin x + m = 0 → solve sin x = k (or sin x = −m/k wrongly) → smallest positive
  arcsin of that value, or 0 solutions when |k| > 1 (count question).
- `tan-count`: count for tan x = c in [0, 2π) → 1 (or 4).

## 7. Good problems

Limits of the app: no set or interval answer, no plot to read. So: the **smallest positive solution**,
**the number of solutions**, or **a choice of solution sets** replace "give all solutions"; a classic "sketch
and read off the graph" problem is replaced by a value table, the stated maxima and minima, or a term in
words. A graph is only described (extremes, points), never shown *(a plot scene would extend L3-L5)*.

**`fn.trig.radian`**
| L | Family | Example | Ranges | Answer |
|---|---|---|---|---|
| 1 | special angle, deg → rad | 60° in radians → π/3 | 30, 45, 60, 90, 120, 135, 150, 180, 270, 360 | term (with pi) |
| 2 | special angle, rad → deg | 5π/6 in degrees → 150 | same set | number |
| 3 | any angle, calculator | 50° → 0.8727 rad; 2.5 rad → 143.24° | α 5°-355°, 1-6 rad | number (tolerance, 4 dp) |
| 4 | arc length | r = 6 cm, α = 2π/3 → 12.57 cm; r = 5, α = 72° | r 2-20, α special or whole degrees | number (tolerance, 2 dp) |
| 5 | which is right? | "sin 30 on a calculator in rad mode?"; choose the matching mode / the equal angle | 3-4 options | choice |

**`fn.trig.graph`**
| L | Family | Example | Ranges | Answer |
|---|---|---|---|---|
| 1 | values and range | sin(π/2), cos(π), range of sin | special angles | number or choice |
| 2 | amplitude, max, min, midline | f(x) = 3 sin x + 2: maximum 5 | a 1-5, d −3-3 | number |
| 3 | period and b | f(x) = sin(2x): period π; period 6 s → b = π/3 | b 1-6 or p 1-12 | term or number |
| 4 | phase shift | f(x) = 2 sin(x − π/3) + 1: shift right by π/3 | c multiples of π/6 or whole numbers | term or number |
| 5 | read the parameters from values | "max 5 at x = 1, min −1 at x = 4": a = 3, d = 2, p = 6 | a 1-5, d −3-3, p 2-12 | compound (a, d, p) exact; or 1 number |
| 6 | match the description (extended) | which term fits: max 4 at x = 0, period 8? | 4 terms, wrong ones by section 6 bugs | choice |

For reading values, the shift c is best a whole number with b = 2π/p so that every answer is an exact
number (a compound (a, p, c) cannot hold π); phase shifts as multiples of π go in a term answer.

**`fn.trig.equation`**
| L | Family | Example | Ranges | Answer |
|---|---|---|---|---|
| 1 | smallest positive solution, special value | sin x = 1/2 → π/6; cos x = √3/2 → π/6 | c from the table of section 1 | term |
| 2 | smallest positive, c < 0 | sin x = −1/2 → 7π/6 | c negative | term |
| 3 | number of solutions in [0, 2π) | sin x = 0.3 → 2; cos x = 1 → 1; sin x = 1.2 → 0; tan x = 5 → 2 | c −1.5-1.5 | number |
| 4 | simple form | 2 sin x − 1 = 0 → π/6; 2 cos x + √3 = 0 → 5π/6 | k, m so that the value is special | term |
| 5 | degrees | smallest positive solution of sin x = −0.5 in degrees → 210 | [0°, 360°) | number |
| 6 | choose the solution set (extended) | sin x = 1/2: {π/6, 5π/6} vs {π/6, 7π/6} vs {π/6} vs … | 4 options, wrong ones by bug rules | choice |

- **Satisfying results:** special angles with exact values in π; periods of whole numbers (6 s, 12 h);
  max/min with integers.
- **Avoid:** c with a calculator value and a "smallest positive" term answer (π not exact; ask decimals
  with tolerance instead); sin(bx) = c in the first levels; b so large that the period is lost in the
  rounding; d = 0 for the `max-without-d` bug; a = 1 for `amplitude-sign`.
- **Surface forms:** bare term, table of values, word problem, choice. Describe a graph in words
  (not a picture) as long as there is no plot scene.
- **Contexts:** Ferris wheel (Riesenrad), pendulum clock, tides, daylight duration over a year, AC
  voltage (Wechselstrom), sound pitch (Ton), a spring.

## 8. Ways to explain it

**A. Rolling the circle out.** "A radian measures an angle by the arc on the unit circle. A half circle has
arc π, a full circle 2π. So 180° = π, 90° = π/2, and every angle in radians is a fraction of a half-turn."

**B. A point on a wheel.** "A wheel with radius 3 m, axle 4 m high, makes one turn in 6 minutes. The height
of a seat is a sine wave: radius = amplitude 3, axle height = d = 4, one turn = period 6. Where you start
tells you the shift."

**C. Mirror in the circle.** "sin x = 1/2 asks for the points on the unit circle that are 1/2 high. There
are two, mirrored at the vertical axis: x and π − x. Each equation sin x = c has two solutions in a full
turn if |c| < 1."

## 9. Vocabulary

| EN | DE | FR | IT | RM *(check all)* |
|---|---|---|---|---|
| radian | Bogenmass | radian | radiante | radiant |
| degree | Grad, Gradmass | degré | grado | grad |
| arc length | Bogenlänge | longueur d'arc | lunghezza dell'arco | lunghezza da l'arc |
| sector | Kreissektor | secteur circulaire | settore circolare | sectur da tscherchel |
| sine / cosine / tangent | Sinus / Kosinus / Tangens | sinus / cosinus / tangente | seno / coseno / tangente | sinus / cosinus / tangenta |
| amplitude | Amplitude | amplitude | ampiezza | amplituda |
| period | Periode | période | periodo | perioda |
| phase shift | Phasenverschiebung | déphasage | sfasamento | spustament da fasa |
| midline | Mittellinie | axe médian | asse mediano | lingia mesauna |
| periodic | periodisch | périodique | periodico | periodic |
| solution set | Lösungsmenge | ensemble des solutions | insieme delle soluzioni | quantitad da schliaziun |
| trigonometric equation | trigonometrische Gleichung | équation trigonométrique | equazione goniometrica | equaziun trigonometrica |

*(check: "Kosinus" is standard in Swiss Gymnasium texts; some say "Cosinus"; Italian-speaking Switzerland
says "goniometrico" for functions and equations.)*

## 10. Open questions and sources

- **Years:** `fn.trig.radian` at 11.0 follows the unit circle (10.7) and comes before the functions. Some
  schools introduce the Bogenmass in year 10 with the unit circle; then 10.8 would fit better *(check)*.
- **Prerequisites:** `fn.trig.equation` lists only `fn.trig.graph`. It also needs `trig.unit-circle` for the
  special values and `alg.eq.linear` (or the pack's linear-equation skill) for isolating sin x; suggest
  adding `trig.unit-circle` *(orchestrator decides; ids not verified)*.
- **Tier:** the RLP names simple trigonometric functions and equations as basic. The factored shift form
  b(x − c) and the equation sin 2x = c are extended in this note *(check what the teachers count as
  basic)*.
- **Answer limits:** phase shift with π cannot be a compound answer; period of the function is a term
  (2π/b) where b is a whole number. No plot scene, so reading a graph is replaced by values. Whether a
  plot scene may be built for the pack is open.
- **tan graph** is not a skill here; tan x = c is in `fn.trig.equation` only. Whether the graph of tan
  belongs in the topic is open *(check)*.
- **Degree equations** in [0°, 360°) belong with `trig.unit-circle` in some plans (year 10); here they are the
  last level of `fn.trig.equation`.
- Swiss teaching practice marked *(check)* in the text above is from general knowledge, not a source.
- Sources: docs/curriculum-notes.md section 7, packs/math-ch-sek2/src/curriculum.ts, the fn-exp-log note
  for format. Standard mathematics from general knowledge. Not reviewed by a teacher.
- **Build (fn.trig content, 2026-12-06).** Decisions applied: `fn.trig.equation` also requires
  `trig.unit-circle` and `eq.linear`; radians stay at 11.0; the factored shift form and sin(2x) = c are
  the top levels of their skills, basic tier (no level is `extended`); the tan graph is not a skill,
  only a choice item (period of tan) in level 1 of `fn.trig.graph`. Deviations from sections 4 and 7:
  `fn.trig.radian` level 1-2 use all multiples of 15° (π/12 steps), not only the table, for a larger
  pool; level 5 mixes "which angle is equal" with "which calculator mode shows this value" (three
  options, no bug tag). `fn.trig.graph`: the note's level 6 "match the description" choice is left
  out; the unfactored form sin(bx − φ) (note: extended) is part of the basic top level together with
  a·sin(b(x − c)) + d, so that `shift-unfactored` is exercised; inner factors b = 2, 3, 4 with |c|
  below half a period; level 5 reads a, d, p (compound) from a high and the next low point, also as a
  Ferris wheel. `fn.trig.equation`: levels 1-2 also ask for the largest solution in [0, 2π) (bug
  `one-solution` = the smaller one); the solution-set choice sits in level 3 next to the count; tan x = c
  and degrees share level 5; level 6 asks the smallest or largest solution of sin(2x) = c or
  cos(2x) = c, or their number. Bug rules extended: `max-without-d` also for the minimum (−|a|),
  `amplitude-sign` also for max/min with a < 0 (d + a, d − a), `period-is-b` also for "b from p" (answer p),
  `negative-start` also for tan x = c, `pi-is-full-turn` also for rad → deg (2·α). `isolate-wrong`
  uses the sign error only (fn x = −c), since a term answer cannot carry "0 solutions". There is no tag
  for forgetting to halve in sin(2x) = c, so that mistake gets no feedback (a tag would help).
  Not expressible: no function-plot scene (graphs are described by values); `π·t` is written
  π/3 · t because core's LaTeX writes `\pit` for a product π·t (core bug).

## 11. Where it is used

| Years | Who | Situation | Numbers | Source |
|---|---|---|---|---|
| 11 | Everyday: Ferris wheel | A gondola on a wheel of radius 3 m and axle 4 m turns once in 6 minutes: height over time | 4 + 3 sin(π/3·t), max 7 m | common knowledge |
| 11 | Everyday: tides, daylight | Day length in Zurich over a year rises and falls like a sine wave | period 365 d, extremes about 8 h 00 and 16 h 20 *(check)* | MeteoSchweiz / astronomy *(check)* |
| 11 | Elektroniker/in EFZ | Mains voltage: peak 325 V, 50 Hz; when does the voltage first reach 230 V? | 325 sin(100π t) = 230 → t = 1/400 s = 2.5 ms | common knowledge; 230·√2 ≈ 325 |
| 11 | Mechatronikerin EFZ | Arc length of a bend or cam: r = 40 mm, angle 1.2 rad | b = 48 mm | common knowledge |
| 11 | Sound engineer, musician | A pure tone of 440 Hz is a sine wave: period 1/440 s ≈ 2.27 ms | p = 2π/b | common knowledge |
| 11 | Physicist, engineer after ETH/EPFL | Oscillations (pendulum, spring, waves) and their analysis | amplitude, period, phase | step to later physics, not an invented use |
