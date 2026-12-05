---
topic: qty.speed
title: Speed
title_de: Geschwindigkeit
area: MA.3
years: [7, 8]
lp21: [MA.3.C.3, MA.3.A.2]
skills: [qty.speed.calc, qty.speed.convert]
status: draft
---

## 1. The mathematics

Speed (Geschwindigkeit) tells how much distance (Strecke, Weg) is covered per unit of time. At constant
speed, distance and time are proportional, and the speed is the factor: s = v · t, so v = s : t and
t = s : v. A speed of 80 km/h means 80 km in 1 h, 40 km in 30 min, 160 km in 2 h.

- **Average speed (Durchschnittsgeschwindigkeit).** On a real trip the speed changes; the whole distance
  divided by the whole time gives the average. It is not the mean of the speeds of the parts unless the
  parts take equal times (extended, see section 10).
- **Time in hours.** Minutes must be turned into hours before dividing: 30 min = 0.5 h,
  45 min = 0.75 h, 20 min = 1/3 h, 1 h 30 min = 1.5 h (not 1.3 h). Equivalently work in minutes and
  scale: 39 km in 90 min → 13 km in 30 min → 26 km in 60 min.
- **Units.** km/h for traffic, trains, bikes, hiking; m/s for running, wind and physics.
  1 m/s = 3600 m/h = 3.6 km/h. So km/h : 3.6 = m/s and m/s · 3.6 = km/h. Check: 36 km/h = 10 m/s.
- **Other rates.** The same structure holds for litres per minute, pages per hour, Fr. per kWh. These
  are word problems of `qty.prop.rule3`; this topic keeps to motion.

## 2. Place in the curriculum

- **Before:** Dreisatz (`qty.prop.rule3`); time units and durations (`qty.time.units`); dividing by a
  decimal (`dec.div`), since 1.5 h and 0.75 h are divisors; km ↔ m (`qty.length.km`).
- **After:** linear functions, where a distance-time graph is a line with slope v (`fn.linear`); physics
  in Natur und Technik (motion, m/s); equations with s, v, t (`eq.word`).
- **School year:** 7 for v = s : t with km/h, 8 for converting km/h ↔ m/s (curriculum-notes: km/h and m/s
  are cycle 3 units). PER treats "vitesse" in 10H–11H (years 8–9) *(check)*.
- **Tier:** basic. Average speed over parts with different speeds is extended.

## 3. How understanding develops

1. Speed as "how far in one hour": distances in whole hours (2 h at 60 km/h).
2. Half and quarter hours, by halving (30 min at 80 km/h = 40 km).
3. v = s : t and t = s : v with whole hours, then with 1.5 h, 0.75 h, 20 min.
4. Times given as h and min; answer in min or in h with decimals.
5. Converting km/h ↔ m/s with the factor 3.6; comparing a sprinter with a cyclist.
6. Comparing speeds given in different units or with different times (who is faster?).

**Item families per skill.** (L1, L2 … are difficulty levels.)

- `qty.speed.calc` (answer `number` with a unit label km, km/h, h or min; scene `double-line` with km on
  top and h below for L1–L2, `table` with "?" for L3):
  L1 distance from speed and whole hours; L2 distance or speed with 30, 15 or 45 min;
  L3 speed from distance and a time in h and min (1 h 30 min, 2 h 20 min), answer in km/h;
  L4 time from distance and speed, answer in min (or as "h" and "min" in two number inputs);
  L5 "who is faster?" with different distances and times (`choice`), or a timetable segment of a train.
- `qty.speed.convert` (`number`, `places` up to 1): L1 m/s → km/h with whole results (5, 10, 20 m/s);
  L2 km/h → m/s with multiples of 3.6 (18, 36, 72, 90 km/h); L3 from a time over a distance to m/s and
  then km/h (100 m in 12.5 s); L4 (extended) compare an animal in km/h with a car in m/s (`choice`).

## 4. Models and representations

| Model | Scene | Shows well | Breaks down |
|---|---|---|---|
| Double number line, km over h | `double-line` | Speed as the km at the 1 h mark; halving to 30 min; the Dreisatz steps | Times like 2 h 20 min need many marks |
| Table distance / time | `table` | Proportional pairs; "?" in either row | Hides the unit of the factor |
| Distance-time graph | `plane` | Steeper line = faster; stops as flat parts | Average speed of a trip with stops needs care |
| Clock or timetable | `table` | Real departure and arrival times (SBB) give the duration | Reading the timetable is a skill of its own (`data.table.read`) |
| Triangle s over v · t | none (text) | Memory aid for the three formulas | Used without understanding; teach after the double line |

## 5. Strategies and procedures

- **Through 1 hour** (first): "How far in one hour?" with the Dreisatz. Works for every item.
- **Formula** v = s : t after the time is in hours. Faster once minutes → hours is secure.
- **Work in minutes:** for items with 20 or 40 min, scale through 10 min or 20 min instead of using
  1/3 h as a decimal.
- **Convert speed:** remember 3.6; check with the fact pair 36 km/h = 10 m/s. Larger in km/h,
  smaller in m/s.
- **Estimate:** walking 4–5 km/h, cycling 15–20 km/h, a car in town 50 km/h, an Intercity 100–200 km/h.

## 6. Typical mistakes

| Tag | Example | Thinking behind it | What helps |
|---|---|---|---|
| `qty.speed.calc.minutes-as-decimal` | 39 km in 1 h 30 min → 30 km/h | Writes 1 h 30 min as 1.30 h | Double line: 30 min is half an hour, 0.5 h |
| `qty.speed.calc.minutes-as-hours` | 30 km in 45 min → 0.67 or 1350 | Divides or multiplies by 45 as if it were hours | "45 min is less than one hour, so the speed is more than 30 km/h" |
| `qty.speed.calc.multiplied` | 120 km in 2 h, speed? → 240 km/h | Multiplies s and t | Read the unit: km per h means km divided by h |
| `qty.speed.calc.divided-wrong-way` | 120 km at 80 km/h, time? → 0.67 h | Divides v by s | Estimate: more km than per hour, so more than 1 h |
| `qty.speed.calc.time-as-decimal-answer` | 150 km at 100 km/h → "1.30 h" for 1 h 30 min | Writes 1.5 h in the clock form | Answer in min or as h and min |
| `qty.speed.convert.wrong-direction` | 72 km/h → 259.2 m/s | Multiplies by 3.6 instead of dividing | m/s numbers are smaller than km/h numbers |
| `qty.speed.convert.by-60` | 72 km/h → 1.2 m/s | Divides by 60 (minutes) instead of 3600 and then · 1000 | One hour has 3600 s; 36 km/h = 10 m/s |
| `qty.speed.convert.length-only` | 72 km/h → 72 000 m/s | Converts km to m but not h to s | Write both units: 72 000 m per 3600 s |

Rules (distance s, speed v, time t = h hours and m minutes, converted speed x):

- `qty.speed.calc.minutes-as-decimal`: with t′ = h + m : 100, s : t′ (speed asked) or v · t′ (distance
  asked); only when m ≠ 0 and the result has at most two decimal places.
- `qty.speed.calc.minutes-as-hours`: s : m and s · m when the time is only minutes.
- `qty.speed.calc.multiplied`: s · t when v is asked; `qty.speed.calc.divided-wrong-way`: v : s when t is
  asked (in h), t : s when v is asked.
- `qty.speed.calc.time-as-decimal-answer`: time items answered in h: h + m : 100 for a correct t of h h
  m min (1.3 for 1.5).
- `qty.speed.convert.wrong-direction`: x · 3.6 (km/h → m/s asked) or x : 3.6 (m/s → km/h asked).
- `qty.speed.convert.by-60`: x : 60 or x · 60. `qty.speed.convert.length-only`: x · 1000 or x : 1000.
- Build additions (phase 9): `qty.speed.calc.minutes-as-hours` also for a distance asked with a time
  of minutes only (v · m and v : m). `qty.speed.calc.time-as-decimal-answer` also for time answers in
  min or in h and min: the decimal places of the hours read as minutes (0.75 h → 75 min,
  1.5 h → 1 h 50 min). In "who is faster?" items (choice) a wrong choice carries
  `qty.speed.calc.minutes-as-decimal` when the speeds with t′ = h + m : 100 pick it, and in the
  extended km/h-against-m/s comparison `qty.speed.convert.wrong-direction` when dividing the m/s by
  3.6 picks it. Number bugs are only listed when they have at most two decimal places (three for
  `qty.speed.convert.*`), so a student could type them.
- A bug equal to the correct value or an earlier bug is dropped.

## 7. Good problems

- **Numbers.** Distances 1 to 600 km; times from 10 min to 6 h with minutes in steps of 5 (5, 10, 15, 20,
  30, 40, 45); speeds from realistic ranges. Results whole or with one decimal. Convert items: multiples
  of 3.6 in km/h (18, 36, 54, 72, 90, 108).
- **Satisfying.** Times that make the minutes trap visible (1 h 30 min, 2 h 15 min); results that land
  on a familiar speed limit (50, 80, 120 km/h).
- **Surface forms.** Bare (v = ? with s and t given); double line with "?"; timetable segment (Zürich HB
  dep 08:02, Bern arr 08:58, with the rail distance from the SBB *(check)*); distance-time graph; comparison.
- **Contexts.** Schulweg by bike; hiking: Swiss yellow signposts give times, the hiking map gives
  km (4 km/h on the flat); Intercity and Postauto trips; a snail, a cheetah, a swift; the Engadiner
  Skimarathon (42 km) and the Zürich Marathon; a mountain railway; Lauberhorn downhill speeds.
- **Avoid.** Speeding and races on public roads as positive contexts; speeds that break physics or law
  (a bike at 80 km/h); trips across time zones; times with seconds and minutes mixed in one item before
  L5.

## 8. Ways to explain it

**A. How far in one hour (first choice).** "80 km/h means: if you keep going, you are 80 km further after
one hour. After half an hour, 40 km. After two hours, 160 km."

**B. Minutes are not decimals.** "An hour has 60 minutes, not 100. Half an hour is 30 minutes and 0.5 h.
So 1 h 30 min is 1.5 h. Write 1.30 h and the trip suddenly seems longer than it was by hours."

**C. Units tell the operation.** "km/h is read 'kilometres per hour' and means kilometres divided by
hours. 120 km in 2 h: 120 : 2 = 60 km/h."

**D. Converting with 3.6.** "In one second you go 10 m, so in one hour 3600 · 10 m = 36 000 m = 36 km.
10 m/s = 36 km/h. To go back, divide by 3.6."

## 9. Vocabulary

| EN | DE | FR | IT | RM *(check all)* |
|---|---|---|---|---|
| speed | Geschwindigkeit | vitesse | velocità | sveltezza |
| average speed | Durchschnittsgeschwindigkeit | vitesse moyenne | velocità media | sveltezza media |
| distance | Strecke (Weg) | distance | distanza | distanza |
| time (duration) | Zeit (Dauer) | durée | durata | durada |
| kilometres per hour | Kilometer pro Stunde | kilomètres par heure | chilometri all’ora | kilometers per ura |
| metres per second | Meter pro Sekunde | mètres par seconde | metri al secondo | meters per secunda |
| to convert | umrechnen | convertir | convertire | convertir |
| timetable | Fahrplan | horaire | orario | urari |
| faster / slower | schneller / langsamer | plus rapide / plus lent | più veloce / più lento | pli svelt / pli plaun |

## 10. Open questions and sources

- `qty.speed.calc` at 7.4 needs dividing by 1.5 or 0.75 (`dec.div`, 7.2); an alternative is to allow
  the minute route only and drop `dec.div` as a prerequisite *(check)*.
- Average speed over two parts (there and back at different speeds) is a classic trap (the mean of the
  speeds is wrong); left as an extended level or a later skill.
- Should time answers use a combined "h min" input? The answer kinds have none; two `number` inputs or an
  answer in minutes are used *(check with the answer spec when units arrive, PLAN.md 7.4)*.
- Distances between Swiss stations must be checked against the SBB timetable before use.
- Build (phase 9): time answers use the `compound` kind (h, min) or one `number` box with the unit h or
  min. The timetable segment of L5 is left out until rail distances are checked; L5 has the
  "who is faster?" comparison only. Converting L4 (animal against vehicle) is the extended level;
  animal speeds are rounded examples (cheetah 90–108, horse, hare, ostrich 54–72 km/h) *(check)*.
- PER year for "vitesse" *(check)*. Written from general knowledge; not reviewed by a teacher.

## 11. Where it is used

| Years | Who | Situation | Numbers | Source |
|---|---|---|---|---|
| 7–8 | Everyday: a student planning a bike trip | How long to the Badi 12 km away at 16 km/h? | 12 : 16 = 0.75 h = 45 min | common knowledge |
| 7–9 | Everyday: a family hike | Checks the signposted time against the map distance | 10 km at 4 km/h = 2 h 30 min | Swiss hiking signposts *(check the rule of 4.2 km/h)* |
| 7–9 | Trade: Lokführerin (Lokomotivführer Ausbildung, after an EFZ) | Keeps to the timetable on a stretch with a speed limit | 30 km at 120 km/h = 15 min | common knowledge *(check)* |
| 8–9 | Trade: Strassentransportfachmann EFZ | Plans a delivery route within the legal driving time | 360 km at an average 60 km/h = 6 h | common knowledge *(check driving-time rules)* |
| 8–9 | Profession after further schooling: Meteorologin | Converts wind speed between m/s and km/h for a warning | 25 m/s = 90 km/h | MeteoSchweiz units *(check)* |

- **Later mathematics.** Slope of a distance-time graph (`fn.slope`); motion in physics; equations with
  several unknowns in word problems.
