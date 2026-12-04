# Teacher guide (first version)

For teachers who want to try OpenMathesis with a class. It describes what works today, in phase 3,
without the teacher features of phase 6 (class board, goals and playlists by QR code, the dashboard).
Background: [PLAN.md](../../PLAN.md). The guide grows with every phase.

## What the app is

- A practice app for mathematics, school years 1 to 9, along Lehrplan 21. It runs fully offline: no
  account, no server, no data leaves the device.
- So far thirteen topics have problems, from adding to 20 (years 1–2) to linear equations (years 7–8):
  the "spine" of the number strand. The other areas ("Form und Raum", "Grössen, Funktionen, Daten und
  Zufall") and the other subjects say "coming soon".
- Languages: German (Swiss spelling), French, Italian, English and Romansh (Romansh is marked beta until
  a native speaker has reviewed it). Each device chooses its own language.
- All problems, explanations and theory notes are still drafts written with AI help; teacher review is
  the next quality step (gate G3). Please report anything that reads wrong.

## Setting up a device

1. Open the app in the browser and, if you like, install it ("Add to home screen" or "Install app").
   After the first start it works without internet.
2. Choose the language, then "Ich lerne" for a student device or "Ich unterrichte" for your own.
3. On a student device, each student creates a profile: first name, school year and a colour. There is
   no password, because tablets are shared and nothing sensitive is stored. Several profiles can share
   one device; "Profil wechseln" at the top switches between them.

Profiles and progress stay on that device. Clearing the browser data deletes them.

## The first session of a student

"Mathematik", then **"Üben starten"**. The first time, the app finds the student's level
("Dein Niveau finden"): problems from different school years, one answer each, no help, neutral
feedback ("Danke, notiert."). After four seconds a "Noch nicht gelernt" button appears; tell the class it
is normal not to know everything and that this button helps too. It takes at most about fifteen problems.

Then practice starts: a session of 15 minutes. Beside the start button, "10 Aufgaben" and "Ohne Ende
üben" choose a different length. The app chooses the problems: mostly new material at a level where the
student succeeds about three times in four, with reviews mixed in. After a wrong answer there is a
second try, then the worked solution, and later a similar problem with new numbers. "Wie geht das?"
gives hints and the steps at any time. At the end, a summary says what the student worked on; there is
no score.

## Where a student stands

Below the start button, the **subject overview** shows every topic as a card with its level. Levels are
words with an icon, never only a colour:

| Level | Meaning |
|---|---|
| Noch nicht begonnen | No problems yet. |
| Begonnen | Some problems, not yet reliable. |
| Auf gutem Weg | Mostly right, still building up. |
| Sicher | Right reliably at the level the school year expects. |
| Beherrscht | Secure, also later and at speed. |

"Wahrscheinlich sicher" (outlined) means the app inferred the level from the first session and has not
seen the student practise it yet. "Später" marks topics of later school years: not something failed.
"Auffrischen" means a review is due. The filter "Bis Klasse N" / "Alle Klassen" shows the student's own
range or everything.

A **topic page** (tap a card) shows the topic's skills with their levels. "Mehr anzeigen" under a skill
lists, in neutral words, how many problems the student worked on, how many were right at the first try,
and how often hints and worked solutions were looked at. These numbers are the student's own; there is
no class comparison.

The **"Lernkarte"** shows the same levels as a map of prerequisites, one column per school year.
**"So lerne ich"** shows what the app has noticed about how the student practises, and lets the student
choose how tricky the problems should be ("Eher leicht", "Ausgewogen", "Herausfordernd").

## Practising one topic

On a topic page, "Dieses Thema üben" gives ten problems from that topic; "Üben" beside a skill gives ten
problems of that skill. Under "Erklärungen", the topic's lessons can be read card by card at the
student's own pace, also without practising.

## Before a test

On the topic page, a student can set a **goal**: "Ziel setzen", choose the date of the test (the app
suggests a date when the topic belongs to the student's school year), "Ziel speichern". From then on
"Üben starten" brings this topic more often, and the topic page shows how many of its skills are already
secure. In phase 6 you will be able to send goals to the whole class with one QR code.

## Writing with a pen (test)

On a tablet with a pen, a student can write answers by hand. The switch "Tasten / Stift" above every
answer changes the mode, and the app remembers the choice ("Stift und Handschrift" in the settings).

- The app shows under the box what it read, while the student writes. A tap on a symbol offers what
  else it could be; the app learns from these corrections, on this device only.
- If a handwritten answer is wrong, the app first asks: "Gelesen: 17. Hast du das so geschrieben?".
  "Nein, falsch gelesen" counts nothing; the student writes again or types. This question comes once per
  problem.
- "Notizblatt" in every problem opens a free area for side calculations. It is not read or stored.
- Terms (fractions, powers, roots in one line) by hand are a test and off by default ("Terme von Hand").
- The recognizer is still trained on computer-generated handwriting only. It will make mistakes with
  real children's writing until we have real samples (next point).

**Help wanted: handwriting samples.** "Proben schreiben" in the settings lets someone copy 36 digits,
signs, numbers and short terms (about five minutes). Only the strokes are stored, with an optional age
group and writing hand, no name. Children only with their parents' consent. Export the file, delete the
samples, then let the next person write: one file per writer. These files are what the recognizer needs
to work for Swiss children (the 1 with an upstroke, the crossed 7).

## Teacher mode today

With "Ich unterrichte" you see all subjects and can open mathematics and practise exactly as a student
would: calibration, sessions, topic pages, the map. Your practice is kept in memory only and forgotten
when the app is closed. Use it to try the problems and lessons before a lesson.

## Lost progress

If a device is lost or reset, the student creates a new profile and the first session finds the level
again in a few minutes. "Mein Niveau neu finden" in the settings does the same for an existing profile
(for example after the summer holidays); settings and goals stay.

## What the app never does

- No countdown, no ranking, no points, no penalty for asking for help or for a recognition error.
- No network requests while it runs, no accounts, no tracking, no advertising.
- Nothing about a student leaves the device unless the student exports it (export comes in phase 6).

## Not there yet

Class board and QR transfer (phase 6), a recognizer trained on real handwriting (after the samples), the rest of the number strand with word
problems and "Wozu?" cards (phase 4), the other strands (phase 5), other subjects (later).
