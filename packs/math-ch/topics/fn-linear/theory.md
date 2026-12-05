---
topic: fn.linear
title: Linear functions
title_de: Lineare Funktionen
area: MA.3
years: [7, 9]
lp21: [MA.3.C.3]
skills: [fn.table, fn.graph.read, fn.slope, fn.equation]
status: draft
---

## 1. The mathematics

A function assigns to every input x exactly one output y. It can be given as a rule in words, a table of
values (Wertetabelle), a graph (Graph) or an equation. A function is **linear** when it has the form
y = mx + q: equal steps in x give equal steps in y.

- **Slope (Steigung) m.** When x grows by 1, y grows by m. Between any two points
  m = (y₂ − y₁) : (x₂ − x₁), the rise over the run of a slope triangle (Steigungsdreieck). m > 0 rises,
  m < 0 falls, m = 0 is horizontal. In the table: if x goes up in steps of 2, y goes up in steps of 2m.
- **Intercept (y-Achsenabschnitt) q.** The value of y at x = 0, where the line crosses the y-axis.
- **Proportional case.** q = 0 gives y = mx, a line through the origin: the proportional functions of
  `qty.proportion`, with m as the value for one unit.
- **Why the graph is straight.** Every slope triangle with run 1 has rise m, so all points lie on one
  line; conversely any non-vertical line has a constant slope.
- **Equation from two points.** m from the two points; then q = y₁ − m · x₁. Check with the second point.
- **Notation.** German Switzerland and Ticino write y = mx + q (also f(x) = mx + q); Romandie usually
  writes f(x) = ax + b and calls it "fonction affine", keeping "fonction linéaire" for y = ax
  *(check with PER textbooks)*. English textbooks write y = mx + c. The app shows y = mx + q in
  de-CH, it-CH, rm and en, and y = ax + b in fr-CH *(proposal)*; answers only use x and y.

## 2. Place in the curriculum

- **Before:** evaluating terms with negative numbers (`term.evaluate`); points in all four quadrants
  (`geo.coord.read4`); proportional tables and the Dreisatz (`qty.prop.rule3`); solving linear
  equations (`eq.linear`) for q and for intersections.
- **After:** systems of linear equations, graphically (`eq.systems`); quadratic functions; rates of
  change in physics and economics; linear models in statistics.
- **School year:** Wertetabellen of simple rules in year 7; graphs in 7–8; slope and intercept in 8;
  equations of lines in 8–9 (curriculum-notes: 8–9, unsure).
- **Tier:** tables and reading graphs are basic; slope with fractions and equations through two points
  are the top level and partly extended at the lower Sek levels *(check)*.

## 3. How understanding develops

1. Completing a table from a rule in words ("double and add 1"), x from 0 to 5.
2. Tables from y = mx + q with negative x and negative m.
3. Plotting the table as points, seeing they lie on a line; reading y for a given x off a graph.
4. Reading x for a given y; rising or falling; where the line crosses the y-axis.
5. Slope from a graph with run 1, then with a slope triangle of run 2 or 3 (fractional m).
6. Equation y = mx + q from a graph, then from a table, then from two points.

**Item families per skill.** (L1, L2 … are difficulty levels.)

- `fn.table` (answer `number`; scene `table` with x and y rows, one or two cells "?"):
  L1 y = mx + q with m, q from 1 to 5 and x from 0 to 6; L2 x values not consecutive (0, 2, 5, 10);
  L3 negative x or m; L4 find x for a given y; L5 continue a table given without its rule (the step
  per column).
- `fn.graph.read` (`number`; scene `plane` with one line, grid with step 1, 2 or 5):
  L1 y at a given x, grid step 1; L2 x at a given y; L3 grid step 2 or 5, values between labels;
  L4 rising, falling or constant (`choice`); L5 which of three lines belongs to a table (`choice`).
- `fn.slope` (m as `fraction`, `mixed: forbid`, integers accepted; q as `number`; scene `plane` with a
  slope triangle for L1–L2): L1 m from a graph with run 1; L2 q from a graph; L3 m with a run of 2 or 3
  (m = 2/3, −1/2); L4 m from a table or two points; L5 m and q from y = mx + q written as y = q + mx or
  2y = 4x + 6.
- `fn.equation` (`expression`, `collected: true`, input labelled "y ="; the student types 2x + 1):
  L1 from a graph with whole m and q; L2 from a table containing x = 0; L3 from slope and one point;
  L4 from two points (whole m); L5 (extended) two points with fractional m, or a word problem (taxi:
  Fr. 6 base fee and Fr. 3.50 per km).

## 4. Models and representations

| Model | Scene | Shows well | Breaks down |
|---|---|---|---|
| Wertetabelle with step arrows | `table` | Constant step = slope; the column x = 0 gives q | Gaps in x hide the step |
| Graph on a grid | `plane` | Straight line, rising or falling, crossing point with the y-axis | Reading between grid lines; axis scales other than 1 |
| Slope triangle | `plane` (segments) | Rise over run as a picture; same slope for big and small triangles | Run counted in grid squares, not in axis units |
| Machine with a rule (input → output) | none (text, `table`) | Function as a process; one input, one output | Does not show linearity |
| Real story (taxi fare, phone plan, candle burning down) | `plane` + text | Meaning of m (per km) and q (base fee) | Discrete situations drawn as continuous lines |

## 5. Strategies and procedures

- **Table from rule:** substitute x, use brackets for negative x: y = 2 · (−3) + 1 = −5.
- **Table without rule:** find the step for Δx = 1 first, then go back to x = 0 for q.
- **Read a graph:** go along the x-axis to the value, up or down to the line, across to the y-axis; read
  the axis labels, not the number of squares.
- **Slope:** pick two grid points on the line, run to the right, then up (+) or down (−); m = rise : run.
- **Equation:** read q at x = 0, m with a slope triangle, write y = mx + q; check with one more point.
  From two points: m first, then q = y₁ − m · x₁.

## 6. Typical mistakes

| Tag | Example | Thinking behind it | What helps |
|---|---|---|---|
| `fn.table.negative-x-sign` | y = 3x + 2, x = −2 → 8 | Drops the sign of x | Brackets: 3 · (−2) + 2 = −4 |
| `fn.table.added-first` | y = 2x + 1, x = 3 → 8 | Computes 2 · (3 + 1) | Punkt vor Strich; the machine does "times 2" first |
| `fn.table.step-per-cell` | y = 2x, x: 0, 2, 5 and y: 0, 4, ? → 6 | Adds the step m per column, whatever the gap in x | Arrows above the x row: + 3, so + 6 below |
| `fn.graph.read.axes-swapped` | y at x = 4 on y = x + 2 → 2 | Finds 4 on the y-axis and reads x | "Start on the x-axis" |
| `fn.graph.read.grid-count` | Grid step 5, point at 15 → 3 | Counts squares instead of reading labels | Read the axis numbers |
| `fn.slope.run-over-rise` | Rise 3, run 1 → 1/3 | Divides run by rise | "Steps up per step right" |
| `fn.slope.sign-lost` | Falling line, 2 down per 1 right → 2 | Ignores the direction | Rising = positive, falling = negative |
| `fn.slope.rise-only` | Rise 4 over run 2 → 4 | Counts only the rise | Slope triangle with the run labelled |
| `fn.slope.x-intercept` | y = 2x − 6, q? → 3 | Reads where the line crosses the x-axis | q is where x = 0 |
| `fn.equation.m-q-swapped` | m = 2, q = 3 → y = 3x + 2 | Puts the intercept in front of x | Check the point (0, 3) |
| `fn.equation.q-sign` | Line through (0, −3), m = 2 → y = 2x + 3 | Loses the sign of q | Read q with its sign on the axis |
| `fn.equation.point-as-q` | m = 2 through (1, 5) → y = 2x + 5 | Takes the y of any point as q | Check: at x = 1 it would give 7 |

Rules (line y = mx + q, x value x₀, grid step g, slope triangle rise r and run d, point (x₁, y₁)):

- `fn.table.negative-x-sign`: m · |x₀| + q when x₀ < 0. `fn.table.added-first`: m · (x₀ + q), q ≠ 0.
- `fn.table.step-per-cell`: the previous cell's y + m, when its x gap is not 1.
- `fn.graph.read.axes-swapped`: (x₀ − q) : m, when whole. `fn.graph.read.grid-count`: correct : g, g ≠ 1.
- `fn.slope.run-over-rise`: d : r. `fn.slope.sign-lost`: −m when m < 0. `fn.slope.rise-only`: r when
  d ≠ 1. `fn.slope.x-intercept`: −q : m, when it differs from q.
- `fn.equation.m-q-swapped`: q · x + m. `fn.equation.q-sign`: m · x − q, q ≠ 0.
  `fn.equation.point-as-q`: m · x + y₁, x₁ ≠ 0. Equations are compared as polynomials, so 1 + 2x is
  correct and "2x+1" typed with "y =" in front is read *(check the parser)*.

## 7. Good problems

- **Numbers.** m from −5 to 5 (fractions with run 2, 3, 4 at L3+), q from −10 to 10, x from −6 to 10.
  Graph windows of about −10 to 10; grid steps 1, 2 or 5. Make the line pass through at least two grid
  points that are visible.
- **Satisfying.** Tables where the step jumps out; slope triangles at two places giving the same m; the
  check point landing exactly on the line.
- **Surface forms.** Table with "?"; graph with a question point; rule in words to table; graph to
  equation; equation to graph (`choice` among three lines); story to equation.
- **Contexts.** Taxi in Zürich or Lugano (base fee and price per km); a candle burning down 2 cm per
  hour (m < 0); a Zopf rising in the oven; temperature falling 6.5 °C per 1000 m up a mountain *(check)*;
  saving pocket money weekly from a starting amount; a phone subscription with a monthly fee.
- **Avoid.** Lines that never hit grid points; m and q both large so the line leaves the window; mixed
  meanings of q (m and q swapped in Romandie letters a, b).

## 8. Ways to explain it

**A. Steps in the table (first choice).** "Look at the y row: it goes up 3 each time x goes up 1. That 3
is the slope. Where x is 0, y is 2: that is where the line starts on the y-axis. So y = 3x + 2."

**B. Walk on the graph.** "Stand on the line. Take one step to the right; how many steps up do you need to
get back on the line? That number is m. Down means m is negative."

**C. Story first.** "The taxi costs Fr. 6 just for getting in, then Fr. 3.50 per km. That is
y = 3.5x + 6: q is the start price, m is the price per km."

## 9. Vocabulary

| EN | DE | FR | IT | RM *(check all)* |
|---|---|---|---|---|
| function | Funktion | fonction | funzione | funcziun |
| linear function | lineare Funktion | fonction affine | funzione lineare | funcziun lineara |
| proportional function | proportionale Funktion | fonction linéaire | funzione di proporzionalità diretta | funcziun proporziunala |
| table of values | Wertetabelle | tableau de valeurs | tabella di valori | tabella da valurs |
| graph | Graph | représentation graphique | grafico | grafic |
| slope | Steigung | pente (coefficient directeur) | pendenza (coefficiente angolare) | pendenza |
| y-intercept | y-Achsenabschnitt | ordonnée à l’origine | intercetta (ordinata all’origine) | intersecziun cun l’axa y |
| slope triangle | Steigungsdreieck | triangle de pente *(check)* | triangolo della pendenza *(check)* | triangul da pendenza |
| equation of a line | Geradengleichung | équation de droite | equazione della retta | equaziun da la lingia |
| coordinate system | Koordinatensystem | repère | sistema di riferimento cartesiano | sistem da coordinatas |

## 10. Open questions and sources

- French topic and skill names say "Fonctions linéaires"; in Romandie y = ax + b is a "fonction
  affine". "Fonctions affines" or "Fonctions linéaires et affines" may be the better name *(check)*.
- Should fr-CH display a and b instead of m and q? A content decision for the native reviewer (G4).
- `fn.equation` (basic) has `eq.linear` (extended) as a prerequisite; finding q only needs a one-step
  equation (`eq.onestep`) *(check)*.
- Year placement of `fn.table` at 7.6: rules with negative x need `int.mul`; is year 7 right? *(check)*
- **Build notes (2026-12-05).** Fractional slopes are typed as a term (`expression` without
  variables), since fraction boxes take no minus sign; whole slopes use a number box. Tables ask one
  cell at a time (one answer per item). `fn.graph.read` L4 asks rising/falling/constant from a graph
  or from the equation. In the q step of `fn.equation`, the `eq.onestep` sub-solution solves for x,
  not q. Story items of `fn.equation` L5: taxi, candle, savings.
- LP21 MA.3.C.3 for functional relations *(check on lehrplan21.ch)*. Not reviewed by a teacher.

## 11. Where it is used

| Years | Who | Situation | Numbers | Source |
|---|---|---|---|---|
| 7–9 | Everyday: a teenager comparing phone plans | Fixed monthly fee plus price per GB; which is cheaper? | y = 5x + 10 against y = 2x + 25: equal at 5 GB | common knowledge |
| 7–9 | Everyday: a taxi ride after a concert | Base fee plus price per km | y = 3.5x + 6; 8 km cost Fr. 34 | common knowledge *(check current tariffs)* |
| 8–9 | Trade: Elektroinstallateurin EFZ | Offer = fixed travel fee plus hourly rate | y = 95x + 60 for x hours | common knowledge *(check rates)* |
| 8–9 | Trade: Fachmann Betriebsunterhalt EFZ | Water level of a basin falls a fixed amount per hour while draining | y = −0.25x + 2 (m, h) | common knowledge |
| 8–9 | Profession after further schooling: Bauingenieurin | Gradient of a road in percent is the slope times 100 | rise 8 m over 100 m: m = 0.08 = 8 % | common knowledge |

- **Later mathematics.** Systems of equations (`eq.systems`), regression lines, calculus (slope of a
  tangent).
