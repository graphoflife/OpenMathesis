---
topic: geo.trig-right
title: Right-angled triangle trigonometry
title_de: Trigonometrie im rechtwinkligen Dreieck
area: MA.2
years: [10, 10]
lp21: []
skills: [trig.ratios, trig.solve-right, trig.apply]
status: draft
---

## 1. The mathematics

Take a right-angled triangle and one of its acute angles α. Seen from α, the three sides have names:
the hypotenuse (Hypotenuse) opposite the right angle, the opposite side (Gegenkathete) facing α, and the
adjacent side (Ankathete) that forms α together with the hypotenuse. The names depend on the angle: the
Gegenkathete of α is the Ankathete of the other acute angle β.

- **Definitions.** sin α = Gegenkathete / Hypotenuse, cos α = Ankathete / Hypotenuse,
  tan α = Gegenkathete / Ankathete.
- **Why they are well defined.** Two right triangles with the same acute angle α agree in all three
  angles, so they are similar (`geo.similar`): one is an enlargement of the other, and every ratio of
  two sides is the same in both. The ratio depends only on α, not on the size of the triangle.
- **Relations.** sin α = cos(90° − α) (the two acute angles swap Gegen- and Ankathete);
  tan α = sin α / cos α; (sin α)² + (cos α)² = 1 (divide a² + b² = c² by c²). Hence 0 < sin α < 1 and
  0 < cos α < 1 for acute angles; tan α grows from 0 without bound as α nears 90°.
- **Inverse.** From a ratio back to the angle: α = sin⁻¹(q) (arcsin), cos⁻¹, tan⁻¹ on the calculator.
- **Exact values.** Half an equilateral triangle with side 2 has sides 1, √3, 2 and angles 30°, 60°,
  90°; an isosceles right triangle with legs 1 has hypotenuse √2. So sin 30° = cos 60° = 1/2,
  sin 60° = cos 30° = √3/2, sin 45° = cos 45° = √2/2, tan 30° = √3/3, tan 45° = 1, tan 60° = √3.
- **Slope.** A road rising h metres over a horizontal distance d has gradient (Steigung) h/d, given in
  percent on Swiss road signs; its angle of inclination (Steigungswinkel) is α = tan⁻¹(h/d). 100 % is
  45°, not 90°.
- **Angles of elevation and depression** (Höhenwinkel, Tiefenwinkel) are measured from the horizontal.
  The Tiefenwinkel from a summit to a hut equals the Höhenwinkel from the hut to the summit (alternate
  angles at parallel horizontals).
- **Degrees.** Triangle trigonometry in Swiss Gymnasien works in degrees; radians come with the
  trigonometric functions later. The calculator must be in DEG mode.

## 2. Place in the curriculum

- **Before:** Pythagoras (`geo.pyth.apply`, year 9.0), similar figures and ratios (`geo.similar`, 9.0),
  angle sum (`geo.angle.triangle`, 7.0), rounding, solving x · k = m and k / x = m.
- **After:** the unit circle and trigonometry in any triangle (`geo.trig-general`, years 10–11);
  trigonometric functions and equations; vectors (components r · cos φ, r · sin φ); physics (forces on a
  slope, components).
- **School year:** 10, first Gym year: `trig.ratios` 10.1, `trig.solve-right` 10.3, `trig.apply` 10.5.
- **RLP 2024:** Grundlagenfach Mathematik, Lerngebiet 3 Geometrie, Teilgebiet 3.2 Trigonometrie
  (ratios in right triangles, applied problems), marked as a basic competence (BfKA). `lp21: []`.
- **Tier:** all three skills basic. Two-step problems (two angles of elevation) are the top level of
  `trig.apply` *(check whether a teacher calls them extended)*.

## 3. How understanding develops

1. Naming sides from a marked angle: Gegenkathete, Ankathete, Hypotenuse, in any position.
2. Ratios as fractions in triangles with whole sides (triples); seeing that a scaled triangle gives the
   same ratio.
3. Choosing the ratio that links the given and the asked side.
4. Unknown in the numerator (a = c · sin α), then in the denominator (c = a / sin α).
5. Angles from two sides with sin⁻¹, cos⁻¹, tan⁻¹.
6. Solving a whole triangle; exact values at 30°, 45°, 60°.
7. Applications: slope, ladder, elevation and depression, isosceles triangles split in half; then
   two-step problems.

Stages 1–3 belong to `trig.ratios`, 4–6 to `trig.solve-right`, 7 to `trig.apply`.

**Calculator.** The app has no calculator; its Rechenblatt computes exactly but has no sin key
*(check)*. Proposal: `trig.ratios` runs without a calculator (fractions from triples, exact values).
In `trig.solve-right` level 1 the prompt gives the value it needs ("sin 35° ≈ 0.5736"); from level 2
the item says "Taschenrechner erlaubt" and the student uses their own (the Gymnasium norm). Expected
answers are computed from exact values and rounded once: lengths to 2 places, angles to 1 place
(`number` with `places`). A student who rounds a middle step may miss the last digit; the checker should
accept ±1 in the last place *(check: needs a tolerance answer, same open point as Pythagoras)*.

## 4. Models and representations

| Model | Scene | Shows well | Breaks down |
|---|---|---|---|
| Right triangle, angle arc at α, sides labelled | `figure` polygon with `rightAngles`, `angleLabels`, `sideLabels` | Which side is which from α | Students learn positions ("Gegenkathete is the vertical one") unless the triangle is turned |
| Same triangle in two colours: Gegen-/Ankathete for α, then for β | `figure`, two polygons side by side | Names depend on the angle | Two pictures needed |
| Nested similar right triangles with a common angle | `figure`, polygons sharing the corner at α | Why the ratio depends only on α | Needs whole-number corners to look clean |
| Half equilateral triangle 1, √3, 2; half square 1, 1, √2 | `figure` | Exact values | — |
| Slope triangle under a road, 100 m run and h m rise | `figure` (segments, `angle`) or `plane` | Percent vs angle | Real roads are not straight |
| Side view: eye, line of sight, horizontal, tower | `figure` with `segment`, dashed sight line, `angle` | Elevation, depression, eye height | No pictures of objects; labels only |

All figures are drawn to scale from the generated angles. *(check: corners at non-integer coordinates;
the catalog speaks of grid units — without a grid this should be fine.)* No new scene is needed.

## 5. Strategies and procedures

- **Mark first.** Mark the asked quantity, the given angle, then name the three sides from that angle.
- **Pick the ratio.** Which two sides are involved (given and asked)? Opposite + hypotenuse → sin,
  adjacent + hypotenuse → cos, opposite + adjacent → tan. Mnemonic "GAGA-HHAA" is common in German
  schools *(check)*; the app teaches the question "which two sides?" instead.
- **Write the equation, then solve.** sin 35° = x / 12 → x = 12 · sin 35°; sin 35° = 7 / x →
  x = 7 / sin 35°. Writing the ratio first prevents the inverted equation.
- **Angle:** compute the ratio, then the inverse key. Check the result is between 0° and 90°.
- **Whole triangle:** third angle by angle sum, third side by Pythagoras or a second ratio.
- **Checks:** the hypotenuse is the longest side; the larger acute angle faces the longer leg; DEG mode
  (sin 30° must give 0.5).

## 6. Typical mistakes

| Tag | Example | Thinking behind it | What helps |
|---|---|---|---|
| `trig.ratios.sin-cos-swapped` | a = 5, b = 12, c = 13: sin α = 12/13 | Mixes up Gegen- and Ankathete (or reads from β) | Mark the angle, then the side facing it |
| `trig.ratios.tan-inverted` | tan α = 12/5 | Ankathete over Gegenkathete | tan α < 1 for α < 45° |
| `trig.ratios.hyp-in-numerator` | sin α = 13/5 | Ratio upside down | sin and cos are below 1 |
| `trig.ratios.exact-complement` | sin 60° = 1/2 | Takes the value of 90° − α | The half equilateral triangle: 60° faces √3 |
| `trig.ratios.no-squares` | sin α = 3/5 → cos α = 2/5 | sin + cos = 1 instead of the squares | Draw the 3-4-5 triangle |
| `trig.solve-right.radians` | c = 12, α = 35°: a = −5.14 | Calculator in RAD mode | Test sin 30° = 0.5 first |
| `trig.solve-right.sin-cos-swapped` | c = 12, α = 35°, Gegenkathete: 9.83 | Uses cos instead of sin | Name the sides from α |
| `trig.solve-right.inverted-equation` | a = 7, α = 40°, hypotenuse: 4.50 | Multiplies where it should divide | Write sin 40° = 7 / c first; c must exceed 7 |
| `trig.solve-right.ratio-as-angle` | a = 5, c = 8: α = 0.6 | Stops at the ratio, forgets sin⁻¹ | An angle in a triangle is not below 1° |
| `trig.solve-right.complement` | a = 5, c = 8: α = 51.3 | Computes the other acute angle | Which angle is marked? |
| `trig.apply.percent-as-degrees` | 12 % slope: 12° | Reads percent as degrees | 100 % is 45° |
| `trig.apply.percent-sin` | 12 % slope: 6.9° | Uses sin⁻¹: the road length as hypotenuse | The gradient is rise over horizontal run |
| `trig.apply.eye-height-forgotten` | d = 50 m, ε = 32°, eye 1.6 m: 31.24 m | Measures from the ground | Draw the eye above the ground |
| `trig.apply.depression-from-vertical` | 120 m high, δ = 8°: 16.86 m | Puts δ at the foot or against the vertical | The Tiefenwinkel starts at the horizontal |
| `trig.apply.not-doubled` | legs 5, apex 40°: base 1.71 | Computes half the base and stops | The height splits the base in two |
| `trig.apply.half-angle-missed` | legs 5, apex 40°: base 6.43 | Uses the full apex angle in the half triangle | The height also halves the apex angle |

Rules (Gegenkathete a, Ankathete b, hypotenuse c, angle α in degrees; R₂, R₁ round to 2 or 1 places; a
bug whose value equals the answer or an earlier bug is dropped):

- `ratios.sin-cos-swapped`: asked sin → b/c, asked cos → a/c. `tan-inverted`: b/a.
  `hyp-in-numerator`: c/a for sin, c/b for cos. `exact-complement`: value at 90° − α (exact items only,
  dropped at 45°). `no-squares`: given sin = p/q, answer (q − p)/q (and symmetric for cos given).
- `solve-right.radians`: the correct formula with α read as radians, e.g. R₂(c · sin(α rad)); for
  angle items R₁(sin⁻¹(a/c)) in radians, e.g. 0.7. `sin-cos-swapped`: sin ↔ cos in the formula (tan
  items: tan ↔ 1/tan). `inverted-equation`: if the answer is k · f(α), give R₂(k / f(α)); if k / f(α),
  give R₂(k · f(α)). `ratio-as-angle`: the ratio rounded to the asked places. `complement`: 90 − answer.
- `apply.percent-as-degrees`: angle = p, or percent = α. `percent-sin`: R₁(sin⁻¹(p/100)).
  `eye-height-forgotten`: R₂(d · tan ε) without the eye height. `depression-from-vertical`:
  R₂(h · tan δ) instead of R₂(h / tan δ). `not-doubled`: R₂(s · sin(γ/2)). `half-angle-missed`:
  R₂(2s · sin γ), only for γ < 90°.

## 7. Good problems

Answers are `number` unless named; lengths with `places: 2` and the unit beside the box, angles with
`places: 1` and "°". Figures as in section 4, a "?" on the asked side or angle.

- `trig.ratios`: (1) `choice` "Which side is the Gegenkathete of α?" (letters), then Ankathete, then
  for β; (2) `fraction` sin/cos/tan of α from a triple (3-4-5, 5-12-13, 8-15-17, 7-24-25, 20-21-29,
  scaled ×2–×5), α at the usual corner; (3) the same for β, the triangle turned, letters r, s, t;
  (4) `choice` "The ratio x/h is … of α" (sin, cos, tan, none); (5) exact values as `expression`
  (sin 60° = sqrt(3)/2, tan 30° = sqrt(3)/3) or `choice` from the five values; (6) given sin α = 3/5
  or 5/13 (acute), cos α and tan α as `fraction`.
- `trig.solve-right`: (1) unknown in the numerator, the ratio value given in the prompt: c 5–30 (one
  decimal), α integer 20°–70°; (2) the same with own calculator, all three ratios; (3) unknown in the
  denominator (hypotenuse from a leg, a leg from the other leg with tan); (4) angle from two sides
  (sides 2–40, one decimal, ratio not a "nice" value); (5) `compound`: the two missing sides and the
  missing angle; (6) exact: α ∈ {30°, 45°, 60°}, whole c 2–20, answer `expression` (6 · sin 60° =
  3*sqrt(3)).
- `trig.apply`: (1) slope: percent → angle (4 %–30 %) and angle → percent (2°–20°); (2) ladder or ramp:
  length 3–12 m, angle 60°–80°, height or foot distance; (3) Höhenwinkel: distance 20–200 m, angle
  10°–60°, height of a tower or tree, from level 4 plus eye height 1.5–1.8 m; (4) Tiefenwinkel from a
  summit, a bridge or a plane: height 50–2000 m, angle 3°–30°, horizontal distance; (5) isosceles
  triangle split by the height: legs and apex angle → base, roof pitch → rafter, chord of a circle;
  (6) two steps: two Höhenwinkel 25°–55° measured 20–100 m apart → height *(check: tier)*.
- **Satisfying results:** sides of triples in `trig.ratios`; rounded results in 1–1000 m in context.
- **Avoid:** α always at the bottom left; the right angle always at the bottom right; angles near 0°
  or 90° (calculator noise); 45° in sin/cos swap items (the bug is invisible); heights of real named
  mountains with invented numbers.
- **Contexts:** Swiss road signs (Pass roads, percent), a Standseilbahn, a wheelchair ramp, the
  Feuerwehr ladder, a roof rafter, measuring a tree with a Höhenwinkel, the view from a summit to a
  lake, a paraglider's glide angle.

## 8. Ways to explain it

**A. Similar triangles.** "Draw three right triangles with the same 35° angle, small, medium, large.
Measure Gegenkathete and Hypotenuse in each and divide: always about 0.57. That number belongs to the
angle; the calculator stores it as sin 35°."

**B. The unit triangle.** "Make the hypotenuse 1. Then the Gegenkathete is exactly sin α and the
Ankathete cos α. A triangle with hypotenuse 12 is that triangle enlarged 12 times: Gegenkathete
12 · sin α." (This leads straight to the unit circle.)

**C. Recipe.** "Mark the angle. Name the three sides from it. Which two sides do you have and want? Pick
sin, cos or tan, write the equation with the fraction, solve for x. Check: the hypotenuse is longest."

## 9. Vocabulary

| EN | DE | FR | IT | RM *(check all)* |
|---|---|---|---|---|
| hypotenuse | Hypotenuse | hypoténuse | ipotenusa | ipotenusa |
| opposite side | Gegenkathete | côté opposé | cateto opposto | catheta opposta |
| adjacent side | Ankathete | côté adjacent | cateto adiacente | catheta adiacenta |
| sine / cosine / tangent | Sinus / Kosinus / Tangens | sinus / cosinus / tangente | seno / coseno / tangente | sinus / cosinus / tangens |
| inverse sine | Arkussinus, sin⁻¹ | arc sinus | arcoseno | arcsinus |
| angle of elevation | Höhenwinkel, Erhebungswinkel | angle d’élévation | angolo di elevazione | angul d’elevaziun |
| angle of depression | Tiefenwinkel | angle de dépression | angolo di depressione | angul da depressiun |
| gradient (percent) | Steigung | pente | pendenza | pendenza |
| angle of inclination | Steigungswinkel, Neigungswinkel | angle d’inclinaison | angolo di inclinazione | angul d’inclinaziun |
| degree mode | Gradmass (DEG) | mode degrés | modalità gradi | modus da grads |

## 10. Open questions and sources

- Calculator: own calculator from `trig.solve-right` level 2, or ratio values in every prompt? Needs a
  decision in PLAN.md's log *(check)*. A sin key in the Rechenblatt would break the "exact arithmetic"
  idea.
- Tolerance of ±1 in the last place for rounded answers *(check whether the checker supports it)*.
- Rounded bug values match only if the student rounds the same way; same limit as in Pythagoras.
- The FR/IT terms for Gegen-/Ankathete vary by region (côté opposé / cathète opposée) *(check)*.
- Whether 30°/45°/60° exact values are taught here or only with the unit circle *(check)*; the note
  places them here because the special triangles are right triangles.
- RLP 2024 Teilgebiet 3.2, read via curriculum-notes section 7. Not yet reviewed by a teacher.

## 11. Where it is used

| Years | Who | Situation | Numbers | Source |
|---|---|---|---|---|
| 10 | Everyday: a cyclist planning a pass ride | What angle is a 9 % stretch of road? | tan⁻¹(0.09) ≈ 5.1° | common knowledge |
| 10 | Everyday: a family at a ski resort | How steep is a slope that drops 300 m over 900 m of map distance? | tan⁻¹(1/3) ≈ 18.4°, 33 % | common knowledge |
| 10 | Trade: Zimmermann EFZ or Zimmerin EFZ | Rafter length for a roof with 35° pitch over a 4.5 m half-span | 4.5 / cos 35° ≈ 5.49 m | common knowledge |
| 10 | Trade: Forstwartin EFZ or Forstwart EFZ | Height of a tree from 25 m away at a Höhenwinkel of 40°, eye 1.7 m | 25 · tan 40° + 1.7 ≈ 22.7 m | common knowledge |
| 10 | Trade: Geomatikerin EFZ or Geomatiker EFZ | Horizontal distance from a slope distance of 120 m at 12° inclination | 120 · cos 12° ≈ 117.4 m | common knowledge |
| 10 | Profession: architect (ETH or FH) | Maximum slope of a wheelchair ramp, 6 % *(check SIA 500)*, as an angle | ≈ 3.4° | SIA 500 *(check)* |
