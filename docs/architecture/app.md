# `@openmathesis/app`

The React application: student and teacher mode, installed as a PWA. Later the same `dist/` is wrapped by
Tauri (desktop) and Capacitor (mobile). It is the only package that wires the others together.

**Status:** phase 2: app shell, problem screen, practice driven by the learning engine
(calibration, feed, session summary), and the overview pages (subject overview, topic page, skill map,
home ring, "How I learn"). Verified by unit tests (store, appearance, router, message
catalogs) and by Playwright on desktop, tablet and phone viewports in Google Chrome (`apps/app/e2e/`). Not verified:
installation on a real tablet, Safari and Firefox, screen readers.

## Structure (`apps/app/src`)

| Folder / file | Purpose |
|---|---|
| `main.tsx` | Opens the database, loads the settings and the UI texts of their language and, alongside, the screens: it counts the imported packs first and, only when there are some, reads and starts them (`packs/startup.ts`) before importing `<App>`, whose modules read the packs; then renders it |
| `App.tsx` | Provider stack and the screen switch (below) |
| `data/` | `model.ts` (types, defaults), `db.ts` (Dexie schema), `store.ts` (zustand store and selectors: the device, profiles, learners, handwriting prototypes and themes, which many screens need at once), `records.ts` (what is only in the database: `sheets`, `classes`, `playlists`, `packs`, `inkSamples`), `StoreProvider.tsx` (`useApp` for the state, `useRecords` for the records), `useQuery.ts` (loading into a screen: `useLiveQuery` loads again whenever a write touches the tables the query read, through Dexie's `liveQuery`, so lists of sheets, playlists, classes and samples need no `reload` and no optimistic copies; `useQuery` loads once per key, for a record a session or editor works on, or for something outside the database) |
| `i18n/` | Message catalogs per locale (`messages/*.json`, one lazy chunk each: `loadCatalog`), `translator.ts`, `I18nProvider.tsx` (`useT`, `useLocale`, `useTranslatorFor`) |
| `appearance.ts` | Turns settings plus system preferences into theme, motion, font, text scale and cycle, and writes them onto `<html>`; `motionReduced()` reads the motion back for animations (the flood, the world, the Rechenblatt) |
| `router.ts` | Hash routes, `navigate`, `goBack`, `useRoute`. `ROUTES` holds every route once (path, who may open it: `open`, `device`, `learning`, `student`, `teacher`); `parseRoute`, `routeToHash` and `TeacherRoute` follow from it, and `App.tsx` has one screen per route (`SCREENS`, a type error when one is missing) behind one access gate |
| `content.ts` | The content registry: the built-in packs (`BUILT_IN_PACKS`, one list of outline and metadata in load order; `packContent.ts` adds their generators in that order and the packs screen refuses their ids) plus the imported ones (`registerImportedPacks`, `contentPacks`, `installedPacks`, `importedPackInfo`); `isSubjectAvailable` |
| `packs/` | Imported content packs (phase 8, [mcp.md](mcp.md)): `runtime.ts` (sandbox or pre-generated instances), `startup.ts`, `PacksScreen.tsx` (`#/packs`: the built-in packs from `BUILT_IN_PACKS` with their names, the imported ones, "Paket laden" with check and trial run, remove) |
| `learning/packContent.ts` | The full content packs (generators, lessons, messages): `contentToolkit(locale)`, `instanceFor`, `attemptOf`, lessons, summaries, "Wozu?". Imported only by lazy screens; see "Content loading" |
| `learning/engine.ts` | The app's side of the engine: curriculum of the installed packs (from their outlines), local day and `EngineContext`, the problem instance for an engine choice (`instanceFor`), the `Attempt` from what happened on screen (`attemptOf`), skill definitions |
| `learning/useLearner.ts` | The active profile's learner state (a fresh one when none is stored) and how to save it; in teacher mode a learner in memory |
| `learning/useProgress.ts` | `useProgress`: `summarizeProgress` over the active learner, recomputed when it changes; `subjectProgress` for each subject's home ring (its own skills up to `expectedYear`, all of them for Dutch) |
| `learning/dates.ts` | Engine days to and from `<input type="date">` values, and Swiss numeric dates for display |
| `rechenblatt/` | The Rechenblatt (phase 4, below): `evaluate.ts` (a line and a sheet to results), `display.ts` (results to LaTeX, words and spoken text), `FunctionView.tsx` and `plot.ts` (graphs, value tables, sliders; phase 9), `useSheet.ts` (load and save one sheet), `SheetEditor.tsx`, the screens, the panel beside a problem, `motion.ts` |
| `learning/usePen.ts` | `usePen()`: keys or pen, "Terme von Hand", the profile's personal prototypes and how a correction is remembered (phase 3) |
| `platform/` | Ports to platform APIs: `StoragePort` for persistence, `randomId` (phase 0); `SpeechPort` for read-aloud (phase 1, see below); `FilePort` to save a file (phase 3) |
| `screens/dev/` | Developer galleries (`#/dev/scenes`, `#/dev/inputs`), loaded lazily through `DevRoute` |
| `components/` | App-level pieces: subject tile and grid, subject and topic icons, level badge and markers, progress ring, `Link`, logo, page layout, color flood transition, `ConfirmDialog` (Cancel and one confirming action, used by every delete, rename and recalibrate dialog) |
| `screens/` | Onboarding, profile form, profile picker, student home, subject page, teacher home, settings, "How I learn"; `overview/` (subject overview, topic card), `topic/` (topic page, goal, trend), `map/` (skill map), `practice/` (session, calibration, problem, steps, lessons, summary), `ink/` (sample collection, lazy) |
| `pwa/UpdatePrompt.tsx` | Asks before activating a new service worker; says when the app works offline |

## Screen flow

```
no role ─────────────► Onboarding: language, then "I'm learning" / "I'm teaching"
teacher ─────────────► TeacherHome (feature cards marked "soon", all 18 subjects) ─► SubjectScreen
student, no profile ─► ProfileForm (name, school year, color)
student ─────────────► StudentHome (subjects for the year, ring) ─► SubjectScreen ─┬► LearnScreen (#/learn/<subject|all>[/rounds|/timed])
                                                                                   │    calibration first while an area is not calibrated
                                                                                   ├► TopicScreen (#/topic/<id>) ─┬► TopicPracticeScreen (#/topic/<id>/practice)
                                                                                   │                              └► PracticeScreen (#/practice/<skill>)
                                                                                   ├► SkillMapScreen (#/map/math) ─► TopicScreen
                                                                                   ├► HowILearnScreen (#/how-i-learn)
                                                                                   └► SheetListScreen (#/rechenblatt) ─► SheetScreen (#/rechenblatt/<id>)
                       ├─ ProfilePicker (#/profiles) ─► ProfileForm (#/profiles/new)
any ─────────────────► SettingsScreen (#/settings)
```

Routes are hashes (`#/`, `#/subject/math`, `#/learn/math` (the autopilot: endless, inside the subject), `#/learn/all` (all subjects mixed, from the home page), `#/topic/frac.add-sub`, `#/topic/frac.add-sub/practice`, `#/topic/nmg.farm-animals/cards`, `#/practice/frac.add.unlike`, `#/map/math`, `#/how-i-learn`, `#/rechenblatt`, `#/rechenblatt/<id>`, `#/settings`, `#/profiles`, `#/profiles/new`), so the build
needs no server rewrites in the PWA, Tauri or Capacitor. `navigate` pushes history entries marked as
in-app; `goBack` uses `history.back()` only for such entries and otherwise replaces with a fallback, so
the back button never leaves the app on a deep link. Every screen's back arrow is `BackButton`
(`components/Page.tsx`): `goBack` with its `to` as the fallback (home when none is given), or its own
`onClick` on a screen with steps of its own. `Link` renders a real `<a href>` that calls
`navigate` on a plain click, so "Back" returns to the page the link was on. The subject, topic, map,
"How I learn" and practice screens are the same in student and teacher mode (`learningScreen` in
`App.tsx`). `#/dev/scenes` and `#/dev/inputs` are developer pages (the galleries, see
[widgets.md](widgets.md)); no screen links to them, and they work before onboarding.

## Data

Everything lives in IndexedDB (database `openmathesis`) through Dexie 4. `TABLES` in `data/db.ts` says for
every table whether it belongs to a profile (deleting a profile goes through that list) and whether it
goes into the backup; a test checks it against the database and the backup file. `TableName` follows
from `TABLES`, so the names live in one place:

| Table | Key | Content |
|---|---|---|
| `profiles` | `id` (12 hex characters) | Name (max 20 characters), school year (`FREE_YEAR` = 0: "Ohne Klasse", the last choice in the form; `engineContext` turns it into `schoolYear: undefined` for the engine; the overview drops its year filter and the goal panel its exam suggestions wherever `expectedYear` gives none, also for Dutch), locale, avatar color, the student's own settings, timestamps |
| `device` | `key` = `'device'` | Role, active profile, device locale, device settings (used in teacher mode and before a profile exists) |
| `learners` | `profileId` | The engine's `LearnerState` of a profile (plain JSON, schema version `v`), saved after every problem; deleted with the profile |
| `inkPersonal` | `profileId` | The profile's personal handwriting prototypes (phase 3); never exported; deleted with the profile |
| `inkSamples` | `++id`, index `createdAt` | Collected handwriting samples with writer and pointer, until exported or deleted (phase 3) |
| `sheets` | `id`, index `profileId` | Rechenblatt sheets (phase 4): title, lines (`{ id, text }`), `scratch` for the practice sheet, timestamps; owner is the profile id or `'teacher'`; deleted with the profile |
| `playlists` | `id`, index `profileId` | Playlists (phase 5): name, entries (topic or skill, difficulty, count), the teacher's seed, problems done per entry, Wochenplan days (1–5); deleted with the profile |
| `themes` | `id` | Imported theme packs (phase 7), validated and sanitized, shared by all profiles ([personal-space.md](personal-space.md)) |
| `packs` | `id` | Imported content packs (phase 8): `{ id, version, file, installedAt }`, the checked pack file ([pack-format.md](../specs/pack-format.md)); read once at start |

**Migrations.** Never change a released schema version. Add `this.version(n + 1).stores({...})` with only
the tables it adds or changes (Dexie carries the earlier versions' tables forward; `null` deletes one;
`store.test.ts` checks the full schema in IndexedDB, new and upgraded from version 1) and an
`.upgrade(tx => ...)` that converts existing rows, and add a test that opens a database at the old
version, writes rows, upgrades and checks them. Version 1 is the phase 0 schema; version 2 (phase 2)
adds `learners` and needs no row conversion (`store.test.ts` opens a version-1 database and upgrades it);
version 3 (phase 3) adds `inkPersonal` and `inkSamples`, also without conversion; version 4 (phase 4)
adds `sheets`, without conversion (`store.test.ts` upgrades a version-3 database); version 6 (phase 5)
adds `playlists`, without conversion; version 7 (phase 7) adds `themes`, without conversion (the
profile's new `avatar` and `space` fields are optional); version 8 (phase 8) adds `packs`, without conversion. A profile's `classLink` (from the class code) and the class's
`code`, `schoolYear`, `start` and `plan` on the teacher's device are new optional fields, so old rows
need no change.

**Store.** `createAppStore({ db, systemLocale, now, newId })` returns a zustand vanilla store; clock and
id generator are injected so the store is tested with `fake-indexeddb` and fixed values. Actions update
the in-memory state first, so the screen reacts at once, and then write to the database. A failed write
is not yet reported to the user (open item for phase 2, when learning data starts to matter). The settings in effect are the active profile's
in student mode and the device's in teacher mode (`selectSettings`).
On the settings page a choice is one line, `<SettingChoice setting="theme" values={[…]} />`: the
labels are the messages `settings.<setting>.<value>` and the hints `settings.<setting>.<value>Hint`.
The teacher's class page keeps its three views (grid, needs, groups) in `teacher/ClassViews.tsx`.

Storage persistence: Settings shows whether the browser has granted persistent storage and offers to ask
for it (`navigator.storage.persist()`), because Safari and others may delete data of sites that are not
installed.

## Languages

Each locale has one flat JSON catalog with ICU messages (`intl-messageformat`). `MessageKey` is derived
from `en.json`, so a missing key is a type error at the call site. `catalogs.test.ts` checks that all
five catalogs have the same keys, no empty values, valid ICU syntax, the same placeholders, no ß, and
French typography (narrow no-break space before `? ! : ;` and inside « »). Students are addressed
informally, teachers formally. Apostrophes are typographic (’), which also avoids ICU quoting.

Each catalog is its own chunk (`loadCatalog`): `main.tsx` loads the one of the stored language before
the first render; another loads when the language changes, and until then the screens keep the old
language, so nothing unmounts. The exam PDF in another language uses `useTranslatorFor(locale)`.

## Appearance

`resolveAppearance(settings, environment, schoolYear)` is a pure function: "automatic" theme and motion
follow the system; "automatic" font is the school font in years 1–2; text size maps to a scale of 1,
1.15 or 1.3. `useApplyAppearance` writes the result onto `<html>` (see [ui.md](ui.md)) together with
`lang` and the `theme-color` meta tag.

## Offline and privacy

- **No network at runtime.** Fonts, icons and all code are bundled. The production build carries a
  Content Security Policy meta tag (`vite.config.ts`, `CONTENT_SECURITY_POLICY`) that allows only the
  app's own origin (`default-src 'self'`, `connect-src 'self'`, `object-src 'none'`, …). It is injected
  only into the build, because the dev server needs inline scripts for hot reload. One exception:
  `style-src-attr 'unsafe-inline'`, because MathLive lays out its field with style attributes; scripts
  and style elements stay `'self'`, and no style can load anything from another origin. Fonts are never
  inlined as `data:` URLs.
- **Hosting.** The build is static files; it is served under `/` or a sub-path given by the `BASE_PATH`
  environment variable at build time (GitHub Pages: `/OpenMathesis/`, see [tooling.md](tooling.md)).
- **Service worker.** `vite-plugin-pwa` (Workbox, `generateSW`) precaches the whole app (phase 1: 53 files,
  2.3 MB). The main script is 794 KB (234 KB gzip, within the 300 KB budget of PLAN.md), most of it the
  math pack. KaTeX and the widgets (280 KB) load with the practice screen or a developer page, MathLive
  (0.8 MB) with the first formula input. Updates are not applied silently: `UpdatePrompt` asks first, so a student is never
  interrupted mid-task.
- **Tests.** Every Playwright test that loads a page records all requests and fails if one goes to
  another origin, and fails on any console error, which includes CSP violations. `offline.spec.ts`
  loads the app, waits for the service worker, switches the browser offline, reloads and completes
  onboarding.

## Backup

`src/data/backup.ts` (phase 10). Settings → "Sicherung" saves one JSON file (`openmathesis-backup-
<date>.json`, format `openmathesis-backup`, version 1) with everything a person made on the device:
profiles with their learning state, Rechenblatt sheets, playlists, and on a teacher's device the
classes, the read codes and the signing key (so student devices keep accepting the teacher's codes after
a restore). Not in the file: imported packs and themes (large; imported again from their own files),
personal handwriting prototypes and collected samples (they stay on the device that recorded them).

"Sicherung öffnen" reads a file (up to 50 MB), shows its date, profile names and number of classes,
and after "Zurückholen" merges it in one IndexedDB transaction: rows with the same id are replaced, the
read codes of a class in the file are replaced by the file's (restoring twice doubles nothing),
everything else stays. The device keeps its language and settings and takes the file's role and key
only when it has none. A file of another format or version is refused with a plain message.

**Reminder.** `BackupReminder` sits on the profile picker and the teacher's home, never in a student's
practice. It shows two weeks after the first learner state or class, then a month after each backup;
"Später" puts it off for a week (`device.backupReminderAfter`). It is a calm card with no countdown and
no warning colour. `e2e/backup.spec.ts` saves a file on one browser context and restores it in another,
and checks the reminder with Playwright's clock.

## Install guidance and privacy page

`src/pwa/install.ts` (phase 10) keeps Chromium's `beforeinstallprompt` event from the first moment
(`watchInstall()` in `main.tsx`) and suppresses the browser's own mini bar. Settings → "Als App" shows
the state: installed (standalone display mode, or `navigator.standalone` on iOS), a button that opens the
browser's install dialog, the Safari steps on iPad and iPhone ("Teilen → Zum Home-Bildschirm"), or the
menu hint for other browsers. `e2e/install.spec.ts` dispatches the event, since headless Chromium never
fires it.

`#/privacy` (`PrivacyScreen`) is the privacy statement in plain words, linked from the first onboarding
page and the settings, open before a role is chosen. Its text and the facts behind it:
[../privacy.md](../privacy.md).

## Content loading (phase 10)

The start screen needs the curriculum (topics, skills, prerequisites, years) but not the generators,
lessons and pack messages, which are four fifths of the JavaScript. Each pack therefore has an
outline (`PackOutline`, [../specs/pack-format.md](../specs/pack-format.md)): its metadata, curriculum
and, per generator, the skills it serves and its levels. The math pack exports it from
`@openmathesis/pack-math-ch/outline`; `src/outline-generators.ts` is generated by `pnpm outline` and a
test fails when it differs from the pack. `learning/engine.ts` builds the curriculum with
`curriculumFromOutlines`; the full packs live in `learning/packContent.ts`, imported only by the lazy
screens (practice, lessons, summary, Rechenblatt, world, teacher). `App.tsx` preloads it when the
browser is idle after the first paint, so the first problem rarely waits for it.

Measured on the production build (desktop Chrome, one onboarded profile, no service worker; the CPU
throttled 1×, 4×, 6×):

| | Start screen | JS before it (gzip) | First problem after start |
|---|---|---|---|
| Before (one bundle with all content) | 579 / 1359 / 1917 ms | 1801 KB | — |
| Outlines, lazy content and lazy UI texts | 218 / 567 / 813 ms | 285 KB | 815 / 1548 / 1886 ms |

The budget (PLAN phase 10) is about 300 KB and a cold start under 2 s.

## Design decisions

- **Subject tiles in their colors** with a large watermark icon; available subjects (mathematics) are
  featured as a double-size tile. Tapping a tile floods the screen with its color (clip-path circle) and
  the subject page opens in that color. The flood is skipped with reduced motion.
- **Profiles are local and light.** No password: the device is shared in class, and nothing sensitive is
  stored. The teacher sees a student's name only when the student exports.
- **Role choice on first start**, changeable in Settings. Teacher mode has no PIN yet (open decision in
  PLAN.md section 16).

## How to test

```bash
pnpm test --project app
```

```bash
pnpm build && pnpm e2e
```

```bash
pnpm screenshots
```

`pnpm screenshots` writes the key screens (including the practice screens: problem, steps, lesson,
feedback, formula input) on three viewports in light and dark, and the home screen in all five
languages, to `docs/screenshots/<phase>/` (not committed).

## Practice (phase 2)

Two ways in, both on `SessionScreen` (`screens/practice/`):

- **"Start practising"** on the subject page (`#/learn/math`): a timed session of 15 minutes; beside it
  "10 problems" (`/rounds`) and "Endless practice" (`/endless`). While an area of the subject is not
  calibrated, `CalibrationFlow` runs first (PLAN.md 8.5). Its intro offers "Ich fange bei null an"
  (`data-from-zero`), "Ich kann schon etwas" (`data-find-level`) and "Ich kann schon viel"
  (`data-know-much`, the check starts one spread higher). After two "Noch nicht gelernt" in a row a
  card offers to start from zero (`data-zero-offer`). One check per subject (phase 18 A): when the
  area ends, or the check is stopped, the subject's other areas are placed from it (`placeLike`);
  areas of other subjects wait for their own check.
- **From the topic page**: "Dieses Thema üben" (`#/topic/<id>/practice`), a round of ten inside the
  topic (`plan.topic`), or a skill's "Üben" (`#/practice/<skill>`), a round of ten inside that skill
  (`plan.skills = [skill]`).

**Session.** `SessionScreen` keeps the learner, the session and the view in one state object. Each
problem comes from a `ProblemSource` (`learning/feed.ts`): `schedulerSource` (`nextItem` picks the
skill, generator and level) or, for a playlist, `scriptSource` (the fixed item as an engine choice,
`scriptedChoice`). `serveProblem`, shared with the level check, makes it a problem: a level the
device has a voice for, then `instanceFor` draws one that differs from the last three (for a skill
of facts, the card the engine named). What comes after what is decided apart
from the components, in functions from one state to the next that unit tests run without a browser:
`learning/session.ts` (`Feed`: lesson or new word before an item, the offered lesson, test-out, skip,
summary) and `learning/problem.ts` (`ProblemState`: second attempt, help, misread handwriting,
result). `SessionScreen` shows the feed, saves the learner and celebrates; `ProblemView` (with its
parts help, "?" panel and feedback box in `ProblemParts.tsx`) shows the problem and reports the
outcome; `attemptOf` → the engine's `answerItem`
(`recordAttempt` and `afterAttempt` in one step), and the learner is saved. A
"mastered" event shows a toast (unless rewards are off); break hints are toasts too. After three misses on
a skill its lesson is offered (`LessonOffer`), never forced. When the session is over, or the student
taps Back after at least one problem, `endSession` runs and `SessionSummaryView` shows the problems, the
minutes, the problems solved with persistence, and the skills mastered, moved up and practised with
their levels. No score, no countdown, no rank. "Keep practising" starts a new session with the same plan.
The header has a progress ring (rounds: problems; timed: share of the time) or, in endless mode, the
number of problems.

**Problem.** One problem per screen: the prompt (rich text, pictures, read-aloud) and the input its
`InputSpec` asks for ([widgets.md](widgets.md)). While a problem is on screen the page is exactly one
screen tall (`100dvh`, class `fit`): the prompt card, feedback and help sit in a scrolling area at the
top (`stage`), the answer with its keypad and the buttons stay in view below (`dock`), and nothing on
the page itself scrolls on a phone. The instruction is short: `layoutPrompt` (pack SDK) lifts the
calculation out of the prompt text onto its own line ("Berechne." and the sum below, display math on
one line). The "?" beside it opens a dialog with the longer instruction: the pack's `Prompt.details` if
there is one, and how to enter this answer (from the input kind and the answer's form rules: reduced,
mixed, decimal places, the pen). Once the problem is over the keypad is hidden, so the feedback and the
steps have the room.

**Two ways to answer.** About a third of the problems whose answer is a number or a fraction come as
multiple choice (`offerChoice`, decided by the instance seed; `asChoice` in the pack SDK builds four
options). Never for facts (they train recall) and never in calibration. The attempt carries
`format: 'choice'` and counts half (`CHOICE_WEIGHT`). Settings → "Antworten und Handschrift" →
"Antworten zum Auswählen: Manchmal / Nie" turns it off; the e2e helper `onboardStudent` sets "Nie"
unless a test asks for `choice: true`. "Prüfen" checks with `checkProblem`. Right: "Richtig!".
Right but in the wrong form (not reduced, not mixed, …): a hint, and the attempt does not count. A wrong
answer the first time: the feedback of the detected mistake (bug tag) if there is one, then "Versuch es
noch einmal". The second time: the worked solution opens. Enter checks, and Enter again goes on.

**"Wie geht das?"** is always there. Hints come one at a time, then "Lösungsweg zeigen" reveals the
steps. A step with a `sub` opens into the sub-skill's own explanation: on the first level it opens by
itself while the learner model does not count that skill as secure or mastered; deeper levels and
known skills wait for a tap. Opening the sub-step of a known skill is recorded (`recordExpansion`, a
review signal). Opening the steps before the problem is over counts as a solution the student asked
for; the solution shown after two misses does not.

**Calibration.** The intro asks first (user, 2026-12-10): "Ich fange bei null an" places every area of
the subject at its first skills (`startFromZero`) and starts the feed at once, with the first lesson;
"Ich kann schon etwas" runs the level check. There is no skip before the first answer. Then problems
from different school years:
one answer each, no help, neutral feedback ("Danke, notiert."), and "Noch nicht gelernt", enabled after
four seconds, which moves on at once. The learner is saved after every answer; leaving in the middle only
means calibration starts again next time. "Mein Niveau neu finden" in Settings (profile section) forgets
the levels of all areas (`resetAreas`; traits, facts and goals stay) and starts a session, which
calibrates first.

**Theory first.** Practising a topic or a skill from the topic page (`TheoryFirst` in
`PracticeScreen.tsx`) opens `TheoryDeck` before the first problem with the lessons of the skills that
are not secure or mastered yet (`theoryFor`, at most two). In a session, a choice with `lesson`
(the skill's first item, [engine.md](../specs/engine.md) section 4) opens `LessonFlow` (view `lesson`
with `mode` and `then`, the problem waiting behind it), unless it was read just before (`taught`);
a playlist's fixed item does the same for a skill never practised. Problem first, as in Brilliant
(phase 18 B): `full` shows an easy item of the skill to try (`data-lesson-try`, "Probier es zuerst",
not scored; "Überspringen" goes on), then `TheoryDeck` (`data-theory="new"`) with that very item
worked out ("Deine Aufgabe, Schritt für Schritt") before the lesson's pages; when the lesson was read to
the end (not skipped), the problem behind it is `guided`: `ProblemView` opens with the first hint, or
else the first step (`data-help`). The lesson's skip button reads "Kenne ich schon": skipped, the
waiting problem is dropped and the session tests the skill out instead (`testOut`, two checks at its
top level; not for a skill of cards). `short`
shows the lesson's first explanation and its hand-over only. `TheoryDeck` is one page per
screen: a cover (topic icon, what comes, how many pages), then one lesson card per page in a centred
column of at most 44 rem. Swipe, the arrow keys, Back and "Weiter" turn the pages; "Weiter" stays on the
same spot and becomes "Jetzt üben" on the last page; "Überspringen" is always there. Pages taller than
the screen scroll inside (centred with auto margins, so their top stays reachable). The book button and
the lesson offer after three misses open the same deck over the problem (`overlay`), which stays as it
was underneath.

**Fit on every phone.** Besides the `fit` layout, `useAutoFit` (in `ProblemView`) checks after the
layout of each problem that the prompt area and the page do not overflow; if they do, it lowers the root
size `--fit-scale` (text, keys and spacing follow) in steps of 0.03 down to 0.6, and sets
`--fit-shrink` for the keys sized by the screen height. Fonts, figures or a keypad that arrive later
shrink it further until the student first touches or types; after that nothing moves, so "Prüfen" and
"Weiter" stay on the same spot (the feedback scrolls in the prompt area). A window resize (browser bars,
turning the phone) fits again from the stylesheet's value. Held sideways on a short screen, the problem
sits left and the answer with its keys right, and the page takes the full width (the 40rem column
of narrow pages shrank with the fit scale and left long word problems too tall). The number keypad is in calculator order (7 8 9 on top).
`e2e/fit.spec.ts` checks six problem kinds, with figures, on eight screens from 320 × 460 to 430 × 830
and 740 × 360.

**Skipping.** "Überspringen" beside the help buttons, before the first answer only. The rule comes from
the engine (`skipRule`, [engine spec](../specs/engine.md)) with the profile's `skipLimit` (default free;
set by the teacher's personal code R). A skip ends the problem without an attempt (`recordSkip` moves
only the skip trait). A running level check can be stopped ("Gleich loslegen"): the answers so far
place the area, the areas not reached get the school-year prior or a class start (`placeUnasked`), and
free areas (a language with CEFR levels, a profile without a school year) start from zero.

**Teacher mode** has no profile: a learner in memory for the app session, never saved, so a teacher sees
what a student sees.

Verified: Playwright (`e2e/practice.spec.ts`): check, retry, reveal; hints and steps; the 1/4 + 1/6
lesson example whose lcm step starts open and is closed after a round of lcm problems; a full round with
its summary; the lesson offer after three misses; theory first (`e2e/theory.spec.ts`); a new profile through calibration ("Noch nicht
gelernt" with a controlled clock) into the feed. In the browser: a year-7 profile calibrated in 15
items to G = 8.9 in the numbers area, then the feed (easy start, an easier item of the same kind after a
miss, the twin after a shown solution) and the summary. Not verified: real students, read-aloud with
real voices.

## Overview pages (phase 2)

"Where do I stand?" (PLAN.md section 12). Every page reads `useProgress`, which runs the engine's
`summarizeProgress` over the active learner, so the overview, the export and (later) the teacher
dashboard show the same levels.

- **Levels** (`components/LevelBadge.tsx`): icon and word, never colour alone. notStarted → dashed
  circle, started → sprout, gettingThere → rising line, secure → check, mastered → award. What
  calibration only inferred is outlined (dashed, no fill) and reads "Wahrscheinlich sicher" or
  "Wahrscheinlich auf gutem Weg". Skills and topics of later school years that are not started read
  "Später" with a clock. Markers beside a level: "Als Nächstes", "Auffrischen" (a review is due or the
  skill became shaky), and a goal with its date. No percentages.
- **Ring** (`components/Ring.tsx`): fills with progress 0–1. Beside a level word it is decoration
  (hidden from screen readers); on the home tile it is an image named "Sichere Fähigkeiten: 4 von 21".
- **Subject overview** (`screens/overview/SubjectOverview.tsx`, below the band on the subject page):
  before calibration a note to start practising; after it "Als Nächstes für dich" (the engine's next
  topics, at most three). Then all topics by area as cards (icon, name, years, level, markers, ring),
  filtered "Bis Klasse N" (default for a student) or "Alle Klassen" (default in teacher mode). A
  subject with its own levels (`SubjectDef.levels`, CEFR for Dutch) has no filter and no "Später":
  it shows every topic with its level label (A1, A2, B1). Areas without topics say they come soon. Links to the skill map and to "How I learn".
- **Topic page** (`screens/topic/`, own chunk): icon, name, years, level and ring; "Dieses Thema
  üben"; the skills with level, "Üben" and, after the first attempt, "Mehr anzeigen" with attempts,
  right at the first try, hints and worked solutions looked at (neutral words, the student's own
  numbers); the lessons as cards to read at one's own pace (theory to look at, first version); the goal;
  the weekly trend as a line once there is a week of history.
- **Goal** (`GoalPanel.tsx`, PLAN.md 8.9): "Ziel setzen" opens a date field, preset to the suggested
  exam date of the topic in the student's year (`suggestExamDates`) or two weeks ahead. The goal is
  `student.<topic>` with the topic's skills; `goalStatus` gives "Schon sicher: 1 von 2 Fähigkeiten" and,
  when the estimated items exceed the time left, "Bis dahin braucht es noch etwas mehr Übung". The feed
  works on goal skills more often (the scheduler's goal slot). A teacher's goal (phase 6) shows who set
  it and cannot be removed by the student.
- **Skill map** (`screens/map/`, own chunk): one column per school year, rows in curriculum order,
  prerequisite lines drawn in an SVG behind; each node is a link to its topic, with the level icon and
  the level word for screen readers; the student's year is marked; the map scrolls sideways in its own
  box. `layoutMap` is pure.
- **Home ring**: `StudentHome` passes `summary.progress` and the label to the math tile.
- **"How I learn"** (`screens/HowILearnScreen.tsx`, PLAN.md 8.7): the challenge ("Eher leicht",
  "Ausgewogen", "Herausfordernd" → `setChallenge`), what that means now ("etwa 8 von 10 beim ersten
  Versuch", from `targetP`), automatic adjustment on or off (`setDriftOff`), and what the app has
  noticed: sessions, problems, usual minutes, hints and solutions as "selten / manchmal / oft".

Verified: Playwright (`e2e/overview.spec.ts`, three viewports): the filter hides later topics and shows
them as "Später"; a round of times tables moves the skill off "Noch nicht begonnen", shows the
attempts, and fills the home ring; a goal set on the topic page appears on the overview card and can be
removed; a lesson opens from the topic page with its formulas; the skill map has the student's year and
leads to the topic page; "How I learn" changes the target from 8 to 9 of 10 and keeps it after a reload.
In the browser: a calibrated year-7 profile shows inferred levels outlined. Not verified: real students,
screen readers.

## Pen (phase 3)

The design is in [specs/ink.md](../specs/ink.md); the widgets are in [widgets.md](widgets.md#pen-phase-3).

- **Settings → Darstellung**: `tint` (Hintergrundfarbe, six swatches) and `pattern` (Muster: none or one
  of ten, with previews) per profile; `applyAppearance` writes them onto `<html>` ([ui.md](ui.md)).
- **Settings** ("Antworten und Handschrift"): `choice` is `mixed` or `off` (multiple choice now and then);
  `input` is `keys` or `pen` (the default answer mode, also
  changed by the switch above every answer and remembered); `inkTerms` is `off` or `on` (Ink B for
  term answers, a test, off by default). The section also shows the number of learned personal
  prototypes with "Vergessen", and "Proben schreiben".
- **Practice** (`ProblemView`): side calculations by hand go on the Rechenblatt's handwritten page (below); formerly a "Notizblatt" button in the prompt card opened a scratchpad below it
  (nothing analysed, nothing stored, gone with the problem). `AnswerInput` gets `pen={usePen()}`. A
  pen answer that the checker finds wrong first gets the feedback `confirmRead` ("Gelesen: … Hast du das
  so geschrieben?") with "Nein, falsch gelesen" (`misread`: nothing counted, once per problem) and "Ja,
  stimmt" (counted as usual). The answer input is disabled while the question is open.
- **Personal prototypes:** a correction in `PenAnswer` calls `onCorrect(shape, embedding)`; `usePen`
  adds it with `remember` and saves it per profile (`saveInkPersonal`). Teacher mode keeps them in
  memory.
- **Sample collection** (`#/ink/samples`, `screens/ink/`, its own chunk): an intro with age group and
  writing hand (optional), a round of prompts, the stored count, export through `platform.files.save`
  as `openmathesis-ink-samples-<date>.json`, and delete with a confirmation.
- **`FilePort`** (`platform/files.ts`): `save(name, mime, text)`; on the web a Blob and an `<a download>`.
  Tauri and Capacitor will implement it with their file dialogs and share sheets.

Verified: Playwright (`e2e/pen.spec.ts`, three viewports): the scratchpad opens, takes a stroke and
closes; two strokes drawn with the mouse are read as "11", the confirm step appears, "Nein, falsch
gelesen" counts nothing, the keys keep "11" and the right answer is correct; the settings section, a
sample written and stored, and the exported file with its format. In the browser: "17" drawn with the
mouse, its alternatives, the confirm step. Not verified: a real pen, palm rejection on a tablet.

## Read-aloud

`platform.speech` is a `SpeechPort` (`platform/speech.ts`): recordings of a language pack where there are
any, else the Web Speech API. `platform/recordings.ts` finds the files (`packs/*/voice/<lang>/`), which
the build emits but the service worker does not precache. `prepare(lang)` runs when a language subject
opens or marked words of the language are shown: it loads the index, then puts every part into the
cache `openmathesis-voice` (and removes files of older versions). `play` cuts the clip out of its part and
decodes it with WebAudio, or, where the browser refuses Ogg Opus (Safari before 18.4), with
`platform/oggOpus.ts` (`opus-decoder`, libopus as WebAssembly, loaded only then); without a tap on the page yet, or when a file cannot be had, it reports false
and the device voice is used. `canSay(text, lang)` tells whether a text can be heard at all. For the Web
Speech API `pickVoice` chooses
an installed voice per locale: the Swiss variant first (de-CH, fr-CH, it-CH), then the language (de-DE,
fr-FR, it-IT; en-GB before en-US), and only voices on the device (`localService`): a network voice
such as Chrome's "Google Deutsch" would send the text to a server (phase 10, privacy audit). Romansh has no voice anywhere, so
`canSpeak('rm')` is false unless one is installed; Romansh is never read with another language's voice.
Voices arrive asynchronously in some browsers; the port notifies subscribers. The rate is 0.9.

`<ReadAloud text={said.spoken} />` (`components/ReadAloud.tsx`) is the button: a speaker icon that turns
into a stop icon while speaking, hidden when no part of the text can be heard. It always reads the `spoken`
form of a Said, which has words for the math. Speech stops when the text changes or the button goes away.
Verified: unit tests for the voice choice and late voices. Not verified: the voices of real devices
(Android System WebView and WebKitGTK have none; native plugins come with those builds, PLAN.md 5).

**Target languages** (language packs, [dutch.md](dutch.md)). `speak` and `canSpeak` take any BCP 47
tag besides the app locales (`nl-NL`: that tag, then `nl`). Text may mark words in another language
(`⟦nl-NL|het huis⟧`, pack-sdk `rich.ts`, made with `t.foreign` or `inLanguage`): `spokenParts` splits
the spoken text, each part is played or spoken in its language, one after the other,
and a part without recording and voice is left out. `RichText` gives marked words a `lang` attribute. The button
shows when any part can be heard (`canSay`); its main language is the pack's
locale (`lang`, a German-only pack read in German under a French UI).

Autoplay (`learning/autoSpeak.ts`, `ProblemView`): when the pack declares `language.autoSpeak`, the
target-language words of a new prompt (`foreignWords`) that were not heard yet in this session
(`takeNewWords`) are spoken by themselves, and the right answer's words when it is checked correct or
shown. A replay button ("Wörter anhören") speaks them again. Nothing plays without a recording or a voice.

Feedback in a language pack (`HearWords` in `ReadAloud.tsx`, from `FeedbackBox`): a speaker with the
target-language words themselves ("Aussprache anhören"), so the student can hear the pronunciation
after any answer. The words are `answerWords(problem)` (the right answer; a gap `___` in the shown
prompt is filled with it) or else the prompt's words; after a retry only the prompt's words. Without
a voice the words are shown as text instead. `VoiceMissing` puts a note above the prompt when the
pack's language cannot be heard (recordings not fetched yet, or no voice), once per app start and language.

Voice needs: a level with `needs: { voice }` is replaced by another level of the generator, or another
generator of the skill, when `canSpeak` is false (`usableChoice` in `learning/packContent.ts`, used by
the session and the calibration). Settings, under "Sprache", lists the target languages of installed
packs that have no voice (`neededVoices()` in `content.ts`, `data-voice-hint`) with a short note on
installing one in the system settings.


## Summary and "Wozu?" (phase 4)

Two pack content types from the topic folders (spec: [problem-contract.md](../specs/problem-contract.md)
sections 5a and 5b), read through `learning/engine.ts` (`summaryFor`, `usesFor`, `subjectUses`,
`usesForYear`).

- **Summary** (`screens/topic/SummaryScreen.tsx`, route `#/topic/<id>/summary`, own chunk): the topic's
  key ideas, rules, words and worked examples to read at one's own pace. Blocks render inside
  `ReadingExplain` (`screens/practice/Steps.tsx`), which gives worked examples the explanation context
  outside a session (steps of known skills start closed). "Drucken" calls `window.print()`; the print
  style hides the controls and maps the tokens to the system colours `CanvasText`, `Canvas` and
  `GrayText`. The topic page links to it at the top of the lessons section.
- **"Wozu?" on the topic page** (`data-topic-uses`): the topic's uses cards filtered to the student's
  school year (all cards in teacher mode, or when none fits the year). A card
  (`screens/uses/UseCardView.tsx`) shows the field icon, who uses it and the perspective (everyday,
  trade, further education), the situation with read-aloud, an optional scene and an optional model: one
  slider whose value goes into the card's formulas, computed exactly with core's parser and arithmetic
  and rounded only for display. A line's unit is a core `UnitId`, shown in the Swiss form: money through
  core's `formatMoney` ("Fr. 12.50"), other units as `unitSymbol` after a no-break space.
- **"Where maths is used"** (`screens/uses/UsesScreen.tsx`, route `#/uses/<subject>[/<field>]`, link
  from the subject overview): chips for the areas of life and work that have cards (18 fields, Lucide
  icons in `fields.tsx`); a chosen field lists its cards grouped by topic, each group linking to its topic.

## Lernkarten (decks)

Spec: [decks.md](../specs/decks.md). `learning/packContent.ts` `deckFor(topic)` gives a topic's deck.
The topic page has a Lernkarten section (`data-topic-cards`) linking to `#/topic/<id>/cards`
(`screens/topic/DeckScreen.tsx`, own chunk through `OverviewRoutes.tsx`): the cards as a grid, each a
button that turns over to its fact (`aria-pressed`, the hidden side `aria-hidden`, transition off with
reduced motion), a read-aloud button per card, collected cards in colour and the others as dashed
outlines. Counts ("3 von 8") come from `summarizeProgress` and appear on the topic page, each topic card
and the subject overview (`data-subject-cards`). The subject page's practice band and its tagline are
shown for every subject with content; the Rechenblatt and the page of uses only where the subject
declares them (`SubjectDef.tools`, `hasTool`), and the session hides the Rechenblatt button for items
of a subject without it. Teacher mode works with `MAIN_SUBJECT` (maths) only for now. E2E: `e2e/cards.spec.ts`.

### Words ("Meine Wörter", phase 18 C)

Before a card the student has not met (language packs and decks), the session shows "Neu für dich"
(`screens/practice/WordIntro.tsx`, `data-word-intro`): the item's explanation steps, the word spoken
when the pack reads aloud, a "Weiter" button. `packContent.ts` `instanceFor` finds an instance for the
card the engine names (`Choice.fact`); `factToIntroduce` says whether to show it first; the session
then calls `introduceFact`.

A language subject's overview links to `#/words/<subject>` (`screens/topic/WordsScreen.tsx`, own chunk,
`data-link="words"`): counts (met, due today, known), then per topic every card met with "im Lernen" or
"sitzt" and when it comes back ("heute dran", "in 3 Tagen"). Labels are deck card names, else the
target-language answer of an instance that asks the card. "Wörter wiederholen" (`#/words/<subject>/review`,
`data-review-words`) is a session with `plan.words`: due cards only, nothing new. E2E:
`e2e/dutch.spec.ts`; other tests pass the intro with a locator handler (`onboardStudent`,
`skipIntros`).

Lesson cards on the topic page are wrapped in `ReadingExplain` too; before, an example card there had no
explanation context and could not open a step.

## Rechenblatt (phase 4)

A sheet of lines where every line shows its result while the student types (PLAN.md section 12). The
maths is core's (`parseExpr`, `toPoly`, `evaluate`, and `simplify.ts`: `simplify`, `substitute`,
`linearSolutions`; see [core.md](core.md)); the app only decides what a line means and how it looks.

- **What a line is** (`rechenblatt/evaluate.ts`, `evaluateLine`, `evaluateSheet`): empty; unfinished
  (the parser stopped at the end of the input, so nothing is shown); unreadable (a hint after a pause of
  0.9 s: an unknown character, `3 x 4` with x as a times sign, a number too long, or a general
  hint with an example; never red); a number (exact fraction, also as a mixed number and as a decimal, exact up to 8
  places, else `≈` rounded); a term (collected, school order, `simplify`); an assignment `a = 3/4` (the
  letter is remembered for the lines below and listed under the sheet); a linear equation in one
  letter (`x = 4`, or in words "no solution" / "every number is a solution"); a statement without
  letters (true or false); or calmly "cannot" (division by zero, too big, other equations, several
  letters). Size guards (exponents, expansion size) keep typing responsive; a line that throws shows a
  hint instead. A plain mixed number `2 3/4` is read as 2¾; trailing `=` are ignored.
- **How it looks** (`display.ts`, `describeResult`): LaTeX in the locale's notation (decimal comma or
  point, Swiss `'` grouping), decimals first when the line had decimals, a `spoken` text for screen
  readers and an `insert` text for tapping.
- **Editor** (`SheetEditor.tsx`; the lines while they are edited: `useLineEditor.ts`; a line's result:
  `ResultBox.tsx`): one `<input>` per line; Enter makes a new line below, Backspace on an
  empty line removes it, Alt+↑/↓ moves it, ↑/↓ go to the previous or next line. The current line shows
  move and delete buttons. A key row (`· : / ^ ( ) = x`, sticky, one row on a phone) types into the
  current line without taking the focus. Tapping a result puts it into the current line (in brackets
  when it is compound) or, on its own line, into a new line below. `*` and `:` are accepted for · and ÷.
  Results are announced politely (`aria-live`) after the pause; each input is described by its result.
- **Animation** (`motion.ts`, Web Animations API, durations from the motion tokens): a first result
  slides in, a changed one cross-fades (the old content as an inert ghost), lines move smoothly when
  reordered (FLIP). Nothing moves when motion is reduced (`data-motion="reduced"`).
- **Saving** (`useSheet.ts`): changes are saved 300 ms after the last keystroke and at once on leaving
  the sheet, on `pagehide` and when the page is hidden (`data-saved` shows it). A sheet with nothing
  written is not stored (a new sheet gets its id at once but appears in the list only once written on).
  In teacher mode sheets belong to `'teacher'`.
- **Screens** (`RechenblattScreens.tsx`, own chunks through `RechenblattRoutes.tsx`): the list of the
  profile's sheets (newest first, preview, rename, delete with a confirmation) and one sheet on the full
  screen ("Blatt vom 5.12.2026" until renamed). Linked from the student home (below the subjects) and
  from the mathematics band on the subject page.
- **Beside a problem** (`RechenblattPanel.tsx`): the calculator button in the session header opens the
  profile's practice sheet ("Beim Üben") as a side panel from 64rem and as a bottom sheet below; the
  practice page gets padding so everything stays reachable. It is closed until the student opens it,
  takes the focus only with a fine pointer (no keyboard popping up on touch), closes with Escape and
  returns the focus to the button. Nothing done there reaches the learning engine. Not offered during
  calibration.
- **Two pages** (`SheetPages.tsx`): every sheet has "Getippt" (the computing lines) and "Von Hand", a
  surface for pen or finger (the `Scratchpad` widget with eraser, undo and clear). The strokes are
  stored with the sheet (`SheetRecord.ink`, never read, counted or exported), and the sheet opens on
  the page last used (`page`). A sheet with only handwriting is not blank. This replaced the separate
  "Notizblatt" of the problem card (one notebook instead of two, user feedback 2026-12-05).

- **Graphs and sliders (Rechenblatt v2, phase 9)** (`FunctionView.tsx`, `plot.ts`): a line
  `y = term in x` (stored letters put in) is a `function` result. Below it a graph is drawn, an SVG of
  x and y from −10 to 10 with a grid and axes. It has 161 exact samples in steps of 1/8, and the curve
  breaks where there is no value or the value is far outside. A table button shows the value table
  for x = −3 … 3. A line that only stores a number (`a = 2`, `k = -0,5`) gets a slider. It reaches at
  least ±10, in steps of 1, or 0.1 for decimals. Moving it rewrites the line, so every line below that
  uses the letter follows, graphs included. "Abspielen" sweeps the slider up and down, about four
  seconds one way, and is not offered when motion is reduced. The slider keeps its range while the
  line stays the same letter.

Verified: unit tests (`evaluate.test.ts`: kinds of lines, variables, guards, a fuzz test; store and
migration; router), Playwright (`e2e/rechenblatt.spec.ts`, three viewports: a new sheet from the home
link, `3/4 + 1/6` shows 11/12, `2x + 3 = 11` shows x = 4, both still there after a reload and the sheet
in the list; the panel beside a problem opens, keeps its line, closes and gives the focus back;
`a = 2` and `y = a x + 1` draw a graph, the value table shows 3 at x = 1, the slider makes it
`a = 3` and the graph and table follow). In the
browser at 375 and 1280 px, light and dark. Not verified: screen readers, a real phone keyboard.

## Classroom loop (phase 5)

**Export ("My progress", `#/export`, students only).** `ExportScreen` shows the student's export code
as one QR code (`components/QrCode.tsx`: `uqr`, error correction M, one SVG path, dark on light in
every theme through the tokens `--qr-dark` and `--qr-light`), the name and the day, a line that nothing
goes over the internet, "Save as a file" (`FilePort`, a `.txt` file holding the one-line code, for
learning from home), and in plain words what the code contains and what it does not. The code is built
by `learning/exportCode.ts` from the learner state with the engine's codec
([export-codec.md](../specs/export-codec.md)); the minutes and problems of the last week come from the
learner's own activity log (`LearnerState.activity`, written by `endSession`). The student home links to
it below the Rechenblatt. E2E: `e2e/classroom.spec.ts`.

**Teacher codes (teacher, `#/class/:id/codes/:tab`).** `teacher/ClassCodes.tsx` has four tabs:
the class code (label, school year, a starting point per area, `ClassPanel`), a class session (mode,
length, export at the end, up to 15 focus topics, with the short code when it has at most three topics,
`SessionPanel`), goals from the year plan (`YearPlan.tsx`: the engine's `suggestExamDates` for the
class's school year, editable dates, merge and delete; the chosen ones become a goal code) and the
playlist board (`PlaylistBoard.tsx`). Every code goes through `teacher/codes.ts`: the class id is made on
first use and stored with the class, the device key once (`learning/signing.ts`, WebCrypto Ed25519), and
`makeCode` signs when there is a key. `CodeDisplay` shows the QR code beside its check animal
(`components/CheckAnimal.tsx`, plain SVG shapes from the engine's traits, colours from the `--animal-*`
tokens) and the short code, with a full-screen view for the projector. Format and acceptance rules:
[export-codec.md](../specs/export-codec.md#teacher-codes-kinds-c-s-g-p-r).

**Code from my teacher (student, `#/code`).** `screens/TeacherCodeScreen.tsx` reads a code with the
camera (`platform/useCamera.ts`, shared with the scan station) or typed (the short code, or a pasted
full code). `learning/teacherCode.ts` decides (`readTeacherCode`): kind, version, class and signature
against the profile's class link. The screen shows the check animal and what the code does, and
applies it: a class code sets `Profile.classLink` (home shows "Klasse 5b"; calibration starts from the
teacher's starting point), a session code opens `#/lesson/<mode>/<amount>/<export|stay>/<topics>`
(`LessonScreen`: the engine's session inside the topics' skills, ending on the export code when asked),
a goal code adds teacher goals to the learner, a playlist code saves a playlist.

**Playlists (student, `#/playlists`, `#/playlists/:id`, `#/playlists/:id/play`).** Built by hand
(`components/PlaylistEditor.tsx`, the same form and list as the teacher's board, so a rebuilt playlist
shows the board's animal), from the topic page ("In eine Playlist", `screens/topic/AddToPlaylist.tsx`)
or from a code. Playing uses `SessionScreen` with a `script` (`scriptSource`; no "again" at the end, no test-out): `learning/playlist.ts` turns entry and
position into skill, generator and level (easy: the first level, medium: the middle one, hard: the
last), with the teacher's seed as `<seed>:<entry>:<pos>` so every device gets the same problems. The
engine learns from every answer as usual; progress per entry is saved after each problem, so a
playlist can be left and resumed. Entries can be changed until the first problem is done. The
Wochenplan marks weekdays per playlist; the list shows today's first.

**Skip limit per student (teacher, student page).** `teacher/SkipRules.tsx` shows the student's skip
rate from the last export ("Überspringt selten / manchmal / oft") and a choice of four limits; any
limit but the current one shows a personal code R for that profile id. The student's device stores the
limit as `Profile.skipLimit` ([export-codec.md](../specs/export-codec.md), kind R).

**Teacher home.** The cards "Lernstände einlesen" and "Klassenrunde starten" lead to the classes;
exams and packs are still marked "coming soon". Below them, "So geht's im Unterricht" walks through the
classroom loop in five steps (the in-app teacher walk-through; the full guide is
[docs/guides/teacher.md](../guides/teacher.md)).

E2E: `e2e/codes.spec.ts` (teacher and student devices in two browser contexts: class, short and
signed session code, playlist board with the same animal, another class refused, a playlist built by
hand). Unit tests: `learning/teacherCode.test.ts`, engine `codec/teacher.test.ts`.

The CSP allows `'wasm-unsafe-eval'` in `script-src` for the QR reader's WebAssembly (zxing-wasm, used
where the browser has no `BarcodeDetector`); the `.wasm` file is precached for offline use.


## Exams (phase 6)

`#/exam` (teachers): the exam composer screen and the PDF writer, described in
[exam.md](exam.md). The teacher home links to it ("Prüfung erstellen"). `FilePort.save` takes bytes
as well as text for the PDF. The service worker also precaches the two Andika `.woff` files the PDF
writer needs (`vite.config.ts`).

## Personal space (phase 7)

`#/themes` (both roles, from Settings → Darstellung), `#/avatar` and `#/board` (students): themes with
import, the avatar builder and the sticker board, described in [personal-space.md](personal-space.md).
The figure replaces the letter avatar on the profile picker, the home chip and Settings; the home page
shows the board beside it. The practice screen plays the reward burst and sounds and, at the end of a
round, adds the effort toward a surprise sticker. `FilePort.open` takes a size limit (theme files up to
5 MB).

## The world (phase W1)

`#/world` (students, from the home page: "Das Dorf"), a lazy chunk in `src/world/`; design in
[world.md](world.md), rules in [quests.md](../specs/quests.md).

| File | Contents |
|---|---|
| `content.ts` | The installed world (`worldIndex([worldPack])`), a toolkit with the world's and the content packs' messages, loading the stored state. |
| `WorldScreen.tsx` | The screen: head (place, money, backpack, map/list), the quest card, the map or the list, the dialog, the task screen; quests and tasks. State in `Profile.world`, written on every action except a step. |
| `useWalker.ts` | Walking: the position in a ref the canvas reads every frame, the path at six tiles a second, entering and leaving places, a key pressed while walking as the next step; at once with reduced motion (`motionReduced`). |
| `WorldPanels.tsx` | The list view, the purse and the dialog panels (offers, talk, make, give, shop, backpack, thanks); one `OfferItem` for the board's offers and those of the person spoken to. |
| `renderer.ts`, `MapCanvas.tsx` | Canvas 2D: tiles drawn from `--world-*` tokens (re-read every second, so theme and dark mode apply), people from their avatar layers, the walker, marks on the next step's place or station. Keys WASD/arrows walk (a key pressed while walking is the next step), Enter/Space talk, a click or tap walks there (and talks, on a person or station). `data-at` holds the position for tests. |
| `TaskView.tsx` | The person who asks, the step's line, a helper for the situation's interaction (coins and notes, basket, steppers) that only types into the answer box, then the normal `ProblemView` with its input, help and worked solution (inside an `ExplainContext`, like a session). |
| `Activity.tsx` | Order and match activities: not graded; a wrong choice says "not yet" and nothing is recorded. |
| `QuestCodes.tsx`, `join.ts` | The teacher's quest code (tab "Quest" under the class codes) and applying it on the student device. |

A task is bound by the same scheduler as the feed (`bindTask`, one world session per visit in
`endless` mode); the attempt goes through `recordAttempt` and `afterAttempt` with the scheduler's
generator and level, so overview pages, export and dashboard see it as usual. Amounts are written with
core's `formatMoney` ("Fr. 3.50", "Fr. 8.–", "CHF 3.50" in English), the coins' units with
`unitSymbol`. The list view gives the
same world as buttons for keyboard and screen-reader use; the canvas is decorative for them.


## Prototypes on the published site

`src/prototypes.ts`: the village world (world screen, quest codes, joining by quest code) is a
prototype, switched off everywhere (user, 2026-12-10; before that it ran locally). `vite.config.ts`
sets the constant `__PROTOTYPES__` from `VITE_PROTOTYPES=1`; without it the lazy imports guarded by
the constant disappear from the bundle, also on the dev server. The world's e2e tests run only with
`VITE_PROTOTYPES=1` set for both the build and Playwright.

## Ways to learn

The subject page's main button "Lernen" starts the autopilot (endless; the engine chooses inside the
subject's skills and shows a skill's theory when it is new). Beside it a round of 10 and a 15-minute
session, and a "?" disclosure (`ModesHelp`) that explains each mode and topic practice. The home page
offers "Alles gemischt lernen" (`#/learn/all`), the autopilot over every subject.
