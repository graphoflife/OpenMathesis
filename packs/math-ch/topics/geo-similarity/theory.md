---
topic: geo.similarity
title: Similarity
title_de: Ähnlichkeit
area: MA.2
years: [8, 9]
lp21: [MA.2.C.2, MA.2.B.2]
skills: [geo.enlarge, geo.similar]
status: draft
---

## 1. The mathematics

Two figures are similar (ähnlich) when one is an enlargement or a reduction of the other, possibly also
turned, moved or mirrored.

- **Enlargement factor (Streckfaktor, Vergrösserungsfaktor) k.** Every length of the image is k times the
  corresponding length of the original: a' = k · a. k > 1 enlarges, 0 < k < 1 reduces, k = 1 gives a
  congruent copy. k = image length : original length.
- **Angles stay.** An enlargement does not change angles; shapes keep their form. That is what
  "similar" means.
- **Ratios stay.** In similar figures the ratio of two sides inside one figure is the same: a : b =
  a' : b'. So a 4 × 6 rectangle and a 6 × 9 rectangle are similar (both 2 : 3), but a 4 × 6 and a 6 × 8
  are not.
- **Area and volume.** Areas are multiplied by k², volumes by k³: doubling all lengths gives four times
  the area and eight times the volume.
- **Triangles.** Two triangles are similar as soon as two angles agree (the third follows from the angle
  sum), or when all three side ratios agree.
- **Scale (Massstab).** A plan at 1 : 50 is a reduction with k = 1/50 (`qty.scale`).
- **Centre of enlargement (zentrische Streckung) and Strahlensatz** are the formal tools of year 9 or
  upper secondary *(check)*; here they appear only as extended items.

## 2. Place in the curriculum

- **Before:** scale on maps and plans (`qty.scale`); proportional reasoning (`qty.prop.rule3`);
  reducing fractions (`frac.reduce`) for ratios; angles in a triangle; area of rectangles and triangles.
- **After:** Strahlensätze; trigonometry (ratios in similar right triangles); similarity of solids and
  k³; proportional functions.
- **School year:** enlarging 8, similar figures 9 (curriculum notes: "Similarity: 9"). *(check)*
- **LP21:** MA.2.C.2 (mapping figures: enlarging, reducing) and MA.2.B.2 (exploring relations in
  figures) *(check codes and steps)*.
- **Tier:** enlarging with a factor and checking similarity of rectangles basic; Strahlensatz and k³
  extended.

## 3. How understanding develops

1. Enlarge a figure on squared paper by 2 or 3: every length doubles or triples.
2. Reduce by 1/2; give the new lengths.
3. Find k from one pair of lengths, also k = 1.5 or 0.5.
4. Recognise that adding the same amount to all sides is not an enlargement (the shape changes).
5. Angles in the image (unchanged).
6. Area of the image: k².
7. Decide whether two rectangles or triangles are similar (compare ratios or angles).
8. Missing side in a pair of similar triangles, including turned or mirrored ones.
9. Extended: shadows, Strahlensatz figures, volume k³.

Stages 1–6 belong to `geo.enlarge`, 7–9 to `geo.similar`.

**Item families (planned).** Lengths are `number` with the unit next to the box; factors are `number`
(2, 1.5, 0.5) or `fraction` (2/3, reduced required) when not a short decimal; decisions are `choice`.
Pictures: `figure` on a squared grid with `sideLabels`, original and image side by side; `plane` for an
enlargement from the origin (extended).

- `geo.enlarge`: (1) a polygon on the grid and k = 2 or 3, the image's length of a labelled side "?";
  (2) original 4 cm, image 10 cm: k = ?; (3) k = 0.5 or 1/4, new lengths; (4) "an angle is 40°, how big
  is it in the image enlarged by 3?"; (5) "area of the original 12 cm², k = 3, area of the image?";
  (6) `choice` among four labelled figures A–D: "which one is an enlargement of the first?" (the others:
  sides plus the same amount, only stretched in one direction, a different shape).
- `geo.similar`: (1) `choice` yes/no: two rectangles with sides given, similar or not; (2) two similar
  triangles with matching angles marked, three sides of one and one of the other given, a missing side
  asked; (3) as (2) with the second triangle turned or mirrored; (4) the ratio of two sides as a reduced
  `fraction` ("short side : long side"); (5) extended: a stick of 1 m casts a 1.6 m shadow, a tree
  casts 12 m: tree height; a Strahlensatz figure with parallels.

**Numbers and rounding.** Factors 2, 3, 4, 1.5, 2.5, 0.5, 0.25, 2/3, 3/4. All lengths whole or with one
decimal, chosen so results are exact; no rounding, no tolerance.

## 4. Models and representations

| Model | Scene | Shows well | Breaks down |
|---|---|---|---|
| Figure and image on squared paper | `figure` with grid | Every length times k; counting confirms | Only factors that land on the grid |
| Rays from a centre to corners and images | `plane` (points, segments) | Zentrische Streckung, k as a ratio of distances | Crowded for small k |
| Photo formats as rectangles | `figure` | Similar or not: 10 × 15 and 20 × 30 yes, 10 × 15 and 13 × 18 no | — |
| Double number line of lengths | `double-line` | k as a constant multiplier between original and image | Hides the shape |
| Table original / image | `table` | Ratios, and that adding does not work | Abstract |
| Grid of k × k copies inside the image | `figure` | Why the area grows by k² | Only whole k |

## 5. Strategies and procedures

- **Find k first:** k = image : original, from one pair of corresponding sides. Then multiply every
  other original length by k.
- **Corresponding sides:** match by angles (the side opposite the marked angle) or by order (shortest
  with shortest), never by position on the page.
- **Similar or not:** compute the ratio of short to long side in both figures; equal → similar.
- **Area:** multiply by k², or count k × k copies.
- **Check:** an enlarged figure has all sides longer; ratios inside each figure stay the same.

## 6. Typical mistakes

| Tag | Example | Thinking behind it | What helps |
|---|---|---|---|
| `geo.enlarge.added` | 4 × 6 rectangle, 4 becomes 6: the 6 becomes 8 | Additive thinking: "two more on every side" | Draw it: the shape becomes squarer; table of ratios |
| `geo.enlarge.factor-inverted` | 4 → 10: k = 0.4 | Divides original by image | An enlargement needs k > 1 |
| `geo.enlarge.area-k` | 12 cm², k = 3 → 36 cm² | Multiplies the area like a length | Count the 3 × 3 copies inside the image |
| `geo.enlarge.angle-scaled` | 40°, k = 3 → 120° | Multiplies the angle too | The shape stays the same, so the angles do |
| `geo.enlarge.reduce-multiplied` | 8 cm reduced by 1/4 → 32 cm | Reads "um den Faktor 4 verkleinern" as times 4 | A reduction makes every side shorter |
| `geo.similar.added` | Triangles 3-4-5 and 6-?-? with 3 → 6: 4 → 7 | Same additive thinking in triangles | Find k first: 6 : 3 = 2 |
| `geo.similar.wrong-pair` | Turned triangle: uses the side in the same place on the page | Matches sides by position, not by angle | Mark the equal angles; match the opposite sides |
| `geo.similar.one-ratio` | 4 × 6 and 8 × 10 called similar | Checks only that one side doubled | Compare both sides, or the ratio inside each |

Rules (original lengths a, b, …; image a' = k · a; k the factor):

- `enlarge.added`: b + (a' − a) for the asked side b'. `enlarge.factor-inverted`: a : a'.
- `enlarge.area-k`: k · A. `enlarge.angle-scaled`: k · α, only when below 180°.
- `enlarge.reduce-multiplied`: a · n when the prompt reduces by the factor 1/n.
- `similar.added`: as `enlarge.added` with the given pair of corresponding sides.
- `similar.wrong-pair`: the asked side times the ratio of the two given sides that lie in the same
  position on the page (instead of the corresponding pair); only when it differs from the correct value.
- `similar.one-ratio`: the "similar" option in a yes/no item whose figures share one doubled side.
- A bug whose value equals the correct answer or an earlier bug is dropped.

## 7. Good problems

- **Numbers.** Original sides 2–12; k from section 3; images up to about 40. For "similar or not",
  make the non-similar pair look close (4 × 6 and 6 × 8).
- **Avoid.** Squares and equilateral triangles in "similar?" items (always similar); k = 1; the
  additive bug value equal to the correct one (happens when a = b); angles scaled above 180°.
- **Surface forms.** Grid picture; two figures with labels; table original/image; word problem;
  choice among figures.
- **Contexts.** Photo prints (10 × 15, 20 × 30, 13 × 18), A4 and A3 paper (A3 is A4 enlarged by about
  1.41), model railway H0 at 1 : 87, Lego models, a shadow on the school ground, projector image on the
  wall, a recipe for a bigger cake tin (area k²).

## 8. Ways to explain it

**A. The photo.** "If you print a photo bigger, the people must not get fatter. Width and height both
grow by the same factor. If you add 5 cm to both, the photo gets squashed."

**B. Times, not plus.** "Enlarging means multiplying every length by the same number k. Find k from one
pair: 10 : 4 = 2.5. Then every side times 2.5."

**C. Area in copies.** "Enlarge a square by 3: the big square holds 3 rows of 3 small squares. That is 9
copies, not 3. Areas grow by k · k."

## 9. Vocabulary

| EN | DE | FR | IT | RM *(check all)* |
|---|---|---|---|---|
| similar | ähnlich | semblable | simile | sumegliant |
| similarity | Ähnlichkeit | similitude | similitudine | sumeglientscha |
| enlargement | Vergrösserung | agrandissement | ingrandimento | engrondiment |
| reduction | Verkleinerung | réduction | riduzione | empitschniment |
| scale factor | Streckfaktor, Vergrösserungsfaktor | rapport (facteur) d’agrandissement | rapporto di similitudine | factur d’engrondiment |
| corresponding sides | entsprechende Seiten | côtés homologues | lati corrispondenti | varts correspundentas |
| ratio | Verhältnis | rapport | rapporto | proporziun |
| centre of enlargement | Streckzentrum | centre d’homothétie | centro di omotetia | center da l’engrondiment |
| scale | Massstab | échelle | scala | scala |

## 10. Open questions and sources

- Year: curriculum notes give 9 for similarity; `geo.enlarge` sits at 8.4. Enlarging on a grid is
  often done in years 6–7 together with scale *(check)*; 8.4 may be late.
- `geo.enlarge` lists only `qty.scale`; the area items need `pow.eval` (k²) and `geo.rect.area`. Adding
  `geo.rect.area` would be cheap (4.6 < 8.4).
- `geo.similar` lists `frac.reduce` for ratios; `geo.angle.triangle` would fit the "two equal angles"
  criterion.
- The skill index order is reversed (160 `geo.similar` after 161 `geo.enlarge`); harmless, but odd.
- LP21 codes MA.2.C.2 and MA.2.B.2 *(check on lehrplan21.ch)*. Not yet reviewed by a teacher.
- Build (2026-12-05): `geo.enlarge.basic` has five levels (grid ×2/×3, reduce by 1/n, find k, choose
  the enlargement among A–D, angle or area of the image); `geo.similar.basic` five (similar rectangles
  yes/no, ratio as a reduced fraction, missing side, the same with a mirrored or turned triangle, and
  extended: shadow or Strahlensatz figure). Reductions are worded "mit dem Faktor 1/n verkleinert";
  `enlarge.reduce-multiplied` is the n-times answer to that. The "choose" item uses rectangles only.
  Volume k³ and the centre of enlargement on the `plane` are not built yet. The ratio item has no bug
  tag of its own (unreduced answers are a form issue of the fraction answer).

## 11. Where it is used

| Years | Who | Situation | Numbers | Source |
|---|---|---|---|---|
| 8–9 | Everyday: a student printing photos | Does a 10 × 15 photo fit a 13 × 18 print without cutting? | 10 : 15 = 2 : 3, 13 : 18 is not, so a strip is cut | common knowledge |
| 8–9 | Everyday: a baker at home | A recipe for a 20 cm round tin, baked in a 30 cm tin | k = 1.5, area k² = 2.25: about twice the dough | common knowledge |
| 8–9 | Trade: Polygrafin EFZ | Scales an A4 layout to A3 for a poster | k ≈ 1.41, area doubles | ISO 216 paper sizes |
| 8–9 | Trade: Zeichnerin EFZ (Architektur) | Draws a plan at 1 : 50 and a detail at 1 : 10 | 4 m wall: 8 cm on the plan, 40 cm on the detail | common knowledge |
| 8–9 | Everyday: a model railway club member | A Re 460 locomotive (about 18.5 m) in H0 scale 1 : 87 | about 21 cm | common knowledge *(check length)* |
