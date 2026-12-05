---
topic: data.statistics
title: Mean, median and range
title_de: Mittelwert, Median und Spannweite
area: MA.3
years: [5, 8]
lp21: [MA.3.C.2]
skills: [data.mean, data.median]
status: draft
---

## 1. The mathematics

A list of numbers (data, Daten) is summarised by one typical value and one measure of spread.

- **Mean (Mittelwert, Durchschnitt, arithmetisches Mittel).** The sum of all values divided by their
  number: for 4, 7, 7, 10 the mean is 28 : 4 = 7. It is the value every item would have if the total were
  shared out equally ("evening out", Ausgleichen). The mean need not be one of the values and need not be
  whole (4, 5, 7: mean 5.33…). Values of 0 count: 0 goals in a match is a match.
- **Missing value.** If the mean of n values is known, their sum is n · mean; a missing value is that sum
  minus the others.
- **Median (Zentralwert).** Sort the values; the median is the middle one (n odd) or the mean of the two
  middle ones (n even): 3, 5, 8, 20, 40 → 8; 3, 5, 8, 20 → 6.5. Half the values are at most the median,
  half at least.
- **Range (Spannweite).** Largest minus smallest value: 40 − 3 = 37. It measures spread, not size.
- **Outliers (Ausreisser).** One extreme value moves the mean a lot but the median hardly: 3, 5, 8, 20,
  400 has mean 87.2 and median 8. This is why the median is preferred for incomes or rents.

## 2. Place in the curriculum

- **Before:** semi-written division (`num.div1.semi`) and dividing a decimal by a whole number
  (`dec.div.whole`) for the mean; comparing decimals (`dec.compare`) for sorting; reading tables and
  charts (`data.charts`).
- **After:** statistics in cycle 3 and upper secondary (box plots, standard deviation); weighted means
  (grade averages with different weights); probability as long-run frequency.
- **School year:** the mean in year 6 with small lists; mean and median with range and outliers in
  year 8 (curriculum-notes: 6 mean, 8 median). The skill row places `data.median` at 7.6.
- **Tier:** basic. Weighted means and choosing the "right" average for a situation are top levels.

## 3. How understanding develops

1. Evening out towers of cubes: 3, 5, 7 cubes become 5, 5, 5.
2. Mean as sum : number with whole results; then results with one decimal.
3. Mean with a 0 in the list; mean of values in a table or chart.
4. Missing value from a known mean.
5. Median of an odd-length sorted list, then unsorted, then even length.
6. Range; comparing two groups by median and range; effect of an outlier on mean and median.

**Item families per skill.** (L1, L2 … are difficulty levels.)

- `data.mean` (answer `number`, `places` up to 2 where the mean is not whole; scene `chart` of type
  column for L1, `table` for L3): L1 3 to 5 whole values, whole mean (evening-out picture);
  L2 5 to 8 values, mean with one decimal; L3 values from a table or chart, including 0;
  L4 a missing value from the mean; L5 decimals (times in s, lengths in m) and the mean of two groups
  combined (extended).
- `data.median` (`number`; `choice` for "mean or median?"): L1 odd n, list given sorted; L2 odd n,
  unsorted; L3 even n, median halfway between; L4 range; L5 with an outlier: which value changes more,
  the mean or the median (`choice`), or which average describes the data better.

## 4. Models and representations

| Model | Scene | Shows well | Breaks down |
|---|---|---|---|
| Towers of cubes evened out | `chart` (column) with moving blocks *(new: drag to even out)* | The mean as fair sharing; why the sum matters | Non-whole means |
| Column chart with a mean line | `chart` (column) | Bars above the line fill the gaps below it | Large data sets |
| Sorted values on a number line | `number-line` | Median as the middle point; range as the length; outliers far away | Many equal values pile up |
| Table with a sum row | `table` | Sum and count side by side | Hides the spread |
| Balance on a beam | none (text) | Mean as balance point (extended) | Abstract for year 6 |

## 5. Strategies and procedures

- **Mean:** add all values (count them while adding), divide by the count. Check: the mean lies between
  the smallest and the largest value.
- **Evening out (mental):** pick a guess, add the differences above and below; if they cancel, the guess
  is the mean (6, 8, 10: guess 8, −2 and +2).
- **Missing value:** sum needed = count · mean; subtract the known values.
- **Median:** sort first (write the sorted list), cross off from both ends; two left over means take the
  value halfway.
- **Range:** largest minus smallest, after sorting.

## 6. Typical mistakes

| Tag | Example | Thinking behind it | What helps |
|---|---|---|---|
| `data.mean.sum-only` | 4, 7, 7, 10 → 28 | Stops after adding | "Share the 28 fairly among 4" |
| `data.mean.zero-skipped` | Goals 2, 0, 3, 0, 5 → 10 : 3 = 3.33 | Leaves out the zeros when counting | A match with 0 goals is still a match: 5 values |
| `data.mean.wrong-count` | 5 values, sum 30 → 30 : 4 = 7.5 | Miscounts the values (one too few) | Number the values while adding |
| `data.mean.median-given` | 2, 3, 4, 11 → 3.5 | Takes the middle as the mean | Mean = sum : count; here 20 : 4 = 5 |
| `data.mean.missing-as-mean` | Mean 6 of 4, 5, ? → 6 (correct 9) | Thinks the missing value equals the mean | Three values with mean 6 make 18 together: 18 − 4 − 5 = 9 |
| `data.mean.mean-of-means` | Group A: 4 children, mean 3.2 m; group B: 6, mean 3.7 m → 3.45 (correct 3.5) | Averages the two means although the groups differ in size | Work out each group's sum first: 12.8 + 22.2 = 35, then 35 : 10 |
| `data.median.unsorted` | 7, 2, 9, 4, 5 → 9 | Takes the middle of the list as written | Sort first: 2, 4, 5, 7, 9 |
| `data.median.even-one-middle` | 3, 5, 8, 20 → 5 | Picks one of the two middle values | Halfway between 5 and 8 is 6.5 |
| `data.median.position` | 5 values → 3 | Gives the position of the middle, not its value | "The 3rd value is …" |
| `data.median.range-as-max` | Range of 3, 5, 8, 20 → 20 | Gives the largest value | Range = largest − smallest |
| `data.median.mean-given` | 3, 5, 8, 20 → 9 | Computes the mean when the median is asked | Median: sort and take the middle |

Rules (values x₁ … xₙ as given, sorted s₁ ≤ … ≤ sₙ, sum S, mean M, z = number of zeros):

- `data.mean.sum-only`: S. `data.mean.zero-skipped`: S : (n − z) when z > 0.
  `data.mean.wrong-count`: S : (n − 1). `data.mean.median-given`: the median, when it differs from M.
  `data.mean.missing-as-mean`: M, when the correct missing value differs from M.
  `data.mean.mean-of-means`: the plain mean of the group means (two-groups items).
- `data.median.unsorted`: the middle of x in the given order (mean of the two middle ones for even n),
  when the list is not sorted. `data.median.even-one-middle`: s(n/2) and s(n/2 + 1) for even n.
  `data.median.position`: (n + 1) : 2. `data.median.range-as-max`: sₙ (range items).
  `data.median.mean-given`: M.
- Bug values with more than two decimals are kept only when the item allows rounding to two places
  (the input then accepts 3.33 for 10 : 3) *(check with the answer checker)*. A bug equal to the
  correct value or to an earlier bug is dropped.

## 7. Good problems

- **Numbers.** L1–L2: 3 to 8 values up to 100, means whole or with one decimal (choose the sum as a
  multiple of n, or of n : 10). Medians from lists of 5 to 10 values. Ranges up to 100.
- **Satisfying.** Means that land on a value nobody had; medians unchanged when the largest value grows
  a lot; evening-out pictures that work exactly.
- **Surface forms.** Bare list; table; column chart with values; missing value; "mean or median?"
  `choice` with a reason.
- **Contexts.** Rainfall in mm over a week; temperatures in Lugano and Davos; points in a game of
  Unihockey; jump distances at the Sporttag; pocket money (anonymous); minutes of reading per day;
  heights of sunflowers; apples per tree in a Hochstamm orchard.
- **Avoid.** Grades or weights of named classmates; rankings of children; incomes before year 8;
  means with endless decimals at L1–L3.

## 8. Ways to explain it

**A. Evening out (first choice).** "Three towers of 3, 5 and 7 cubes. Take one cube from the 7 and put it
on the 3. Now all three are 5. The mean is 5."

**B. Sharing a total.** "The four of you collected 28 kg of paper together. If everyone had collected the
same, each would have 28 : 4 = 7 kg. That is the mean."

**C. Middle of the line.** "Stand in a row from smallest to tallest. The child in the middle is the
median: half are smaller, half are taller. A very tall visitor at the end does not change who stands in
the middle."

## 9. Vocabulary

| EN | DE | FR | IT | RM *(check all)* |
|---|---|---|---|---|
| data | Daten | données | dati | datas |
| value | Wert | valeur | valore | valur |
| mean | Mittelwert (Durchschnitt) | moyenne | media | media |
| median | Median (Zentralwert) | médiane | mediana | median |
| range | Spannweite | étendue | campo di variazione | spanna |
| outlier | Ausreisser | valeur extrême *(check)* | valore anomalo | valur extrema |
| sum | Summe | somme | somma | summa |
| number of values | Anzahl Werte | effectif | numero di dati | dumber da valurs |
| to sort | ordnen | ranger | ordinare | ordinar |
| to even out | ausgleichen | égaliser | pareggiare | egualisar |

## 10. Open questions and sources

- The topic row says years [5, 8], but its first skill (`data.mean`) is at 6.2. Years [6, 8] fits
  *(check)*.
- `data.median` at 7.6 against the curriculum-notes' year 8 *(check)*. Its prerequisite `data.mean` is
  not needed for the median itself (sorting is), but the mean-or-median items need it.
- "Störenfried" or "Ausreisser" (curriculum-notes, word question) *(check)*.
- LP21 MA.3.C.2 *(check)*. Written from general knowledge; not reviewed by a teacher.

## 11. Where it is used

| Years | Who | Situation | Numbers | Source |
|---|---|---|---|---|
| 6–8 | Everyday: a student before the Sporttag | Mean of her three long jumps | 3.10, 3.35, 3.25 m → 3.23 m | common knowledge |
| 6–9 | Everyday: a student checking her own marks | Mean of her maths marks to see her term mark | 4.5, 5, 5.5, 4 → 4.75 | Swiss 1–6 marking scale |
| 7–9 | Trade: Landwirtin EFZ | Mean milk yield per cow per day over a week | 7 days summed : 7 | common knowledge *(check typical litres)* |
| 7–9 | Trade: Polymechaniker EFZ | Measures 5 parts, takes the mean and the range to check the machine | 20.02, 19.98, 20.01, 20.00, 19.99 mm → mean 20.00, range 0.04 | common knowledge |
| 8–9 | Profession after further schooling: Sozialarbeiter or Ökonomin | Quotes the median rent because a few luxury flats raise the mean | median Fr. 1500, mean Fr. 1700 | BFS publishes median wages and rents *(check)* |

- **Later mathematics.** Spread (standard deviation), box plots, probability as long-run frequency.
