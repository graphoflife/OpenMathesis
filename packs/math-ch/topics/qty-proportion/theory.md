---
topic: qty.proportion
title: Proportion, rule of three and scale
title_de: Proportionalität, Dreisatz und Massstab
area: MA.3
years: [5, 8]
lp21: [MA.3.C.3, MA.3.A.2]
skills: [qty.prop.table, qty.prop.rule3, qty.scale, qty.prop.inverse]
status: draft
---

## 1. The mathematics

Two quantities x and y are **proportional (proportional)** when doubling, tripling or halving one does the
same to the other. Then y : x is the same number k for every pair (y = k · x), and the graph is a line
through the origin. k is the value for one unit (Wert für 1): the price of 1 kg, the length of 1 step.

- **Table rules.** In a proportional table (Proportionalitätstabelle) every column can be reached from
  another by multiplying both entries with the same number ("· 3 ↓ · 3"), and two columns can be added
  (2 kg → Fr. 5 and 3 kg → Fr. 7.50 give 5 kg → Fr. 12.50). The pair (0, 0) always belongs.
- **Not proportional.** A constant difference is not enough: 1 → 4, 2 → 5, 3 → 6 grows evenly but is
  y = x + 3; doubling x does not double y. Taxi fares with a base fee, age, and shoe size against height
  are not proportional.
- **Rule of three (Dreisatz).** From one known pair to the unit, then to the asked amount:
  3 kg cost Fr. 7.20 → 1 kg costs Fr. 2.40 → 5 kg cost Fr. 12.00. It works because each step multiplies
  or divides both quantities by the same number. A shortcut through a common divisor is equally valid
  (6 → 9 via 3).
- **Scale (Massstab).** 1 : n means every length in reality is n times the length on the map or plan.
  On the Swiss Landeskarte 1 : 25 000, 1 cm on the map is 25 000 cm = 250 m; at 1 : 50 000 it is 500 m.
  Reality = map · n, map = reality : n, n = reality : map (both in the same unit). Scales with n < 1 are
  written as enlargements, 5 : 1 (an insect drawn five times larger). Areas scale with n², not n (left
  to `geo.enlarge`).
- **Inverse proportion (umgekehrt proportional).** If doubling x halves y, then x · y is the same number
  for every pair (the product rule). 4 friends need 6 h to paint a fence → 1 friend needs 24 h → 3
  friends need 8 h. The graph is a hyperbola, never touching the axes.

## 2. Place in the curriculum

- **Before:** multiplication and division facts (`num.mul.facts`, `num.div.facts`); dividing a decimal
  by a whole number (`dec.div.whole`) for unit prices; converting lengths with decimals
  (`qty.length.decimal`, also km ↔ m ↔ cm) for scale.
- **After:** percent (a proportional table with 100 % as one column, topic `pct.calc`); speed and other
  rates (`qty.speed`); linear functions, where the proportional case y = mx is the start (`fn.linear`);
  enlarging and reducing figures (`geo.enlarge`); similarity.
- **School year:** idea in year 5–6 with tables and prices, Dreisatz in year 6, systematic treatment and
  inverse proportion in year 8 (curriculum-notes: 6 idea, 8 systematic). Scale is met with maps in
  NMG/RZG from year 5–6 and calculated in year 6–7.
- **Romandie and Ticino:** PER and the Ticino plan treat proportionality ("proportionnalité",
  "proporzionalità") in cycle 2 with the same tables; the Romandie name for Dreisatz is the "règle de
  trois", often written as a table with the "passage à l'unité".
- **Tier:** all basic. Scales with enlargement and mixed units (mm and km) are the top level.

## 3. How understanding develops

1. Doubling and halving in a table with a picture (2 Gipfeli cost Fr. 3, 4 Gipfeli cost …).
2. Proportional tables with whole-number factors between columns; spotting the factor.
3. Deciding whether a table or situation is proportional at all.
4. Dreisatz through the unit with whole numbers, then with money (two decimal places).
5. Dreisatz where the unit value is a decimal or a fraction (7 kg for Fr. 9.80 → Fr. 1.40 per kg).
6. Scale: map → reality with 1 : 25 000 and 1 : 50 000, then reality → map, then finding the scale.
7. Inverse proportion: deciding direct or inverse, then the product rule.

**Item families per skill.** (L1, L2 … are difficulty levels.)

- `qty.prop.table` (answer `number`, money with `places: 2`; scene `table` with one asked cell "?"):
  L1 complete a column by doubling or halving; L2 factor 3 to 10 between columns, or the unit column;
  L3 two asked cells, factor not whole (4 → 6); L4 "Is this table proportional?" (`choice`: yes / no,
  with additive tables y = x + c and multiplicative ones mixed).
- `qty.prop.rule3` (`number`; scene `double-line` for the first items, then text only): L1 unit value
  whole (3 Hefte Fr. 6 → 5 Hefte); L2 money with 5-Rappen amounts; L3 unit value is a decimal with two
  places; L4 word problems where the student must choose which quantity goes first (recipe for 4
  people, cooking for 6).
- `qty.scale` (`number` with a unit label; finding the scale as `number` n behind a fixed "1 :"):
  L1 map → reality at 1 : 25 000 or 1 : 50 000 in m; L2 answer in km; L3 reality → map in cm; L4 find
  n from map length and real length; L5 (extended) enlargement 10 : 1 and plans 1 : 100, 1 : 50.
- `qty.prop.inverse` (`number`; `choice` for direct / inverse / neither): L1 decide direct or inverse;
  L2 product rule with whole numbers (workers, sharing cost); L3 the unknown is x, not y; L4 mixed
  direct and inverse word problems.

## 4. Models and representations

| Model | Scene | Shows well | Breaks down |
|---|---|---|---|
| Table with arrows between columns | `table` | The same operator on both rows; the unit column; adding columns | Hides that the situation must be proportional at all |
| Double number line | `double-line` | Both quantities on parallel scales, 0 aligned with 0; the Dreisatz steps as jumps | Inverse proportion (the lower line would run backwards) |
| Graph through the origin | `plane` | Proportional = straight line through (0, 0); y = x + 3 visibly misses 0 | Reading exact values needs a fine grid |
| Map with a scale bar | `chart`/picture *(new scene needed: map strip with scale bar)* | Measuring with a ruler, then converting; the scale bar of the Landeskarte | Small maps make measuring inexact; give lengths in the text |
| Rectangle of constant area | `area-model` | Inverse: 4 × 6 = 3 × 8 = 24, same total work | Only whole-number pairs look clean |

## 5. Strategies and procedures

- **Operator in the table** (first): find the factor between columns and apply it to the other row.
- **Unit value (Schluss auf die Einheit):** divide to 1, then multiply. Safe, always works; teach as the
  standard Dreisatz with three lines of text.
- **Common divisor:** 6 → 9 through 3, not through 1, keeps numbers whole.
- **Factor k across rows:** y = k · x, with k as price per kg or m per cm. Best for scale (k = n) and the
  bridge to linear functions.
- **Inverse:** first ask "more of x means more or less of y?"; then keep the product x · y fixed.
- **Scale:** convert the map length to cm, multiply by n, then convert cm → m → km (: 100, : 1000).
  Shortcut for the Landeskarte: 1 cm ≙ 250 m at 1 : 25 000, 4 cm ≙ 1 km.

## 6. Typical mistakes

| Tag | Example | Thinking behind it | What helps |
|---|---|---|---|
| `qty.prop.table.additive` | 2 kg → Fr. 5, 6 kg → Fr. 9 | Adds the difference of x (4) to y instead of multiplying | Double line: 6 kg is three times 2 kg, so three times the price |
| `qty.prop.table.operator-inverted` | 2 → 6, 6 → 2 instead of 18 | Divides by the factor where it should multiply | "More kg, more or less money?" |
| `qty.prop.table.constant-difference` | Calls 1 → 4, 2 → 5, 3 → 6 proportional | Even growth taken for proportional | Check doubling: 2 → 5, but 4 → 7, not 10; (0, 3) is in the table |
| `qty.prop.rule3.unit-only` | 3 kg Fr. 7.20, 5 kg? → 2.40 | Stops after the step to 1 | Write all three lines of the Dreisatz |
| `qty.prop.rule3.inverted` | 3 kg Fr. 7.20, 5 kg? → 4.32 | Uses 7.20 : 5 · 3, the ratio the wrong way round | Estimate: 5 kg must cost more than 3 kg |
| `qty.prop.rule3.additive` | 3 kg Fr. 7.20, 5 kg? → 9.20 | Adds 2 because 2 kg more | Double line with 1 kg steps |
| `qty.scale.unit-not-converted` | 4 cm at 1 : 25 000 in m → 100 000 | Answers in cm though m are asked | Unit chain cm → m → km written next to the answer |
| `qty.scale.unit-step-wrong` | 4 cm at 1 : 25 000 in m → 10 000 or 100 | Divides by 10 or by 1000 instead of 100 for cm → m | "1 m = 100 cm"; the Landeskarte check: 4 cm ≙ 1 km |
| `qty.scale.direction-swapped` | 2 km real at 1 : 50 000, on the map? → 10 000 000 000 cm instead of 4 cm | Multiplies by n where dividing is needed | "Is the map bigger or smaller than reality?" |
| `qty.scale.units-mixed` | 2 cm on the map ≙ 1 km, scale? → 1 : 500 | Divides 1000 m by 2 cm without converting to the same unit | Convert both to cm first |
| `qty.prop.inverse.treated-direct` | 4 friends 6 h, 3 friends? → 4.5 h | Applies the direct Dreisatz | "Fewer helpers, more or less time?"; product rule |
| `qty.prop.inverse.additive` | 4 friends 6 h, 3 friends? → 7 h | One friend less, one hour more | Rectangle: 4 × 6 has to stay 24 |

Rules (pairs (x1, y1) given, x2 asked; k = y1 : x1; map length a cm, real length r, scale 1 : n):

- `qty.prop.table.additive`, `qty.prop.rule3.additive`: y1 + (x2 − x1).
- `qty.prop.table.operator-inverted`, `qty.prop.rule3.inverted`: y1 · x1 : x2 (kept only if it differs
  from the correct value and has at most two decimal places).
- `qty.prop.table.constant-difference`: `choice` items, the option "proportional" on a table that grows
  evenly but is not proportional (y = x + c or y = m · x + c, c ≠ 0); in `qty.prop.inverse` also
  "directly proportional" for such a table or the taxi with a base fee.
- Direct items inside `qty.prop.inverse` (L4) use `qty.prop.rule3.inverted` (y1 · x1 : x2, the product
  rule applied to a direct situation) and `qty.prop.rule3.additive`.
- `qty.prop.rule3.unit-only`: k.
- `qty.scale.unit-not-converted`: a · n (the value in cm) when m or km are asked; a · n : 100 when km are
  asked.
- `qty.scale.unit-step-wrong`: the correct value · 10 and : 10 (m asked); with km asked, a · n : 1000.
- `qty.scale.direction-swapped`: r (in cm) · n when the map length is asked; a : n when reality is asked.
- `qty.scale.units-mixed`: n′ = r (in m) : a (in cm), when it differs from n.
- `qty.prop.inverse.treated-direct`: y1 · x2 : x1. `qty.prop.inverse.additive`: y1 + (x1 − x2).
- A bug value equal to the correct value or an earlier bug is dropped.

## 7. Good problems

- **Numbers.** L1–L2 whole numbers up to 100 with factors 2–10. Money in Fr. with 5-Rappen steps
  (Swiss cash rounds to 5 Rp.). Unit values that come out at whole Rappen. Scale lengths on the map
  0.5 to 20 cm; real lengths that land on round m or km.
- **Satisfying results.** Unit prices that are familiar (Fr. 2.40 per kg apples); map distances that
  give whole km; inverse items where the new answer is whole.
- **Surface forms.** Table with "?"; double line with a gap; three-line Dreisatz with blanks; word
  problem; "is it proportional?" choice; map with a scale bar and a route.
- **Contexts.** Price per kg at the market or the Dorfladen; Gipfeli for the class; recipe for 4 people
  scaled to 6 (Älplermagronen, Zopf); Wanderkarte 1 : 25 000 for the Schulreise; school plan 1 : 100;
  Klassenlager bus cost shared among students (inverse); rations of hay for the cows lasting fewer days
  with more cows (inverse); paint for a fence.
- **Avoid.** Situations that are not really proportional presented as if they were (cooking time of a
  larger roast, discounts for bulk); n for scales not used in reality (1 : 37 000); inverse items with
  absurd numbers (60 painters); sale prices with "Aktion" that break proportionality unless the item
  asks exactly that.

## 8. Ways to explain it

**A. Double line (first choice).** "Kilograms on top, francs below. Both lines start at 0. Every jump on
top is the same jump below: three times as many kilograms, three times as many francs."

**B. Through the unit (Dreisatz).** "First find what one costs. 3 kg cost Fr. 7.20, so 1 kg costs a third
of that, Fr. 2.40. 5 kg cost five times as much, Fr. 12.00."

**C. Map as a shrunk world.** "At 1 : 25 000 everything is 25 000 times smaller. 1 cm on the map is 25 000
cm out there, which is 250 m. Four centimetres are a kilometre, the length of a 15-minute walk."

**D. Inverse as shared work.** "The fence needs 24 friend-hours. Four friends share them: 6 hours each.
Three friends: 8 hours each. The total work stays the same."

## 9. Vocabulary

| EN | DE | FR | IT | RM *(check all)* |
|---|---|---|---|---|
| proportional | proportional | proportionnel | proporzionale | proporziunal |
| inversely proportional | umgekehrt proportional | inversement proportionnel | inversamente proporzionale | proporziunal invers |
| proportional table | Proportionalitätstabelle | tableau de proportionnalité | tabella di proporzionalità | tabella da proporziunalitad |
| rule of three | Dreisatz | règle de trois | regola del tre | regla da trais |
| value for one unit | Wert für 1 (Schluss auf die Einheit) | passage à l’unité | riduzione all’unità | valur per ina unitad |
| factor | Faktor | facteur | fattore | factur |
| price per kilogram | Kilopreis | prix au kilo | prezzo al chilo | pretsch per kilo |
| scale | Massstab | échelle | scala | scala |
| map | Karte (Landeskarte) | carte (carte nationale) | carta (carta nazionale) | charta (charta naziunala) |
| plan (drawing) | Plan | plan | pianta | plan |

## 10. Open questions and sources

- LP21 codes: is MA.3.A.2 the right code for proportional calculation, or MA.3.C.3 alone? *(check on
  lehrplan21.ch)* The functional-relations competence is used here as for the topic row.
- Year placement: `qty.prop.table` at 5.7 is earlier than the curriculum-notes "6 (idea)"; Dreisatz at
  6.4 fits; scale at 6.6 or year 7? *(check)*
- Does the French-Swiss classroom write the scale as 1 : 25 000 or 1/25 000? Both appear on maps
  *(check with a PER teacher)*.
- Scale items need a map scene with a scale bar; until it exists, lengths are given in the text.
- Build deviations: `qty.prop.table` L3 asks one cell (one answer field), not two; there is no
  graph (`plane`) or area-model item, the brief used only `table` and `double-line`. Scale items give
  lengths in the text (no map scene). `qty.scale` L4 finds n only (typed after a fixed "1 :").
- Written from general knowledge of mathematics teaching and swisstopo map scales; not reviewed by a
  teacher.

## 11. Where it is used

| Years | Who | Situation | Numbers | Source |
|---|---|---|---|---|
| 5–6 | Everyday: a student at the market | Apples cost Fr. 3.60 per kg; how much for 1.5 kg? | 3.60 · 1.5 = Fr. 5.40 | common knowledge |
| 6–8 | Everyday: planning a Schulreise hike | Measures the route on the Landeskarte 1 : 25 000 | 18 cm on the map ≙ 4.5 km | swisstopo map scales |
| 6–9 | Trade: Köchin EFZ or Koch EFZ | Scales a recipe for 4 portions to 50 portions for a Lagerküche | 300 g flour for 4 → 3750 g for 50 | common knowledge |
| 7–9 | Trade: Zeichner EFZ Fachrichtung Architektur | Draws a floor plan at 1 : 50 and reads real lengths off it | 9 cm on the plan ≙ 4.50 m | common knowledge *(check)* |
| 7–9 | Trade: Detailhandelsfachfrau EFZ | Checks the shelf label that shows the price per 100 g for comparison | 250 g for Fr. 4.50 → Fr. 1.80 per 100 g | Swiss price labelling (Grundpreis) *(check)* |
| 8–9 | Trade: Landwirt EFZ | Works out how many days the hay lasts if the herd grows (inverse) | 12 cows 30 days → 15 cows 24 days | common knowledge |
| 8–9 | Profession after further schooling: Apothekerin or Arzt | Dose proportional to body weight | 10 mg per kg, 32 kg → 320 mg | common knowledge *(check)* |

- **Later mathematics.** Percent (`pct.calc`), linear functions (`fn.linear`), similarity and
  enlargement (`geo.enlarge`, `geo.similarity`).
