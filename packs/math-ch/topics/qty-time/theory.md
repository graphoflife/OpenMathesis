---
topic: qty.time
title: Time
title_de: Zeit
area: MA.3
years: [1, 5]
lp21: [MA.3.A.1, MA.3.A.2]
skills: [qty.clock.hours, qty.clock.minutes, qty.time.duration, qty.time.units]
status: draft
---

## 1. The mathematics

- **Units.** 1 d (Tag) = 24 h, 1 h = 60 min, 1 min = 60 s, 1 week = 7 d. Time is the one quantity
  children meet that is *not* decimal: bundles of 60 and 24, not 10 or 100.
- **Point in time vs duration.** "14:35" is a point in time (Zeitpunkt, Uhrzeit); "35 min" is a duration
  (Zeitdauer, Zeitspanne). A duration is the difference of two points: end − start.
- **Analogue clock.** The dial shows 12 hours, so the hour hand goes round twice a day. The minute hand
  goes round once an hour; each of the 12 numbers is 5 minutes further. The hour hand moves continuously:
  at 3:30 it is halfway between 3 and 4, at 3:45 three quarters of the way.
- **24-hour clock.** Afternoon and evening times add 12: 3 Uhr nachmittags = 15 Uhr. Switzerland writes
  timetables, school timetables and digital clocks in 24-hour form. The app writes "15:20" (as on SBB
  boards and digital clocks); "15.20 Uhr" is also common in Swiss texts and is shown in reading items.
  *(check which one textbooks use)*
- **Spoken time in school German** (Standarddeutsch, as taught in German-speaking Switzerland):
  3:15 "Viertel nach drei", 3:30 "halb vier", 3:45 "Viertel vor vier", 3:20 "zwanzig nach drei",
  3:35 "fünf nach halb vier". The trap: "halb vier" is half an hour *before* four. Dialect says
  "Viertel ab drü", "halbi vieri", "Viertel vor vieri"; the app shows school German only. French says
  "trois heures et quart / et demie", "quatre heures moins le quart"; Italian "le tre e un quarto / e
  mezza", "le quattro meno un quarto". Neither has the "halb vier" trap.
- **Duration across an hour:** go to the next full hour, then on: 9:45 → 10:00 is 15 min, → 10:15 another
  15 min, so 30 min. Subtracting digit columns as if the base were 100 gives 70: the core error.

## 2. Place in the curriculum

- **Before:** counting to 20 (`num.count20`) for the hour numbers; the 5 times table (`num.mul.core`)
  for minutes; adding to 100 with crossing (`num.add100.cross`) for durations; multiplication facts
  (`num.mul.facts`) for 60 and 24 in conversions.
- **After:** speed (`qty.speed.calc`, km/h, m/s); decimal hours (1.5 h = 90 min) with decimals; fractions
  of an hour as a fraction model (`frac.add-sub` uses ¾ h + ½ h); timetables and line graphs
  (`data.line.read`).
- **School years:** full and half hours in year 1 (1.5); to the minute and 24-hour in year 2 (2.6);
  durations in year 3 (3.3); conversion with s, min, h, d in year 3–4 (3.8). Cycle 1 per
  curriculum-notes: h, min; seconds and days in cycle 2.
- **Tier:** all basic. Durations across midnight and over several days are top levels.

## 3. How understanding develops

1. Full hours on the analogue clock; the long hand at 12.
2. Half hours; "halb vier" = 3:30; the hour hand between two numbers.
3. Quarter hours: Viertel nach, Viertel vor.
4. Five-minute steps (counting by 5 around the dial); then any minute.
5. Analogue ↔ digital; morning and afternoon: 3:20 in the afternoon = 15:20.
6. Durations within one hour, then across one full hour, then over several hours.
7. End time from start and duration; start time from end and duration.
8. Unit conversion: h ↔ min, min ↔ s, d ↔ h, weeks ↔ days; mixed (2 h 15 min = 135 min).

**Planned item families** (answer kind in brackets):

- `qty.clock.hours`: (1) full hour on a `clock` scene, "Es ist □ Uhr" [number]; (2) half hour: which
  words fit the clock? "halb vier", "halb drei", "drei Uhr" [choice]; (3) words → clock: pick one of
  three clocks for "halb sechs" [choice]; (4) which clock shows one hour later? [choice].
- `qty.clock.minutes`: (1) quarter hours, words ↔ clock [choice]; (2) minutes past: clock with
  minute hand at 4, "3 Uhr und □ Minuten" [number, "min"]; (3) analogue → digital, four digital times
  [choice]; (4) afternoon: "Viertel nach 4 am Nachmittag ist □:15" [number]; "17:00 ist □ Uhr
  nachmittags" [number].
- `qty.time.duration`: (1) within one hour (8:10 → 8:45) [number, "min"]; (2) across one hour
  (9:45 → 10:15) [number, "min"]; (3) across several hours, answer in min up to 180 [number]; (4) end
  time: "Start 17:40, Dauer 35 min. Ende?" four digital times [choice]; (5) top: timetable `table`
  with two trains, which journey is shorter? [choice].
- `qty.time.units`: (1) h → min, whole hours (3 h = □ min) [number]; (2) ½ h, ¼ h, ¾ h → min
  [number]; (3) mixed 2 h 15 min = □ min, 3 min 20 s = □ s [number]; (4) min → h with remainder:
  "150 min = 2 h □ min" [number] (the whole part is given, because there is no multi-box answer);
  (5) d → h, weeks → d [number].

A time like 15:20 cannot be typed into one number box: "15.20" would be read as a decimal. Items that
ask for a clock time use choice, or give the hour and ask for the minutes (or the reverse).

## 4. Models and representations

| Model | Scene | Shows well | Breaks down |
|---|---|---|---|
| Analogue clock, hands set by data | `clock` | Reading; the hour hand between numbers; quarters as quarters of a circle | Only 12 hours; no morning/afternoon |
| Analogue with digital below | `clock` with digital | The link between both forms | Children copy the digital and skip reading |
| Time line (Zeitstrahl) with jumps to the full hour | `number-line` with `empty: true`, marks labelled "9:45", "10:00" | Durations in steps: +15 min, +15 min | Positions are only roughly proportional |
| 24-hour dial (outer ring 13–24) | `clock` *(check: option planned?)* | Afternoon = 12 + h | Crowded for year 2 |
| Timetable (Fahrplan), school timetable | `table` | Real 24-hour reading; durations | Text-heavy |

Set `conceal: true` on the `clock` scene whenever the question is "what time is it?", so read-aloud
does not say the time.

## 5. Strategies and procedures

- **Read the short hand first** (the hour it has passed), then the long hand (count by 5 from 12).
- **Durations: jump to the full hour** (Stundensprung), then on. Teach first; never column subtraction.
- **End time:** start + jump to the full hour + the rest of the duration.
- **Conversions:** say the bundle: "one hour has 60 minutes, so 3 h are 3 · 60 = 180 min".
  For mixed amounts: convert the large unit, then add (2 h 15 min = 120 + 15 = 135 min).

## 6. Typical mistakes

| Tag | Example | Thinking behind it | What helps |
|---|---|---|---|
| `qty.clock.hours.hands-swapped` | 3:00 read as "12 Uhr" | Reads the long hand as the hour | "The short hand shows the hour"; colour both hands |
| `qty.clock.hours.halb-as-half-past` | 3:30 → "halb drei"; "halb vier" → 4:30 | Takes "halb vier" as half past four (as in English "half four") | "Halb vier: halfway to four"; show the hand before the 4 |
| `qty.clock.minutes.number-as-minutes` | long hand at 4 → 3:04 | Reads the number under the long hand as minutes | Count by 5 round the dial |
| `qty.clock.minutes.hour-rounded-up` | 2:40 → 3:40 | The short hand is nearer to 3 | "Which number has it passed?" |
| `qty.clock.minutes.vor-nach-swapped` | "Viertel vor vier" → 4:15 | Reads vor / nach the wrong way | Point to where the long hand still has to go |
| `qty.clock.minutes.twelve-as-ten` | 17:00 → "7 Uhr"; 3 Uhr nachmittags → 13:00 | Drops or adds the 1 of the tens | "Afternoon: add 12"; 24-hour dial |
| `qty.time.duration.base-hundred` | 9:45 → 10:15: 70 min | Subtracts 1015 − 945 as numbers | Time line with a jump to 10:00 |
| `qty.time.duration.smaller-from-larger` | 8:50 → 10:10: 2 h 40 min (160 min) | Hours minus hours, then the smaller minutes from the larger | Time line; check: 8:50 + 160 min is not 10:10 |
| `qty.time.duration.full-hour-lost` | 8:50 → 10:10: 20 min | Counts the two part-hours, forgets the hour between | Mark every full hour on the line |
| `qty.time.units.factor-hundred` | 3 h = 300 min; 2 h 15 min = 215 min | Uses 100 as the bundle | Clock: one turn of the long hand is 60 min |
| `qty.time.units.quarter-as-25` | ¼ h = 25 min; ¾ h = 75 min | Thinks of quarters of 100 (money, percent) | Clock face: a quarter turn is 15 min |
| `qty.time.units.day-sixty` | 2 d = 120 h | Uses 60 for every time bundle | "How many hours has a day?" |

Rules (start h1:m1, end h2:m2, k = number of full-hour boundaries crossed, D the correct duration in
minutes):

- `hands-swapped`: full hours only; the answer 12 (minute hand number). Drop for 12:00.
- `halb-as-half-past`: German "halb N" read as N:30. Clock → words: the distractor "halb h"
  (one hour less than correct). Words → clock: the clock showing N:30. Only in de-CH items.
- `number-as-minutes`: m/5 when m is a multiple of 5 and m ≥ 10 (3:20 → 4).
- `hour-rounded-up`: for m ≥ 30, the hour h + 1 with the same minutes (choice distractor).
- `vor-nach-swapped`: "x vor N" read as N:x (Viertel vor vier → 4:15); "x nach N" read as
  (N − 1):(60 − x) (Viertel nach drei → 2:45). Words → clock items only.
- `twelve-as-ten`: 24 → 12: h − 10; 12 → 24: h + 10. Only for h from 13 to 21 (24-hour form).
- `base-hundred`: D + 40·k (9:45 → 10:15: 30 + 40 = 70).
- `smaller-from-larger`: 60·(h2 − h1) + |m2 − m1|, when m1 > m2.
- `full-hour-lost`: D − 60, when h2 − h1 ≥ 2 and m1 > m2.
- `factor-hundred`: 100·h + m.
- `quarter-as-25`: 100 · fraction (¼ h → 25, ½ h → 50, ¾ h → 75); with whole hours,
  60·h + 100 · fraction.
- `day-sixty`: 60·d for d → h.

Choice items take their distractors from these rules, so the chosen distractor gives the tag.
*(check: does the `choice` kind carry bug tags per option? docs/specs/answers.md does not say.)*

## 7. Good problems

- **Times.** Year 1: full hours 1–12, half hours. Year 2: quarters, 5-minute steps, then any minute;
  afternoon times 13:00–21:59. Durations: up to 3 h; start and end on 5-minute steps until level 3.
- **Satisfying results.** Durations of 15, 30, 45, 60, 90 min; an end time on the full hour.
- **Contexts.** School day (Lektion 45 min, Pause 9:40–10:00 *(check)*), Znüni, Turnen, Mittagstisch,
  Schwimmkurs, bus and train (SBB, PostAuto), Kinofilm 95 min, Sonntagszopf baking, Skilager,
  Fussballmatch 2 × 45 min.
- **Surface forms.** Read a clock; set a clock (choice of clocks); words ↔ clock; timetable; "Wie lange
  noch bis…?"; story with start and end.
- **Avoid.** Roman numerals on dials; clocks without numbers before stage 4; times like 3:37 before
  stage 4; durations across midnight before the top level; daylight-saving puzzles; English-only
  "a.m./p.m." (not Swiss).
- **Years 1–2** (`clock.hours`, `clock.minutes`): hints follow docs/authoring/young-learners.md:
  "Schau den kurzen Zeiger an." "Der lange Zeiger zeigt auf die 6." No "Stundenzeiger" before it is
  taught *(check: the word is common in year 1 books)*.

## 8. Ways to explain it

**A. Two hands, two jobs.** "The short hand tells the hour. Look which number it has just passed. The long
hand tells the minutes. Count by fives from the 12."

**B. Halb vier.** "Halb vier means: half of the way to four. The short hand is between 3 and 4. Four o'clock
is coming in half an hour."

**C. Jump to the full hour.** "From 9:45 to 10:00 are 15 minutes. From 10:00 to 10:15 are 15 more. Together
30 minutes. Minutes are bundled in sixties, not hundreds, so we jump to the hour first."

## 9. Vocabulary

| EN | DE | FR | IT | RM *(check all)* |
|---|---|---|---|---|
| clock, time of day | Uhr, Uhrzeit | horloge, heure | orologio, ora | ura |
| hour | Stunde (h) | heure (h) | ora (h) | ura (h) |
| minute | Minute (min) | minute (min) | minuto (min) | minuta (min) |
| second | Sekunde (s) | seconde (s) | secondo (s) | secunda (s) |
| day, week | Tag (d), Woche | jour, semaine | giorno, settimana | di, emna |
| hour hand | kurzer Zeiger, Stundenzeiger | petite aiguille | lancetta delle ore | pitschna mustra |
| minute hand | langer Zeiger, Minutenzeiger | grande aiguille | lancetta dei minuti | gronda mustra |
| quarter past three | Viertel nach drei | trois heures et quart | le tre e un quarto | las trais e in quart |
| half past three | halb vier | trois heures et demie | le tre e mezza | las trais e mesa |
| quarter to four | Viertel vor vier | quatre heures moins le quart | le quattro meno un quarto | in quart avant las quatter |
| duration | Zeitdauer | durée | durata | durada |
| timetable | Fahrplan, Stundenplan | horaire | orario | urari |

## 10. Open questions and sources

- "15:20" or "15.20 Uhr" in de-CH items? fr-CH "15 h 20" is usual in Romandie *(check)*; it-CH "15:20"
  or "15.20" *(check)*. Locale-dependent display needs to be decided with the `clock` scene.
- Romansh clock phrases are guesses from the Italian pattern *(check with a native speaker)*.
- LP21: MA.3.A.1 covers reading and converting; MA.3.A.2 is in the curriculum row — is it the right
  competence for durations? *(check on lehrplan21.ch)*
- Topic years are [1, 5] but the last skill sits at 3.8; [1, 4] fits better unless decimal hours are added.
- Missing skill: calendar (days of the week, months, dates, "in 10 Tagen") is part of cycle 1 *(check)*.
- Written from general knowledge; not yet reviewed by a teacher.

## 11. Where it is used

| Years | Who | Situation | Numbers | Source |
|---|---|---|---|---|
| 1–2 | Everyday: a child before school | Leaves home at Viertel nach sieben; school starts at halb acht | 7:15 → 7:30, 15 min | common knowledge |
| 2–3 | Everyday: a family at the station | Reads the SBB board: the train leaves 14:52, arrives 15:31 | 39 min | SBB timetable format |
| 3–4 | Everyday: a pupil at a Fussballmatch | Two halves of 45 min and 15 min half-time; kick-off 17:30 | ends 19:15 | common knowledge |
| 3–4 | Trade: Fachmann Betreuung EFZ in a Kita | Plans the afternoon: nap 13:00–14:30, Zvieri at 15:15 | 90 min, then 45 min | common knowledge |
| 3–4 | Trade: Bäckerin-Konditorin EFZ | Lets the Zopf dough rise 1 h 15 min from 4:50 | ready at 6:05 | common knowledge *(check)* |
| 4 | Trade: Fachfrau Gesundheit EFZ | Gives a medicine every 8 hours, first dose 06:00 | 06:00, 14:00, 22:00 | common knowledge |
| 4 | Trade: Coiffeur EFZ | Fits appointments of 30, 45 and 60 min into a morning 8:00–12:00 | 240 min | common knowledge |
