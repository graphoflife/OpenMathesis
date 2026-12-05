---
topic: qty.area-volume-units
title: Units of area and volume
title_de: Flächen- und Raummasse
area: MA.3
years: [5, 7]
lp21: [MA.3.A.1]
skills: [qty.area.units, qty.volume.units, qty.area.ha]
status: draft
---

## 1. The mathematics

- **Area units** are squares of length units: 1 m² is a square 1 m by 1 m. Because 1 m = 10 dm, the
  square splits into 10 rows of 10 small squares: 1 m² = 10 · 10 dm² = 100 dm². So every step of
  the area table is a factor 100: 1 km² = 1'000'000 m², 1 m² = 100 dm² = 10'000 cm², 1 cm² = 100 mm².
  The rule: the area factor is the square of the length factor.
- **Land units.** 1 a (Are) = 100 m² (a square of 10 m by 10 m), 1 ha (Hektare) = 100 a = 10'000 m²
  (100 m by 100 m), 1 km² = 100 ha. They fill the gaps of the table between m² and km², so the area
  table steps by 100 from mm² to km² without a hole: km² | ha | a | m² | dm² | cm² | mm².
  Swiss usage is "die Hektare, die Aren", not German "das Hektar, das Ar".
- **Volume units** are cubes of length units: 1 dm³ = 10 · 10 · 10 cm³ = 1000 cm³. Every step of the
  volume table is a factor 1000, the cube of the length factor: 1 m³ = 1000 dm³ = 1'000'000 cm³.
- **Litres.** 1 l = 1 dm³, 1 ml = 1 cm³, 1 m³ = 1000 l, 1 hl = 100 l. This joins capacity
  (`qty.capacity.units`) to volume.
- **Unit tables.** Two columns per area unit, three per volume unit. A number written in it can be
  read in any unit, as for lengths: 3 m² 5 dm² → 3 | 0 5 → 305 dm² or 3.05 m².
- **Decimals.** 3.5 m² = 350 dm² (two places per step); 2.5 m³ = 2500 dm³ (three places per step).

## 2. Place in the curriculum

- **Before:** rectangle area (`geo.rect.area`) and cuboid volume (`geo.cuboid.volume`), which give the
  meaning of a square and cube unit; decimal lengths (`qty.length.decimal`); capacity
  (`qty.capacity.units`) for litres.
- **After:** area of composite figures (`geo.area.composite`), circle (`geo.circle.area`), prisms and
  cylinders (`geo.prism.volume`, `geo.cylinder`); scale with areas (`qty.scale`, enlargement factor
  squared in `geo.enlarge`); speed and other rates (`qty.speed.convert`); powers of ten (`pow.ten`).
- **School years:** area units in year 6 (5.8); volume units in year 6–7 (6.6); a and ha at the end of
  year 6 (6.8). Curriculum-notes: km² … mm² and m³, dm³, cm³ in cycle 2; ha, a and km³ … mm³ in cycle 3.
- **Tier:** basic. km³ and mm³ are the top level of `qty.volume.units` (cycle 3).

## 3. How understanding develops

1. Count unit squares in a figure (cm² on squared paper); a cm² is a square, not a length.
2. See 1 dm² = 100 cm² on a 10 × 10 grid; 1 m² = 100 dm² by the same picture.
3. Convert between neighbouring area units, whole numbers; then two steps (m² → cm²).
4. Mixed and decimal areas (3 m² 5 dm² = 305 dm² = 3.05 m²).
5. Count unit cubes; 1 dm³ = 1000 cm³ as 10 layers of 100.
6. Convert volume units; l ↔ dm³, ml ↔ cm³, m³ ↔ l.
7. Land: a and ha, with real plots; km² ↔ ha.
8. Top: km³, mm³; areas and volumes from measures in different units (a room 4.5 m by 380 cm).

**Planned item families** (answer kind in brackets; unit label after the box):

- `qty.area.units`: (1) neighbouring units, whole numbers (4 dm² = □ cm²; 700 cm² = □ dm²) [number];
  (2) two steps (2 m² = □ cm²) [number]; (3) mixed → smaller unit (3 m² 5 dm² = □ dm²) [number];
  (4) decimal ↔ smaller unit (3.5 m² = □ dm²; 250 cm² = □ dm²) [number]; (5) which is larger?
  2.5 m² or 2400 dm² [choice]; (6) picture: a 10 × 10 grid as 1 dm², how many cm²? [number].
- `qty.volume.units`: (1) neighbouring units, whole (3 m³ = □ dm³) [number]; (2) l ↔ dm³ ↔ cm³ ↔ ml
  (2.5 l = □ cm³) [number]; (3) m³ ↔ l (a 2 m³ tank holds □ l) [number]; (4) decimals (0.75 m³ = □ dm³;
  1500 cm³ = □ dm³) [number]; (5) top: km³, mm³; two steps.
- `qty.area.ha`: (1) a ↔ m², ha ↔ a [number]; (2) ha ↔ m² (2.5 ha = □ m²) [number]; (3) km² ↔ ha
  [number]; (4) fitting unit: a garden, a farm, a canton [choice]; (5) story: a field of 250 m by 80 m
  is □ ha [number, decimal].

All answers are single numbers: there is no multi-box answer kind, so mixed results (3 m² 5 dm²) are
never asked for; mixed amounts appear only in the question.

## 4. Models and representations

| Model | Scene | Shows well | Breaks down |
|---|---|---|---|
| 10 × 10 square grid | `dot-field` with `squares` | 1 dm² = 100 cm²; why the factor is 100 | One step only; scale is not shown |
| Rectangle with side lengths | `area-model` with sizes, or `figure` | Area from lengths in mixed units | No unit squares inside |
| Unit table with two or three columns per unit | `table` with unit headers | All conversions, decimals | `place-value-table` cannot label units *(check)* |
| Cube from layers | `figure` *(check: cube drawings)* | 1 dm³ = 10 layers of 100 cm³ | Hard to draw clearly |
| Base-ten blocks | `base-ten-blocks` | 10 hundreds plates stacked = 1000 cubes | The scene has no thousand cube *(check)* |
| Plot of land with 100 m sides | `figure` | ha as a square of 100 m | — |

## 5. Strategies and procedures

- **Square the length step (teach first):** "1 m = 10 dm, so 1 m² = 10 · 10 dm² = 100 dm²". The
  student derives the factor instead of memorising a table, which prevents the length-factor error.
- **Unit table:** two digits per area unit, three per volume unit; fill gaps with 0.
- **Count the steps:** m² → cm² is two steps, 100 · 100 = 10'000.
- **Benchmarks:** a stamp about 6 cm², a door about 2 m², a classroom about 70 m², a football pitch
  about 0.7 ha, a sugar cube about 1 cm³, a milk carton 1 dm³.

## 6. Typical mistakes

| Tag | Example | Thinking behind it | What helps |
|---|---|---|---|
| `qty.area.units.length-factor` | 4 dm² = 40 cm²; 2 m² = 200 cm² | Uses the length factor (10, 100) | Grid: a dm² is 10 rows of 10 cm² |
| `qty.area.units.wrong-direction` | 300 cm² = 30'000 dm² | Multiplies when it should divide | "Larger unit, smaller number" |
| `qty.area.units.mixed-joined` | 3 m² 5 dm² = 35 dm² | Writes the numbers side by side | Table: dm² has two columns |
| `qty.area.units.digits-as-unit` | 3.5 m² = 305 dm² | Reads the 5 as 5 dm² | Table: 3.5 m² = 3.50 m² |
| `qty.area.units.zero-dropped` | 3 m² 5 dm² = 3.5 m² | One place per step, as for lengths | "Two places per step" |
| `qty.volume.units.area-factor` | 3 m³ = 300 dm³; 1 m³ = 100 l | Uses 100, as for areas | Cube in layers: 10 · 10 · 10 |
| `qty.volume.units.length-factor` | 3 m³ = 30 dm³ | Uses the length factor | As above |
| `qty.volume.units.litre-as-cm3` | 2 l = 2 cm³ | Thinks litre and cm³ are the same | "A litre is a cube of 1 dm"; 1 ml = 1 cm³ |
| `qty.area.ha.hecto-hundred` | 3 ha = 300 m² | Hekto = 100, so 100 m² | ha is 100 a, and an a is already 100 m² |
| `qty.area.ha.are-ten` | 5 a = 50 m² | A square of 10 m read as 10 m² | Draw 10 m by 10 m: 100 squares of 1 m² |
| `qty.area.ha.kilo-thousand` | 2 km² = 2000 ha | Kilo = 1000 | A km² is 10 by 10 squares of 1 ha |

Rules (value v in unit A, wanted unit B, correct factor F; for areas F = f², for volumes F = f³, where f
is the length factor; mixed amounts a A b B):

- `area.units.length-factor`: v · f or v : f; for a mixed amount a · f + b; in the grid item n · 10; in
  "which is larger?" the choice made with v · 10.
- `area.units.wrong-direction`: v · F when v : F is correct, and the reverse.
- `area.units.mixed-joined`: digits of a followed by digits of b; drop when equal to the correct value.
- `area.units.digits-as-unit`: whole part · F + the decimal digits read as a whole number, when the
  decimal part has fewer places than F has zeros.
- `area.units.zero-dropped`: a + b/10 when b < 10 (3 m² 5 dm² → 3.5).
- `volume.units.area-factor`: v · f² or v : f² (m³ → l uses f² = 100).
- `volume.units.length-factor`: v · f or v : f.
- `volume.units.litre-as-cm3`: l → cm³ or ml → dm³ as v unchanged.
- `ha.hecto-hundred`: ha → m² as v · 100 (m² → ha as v : 100; a field of L by W m as L · W : 100 ha).
- `ha.are-ten`: a → m² as v · 10; m² → a as v : 10 (also in the grid item of 10 m squares).
- `ha.kilo-thousand`: km² → ha as v · 1000 (ha → km² as v : 1000).

## 7. Good problems

- **Numbers.** Whole numbers up to 1'000'000; decimals with at most two places per area step and three
  per volume step; mm² and km³ only at the top level.
- **Satisfying results.** Whole results; 1 ha found as a square of 100 m; 1000 l in a cubic metre.
- **Contexts.** Zimmer and Wohnung (85 m²), Parkett, Wandfarbe, Schulhausplatz, Fussballplatz
  (about 105 m × 68 m ≈ 0.7 ha), Schrebergarten (2 a), Bauernhof (about 20 ha *(check)*), Kanton
  Zug (239 km² *(check)*), Aquarium (60 l), Schwimmbecken (25 m × 12.5 m × 2 m = 625 m³), Milchpackung
  1 l = 1 dm³, Zuckerwürfel.
- **Surface forms.** Convert; compare (choice); fitting unit (choice); story from measures; grid
  picture.
- **Avoid.** Square feet, acres, Jucharte (old Swiss land unit, 36 a, possibly a "Wusstest du?" card,
  never an item); mixing up "Quadratmeter" with "Meter im Quadrat" in texts (both are fine, pick one
  per locale); area factors before the grid picture has been seen.

## 8. Ways to explain it

**A. Grid (first choice for area).** "A square decimetre is a square with sides of 10 cm. Draw it on
centimetre paper: 10 rows of 10 small squares. That makes 100 cm², not 10."

**B. Layers (volume).** "A cube of 1 dm holds 10 layers. Each layer is 10 by 10 = 100 small cubes of
1 cm³. Ten layers: 1000 cm³. That is exactly one litre."

**C. Land as squares.** "An are is a square of 10 m by 10 m, the size of a classroom and a half. A
hectare is a square of 100 m by 100 m, about a football pitch and a half. Each is 100 times the one
before."

## 9. Vocabulary

| EN | DE | FR | IT | RM *(check all)* |
|---|---|---|---|---|
| area | Fläche, Flächeninhalt | aire | area, superficie | surfatscha |
| square metre | Quadratmeter (m²) | mètre carré | metro quadrato | meter quadrat |
| square centimetre | Quadratzentimeter (cm²) | centimètre carré | centimetro quadrato | centimeter quadrat |
| are, hectare | Are (a), Hektare (ha) | are, hectare | ara, ettaro | ara, hectara |
| square kilometre | Quadratkilometer (km²) | kilomètre carré | chilometro quadrato | kilometer quadrat |
| volume | Volumen, Rauminhalt | volume | volume | volumen |
| cubic metre | Kubikmeter (m³) | mètre cube | metro cubo | meter cubic |
| cubic decimetre | Kubikdezimeter (dm³) | décimètre cube | decimetro cubo | decimeter cubic |
| cubic centimetre | Kubikzentimeter (cm³) | centimètre cube | centimetro cubo | centimeter cubic |
| unit square, unit cube | Einheitsquadrat, Einheitswürfel | carré unité, cube unité | quadretto unitario, cubetto unitario | quadrat unitar, cubus unitar |

## 10. Open questions and sources

- `qty.area.ha` sits at 6.8 (cycle 2), but curriculum-notes put ha and a in cycle 3. Move it to about
  7.2, or move the curriculum-notes line *(check with a teacher)*. Its topic years [5, 7] allow both.
- `qty.area.ha` depends only on `qty.area.units`; nothing in the graph checks that ha is met after
  `geo.rect.area` with metres, which it is by the chain. Fine.
- `qty.volume.units` (6.6) lists `geo.cuboid.volume` (6.0): right. km³ and mm³ are cycle 3; keep them as
  the top level or split a year-7 skill *(check)*.
- Scenes: a unit-cube / layered-cube picture and a unit-labelled place-value table are missing.
- fr-CH "are" is rare in daily speech; "hectare" common. Romansh terms are guesses *(check)*.
- Swiss area numbers (canton Zug, farm size) from memory *(check on bfs.admin.ch)*.
- Build (phase 9): the pictures use only `figure` (10 × 10 grid on squared paper, the field with its
  sides) and `table` (unit table with place heads "10 m²", "1 m²", …; chain tables 1 m³ | 1000 dm³ |
  1'000'000 cm³). `dot-field`, `area-model` and `base-ten-blocks` are not used; a layered-cube picture
  is still missing, so volume lessons explain the layers in words.
- Build: fitting-unit sizes in the items (Zug about 240 km², a farm about 20 ha, Switzerland about
  41'000 km², a football pitch about 0.7 ha) are rounded *(check)*. The use cards leave out the
  painter (coverage per litre unchecked).
- Written from general knowledge; not yet reviewed by a teacher.

## 11. Where it is used

| Years | Who | Situation | Numbers | Source |
|---|---|---|---|---|
| 5–6 | Everyday: a family looking for a flat | Compares 3½-Zimmer-Wohnungen of 78 m² and 85 m² | 7 m² more | common knowledge |
| 6–7 | Everyday: a pupil with an aquarium | Works out how many litres a tank of 60 cm × 30 cm × 35 cm holds | 63'000 cm³ = 63 dm³ = 63 l | common knowledge |
| 5–7 | Trade: Bodenleger EFZ | Orders parquet for a room of 4.5 m by 3.8 m plus 10 % waste | 17.1 m² → about 19 m² | common knowledge |
| 5–7 | Trade: Malerin EFZ | Paint covers about 8 m² per litre; walls of 42 m², two coats | 84 m² : 8 ≈ 10.5 l | common knowledge *(check coverage)* |
| 6–7 | Trade: Maurer EFZ | Orders concrete for a slab 6 m × 5 m × 0.2 m | 6 m³ | common knowledge |
| 6–7 | Trade: Landwirtin EFZ | Plans a field of 250 m by 120 m for wheat | 30'000 m² = 3 ha | common knowledge |
| 7 | Profession after further schooling: Geomatikingenieur | Gives the area of a building plot in the land register in m² | 812 m² = 8.12 a | common knowledge *(check)* |
