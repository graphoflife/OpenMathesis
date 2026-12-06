---
topic: geo.trig-general
title: Trigonometry in any triangle
title_de: Trigonometrie im allgemeinen Dreieck
area: MA.2
years: [10, 11]
lp21: []
skills: [trig.unit-circle, trig.sine-rule, trig.cosine-rule, trig.area]
status: draft
---

## 1. The mathematics

Triangle ABC with sides a, b, c opposite the angles α, β, γ (a faces α at A, and so on).

- **Unit circle (Einheitskreis).** Circle of radius 1 around the origin. Turn a radius from the
  positive x-axis counter-clockwise by φ; its end point is P(cos φ | sin φ). For 0° < φ < 90° this is
  the right-triangle definition with hypotenuse 1; for all other φ it is the definition.
  tan φ = sin φ / cos φ is the slope of the radius (undefined at 90°, 270°).
- **Signs by quadrant.** I: sin +, cos +; II (90°–180°): sin +, cos −; III: both −; IV: sin −, cos +.
- **Symmetries.** Mirror in the y-axis: sin(180° − φ) = sin φ, cos(180° − φ) = −cos φ. Mirror in the
  x-axis: sin(360° − φ) = −sin φ, cos(360° − φ) = cos φ. Half turn: both change sign at 180° + φ.
  Always (sin φ)² + (cos φ)² = 1 (Pythagoras in the circle).
- **Exact values** at 0°, 30°, 45°, 60°, 90° (0, 1/2, √2/2, √3/2, 1 for sin, reversed for cos) and
  their mirror images 120°, 135°, 150°, 180°, 210°, … 330°.
- **Inside a triangle** angles lie between 0° and 180°: sin is always positive, cos is positive for
  acute and negative for obtuse angles. Two angles share each sine value (φ and 180° − φ), but each
  cosine value belongs to one angle. This is why sin⁻¹ can mislead and cos⁻¹ cannot.
- **Sine rule (Sinussatz).** a / sin α = b / sin β = c / sin γ. Why: the height from C has length
  h = b · sin α (in the right triangle on side b) and h = a · sin β (on side a); so
  b · sin α = a · sin β. With an obtuse angle the height lies outside and sin(180° − α) = sin α keeps the
  argument. (The common value is the diameter 2r of the circumcircle; extended.)
- **Cosine rule (Kosinussatz).** c² = a² + b² − 2ab · cos γ. Why: the height from B splits b into
  a · cos γ and b − a · cos γ; Pythagoras in both parts and eliminating the height gives the rule. At
  γ = 90° it is Pythagoras; an obtuse γ makes −2ab · cos γ positive, so c is longer than with a right
  angle. Solved for the angle: cos γ = (a² + b² − c²) / (2ab).
- **Area.** A = ½ · a · b · sin γ: base a, height b · sin γ. Parallelogram: a · b · sin γ.
- **Which rule.** Three sides (SSS) or two sides and the angle between them (SWS): cosine rule. A side
  and two angles (WSW, SWW): angle sum, then sine rule. Two sides and an angle not between them (SsW):
  sine rule, and if the angle faces the shorter of the two sides, the ambiguous case:
- **Ambiguous case (zweideutiger Fall).** Given a, b and α (α facing a): sin β = b · sin α / a.
  If this exceeds 1, no triangle; if it equals 1, one (β = 90°). Otherwise β₁ = sin⁻¹(…) is acute and
  β₂ = 180° − β₁ is obtuse; β₂ gives a triangle exactly when α + β₂ < 180°, which for acute α means
  a < b. So: a ≥ b gives one triangle, a < b gives two, one or none.

## 2. Place in the curriculum

- **Before:** `trig.ratios` and `trig.solve-right` (10.1–10.3), four quadrants (`geo.coord.read4`, 7.1),
  Pythagoras (`geo.pyth.apply`, 9.0), triangle area (`geo.triangle.area`, 6.6), congruence cases
  SSS, SWS, WSW, SsW from construction in years 7–8 *(check the skill id)*.
- **After:** trigonometric functions and equations (radians), polar coordinates, vectors (scalar
  product: the cosine rule again), physics (adding forces), surveying.
- **School year:** `trig.unit-circle` 10.7, `trig.sine-rule` 10.8, `trig.cosine-rule` 11.0,
  `trig.area` 11.1.
- **RLP 2024:** Grundlagenfach, Lerngebiet 3 Geometrie, Teilgebiet 3.2 Trigonometrie (general triangles,
  applied problems), BfKA. The unit circle also serves 2.1 (simple trigonometric functions).
- **Tier:** all basic; the ambiguous case with "how many triangles?" and the circumradius are the top
  levels *(check)*.

## 3. How understanding develops

1. The unit circle: a point at angle φ has coordinates (cos φ | sin φ); signs by quadrant.
2. Mirror images: sin 150° = sin 30°, cos 150° = −cos 30°; both angles to a given sine.
3. Sine rule with two angles and a side; then with an obtuse angle given.
4. Sine rule for an angle (SsW), unique case; then the ambiguous case.
5. Cosine rule for a side, acute then obtuse angle; for an angle from three sides.
6. Choosing the rule; solving a whole triangle in two steps.
7. Area with sine; area backwards (two angles); area of regular polygons.

Stages 1–2 belong to `trig.unit-circle`, 3–4 to `trig.sine-rule`, 5–6 to `trig.cosine-rule`, 7 to
`trig.area`. Calculator, rounding (lengths 2 places, angles 1 place) and tolerance as in the
`geo.trig-right` note *(check)*; exact items need none.

## 4. Models and representations

| Model | Scene | Shows well | Breaks down |
|---|---|---|---|
| Unit circle with radius, P, dashed drops to the axes labelled cos φ, sin φ | `figure` (no grid): `circle` r = 10 labelled "1", two `segment`s as axes, `angle` φ, `point` P | Coordinates as cos and sin; signs | No axis ticks or numbers *(new scene need, optional: `circle` and `angle` items in `plane`, or a `unit-circle` scene)* |
| Two radii mirrored in the y-axis (φ and 180° − φ) | same, two points | Equal sines, opposite cosines | — |
| General triangle with a, b, c, α, β, γ, "?" | `figure` polygon, `sideLabels`, `angleLabels` | The givens and the asked part | Students read lengths off the picture |
| Triangle with the height dropped, dashed | `figure` polygon + dashed `segment` + `rightAngles` | Proofs of both rules, the area formula | Height outside for obtuse angles |
| Ambiguous case: side b, angle α, a circle of radius a around C cutting the ray twice | `figure`: polygon, `circle`, two `point`s B₁, B₂ | Why two triangles exist | Only for the explanation; items must not draw the answer |

Figures are to scale *(check non-integer corners)*. In ambiguous items the figure shows which triangle
is meant (β obtuse or acute) and the prompt says it too; the "how many?" items show no figure.

## 5. Strategies and procedures

- **Sort the givens** into SSS, SWS, WSW/SWW, SsW. That decides the rule.
- **Sine rule:** use a pair "side and its opposite angle" that is completely known. Unknown side:
  a = b · sin α / sin β. Unknown angle: sin β = b · sin α / a, then decide acute or obtuse.
- **Cosine rule:** the side on the left faces the angle on the right. For an angle, solve for cos γ
  first; the sign of cos γ tells acute or obtuse.
- **Whole triangle:** after the cosine rule, find the next angle with the cosine rule again (or with the
  sine rule for the smaller angle, which is surely acute), then angle sum.
- **Checks:** the largest side faces the largest angle; angles add to 180°; DEG mode.

## 6. Typical mistakes

| Tag | Example | Thinking behind it | What helps |
|---|---|---|---|
| `trig.unit-circle.sin-cos-swapped` | φ = 30°: P(1/2 \| √3/2) | x is sin | x goes with cos, "first across" |
| `trig.unit-circle.sign-lost` | cos 135° = √2/2 | Uses the reference angle without the quadrant | Where is P? left of the y-axis |
| `trig.unit-circle.minus-90` | sin 140° = sin 50° | Reference angle φ − 90° | Mirror in the y-axis: 180° − φ |
| `trig.unit-circle.wrong-mirror` | sin φ = 1/2: 30° and 330° | Mirrors in the x-axis | At 330° P lies below: sin is negative |
| `trig.sine-rule.inverted` | α = 50°, β = 70°, c = 9: a = 10.17 | Sides and sines on opposite sides of the fraction | Larger angle, larger side |
| `trig.sine-rule.angles-proportional` | same: a = 7.5 | a : c = α : γ | Sides go with sines, not angles |
| `trig.sine-rule.unpaired` | same: a = 7.34 | Pairs c with β (no γ yet) | Find γ first; a side pairs with its opposite angle |
| `trig.sine-rule.acute-only` | figure with obtuse β: 66.7° | Trusts sin⁻¹ | sin⁻¹ gives the acute angle; check the figure |
| `trig.sine-rule.second-unchecked` | a = 12, b = 10, α = 40°: "2 triangles" | Every sine gives two angles | Test α + β₂ < 180° |
| `trig.sine-rule.always-one` | a = 7, b = 10, α = 40°: "1 triangle" | A triangle is always unique | The circle around C cuts twice |
| `trig.cosine-rule.plus-sign` | a = 8, b = 5, γ = 60°: c = 11.36 | +2ab · cos γ | γ = 60° makes c shorter than Pythagoras |
| `trig.cosine-rule.pythagoras` | same: c = 9.43 | Drops the correction term | Only for γ = 90° |
| `trig.cosine-rule.no-root` | same: c = 49 | Stops at c² | Compare with a and b |
| `trig.cosine-rule.left-to-right` | same: c = 2.12 | (a² + b² − 2ab) · cos γ | Multiply before subtracting |
| `trig.cosine-rule.sign-flipped-angle` | 5, 7, 8: angle facing 7 = 120° | (c² − a² − b²) / (2ab) | 7 is not the largest side, so not obtuse |
| `trig.cosine-rule.wrong-opposite` | 5, 7, 8: angle facing 7 = 38.2° | Puts another side on the left | The left side faces the asked angle |
| `trig.area.no-half` | a = 8, b = 5, γ = 30°: 20 | Parallelogram formula | Half of a·h |
| `trig.area.cos` | same: 17.32 | cos instead of sin | The height is b · sin γ |
| `trig.area.acute-only` | A = 10, a = 8, b = 5: only 30° | sin⁻¹ gives one angle | 150° gives the same height |

Rules (R₂, R₁ round to 2 or 1 places; values from the given data; a bug equal to the answer or an
earlier bug is dropped; a negative or undefined value is dropped):

- `unit-circle.sin-cos-swapped`: (sin φ | cos φ), or the other function's exact value. `sign-lost`:
  |value|. `minus-90`: φ − 90° (items "sin φ = sin x, 0° < x < 90°" with φ in II). `wrong-mirror`:
  second angle 360° − φ₁ for sin items, 180° − φ₁ for cos items.
- `sine-rule.inverted`: a = c · sin γ / sin α. `angles-proportional`: a = c · α / γ. `unpaired`:
  a = c · sin α / sin β (WSW items with c given between α and β). `acute-only`: β₁ instead of
  180° − β₁. `second-unchecked`: "2" whenever sin β < 1 and α is acute. `always-one`: "1".
- `cosine-rule.plus-sign`: R₂(√(a² + b² + 2ab cos γ)); angle items: R₁(cos⁻¹(−q)) where q is the
  correct cosine, i.e. 180° − γ. `pythagoras`: R₂(√(a² + b²)). `no-root`: R₂(a² + b² − 2ab cos γ).
  `left-to-right`: R₂(√((a − b)² · cos γ)), only for acute γ. `sign-flipped-angle`: 180° − γ (shares the
  value with `plus-sign` for angles; keep one). `wrong-opposite`: the angle facing another given side.
- `area.no-half`: a · b · sin γ. `cos`: R₂(½ab cos γ). `acute-only`: only the acute angle in a
  `compound` that asks for both.

## 7. Good problems

Answers `number` (lengths `places: 2`, angles `places: 1`, unit beside the box) unless named.

- `trig.unit-circle`: (1) `choice` signs: "sin 200° is positive / negative / zero", angles multiples of
  10°; (2) exact values as `expression` at multiples of 30° and 45° in 0°–360° (cos 135° =
  -sqrt(2)/2, tan 120° = -sqrt(3)); (3) coordinates of P on the figure as `compound` of two
  `expression`s (point answers may not take roots *(check)*); (4) reference angle: "sin 140° = sin x,
  0° < x < 90°", "cos 250° = −cos x"; (5) both angles 0°–360° (or 0°–180° for triangle use) as
  `compound`: sin φ = 1/2, cos φ = −√2/2, then with calculator sin φ = 0.8 → 53.1°, 126.9°.
- `trig.sine-rule`: (1) WSW: two angles 20°–110° (integer), a side 3–50 (one decimal), a side asked;
  (2) an obtuse given angle 95°–140°; (3) SsW unique (angle facing the longer side), the other angle
  asked; (4) `choice` "How many triangles?" 0 / 1 / 2, with data built for each case in equal shares
  (a ≥ b; a < b with sin β < 1; = 1 rare; > 1); (5) ambiguous with a figure and the prompt "β ist
  stumpf" or "β ist spitz", or a `compound` "β₁ (spitz) = ?, β₂ (stumpf) = ?" when two exist;
  (6) exact: angles 30°, 45°, 60°, 120°, 135°, whole sides, `expression` (b = 6, β = 30°, α = 45°:
  a = 6*sqrt(2)).
- `trig.cosine-rule`: (1) SWS, γ 30°–85°, sides 3–50; (2) SWS, γ 95°–150°; (3) SSS → largest angle,
  sides built so it is acute or obtuse in equal shares; (4) exact SSS with 60° or 120° from whole
  triples (5-7-8 and 3-5-7 and 7-8-13 and 3-7-8, scaled), and SWS with γ = 60°, 120° to a whole side
  (a = 8, b = 5, γ = 60° → 7); (5) `choice` "Which rule first?" (sine rule, cosine rule, angle sum,
  Pythagoras) for given data sets; (6) `compound`: all three angles from SSS.
- `trig.area`: (1) two sides 3–30 and the included angle, acute; (2) obtuse angle; (3) exact at 30° and
  150° (whole result), at 60°/120°/45° (`expression`, 10*sqrt(3)); (4) backwards: area and two sides →
  `compound` acute and obtuse angle; (5) parallelogram a · b · sin α, or SSS → angle → area;
  (6) regular n-gon (n = 5–12) with circumradius 2–20: A = n/2 · r² · sin(360°/n); hexagon r = 4 →
  24*sqrt(3).
- **Avoid:** triangles that do not exist (sides breaking the triangle inequality, angle sums ≥ 180°)
  except in the "how many?" items; angles under 10° or very flat triangles; data where acute and obtuse
  answers round the same; figures that give the answer away in "how many?" items.
- **Contexts:** distance across a lake measured from two points on the shore; two hiking paths leaving
  a hut at an angle; a triangular garden plot; the angle between two ski lifts; a sailing course on a
  lake; a tunnel bored from both sides.

## 8. Ways to explain it

**A. The circle makes it general.** "Put the triangle's angle at the centre of a circle with radius 1.
The point on the circle is (cos φ | sin φ). Now turn further than 90°: the point moves left, cos turns
negative, sin stays positive. That is all we need for obtuse angles."

**B. Cut into right triangles.** "Drop a height. You get two right triangles where sin and Pythagoras
work. The height is b · sin α and also a · sin β: that is the sine rule. Pythagoras on both sides gives
the cosine rule."

**C. Pythagoras with a correction.** "c² = a² + b² is right at 90°. Close the angle and c gets shorter:
subtract 2ab · cos γ. Open it beyond 90° and cos γ is negative: the correction adds."

## 9. Vocabulary

| EN | DE | FR | IT | RM *(check all)* |
|---|---|---|---|---|
| unit circle | Einheitskreis | cercle trigonométrique | circonferenza goniometrica | circul unitar |
| quadrant | Quadrant | quadrant | quadrante | quadrant |
| sine rule | Sinussatz | loi des sinus | teorema dei seni | regla dal sinus |
| cosine rule | Kosinussatz | loi des cosinus (théorème d’Al-Kashi) | teorema del coseno (di Carnot) | regla dal cosinus |
| acute / obtuse angle | spitzer / stumpfer Winkel | angle aigu / obtus | angolo acuto / ottuso | angul acut / obtus |
| ambiguous case | zweideutiger Fall | cas ambigu | caso ambiguo | cas ambigu |
| included angle | eingeschlossener Winkel | angle compris | angolo compreso | angul cumpiglià |
| circumcircle | Umkreis | cercle circonscrit | circonferenza circoscritta | circul circumscrit |
| triangle area | Dreiecksfläche | aire du triangle | area del triangolo | surfatscha dal triangul |

## 10. Open questions and sources

- Calculator and tolerance: as in the `geo.trig-right` note *(check)*.
- Ambiguous case design: the proposal is (a) "how many triangles?" as `choice`, (b) a figure plus the
  words "spitz/stumpf" when one is asked, (c) a `compound` for both when two exist. Does a teacher want
  the ambiguous case in the basic tier? *(check)*
- Unit circle figure: the `figure` scene can draw it without ticks; a `plane` with `circle` and `angle`
  items would be cleaner (new scene need, optional).
- Can a `point` answer hold roots, or must coordinates be `expression`s? *(check)*
- The prerequisite `trig.sine-rule` for `trig.area` is not needed mathematically (`trig.solve-right`
  would do); kept as in curriculum.ts.
- Congruence cases (Kongruenzsätze) as a named prerequisite skill in the math-ch pack *(check)*.
- RLP 2024 Teilgebiet 3.2 via curriculum-notes section 7. Not yet reviewed by a teacher.
- **Build (2026-12-06), deviations:** coordinates of P on the unit circle are a `choice` of four
  points (correct, swapped, without signs, one sign changed), since a point answer takes no roots;
  "both angles to a decimal value" (sin φ = 0.8) asks only for the larger solution as a `number` with
  tolerance, because compound answers have no tolerance (the exact-value version keeps two boxes);
  "all three angles from SSS" (cosine rule (6)) is replaced by one angle of a whole triangle in two
  steps (SWS → c → α), for the same reason; area backwards asks for the obtuse angle only, so
  `trig.area.acute-only` is the acute angle typed instead; the ambiguous level asks for the acute or
  the obtuse β with the figure (no compound); `cosine-rule.sign-flipped-angle` is kept and the angle
  version of `plus-sign` dropped (same value); "which rule first?" carries only
  `trig.cosine-rule.pythagoras` as a bug (no other tag of section 6 fits). Circumradius items
  (2r) and the hexagon as an exact term are not built. Contexts appear in the "Wozu?" cards, not in
  the items. Section 11: the brace is ≈ 1.65 m (√2.7367), not 1.66 m.

## 11. Where it is used

| Years | Who | Situation | Numbers | Source |
|---|---|---|---|---|
| 10–11 | Everyday: hikers at a fork | Two paths of 3.2 km and 4.5 km leave a hut at 48°; how far apart are their ends? | √(3.2² + 4.5² − 2 · 3.2 · 4.5 · cos 48°) ≈ 3.35 km | common knowledge |
| 10–11 | Everyday: a family buying a garden plot | Area of a triangular plot with sides 24 m and 31 m meeting at 72° | ½ · 24 · 31 · sin 72° ≈ 353.8 m² | common knowledge |
| 11 | Trade: Geomatikerin EFZ or Geomatiker EFZ | Distance to a point across a river from a 50 m baseline and angles 62° and 71° | sine rule, ≈ 60.4 m to the nearer end | common knowledge |
| 11 | Trade: Metallbauerin EFZ or Metallbauer EFZ | Length of a diagonal brace in a frame with arms 1.2 m and 0.8 m at 110° | ≈ 1.66 m | common knowledge |
| 11 | Profession: sailing instructor or pilot | Course and distance after two legs on a lake (2 km, then 1.5 km after a 35° turn) | angle between legs 145°, ≈ 3.34 km | common knowledge |
