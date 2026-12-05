---
topic: qty.mass-capacity
title: Mass and capacity
title_de: Gewicht und Hohlmasse
area: MA.3
years: [3, 6]
lp21: [MA.3.A.1]
skills: [qty.mass.units, qty.capacity.units, qty.mass.tonnes, qty.units.decimal]
status: draft
---

## 1. The mathematics

- **Mass (Gewicht in school language; Masse in physics later).** 1 t = 1000 kg, 1 kg = 1000 g,
  1 g = 1000 mg. Every step is a factor 1000: "kilo" means thousand, "milli" a thousandth.
- **Capacity (Hohlmass, Fassungsvermögen).** 1 l = 10 dl = 100 cl = 1000 ml; 1 dl = 10 cl = 100 ml;
  1 cl = 10 ml. Here every step is a factor 10, like m, dm, cm, mm. The decilitre is everyday Swiss
  usage (Rahm 2.5 dl, a glass 2 dl, recipes "3 dl Milch"), less so in Germany; children know it
  before cl. The hectolitre (1 hl = 100 l) appears in farming and wine *(check whether school uses it)*.
- **Same prefixes, different steps.** kilo = 1000, deci = 1/10, centi = 1/100, milli = 1/1000 of
  the base unit, for every quantity. So kg → g is 1000 like km → m, and l → ml is 1000 like m → mm.
  What differs is which units are in use: there is no "dg" or "cg" in daily life, so the mass table
  jumps by 1000 from unit to unit while the capacity table steps by 10.
- **Unit tables.** Mass: t | H | Z | kg | H | Z | g | H | Z | mg (three columns per unit).
  Capacity: l | dl | cl | ml (one column per unit). Reading and converting work as for lengths
  (`qty.length`): write the digits under their unit, read in the other unit, fill gaps with 0.
- **Decimals.** 2.5 kg = 2 kg 500 g = 2500 g (three places after the point belong to g);
  1.05 kg = 1050 g; 0.3 l = 3 dl = 300 ml; 1.25 l = 1 l 2 dl 5 cl.
- **Link.** 1 l of water has a mass of about 1 kg; 1 ml about 1 g. Volume units (1 l = 1 dm³) come in
  `qty.volume.units`.

## 2. Place in the curriculum

- **Before:** length conversion (`qty.length.units`) as the model for both unit families; numbers to a
  million (`num.place1e6`) for tonnes and milligrams; decimals and ×/÷ by 10, 100, 1000 (`dec.pow10`).
- **After:** volume units and litres (`qty.volume.units`); rule of three with prices per kg or per l
  (`qty.prop.rule3`); density in Natur und Technik; percent of a mass (`pct.of`).
- **School years:** kg and g in year 3–4 (3.8); l, dl, cl, ml in year 4 (4.0); t and mg in year 4–5
  (4.6); decimals in year 5–6 (5.5). Curriculum-notes: kg, g, l, dl first in cycle 2, then cl, ml, t, mg.
- **Tier:** all basic. µg and hl are not part of the basic items.

## 3. How understanding develops

1. Compare by holding and on a balance: heavier, lighter; benchmarks (1 kg Mehl, 100 g Schoggi,
   1 g a paper clip *(check)*).
2. kg ↔ g with whole numbers; mixed (2 kg 300 g = 2300 g).
3. l ↔ dl; then cl and ml; mixed (1 l 5 dl = 15 dl).
4. Choose the fitting unit: a bathtub holds 150 l, not 150 dl.
5. t ↔ kg and g ↔ mg; two steps (kg → mg is 1'000'000; only as a top level).
6. Decimals: 2.5 kg = 2500 g, 750 g = 0.75 kg, 0.3 l = 3 dl, 1.25 l = 125 cl.
7. Add and compare amounts in different units (1.2 kg + 350 g; is 3 dl more than 0.25 l?).

**Planned item families** (answer kind in brackets; unit label after the box):

- `qty.mass.units`: (1) kg → g, whole kg [number, "g"]; (2) g → kg, multiples of 1000 [number];
  (3) mixed into g (2 kg 50 g = □ g) [number]; (4) g into mixed with the kg given (3250 g = 3 kg □ g)
  [number] (no multi-box answer exists); (5) fitting unit or benchmark [choice].
- `qty.capacity.units`: (1) l → dl and dl → l [number]; (2) l, dl → ml and cl [number]; (3) mixed
  (1 l 5 dl = □ dl; 3 dl 5 cl = □ cl) [number]; (4) how many 2-dl glasses from 1 l? [number];
  (5) fitting unit [choice].
- `qty.mass.tonnes`: (1) t ↔ kg [number]; (2) g ↔ mg [number]; (3) mixed (3 t 200 kg = □ kg)
  [number]; (4) story: a truck of 12 t carries crates of 250 kg [number]; (5) top: kg → mg.
- `qty.units.decimal`: (1) decimal → smaller unit (2.5 kg = □ g; 0.3 l = □ dl) [number]; (2) smaller
  → decimal (750 g = □ kg; 125 cl = □ l) [number, decimal]; (3) with gaps (1.05 kg, 0.08 l)
  [number]; (4) mixed → decimal (1 kg 50 g = □ kg; 3 l 4 dl = □ l) [number]; (5) compare or add
  across units [choice or number].

## 4. Models and representations

| Model | Scene | Shows well | Breaks down |
|---|---|---|---|
| Unit table | `table` with unit headers | Conversions and decimals, the three columns per mass unit | `place-value-table` cannot label units *(check)* |
| Measuring jug (Messbecher) with dl marks | — *(no scene yet)* | 1 l = 10 dl; reading 2.5 dl | Needs a new scene |
| Number line 0–1 l in dl | `number-line` with marks labelled | 3 dl + 5 dl; 0.3 l | Not a picture of a container |
| Packages with their labels (Rahm 2.5 dl, Mehl 1 kg) | `figure` *(check what it can draw)* | Benchmarks, real numbers | Drawing products is out of scope |
| Balance with weights | `balance-scale` *(check: it draws x-boxes and unit weights, not gram weights)* | Comparing | Not a scale with a dial |

Until a jug scene exists, capacity items lean on the unit table and real packages named in text.

## 5. Strategies and procedures

- **Unit table (teach first).** Same procedure as for lengths, so it transfers.
- **Factor.** "kilo means 1000": 3 kg = 3 · 1000 g. For capacity say the steps: l → dl is 10, l → ml is
  1000. Direction check: "smaller unit, larger number".
- **Mixed amounts:** convert the large part, add the small part.
- **Benchmarks:** 1 l milk, 2 dl glass, 5 dl PET bottle, 1 kg flour, 250 g butter, 100 g chocolate.

## 6. Typical mistakes

| Tag | Example | Thinking behind it | What helps |
|---|---|---|---|
| `qty.mass.units.factor-hundred` | 3 kg = 300 g | Takes 100 from m → cm or from Fr. → Rp. | "Kilo means thousand": 1 km = 1000 m, 1 kg = 1000 g |
| `qty.mass.units.mixed-joined` | 2 kg 50 g = 250 g | Writes the numbers side by side | Unit table: g has three columns |
| `qty.mass.units.wrong-direction` | 5000 g = 5'000'000 kg | Multiplies when it should divide | "kg are heavier, so fewer of them" |
| `qty.capacity.units.dl-factor-hundred` | 2 l = 200 dl | Treats dl like cl (or like cm) | Ten 1-dl glasses fill a litre |
| `qty.capacity.units.ml-factor-hundred` | 3 l = 300 ml | Every step is 100 | l → dl → cl → ml: three steps of 10 |
| `qty.capacity.units.dl-ml-ten` | 2 dl = 20 ml | dl and ml as neighbours (cl forgotten) | Table with the cl column |
| `qty.mass.tonnes.factor-hundred` | 3 t = 300 kg; 4 g = 400 mg | Same as for kg | "Each step of mass is 1000" |
| `qty.mass.tonnes.one-step` | 2 kg = 2000 mg | Converts one step only (kg → g) | Two steps: kg → g → mg |
| `qty.units.decimal.digits-as-unit` | 2.5 kg = 2005 g | Reads the 5 as 5 g | Table: the 5 is in the hundreds of g |
| `qty.units.decimal.zero-dropped` | 1 kg 50 g = 1.5 kg | Writes 50 right after the point | "Three places for g": 1.050 |
| `qty.units.decimal.dl-two-places` | 3 l 4 dl = 3.04 l | Uses two places as for Rp. and cm | "dl is the first place after the point" |

Rules (value v in unit A, wanted unit B, correct factor f; mixed amounts a A b B):

- `mass.units.factor-hundred`, `tonnes.factor-hundred`: v · 100 or v : 100 instead of 1000.
- `mixed-joined`: the digits of a followed by the digits of b; drop when equal to the correct value.
- `wrong-direction`: v · f when v : f is correct (and the reverse).
- `dl-factor-hundred`: l → dl as v · 100; dl → l as v : 100.
- `ml-factor-hundred`: l → ml as v · 100; ml → l as v : 100.
- `dl-ml-ten`: dl → ml as v · 10; ml → dl as v : 10.
- `one-step`: kg → mg as v · 1000; t → g as v · 1000.
- `digits-as-unit`: whole part · f + decimal digits read as a whole number (2.5 kg → 2005; 1.25 l →
  1025 ml), when the decimal part has fewer places than f has zeros.
- `zero-dropped`: a + b/10^(digits of b) when that differs from the correct a + b/f (1 kg 50 g → 1.5).
- `dl-two-places`: a + b/100 for "a l b dl" (3 l 4 dl → 3.04).

## 7. Good problems

- **Numbers.** Real package sizes and recipe amounts; whole numbers up to 100'000 for g and kg; decimals
  with at most three places; capacity in steps of dl or 5 cl.
- **Satisfying results.** A litre made of 2-dl glasses; 4 × 250 g = 1 kg; a recipe that fits the pack.
- **Contexts.** Kochen und Backen (Zopf: 1 kg Mehl, 6 dl Milch *(check)*), Znüni-Flasche 5 dl,
  Fondue für vier (800 g Käse), Schulreise-Rucksack 4.5 kg, Velo 12 kg, Milchkanne, Kuh gives 25 l a
  day *(check)*, Lastwagen 40 t (Swiss limit for trucks), Medikament 500 mg, Apotheke.
- **Surface forms.** Convert; complete a mixed amount; fitting unit (choice); compare; recipe scaled
  (only by 2 or ½ here); fill glasses.
- **Avoid.** Pfund and Unze (Pfund is still said in Swiss shops for 500 g, but is not a school unit);
  cups and spoons as units; mass vs weight discussion (physics, later); cg, dg, hg in items.

## 8. Ways to explain it

**A. Kilo means thousand.** "You know 1 km = 1000 m. Kilo always means thousand, so 1 kg = 1000 g. And
milli always means a thousandth: 1 g = 1000 mg, 1 l = 1000 ml."

**B. Glasses (capacity).** "A small glass holds 1 dl. Ten of them fill a litre bottle. A dl is a tenth of
a litre, so it is the first place after the point: 3 l 4 dl = 3.4 l."

**C. Unit table.** "Write 2.5 kg into the table: 2 under kg, 5 in the next column, which is the hundreds
of grams. Fill the rest with 0 and read in grams: 2500 g."

## 9. Vocabulary

| EN | DE | FR | IT | RM *(check all)* |
|---|---|---|---|---|
| mass, weight | Gewicht, Masse | masse, poids | massa, peso | pais, massa |
| to weigh | wiegen, wägen | peser | pesare | pesar |
| scale, balance | Waage | balance | bilancia | stadaira |
| gram, kilogram | Gramm (g), Kilogramm (kg) | gramme, kilogramme | grammo, chilogrammo | gram, kilogram |
| tonne, milligram | Tonne (t), Milligramm (mg) | tonne, milligramme | tonnellata, milligrammo | tonna, milligram |
| capacity | Hohlmass, Fassungsvermögen | capacité | capacità | capacitad |
| litre, decilitre | Liter (l), Deziliter (dl) | litre, décilitre | litro, decilitro | liter, deciliter |
| centilitre, millilitre | Zentiliter (cl), Milliliter (ml) | centilitre, millilitre | centilitro, millilitro | centiliter, milliliter |
| measuring jug | Messbecher | verre mesureur | misurino | mesirader |
| heavier, lighter | schwerer, leichter | plus lourd, plus léger | più pesante, più leggero | pli grev, pli lev |

## 10. Open questions and sources

- No measuring-jug or kitchen-scale scene exists; capacity and mass items have few pictures. Worth a
  scene request (jug with dl marks; dial scale).
- `qty.mass.units` and `qty.capacity.units` both depend only on `qty.length.units`; `qty.mass.tonnes`
  adds `num.place1e6`. Should `qty.mass.units` (3.8) list `num.place1000`? *(check)*
- `qty.units.decimal` (5.5) needs `qty.mass.tonnes` (4.6) but not `qty.length.decimal` (5.3), which
  teaches the same move; adding it would let it reuse that step *(check)*.
- Topic years [3, 6]; the last skill is at 5.5. Fine if year 6 repeats it.
- Is hl used in Swiss school books? Is "wägen" still taught next to "wiegen"? *(check)*
- Written from general knowledge; not yet reviewed by a teacher.

## 11. Where it is used

| Years | Who | Situation | Numbers | Source |
|---|---|---|---|---|
| 3–4 | Everyday: a child baking with a parent | Weighs flour and measures milk for a Zopf | 1 kg Mehl, 6 dl Milch, 75 g Butter | common recipe *(check)* |
| 4–5 | Everyday: a pupil packing for the Schulreise | Water bottle 5 dl, lunch 350 g, rucksack 1.2 kg | 0.5 kg + 0.35 kg + 1.2 kg = 2.05 kg | common knowledge |
| 4–5 | Trade: Koch EFZ | Scales a sauce recipe of 4 dl for 10 servings up to 30 servings | 3 · 4 dl = 12 dl = 1.2 l | common knowledge |
| 4–6 | Trade: Pharma-Assistentin EFZ | Explains that two tablets of 500 mg are 1 g of the active substance | 2 · 500 mg = 1000 mg = 1 g | common knowledge |
| 4–6 | Trade: Landwirt EFZ | Notes the milk of 18 cows at about 25 l each | 18 · 25 l = 450 l | common knowledge *(check)* |
| 5–6 | Trade: Strassentransportfachfrau EFZ | Checks that truck and load stay below 40 t | truck 15 t + 48 crates of 500 kg = 39 t | Swiss weight limit 40 t *(check)* |
