# Teacher guide

For teachers who want to use OpenMathesis with a class. It describes what works today (phase 5: the
classroom loop with codes, scan station and class views; phase 6: exams and worksheets as PDF).
Background: [PLAN.md](../../PLAN.md). The guide grows with every phase. The app's teacher home has a
short version of the classroom part ("So geht's im Unterricht") in all five languages.

## What the app is

- A practice app for mathematics, school years 1 to 9, along Lehrplan 21. It runs fully offline: no
  account, no server, no data leaves the device.
- The number strand ("Zahl und Variable") has problems for years 1 to 9, from counting to quadratic
  equations, with "Wozu?" cards for every topic. The other areas ("Form und Raum", "Grössen, Funktionen,
  Daten und Zufall") and the other subjects follow.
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

"Mathematik", then **"Lernen"** (the autopilot). The first time, the app finds the student's level
("Dein Niveau finden"): problems from different school years, one answer each, no help, neutral
feedback ("Danke, notiert."). After four seconds a "Noch nicht gelernt" button appears; tell the class it
is normal not to know everything and that this button helps too. It takes at most about fifteen problems.

Before the level check the app asks: "Ich fange bei null an" starts at the very first skills of
the subject, with their explanation, and no test; "Ich kann schon etwas" runs the level check. During
the check, "Gleich loslegen" stops it and judges from the answers so far; the app keeps adjusting
the level while the student practises.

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

The **"Lernlandkarte"** shows the same levels as a map of prerequisites, one column per school year.
**"So lerne ich"** shows what the app has noticed about how the student practises, and lets the student
choose how tricky the problems should be ("Eher leicht", "Ausgewogen", "Herausfordernd").

## Practising one topic

On a topic page, "Dieses Thema üben" gives ten problems from that topic; "Üben" beside a skill gives ten
problems of that skill. **The theory comes first:** for skills the student is not yet secure in, the
lesson opens before the first problem, one page per screen (swipe, arrow keys or "Weiter"; "Überspringen"
goes straight to the problems). In longer sessions, the first problem of a new skill opens its lesson
the same way. Under "Erklärungen", the topic's lessons can also be read without practising.

## One screen per problem

On a phone the problem, the answer and the buttons always fit on one screen, also with the browser's
bars visible and with the phone held sideways; on small phones the text and keys get a little smaller.
"Prüfen" and "Weiter" are on the same spot, so a student can tap on without looking. The number keys are
in the order of a calculator: 7 8 9 at the top, 1 2 3 at the bottom.

## Skipping a problem

"Überspringen" passes a problem without an answer; it counts neither as right nor as wrong. By default
students may skip as often as they like. If one student skips too often, open the student in the class
view and set "Aufgaben überspringen" to "Etwas begrenzt", "Stark begrenzt" or "Nicht möglich", then
let the student scan the personal code that appears. With a limit the button opens only after a while
(later for long problems such as equations, sooner for quick facts) and only a few times per lesson. The
student sees no counter and no penalty, only the button opening later. Teachers can always skip.

## Before a test

On the topic page, a student can set a **goal**: "Ziel setzen", choose the date of the test (the app
suggests a date when the topic belongs to the student's school year), "Ziel speichern". From then on
"Lernen" brings this topic more often, and the topic page shows how many of its skills are already
secure. You can also send goals to the whole class with one code (see "The year plan" below).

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

## Teacher mode

With "Ich unterrichte" you see all subjects and can practise exactly as a student would: calibration,
sessions, topic pages, the map. Your practice is kept in memory only and forgotten when the app is
closed. Use it to try the problems and lessons before a lesson. Your classes, the students' progress
codes and your codes stay on your device.

## The classroom loop

Everything between your device and the students' devices travels as a QR code on a screen, or as a
short code to type, never over the internet.

1. **Create the class.** "Lernstände einlesen", then a new class with its name and school year.
2. **Show the class code** ("Codes für die Klasse", tab "Klasse") once on the projector. Students open
   "Code der Lehrperson" on their home screen and scan it. The class code gives the devices the class
   name and your key; from then on they accept only codes signed for this class. The **check animal**
   beside every code is the same on your screen and on every device that read it correctly: ask "Does
   everyone see the fox?" A class starting point per area ("Startpunkt") is optional and only speeds up
   the first level check; the answers decide.
3. **Start a lesson** (tab "Lektion"): with a time ("Mit Zeit"), a number of problems or open, and up
   to a few topics (none: the app chooses). With "Am Ende den Lernstand zeigen" every device shows its
   progress code at the end. Devices without a camera type the short code under the QR code
   (8 characters, for example 2J00-06NK; up to three topics).
4. **Read the progress.** "Codes scannen" opens the scan station: students hold their code ("Lernstand
   zeigen" on their home screen) in front of your camera one after another, about an arm's length away.
   A sound and a line confirm each one; a code already read says so. Codes saved as files (for remote
   lessons) open with "Dateien öffnen".
5. **See what the class needs.** The class view has three views: "Übersicht" (every student and topic),
   "Was die Klasse braucht" (the topics with the most students who need help, with typical
   misconceptions) and "Gruppen" (students who need the same thing). A student's page shows their
   topics and the skills to look at. "Tabelle speichern (CSV)" exports the class for your own records.
   "Klasse löschen" removes the class and all its progress from your device.

A progress code holds the student's name and class, the days they practised in the last two weeks and
for how long, their level in the topics around their school year, and at most twelve skills where help
would be useful. It holds no single answers, no Rechenblätter and no handwriting. The student's screen
lists exactly this before showing the code.

### The year plan

Tab "Prüfungen und Ziele": "Vorschläge machen" suggests exam dates per topic over the school year from
the class's year. Move, merge ("Zusammenlegen") or delete them, select the ones to send and "Als Code
zeigen". Students who scan it get the goals on their topic pages, and their practice brings these topics
more often until the date.

### Playlists and the Wochenplan

Tab "Playlist": put together problems by topic, difficulty (one to three dots) and number, and show the
playlist as a code. With "Alle bekommen dieselben Aufgaben" every device gets the same problems, so you
can discuss them together. Students can also build their own playlists ("Playlists" on their home
screen) and plan them over the week (Monday to Friday) in their Wochenplan; their progress in a playlist
is saved after every problem.

### Codes that are refused

A student's device refuses a code of another class ("Scanne zuerst den Klassen-Code dieser Klasse"), a
personal code made for another student, and a progress code (that one is for you). A code from another
app version asks for the same version on both sides.

## Exams and worksheets

"Prüfung erstellen" on the teacher home. Choose "Prüfung" or "Arbeitsblatt" (no points), a title,
and add topics with a difficulty (easy, medium, hard) and a number of problems; for an exam, the
points per problem of each topic. Options: one variant or A and B or A, B and C (the same kinds of
problems with other numbers, for neighbours), the language of the sheet (any of the five, whatever
the app's language), and whether the solution key shows the short steps. The preview shows variant A.
"PDF speichern" writes the PDF on the device, without internet: per variant a page head with name,
class, date and points, the problems with room for the answer and squared paper for the working, then
the solutions. The **seed** at the bottom of every page (for example `0PG-9ECG`) reproduces the exam:
enter the same topics and type the seed to get the same problems again. "Neue Zahlen" makes a new one.

## Lost progress

If a device is lost or reset, the student creates a new profile and the first session finds the level
again in a few minutes. "Mein Niveau neu finden" in the settings does the same for an existing profile
(for example after the summer holidays); settings and goals stay.

## What the app never does

- No countdown, no ranking, no points, no penalty for asking for help or for a recognition error.
- No network requests while it runs, no accounts, no tracking, no advertising.
- Nothing about a student leaves the device unless the student shows their progress code or saves it as
  a file.

## Not there yet

Saving an exam's settings (today the seed and the topics reproduce it), a recognizer trained on real handwriting (after the samples),
the other strands of mathematics and the other subjects (later phases). The scan station has been tested
on one device with simulated students; a test with two real devices in a classroom is still open.
