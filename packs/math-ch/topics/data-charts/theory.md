---
topic: data.charts
title: Tally charts, bar charts, tables and line graphs
title_de: Daten darstellen und lesen
area: MA.3
years: [1, 6]
lp21: [MA.3.C.1, MA.3.C.2]
skills: [data.tally, data.bar.read, data.table.read, data.line.read]
status: draft
---

## 1. The mathematics

Data answer a question ("How do we come to school?"). Counting how often each answer occurs gives its
frequency (Häufigkeit). Charts show these frequencies so they can be compared at a glance.

- **Tally chart (Strichliste).** One stroke per answer; every fifth stroke crosses the four before it,
  so a bundle (Fünferbündel) is 5. Count bundles in fives, then the single strokes: 3 bundles and 2
  strokes are 17.
- **Bar or column chart (Säulendiagramm, Balkendiagramm).** One bar per category; its height read
  against the scale on the axis is the frequency. Comparing heights compares frequencies; the difference
  of two heights answers "how many more". A pictogram (Bilddiagramm) is a bar made of symbols; a key
  says what one symbol stands for (one apple = 2 children).
- **Table (Tabelle).** Rows and columns with headings; a cell is found where a row and a column meet.
  Two-way tables have totals at the end of each row or column; a missing cell is the total minus the
  others.
- **Line graph (Liniendiagramm).** Values measured over time (temperature every 2 hours, height of a
  sunflower every week), points joined by lines. Joining is only meaningful when values in between
  exist; the slope of a segment shows how fast the value changes.
- **Scale.** An axis can count in steps of 1, 2, 5, 10 or more; a value between two grid lines is read
  by halving the step. A chart whose axis does not start at 0 exaggerates differences.

## 2. Place in the curriculum

- **Before:** counting to 20 (`num.count20`); subtraction to 100 (`num.sub100.nocross`) for "how many
  more"; mental addition to 1000 for totals (`num.addsub1000.mental`); first-quadrant coordinates
  (`geo.coord.read1`) for line graphs.
- **After:** mean and median (`data.statistics`); probability from frequencies (`prob.chance`); graphs of
  functions (`fn.linear`); percent and pie charts (cycle 3, `pct.calc`).
- **School year:** tally charts and simple pictograms in year 1–2 (cycle 1, class surveys); column charts
  with a scale in year 2–3; tables in years 3–4 (timetables, results); line graphs in years 5–6.
- **Romandie and Ticino:** PER and the Ticino plan collect and represent data from cycle 1 with the same
  chart types ("diagramme en bâtons", "istogramma") *(check)*.
- **Tier:** all basic. Drawing whole charts is not a skill here; items ask for one missing bar or cell.

## 3. How understanding develops

1. Sorting and counting pictures into a tally chart (year 1); reading a tally chart with bundles.
2. Pictograms with one symbol = 1, then column charts with a scale step of 1.
3. Comparing bars: most, least, how many more; totals.
4. Scales with step 2, 5, 10; pictogram keys with 2 or 10; bars ending between grid lines.
5. Tables: one cell, then sums and differences, then a missing cell from a total; timetables.
6. Line graphs: a value at a time, the time of a value, the largest rise; reading between points.

**Item families per skill.** (L1, L2 … are difficulty levels.)

- `data.tally` (year 1.6, young-learner rules; answer `number`, `choice` for most and least; scene
  `chart` of type tally, and pictures of objects to sort): L1 count a tally of up to 10 strokes; L2 up to
  20 with bundles of five; L3 count pictures (apples, pears, plums) and complete the missing row of the
  tally; L4 which has the most or the least (`choice`).
- `data.bar.read` (`number`, `choice`; scene `chart` of type column, pictogram or bar, with an asked
  bar): L1 value of one bar, scale step 1, up to 20; L2 most or least, how many more (difference up to
  20); L3 scale step 2, 5 or 10, values up to 100, pictogram key 2 or 10; L4 complete the asked bar from
  a total or a table; L5 totals across all bars.
- `data.table.read` (`number`; scene `table` with an asked cell "?"): L1 one cell in a table of 3 × 3;
  L2 a sum or difference of two cells; L3 a missing cell from a row or column total; L4 a timetable:
  departure, arrival, duration of a ride in min.
- `data.line.read` (`number`, `choice`; scene `chart` of type line): L1 value at a marked time; L2 the
  time when a value was reached, the highest or lowest point (`choice`); L3 change between two times;
  L4 grid step 2 or 5, values between grid lines; L5 (extended) temperatures below 0 °C.

**Young learners (`data.tally`, year 1.6).** All hints and feedback follow
[young-learners.md](../../../../docs/authoring/young-learners.md): at most 9 words per sentence and 16
per text. Examples: "Zähle zuerst die Fünferbündel." · "Ein Bündel sind 5 Striche." · "Zähle jetzt die
einzelnen Striche dazu." Every count is also given as pictures, and every text can be read aloud.

## 4. Models and representations

| Model | Scene | Shows well | Breaks down |
|---|---|---|---|
| Real objects sorted into rows | pictures + `chart` (tally) | Counting and sorting before abstraction | Many objects become crowded |
| Tally chart with bundles of 5 | `chart` (tally) | Fast counting in fives; collecting answers one by one | Comparing two rows needs counting |
| Pictogram with a key | `chart` (pictogram) | Bridge from objects to bars | Halves of symbols are hard to see |
| Column or bar chart | `chart` (column, bar) | Comparing at a glance; difference as the gap between tops | Scale steps above 1 must be read |
| Table | `table` | Exact values, two categories at once | No overview without reading every cell |
| Line graph | `chart` (line) | Change over time, trends, highest point | Meaningless for categories (favourite fruit) |

## 5. Strategies and procedures

- **Tally:** circle the bundles, count 5, 10, 15, then on by ones.
- **Bar value:** go from the top of the bar straight across to the axis (a ruler or the finger on the
  screen); read the number, check the step between labels.
- **How many more:** subtract the smaller value from the larger, or count the grid steps between tops
  and multiply by the step.
- **Table cell:** finger on the row heading, finger on the column heading, move both to where they meet.
- **Line graph change:** read both values first, then subtract; the steepest segment has the largest
  change per time step.

## 6. Typical mistakes

| Tag | Example | Thinking behind it | What helps |
|---|---|---|---|
| `data.tally.bundle-as-four` | 3 bundles, 2 strokes → 14 | Does not count the crossing stroke | "A bundle is 5 strokes"; count one bundle stroke by stroke |
| `data.tally.bundle-as-one` | 3 bundles, 2 strokes → 5 | Counts each bundle as one stroke | Point at each stroke in one bundle |
| `data.tally.least-for-most` | Picks the shortest row when the most is asked | Mixes up most and least | Read the question aloud; the longest row has the most |
| `data.bar.read.grid-count` | Scale step 5, bar to 20 → 4 | Counts grid lines instead of reading labels | Read the number at the end of the bar |
| `data.bar.read.key-ignored` | 6 symbols, key 1 symbol = 2 → 6 | Counts symbols, ignores the key | Count in twos: 2, 4, 6 … |
| `data.bar.read.difference-as-value` | 12 bike, 7 bus: how many more by bike? → 12 | Answers the value of the larger bar | Draw the gap between the bar tops |
| `data.bar.read.added-for-difference` | 12 bike, 7 bus: how many more? → 19 | Adds instead of comparing | "How many more" is the gap, not both together |
| `data.bar.read.between-lines-lower` | Bar ends halfway between 10 and 20 → 10 | Takes the grid line below | Halfway between 10 and 20 is 15 |
| `data.table.read.row-column-swapped` | Asked row Tuesday, column 2nd period; reads row 2nd, column Tuesday | Swaps row and column in a square table | Both fingers on the headings |
| `data.table.read.missing-added` | Total 25, others 8 and 9; missing? → 42 | Adds the total to the others | "Together they make 25" |
| `data.line.read.axes-swapped` | "At 10 o'clock?" answers the time when the value is 10 | Reads from the wrong axis | Start at the time on the bottom axis |
| `data.line.read.value-for-change` | From 8 to 12 o'clock it rose from 4 to 11 °C; rise? → 11 | Gives the later value, not the change | Read both values, then subtract |
| data.line.read.below-zero (not built: the chart scene draws no values below 0) | −3 °C to 4 °C, rise? → 1 | Subtracts 3 from 4 | Thermometer: 3 steps up to 0, then 4 more |

Rules (values v, scale step g, key k, bundles b and single strokes e, total T):

- `data.tally.bundle-as-four`: 4b + e. `data.tally.bundle-as-one`: b + e (b ≥ 2).
  `data.tally.least-for-most`: the `choice` option with the opposite extreme.
- `data.bar.read.grid-count`: v : g (g ≠ 1). `data.bar.read.key-ignored`: v : k (k ≠ 1).
- `data.bar.read.difference-as-value`: the larger value. `data.bar.read.added-for-difference`: sum of
  both. `data.bar.read.between-lines-lower`: v − g : 2 when v is halfway.
- `data.table.read.row-column-swapped`: the cell at (column index, row index) when the table is square
  and the value differs. `data.table.read.missing-added`: T + the sum of the given cells.
- `data.line.read.axes-swapped`: the time at which the value equals the asked number, if unique.
  `data.line.read.value-for-change`: the later value. `data.line.read.below-zero`: b − |a| for a < 0 < b.

## 7. Good problems

- **Numbers.** Year 1: up to 20 in total, 3 to 4 categories. Year 2–3: up to 100, 4 to 6 categories,
  step 1, 2 or 5. Years 4–6: up to 1000 in tables, line graphs with 6 to 12 points.
- **Data that look real.** Class sizes of 18 to 25; birthdays per season; weather over two weeks of
  March (sun, clouds, rain, snow); temperatures for a day in Bern in May (8 °C at 6 h, 19 °C at 15 h);
  visitors to the school library per weekday; the sunflower growing about 10 to 20 cm a week.
- **Surface forms.** Count and fill in; read a value; compare; complete the asked bar or cell; timetable.
- **Contexts.** How we come to school (on foot, by bike, by bus, by Trottinett); favourite fruit; pets;
  the class garden; MeteoSchweiz temperatures; the Postauto timetable; a lost-property box sorted by
  kind; the school's paper-collection (Altpapiersammlung) in kg per class.
- **Avoid.** Data about weight, marks or ranks of named children; charts with an axis not starting at 0
  before L5; three-dimensional bars; line graphs for categories.

## 8. Ways to explain it

**A. From things to marks (first choice, year 1–2).** "Every apple gets one stroke. Four strokes, then
the fifth goes across. That makes a bundle of 5."

**B. Bars as stacks.** "Each bar is a tower of children. The taller the tower, the more children. To find
how many more, look at how far one tower sticks out above the other."

**C. Read the axis, not the squares.** "Look at the numbers on the side. Here they go 0, 5, 10, 15. One
square is 5 children, not 1."

**D. Lines tell a story.** "In the morning it was cold, the line goes up until afternoon, then down
again. Where the line is steepest, it got warmer fastest."

## 9. Vocabulary

| EN | DE | FR | IT | RM *(check all)* |
|---|---|---|---|---|
| tally chart | Strichliste | liste de pointage (tableau de comptage) | lista a tacche | glista da strivlas |
| bundle of five | Fünferbündel | paquet de cinq | gruppo di cinque | pachet da tschintg |
| column chart | Säulendiagramm | diagramme en bâtons | istogramma (diagramma a colonne) | diagram da columnas |
| bar chart (horizontal) | Balkendiagramm | diagramme à barres | diagramma a barre | diagram da travs |
| pictogram | Bilddiagramm | pictogramme | pittogramma | diagram da maletgs |
| key | Legende | légende | legenda | legenda |
| table | Tabelle | tableau | tabella | tabella |
| line graph | Liniendiagramm | diagramme en ligne | grafico a linee | diagram da lingias |
| axis | Achse | axe | asse | axa |
| frequency | Häufigkeit | effectif | frequenza | frequenza |
| survey | Umfrage | sondage | sondaggio | enquista |

## 10. Open questions and sources

- LP21 codes MA.3.C.1 and MA.3.C.2: which one holds data collection and charts in cycle 1? *(check on
  lehrplan21.ch)*
- Only reading is a skill; drawing a chart (a whole bar or a whole tally) is a form of L3–L4 items.
  A separate skill "Daten erheben und darstellen" may be wanted *(check with a teacher)*.
- `data.line.read` L5 uses temperatures below zero before `int.order` (year 7). Children know them from
  weather reports, but the skill graph does not list it; keep L5 extended or drop it.
- `data.bar.read` at 2.6: is reading scales in steps of 2 and 5 year 2 or year 3? *(check)*
- Written from general knowledge; not reviewed by a teacher.

## 11. Where it is used

| Years | Who | Situation | Numbers | Source |
|---|---|---|---|---|
| 1–3 | Everyday: a class choosing a Schulreise destination | Collects votes in a tally, the most votes wins | Zoo 9, lake 7, castle 6 | common knowledge |
| 3–6 | Everyday: a family checking the weather app | Reads the line of the day's temperatures to choose clothes | 7 °C at 7 h, 18 °C at 15 h | MeteoSchweiz app *(check)* |
| 4–6 | Everyday: a student taking the Postauto | Reads departure times in the timetable table | dep 07:12, arr 07:41, 29 min | common knowledge |
| 5–9 | Trade: Fachfrau Gesundheit EFZ | Enters temperature and pulse in the patient's chart and reads the trend | 37.2, 38.1, 38.6 °C over 3 days | common knowledge *(check)* |
| 6–9 | Trade: Detailhandelsfachmann EFZ | Reads weekly sales of a product from a bar chart to order stock | Mo 12, Tu 9, … Sa 31 | common knowledge |
| 7–9 | Profession after further schooling: Statistikerin at the Bundesamt für Statistik | Publishes tables and charts about population and transport | e.g. people per household | BFS publications |

- **Later mathematics.** Statistics (`data.statistics`), probability from frequencies (`prob.chance`),
  functions as graphs (`fn.linear`).
