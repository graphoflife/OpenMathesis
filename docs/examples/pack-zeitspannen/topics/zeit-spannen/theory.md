---
topic: zeit.spannen
title: Time spans
title_de: Zeitspannen
area: MA.3
years: [3, 4]
lp21: [MA.3.A.1.c, MA.3.A.1.d]
skills: [zeit.hmin, zeit.spanne]
status: draft
---

## 1. The mathematics

A point in time (Zeitpunkt) is read on a clock: 14:35. A time span (Zeitspanne, Dauer) is how long
something lasts: 45 min. Hours and minutes are not a decimal system: 1 h = 60 min, so 14:35 + 30 min is
15:05, not 14:65.

- **Hours and minutes to minutes.** h h m min = h · 60 + m min. Example: 2 h 15 min = 120 min + 15 min
  = 135 min.
- **Span between two times.** Count up from the start to the end (ergänzen), in steps that end at full
  hours: from 14:35 to 15:00 is 25 min, from 15:00 to 15:20 is 20 min, together 45 min. With several
  hours between, the full hours are a step of their own: 13:40 → 14:00 (20 min) → 15:00 (60 min) →
  15:15 (15 min) = 95 min = 1 h 35 min.
- **Why not subtract the numbers.** 15:20 − 14:35 written as 1520 − 1435 = 85 treats an hour as 100
  minutes. The size check: the span is less than one hour, because 14:35 + 1 h = 15:35 is later than 15:20.

## 2. Place in the curriculum

- **Before:** reading the clock to the minute (taught in years 2–3, not yet in this pack *(check)*);
  completing to the next ten and to 100 (`num.missing100`), subtraction to 100 with crossing
  (`num.sub100.cross`); the tens times table (`num.mul.tens`) for h · 60.
- **After:** time spans in hours and minutes across midday, timetables (Fahrplan), speed = distance /
  time (year 7), decimal hours (1.5 h = 90 min, year 6).
- **School year:** 3–4. *(check the placement with a teacher)*
- **LP21:** MA.3.A.1 (Grössen: Zeitpunkte und Zeitdauern); c and d *(check the letters)*.
- **Tier:** basic. Spans above 2 h 30 min and across midnight are extended (not in this chapter).

## 3. How understanding develops

1. Whole hours to minutes (1 h = 60 min, 2 h = 120 min).
2. Hours and minutes to minutes with minutes in fives (1 h 25 min).
3. Any minutes, up to 4 h.
4. Spans inside one hour (14:10 → 14:45).
5. Spans across a full hour, shorter than an hour (14:35 → 15:20).
6. Spans across one or two full hours, 1–2½ h (13:40 → 15:15).

These are the levels: `zeit.hmin` stages 1–3, `zeit.spanne` stages 4–6.

## 4. Models and representations

- **Zeitstrahl as a Rechenstrich** (scene `number-line`, empty): the start and end times as marks, the
  full hours as stops, each jump labelled with its minutes. It shows why counting up to the full hour
  works and where 60 comes from. It breaks down for long spans with many hours (use one jump for all
  full hours).
- **Clock face:** the minute hand moving to 12 is the step to the full hour. Not yet a scene of the
  pack; lessons describe it in words.

## 5. Strategies and procedures

- **Ergänzen to the full hour** (taught first): start → full hour → full hours → end; add the jumps.
- **Hours first:** from 13:40 to 15:40 is 2 h, then back 25 min to 15:15 gives 1 h 35 min. Good when the
  minutes are close; harder to write down.
- Converting: h · 60 first, then add the minutes.

## 6. Typical mistakes

| Tag | Example | Thinking behind it | What helps |
|---|---|---|---|
| `zeit.hmin.hundred` | 2 h 15 min = 215 min | Treats an hour as 100 minutes (decimal habit) | 1 h = 60 min on the Zeitstrahl; "how many minutes is one hour?" |
| `zeit.hmin.add-numbers` | 2 h 15 min = 17 min | Adds the two numbers it sees | Say it: two hours *and* fifteen minutes; size check |
| `zeit.spanne.decimal` | 14:35 → 15:20: 85 min | Subtracts 1435 from 1520 like numbers | Size check: less than an hour; jump to the full hour |
| `zeit.spanne.minutes-only` | 14:35 → 15:20: 15 min | Subtracts the minutes and forgets the hour | Zeitstrahl with the full hour as a stop |
| `zeit.spanne.hour-only` | 13:40 → 15:15: 2 h = 120 min | Counts only the change of the hour number | Mark both times on the Zeitstrahl |

As built (data: start s and end e in minutes after midnight, span d = e − s; for `zeit.hmin` the hours
h and minutes m):

- `zeit.hmin.hundred`: h · 100 + m. `zeit.hmin.add-numbers`: h + m (only when m > 0).
- `zeit.spanne.decimal`: (100 · ⌊e/60⌋ + e mod 60) − (100 · ⌊s/60⌋ + s mod 60), only when the hour changes.
- `zeit.spanne.minutes-only`: |e mod 60 − s mod 60|, only when the hour changes.
- `zeit.spanne.hour-only`: 60 · (⌊e/60⌋ − ⌊s/60⌋), only when the hour changes.

## 7. Good problems

- `zeit.hmin`: 1–3 h whole; then minutes 5–55 in fives; then 1–4 h with any minutes 1–59.
- `zeit.spanne`: start minutes and end minutes not both multiples of 15 at the higher levels; start
  between 7:00 and 18:00 (school day, afternoon, evening); stage 4 spans 10–50 min, stage 5 spans
  15–55 min crossing the hour, stage 6 spans 65–150 min.
- Contexts: a lesson, a film, a train ride, a football match, baking. No times after 21:00 for young
  students.
- Avoid: spans of 0, start equal to a full hour at stage 5 (nothing to cross).

## 8. Ways to explain it

1. **Jump to the full hour.** "From 14:35 to 15:00 the minute hand needs 25 minutes. From 15:00 to 15:20
   it needs 20 more. Together 45 minutes."
2. **One hour is 60 minutes, not 100.** "On a clock, after 59 minutes a new hour begins. So we cannot
   subtract times like ordinary numbers."

## 9. Vocabulary

| EN | DE | FR | IT | RM |
|---|---|---|---|---|
| point in time | Zeitpunkt | moment | momento | mument |
| time span, duration | Zeitspanne, Dauer | durée | durata | durada |
| hour | Stunde (h) | heure (h) | ora (h) | ura (h) |
| minute | Minute (min) | minute (min) | minuto (min) | minuta (min) |
| full hour | volle Stunde | heure pleine | ora piena | ura plaina |
| Zeitstrahl | Zeitstrahl | ligne du temps | linea del tempo | lingia dal temp |

Romansh terms are a best guess *(check with a native speaker)*.

## 10. Open questions and sources

- The LP21 letters for MA.3.A.1 *(check)*; this chapter is an example pack made through the MCP server
  in phase 8, until the full "Grössen" strand of phase 9 replaces it.
- Clock reading itself is a prerequisite that the pack does not yet teach.
- Sources: common school practice (Zeitstrahl, ergänzen); no textbook text used.

## 11. Where it is used

| Years | Who | Situation | Numbers | Source |
|---|---|---|---|---|
| 3–4 | Everyday: a student going to the cinema | The film starts at 14:35 and ends at 16:10: how long is it? | 1 h 35 min = 95 min | common knowledge |
| 3–4 | Trade: Bäckerin-Konditorin EFZ | A dough rests from 6:40 to 8:05 before it is shaped | 1 h 25 min = 85 min | common knowledge |
| 4 | Everyday: a train journey | Zürich 9:32, Bern 10:28: how long is the ride? | 56 min | SBB timetable pattern |
