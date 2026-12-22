# OpenMathesis — Master Plan

Written 2026-12-04 by the planning model. From here on an implementing model builds the app phase by phase.
This file is the source of truth for decisions, architecture and roadmap. Curriculum reference data lives in
[docs/curriculum-notes.md](docs/curriculum-notes.md).

**How to use this document**

- Read sections 1–3 at the start of every session; read the section for the phase you are working on in full.
- Work one phase at a time (section 14). Tick the checkboxes there as deliverables are finished.
- When you deviate from the plan, add one line to the decision log (section 17) saying what and why.
- Document as you go (section 15). Documentation and theory notes are part of every phase, not a later task.
- Library versions quoted here were checked on 2026-12-04. Re-check current docs before installing or
  using an API; do not trust this file or memory for API details.
- Sections marked **Gate** need the user (a real device, a teacher, an account, a taste decision). Stop and ask.

---

## 1. What we are building

An adaptive learning app for Swiss schools, usable on Windows, macOS, Linux, iPad, Android tablets and
phones. The home screen shows every school subject as a colored tile. Mathematics (grades 1–9) comes
first; the other subjects are placeholders until their phase. Content order after that (user, 2026-12-04):
Gymnasium and first-year university mathematics; then NMG, physics, biology and chemistry (Natur und
Technik in years 7–9 and the Gymnasium sciences); Dutch for German and English speakers; then German,
every foreign-language pair, RZG, ERG, Medien und Informatik and Berufliche Orientierung (phases 11–17).
Outside mathematics the subjects are taught through play: worlds to explore, cards, stories, experiments
to try, always along the curriculum and with theory to look up. A profile may also have no school year,
for anyone who simply wants to learn something (for example an adult learning Dutch).

The student experience is a feed: an on-device algorithm decides which problem comes next. Every problem is
procedurally generated, has a satisfying result most of the time, and carries its own step-by-step solution
whose level of detail adapts to what this student can already do. A first-run calibration finds out where
the student stands. Students can answer by keyboard, on-screen math keypad, or pen.

The teacher uses the same app in teacher mode. There is no server: every installation works on its own.
Students press *Export* and show QR codes; the teacher scans them and sees where each student and the class
stand and struggle. Teachers can start a class session by showing a QR code, and can generate printable
exams as PDF.

The app is an open platform. Subjects, chapters, themes and languages are packs. An AI agent can author a
new pack through an MCP interface, validate it, and produce one file that is loaded onto student devices.

## 2. Principles (do not break these)

1. **Engine plus packs.** The app is a content-agnostic engine. Mathematics is pack number one and is built
   with exactly the public pack SDK that third parties get. If the math pack needs something, the SDK gets it.
2. **Offline and local.** No network requests at runtime, no accounts, no telemetry. Enforced by CSP and a test.
   One exception, from the app's own address only: the recordings of a language are fetched once, when its
   subject is first opened (2026-12-22).
3. **Reproducible problems.** A problem instance is fully determined by
   `(pack, packVersion, generator, level, seed)`. Nothing else needs to be stored to show it again.
4. **Answer first.** Generators choose a nice result first and build the problem around it.
5. **Language-neutral data, per-locale rendering.** Generators produce data; text is rendered per locale.
   Every prompt also has a speakable form and every figure a text alternative (needed for read-aloud now
   and an audio-only mode later).
6. **Minimal data.** Store aggregates, not behavior logs. Anything leaving the device is a few numbers per skill.
7. **Kind by design.** Optimise learning, not time in app. No countdowns by default, no loss-framed streaks,
   no leaderboards, no notifications, never a penalty for a recognition error or for asking for help.
8. **Verifiable intelligence.** The adaptive algorithm is tested against simulated students, and every
   generator against contract tests. Both run in CI and gate merges.
9. **Permissive only.** Dependencies, fonts, sounds, images and training data must be MIT / Apache-2.0 / BSD /
   ISC / OFL / CC0 / CC-BY or self-made. No GPL/AGPL, no non-commercial, no no-derivatives. The project
   itself is MIT-licensed (decided 2026-12-04), so everything it ships must allow that.

## 3. Decisions

### 3.1 Decided by the user (2026-12-04)

| Topic | Decision |
|---|---|
| Stack | Web tech: TypeScript + React, one codebase |
| First release | Installable web app (PWA) plus desktop installers; app-store builds later |
| First content | One strand through all grades: numbers and arithmetic, grade 1 to 9; geometry and units/data after |
| Languages | All five (DE, FR, IT, EN, RM) from day one, AI-written; Rumantsch marked beta until a native review |
| Sessions | Several modes: timed (default 15 min, adjustable), endless with soft break hints, and teacher-started by QR code |
| Customization | Themes, avatar, collectibles. Custom theme wishes (e.g. tennis) are built by the teacher with an AI and loaded onto the student's device. "The software should really be open." |
| Handwriting | Full math handwriting early (not only digits) |
| License | MIT (decided 2026-12-04): anyone may build add-ons and learning packs under any license; no commercial interest. Repository public, app on GitHub Pages |
| Documentation | Markdown documentation is written while implementing, not afterwards (section 15) |
| Theory notes | Every topic gets a written theory note. It need not be shown in the app; it exists for completeness and so that an AI can later read it and build better problems and lessons (7.8) |
| Overview pages | Students get overview pages that show where they stand in each topic and how well they understand it (section 12) |
| Content scope (during phase 2) | Mathematics to the Matura and the first university courses; NMG; Natur und Technik and Gymnasium physics, biology, chemistry; German; vocabulary and courses for French, English, German, Italian in every pair (Romansh only as the learner's own language) and Dutch from German or English; RZG; ERG; Medien und Informatik; Berufliche Orientierung with a focus. Order: mathematics, NMG, physics, biology, chemistry, Dutch, then the rest. Subagents may author content in parallel. Phases 11–17 |
| Learning through play | Outside mathematics: interactive, playful, fun and still instructive; several modes per topic (explore a 2D world, cards, games), theory and memory aids; follow the curriculum |
| Feed everywhere | One item per screen, swipe to the next ("TikTok style"), in every subject |
| Language learning | Duolingo-like where it helps learning; content depends on the learner's own language (a German speaker learns French differently from an Italian speaker) |
| No school year needed | A class-independent mode for self-learners, e.g. "I just want to learn Dutch" |
| A world to play in (2026-12-05) | Keep the feed and extend: a world above the subjects where the student's avatar walks (WASD, mouse, touch), helps people and solves real problems that combine subjects (cashier, baker, farmer, carpenter, a doctor in France); procedural quests at the student's level; earn simplified money and things, make things; collectibles; years 1–9 and every subject somewhere in it, including sustainable development; LP21 throughout and references to teaching materials (e.g. Young World); quests shareable by teacher QR; endlessly extensible. Design: [docs/architecture/world.md](docs/architecture/world.md), phases W1–W5 |

### 3.2 Assumed by the planner (user may veto any of these)

- React 19 with Vite; CSS custom properties as design tokens; no CSS framework.
- Lehrplan 21 is the curriculum anchor. Skills carry LP21 codes; PER (Romandie) and Piano di studio (Ticino)
  get mappings later. Kindergarten is out of scope for now.
- Several student profiles per device (shared class iPads are common in lower primary). No passwords.
- No AI model runs inside the app. Explanations are generated by code. AI is used only for authoring packs.
- Student and teacher mode live in one app; the role is chosen at first launch and can be switched in settings.
- An export contains a display name chosen by the student and a random profile id. The teacher can rename locally.
- Read-aloud uses the system text-to-speech where it exists; recorded or neural audio is a later option.
- Sound is off by default (classrooms); motion respects the system reduced-motion setting.

## 4. What the research says (short)

Full sources are listed in section 18. Evidence strength is noted because some popular claims are weak.

- **Target success rate.** The "85 % rule" (Wilson 2019) comes from machine-learning models, not children.
  The best precedent is Math Garden: Elo-based adaptivity with child-selectable levels of about 90 / 75 / 60 %
  success. Higher success rates led children to practise more and gain more (Jansen 2013); other studies
  found harder items gave better learning per item. So: default near 75 %, let the child choose, adapt slowly.
- **Learner model.** Elo-style models per skill with an uncertainty function `U(n) = a / (1 + b·n)`
  (start a = 1, b = 0.05) are simple and predict as well as heavier models (Pelánek 2016). Rate the
  template/difficulty bucket, not each generated instance.
- **Interleaving** is the strongest finding for school math: mixing problem types gave d ≈ 0.8 on delayed
  tests in grade 7 classrooms (Rohrer 2015, 2020). Evidence for pure spacing of procedures in children is
  mixed. So the feed mixes 30–50 % earlier skill types in; FSRS-style scheduling is used for facts only.
- **Worked examples** help (g ≈ 0.48 in math), correct examples beat incorrect ones, and their value fades
  as skill grows (expertise reversal), so detail must fade too.
- **Hints.** Asking for a hint before any attempt, and clicking through hints faster than they can be read,
  both predict worse learning. Math Garden reduced skipping by delaying the "?" button a few seconds.
- **Learning styles** (visual vs auditory learners) have no supporting evidence. What works for everyone:
  words plus pictures together, several representations of the same idea, pictures faded as skill grows.
  So we offer several explanations per topic to every student and never sort children into types.
- **Rewards.** Expected tangible rewards undermine children's intrinsic motivation; informative positive
  feedback raises it. Leaderboards and badges have conflicting evidence. Timer effects on anxiety are contested.
- **Placement.** ALEKS for grades 1–3 uses at most 14 questions and stops after 5 wrong; it has an
  "I don't know" button. Short placement plus continued calibration during normal use is the right shape.
- **Children's design codes** (UK ICO, 5Rights) name endless scroll, autoplay and reward loops as harmful
  and ask for break nudges and easy stopping. The endless mode therefore has break hints and is not the default.
- **Switzerland.** LP21 math has three areas (Zahl und Variable; Form und Raum; Grössen, Funktionen, Daten
  und Zufall) and three aspects (Operieren und Benennen; Erforschen und Argumentieren; Mathematisieren und
  Darstellen). Written multiplication and division are no longer required; semi-written strategies replace
  them. Solving linear equations by equivalence transformations is "Erweiterung" (extended), not a basic
  requirement. German-speaking school math uses a decimal point, an apostrophe for thousands, `·` and `:`;
  Romandie and Ticino use a decimal comma. Swiss German never uses ß. iPads dominate primary schools and
  are often shared.
- **Subject colors.** Only a few are real conventions in the German-speaking world: Mathematics blue,
  German red, biology/nature green, English yellow (weaker). lehrplan21.ch has no color scheme. The rest
  of the palette is our own choice (docs/curriculum-notes.md).

## 5. Technology

| Concern | Choice | Notes |
|---|---|---|
| Language, UI | TypeScript (strict), React 19, Vite 8 | TypeScript pinned to 6.0: typescript-eslint 8 needs TS < 6.1 |
| Toolchain | Node 24 LTS, pnpm workspaces, Vitest 5, Playwright, fast-check | Node 24 in `~/.local/share/node-24` on the dev machine; Rust still missing (needed for Tauri) |
| State | Zustand for UI state; engine is framework-free | |
| Styling | CSS custom properties (tokens) + CSS Modules | Themes only change tokens and assets |
| Motion | `motion` library + CSS; WebAudio-synthesized sounds | Honors reduced motion |
| Math display | KaTeX | Also emits MathML for screen readers |
| Math input | Own digit keypad (young grades); MathLive `<math-field>` (fractions, powers, terms) | MathLive is MIT, has speech output and custom virtual keyboards |
| Expression checking | Own rational/polynomial core; Compute Engine (lazy-loaded) for parsing LaTeX | Equivalence by normal form plus numeric spot checks, never a bare symbolic verdict |
| Storage | IndexedDB via Dexie 4 behind a `StoragePort` | Plus `navigator.storage.persist()` and a profile backup file |
| PWA | vite-plugin-pwa (Workbox) | Precache shell and math pack; lazy chunks for teacher mode, exam, ink model, MathLive |
| Desktop | Tauri 2 | Needs Rust and system packages on Ubuntu |
| Mobile (later) | Capacitor 8.x wrapping the same `dist/` | More mature plugins than Tauri mobile; iOS builds need macOS or CI |
| QR | Generate with `uqr` or `qrcode`; scan with the `barcode-detector` polyfill (zxing-wasm) | Payloads Base45 in alphanumeric mode |
| PDF | Spike two routes: typst.ts (WASM) and jsPDF + svg2pdf.js + MathJax SVG | See section 10.2 |
| Handwriting | Own small CNN, inference in plain TypeScript (int8 weights in JSON) | Section 9; no ONNX runtime (decision log) |
| Sandbox | quickjs-emscripten inside a Web Worker | For imported code packs only |
| Spaced repetition | ts-fsrs (facts only) | |
| Text-to-speech | `SpeechPort`: Web Speech API; native plugin on Android; optional Piper WASM voices | No Romansh voice exists anywhere |
| MCP | Official TypeScript SDK, stdio transport | Check which spec version Claude Code negotiates before choosing SDK v1 or v2 |
| Schemas | Zod 4, exported as JSON Schema for pack validation and MCP | |

**Platform adapter.** All platform-specific calls go through small ports in `apps/app/src/platform/`:
`StoragePort`, `FilePort` (save, open, share), `CameraPort`, `SpeechPort`, `HapticsPort`, `PrintPort`.
Web, Tauri and Capacitor each implement them. Nothing else may touch a platform API.

**Known platform traps.**
- Safari deletes site storage after 7 days without a visit for sites that are not installed to the home
  screen, and data loss in installed web apps has been reported. On iPad the web app is fine for a pilot,
  but real school use on iPads needs the native build. Always offer profile backup export.
- WebKitGTK (Tauri on Linux) probably has no speech synthesis and an incomplete print API.
- Android System WebView has no speech synthesis; use a native plugin there.
- `BarcodeDetector` returns strings, so binary QR payloads get mangled. Hence Base45.
- iPad Scribble works in ordinary `<input>` fields but not in a canvas or in `<math-field>`.

## 6. Repository layout

```
apps/app/                React app (student and teacher mode), PWA; later src-tauri/ and capacitor/
packages/core/           Pure TS: schemas, seeded RNG, rationals, expression AST, answer checking,
                         units, number formatting and parsing per locale
packages/engine/         Learner model, scheduler, calibration, session state machine, review,
                         traits, export codec (bit packing, Base45, frames)
packages/pack-sdk/       Authoring API: defineSkill, defineGenerator, defineLesson, text and scene builders
packages/pack-runtime/   Pack loading, validation, in-process host and QuickJS sandbox host
packages/widgets/        React components for scenes, manipulatives and answer inputs; SVG print renderers
packages/ui/             Design tokens, themes, primitives, reward animations
packages/ink/            Stroke model, segmentation, recognizer, layout parser, synthetic handwriting
packages/exam/           Exam composer and PDF renderers
packages/pack-cli/       `omp` CLI: init, validate, sample, review-sheet, build
packages/mcp-server/     MCP server wrapping the CLI library functions
packs/math-ch/           First-party mathematics pack, one folder per topic:
                         topics/<topic>/{topic.ts, theory.md, skills, generators, lessons, i18n}
packs/subjects/          Metadata for the placeholder subject tiles
packs/themes-default/    Built-in themes, avatar parts, sticker sets
tools/sim/               Simulated students and scheduler reports
tools/ink/               Training (TypeScript, worker threads) and measuring of the recognizer
tools/voice/             Recording a language pack's phrases (packs/<pack>/voice)
docs/                    README (index), progress log, architecture/, specs/, decisions/, authoring/,
                         guides/, curriculum notes (see section 15)
```

**Layering rules.** `core`, `engine`, `pack-sdk` and all pack code are pure TypeScript: no DOM, no React,
no `Date.now()` or `Math.random()` (clock and RNG are injected), runnable in Node, a Worker and QuickJS.
`widgets` and `ui` know React but not the engine. Only `apps/app` wires things together.

## 7. Domain model

### 7.1 Subjects, areas, topics and packs

Content has four levels: **subject → area → topic → skill**.

- A **subject** is a tile: id, names in five languages, color, icon. List and proposed colors:
  docs/curriculum-notes.md.
- An **area** is a large part of a subject. For mathematics these are the three LP21 areas.
- A **topic** is what a teacher would name as a unit, e.g. "Adding and subtracting fractions". It groups
  2–8 skills, has a theory note (7.8) and lessons, and is the unit shown on the overview pages (section 12),
  chosen for class sessions and exams, and summarized for the teacher. Expect 60–80 topics for
  mathematics grades 1–9. Defined with `defineTopic({ id, area, names, years, skills })`.
- A **skill** is the fine-grained unit the engine tracks (7.2).

A **pack** contributes topics, skills, generators and lessons to a subject, or contributes a theme, or a
language. Pack kinds: `content`, `theme`, `language`.

### 7.2 Skills

A skill is a node in a prerequisite graph (a DAG). Expect roughly 300 skills for mathematics grades 1–9.

```ts
defineSkill({
  id: 'frac.add.unlike',          // stable string id
  index: 142,                     // stable number for compact export; never reused or renumbered
  strand: 'MA.1', aspect: 'A',    // LP21 area and aspect
  curriculum: { lp21: ['MA.1.A.3.f'] },
  year: 6.2,                      // expected school year; 1.0 = start of grade 1, 9.9 = end of grade 9
  tier: 'basic',                  // 'basic' (Grundanspruch) or 'extended' (Erweiterung)
  kind: 'procedure',              // 'concept' | 'procedure' | 'fact' (decides review model and fluency rule)
  prerequisites: ['frac.expand', 'frac.add.like', 'num.lcm'],
  lessons: ['frac.add.unlike.bars', 'frac.add.unlike.steps'],
})
```

`year` continues past 9 for Gymnasium (10–13) and university (14+), so the same graph and ability scale
extend upward later without redesign. A profile without a school year (phase 12) sees every topic,
calibrates from a wide prior, and has no "later" markers. Languages use CEFR levels (A1–B2) mapped to
years for school profiles.

### 7.3 Generators (the central contract)

```ts
defineGenerator<Data>({
  id: 'frac.add.unlike.basic',
  skill: 'frac.add.unlike',
  levels: [                       // 3–6 levels; b = difficulty offset in logits relative to the skill
    { b: -1.0, maxDen: 6,  related: true  },   // one denominator is a multiple of the other
    { b:  0.0, maxDen: 12, related: false },
    { b:  1.2, maxDen: 20, related: false, mixed: true },
  ],
  generate(level, rng): Data,     // language-neutral plain data, built from a nice answer
  answer(data): AnswerSpec,       // canonical value, accepted forms, required form
  bugs?(data): Bug[],             // known wrong answers, each with a misconception tag and feedback
  render(data, t): Prompt,        // rich content, spoken text, figure alt texts; t = locale toolkit
  explain(data, t): Step[],       // worked solution; steps may embed sub-problems of other skills
  hints?(data, t): Text[],        // graded: strategic nudge first, concrete last
  paper?(data, t): PaperPrompt,   // print variant when the screen version is interactive
})
```

Rules:
- `generate` is the only function that may use the RNG. `render` and `explain` are pure functions of
  `(data, locale)`, so the same instance can be shown in any language and on paper.
- `Data` is plain JSON. Everything crossing the pack boundary is JSON (required by the sandbox).
- A generator never draws. It returns declarative scenes (7.5) that the trusted app renders.

**Steps and adaptive depth.** This is how the app "knows how to answer" for each student:

```ts
type Step = {
  text: Text; spoken?: string; math?: MathExpr; scene?: Scene;
  uses?: SkillId;                                        // sub-skill this step exercises
  sub?: { skill: SkillId; generator: GenId; data: unknown }  // expandable sub-solution
}
```

For 1/4 + 1/6 the steps are: find a common denominator (`sub` → `num.lcm` with 4 and 6), expand both
fractions (`sub` → `frac.expand`), add (`sub` → `frac.add.like`), reduce (`sub` → `frac.reduce`).
The engine shows a sub-step collapsed when the learner's mastery of that sub-skill is high and auto-expands
it, by calling that skill's own `explain`, when mastery is low or the last attempts failed. The student can
always tap to expand. An expansion on a "mastered" skill is a signal that the skill needs review.

### 7.4 Answers

`AnswerSpec` kinds: integer, decimal, fraction, mixed number, number with unit, expression, equation
solution set, single/multiple choice, ordering, matching, point, widget state (position on a number line,
clock hands, shaded parts, coins), boolean, short text (for other subjects).

The checker (trusted, in `core`) returns one of:
- `correct`
- `wrongForm`: right value, wrong form (not reduced, missing unit). The student is asked to fix it; it does
  not count as an error.
- `bug(tag)`: matches a known misconception, e.g. 1/2 + 1/3 = 2/5 → `frac.add.num-and-den`. Feedback is
  specific, the tag is counted, and the scheduler uses it to pick the next item.
- `wrong`

Number parsing accepts both `.` and `,` as decimal separator where unambiguous and ignores thousands
separators (apostrophe, space).

### 7.5 Scenes (declarative visuals and manipulatives)

Packs reference a standard library of visuals by name; the app renders them on screen (interactive or
animated) and as SVG for print. Start with the ones Swiss teaching uses: twenty-frame (Zwanzigerfeld),
hundred chart, number line and empty number line (Rechenstrich), base-ten blocks, place-value table,
dot array and area model (Malkreuz), fraction bars and circles, balance scale (equations), coins and notes
(CHF), clock, coordinate plane, function plot, geometry primitives (points, segments, polygons, circles,
angle arcs, labels), bar/line/pie chart, table, number wall (Zahlenmauer). Many double as answer inputs.
Each scene has a generated text alternative.

### 7.6 Lessons (the didactic explanation of a topic)

A lesson is a declarative sequence of cards: short text with narration, an animated scene, a guided
interactive step, then a worked example, a faded example (some steps left to the student) and a hand-over
to practice. Design rules: concrete to pictorial to symbolic within a lesson; narration with animation
rather than text walls; learner-paced; no decorative distraction inside lessons. Every skill has at least
one lesson; important skills have two or three with different representations, reachable through
"Explain it differently". The app records which variant preceded success (locally) and offers that one first.

### 7.7 What makes a good generator (checklist for every author, human or AI)

- Result chosen first; numbers are friendly at low levels and get less friendly with level.
- No degenerate cases unless they are the point (×1, +0, identical operands, answer equals a given number).
- Levels differ in a way a teacher could name ("with carrying", "denominators not multiples").
- Several surface forms per skill (bare calculation, missing number, word problem, visual).
- Word problems use Swiss contexts and names from a diverse pool, and are grammatical in all five languages.
- At least the two or three most common misconceptions are listed as `bugs`.
- `explain` composes sub-skill explainers instead of re-explaining arithmetic inline.
- Has a spoken form and figure alt texts; is printable or declares that it is not.

### 7.8 Theory notes (written for every topic, not shown in the app)

Every topic has a Markdown theory note at `packs/<pack>/topics/<topic>/theory.md`. It is the written
didactic background of the topic: the mathematics itself, how understanding develops, which models fit,
typical mistakes, what makes a good problem, and several ways to explain it. Students do not see it. Its
readers are the authors of problems and lessons, human or AI, now and later.

- **Theory first.** The note is written before the topic's generators and lessons, and those are built
  against it. Mistakes listed in the note become `bugs`; models become scenes; explanation approaches
  become lesson variants; the vocabulary table is the translation glossary for the topic.
- **Fixed format.** Front matter (topic id, skills, LP21 codes, years, review status) and fixed headings,
  defined in docs/authoring/theory-template.md, so tools and agents can read notes reliably. Section 11,
  "Where it is used", collects real uses by age and job with sources; the "Wozu?" cards (section 12)
  are built from it. `omp validate` requires it from phase 4.
  Example: packs/math-ch/topics/frac-add-sub/theory.md.
- **Language.** English, with the Swiss school terms in German and a five-language vocabulary table.
- **Own words.** No copied textbook or Lehrplan text.
- **Checked.** `omp validate` requires a note for each topic of a first-party pack, checks the headings,
  and warns when a mistake tag or skill named in the note has no counterpart in the code, or the reverse.
  For third-party packs a missing note is only a warning.
- **Reviewed.** Notes are AI-written and start as `status: draft`. A teacher's review (gate G3) sets
  `reviewed`.
- **Shipped and served.** Notes travel inside the pack file (`theory/`) and are MCP resources, so a future
  agent asked for better problems on a topic starts from them.

### 7.9 Content types beyond generators (phase 12)

Mathematics lives on generators. The other subjects need more kinds of items. Each is a pack content
type with a schema, a renderer in the app and checks in `omp validate`; each item has a spoken form and
alt texts, and every answer feeds the same learner model: recognising a card or naming a species is a
*fact* (FSRS, 8.2), applying a rule is a *skill* attempt, exploring without a question is not scored.

- `deck`: cards with a front, back, picture, sound and example. Modes: flip, choose, type, listen, match.
  Vocabulary, species, terms, dates, formulas.
- `course`: a language course (section 11): units on a path, words by meaning id, phrases, and
  exercise templates (translate, build a sentence from tiles, listen and type, match pairs, fill the gap,
  read a short dialogue). Glosses and contrast notes per learner language.
- `world`: a 2D place to walk through: an illustrated map or side view in layers, seasons and time of
  day, objects that carry card or skill ids, quests ("find a beech", "which bird sings here?"), a
  magnifier that shows the features that tell things apart, and a field guide that fills as things are
  found. Finding is an attempt. Touch, keyboard and screen readers (a list of the places and objects).
- `reading`: a text at a level, with interactive parts: questions anchored to sentences (the student
  marks the evidence), choices that branch a story, words to collect, read-aloud with highlighting.
- `model`: an interactive simulation declared as data (parameters, formulas evaluated by `core`, a
  scene to draw): a circuit, an inclined plane, a pendulum, a titration, a population, the water cycle.
  Questions ask to predict, then observe, then explain.
- Data-only families of section 13 (quiz, cloze, ordering, matching) plus `key`, an identification key
  played as a game.
- Media: own SVG illustrations first; photos, sounds and voices only CC0 or CC-BY, with author, source
  and license recorded per file and checked by the validator; size budgets per pack; assets load lazily.

### 7.10 The world (phases W1–W5)

A world above the subjects: regions, places, people, items, recipes and quests, all data in world packs.
Every task in it is a skill attempt `(skill, generator or situation, level, seed)` chosen by the same
scheduler as the feed, in a *frame*: a native situation (a generator that also takes the world context,
`defineSituation`) or a generic frame that can ask any skill. The quest director (pure, `packages/world`)
chains tasks backwards from a person's need. Money (CHF), things and making; no loss framing. Full
design: [docs/architecture/world.md](docs/architecture/world.md).

## 8. Learning engine

All constants below live in one file, `packages/engine/src/config.ts`. They are starting values taken from
the literature and are tuned with the simulator, then with real use.

### 8.1 Learner model

Per profile and skill: ability `θ` (logits), attempt count `n`, plus counters (8.7).
Per profile and strand: a global ability `G` in school years, used as the prior for untouched skills:
`θ_prior = c · (G − skill.year)` with `c ≈ 1.5`.

- Prediction: `P = σ(θ − b_level)`. For multiple choice with k options: `1/k + (1 − 1/k) · P`.
- Update after each scored attempt: `θ += U(n) · (s − P)` with `U(n) = 1 / (1 + 0.05·n)`. `G` gets the same
  update at two fifths of the step size *(2026-12-06: was a fifth; decision log)*, and an answer to a
  choice item counts less, by how much a guess explains it.
- Score `s`: 1 = correct at first try without help; 0.5 = correct at second try or after a strategic hint;
  0 = wrong twice or solution viewed. `wrongForm` is not scored until resolved. A very fast wrong answer
  counts with reduced weight and increments a guess counter.
- After a break, uncertainty grows with days since last practice, so the model re-calibrates quickly after
  holidays.
- A wrong answer matching a bug that is tagged with a sub-skill also gives that sub-skill a small negative
  update.

Difficulties `b` are authored and fixed per generator level; with no server there is no cross-student data
to learn them from. (Later: teachers may export anonymous class aggregates to improve them upstream.)

**Mastery.** A skill is mastered when `P(top core level) ≥ 0.85`, with at least 4 attempts at the top levels
and the last 3 correct without help. Skills of kind `fact` additionally need fluent response times
(age-dependent threshold, measured silently). States: locked, ready, learning, mastered, shaky.

**Display levels** (overview pages, export, teacher dashboard) are derived from the same numbers:
started = any attempt; getting there = `P(top core level) ≥ 0.5`; secure = `≥ 0.75`; mastered = the rule
above. A topic's level is computed from its skills. A level that rests only on calibration inference, not on
the student's own attempts, is flagged as inferred.

### 8.2 Review

- Procedures and concepts: interleaving is the main mechanism (8.3). In addition each mastered skill sits on
  an expanding ladder (1, 3, 7, 16, 35, 75, 150 days). Passing a review moves it up; failing moves it down
  two rungs and marks it shaky.
- Facts (times tables, number bonds, later unit facts and formulas): one ts-fsrs card per fact, so the app
  knows that 7·8 is weak and 2·5 is not. The rating (again/hard/good/easy) is derived from correctness and
  response time. Only aggregates are exported.

### 8.3 The feed scheduler

Each next item comes from one of four slots, then a skill within the slot, then a level:

| Slot | Share | Content |
|---|---|---|
| Learn | ~50 % | Frontier skills: prerequisites mastered, skill not yet mastered |
| Mix / review | ~35 % | Earlier skill types, due reviews first (interleaving) |
| Confidence | ~10 % | Something the student can do: at session start, after two errors in a row |
| Stretch | ~5 % | A look at something new or a puzzle format; also probes uncertain skills |

- Level choice: the level whose predicted success is closest to the student's target `p*`, with jitter.
  `p*` by challenge setting: gentle 0.90, balanced 0.75, bold 0.60. Students pick by icon; default balanced
  (0.80 in grades 1–2). `p*` drifts by at most ±0.05 from behavior (8.6).
- Skill choice inside a slot is by weighted sampling (softmax), not argmax, so the feed has variety.
- Rhythm rules:
  - A new skill is practised in a short block (3–5 items) first, then interleaved.
  - After two failures in a row the next item is easier or on a prerequisite. After three failures on one
    skill in a session the app offers the lesson, parks the skill for the session and flags it for the teacher.
  - No more than three items in a row with the same input format.
  - After a viewed solution, a twin item (same structure, new numbers) follows at once, partly pre-filled
    when ability is low; another twin comes a few items later and in the next session.
  - A teacher focus or a topic chosen by the student restricts or boosts the candidate set.
  - Every session ends on an item the student is very likely to solve.
- Goals with due dates (8.9) boost their topics in the Learn and Mix slots in proportion to how much is
  left and how few practice days remain.

### 8.9 Goals and exam dates

A **goal** is a set of topics (optionally only some of their skills) that the student should know by a due
day: "fractions by the test on 14 March". Goals come from the teacher (QR code, 10.1) or from the student
("I have a test on this topic"). The student just presses the learn button; the feed does the steering.

- A goal is met when every one of its skills is at least *secure* (8.1) on the due day.
- Pacing: for each open goal the engine estimates the items still needed (from the gap between each
  skill's predicted success and the secure threshold, using the simulator's items-per-skill figures) and
  the practice days left (from the student's recent rhythm). The ratio is the goal's pressure. Pressure
  raises the share of goal skills in the Learn slot, up to all of it when the goal is behind, and pulls
  their prerequisites in first. Mix and review keep a minimum share, so earlier topics are not dropped.
- In the last days before the due day the Mix slot reviews the goal's skills (a short spaced revision).
- After the due day the goal is closed; its skills go back to the normal review ladder.
- The student sees goals on the math home ("Test on 14 March: fractions, 3 of 5 skills secure") in neutral,
  encouraging words, never as a countdown or a warning.
- **Suggested exam dates.** For every school year the engine proposes a date per topic from the
  curriculum's year positions (a skill at year 6.2 is taught about 20 % into the school year) and the
  Swiss school calendar (start in mid-August, holidays left out), so that each topic gets an exam a few
  weeks after its last skill is taught. The teacher sees the year plan, can move, merge or delete dates, and
  sends the chosen ones as goals.

### 8.4 Session modes

| Mode | Behavior |
|---|---|
| Timed (default) | 15 minutes by default, adjustable 5–45; ends with a summary screen |
| Rounds | A fixed number of problems, then the summary |
| Endless | No end; a small non-blocking break hint about every 15 minutes |
| Class session | Started by scanning the teacher's QR code or typing its short code; the teacher sets mode, duration, focus topics and options. At the end the app can go straight to the export screen. |
| Topic practice | The student picks a topic on the skill map; the scheduler works inside it |
| Lesson | Explanation of a topic, ending in practice |
| Playlist | A list the student put together, or rebuilt from the teacher's board (8.10) |

The summary shows what was learned (informative, effort-based), never a rank. One tap continues.
A session can always be left; progress is saved continuously. No autoplay into a new session.

### 8.10 Playlists: practice the student organises

Not everything should be decided by the scheduler: students also learn to manage their tasks, what do I
have to do, and in which order. A **playlist** is an ordered list of entries; each entry is a topic or a
skill, a difficulty (easy / medium / hard, mapped to levels) and a number of problems. The student plays
it like a music playlist: in order, with progress per entry, pausable and resumable.

- **Own playlists:** the student builds them on the topic pages ("add to a playlist"), names them and
  reorders entries. The engine still learns from every attempt; twins and the rhythm rules for failures
  stay active inside an entry.
- **Teacher's board:** the teacher composes a playlist on their device and shows it in large on the
  projector as a clear overview (icons, topic names, difficulty, count). The students rebuild it on their
  own devices by hand. Rebuilding it is part of the exercise. The scan-check animal of 10.1 also works
  here: it is computed from the playlist's content, so a student who rebuilt it correctly sees the same
  animal as the board, and the teacher sees at a glance who got it right. A QR code of the same
  playlist is the shortcut when there is no time for that.
- **Seed:** the teacher chooses a fixed seed (every student gets exactly the same problems, which suits
  discussing them together) or none (each device generates its own problems). With a seed, the problems
  follow from seed, entry and position alone.
- A playlist can be part of a goal (8.9) or the plan for a week (the *Wochenplan*, a common way of
  working in Swiss schools): which playlists on which days, ticked off as they are done.

### 8.5 Calibration (first run and ongoing)

- Ask the school year (labels depend on curriculum profile), start one year below it so the first items succeed.
- An adaptive staircase over anchor skills, with large Elo steps (`U = 1`) and jumps of a school year.
- At most 12 items in grades 1–2 and 15 otherwise per strand; stop early when the estimate is stable or
  after three misses in a row at the lowest level tried.
- A "Not learned yet" button, enabled after a few seconds, ends an item without negative feedback. It counts
  as not known.
- Results propagate through the graph: success implies the prerequisites are probably known, failure implies
  dependents are probably not.
- Framing: "We are getting to know you. It is normal not to know everything."
- Calibration never really ends: early feed items still take large steps, and the stretch slot keeps probing.
- With one strand at first this is about five minutes. When more strands exist, they are calibrated in the
  first sessions rather than in one long test.

**Losing progress is cheap.** The saved state is a convenience, not a requirement. The app saves after
every item and when it is closed, but a device that lost its data (or a shared school device, or a new
browser) costs only a calibration: pick the school year, or scan the teacher's class QR, then about five
minutes of calibration, then the feed.
- Where the student stands is measured, never taken from the class: the school year only centres the prior
  (standard deviation 1.5 years over a grid of years 0–12), so a year-5 student who works at year 3 is
  placed at year 3. A class QR may carry the teacher's starting point per area, which narrows the prior and
  shortens calibration.
- "Find my level again" in the profile menu runs a fresh calibration at any time.
- Everything works without a teacher: profiles, calibration, the endless and timed feed, topic practice and
  goals set by the student. Teacher QR codes only add information.
- Calibration works per area and uses only skill years and prerequisites, so it applies to every subject's
  packs; where content is less sequential (MNG, for example) the estimate is wider after calibration and
  the feed narrows it.
- The simulator checks it: a student without saved state is within one school year after calibration and
  within half a year after 60 feed items (8.8).

### 8.6 Help: "How does this work?"

The button is always visible. Its use is one of the main numbers the teacher sees.

- Before any attempt, the first tap gives a strategic hint, not the full solution. Further taps reveal the
  worked solution one step at a time, with depth adapted to the student (7.3).
- Counted per skill: hint requests, full-solution views, and "skims" (steps clicked through faster than
  about four words per second).
- After a full solution the student is not asked to copy the answer; a twin problem follows ("Now you").
- The topic's lesson is one tap away from every problem.

### 8.7 Personal traits (the "metadata that makes the algorithm better")

About a dozen numbers per profile, updated on the device and used only there, except the few exported:
target success `p*`, rolling success rate, hint rate, solution-view rate, skim rate, guess rate, quit-after-
error rate, typical session length, accuracy change within a session (fatigue), preferred lesson variant,
input mode preference. Uses: drift `p*` within ±0.05, suggest a break when accuracy drops late in a session,
offer the lesson variant that worked before, slow down the introduction of new skills when the
quit-after-error rate is high. All of it is visible to the student in a plain "How I learn" screen and can
be overridden.

### 8.8 Simulator (mandatory)

`tools/sim` models students with true skill states, learning rates, slip and guess rates, forgetting, and
quit behavior, and runs them through the real engine. Initial targets, enforced in CI:

- Observed success rate within ±0.05 of `p*` after 30 items for at least 90 % of simulated students.
- Calibration: estimated frontier within ±1 school year of the truth after at most 15 items for 85 % of
  students, and within ±0.5 after 60 further feed items.
- Items needed to master a target set at least 25 % below a random-order baseline.
- Every due review is served within two sessions.
- Chance of three or more consecutive failures in a balanced session below 5 %.

## 9. Input and handwriting

**Keyboard and keypad.** Grades 1–4: a large digit keypad. From fractions on: MathLive with a virtual
keyboard reduced to what the answer type needs. A hardware keyboard always works.

**Pen.** The user wants full math handwriting early. It is the riskiest part of the project; these rules
keep it safe:

- Recognition never decides correctness directly. The recognized answer is shown in typeset form; the
  student confirms or corrects it. A misread is never counted as a mistake. The keypad is always one tap away.
- The recognizer is constrained by the answer *type* (integer, fraction, expression), never by the expected
  value. Otherwise it would silently correct wrong answers.
- No turnkey permissive model exists, and the best public datasets are unusable (MathWriting is
  non-commercial; CROHME terms unclear). We train our own small model on synthetic handwriting and
  samples collected with a built-in collection screen (NIST SD19 / EMNIST are not used: their terms are
  unclear, see the decision log). US data under-represents the continental 1 (long upstroke) and crossed 7: collected
  Swiss samples are required. **Gate G2.**

Stages:
1. **Scratchpad.** A free pen area on every problem, not analyzed, not stored.
2. **Ink A: symbols and templates.** Stroke grouping into symbols, a CNN (about 25 classes: digits, `+ − · :
   = , . ( ) x y a b %`, fraction bar, root) run in plain TypeScript (decision log, phase 3). Structured answers use a template with
   boxes (numerator and denominator, whole part, coordinates), so each box only needs number recognition.
   This covers almost all answers of grades 1–6.
3. **Ink B: free-form lines.** A rule-based layout parser over recognized symbols: baseline, superscripts
   (powers), fractions (bar with content above and below), roots, implicit multiplication. Output is LaTeX
   into the same checking path as MathLive. Covers terms and equations of grades 7–9.
4. **Personal adaptation.** When the student corrects a misread symbol, its feature vector is kept locally as
   a personal prototype and used for nearest-neighbor correction. Never exported.

Acceptance targets, measured on a held-out set of real children's samples: Ink A at least 97 % per symbol
and 92 % per whole answer; Ink B at least 85 % per expression at first, each with a visible confirm step.
If Ink B cannot reach its target, it ships behind a setting while Ink A stays the default.

## 10. Teacher mode

### 10.1 Export, scan, dashboard

**Student → teacher.** *Export* shows **one** QR code. The same payload can be saved as a file or shared,
for remote use or when scanning is awkward.

**One code in each direction.** Every payload fits one QR code that a tablet camera reads from a screen
in under a second at arm's length: at most about 300 bytes, QR version 12 or lower, alphanumeric mode
(Base45), error correction M. Enforced by codec tests with the full curriculum of years 1–9.

Payload v1 (draft; final layout is fixed by codec tests):
- Text: `OM1:` + kind letter (`E` export, `S` session, `C` class, `G` goal, `P` playlist, `T` theme) +
  Base45 of the payload with a CRC. Themes are too big for one code and travel as files.
- Header (about 20 bytes): format version, random profile id (6 bytes), display name (≤ 12 bytes), export
  day, school year, challenge setting, locale.
- Global (about 10 bytes): active days of the last 14 (bit mask), minutes in the last 7 days, items
  bucket, hint / solution / guess rates (buckets), estimated frontier per strand.
- Per pack: pack hash (4 bytes), then **per topic** in curriculum order, bit-packed, only for topics from
  two school years below the student's frontier to one above: level (3 bits) and help usage (2 bits);
  about 40 bytes for a typical band.
- Attention list: up to 12 skills that need the teacher (shaky, parked, stuck, frequent misconception),
  about 3 bytes each: skill index, reason, misconception.
- Per-skill detail stays on the student's device; the teacher sees it there when they sit together.

**Getting the codes to the teacher.** Walking through the room is possible but not necessary:
- *Scan station:* the teacher's device (or a spare tablet) lies on the desk in scan mode with the camera
  always on. Students hold their screen under it on their way out ("exit ticket"); each code is read in
  about a second, confirmed with a sound and the student's name, duplicates ignored. A class of 25 takes
  one or two minutes, without the teacher moving. Weekly is enough for the dashboard.
- *Walking round* during independent work (Wochenplan time) works too and gives a moment per student.
- At the end of a class session the student's device shows its code at once (one tap).

**Safety of the transfer.** QR codes are optical, one-way and short-range: no network, no pairing, no
account, nothing to intercept from a distance. Both sides parse with a strict codec (prefix, version,
size limit, CRC, no URLs, nothing executed), so a wrong or prank code can do no more than be rejected or
show the wrong check animal. Teacher codes can be signed: the first class QR carries the teacher's public
key (Ed25519, kept by each student device); later session, goal and playlist codes carry a 64-byte
signature, so a code made by someone else is refused. Student data is pseudonymous (nickname and random
id) and stays on the teacher's device. Later, with the native apps (phase 10), a local-network transfer
(paired by QR, encrypted, no server) can be added where the school network allows devices to talk to
each other; many school networks do not, which is why QR comes first.

**Teacher → student.** A class-session QR (mode, minutes, focus topics, options) shown on the projector,
with a short typed code as fallback for devices without a camera. A class QR sets the class label once.
A goal QR carries one or more goals (topic indices, optional skill subset, due day; 8.9). The teacher
picks them from the suggested year plan of exam dates or sets their own; the students scan once and the
feed steers toward the goals. A class QR may also carry the teacher's starting point per area (8.5), so a
student without saved progress is placed faster.

**Scan check.** Every teacher QR code has a picture: a colourful animal generated on the device from a hash
of the payload (species, colours, pattern, accessory; a few thousand variants). The teacher's screen shows
it in large next to the code; after scanning, each student's screen shows the same animal in large. The
students hold up their devices and the teacher sees at a glance who scanned the right code. Deterministic,
no assets downloaded, no text in the picture.

**Teacher guide.** An in-app walk-through for teachers (five languages) and a printable guide
(docs/guides/teacher.md): setting up devices and profiles, calibration, sessions, goals and exam dates,
QR codes and the scan check, exports and the dashboard, privacy.

**Dashboard** (all data stays on the teacher's device):
- Class grid: students × topic areas, colored by mastery; sortable by "needs attention".
- Class view: topics where many students are below mastery or lean on help; most common misconceptions.
- Student sheet: strengths, struggles, help usage, misconceptions, activity, trend across scans.
- Group suggestions: students sharing the same gap.
- Per-student and per-class delete; CSV and PDF report export.

### 10.2 Exams and worksheets

- Compose from topics (or from "what the class practised" or "what the class finds hard"), difficulty mix,
  number of items, points, and variants A/B/C with the same structure and level but different numbers.
- Output: exam PDF with name/date/class header and answer space fitted to the answer type (lines, grid
  paper, a figure to draw in), plus a solution key with optional short steps.
- A seed is printed in the footer; the same seed and pack version reproduce the exam.
- Interactive items use their `paper` variant; generators can declare themselves not printable.
- PDF route: spike both at the start of the phase and choose by these criteria: vector text and figures,
  correct math typesetting, fully offline, identical output on all platforms, A4, under 3 seconds for four
  pages, acceptable download size on a teacher device. typst.ts gives the best typesetting but is large
  (tens of MB) and pre-1.0; jsPDF + svg2pdf.js + MathJax SVG is lighter and reuses our SVG scene renderers.
  The PDF is handed to the file/share port, not to a print dialog.

## 11. Languages and localization

- Locales: `de-CH`, `fr-CH`, `it-CH`, `en`, `rm` (Rumantsch Grischun). Swiss spelling: never ß.
- UI strings: ICU message catalogs per locale. Pack strings: per-pack catalogs.
- Generated sentences: a lexicon per language (nouns with gender, plural and case forms; names; units) and
  small per-language render functions. No string concatenation across grammar boundaries.
- Notation per locale (overridable in settings): decimal point and apostrophe thousands for de-CH, decimal
  comma for fr-CH and it-CH; `·` and `:` as operators; `Fr.` / `Rp.` in early grades, `CHF` later.
- Grade labels come from a curriculum profile: LP21 "3. Klasse", PER "5H", Ticino "3ª elementare".
  Internally the school year is 1–9; 10–13 for the Gymnasium and 14+ for university from phase 11.
- The validator rejects a pack with a missing string in any declared language.
- `omp review-sheet --locale rm` produces a document of sample prompts and solutions per skill for a native
  reviewer. Romansh stays labelled beta until that review happened. **Gate G4** (also FR and IT).
- **Learning a language** (phases 15–16). The learner's own language is the app locale or a separate
  "I speak" setting. Targets: German, French, Italian, English for speakers of any of the five
  languages (never the same language), and Dutch for speakers of German or English. Romansh is never a
  target (it is learned as a school language, not as a foreign language here): 18 pairs. One lexicon per
  target language, keyed by meaning ids, so a word list is written once; glosses in every learner
  language; per pair, contrast notes: cognates that help (DE *Haus* → NL *huis*), false friends (DE
  *bekommen* ≠ EN *become*; IT *camera* ≠ FR *caméra*), sounds and spellings that differ, grammar that
  works differently. School profiles follow the LP21 foreign-language plans (first foreign language from
  year 3, second from year 5, regional order); Dutch has levels for years 3–9 and the class-free mode.
- **From Duolingo we take** short units on a path, spaced repetition, many small exercise types,
  immediate feedback, audio for every word and sentence, and the feed. **We leave out** hearts or lives
  (a penalty for errors), streaks that can be lost, leaderboards and notifications (principle 7).

## 12. Experience and design

- **Home:** subject tiles in their colors; Mathematics active, others "coming soon". Entering a subject
  floods the screen with its color.
- **Math home:** one big start button (the feed), the overview, lessons, "my space".
- **Overview pages** ("Where do I stand?"), per subject:
  - *Subject overview:* the areas, and inside them the topics as cards, each with a mastery indicator.
    Filter by "my school year" or all years. Topics the student is working on now are marked "next for you".
  - *Topic page:* the topic's skills with a level each and a one-line description, buttons for lesson and
    practice, the trend of recent weeks, and a "refresh" marker when a review is due.
  - *Skill map:* the same data as a graph of prerequisites, for students who like to see paths.
  - *Home tiles:* a small progress ring per subject.
  - Levels are shown with icon and word, never by color alone: not started · started · getting there ·
    secure · mastered, plus the refresh marker (definitions in 8.1). No percentages by default; attempts
    and accuracy appear on tap.
  - What calibration only inferred is shown as "probably known" (outlined) until practice confirms it.
    Topics of later school years appear as "later", never as something failed.
  - Help usage is shown to the student in neutral words on the topic page. It is theirs to see.
  - One engine function, `summarizeProgress`, computes the levels per skill, topic and area. Overview
    pages, the export and the teacher dashboard all use it, so student and teacher see the same picture.
- **Topic icons:** every topic has an icon (from the bundled icon set, or a small SVG in the pack) so it
  is found quickly in the overview, the playlists and on the teacher's board.
- **Theory to look at:** besides interactive lessons, every topic has a *summary* to read at one's own
  pace: the key ideas, rules and notation, one or two worked examples, a picture, in the topic's
  language level. Reachable from the topic page and from "How does this work?", printable as a sheet for
  the folder. A new pack content type (`summary`), authored with the theory note.
- **Why learn this? ("Wozu?"):** every topic has a few *uses* cards that show where it matters in real
  life and work, so the mathematics has a context. Each card is one situation: who uses it, what for, and
  a small visualisation, ideally one to play with (a baker scales a recipe with a slider for the number
  of loaves; a tiler counts the tiles for a floor; a bookkeeper's cash book goes below zero; a nurse
  converts a dose; a game programmer moves a figure on a grid). Rules:
  - **Matched to the student.** Each card has the school years it suits; the topic page shows the cards
    for the student's year. Years 1–2: play, family, the market stand, short words and pictures, read
    aloud. Years 3–6: everyday life, sport, hobbies, and first jobs. Years 7–9: jobs and training, tied to
    career choice (LP21 "Berufliche Orientierung" in cycle 3).
  - **Many perspectives, not one.** About two thirds of Swiss young people start a vocational training
    (Berufslehre, EFZ/EBA), so trades come first, not last: construction (Maurerin, Zimmermann, Plattenleger),
    food (Bäcker-Konditorin, Koch), health and care (Fachfrau Gesundheit), retail and logistics,
    farming and gardening, electrical and mechanical trades, hairdressing, office and bookkeeping; next
    to them professions after further schooling (engineering, software, finance, medicine,
    architecture, science) and everyday life (shopping, cooking, sport, money, travel, games). Every
    topic mixes at least one everyday card and one trade card; the pack as a whole is balanced.
  - **True and honest.** A real use that someone in that job would recognise, with realistic Swiss numbers
    (prices in CHF, metric units, real recipe quantities), sources in the theory note. No hype: where a
    topic matters mainly as a step to later mathematics, the card says so ("Brüche brauchst du für
    Prozente und Gleichungen").
  - **No stereotypes.** People of every gender and background in every kind of job; names from the pack's
    diverse name pool.
  - Reachable from the topic page and as an optional first card of a lesson. Later, a browse view turns it
    around: pick a job or an area of life and see which topics it needs. A new pack content type
    (`uses`), researched in section 11 of the theory note.
- **Rechenblatt (math sandbox):** a notebook for free calculation, next to the problems and on its own.
  Lines of arithmetic with exact fractions and the school's notation, terms and equations (each line
  shows its result as you type), variables and later sliders, tables and graphs of functions that
  animate when a parameter changes. Calm, legible, animated with care (reduced motion respected). It uses
  `core`'s parser and exact arithmetic; the plotting is our own SVG code or a permissively licensed
  library. Pen input on the same sheet follows with phase 3.
- **Problem screen:** one problem per screen; input within thumb reach; "How does this work?" always
  visible; quick feedback; the next problem slides in vertically. A subtle progress ring, no countdown.
- **Age range:** grades 1–2 get larger targets, almost no reading, a read-aloud button on everything.
  Teenagers must not feel they are using a small child's app: default themes differ by cycle
  (playful → clean), and density follows.
- **Typography:** bundled OFL fonts only. A very legible sans for all; for grades 1–2 a font with school-
  like letter and digit shapes (e.g. Andika). Optional dyslexia-friendly setting.
- **Rewards:** a short, non-blocking moment for a correct answer; a bigger one for mastering a skill;
  occasional surprise collectibles for effort and persistence rather than announced prizes. Intensity
  setting: full, calm, off.
- **Personal space:** themes (colors, background, font choice), avatar builder, sticker/decoration
  collection arranged on the student's home, choice of reward animation and sound set.
- **Custom themes:** a theme is a declarative pack (tokens, images, stickers, sounds; no code), so a teacher
  can ask an AI for a "tennis" theme, check it, and load it. The validator checks contrast, file types and
  sizes and sanitizes SVG. The authoring guide forbids copying protected logos, characters or artwork: a
  theme may be *in the style of* a game or sport, not a copy of a brand's assets.
- **Accessibility from the start:** semantic HTML, full keyboard operation, MathML for screen readers,
  never color alone, adjustable text size, high contrast, reduced motion. Because every prompt has a spoken
  form and every figure an alt text, an audio-only mode for blind students can be added later without
  touching content.
- **Privacy:** a plain-language privacy statement in the app; minimal permissions (camera only while scanning).

## 13. Open platform: packs, sandbox, MCP

**Pack file** (`.ompack`, one JSON document; spec: [docs/specs/pack-format.md](docs/specs/pack-format.md)):
id, version, kind, subject, names, format and engine API versions, author, license, required packs,
areas, topics and skills, generator descriptions, messages, lessons, summaries and "Wozu?" cards
rendered for every locale, theory notes (7.8), the generators as one script (optional) and pre-generated
instances (optional). (Planned as a zip; changed in phase 8, see the decision log.)

**Two tiers.**
- *Data-only packs*: built-in generator families configured by data (quiz bank with variants, vocabulary
  pairs, cloze, ordering, matching). Enough for many non-math subjects; safe everywhere; easiest for an AI.
- *Code packs*: TypeScript generators bundled to one script. First-party packs are imported directly at
  build time. Imported packs run in QuickJS (WASM) with memory and time limits and no API
  except the pure generator interface (on the main thread, synchronously; see the decision log). The same host runs in Node, so the validator tests packs under the
  exact conditions of the app.

**App Store caveat.** Apple's guideline 2.5.2 restricts downloaded code. The web app and desktop builds are
not affected. For a future iOS store build: data-only packs are fine; for code packs, the build step can
pre-generate a large pool of instances per level (`pregen/`) so the pack works without executing code.
Ask Apple before depending on runtime code packs on iOS.

**CLI (`omp`)**: `init`, `validate`, `sample`, `review-sheet`, `preview`, `build`.
`validate` runs, for every generator, level and several hundred seeds: schema checks; canonical answer
accepted; every bug answer rejected and correctly tagged; solution ends at the answer; numbers within the
level's declared ranges; low duplicate rate; all strings present in all declared languages; spoken text and
alt texts present; deterministic; within time budget in the sandbox. It also checks the theory notes (7.8).

**MCP server** (thin wrapper over the same library):
- Resources: authoring guide, JSON Schemas, scene catalog with examples, the math skill graph, the theory
  notes of installed packs, example packs.
- Tools: `create_pack`, `add_topic`, `write_theory`, `add_skill`, `write_generator`, `write_lesson`,
  `create_theme`, `validate_pack`,
  `sample_problems` (returns rendered prompts, answers and steps so the agent can review its own work),
  `render_preview` (image of a problem or lesson card), `build_pack`.
- Prompts: "new chapter", "new theme". The new-chapter prompt has the agent write the theory note first.
- Skill metrics need no extra work from the author: every skill in a pack automatically appears in exports
  and in the teacher dashboard through its index.

**Trust.** The import screen shows author, contents and whether the pack contains code. Signing is a later option.

## 14. Roadmap

Milestones: **M1** playable spine (phases 0–2) · **M2** number strand and pen (3–4) · **M3** classroom loop
(5–6) · **M4** open platform (7–8) · **M5** full math 1–9 and release (9–10) · **M6** mathematics to the
first university year (11) · **M7** playful subjects: content engine, NMG, sciences, Dutch (12–15) ·
**M8** German, all language pairs, RZG, ERG, MI, BO (16–17). The world phases W1–W5 run along:
W1 after phase 8, W2 after phase 9, W3–W5 with the subject phases they host.

Content order (user, 2026-12-04): whenever content is authored, mathematics comes first, then NMG,
physics, biology, chemistry, Dutch, then the rest. The phases below keep that order. A content phase may
start while a platform phase waits at a gate (for example G2, which needs the user's devices), and
subagents may author content batches in parallel; every batch still passes `omp validate` and a
read-through before it is merged.

For every phase: it is done only when its documentation exists and matches the code (section 15), and
`docs/progress.md` has an entry for each working session.

### Phase 0 — Foundation
- [x] **Gate G0:** Node 24 LTS and pnpm installed (ask before installing anything system-wide); `git init`
      (commit only when the user asks, or agree a commit policy first). *Done 2026-12-04: Node 24 from the
      official tarball in the home folder; the user asked for a commit after each finished step, pushed to a
      private GitHub repository.*
- [x] Monorepo, strict TypeScript, lint, Vitest, Playwright, CI script; layering rules enforced by lint.
- [x] Design tokens, two built-in themes (light, dark), primitives, reduced-motion handling.
- [x] App shell as a PWA: home with all subject tiles (names in five languages, colors), language switch,
      profiles (create, choose, several per device), role choice, settings, Dexie storage with migrations.
- [x] CSP without network access plus a test that fails on any runtime request.
- [x] Documentation skeleton: `docs/architecture/` page and README for each package created in this phase.
- Done when: installable offline on desktop and a tablet browser; tiles and UI correct in all five
  languages; Playwright smoke test green on phone, tablet and desktop viewports. **Gate G1:** user approves
  the visual direction from screenshots.
  *Status 2026-12-04: Playwright green on all three viewports and five languages, offline reload verified
  in desktop Chrome. Not yet verified: installation on a real tablet (needs the user's device).
  **Gate G1 approved by the user on 2026-12-04.***

### Phase 1 — Problem pipeline
- [x] `core`: RNG, rationals, expression AST with normal form and equivalence, answer checker, locale
      number formatting and parsing. Property-tested.
- [x] `pack-sdk` contract (section 7) and `omp validate` / `omp sample` with the contract tests.
- [x] Scenes v1: twenty-frame, number line, place-value table, base-ten blocks, fraction bars, balance scale.
- [x] Inputs: digit keypad, MathLive field, choice; read-aloud through `SpeechPort`.
- [x] Topics for the spine defined; a theory note for each, written before its generators (7.8).
- [x] Specs written: problem contract, answer kinds, scene catalog (docs/specs/, docs/authoring/).
- [x] A spine of 12 skills across the grades, each with generator, bugs, adaptive explanation, one lesson,
      five languages: add to 20 crossing ten; subtract to 100 crossing ten; multiplication facts; semi-
      written addition to 1000; semi-written division by one digit; expand and reduce fractions; add and
      subtract decimals; add unlike fractions; add and subtract negative numbers; powers; simplify terms;
      linear equations.
- [x] Problem screen with feedback, second attempt, "How does this work?" with step reveal and sub-step
      expansion, twin problem.
- Done when: all 12 generators pass validation with 500 seeds per level in five languages; a manual
  play-through of each skill reads correctly; the fraction example of 7.3 expands and collapses by mastery.
- Status (2026-12-04): validation passes (19 generators, 500 seeds, five languages, 0 errors and 0
  warnings; in CI). The 1/4 + 1/6 example's lcm step starts closed after three lcm problems and opens on
  a tap (Playwright). Play-through by the model: samples of every generator read in all five languages,
  several skills played in the app. A play-through by a person is still open.

### Phase 2 — Learning engine
- [x] Learner model, mastery, review ladder, ts-fsrs for facts, traits.
- [x] Scheduler with slots and rhythm rules; session modes timed, rounds, endless, topic practice.
- [x] Calibration flow.
- [x] Simulator with the targets of 8.8 in CI.
- [x] `summarizeProgress` and the overview pages (section 12): subject overview, topic page, skill map,
      progress rings on the home tiles. "How I learn" screen.
- [x] Spec written: engine algorithm and constants (docs/specs/engine.md).
- [x] Goals with due dates in the scheduler (8.9), set by the student on the topic page for now; suggested
      exam dates per topic as an engine function. Simulator: goals that are feasible are met.
- [x] Losing progress is cheap (8.5): a profile without state goes school year → calibration → feed;
      "Find my level again" in the profile menu; the calibration prior may come from a class starting point.
- [x] Teacher guide, first version (docs/guides/teacher.md): what works without teacher mode.
- [x] Topic icons (pack SDK field, every math topic), shown on the overview pages.
- [x] Theory to look at, first version: the topic page shows the topic's lessons as cards to read at
      one's own pace (the `summary` content type follows in phase 4).
- Done when: simulator targets pass; a new profile goes calibration → feed → summary with sensible choices
  on the spine; after calibration the overview shows plausible levels (inferred ones marked), and they
  change visibly after a session. **M1: demo to the user.**
- Status (2026-12-04): all items done; `pnpm sim` passes in CI; Playwright covers calibration → feed →
  summary and the overview pages on three viewports (levels change after a round, inferred levels
  outlined, later topics "Später"). Waiting for the M1 demo.

### Phase 3 — Pen
- [x] Scratchpad; pen capture with pressure and palm rejection.
- [x] Sample collection screen and export; training scripts; first model.
- [ ] **Gate G2:** the user collects real samples (ideally from children, with consent) and tests on a
      real iPad and Android tablet.
- [x] Ink A (symbols and templates) with confirm step, then Ink B (free-form lines), then personal adaptation.
- [x] Spec written: handwriting (docs/specs/ink.md).
- Done when: targets of section 9 are met on held-out real samples, or the fallback rule is applied.
- Status (2026-12-04): everything is built and tested with a mouse and synthetic handwriting; the first
  model reads 99.7 % of synthetic symbols, 99.0 % of numbers, 96.3 % of terms. Ink B is behind the
  setting "Terme von Hand" until it is measured. Waiting at G2: no real samples and no real tablet yet.

### Phase 4 — Number strand complete
- [x] Full skill graph for "Zahl und Variable", years 1–9, with LP21 codes, tiers and prerequisites,
      checked against docs/curriculum-notes.md. **Gate G3:** a teacher reviews graph and samples.
- [x] Topic list for the strand; a theory note for every topic, written before its generators.
- [x] Generators, bugs, explanations and lessons for every skill (two lesson variants for key skills);
      Swiss puzzle formats (number walls, arithmetic triangles, operative series) for the stretch slot.
- [x] Review sheets for all languages. **Gate G4.**
- [x] A `summary` (theory to look at) for every topic, written with its theory note; printable sheet.
- [x] Rechenblatt v1: exact arithmetic, fractions, terms and equations, results as you type, history,
      animated; usable next to a problem and on its own.
- [x] "Wozu?" (section 12): the `uses` content type with years, perspective (everyday, trade, further
      education) and a scene or small interactive model; shown on the topic page and as an optional
      first lesson card; theory-note section 11 required by `omp validate`, which also checks the mix per
      topic; cards for every topic of the strand, reviewed with G3/G4.
- [x] "Where maths is used": browse by job or area of life and see the topics it needs (for career
      choice in years 7–9).
- Method: author in batches by skill cluster, in parallel where possible; every batch must pass
  `omp validate` and a read-through of samples before it is merged.
- Done when: every skill validates, the simulator still passes on the full graph, and calibration places
  simulated students from year 1 to 9 correctly.

### Phase 5 — Classroom loop
- [x] Export codec with round-trip and size-budget tests (one QR code each way); export screen; file export.
- [x] Scanner with scan-station mode, class list, dashboard views, delete and report export.
- [x] Signed teacher codes (key in the class QR).
- [x] Class-session QR and short code; class QR.
- [x] Goal QR; teacher's year plan of suggested exam dates per topic, editable, sent as goals (8.9).
- [x] Scan check: a deterministic animal picture per teacher QR, on the teacher's and the students' screens.
- [x] Class starting point per area in the class QR (8.5).
- [x] Teacher guide complete, and the in-app teacher walk-through in five languages.
- [x] Playlists (8.10): built by the student; the teacher's board with check animal, optional seed and
      QR; the Wochenplan.
- Done when: 25 simulated students can be scanned from one device to another in a few seconds each
  (**Gate:** test with two real devices), and the dashboard names the right weak topics for seeded data.

### Phase 6 — Exams
- [x] PDF spike and decision; exam composer; variants; solution key; reproducible seed; worksheets.
- Done when: a four-page exam with fractions, a figure and a word problem prints correctly in all five
  languages, and the same seed reproduces it.

### Phase 7 — Personal space
- [x] Theme system complete; avatar builder; collectibles and placement; reward and sound sets; theme packs.
- Done when: a theme pack built outside the app imports and restyles everything, and contrast checks pass.

### Phase 8 — Open platform
- [x] Pack format v1 frozen and documented; import screen; QuickJS host; pregen option.
      *Done 2026-12-05: [specs/pack-format.md](docs/specs/pack-format.md), `@openmathesis/pack-host`,
      Settings → Lernpakete.*
- [x] `omp` complete; MCP server; authoring guide written for AI agents.
      *Done 2026-12-05: `omp init`, `pack build/check`, `validate --sandbox`; `@openmathesis/mcp`
      ([architecture/mcp.md](docs/architecture/mcp.md)); [authoring/packs.md](docs/authoring/packs.md).
      Verified: an MCP client builds the example pack (docs/examples/pack-zeitspannen) and the tennis
      theme from nothing (`server.test.ts`); the pack imports into a clean install, is practised, travels
      in the export to a teacher device with the same pack and is removed (`e2e/packs.spec.ts`); the math
      pack passes inside the sandbox (`pnpm validate:sandbox`, in CI). A run by a real external agent is
      in TODO.md. "Preview" (an image of a card) is `render_preview` as data, not an image.*
- Done when: starting from an empty folder, an agent using only the MCP server and the guide produces
  (a) a new math chapter and (b) a custom theme, both import into a clean install, and the new skills show
  up in export and dashboard. The first-party math pack also passes when run inside the sandbox host.

### Phase W1 — World engine and the village (after phase 8)
Design: [docs/architecture/world.md](docs/architecture/world.md). The world is a frame over the
existing engine; the feed stays.
- [ ] **Gate GW:** the user approves the look of the world from a mock-up (art style, view from above,
      the avatar walking) before the art is made.
- [x] Specs first: `specs/world-pack.md` (regions, places, stations, NPCs, items, recipes, situations,
      quest templates, maps as Tiled JSON) and `specs/quests.md` (director, bindings, reproducibility,
      economy, quest QR).
- [x] `packages/world` (pure): world pack types, map graph and path finding, quest director using the
      scheduler, economy (effort-based pay, no losses), recipes, world state reducer, quest QR codec.
- [x] Pack SDK and `omp`: `defineSituation`, world pack validator (references, reachability, five
      locales, licences, sizes), situations validated like generators, coverage report per subject.
- [x] App (lazy chunk): Canvas 2D tile renderer, WASD/arrows/click/tap movement, list view for
      keyboard and screen readers, place interiors, dialog with the existing inputs and "Wie geht das?",
      world interactions (pick, pay, pour, weigh, choose-container, measure, match, order), inventory,
      quest board, the student's room (the board of phase 7), avatar as sprite.
- [x] Generic frames so every installed skill is reachable in the world from the start.
- [x] `packs/world-ch`, the village: home (kitchen, bathroom, room), Laden, Bäckerei, Bauernhof,
      Schule, Spielplatz; native situations for the number strand of years 1–6 and money; 20+ quest
      templates; five locales.
- [x] Teacher: quest QR (signed, check animal, seed policy, class goal as a picture); world attempts in
      export and dashboard as usual.
- [x] Simulator world mode: quests can always be finished; learning per minute not clearly below the feed.
- Status 2026-12-05: built and verified except gate GW (the look). The walking sprite with animation
  frames and the class-goal picture on the teacher device moved to W2 (decision log).
- Done when: a year-2 and a year-5 student each get a different quest at their level in the village,
  solve it with keyboard, mouse and touch on three viewports, the attempts change the overview pages,
  a teacher's quest QR starts the same quest on another device, and every skill of the math pack is
  reachable (coverage report).

### Phase W2 — The town and building (after phase 9)
- [ ] The town (Markt, Post, Bahnhof, Bibliothek, Werkstatt, Baustelle, Bank); native situations for
      geometry, measures, data and probability; timetables; making with recipes and long projects
      (tree house, playground, a roof); the improving town state (BNE: repair café, garden, solar roof).
- [ ] `references` packs: Lehrmittel units mapped to skills and words; the class QR names the book
      and unit; the topic page shows the reference.
- Gate: a teacher plays the village and the town with a class (like G3).

### Phase W3 — Nature and the body (with phases 12–13)
- [ ] Wald, Weiher, Wiese, Bauernhof animals, Spital and Apotheke for years 1–6; decks, `world`
      exploration, models and the field guide inside the world; health quests (teeth, food, sleep).

### Phase W4 — Languages and travel (with phases 15–16)
- [ ] Regions where people speak the language learned (Romandie, Ticino, Surselva, London,
      Amsterdam); `talk` interaction from the course engine; cross-subject quests (the French doctor
      with German medicine labels and a dose per kg); NMG/NT and mathematics in the target language.

### Phase W5 — Society, media, work (with phase 17)
- [ ] Gemeindehaus (votes, rules), Museum and time-travel regions (RZG), dilemmas (ERG), Redaktion and
      Computerraum (MI), workplaces where tasks of real trades are tried (BO); the city for cycle 3
      with the NT laboratory and energy plant.

### Phase 9 — Remaining mathematics
- [x] Rechenblatt v2: variables, sliders, tables, graphs of functions with animated parameters.
- [x] "Form und Raum" and "Grössen, Funktionen, Daten und Zufall", years 1–9: geometry, coordinate, clock,
      money, chart and plot scenes; units; data and probability. Same method (theory first) and gates as
      phase 4.

### Phase 10 — Release
- [x] PWA hardening (install prompts, storage persistence, backup reminders), performance and
      accessibility audit, privacy statement. *Done 2026-12-06; screen reader pass on real devices
      and the data protection review are in TODO.md.*
- [ ] Tauri installers for Windows, macOS, Linux. **Gate G5:** Rust toolchain; signing certificates.
- [x] **Gate G6:** license decision before anything is published. *Decided early, 2026-12-04: MIT.*
- [ ] Capacitor builds for iPad and Android. **Gate G7:** Apple and Google developer accounts; a Mac or a
      macOS CI service for iOS builds.
- Budgets: student shell under about 300 KB gzipped JavaScript before lazy chunks; cold start under 2 s and
  smooth animation on a six-year-old iPad and a low-end Android tablet.

### Phase 11 — Mathematics to the Matura and the first university year
- [x] Year scale 10–13 (Gymnasium) and 14–15 (first university year) in `core`, profiles and grade labels;
      cantonal Gymnasium lengths as curriculum profiles. *2026-12-06: years and labels built; the
      cantonal lengths are described in curriculum-notes.md section 7 (one internal scale, no
      per-canton profile in code until a teacher asks for one).*
- [x] Curriculum notes first: the EDK framework curriculum for Maturitätsschulen (new version 2024
      *(checked: adopted 20 June 2024)*) and cantonal plans; first-year university courses (Analysis I–II,
      Linear Algebra I–II). *curriculum-notes.md section 7.*
- [ ] Computer algebra in `core`: symbolic differentiation, integrals checked by differentiation, limits,
      vectors, matrices, complex numbers, equation systems. Evaluate cortex-js Compute Engine (MIT) against
      own code before choosing. *2026-12-06: own code chosen (decision log); functions, π and e,
      numeric equivalence, derivatives and the antiderivative check are built; antiderivative answers
      accept any constant. Limits need no engine (decision log). Vectors, matrices, complex numbers
      and systems are open.*
- [ ] Topics, theory notes, generators and lessons: functions (linear, quadratic, power, exponential,
      logarithm, trigonometric), equations and systems, sequences and series, differential and integral
      calculus, vectors and analytic geometry, probability and statistics, complex numbers
      (Schwerpunktfach); university: sequences, limits and continuity done rigorously, series,
      differentiation and integration, linear maps, matrices, determinants, eigenvalues.
      *2026-12-06: batch 1 in `math-ch-sek2`: powers and logarithms, the quadratic formula,
      inequalities, exponential and log equations, sequences and series, the function concept,
      quadratic, exponential and log functions, combinatorics, right and general trigonometry
      (11 topics, 36 skills, five languages). Calculus, vectors, probability and statistics, complex
      numbers and the university topics are open.* *Batch 2: calculus in four topics (limits and
      continuity, the derivative, curve sketching and optimisation, integration; 16 skills, 1037–1052).
      Batch 3: trigonometric functions, power and polynomial functions, vectors, lines and planes
      in space (4 topics, 15 skills, 1053–1067), with a column-vector input. Probability and
      statistics, complex numbers and the university topics are open.*
- [ ] Proof exercises without free-text proof checking: order the steps, fill the gap, find the error,
      choose the justification.
- [ ] Rechenblatt v3: plots with sliders, CAS lines, matrices.
- [ ] "Wozu?" cards for these years: studies, professions and the trades that use them.
- Gate: a Gymnasium teacher and a university assistant review graph and samples (like G3).
- Done when: every new skill validates, calibration places simulated students from year 7 to the first
  university year, and the simulator passes on the extended graph.

### Phase 12 — Content engine for the other subjects
- [ ] The content types of 7.9 in the pack SDK, with schemas, renderers, validator checks and Playwright
      tests: `deck`, `course`, `world`, `reading`, `model`, the data-only families and `key`.
- [ ] Learner model and `summarizeProgress` for card recognition and for unscored exploration; the feed
      mixes item kinds of a subject.
- [ ] Media pipeline: SVG illustration style guide, asset license metadata checked by the validator,
      size budgets, lazy loading per pack.
- [x] Profiles without a school year ("ohne Klasse"): every subject and topic, wide calibration prior.
      (Done early, 2026-12-05, at the user's request.)
- [ ] New subjects in the subject list: Physik, Chemie, Biologie (years 10–13), Niederländisch (outside
      LP21: levels for years 3–9 and class-free).
- Done when: one sample topic per content type plays on three viewports in five languages, passes
  `omp validate`, and counts in the overview pages.
- Progress 2026-12-06: the picture set (`packages/pictures`, Noto Emoji placeholders with license
  checks), the picture scene, picture options for choice, and the answer kinds `sort` and `order` are
  built (docs/architecture/pictures.md, docs/specs/answers.md). Decks of cards (Lernkarten) are built
  too: a deck is served by a `fact` skill, one FSRS card per card, collected counts in
  `summarizeProgress`, the Lernkarten view (docs/specs/decks.md); sample pack `packs/nmg-ch`.

### Phase 13 — NMG (years 1–6)
- [ ] Curriculum notes for NMG (the twelve competence areas of LP21 *(check)*), topic list, theory notes.
      Curriculum notes and the year 1 topic list done (curriculum-notes.md section 8, 2026-12-06);
      theory notes open.
- [ ] "Thrown into a world": 2D worlds by living space (forest, meadow, pond, farm, town, mountains) with
      seasons, quests and a field guide; experiments as models (floating and sinking, magnets, simple
      circuits, states of water, shadows); the body and health; time (a timeline game), space (map
      reading, orientation), living together, work and consumption.
- [ ] Every topic offers several modes: explore, cards, a game (sorting, key, memory), an experiment, and
      theory to look up; years 1–2 almost without reading.
- Gate: a primary teacher reviews topics and samples.

### Phase 14 — Sciences: Natur und Technik (years 7–9), physics, biology, chemistry (Gymnasium)
- [ ] Order: physics, biology, chemistry; each from NT (years 7–9) into the Gymnasium subject (10–13).
      Curriculum notes for NT (LP21) and the Gymnasium framework first.
- [ ] Physics: motion, forces, energy, pressure, heat, electricity, magnetism, optics, waves; models to
      play with (circuits, inclined plane, pendulum, lenses), calculations with units as generators.
- [ ] Biology: cells, organisms and the body, ecology (population and food-web models), evolution,
      genetics (crosses as generators), species knowledge through worlds and decks (shared with NMG).
- [ ] Chemistry: particle model, substances and separation, the periodic table, reactions and balancing
      (generators), acids and bases, a molecule builder, stoichiometry, a virtual lab
      (predict–observe–explain) for experiments too dangerous or expensive for school.
- Gate: science teachers review per subject.

### Phase 15 — Dutch for German and English speakers; the course engine
- [ ] `course` content type complete (section 11): path, units, exercise templates, contrast notes,
      audio by system voice or a permissively licensed offline voice *(check licenses)*.
- [ ] Dutch for speakers of German and of English: CEFR A1–B1, mapped to years 3–9, and class-free.
      Progress 2026-12-06: German speakers, A1 built (`packs/nl-de`: 14 topics, 35 skills, 5 decks
      with 122 cards; sounds, articles, pronouns with zijn/hebben, plural, present, word order,
      negation, numbers, time, family, food, house, body). A2 built the same day (10 topics, 23
      skills, 3 more decks; 24 topics, 58 skills, 8 decks with 214 cards in all: modal verbs and
      gaan, perfect, separable verbs, possessives and object pronouns, adjectives and comparison,
      diminutives, false friends, town, travel, work). B1 built on 2026-12-07 (12 topics, 30
      skills, 4 more decks; 36 topics, 88 skills, 12 decks with 298 cards in all: simple past,
      subordinate clauses, er, relative clauses, reflexive verbs, om … te, passive, health,
      feelings, media, nature, society). Reading short texts waits for `reading`; English speakers
      later.
- [ ] Vocabulary decks by topic (family, school, food, town, travel, hobbies, work) and the core grammar.
- Gate: a native Dutch speaker reviews samples.

### Phase 16 — German, and the foreign languages in every pair
- [ ] German (LP21 D.1–D.6 *(check)*). Reading made exciting: stories with choices that branch, a
      reading detective who backs each answer with a marked sentence, text puzzles (order the paragraphs,
      find the false sentence), levelled texts on topics students choose, read-aloud with highlighting
      and tandem reading, word games (syllables, word families, compounds). Theory and memory aids
      (Merkkarten) for grammar, spelling and punctuation; writing helpers (plan, structure, revise).
      No countdown in reading practice; fluency is shown as progress over weeks, never as a race.
- [ ] Texts written for the app or public domain adapted to Swiss spelling; no copyrighted texts.
- [ ] Vocabulary and courses for every pair of section 11, with the school's foreign-language plans as
      profiles; German as a foreign language for French, Italian, Romansh and English speakers.
- Gate: native speakers per pair (like G4) and a German teacher.

### Phase 17 — RZG, ERG, Medien und Informatik, Berufliche Orientierung
- [ ] RZG: a Swiss map world (orientation, landscapes, cantons, rivers, climate), timelines, historical
      sources read like a detective, "time travel" worlds of an epoch, democracy and human rights.
- [ ] ERG: dilemmas to think through, perspectives side by side, religions and world views described
      respectfully from several viewpoints, community and rules; reviewed by teachers and, for religions,
      by members of those communities.
- [ ] Medien und Informatik (LP21 MI *(check)*), demanding and awareness-raising. Informatik: algorithms
      as puzzles (sorting, searching, shortest paths), data and encoding (binary, images as pixels,
      compression, error correction), programming from blocks to a small text language run in the
      sandbox, cryptography (Caesar to public keys), how the internet and AI systems work (classifiers,
      bias). Medien: spotting manipulated images and deepfakes, phishing, privacy (what an app learns
      about you), how feeds and recommendation work (including this app's own feed), copyright and
      licenses, respectful communication. Continues into Gymnasium computer science.
- [ ] Berufliche Orientierung, with a focus. Two lenses kept apart and then put together: *what suits
      me* (interests, strengths, a day in a job, small tasks from the job to try, school subjects that
      matter) and *what exists and is needed* (real apprenticeships EFZ/EBA and further education paths,
      where there are open training places and skills shortages, honest pay ranges, dated sources from
      official statistics *(check license)*). Then: jobs that are both. Linked to the "Wozu?" cards of
      every subject. No gender stereotypes; trades first, as in section 12.
- Gate: teachers per subject; a career counsellor for BO.

### Phase 18 — Learning that finds the learner, and a cleaner core
From the codebase review and the research of 2026-12-10 ([review](docs/reviews/2026-12-10-codebase.md),
[research](docs/research/adaptive-learning.md)). The user's wishes: "Lernen" first finds where any
learner stands, of any age and knowledge; a beginner starts at absolute zero; theory appears whenever
something new appears; words come back like a spaced-repetition app (missed words soon, known words
less and less), with a precise state per topic and per word on the device; and that is not the only
mode. This phase comes before phases 16 and 17: every later subject is built on it. Parts A–D change
behaviour and go in this order; part E is structure without behaviour change and runs alongside, each
item its own commit. The village stays off until part F is done.

**A. Finding where the learner stands**
- [x] Start question before the first level check of a subject: "Ich fange bei null an" (every area
      at its first skills, the first lesson at once, no test) or "Ich kann schon etwas" (the check).
      No skip before the first answer (2026-12-10).
- [x] A stopped level check never lets a guess mark skills as known: areas not reached keep the
      school year or the class start, free areas start from zero (`placeUnasked`, 2026-12-10).
- [x] "Ich kann schon viel": the check starts one spread above the prior.
- [x] One check per subject start: later areas of the subject start from the first area's result
      (shared prior), so Dutch does not test four times in four sessions.
- [x] During the check, after 2–3 "Noch nicht gelernt" at the lowest year: offer "bei null anfangen".
- [x] The prior alone never marks a skill as known: the first time the feed reaches a skill the check
      only inferred, one check item decides (ALEKS-style progress check).
- [x] Test-out in the feed: "Kenne ich schon" on a lesson runs two or three items; passed, the feed
      jumps ahead (Duolingo's "jump here").
- [x] `AreaState` keeps a spread; the check becomes a feed rule instead of a separate mode (review
      engine 6). Placement grid to year 15; fluency times from age, not from year 15 for profiles
      without a school year.
- Acceptance: simulator cohorts "true beginner" (maths and Dutch, profile with and without a school
  year), "placed too low" and "placed too high". Targets: a true beginner's first 10 items all come
  from the lowest year band, each new skill after its lesson; a student placed 2 years too low reaches
  the right level within 30 items; existing placement target (±1 year after 15 items) still holds.

**B. Theory whenever something is new**
- [x] `SkillState.introduced`; the engine returns a lesson step the first time any route serves a
      skill (Learn, Stretch, Confidence, fallback, topic practice, playlists), not only the Learn slot
      (review engine 5).
- [x] The first item of a new skill is its easiest level or a worked example, not a test at 20 %.
- [x] Short lesson (summary card and "Kenne ich schon") for a learner already close to the skill.
- [x] Problem first, as in Brilliant (user, 2026-12-10), in mathematics and languages: a try at the
      easiest level (not scored), the explanation that builds on it step by step, a guided item with
      the first step shown, then the feed.
- Acceptance: simulator target "every first serve of a skill comes after its lesson or a declined
  offer" at 100 %; e2e from zero in maths and Dutch.

**C. Words like a spaced-repetition app**
- [x] The card is the unit the engine schedules: `nextCard` picks the due or new card, the deck
      generator takes it, facts are stored per skill and card (review engine 1). A precise state per
      word stays on the device, as today, and goes into the backup.
- [x] A new word is introduced before it is tested: picture or gloss, article, sound, a note for
      look-alikes and false friends; not scored.
- [x] In-session relearning: a missed word comes back after about 3 items, a new word after about 3
      and again after 8–10; it leaves the queue after one right answer (two for a new word). Only the
      first answer of a day updates FSRS.
- [x] Grading by evidence: a right choice from options counts at most as Good, never Easy; a card is
      "collected" only after a typed right answer or a right answer on a later day.
- [x] A budget of 8–12 new words per 15 minutes, in authored order (useful and look-alike words
      first); due words before new ones; two words of one tight set (colours, left/right) not back to
      back.
- [x] A deck counts as secure or mastered by the share of its cards that are stably known.
- [x] Other modes beside the autopilot: a "Wörter" page per deck (each word's state and when it comes
      back) and "Wörter wiederholen" (only due words).
- Acceptance: a vocabulary memory simulator. Targets: 95 % of missed words come back in the same
  session; new words per session within the budget; once due words exceed the budget no new word
  comes; a 200-card deck is not "mastered" before 80 % of its cards are stably known.

**D. One rule for "does this area follow the school year"**
- [x] `AreaInfo.anchored` in the curriculum, `schoolYear: number | undefined`, one `expectedYear()`;
      the app's copies of the rule go, `GoalPanel` and `TopicScreen` follow it (review engine 2, app 4).

**E. Structure (no behaviour change; review finding numbers in brackets)**
- [x] One practice loop: `learning/feed.ts` with a problem source for scheduler, check and playlists;
      `Choice.origin` and one twin queue; the engine's `answer()` step (engine 4, app 2).
- [x] `nextItem` as a list of rules with the per-skill numbers computed once; split `scheduler.ts`
      (engine 3).
- [x] Subject capabilities instead of "math" in shared app code; home progress per subject (app 1).
- [x] One route table; a small query hook for loading; registries with a test for built-in packs and
      per-profile tables (app 6–8).
- [x] `pack-sdk/src/ids.ts` for every id and format rule; one validate and build pipeline for CLI
      and MCP; `Issue` gets a code (sdk 3, 4).
- [x] `scenes/` and `validate/` folders instead of `scenes*.ts` and `validate.ts`; scene words per
      locale (sdk 1, 2).
- [x] `packFileOf` by spread with a round-trip test; one `answerRich`; host code out of pack-sdk;
      `GeneratorDef<any, LevelDef>` (sdk 5–8).
- [x] Core expressions for roots, logs, functions, derivatives, integrals, limits and sets; delete the
      per-topic renderers. `E.sum`, `E.term` and one polynomial module (packs 1, 2).
- [x] The SDK owns the sampling loop (`candidate` plus `fallback`), the validator checks every
      fallback (packs 3).
- [x] Dutch vocabulary topics on `VocabConfig`, Dutch basics in one file (packs 4).
- [x] `t.money` and `t.unit` from core (packs 5). `packFromTopics` in the SDK, no `lib.ts` re-exports
      (packs 7).
- [x] Generator files over 1000 lines split to one generator per file (packs 6).
- [x] Widgets: one `boxesOf()` for keys and pen, exhaustive answer-kind switches (widgets 6).
- [x] QR payloads from one schema per code kind (engine 7).
- [x] `AnswerSpec` switched on once; `poly.ts` split into normal form, evaluation and form checks (engine 8).

**F. Before the village is switched on again**
- [ ] One `world/feature.ts` reads the flag; `Profile.world` unknown to the app; world tokens and
      messages in the lazy chunk; world sim targets and `validate:world` only with prototypes on.
- [ ] Quest flow once (reducer owns steps), `WorldScreen.tsx` and `quests.ts` split, situations as
      story frames on existing generators (widgets 1–5, 7, 8).

- Gate: none for A–E; the user tries "from zero" in Dutch and maths after A, B and C (taste).

### Later
Visual arts, textile and technical design, music, sport, WAH and Latin · audio-only mode · recorded or
neural narration, including Romansh · PER and Ticino curriculum mappings · optional class sync over the
local network · pack signing · showing theory notes to teachers inside the app.

## 15. Quality and documentation

### Quality

- `core` and `engine`: test-first, property-based where the domain is numeric.
- Packs: contract tests through `omp validate`; no generator is merged without them.
- Scheduler: simulator targets in CI.
- App: Playwright smoke tests on three viewports and five languages; visual snapshots of key screens.
- Offline: a test that fails on any network request.
- Real devices cannot be tested by the implementing model. Pen, camera scanning, speech and performance
  need the user's devices at the gates.
- Content quality needs humans: a teacher for didactics (G3) and native speakers for FR, IT and RM (G4).

### Documentation (written as the work happens)

Documentation is part of the work and is written in the same change as the code it describes. All of it
is Markdown in the repository, in English. Index: [docs/README.md](docs/README.md).

| Where | What | When |
|---|---|---|
| `docs/README.md` | Index of all documentation | Whenever a document is added |
| `docs/progress.md` | Log, newest first: what was done, what is verified, what is open | Every working session |
| `docs/architecture/<package>.md` | Purpose, public API, main design decisions, how to test | With the package's first code; updated on change |
| `docs/specs/` | Contracts others depend on: problem contract, pack format, export codec, QR kinds, engine algorithm and constants | When first implemented; versioned afterwards |
| `docs/decisions/NNNN-title.md` | Decisions needing more than one line: context, options, choice, consequences | When taken; one-liners go to section 17 |
| `docs/authoring/` | Guide for pack authors (human and AI), theory template, generator checklist, scene catalog | Grows from phase 1; complete in phase 8 |
| `docs/guides/` | Teacher guide and student quick start | From phase 5 |
| `packs/*/topics/*/theory.md` | Theory notes (7.8) | Before the topic's generators |
| Package `README.md` | A few lines and a link to the architecture page | With the package |

Rules: no phase is done until its documents exist and match the code. Documents say what is verified and
what is not. A document that has become wrong is fixed or deleted in the same change.

## 16. Risks and open decisions

| Risk | Mitigation |
|---|---|
| Handwriting quality on real children's writing | Confirm step, keypad fallback, type-constrained recognition, own samples, staged targets with a fallback rule |
| Data loss in the iPad web app | Persistence request, install guidance, backup file, native iPad build in phase 10; consider moving it earlier if the pilot is on iPads |
| Grammar errors in five generated languages | Lexicon-based rendering, validator, review sheets, native review |
| No Romansh speech voice | Text only at first; recorded narration later |
| Scope of roughly 300 skills | Strand-first order, batch authoring with validation, teacher review of samples rather than of code |
| App Store rules for code packs | Data-only tier, pregen pool, ask Apple early |
| Large PDF engine | Lazy chunk for teachers only; lighter fallback route |
| MCP spec in flux | Server is a thin wrapper over library functions; choose SDK version at phase 8 |
| Brand-themed custom themes | "In the style of" rule in the authoring guide; teacher verifies before loading |
| Scanning 25 devices takes too long | One code per device (300-byte budget), scan station at the desk, weekly rhythm; local-network transfer with the native apps later |
| A prank QR code shown to the class | Strict codec, check animal, signed teacher codes |
| "Wozu?" cards that are wrong, hyped or one-sided | Sources in the theory note, mix rule per topic checked by `omp validate`, teacher review at G3/G4, people from the trades asked where possible |
| Content volume across many subjects (phases 11–17) | Strict content order, theory notes first, subagents in parallel batches, validator and read-through per batch, a reviewing teacher per subject |
| Licenses of media and word lists (photos, bird calls, voices, dictionaries) | Own SVG illustrations; only CC0/CC-BY files with metadata the validator checks; no CC BY-SA or NC sources (e.g. Wiktionary, most xeno-canto recordings) unless the license changes; own word lists |
| Sensitive content in ERG, history and religion | Several perspectives, sources, review by teachers and by members of the communities described |
| Game mechanics that turn into pressure | Play lives in the content (worlds, stories, experiments); no hearts, streak loss, leaderboards or countdowns (principle 7) |
| Labour-market data for BO goes out of date | Dated sources, yearly update, ranges instead of single numbers |
| App and pack size with many subjects and media | One lazy chunk and asset set per pack; packs installed per subject; storage budget per device |

Open decisions for the user, none blocking phase 0–2: whether the first pilot is on iPads (affects when the
native iPad build is needed); whether teacher mode needs a PIN; whether to pay for recorded narration.

## 17. Decision log

- 2026-12-04 — Plan created. Decisions of section 3.1 taken by the user.
- 2026-12-04 — User asked for documentation as you go, a theory note per topic, and overview pages.
  Added the topic level (7.1), theory notes (7.8), display levels (8.1), overview pages (section 12) and
  the documentation rules (section 15). Planner's choices: theory notes and docs are in English with a
  five-language vocabulary table; one note per topic (not per skill).
- 2026-12-04 — Phase 0 setup (user): Node 24 from the official tarball in the home folder, not
  system-wide. Git: commit after each finished step and push to the user's GitHub account. The
  repository is **private** while the license is undecided (planner's choice; making it public is the
  user's call at G6).
- 2026-12-04 — TypeScript pinned to 6.0.3, because typescript-eslint 8.x requires TypeScript < 6.1.
  Revisit when typescript-eslint supports TypeScript 7.
- 2026-12-04 — Imports use `.ts` extensions (`allowImportingTsExtensions`, `erasableSyntaxOnly`) and
  internal packages export source, so Node runs tools and tests without a build step.
- 2026-12-04 — Hash routing (`#/subject/math`): no server rewrites needed in the PWA, Tauri or
  Capacitor.
- 2026-12-04 — Playwright uses the installed Google Chrome (`channel: 'chrome'`) instead of downloading
  its own browsers; GitHub's Ubuntu runners have Chrome. Firefox and WebKit runs are added before
  release (phase 10).
- 2026-12-04 — Final subject palette chosen for contrast (white text at least 4.5:1, dark text on yellow
  and lime); see curriculum-notes section 4. Mathematics, English and WAH kept their proposed colors;
  the others were darkened for contrast, and French and Music swapped hues (French violet, Music
  orange). Approved with the visual direction at G1.
- 2026-12-04 — Fonts: Atkinson Hyperlegible Next (UI), Fredoka (display), Andika (school font for years
  1–2), all OFL, Latin subset only. Andika latin-ext dropped (160 KB).
- 2026-12-04 — Deviation: the math pack imports `AreaDef` from `@openmathesis/core` because the pack SDK
  does not exist yet. Phase 1 moves it to `@openmathesis/pack-sdk`. Resolved in phase 1: the SDK
  re-exports `AreaDef` and the pack imports it from there.
- 2026-12-04 — Pack SDK (phase 1): a topic's `area` is the id of one of the pack's areas, not an LP21
  code (other subjects have other codes); `PackDef` carries its `areas`. Messages use ICU-lite without
  `Intl` (plural one/other, select; apostrophes are plain text). Every text is a `Said` with a display
  and a spoken form from one message. Spoken math keeps digits and reads decimals digit by digit.
- 2026-12-04 — Design-review screenshots are generated (`pnpm screenshots`), not committed.
- 2026-12-04 — The license check script is `pnpm check-licenses`, because `pnpm licenses` is a built-in
  pnpm command.
- 2026-12-04 — License (user, gate G6 taken early): **MIT**. The user first wanted copyleft ("changes must
  also be open source"), then chose MIT because others should be free to build add-ons and learning packs
  and there is no commercial interest. AGPL-3.0 and MPL-2.0 were discussed. The repository is now public
  and the app is deployed to GitHub Pages from `main`. Commits keep the user's own author email (user's
  choice).
- 2026-12-04 — Phase 1, math pack layout: one folder per topic (`topics/<folder>/`) with the theory note,
  generators, messages, lessons and a `content.ts`; `src/curriculum.ts` holds areas, topics and skills.
  Helper skills beyond the 12 spine skills (bonds to 10, core times facts, gcd, lcm, expand, reduce, add
  like fractions, one-step equations) have generators too, so that steps can open into their
  explanations.
- 2026-12-04 — Lesson example cards may carry fixed `data` instead of a seed, so a lesson always shows its
  canonical example (1/4 + 1/6 for unlike fractions).
- 2026-12-04 — Scenes render at their natural size and only scale down to fit (`max-width: 100%`); they
  never grow on wide screens.
- 2026-12-04 — MathLive: its virtual keyboard, menu and sounds are off and it loads no fonts of its own
  (it uses KaTeX's); the app's keypad drives it. It is a lazy chunk (0.8 MB).
- 2026-12-04 — Phase-1 stand-in for mastery: per profile and skill, in memory only; a skill is "known"
  after three first-try successes with no miss since. A simple level staircase (up after three first-try
  successes, down after a miss). Phase 2 replaces both with the learner model and the scheduler.
- 2026-12-04 — Refinement of 7.3: only the first level of sub-steps opens by itself (while its skill is
  not known); deeper levels wait for a tap. With every level open, a new student's 1/2 + 3/10 was seven
  screens long on a phone.
- 2026-12-04 — Formula notation in core: −3a (not −(3a)), 2 · (−8) (a dot before a bracket of numbers
  and before a negative factor), a · a, and "·" instead of "×" in English once letters are involved.
- 2026-12-04 — Deviation from the strict CSP: `style-src-attr 'unsafe-inline'`, because MathLive lays
  out its field with style attributes. Scripts and style elements stay `'self'`, and no directive allows
  another origin. KaTeX renders through the DOM and needs no exception.
- 2026-12-04 — CI runs `pnpm validate` (500 seeds per level, five languages, about 1.5 minutes); the
  pack's unit test validates with 20 seeds.
- 2026-12-04 — Goals with due dates (user, during phase 2): the teacher decides what must be known by
  when, sends it by QR code, and the learn button steers toward it; the app suggests exam dates per topic
  for each school year and the teacher may change them. Added 8.9. Engine part (pacing, suggested dates)
  in phase 2, with goals set by the student on the topic page until the QR exists; goal QR and the
  teacher's year plan in phase 5. Planner's choices: a goal is met when its skills are *secure*;
  goals are per topic, optionally a subset of its skills.
- 2026-12-04 — Losing progress must not hurt (user, during phase 2): the app saves as before, but a lost
  state costs only a calibration; the school year or a teacher QR only speeds it up; the app works fully
  without a teacher. Added to 8.5. Also requested: a scan-check picture (a deterministic, colourful animal
  per teacher QR) and a teacher tutorial (10.1). Planner's choices: a student with saved progress is not
  asked again at every start (that would cost five minutes a day); instead "Find my level again" is always
  available and the feed keeps correcting the estimate. Engine part and a first teacher guide in phase 2;
  the scan check, the class starting point and the in-app walk-through come with the QR codes in phase 5.
- 2026-12-04 — More requests (user, during phase 2): theory to look at, not only interactive practice;
  a Rechenblatt (calculator notebook with formulas and graphs, a sandbox, nicely animated); icons for
  every topic; and playlists, so students learn to organise their tasks: they build their own, or rebuild
  the teacher's board by hand, with a fixed seed (same problems for all) or without. Added 8.10 and three
  items to section 12. Planner's choices: topic icons and a first "theory to look at" (the lessons as
  cards) in phase 2; the `summary` content type and Rechenblatt v1 in phase 4; graphs in phase 9 with the
  functions strand; playlists, the teacher's board and the Wochenplan in phase 5. The check animal is
  computed from the playlist's content, so it also confirms a playlist rebuilt by hand.
- 2026-12-04 — Why learn this (user, during phase 2): every topic gets a motivation view with real uses
  and visualisations, matched to the student's age, from many perspectives (trades such as construction,
  bakery and care as well as software, engineering, bookkeeping and finance). Added "Wozu?" to section
  12, section 11 of the theory note (7.8, theory template) and two phase-4 items. Planner's choices: a
  `uses` content type next to `summary`, filtered by school year; trades first because most Swiss young
  people start a Berufslehre; every topic mixes an everyday card and a trade card; honesty over hype
  (a topic that is mainly a step to later mathematics says so); the cards are built in phase 4 with the
  number strand, the browse view by job also in phase 4.
- 2026-12-04 — Transfer (user, during phase 2): every payload fits one QR code, in both directions, and
  collecting the students' codes must not take long. Revised 10.1: a 300-byte budget per code with
  per-topic levels and an attention list instead of per-skill records; a scan station at the desk instead
  of walking round; signed teacher codes; local-network transfer only later with the native apps.
- 2026-12-04 — Engine tuned against the simulator (phase 2). Deviations from and refinements of 8.1 and
  8.3, all in docs/specs/engine.md:
  - Learner model: while a skill is not mastered the step size never falls below 0.4 (1/(1 + 0.05 n)
    alone trailed a learning student by a logit after 30 items); a personal learning gain per practice
    item (Additive Factors Model), starting at 0.05 logits and tuned by the residuals; predictions have
    a slip asymptote of 0.04 (4PL), mastery uses the ability without it.
  - Calibration counts first-try success only; counting a second-try success as half placed students
    0.2 years too high. An optional starting point narrows the prior (class QR, 8.5).
  - Target success is held by a closed loop: proportional on the rolling success (gain 1.5) plus an
    integral term (0.03 per item), within ±0.3 of `p*` (±0.25 until phase 4). Easy slots, closing items and the rules after
    failures sit above `p*`, so the rest of the feed sits below it.
  - After a failure: target 0.95, Learn and Mix only from skills whose easiest level reaches 0.9, no
    Stretch; a rough patch (2 of the last 4 not solved at the first try) keeps 0.85. After two failures:
    the easiest level of the surest skill.
  - The twin after a shown solution comes at once only when P ≥ 0.85 (at its level or lower);
    otherwise four items later. 8.3 said "at once"; at once was a third failure too often.
  - Reviews already overdue come every other item, so none waits more than two sessions.
  - Learn prefers skills where `p*` can be reached (neither the hardest level too easy nor the easiest
    too hard).
  - Drift: opened solutions count only when the student asked for them (the solution shown after two
    wrong answers is part of a miss); "more challenge" also needs fewer than 10 % unsolved problems.
  - Targets read strictly: success and failure mean first try without help (score 1); success is
    compared with the student's own `p*` including drift.
  - Goals: items needed from the logit gap and the personal gain, share between 0.3 and 0.8 by
    pressure. A goal counts as feasible in the simulator when focused practice on its topic reaches it.
  - ts-fsrs 6 runs with `numericChrono` (time in days since the last review, no Date objects).
  - Not modelled in the simulator yet: hints, opened solutions, quitting, fatigue.
- 2026-12-04 — Overview pages (phase 2). Planner's choices within section 12:
  - The school-year filter is "Bis Klasse N" (topics up to the student's year, the default) and "Alle
    Klassen"; "my school year" alone would hide earlier topics a student may still need. Teacher mode
    starts with all years.
  - The subject page shows topic cards; practising one skill moved to the topic page.
  - The home ring's spoken label counts secure skills ("Sichere Fähigkeiten: 4 von 21"), never a
    percentage. Rings beside a level word are decoration.
  - Student goals: one per topic (`student.<topic>`), date from a native date field, preset to the
    suggested exam date of the student's year or two weeks ahead.
  - "How I learn" says rates in words (rarely below 10 %, sometimes below 30 %, otherwise often) and
    `p*` as "about n of 10 at the first try".
  - Topic icons are a fixed catalogue of names in the pack SDK (`TOPIC_ICONS`), drawn by the app with
    Lucide; a pack's own SVG icon (section 12 allows it) waits until a pack needs one.
  - Theory to look at, first version: the topic's lessons as cards to read without practising.
- 2026-12-04 — Content beyond mathematics 1–9 (user, during phase 2): mathematics to the Matura and the
  first university courses; NMG (the user wrote "MNG") through play and worlds; Natur und Technik and
  Gymnasium physics, biology, chemistry; German with reading made exciting; vocabulary and courses for
  every language pair, Dutch from German or English, a class-independent mode; RZG; ERG; Medien und
  Informatik; Berufliche Orientierung with "what suits me" and "what is needed" kept apart. Order:
  mathematics, NMG, physics, biology, chemistry, Dutch, the rest; subagents allowed. Added to sections 1,
  3.1, 7.1, 7.9 (new), 11, 14 (phases 11–17, milestones M6–M8) and 16. Planner's choices: the existing
  phases 3–10 keep their order ("continue where you were"); phases 11–17 are appended and may start
  while a platform phase waits at a gate. Romansh is never a target language (18 pairs). From Duolingo
  only what fits principle 7. The NMG species knowledge is shared with biology. New content types in
  phase 12 come before any non-math subject.
- 2026-12-04 — Pen (phase 3). Planner's choices within section 9:
  - Inference in plain TypeScript instead of onnxruntime-web: the classifier has about 80 000 weights,
    so a hand-written forward pass (conv, pool, dense) is enough. The model file is JSON with int8
    weights (about 79 KB gzip, a lazy chunk). onnxruntime-web would add about 10 MB of WASM to the app.
    ONNX can come back if a larger model needs it.
  - Training in TypeScript (`tools/ink`, worker threads) instead of Python: no torch install, the same
    raster and readers as the app, deterministic synthetic data.
  - The first model is trained on synthetic handwriting only (templates with Swiss forms, jitter, slant).
    NIST SD19 and the EMNIST files are not used: SD19 is public domain as a NIST publication, but the
    terms of the EMNIST conversion and of its mirrors are not clear enough (principle: permissive only,
    including training data). Real samples from the collection screen replace this at G2.
  - 24 classes instead of "about 25": the times dot and the fraction bar are positions of `dot` and `-`.
  - Confirm step: the reading shows live under each box. Before a wrong pen answer counts, the app asks
    once per problem "Gelesen: … Hast du das so geschrieben?". "Nein, falsch gelesen" counts nothing.
    A right answer is never questioned.
  - Ink B (terms by hand) is built, but ships behind the setting "Terme von Hand" (off) until it is
    measured on real samples (the fallback rule of section 9).
  - Personal prototypes are stored per profile on the device (Dexie version 3), shown as a count in the
    settings with "Vergessen", and never exported.
  - Sample files hold strokes, the prompt, an optional age group and writing hand, no name; one file per
    writer. They are not committed to the repository.
- 2026-12-04 — Number strand graph (phase 4). Planner's choices, to be checked by a teacher at G3:
  - Tiers from LP21: `extended` means an LP21 Erweiterung, a step after the cycle's Grundanspruch in A.4
    and B, or something LP21 does not name (written multiplication and division). The quadratic formula
    is dropped (not in LP21 MA.1); quadratics stop at x² = a and the factored form.
  - Percent stays in MA.1 (A.1.g/h, A.2.h, A.3.h); interest and discount touch MA.3.C.1 too. The rule of
    three belongs to MA.3 and is not a skill here; percent items use numbers that work without it.
  - 34 topics and 127 skills (83 new, indexes 45–127). The suggestions of the theory-note authors
    were applied where they fixed a missing prerequisite (for example `pow.eval` after `int.muldiv`, so
    it moves from 7.4 to 7.7); placement questions are collected for G3 in docs/curriculum-notes.md.
  - No answer kind for several numbers yet: a system of equations asks for one variable or offers
    pairs to choose; quadratics offer solution sets to choose (sizes mixed, so the count is not given
    away) or ask for one named solution. Estimates and repeating decimals are choices, prescribed
    roundings or fractions. An ordered-pair, number-set and tolerance answer can come later.
  - No calculator items in phase 4: every level uses numbers that work by hand; realistic numbers live
    in the "Wozu?" models and later in the Rechenblatt.
  - Puzzle formats (number walls, arithmetic triangles, operative series) are skills with
    `puzzle: true`: the stretch slot offers one whose prerequisites are there, once a session at most,
    also when it is already known. A puzzle item fills one field; a multi-field input comes later.
  - Factoring answers use a new core form check (`factored`): a product with a bracket from which
    nothing common can be taken out. Typing the expanded form back is "wrongForm", not correct.
  - New pack content types `summary` (blocks: heading, text, rule, picture, example, words; printable)
    and `uses` (who, situation, optional scene, optional one-slider model computed exactly by core).
    `omp validate` requires theory-note section 11 and warns when a topic with generators has no
    summary, no uses card, or no everyday or trade card.
- 2026-12-05 — Rechenblatt v1 (phase 4). Planner's choices within section 12: plain text lines (pen
  and MathLive input later); a line shows the exact result, a mixed number and a decimal (≈ when it does
  not end), a collected term, the solution of a linear equation in one letter ("no solution" and "every
  number" in words), or true/false; `a = 3/4` remembers a letter for the lines below, so a remembered x
  turns later equations in x into checks. Sheets are kept per profile on the device (Dexie version 4,
  `sheets`); teacher-mode sheets under the owner `teacher`. Beside a problem it opens as a side panel
  (wide) or a bottom sheet (phone) with the profile's practice sheet; it never counts for or against
  the student, it is not offered during calibration, and it is not offered beside fact skills
  (`kind: 'fact'`), because those train recall.
- 2026-12-05 — Number strand content (phase 4). Choices made while building the batches, for G3/G4:
  - Core writes a product of two brackets with letters without a dot, (x − 3)(x + 5); capital letters
    keep the dot (P = U · I, formulas from physics and trades); a fraction in brackets, −(1/4), counts
    as collected; a number line below zero is a "Zahlengerade" in German.
  - Expression answers can ask for a power form: `onePower` (2⁷, a⁷), `scientific` (1 ≤ m < 10) and
    `positiveExponents`; each gives "wrongForm" with its own message, never a mistake.
  - Set and pair notation: L = {−3; 3} and (5 | 3); the set letter is L in de-CH and rm, S in fr-CH,
    it-CH and en. Systems of equations stop before the special cases (no or infinitely many solutions).
  - Money and percent formatting live in the pack's messages (Fr. 324.30, fr. 324,30; 25 % with a
    narrow space in de-CH, fr-CH and rm, 25% in it-CH and en); √ is written by pack messages (no root
    node in core yet). The VAT rate appears only as "for example 8.1 %, the rate of 2026".
  - Swiss French 80–89 (huitante or quatre-vingts) is not asked in number words until G4 decides.
  - Deviations of a topic from its theory note are written into that note's section 10 ("as built").
- 2026-12-05 — Engine tuned on the full number strand (phase 4). With 123 skills the simulator missed two
  targets: success near `p*` (82–88 %, fast learners had the steering at its ±0.25 limit and still
  succeeded too often) and feasible goals (54–64 %, pacing trusted a fast learning gain, so a goal on a
  larger topic kept its minimum share until too late). The steering range is now ±0.3, and a goal skill
  that is not secure counts at least 45 items (`GOAL_LEARN_ITEMS`; 30 until phase 11). The goal
  experiment draws 160 students instead of 40, so that about 15 feasible goals are counted. On the
  default seeds every target passes; on seeds a–c three values sit just under their line (one goal, or
  5.0 % runs of failures), noted in docs/specs/engine.md.
- 2026-12-05 — User feedback on the practice screen (phone). A problem now fits on one screen with no
  page scrolling: prompt, feedback and help scroll inside the upper area, the answer and buttons stay
  in view, the keypad goes once the problem is over. The instruction is short and the calculation sits
  on its own line, split by the pack SDK's `layoutPrompt` from the existing prompt text (no change to
  the 100+ generators); prompts where the math is part of the sentence stay whole. A "?" beside the
  instruction opens the longer instruction in a dialog: optional `Prompt.details` from the pack plus
  how to enter the answer, derived by the app from the input and the answer's form rules. The help
  button now shows a light bulb, so the "?" means only "what do I do here".
- 2026-12-05 — Multiple choice as a second way to answer (user feedback). Built from the existing
  problems, not new generators: `asChoice` (pack SDK) turns a number or fraction answer into four
  options, bug answers first, so the engine still learns which misconception was chosen. About 30 % of
  eligible problems (planner's choice), never facts or calibration. A choice answer weighs half
  (`CHOICE_WEIGHT`), because a quarter of guesses are right. A setting turns it off ("Nie").
- 2026-12-05 — Profiles "ohne Klasse" moved forward from phase 12 (user request). Stored as school year 0
  (`FREE_YEAR`), so the 60 places that read the year keep working; the engine gets `free: true` with year
  9 (adult fluency times and target), a prior on year 5 with SD 2.5, no "later" markers. The export code
  carries 0 in its school-year field.
- 2026-12-05 — Backgrounds (user request): six page tints and ten abstract patterns, per profile. Pure
  CSS: each pattern is an SVG mask tile over a theme token, so colours stay tokens and both themes
  work; the drift is one tile per loop (no seam) and stops with reduced motion. Tint contrast is part
  of `themes.test.ts`.
- 2026-12-05 — Handwriting on the Rechenblatt (user request): each sheet has a typed page and a
  handwritten page, stored with the sheet but never read. The problem card's "Notizblatt" is gone: one
  notebook instead of two. It was also offered beside fact problems, the Rechenblatt is not (recall).
- 2026-12-05 — Hints and feedback for years 1–2 (user request): at most 9 words per sentence and 16 per
  text in every language, concrete words, one step per hint (docs/authoring/young-learners.md). The
  validator warns on longer texts for skills with `year < 3`; the existing texts were shortened.
- 2026-12-05 — Content pipeline (user request: agents took too long per topic): four short runs
  (theory, build in de-CH and en, translation of several topics at once, reading), `omp scaffold` for
  the skeleton of a topic folder, `omp validate --topic` for a fast loop, fixed agent briefs with a
  short reading list (docs/authoring/content-pipeline.md). "TODO" in a text is a validator error.
- 2026-12-05 — Phase 5, classroom loop. Teacher codes are a bit stream in the export frame, one kind
  letter each (C class, S session, G goals, P playlist, R rules for one student), at most QR version
  12. A device without a class reads unsigned S/G/P codes (a class is optional; nothing in them is
  sensitive); once a class with a key is linked, only signed codes of that class count. A session also
  has an 8-character short code for devices without a camera (no signature, it only starts practice).
  The export code is version 2 (skip rate added); version-1 codes are refused with "other version".
- 2026-12-05 — Skipping (user request): calibration can be skipped ("gleich loslegen"), and problems
  too, before the first answer only. Free by default; the teacher can set a hidden limit per student
  with a personal code R (planner's choices: four steps; the wait is a share of the expected time per
  problem, 15–60 s by input kind and +25 % per level, 8 s for facts; one skip per 4 or 10 problems).
  A skip moves no estimate, only the skip rate the teacher sees.
- 2026-12-05 — Theory first (user request): practising a topic or skill opens the lessons of the skills
  not yet secure, one page per screen, before the first problem (planner's choice: at most two lessons,
  the rest come in the feed); always skippable. The book button and the lesson offer use the same deck.
- 2026-12-05 — Phone fit (user feedback, tested on eight screens from 320 × 460 to 740 × 360): besides
  the CSS steps by screen height, the practice screen shrinks text and keys in 3 % steps down to 60 %
  until the problem fits, before the student starts; after the first touch nothing moves. Number line
  figures no longer keep empty room above the line. Phones held sideways put the keypad beside the
  problem. The number keypad follows calculators (7 8 9 on top, 1 2 3 at the bottom; user request).
- 2026-12-05 — Phase 6, exams. PDF route: jsPDF + svg2pdf.js + MathJax 3 SVG, not typst.ts (its WASM
  compiler alone is 28 MB; the chosen chunk is 2.5 MB, 830 kB gzip, loaded only for "PDF speichern"
  and precached). MathJax instead of KaTeX for the PDF because it gives SVG paths; on screen KaTeX
  stays. Font: Andika (OFL, made for young readers), converted from the bundled WOFF in the browser.
  Planner's choices: variants share generator and level per number; up to three variants; the
  exam's settings are not stored (the seed and the topics reproduce it); the sheet's language is
  chosen apart from the app's; a figure is at most 42 mm high; squared paper under each problem.
- 2026-12-05 — Phase 7, personal space ([architecture/personal-space.md](docs/architecture/personal-space.md)).
  - A theme pack is one JSON file (authored as a folder, built with `omp theme build`); format and
    validator live in the pack SDK, the built-in themes in `packs/themes-default` use the same format.
    Packs bring no code, styles, fonts or sound files: fonts are chosen among the bundled ones (licence,
    size), sounds are synthesized notes (licence, size, no loud files). Pictures: SVG, sanitized by
    re-writing a strictly parsed tree with listed elements and attributes; PNG, JPEG, WebP by their
    bytes; 512 KB per file, 3 MB in all.
  - Tokens are applied as custom properties on `<html>`, not as CSS text: the content security policy
    (`style-src 'self'`) blocks style elements, and values pass a hex check.
  - Standard's tokens are also kept in the pack SDK (`BASE_TOKENS`); a unit test keeps them equal to
    themes.css. The contrast table gained accent on page (3:1), on-accent on hover, success on surface
    and focus on surface.
  - Without a theme the corner shape follows the cycle (round, soft, crisp): the "playful → clean"
    default of section 11. A theme replaces Standard's page tint.
  - Collectibles: effort points per round (problems, persistence, mastery, a new day) against a hidden
    threshold of 25–45; the first find after the first round of five problems. Stickers of every pack on
    the device join the pool. No counter is shown. Teachers practising collect nothing.
  - The avatar (ten numbers, parts in `packs/themes-default`, drawn by the app) replaces the letter
    disc; until built it follows from the profile id. The profile colour stays in the data and the
    profile form but is no longer chosen in Settings.
  - Reward animations (stars, confetti, bubbles, hearts) and sound sets (four built-in, or the theme's);
    "calm" shows a glow only; no sound or animation for a wrong answer.
- 2026-12-05 — **A world above the subjects** (user request). Not a replacement: the feed stays and the
  world is a second frame over the same engine. Every world task is a skill attempt chosen by the
  scheduler; native situations are generators that also take a world context, and generic frames make
  every skill reachable at once. Procedural quests chain backwards from a person's need. Money is CHF,
  pay follows effort, nothing is ever lost, no hunger meters, no real-money shop, no loot boxes. Maps as
  Tiled JSON; own Canvas 2D renderer as a lazy chunk instead of a game framework. Lehrmittel references
  as a data pack with unit numbers only. Phases W1–W5 inserted (W1 after phase 8); "a full personal
  world" removed from Later. Design in docs/architecture/world.md.
- 2026-12-05 — Phase 8 (planner): the pack file is one JSON document instead of a zip. Lessons,
  summaries and "Wozu?" cards are data once rendered, so only the generators need code; JSON needs no
  zip library, is read with the app's existing file port, and a browser shows it. Integrity (hashes) and
  assets wait for signing (later).
- 2026-12-05 — Phase 8 (planner): QuickJS runs synchronously on the main thread, not in a Worker. The
  practice screen calls generators synchronously; a call takes well under a millisecond and the
  interrupt handler stops any call after 500 ms. Results are cached. Revisit if a pack needs heavy work.
- 2026-12-05 — Phase 8 (planner): packs made with `omp init` keep their curriculum as JSON
  (`src/pack.json`) so agents edit it through MCP tools without writing code; the MCP server runs every
  tool that loads pack code in a fresh worker thread (Node caches modules). Areas with the same id are
  merged across packs, so a pack extending mathematics adds topics to the math overview. Export and
  dashboard need the same packs on both devices (the curriculum hash), which matches how a class works.
- 2026-12-05 — Phase W1 (planner): a task step asks two problems by default (`problems`, 1–3). With
  one, the world mode of the simulator reached 0.80 of the feed's learning per minute (walking and
  talking cost time); with two it reaches 0.87–0.89. Spec: quests.md section 4.
- 2026-12-05 — Phase W1 (planner): a situation's attempt is recorded under the generator and level the
  scheduler chose, not under the situation; situation `b` is in logits relative to the skill, like a
  generator's. Activities (order, match) are not graded and record nothing.
- 2026-12-05 — Phase W1 (planner): the world is drawn on a Canvas 2D from `--world-*` colour tokens
  (30 per theme, light and dark); people are drawn from their avatar layers. No art set yet: the look
  waits for gate GW. The class-goal picture travels in the quest code (4 bits) but is shown only with
  the W2 dashboard work; the animated walking sprite moves to W2 as well.
- 2026-12-05 — Phase W1 (planner): the world simulator measures learning as the growth of the stored
  true abilities, not θ after forgetting, because forgetting in the student model starts with a skill's
  first practice and would count touching more skills as a loss.
- 2026-12-05 — Phase 9 (planner): 21 new topics, 73 skills (Form und Raum; Grössen, Funktionen,
  Daten und Zufall). Their LP21 codes are given at competence level only (`MA.2.A.1`), without the step
  letters, because the steps could not be checked line by line offline. Several skill years were
  moved so no prerequisite is taught later (length units 3.7, mass units 3.8, value tables 7.6,
  reading graphs 7.8, the mean 6.2). Rechenblatt v2 draws a line `y = term in x` as a graph and puts a
  slider under a line that only stores a number. There is no separate function syntax (`f(x) = …`):
  `y` is the one name every year 7–9 book uses.
- 2026-12-05 — Phase 9 (planner): new answer kinds. `point`: a pair (3|5); the separator is `|` or
  `;`, never a comma, because the comma is the decimal comma in fr/it. `compound`: 2–3 numbers with
  units, such as 3 m 45 cm or 2 h 15 min. Number and fraction boxes may carry a unit (`unit`, before
  the box for money: "Fr. □"). The unit is on the input spec, not on the answer, so it is localised in
  `render` and the check stays as it was.
- 2026-12-05 — Phase 9 (planner): money is written "Fr. 3.50" with the amount in the locale's number
  notation ("Fr. 3,50" in fr-CH and it-CH), because students type the answer with that keypad. Romansh
  follows its `NOTATION` (decimal point), to be confirmed by the native reviewer (G4).
- 2026-12-05 — Phase 9 (planner): the pack script no longer carries the message catalogs. With 21
  more topics the math pack file grew past its 12 MB limit and the script to 5.7 MB (over its 4 MB
  limit, about 1 s to load in QuickJS on a desktop). Four fifths of the script were messages, which the
  file also holds as data. `omp pack build` now empties the pack's `messages*.ts` modules in the
  bundle, and the host passes each locale's catalog into the sandbox before its first request. The
  script is 1.9 MB and the file 10.6 MB. The limits stay as they are.
- 2026-12-06 — Phase 10 (planner): the shell starts from pack outlines. A pack exports an outline
  (metadata, curriculum, and per generator its skills and levels) beside the full pack; the start
  screen builds the curriculum from outlines, and the generators, lessons and messages load with the
  practice screens (preloaded when idle). The UI catalogs load one language at a time. JavaScript
  before the start screen fell from 1.8 MB to 285 KB gzipped; the start screen shows in 0.8 s at 6×
  CPU throttling. The math pack's outline of its generators is generated (`pnpm outline`) and checked
  by a test, so it cannot drift from the pack.
- 2026-12-06 — Phase 10 (planner): the backup is a JSON file the user saves and opens (no cloud).
  Restoring merges into the device's data; the reminder comes 14 days after the first data and then at
  most monthly. Read-aloud uses device voices only (`localService`), because network voices would send
  the text to a server.
- 2026-12-06 — Phase 10 (planner): the accessibility audit runs in e2e with axe-core (MPL-2.0, allowed
  as a dev tool by the license gate) on WCAG 2.2 A and AA, light and dark, three viewports, and fails
  on any violation. `--color-text-subtle` must now reach 4.5:1 like other text (it was 3:1), because
  the app uses it for small labels; the light value went from #6e7280 to #636774.
- 2026-12-06 — Phase 11 (planner): one internal year scale, 10–13 for the Gymnasium and 14–15 for the
  two semesters of a first university year, instead of a profile per canton. Labels: "10. Schuljahr"
  (de-CH, because Gymnasium years are counted differently by canton), "1re gymnase" (fr-CH),
  "1ª liceo" (it-CH), "Uni, 1. Semester". Mathematics runs to year 15; the languages, Latin, music,
  visual arts and sport to 13; the other subjects stay in compulsory school until Physik, Chemie and
  Biologie arrive (phase 12). To be checked by a Gymnasium teacher.
- 2026-12-06 — Phase 11 (planner): computer algebra is own code in `core`, not cortex-js Compute
  Engine (MIT, 30 MB unpacked). Packs may only use `core` inside the QuickJS sandbox, the shell has a
  300 KB budget, and the checks needed (derivatives, antiderivatives checked by differentiation,
  numeric equivalence of terms with functions) are small and must be deterministic.

- 2026-12-06 — Phase 11 (planner): the Gymnasium is a second pack, `math-ch-sek2`, that requires
  `math-ch` and reuses its areas; skill indices start at 1001. The math pack file was at 10.6 of 12 MB.
  The app loads both packs; the simulator plans over both.
- 2026-12-06 — Phase 11 (planner): until there is an answer for a set, an interval or an ordered pair,
  two solutions are asked as one named solution ("the larger") or as a choice of solution sets.
  Inequalities are asked as a choice of sets written as inequalities. Each topic's theory note lists
  these fallbacks in a "Build" note in section 10.
- 2026-12-06 — Phase 11 (planner): number answers may carry a tolerance, for results computed with a
  calculator. The numeric check of terms tries points far from 0 when the near ones leave fewer than
  six (ln(x − 7)). `fromNumber` reads a float as its shortest decimal (4492.93), so rounded values from
  generators stay readable.
- 2026-12-06 — Phase 11 (planner): Romansh addresses the student with the singular imperative
  ("Schlia", not the plural "Schliai"), as in most of the math pack; 13 places changed.

- 2026-12-06 — Phase 11 (planner): with the Gymnasium skills in the graph, the simulator failed runs
  of three failures (7 %) and calibration. Cause: calibration chose items by the predicted success
  including the guessing floor, so a two-option item of year 10 (p ≥ 0.5 for everyone) looked "just
  right" for a year-5 student, and a lucky guess lifted all its prerequisites. Calibration now chooses
  by the chance of knowing (floor removed); the G update discounts choice answers by σ / p; G moves at
  two fifths of a step instead of a fifth (calibration within ±0.5 year after 60 items rose from
  about 85 % to 85–90 % across seeds); the calibration target uses 500 students instead of 200 for a
  steadier measurement.
- 2026-12-06 — Phase 11 (planner): indefinite integrals are expression answers with
  `antiderivative: 'x'`: the input passes when its derivative equals that of the expected term, so any
  constant (or none) is accepted and the student need not write "+ C". Writing "+ C" is taught in the
  lessons, not enforced. Limits need no symbolic limit engine: every limit item is built from its
  answer (factor and cancel, leading coefficients), and ±∞ is offered only as a choice.
- 2026-12-06 — Phase 11 (planner): the world learning target (world ÷ feed ≥ 0.80) measured 0.80
  without and 0.73 with the calculus skills on the default seed, although its measure only counts the
  same skills either way: the 40 simulated students were too few, and a different random path moved it
  by 0.07. It now uses 160 students (0.80, 0.87 and 0.80 on three seeds; about 30 s more per run).
- 2026-12-06 — Phase 11 (planner): vectors and points in space are compound answers with
  `layout: 'vector'` (boxes in a column between brackets, with a minus key) rather than a new answer
  kind: the check, bugs and storage stay those of compounds. Number boxes get `keypad:
  'signedDecimal'`, and `problemOf` widens every keypad to the keys its answer needs (`inputFor`):
  the new validator check found decimal answers in math-ch (cylinder, Pythagoras, area and volume
  units) and in sek2 that the keypad could not enter, and negative parts in compound answers
  without a minus key. Widening in one place fixes all of them and every future generator.
- 2026-12-06 — Phase 11 (planner): the goals target (feasible goals met ≥ 85 %) sat on its threshold:
  84 % over 4 × 480 students with or without the new topics, so 10 of 12 on the default seed failed it.
  A goal skill that is not secure now counts at least 45 items instead of 30 (`GOAL_LEARN_ITEMS`), so
  pacing starts earlier: 90 % over the same students.
- 2026-12-06 — User: focus moves to NMG, starting with year 1 (playful, with flashcards), and to the
  village as the prototype where the game mechanics are defined (a 3D game may follow much later).
  Decisions (user, 2026-12-06):
  - NMG is built first as feed learning on its own ("TikTok learning"), designed so that the same
    content later becomes quests, items and collection entries in the village.
  - The village grows into districts by theme (farm and fields, market, school, forest and pond,
    workshop …); every topic of every subject gets a place there, and what you learn fits the place
    (on the carrot field you do something with carrots). Brighter, more colourful colours.
  - Collecting is a thought-through system like a production tree (Factorio as the image, without
    grinding across school years): things from quests are made into other things, plus a collection
    book (the NMG cards), decorating one's own house, and stickers. Social: villagers with names and
    wishes, and class goals shared locally on one device (quest codes; no internet, no accounts).
  - Read-aloud stays a button, now on every screen (no automatic voice-over, device voices).
  - Pictures: Noto Emoji SVGs (Apache 2.0) as placeholders, replaced later by generated SVGs.
- 2026-12-06 — CI: every GitHub run since phase 10 failed at install: pnpm 12 stops a frozen install
  when a dependency's build script is neither allowed nor denied (core-js). Denied in
  `pnpm-workspace.yaml` (`allowBuilds`).
  Later the same day: the CI job got 45 minutes (validation, simulator and e2e take about 17) and
  installs poppler-utils, because the exam e2e tests read the PDF with `pdftotext`. CI is green.
- 2026-12-06 — The skill map is called "Lernlandkarte" in German; "Lernkarten" now means the decks of
  cards, as the user calls them.
- 2026-12-06 — User: the village world is a prototype for local use only. The published site (Pages
  build, `VITE_PUBLIC_SITE=1`) leaves out the world screen, the quest codes and quest-code joining
  (`apps/app/src/prototypes.ts`, `__PROTOTYPES__`); local builds, the dev server and CI keep them.
- 2026-12-06 — User: the autopilot (endless session, the engine chooses and shows theory when a skill
  is new) is the main way to learn. A subject's session stays inside that subject's skills; the home
  page has "Alles gemischt lernen" across all subjects (`#/learn/all`). The 10-problem round and the
  15-minute session stay beside it, and a "?" disclosure explains every mode. `#/learn/<subject>`
  without a mode is now endless.
- 2026-12-06 — User: next focus is Dutch for German speakers, for the user personally (not LP21): levels
  A1–B1 instead of school years; typing plus choices plus building sentences from word tiles
  (Duolingo-like); Dutch words spoken automatically when new (device voice), with a replay button,
  only in this pack; Netherlands Dutch only. The pack's instructions are in German only (a deliberate
  exception to the five-locale rule for this learner-specific pack).
- 2026-12-07 — User: a subject with its own levels (CEFR, Dutch) always ignores the profile's
  school year. The engine treats its areas as free (`EngineContext.freeAreas`): wide prior, no
  "later", no brake on skills above the year; they do not count in the year's progress. The
  overview shows all its topics with A1/A2/B1 and no year filter.
- 2026-12-10 — User: the village world is switched off everywhere for now, also locally; the code
  stays. It is built only with `VITE_PROTOTYPES=1` (docs/architecture/app.md "Prototypes").
- 2026-12-10 — User: the first "Lernen" of a subject asks before it tests: "Ich fange bei null an"
  starts at the first skills with their lessons, "Ich kann schon etwas" runs the level check. A
  stopped check never marks skills as known from a guess; free areas then start from zero.
- 2026-12-10 — User: words should come back like a spaced-repetition app (missed words soon, known
  words less and less), with a precise state per word on the device, and it must not be the only
  mode. Codebase review and research done; the user asked for a report and a plan first, not fixes.
  The plan is phase 18 and comes before phases 16 and 17.
- 2026-12-10 — Phase 18 C, words: the engine names the card (`Choice.fact`, `words.ts`) and keeps the
  relearning queue in the session; the app only finds an instance for it. Not done yet and left open
  in the plan: cards stored per skill and card (they stay keyed `skill|fact`, which already gives a
  precise state per word in the backup), authored order of new words and keeping two words of one
  tight set apart. The new-word budget is 10 per quarter of an hour, the first at once, and at most
  three introductions in a row (seventeen in a row came up in the browser without that limit). Three
  missed cards still offer the lesson but no longer park their skill. The scheduler's fallback with no slot candidate now stays on
  the learning path, easiest first, instead of drawing a random skill (it gave a Dutch beginner B1
  items). The world simulator targets are informational while the village is off.
- 2026-12-10 — `scheduler.ts` (999 lines) became `scheduler/` with `nextItem` as an ordered list of
  rules over one context computed per item; checked identical to the old code on 7200 seeded choices
  and session steps. The per-skill numbers (θ, easiest and hardest level) are still computed inside
  the candidate functions: no measured cost, so no cache yet.
- 2026-12-10 — User: theory for something new must work for mathematics as well as languages, and may
  take after Brilliant: try first, then the explanation that builds on the attempt, then a guided
  item (phase 18 B).
- 2026-12-10 — Phase 18 B: no `SkillState.introduced`. "Not practised in the feed yet" already says a
  skill is new, and a lesson left without answering simply comes again. The short lesson is the
  lesson's first explanation and its hand-over with "Überspringen", not a separate summary card;
  "Kenne ich schon" as a test-out is part A. A guided item counts as help (its first hint, or else
  its first step, is open), which is what it is. Goals met by the due day dropped from 100 % to 87.5 %
  in the simulator (target 85 %), because new skills now start at their easiest level.
- 2026-12-10 — Phase 18 A, check before building on the prior: only prerequisites known from the
  prior alone are checked, not those the level check bounded from below (a harder skill answered
  right is evidence already); checking those too cost 30 points of the success target. A check is
  recorded like a level-check answer (no practice, no twin, no lesson before it) and the simulator
  does not count it as a feed item, as it does not count calibration items. The simulator now
  answers a guided item with its first hint, as the app records it.
- 2026-12-10 — Phase 18 A, placement in the feed: `AreaState.spread`; while it is at least 0.45 years
  a probe check every third item at the level of G (P = 0.5), and checks move G by a Glicko step.
  Only checks narrow the spread: practice tells about the practice, and letting it count shrank the
  spread before any probe came. Tried first and dropped: a "surprise" average of s − P_G that sped G
  up (normal learning surprises upward too, so it cost the efficiency and the ±0.5-year targets), and
  asking Confidence and Mix items on never-practised skills as checks (the probes made it
  unnecessary, and it cost two points of the ±0.5-year target). The first placement stays a separate
  mode (`CalibrationFlow`): the feed continues it rather than replacing it.
- 2026-12-10 — Phase 18 A: G's Elo step predicts with slip. Without it every careless error pulled G
  down (bias −0.14 years after 60 items, now −0.02); the ±0.5-year target had no margin left.
- 2026-12-10 — Phase 18 A: no fluency times by age for profiles without a school year. The app stores
  no age (privacy: nothing beyond what learning needs), so such profiles keep the adult times; a child
  without a school year is rare (the school year is asked first).
- 2026-12-10 — Phase 18 A, test-out: two checks at the top level; both right raise θ to the level
  check's "known" bound (P(top) 0.8), so the skill counts as secure without being practised.
  Not mastered: it gets no review ladder until practised, as a skill inferred by the level check.
- 2026-12-10 — Phase 18 C, the rest: cards stay keyed `skill|fact` in `LearnerState.facts` instead of
  a record per skill and card: the key already gives a precise state per word, it is in the backup
  with `gen` and `day` (tested), and a new shape would bring a migration but nothing for learners.
  New cards come in the author's order through `GeneratorDef.factOrder(level)` (outline:
  `levels[].facts`), not through deck order: most Dutch word skills have no deck, and the vocabulary
  levels already put common and look-alike words first. Tight sets are `GeneratorDef.factSet(fact)`
  (outline: `sets`), not `DeckCard.set`, for the same reason; Dutch colours are the first set. A
  backlog counts across the session's skills: more due cards than a quarter hour's budget (10) and
  the most forgotten due card comes instead of a new one (within one skill due-first already held;
  the simulator showed 189 new cards under a backlog across two lists without the rule). Mastery of
  a fact skill counts all its listed cards (decks and `factOrder`), not decks only: without that a
  Dutch word list without a deck counted as mastered after a handful of answers (11 such days in the
  simulator with 18 % of the cards stable).
- 2026-12-10 — Phase 18 D: the engine does not know the subject registry, so the caller of
  `curriculumFromOutlines` says which subjects have their own levels (`FreeSubject`); the app passes
  `SubjectDef.levels`. `EngineContext.free` and `freeAreas` are gone; `expectedYear` and `isExpected`
  are the rule. Two behaviour changes, both on purpose: a Dutch topic no longer offers exam dates by
  the school year in the goal panel, and its uses are no longer filtered by the school year (the app
  copies had forgotten Dutch). Simulator values unchanged.
- 2026-12-10 — Phase 18 E, one practice loop: `learning/feed.ts` (`ProblemSource`, `serveProblem`)
  and the engine's `answerItem` and `scriptedChoice`. A playlist item is now an honest choice
  (reason `script`, the model's predicted success instead of a made-up 0.7), so the session's
  steering reads real numbers; that is the only behaviour change, playlists only. Not done:
  `Choice.origin` as a union and one twin queue. `session.twins`, `session.carried` and the stored
  `learner.twins` stay apart, because merging them changes the stored learner state (a migration)
  and every rhythm rule while nothing for learners changes; `reason` plus `slot` already say where an
  item came from. The world screen keeps its own settle step while the village is off.
- 2026-12-10 — Phase 18 E, subjects: `SubjectDef.tools` (`rechenblatt`, `uses`) instead of comparing
  ids; the page of uses stays a declared tool rather than "the subject has uses", because its texts
  speak of maths (Dutch has uses cards on its topic pages). Each subject gets its own home ring from
  its own skills (`subjectProgress`; the old maths ring mixed in NMG). "Find my level again" leads to
  learning across all subjects, since it forgets every area. Teacher mode names its one subject in
  `MAIN_SUBJECT`. Built-in pack ids in the packs screen follow with the registries (next item).
- 2026-12-10 — Phase 18 E, routes and loading: the `Route` union stays written out (it documents
  each screen); the table is typed against it and a test round-trips an example of every entry, so the
  one cast in the generic parser is covered. Lists follow the database through Dexie's `liveQuery`
  (no new dependency); an editor's record and a running playlist load once (`useQuery`).
- 2026-12-10 — Phase 18 E, pack tooling: `Issue` gets `kind` (`content` or `coverage`) rather than a
  code per message; the only reader that sorts issues is the world check, and two kinds say what it
  needs. `omp pack build` now also runs the built file in the sandbox, as MCP `build_pack` did. The
  validator checks area and topic ids too, and a pack id is limited to 40 characters there as well.
- 2026-12-10 — Phase 18 E, QR codes: one schema per code kind from symmetric fields; the codes
  stay byte for byte as they were (2000 random teacher codes and exports compared with the old
  encoder before the switch). The codec, dashboard and skip rules stay in the engine package for now:
  a `codes` package would move files without deleting a branch.
- 2026-12-10 — Phase 18 E, folders: `scenes/` (types, one check, one describer, words per locale)
  and `validate/` (a context and one file per content type). Both were checked byte for byte against
  the old code (9997 scenes in five locales; validator reports of all packs and of the unit tests).
  The era exports `SceneV3`, `SCENE_TYPES_V3`, `checkSceneV3` and `SceneChecks` are gone (nothing
  used them). French keeps two tone word lists, because dots and chance devices use different
  words for the same pattern. An unknown scene type still passes silently, as before.
- 2026-12-22 — The Dutch voice is "Ronnie" (user, from seven samples), instead of "Pim" of the entry below;
  also CC0, with the same base voice. Compressed as Ogg Opus instead of MP3 (user: "compress a bit"): smaller
  and clearer; `opus-decoder` (MIT) for Safari before 18.4, own container reader because the usual one is LGPL.
- 2026-12-22 — Own Dutch voice, independent of the device (user: "an independent Dutch voice without device
  languages"). Recorded phrases instead of a speech engine in the app: the engine would need a 63 MB model,
  about 10 MB of runtime and a GPL phonemizer. Piper (GPL) runs only on the developer's machine; the voice
  "Pim" and its base voice are CC0, so the recordings may be published. They are fetched from the app's own
  address when Dutch is first opened and then kept (user's choice), an exception to "no requests at runtime".
- 2026-12-14 — Writing follows recognising card by card (`SkillDef.follows`): a Dutch typing skill
  opens with the first known picture card, not with the whole deck secure, and asks a word only once
  its card is known (user: "es soll mich auch Wörter schreiben lassen"). Feedback in a language pack
  gets a target-language speaker; recorded or bundled offline audio stays open (TODO.md).
- 2026-12-11 — Cleanup over the whole codebase (four reviewers, behaviour-preserving fixes).
  French typography (NNBSP before ? ! ; and inside « », NBSP before :) is applied once by the
  toolkit and `localized()` and checked by the validator, instead of by hand in every message. A
  use-card line's unit is a core `UnitId`; signs core has no unit for (%, °C, °, Ω …) go in an
  optional `suffix`. Left for later, because they change behaviour or need a design decision:
  gaps as a core node, an instance per requested fact, presentation choices (voice, multiple
  choice) in the engine, hand-written LaTeX in about 60 topics, loading only the active profile.
- 2026-12-10 — Phase 18 E, packs 7 finished: the packs' `lib.ts` no longer re-exports SDK helpers.
  `fractionValue`, `NBSP` and `NNBSP` moved to the SDK, `fracExpr` became `E.frac(n, d)` (core's
  `frac` takes numbers) and `reducedExpr` became `E.fractionExpr(rat(n, d))`. `lib.ts` keeps only
  each pack's `common.*` messages (they differ between the packs, so they stay pack content) and
  math-ch's `fractionResult`. Amounts in messages come from `t.money`; fixed amounts in lesson and
  use texts are placeholders named by their rappen (`{fr1735}`, `moneyArgs`).
- 2026-12-10 — Phase 18 E, core notation: core's `Expr` has roots, logs to a base, f(x) with primes,
  degrees, integrals, limits, the evaluation bracket, sets, relations and Greek letters, spoken in five
  locales; `E.sum`, `E.term` and one dense polynomial module `UP` (lowest power first). 17 topics moved
  off their own `M = { tex, sp }` renderers (instance data, answers and bugs unchanged). Speech
  improves throughout ("f von x" instead of "f Klammer auf x Klammer zu"); roots keep their article in
  every locale ("die Wurzel aus 59", as the topics' own messages said it). geo-trig-general still
  borrows the old renderer from geo-trig-right. Money and units from core (`t.money`, `t.unit`), with
  one Swiss form per locale: en writes "CHF 3.50", fr/it "Fr. 3,50", rm "Fr." (G4 to confirm).
  Test time limits raised (pack validation 180 s, world simulation 60 s): the dev machine is often
  under load from other work.
- 2026-12-10 — Phase 18 E, pack assembly: `packFromTopics(frame, contents, ...common)` in the SDK
  replaces the four copies of the `definePack({ … CONTENT.flatMap(…) })` block. The maths packs no
  longer drop a topic's deck. The `lib.ts` re-exports wait until the parallel core and quantity work is
  merged, because they touch the same import lines.
- 2026-12-10 — Phase 18 E, host code: `packFromFile`, `pregenerate`, `pregenRuntime` and
  `checkPackFile` moved to pack-host (`@openmathesis/pack-host/file`, without QuickJS, so the app's
  eager imports stay light); pack-sdk keeps the format, `packFileOf` and the guest side. Themes are
  `@openmathesis/pack-sdk/theme`. `GeneratorDef.seeded` is gone: hosts build a `HostedGenerator`, and
  `drawData` is the one place that tells the two apart (`generateInstance` and the validator). Not done
  from the review: one method table for the remote calls; the switches over the methods are left as
  they are.
- 2026-12-10 — Phase 18 E, answer text: one `answerRich`/`valueRich` in pack-sdk for the exam key,
  the review sheets and `omp sample` (they disagreed: the sheets dropped money's places, a choice read
  "option 2" in one and "B: …" in the other). A number that does not terminate is written as a
  fraction everywhere.
- 2026-12-10 — Phase 18 E, file size: the 16 multi-generator files over 1000 lines in the maths packs
  are one file per generator, helpers shared in a topic in `common.ts`, `generators.ts` as the list.
  Left over 1000: `eq-systems/generator.ts` (1025) and `eq-inequalities/linear.ts` (1018), one
  generator each; curriculum and message tables are data, not generator code.
- 2026-12-10 — Phase 18 E, pack files: `packFileOf` and `packFromFile` copy a pack's plain fields by
  spread instead of field by field, with a round-trip test, so a new `PackDef` field cannot be lost on
  import. `packFromFile` no longer falls back to de-CH: the file has every locale. `AnyGenerator` is
  `GeneratorDef<any, LevelDef>`, and the nine `as readonly LevelDef[]` casts are gone (the world's
  situation keeps its own).
- 2026-12-10 — Phase 18 E, widgets: the boxes of an answer come from one `boxesOf` for keys and pen;
  `KIND_GROUP` sorts every answer kind into boxes or taps, so a new kind fails to compile until it is
  placed (before, the pen offered itself for any unnamed kind and the box area stayed empty). The pen
  reads a decimal comma by `NOTATION[locale].decimal`. Allowed characters stay per answer, not per box:
  per box would change what a denominator box accepts.
- 2026-12-10 — Phase 18 E, sampling: `defineGenerator` takes `candidate`, `check` and `fallback`
  and writes `generate`; the validator checks every fallback. 54 generators moved by a codemod (all
  that had the loop in its plain form); every built-in instance stayed the same (13120 compared). The
  check found 17 fallbacks in six maths generators that broke their level's rules; they now have a
  checked problem per stage. The remaining hand-written loops (inline draws, or a fresh unchecked
  draw as fallback) move as their files are next touched.
- 2026-12-10 — Maths pack: `dec.place-value` had no prerequisite and counted as ready for a beginner of
  year 1; it now builds on `num.place1000`.
- 2026-12-10 — Phase 18 E, Dutch: `packs/nl-de/src/dutch.ts` holds the basics every topic copied
  (`NL`, articles, `Word`, `markDutch`, `capital`, `asSentence`, `text`, `shortVowel` with its vowel
  pairs and exceptions as data); `VocabConfig` and `PhraseConfig` take the slips and hooks the A2
  and B1 topics had in their own copies. Food, town, travel, work, health and body run entirely on
  the builder, feelings for cards and phrases; house, family and greetings keep their stage-based
  word items. All ids, levels, fact keys, card ids and message keys are unchanged; 10 seeds per
  level of every generator compared before and after. Two intended changes: the translate items of
  food, town, travel, work and health and health's article item now list their words as
  `factOrder` (the 18 C rule: without the list a word skill counts as mastered after a handful of
  answers), and health's typed words name the right article on an article near miss, as media,
  work and society already did. Typed bugs are deduplicated as the checker compares (accents
  ignored), not with `distinctBugs`, which would keep unreachable accent-only variants.
- 2026-12-22 — Structural review of the whole codebase (user's request), without changing what students
  see. Decisions: `Attempt.evidence` is the one field that says how an answer counts, `ChoiceReason` the
  one that says why it was served. Database records are not app state (`records.ts`, `useRecords`). The
  flow of a session and of a problem are pure modules, components only show them. Known effect: the
  simulated village teaches 0.70 as fast as the feed instead of 0.80, because its earlier figure rested
  on a lost `twin` flag (the same twins came back). The village stays as it is while it is off (user).

## 18. Sources

Learning science
- Wilson et al. 2019, 85 % rule: https://pmc.ncbi.nlm.nih.gov/articles/PMC6831579
- Math Garden (Brinkhuis et al. 2018): https://files.eric.ed.gov/fulltext/EJ1187391.pdf
- Jansen et al. 2013, success rate and math anxiety: https://dare.uva.nl/id/789fc422-4935-49ca-bcba-803239522951
- Pelánek 2016, Elo in adaptive education: https://www.fi.muni.cz/~xpelanek/publications/CAE-elo.pdf
- Papoušek & Pelánek, target difficulty: https://www.fi.muni.cz/~xpelanek/publications/its-target-difficulty.pdf
- Rohrer et al., interleaved mathematics practice: https://ies.ed.gov/ncee/wwc/Study/88770
- Barbieri et al. 2023, worked examples meta-analysis: https://link.springer.com/article/10.1007/s10648-023-09745-1
- An et al. 2026, hint button behavior: https://www.cs.cmu.edu/afs/cs.cmu.edu/Web/People/bmclaren/pubs/AnEtAl-RevisitingTheHintButton-LAK2026.pdf
- Pashler et al. 2008, learning styles: https://pubmed.ncbi.nlm.nih.gov/26162104/
- Deci, Koestner & Ryan 1999, rewards: https://pubmed.ncbi.nlm.nih.gov/10589297/
- Sailer & Homner 2020, gamification: https://link.springer.com/article/10.1007/s10648-019-09498-w
- ALEKS knowledge checks: https://www.mheducation.com/prek-12/support/knowledge/aleks-adventure-knowledge-checks.html
- ICO Children's Code: https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/childrens-information/childrens-code-guidance-and-resources/age-appropriate-design-a-code-of-practice-for-online-services/
- 5Rights, Disrupted Childhood: https://5rightsfoundation.com/uploads/Disrupted-Childhood-2023-v2.pdf

Switzerland
- Lehrplan 21 Mathematik: https://v-fe.lehrplan.ch/index.php?code=b|5|0
- Klett, Einmaleins and written methods: https://downloads.klett.ch/uploads/images/textbooks/Dateien/Schweizer-Zahlenbuch-1-4_Einmaleins_Handreichung.pdf
- LMVZ Mathematik Sekundarstufe I index: https://003.lmvz.ch/lehrmittelsites/mathe_sek/data/mathsek1_docs/index_begleitheft/Mathematik_Sekundarstufe_Index_Begleithefte_1-2_neu.pdf
- Graubünden subject names incl. Romansh: https://www.gr.ch/DE/institutionen/verwaltung/ekud/avs/Volksschule/Lehrplan21_Faecherbezeichnungen_Abkuerzungen_23112017_rm.pdf
- Piano di studio Ticino: https://pianodistudio.edu.ti.ch/wp-content/uploads/2024/02/Brochure_PdS_WEB_2.pdf
- Zürich guide to privacy-compliant apps: https://docs.datenschutz.ch/u/d/publikationen/leitfaeden/leitfaden_entwicklung_datenschutzkonformer_apps.pdf

Technology
- Tauri 2: https://v2.tauri.app/ · Capacitor: https://capacitorjs.com/docs
- WebKit storage policy: https://webkit.org/blog/14403/updates-to-storage-policy/
- MathLive: https://mathlive.io/mathfield/changelog/ · Compute Engine: https://github.com/cortex-js/compute-engine
- typst.ts: https://github.com/myriad-dreamin/typst.ts
- barcode-detector polyfill: https://github.com/Sec-ant/barcode-detector
- quickjs-emscripten: https://github.com/justjake/quickjs-emscripten
- App Store guideline 2.5.2: https://developer.apple.com/app-store/review/guidelines/#2.5.2
- MCP specification and TypeScript SDK: https://modelcontextprotocol.io/ · https://ts.sdk.modelcontextprotocol.io/v2/
- ts-fsrs: https://github.com/open-spaced-repetition/ts-fsrs
- Piper voices: https://huggingface.co/rhasspy/piper-voices
- MathWriting dataset (non-commercial): https://arxiv.org/abs/2404.10690
