# Progress log

One entry per working session, newest first. Each entry says what was done, what is verified, and what
is open. Keep entries short; details belong in the documents they point to.

## 2026-12-22 — Structural review of the whole codebase

**Done** (no change for students except two fixes)
- Scenes: one file per kind. Simulator: experiments side by side in worker threads.
- Engine: one evidence field per attempt; `recordAttempt` in named steps (`record.ts`).
- App: the flow of a session and of a problem in pure, tested modules (`learning/session.ts`,
  `learning/problem.ts`); database records apart from the store (`data/records.ts`); the sheet editor's
  lines in `useLineEditor.ts`.
- Widgets: typed and written answers share one layout (`BoxLayout.tsx`). Fixed by it: with the pen, the
  components of a column vector stood in a row.
- Practice: the words on "How?" and "Skip" were cut off on tablets and computers in all five languages;
  they have room now, and show icons only on narrow screens.
- Tools: `omp` has one file per command and its help lists all of them; the MCP server is split into
  groups; the theme check has one function per part of a theme.
- Unused examples and helpers removed.

**Verified**: scene hashes, simulator output, CLI output, MCP answers and 4070 damaged themes compared
before and after; all checks of `pnpm run ci`.

**Open**: the village teaches 0.70 as fast as the feed in the simulator, planned 0.80 (TODO.md).

## 2026-12-22 — The Dutch voice is now Ronnie

**Done**: seven voices compared on the same lines; the user chose "Ronnie" (nl_NL, CC0). All 12 115 clips
recorded again with `tools/voice` and compressed as Ogg Opus (27 MB instead of 50 MB, clearer s and g);
browsers without that format use a decoder in the app (`platform/oggOpus.ts`). The app removes the old files from a device when it fetches the new.

**Verified**: clip lengths, coverage of the texts, license gate, Dutch e2e on three viewports.

**Open**: as below, nobody has listened to all recordings; real iPads and phones (TODO.md).

## 2026-12-22 — A Dutch voice of our own

**Done**
- The Dutch pack brings its recordings (`packs/nl-de/voice/nl-NL`: 12 115 clips, 4.7 hours, 50 MB, voice
  "Pim", CC0), made by the new `tools/voice`. Dutch is heard on any device, also without a system voice.
- The app plays recordings first and uses the device voice for the rest (`platform/recordings.ts`,
  `SpeechPort.canSay`). They are fetched from the app's own address when Dutch is first opened, then kept
  for offline use; the privacy statement says so in five languages.
- `answerWords` moved to the pack SDK (app and tool share it). The license gate checks recorded voices.

**Verified**: unit tests (lookup, fallback, failed download, stop), coverage of the pack's texts, e2e on
three viewports with no voice on the device: a sound is played after an answer, every file is kept, and
opening maths stores nothing. License of the voice and its base voice at the source.

**Open**: nobody has listened to the recordings yet; real iPads and phones (TODO.md).

## 2026-12-14 — Hearing Dutch after every answer; writing soon after a card is known

**Done**
- Feedback in a language pack has a Dutch-only speaker ("Aussprache anhören"): the right answer
  with the prompt's gap filled («de school»), or the prompt's words; without a voice the words are
  shown as text. A note above the prompt says when the device has no voice for the language.
- Writing follows recognising (`SkillDef.follows`, engine `follows.ts`): a Dutch typing skill opens
  once one picture card of its deck is known, and a word is asked to be written only once its card
  is known. The twelve Dutch typing skills follow their decks; four writing generators got a word
  order (`factOrder`). Validator rule for `follows`.
- Tests: engine `follows.test.ts`, validator, `answerWords` with gaps. New simulator target
  `followsExperiment` (0 words written before their card; writing starts before the deck is mastered
  for 100 %).

**Verified**: lint, typecheck, unit tests, `omp validate packs/nl-de` (0 errors), `pnpm sim` (all
targets), e2e; in the browser a Dutch session from zero shows the voice note and «de kat» after a
right de/het answer (no voice in the built-in browser, so the text form).

**Open**: whether the user's device has an offline Dutch voice; a bundled offline voice for the
pack is a license and size decision (TODO.md).

## 2026-12-11 — Codebase cleanup (/simplify over the whole codebase)

**Done**
- Four reviewers (reuse, simplification, efficiency, altitude); behaviour-preserving fixes in four
  parallel branches, merged one by one.
- Engine: a per-pick table of θ, pTop and predictions; due facts found in one pass;
  `isPracticable` used everywhere; `MS_PER_DAY` and session defaults defined once; the package
  entry trimmed to what other packages import. `summarizeProgress` about 2.5× faster.
- Tooling: the validator skips repeated data (nl-de at 500 seeds 33 → 15 s); `omp validate` and
  `omp outline` take several packs; French spacing applied once by the toolkit and `localized()`,
  checked by the validator; base64 and UTF-8 once in core; money symbols in scenes from core;
  dead exports gone.
- App: `BackButton` for 33 back arrows; WorldScreen split (1229 → 663 lines) with money from core;
  Dexie versions list only what they add; packs screen lists every built-in pack; Dutch icon
  "Nl"; App chunk loads without waiting for pack files. Ink keeps classifications between
  readings of a box (about half the classifier calls).
- Packs: `E.num` aliases gone, `E.frac`/`E.pow` with numbers (233 files); core and SDK helpers
  instead of copies (`rotate`, `roundTo`, `numberValue`, gcd); unit and money boxes through the
  SDK; 59 more generators on the sampled `defineGenerator` (checked fixed fallbacks); use-card
  units are core unit ids, shown in the Swiss form. Money in names written as core does.

**Verified**
- Snapshots per step: instance data, answers and bug values identical; text changes only French
  spacing, money symbols, singular units for 1. Simulator numbers identical. 945 unit tests,
  validator 0 errors for all packs.

**Open**
- In TODO.md: deeper changes the review found that change behaviour or design.

## 2026-12-10 — Last renderer and hand-written amounts gone (phase 18 E, packs 1, 5, 7)

**Done**
- geo-trig-general on core notation; the old `M` renderer and 18 message keys deleted. Core reads
  indexed variables ("Beta 1", "A 1").
- About 90 message keys take amounts from `t.money`; fixed amounts in lessons and uses through
  `moneyArgs`. English writes "CHF" everywhere, speech never reads the symbol.
- `lib.ts` without SDK re-exports; `fractionValue`, `NBSP`, `NNBSP` in the SDK, `E.frac(n, d)` with
  numbers, `E.fractionExpr` for reduced fractions (350 files).

**Verified**
- Snapshots: geo-trig-general data, answers and bugs identical (text differences reviewed); amounts
  identical data; the lib move byte-identical. 925 unit tests, validator 0 errors.

## 2026-12-10 — Core notation and quantities merged (phase 18 E, packs 1, 2, 5)

**Done**
- Merged the two agent branches: money and units from core (`units.ts`, `money.ts`, `t.money`,
  `t.unit`, `moneyAnswer`, `moneyInput`, `unitInput`; 183 message keys gone) and core notation nodes
  with `UP` polynomials (17 topics on core `E.*`). Conflicts in geo-trig-right and geo-pythagoras:
  each side had removed a block the other kept; both blocks are gone.
- Roots spoken with their article again in every locale.

**Verified**
- Snapshot of both maths packs (7772 records): instance data, answers and bug values identical; text
  changes reviewed by kind. 924 unit tests, validator 0 errors for all packs, outline unchanged,
  simulator targets pass.

## 2026-12-10 — Packs assembled by the SDK (phase 18 E, packs 7, part 1)

**Done**
- `packFromTopics` and `PackFrame` in `pack-sdk/src/helpers.ts`; the four content packs use it.

**Verified**
- The files of all four packs and their read-back packs, compared key-sorted: identical. Typecheck,
  lint.

**Open**
- `lib.ts` re-exports and the fraction helpers into core (after the core expression work is merged).

## 2026-12-10 — Host code out of the pack SDK (phase 18 E, sdk 7)

**Done**
- `pack-host/src/file.ts` (`/file` subpath): `packFromFile`, `pregenerate`, `pregenRuntime`,
  `checkPackFile`. `compareVersions` in the SDK's `ids.ts`. Themes as `@openmathesis/pack-sdk/theme`.
- `HostedGenerator` and `drawData` instead of `GeneratorDef.seeded`.

**Verified**
- Typecheck, lint, 883 unit tests, build; e2e for packs and personal (themes).

## 2026-12-10 — One answer text for key, sheets and sample (phase 18 E, sdk 6)

**Done**
- `pack-sdk/src/answer-text.ts`: `answerRich(spec, input, locale)`, `valueRich(value, input, locale)`.
  Exam, review sheets and `omp sample` use them; `valueText` and the exam's copy are gone.

**Verified**
- SDK, CLI and exam tests (sort, order, money places, a non-terminating number, a choice).

## 2026-12-10 — One generator per file in the maths packs (phase 18 E, packs 6)

**Done**
- 16 files split (pct-calc, geo-trig-right, geo-perimeter-area, int-mul-div, frac-convert, root-square,
  geo-pythagoras, qty-length, frac-basics, num-numbers-20, frac-add-sub, qty-mass-capacity,
  qty-area-volume-units, geo-coordinates, pow-basics/ten into ten and sci, pow-laws/negative by concern).

**Verified**
- All instances, prompts, explanations, hints, feedback and facts of both maths packs in five locales
  (7772 records) byte-identical before and after, also after merging with the other E steps; validator,
  outline, tests; simulator: 17 targets pass.

## 2026-12-10 — Dutch topics on VocabConfig, basics in dutch.ts (phase 18 E, packs 4)

**Done**
- `packs/nl-de/src/dutch.ts`: `NL`, articles, `Word`, `markDutch`, `capital`, `capitalFirst`,
  `asSentence`, `text`, `byId`, `shortVowel` with a `VowelRule` (pairs and exceptions as data),
  `asChecked` and the text dedupers. No topic keeps a copy.
- `src/vocab.ts` extended (word slips, bare words, confusables, article and choose-card generators,
  phrase rules and hooks). Food, town, travel, work, health and body on it; feelings for cards and
  phrases; house, family and greetings use the basics. Topics: 52809 → 49429 lines.
- Outline regenerated (`factOrder` lists); `docs/architecture/dutch.md` section 8.

**Verified**
- Snapshot of every generator (10 seeds per level, problem, explain, hints, facts, check, feedback),
  decks, lessons, summaries, uses and messages: identical except the `factOrder` lists and health's
  article feedback (decision log). `omp validate packs/nl-de`: 0 errors, the same 10 warnings.

**Open**
- The rest of the 18 E line: `t.money`/`t.unit` from core, `packFromTopics`.

## 2026-12-10 — Pack files by spread, levels typed (phase 18 E, sdk 5 and 8)

**Done**
- `PackFile extends` the pack's plain data; `packFileOf`/`packFromFile` spread it. New
  `packfile.test.ts` round-trips a pack with every optional field.
- `AnyGenerator = GeneratorDef<any, LevelDef>`; the level casts are deleted.

**Verified**
- The files of all four built-in packs and their read-back packs, compared key-sorted: identical.
  SDK, CLI and host tests.

## 2026-12-10 — One set of answer boxes for keys and pen (phase 18 E 9)

**Done**
- `widgets/src/inputs/boxes.ts`: `KIND_GROUP`, `isBoxSpec`, `boxesOf`. `AnswerInput` is `TapInput` or
  `BoxInput`, each with an exhaustive switch; `PenAnswer` lost its own `fieldsFor`; `allowedChars` names
  every box kind. The pen's decimal comma comes from `NOTATION`.

**Verified**
- Widget tests (69, with a new `boxes.test.ts`), typecheck, lint; e2e in the closing run.

## 2026-12-10 — The SDK owns the sampling loop (phase 18 E 6)

**Done**
- `defineGenerator` with `candidate`, `check`, `fallback` (and `attempts`) writes `generate`;
  `SAMPLE_ATTEMPTS` = 200. The validator runs `check` on every level's fallback.
- A codemod moved the 54 generators with the plain loop. 17 wrong fallbacks in `frac.div.whole`,
  `num.place1000`, `num.order1000`, `num.sequence`, `num.operative` and `pow.sci` replaced by
  checked problems per stage.

**Verified**
- All 13120 instances of the built-in packs (8 seeds per level) identical before and after; tests;
  `omp validate` of the maths packs at 100 seeds: 0 errors, 0 warnings.

## 2026-12-10 — Scenes and the validator as folders (phase 18 E 5)

**Done**
- `pack-sdk/src/scenes/`: types, one exhaustive `checkScene`, one exhaustive `describeScene`, the
  words of each locale in its own file (`words/rm.ts` for the Romansh review at G4). The v3 files and
  their hand-over through `default:` are gone. Largest file 589 lines (was 1777).
- `pack-cli/src/validate/`: `validatePack` as orchestration over `checkCurriculum`,
  `checkGenerators`, `checkLessons`, `checkDecks`, `checkCoverage`, `checkTheoryNotes` and the
  answer checks; `INPUT_FOR_ANSWER` is gone. Largest file 405 lines (was 1519).
- Both done by subagents in their own worktrees, then taken over here.

**Verified**
- Output byte for byte as before (scenes: 9997 in five locales and both conceal modes; validator:
  the JSON reports of all packs, the world and the unit tests). Tests and `omp validate` green.

## 2026-12-10 — QR payloads from one schema per kind (phase 18 E, engine 7)

**Done**
- `codec/schema.ts`: fields that write and read (`uint`, `oneOf`, `label`, `optional`, `list`,
  `struct`, …). The six teacher code bodies and the export are schemas; the hand-written `readBody`,
  the decoder's mirrored loops and the two `quarter` helpers are gone.

**Verified**
- Before the old code was deleted: 2000 random codes of every kind and 2000 random exports encoded
  to the same text by old and new code and decoded alike. Engine and teacher tests green.

## 2026-12-10 — One switch over the answer kinds (phase 18 E, engine 8)

**Done**
- `checkAnswer` reads the input once per kind (`read`: the answer and, asked only when it is right,
  its form issue), then compares with `sameAnswer` for the right answer and for the known bugs; the
  ten copies of `sameAnswer` inside the bug matching are gone. Text keeps its own check.
- `poly.ts` split along its seams: `poly.ts` (normal form, exact value), `evaluate.ts` (equivalence,
  floating point), `form.ts` (collected, factored, one power, scientific, negative exponents).

**Verified**
- Core tests (152), all unit tests, `omp validate` of the maths and Dutch packs (0 errors).

## 2026-12-10 — One set of id rules, one pipeline for omp and MCP (phase 18 E 4)

**Done**
- pack-sdk `ids.ts`: every id and format rule; `SkillKind` and `Tier` come from its lists. The
  validator, `checkPackFile`, the theme check and the MCP schemas import it (four copies before,
  which disagreed on the pack id length and the licences).
- pack-cli `run.ts`: `runValidate` and `runBuild` for `omp` and MCP alike; MCP `validate_pack` with
  `sandbox` no longer warns about every message; the sandbox is disposed in `finally`.
- `Issue.kind`; the world check filters by it instead of a regex over the English text.

**Verified**
- Unit tests; `omp validate` on all four packs (0 errors); e2e of packs and themes, which build with
  `omp`. Full e2e after the route table: 260 passed and 5 failed at first; 4 failed because `cli.ts`
  was being edited while they ran it. On rerun all 54 tests of the three suites passed.

## 2026-12-10 — One way to load data into a screen (phase 18 E 3, part 2)

**Done**
- `data/useQuery.ts`: `useLiveQuery` (follows the database through Dexie's `liveQuery`) and
  `useQuery` (once per key). Eight hand-written loading effects with `live` flags are gone; the
  class hooks lost `reload`, the sheet list its optimistic copies, the samples screen its re-run
  on every pen stroke.

- One route table (`ROUTES`) with derived parsing, hashes and teacher routes; App's screens as one
  table behind one access gate.

**Verified**
- A test renders the hook over the real store: a saved sheet shows without a reload. Router tests
  round-trip every route of the table. Unit tests green; e2e ran green for the hook, not yet for the
  route table.

## 2026-12-10 — Registries for built-in packs and tables (phase 18 E 3, part 1)

**Done**
- `BUILT_IN_PACKS` in `content.ts`: one list for outline, metadata and the order of the generators;
  the packs screen refuses every built-in id (only `math-ch` before).
- `TABLES` in `data/db.ts`: per table whether it belongs to a profile and goes into the backup;
  `deleteProfile` goes through it. Tests check both lists.

## 2026-12-10 — Subject capabilities and a ring per subject (phase 18 E 2)

**Done**
- `SubjectDef.tools` and `hasTool` replace the `'math'` comparisons (Rechenblatt, page of uses);
  the tagline shows for every subject with content; a home ring per subject (`subjectProgress`).

**Verified**
- Unit tests, e2e on three viewports, the home page in the browser (maths 0 of 81, NMG 0 of 2).

## 2026-12-10 — One practice loop (phase 18 E 1)

**Done**
- `learning/feed.ts`: problem sources (scheduler, playlist script) and `serveProblem`, used by the
  session and the level check; `SessionScreen` lost its `script ?` branches and the made-up choice.
- Engine `answerItem` (one step for an answered item; app and simulator use it) and `scriptedChoice`.

**Verified**
- Unit tests, simulator values identical, e2e on three viewports (`fit` flaky once, passed on rerun).

**Open**
- The other E items; `Choice.origin` and one twin queue left out (decision log).

## 2026-12-10 — One rule for the school year (phase 18 D)

**Done**
- `AreaInfo.anchored`, `EngineContext.schoolYear: number | undefined`, `expectedYear` and
  `isExpected` in the engine; `free`, `freeAreas` and `areaContext` removed. The app's copies in the
  home ring, the subject overview, the topic page and the goal panel ask the engine now.

**Verified**
- Unit tests (maths anchored, Dutch free, no school year), simulator values unchanged (17 targets),
  e2e on three viewports (backup spec flaky once, passed on rerun).

**Open**
- E (structure items); the taste check "von null" (TODO.md).

## 2026-12-10 — Words: authored order, tight sets, backlog (phase 18 C, the rest)

**Done**
- New words in the author's order: `GeneratorDef.factOrder(level)` (outline `levels[].facts`); decks
  list their cards in the order of the pack file; the engine names the new card (`Choice.fact.fact`).
  The Dutch vocabulary generators and the body and colour words use it; the validator checks that the
  order names every fact a level asks.
- Tight sets (`GeneratorDef.factSet`): two Dutch colours are not asked one right after another.
- A backlog first: while more cards of the session's skills are due than a quarter hour's budget, a
  new card gives way to the most forgotten due one.
- Mastery of a word list counts all its listed cards, not only decks (most Dutch word skills have no
  deck and could count as mastered after a handful of answers).
- Backup test: each card's state with generator and day survives export and import.

**Verified**
- 17 simulator targets pass, two new (backlog 0, early list mastery 0), both shown to fail without
  their rule. Unit tests (851), `omp validate packs/nl-de`.

**Open**
- D and E; the taste check "von null" (TODO.md).

## 2026-12-10 — Learning that finds the learner (phase 18 A)

**Done**
- One check item before the feed builds on a skill known from the prior alone (ALEKS's progress check).
- One level check per subject: the subject's other areas are placed from the first (`placeLike`).
  "Ich kann schon viel" starts the check higher; two "Noch nicht gelernt" in a row offer to start
  from zero. Five locales.
- The level check goes on in the feed: each area keeps a spread; while it is wide, every third item is
  a check at the level of G, and G moves by what it tells (Glicko step). Placement grid to year 15.
- Test-out: "Kenne ich schon" on a new skill's lesson asks two items at its top level; right, the skill
  counts as known and the feed moves on.
- G's step now predicts with slip (careless errors no longer pull G down: bias −0.14 → −0.02 years).
- "From zero" is below the earliest skill an area builds on; `dec.place-value` got its missing
  prerequisite (`num.place1000`), which had sent beginners to decimals of year 5.
- Multiple choice (`asChoice`): a whole answer no longer gets a tenth as an option ("0.1" for a count).

**Verified**
- 15 simulator targets pass, three new: beginners' first 10 items from the lowest band 100 %, placed
  two years too low 95 % and too high 90 % right within 30 items. Engine tests, e2e on three
  viewports (265), `omp validate packs/math-ch`, browser check of the check intro, the zero offer and
  the test-out.

**Open**
- Fluency times by age for profiles without a school year (no age is stored; see the decision log).
- Rest of C, D and E.

## 2026-12-10 — Theory whenever something is new, problem first (phase 18 B)

**Done**
- `scheduler.ts` split into `scheduler/` with `nextItem` as an ordered list of rules (no behaviour
  change: identical on 7200 seeded choices, simulator values unchanged).
- The engine knows which skills have a lesson (`PackOutline.lessons`, `SkillInfo.lesson`) and marks
  the first item of every skill, whichever rule served it: `full` (easiest level, guided) or `short`
  for a learner already close.
- In the app, as the user asked, after Brilliant and for mathematics as for languages: try an easy
  item first (not scored), then that item step by step and the lesson, then the first item with its
  first hint or step open. Five locales.

**Verified**
- Engine tests (`lessons.test.ts`), simulator target "every first item of a skill with a lesson
  comes after it" 100 % (all others still pass), e2e from zero in maths and Dutch, browser check of
  the whole flow in maths.

**Open**
- Phase 18 A (placement), the rest of C (authored order, tight sets), D and E.

## 2026-12-10 — Words like a spaced-repetition app (phase 18 C)

**Done**
- The engine names the card to ask (`Choice.fact`, `packages/engine/src/words.ts`): due cards before
  new ones, ten new cards per quarter of an hour, at most three introductions in a row.
- A new word or card is shown before it is asked ("Neu für dich", not scored). A missed card comes
  back after about three items; a new one is asked twice before it leaves the session's queue.
- Grading by evidence: a choice counts at most as Good; only the first answer of a day moves FSRS; a
  card is collected only when typed right or chosen right on a later day.
- A deck is secure or mastered only when 90 % of its cards are stably known (stability ≥ 21 days).
- "Meine Wörter" per language subject: every word met, per topic, "im Lernen" or "sitzt" and when it
  comes back; "Wörter wiederholen" asks only due words. Five locales.
- Bug found on the way: with no slot candidate the scheduler drew a random skill, so a Dutch beginner
  got B1 items. It now stays on the learning path, easiest first. Three missed cards still offer the
  lesson but no longer park their skill.
- Simulator: two word targets; the world targets are informational while the village is off.

**Verified**
- Engine unit tests (`words.test.ts`), `pnpm sim`, e2e `dutch.spec.ts` (intro, words page, review
  ten days later) and the other e2e suites; in the browser a from-zero Dutch profile alternates
  intros and questions and gets missed words back within a few items.

**Open**
- Phase 18 C: cards stored per skill and card, authored order of new words, keeping two words of one
  tight set apart. Then phase 18 B (theory before every new skill) and the rest of the phase.

## 2026-12-10 — Village off, start from zero, codebase review, plan for adaptive learning

**Done**
- The village world is switched off everywhere (`VITE_PROTOTYPES=1` to build it). The world chunk no
  longer ships: `TeacherCodeScreen` checks the `__PROTOTYPES__` literal.
- First "Lernen" of a subject: "Ich fange bei null an" (`startFromZero`: every area half a year below
  its first skill, the first lesson at once) or "Ich kann schon etwas" (level check). No skip before
  the first answer; a stopped check starts free areas from zero (`placeUnasked`). Five locales.
- Codebase review in five parts ([summary](reviews/2026-12-10-codebase.md)) and research on placement,
  knowledge tracing, spaced repetition, language sequencing and how well-known learning apps work
  ([research/adaptive-learning.md](research/adaptive-learning.md)). The plan is PLAN.md phase 18.

**Verified**
- Engine unit tests for both placements; in the browser a profile without a school year starts Dutch
  at "Zahlen bis 20" with its lesson. e2e for practice, codes and theory; the build has no world chunk.

**Open**
- Phase 18: everything after its first two items, starting with words (in-session relearning, new
  word introduced before it is tested) and theory for every new skill.

## 2026-12-07 — Dutch B1 for German speakers

**Done**
- Twelve B1 topics in `packs/nl-de`, theory note first, then generators, lessons, summary and
  "Wozu?" cards, German only: simple past (weak, strong, past or perfect), subordinate clauses
  (conjunctions, verb last, verb clusters), *er* (four uses, *erover/ermee*), relative clauses
  (*die/dat/wat*, *waar* + preposition), reflexive verbs, *om … te* and *zitten te*, passive
  (present and perfect), and the vocabulary topics health, feelings, media, nature, society.
  The pack has 36 topics, 88 skills, 12 decks with 298 cards and 107 generators.
- Pictures: a fourth Noto batch of 59 (315 in total) for media, animals, nature, feelings and
  health; two downloaded duplicates (`crying`, `tear`) dropped again in favour of `sad`, `water`.
- Shared builder for word-and-sentence topics: `packs/nl-de/src/vocab.ts`.

**Verified**
- `omp validate packs/nl-de`: 0 errors; warnings are topics without a trade card and two unused
  shared message keys. Unit tests, typecheck, lint, licenses pass.

**Open**
- Native review of all Dutch (gate); forms the builders were unsure of are in TODO.md.
- Short reading texts (needs the `reading` answer); mini dialogues; English speakers.

## 2026-12-06 — Dutch A2 for German speakers

**Done**
- Ten A2 topics in `packs/nl-de`, each with theory note, generators, lessons, summary and "Wozu?"
  cards, German only: modal verbs and *gaan* + infinitive, perfect (weak, strong, *hebben/zijn*),
  separable verbs (present and perfect), possessives and object pronouns, adjectives (ending,
  comparison), diminutives, false friends, and the decks town, travel and work (picture cards, words
  with article, sentences as tiles and typed). The pack now has 24 topics, 58 skills, 8 decks with
  214 cards and 62 generators.
- Theory tag `mogen-mögen` renamed to ASCII `mogen-moegen` (validator rule).

**Verified**
- `omp validate packs/nl-de`: 0 errors, 5 warnings (topics without a trade "Wozu?" card, expected
  for a personal pack). Unit tests, typecheck, lint, sim, licenses pass.

**Open**
- Native review of all Dutch (gate). Mini dialogues for the top deck levels; uncertain forms the
  builders flagged (*hen/ze*, *u kan/u wil*, rare diminutives, *koek*, *uur*) are in TODO.md.
- B1 next.

## 2026-12-06 — Phase 11: functions and vectors in `math-ch-sek2`

**Done**
- Four topics, 15 skills (1053–1067), five languages, each with theory note, generators, lessons,
  summary and "Wozu?" cards: trigonometric functions (radians, graphs, equations), power and
  polynomial functions (power functions, transformations, zeros, polynomial division), vectors
  (coordinates, length, dot and cross product), lines and planes in space (parametric lines,
  position of two lines, planes in coordinate form, intersections and distances).
- Inputs: column vectors (`compound` with `layout: 'vector'`), `keypad: 'signedDecimal'`, the pen
  reads signed decimals (points, vectors), and `inputFor` gives every number box the keys its answer
  needs. This fixed a real bug: decimal answers in math-ch (cylinder volumes, Pythagoras, area and
  volume units) could not be typed, since their keypad had no separator; and negative zeros or
  parameters in compound answers had no minus key.
- Core: LaTeX keeps a space after a control word before a letter (2\pi t, not 2\pit).
- Validator: vector answers in the last step as a pmatrix or (1 | 2 | 3); keypad and minus checks.

**Verified**
- `omp validate packs/math-ch-sek2`: 0 errors, 0 warnings (67 generators, 173,000 instances);
  math-ch passes the new keypad checks. The vector input checked in the browser (#/dev/inputs).
- Samples read for dot product, position of lines, trig equations, zeros and transformations.

**Open**
- Teacher and translation questions in TODO.md. Probability and statistics, complex numbers,
  university topics, proof exercises, Rechenblatt v3.
- The scratchpad was cleared during the session; the agent briefs were rewritten from the text in
  docs/authoring/content-pipeline.md and this session's notes.

## 2026-12-06 — Phase 11: calculus in `math-ch-sek2`

**Done**
- Four topics, 16 skills (1037–1052), in five languages, each with a theory note, generators, lessons,
  summary and "Wozu?" cards: limits and continuity, the derivative (rate of change, power rule,
  tangent, sin/cos/eˣ/ln, product/quotient/chain rule), curve sketching and optimisation, integration
  (antiderivatives, definite integral, areas, accumulation, mean value, volumes of revolution).
- Core: expression answers take `antiderivative: 'x'`; any antiderivative passes, with or without
  "+ C", and bugs are compared up to a constant (docs/specs/answers.md).
- Pipeline as documented (runs A–D, single Agent calls): four theory agents, four build agents, four
  translation agents; the orchestrator fixed prerequisites (fn.linear → fn.equation, alg.pow.rational,
  term.factor, geo.cylinder), fr/it decimals in two texts, a use-card variable and a dropped bug tag.

**Verified**
- `omp validate packs/math-ch-sek2`: 0 errors, 0 warnings, 134,000 instances, 52 generators.
- Samples read in de-CH for the rules, limits, continuity, extrema and optimisation generators.

**Open**
- Teacher questions and translation uncertainties in TODO.md; a static function plot is the most
  wished-for scene.
- Phase 11: vectors, trigonometric and polynomial functions, probability and statistics, complex
  numbers, university topics, proof exercises, Rechenblatt v3.

## 2026-12-06 — Phase 11: the Gymnasium pack `math-ch-sek2`, first eleven topics

**Done**
- Year scale 10–15 and curriculum notes (curriculum-notes.md section 7), committed earlier today.
- Computer algebra in `core` (own code, decision log): functions, π and e, numeric equivalence,
  derivatives and the antiderivative check. New today: number answers with a tolerance, terms defined
  only far from 0 (ln(x − 7)), `fromNumber` as the shortest decimal, negative fractions typed as
  −(1/9), and `evaluateForDisplay` for "Wozu?" sliders that overflow exact fractions (1.02³⁰).
- A second pack, `packs/math-ch-sek2` (requires `math-ch`, skills from 1001), loaded by the app and the
  simulator ([architecture/packs.md](architecture/packs.md)). 11 topics, 36 skills, 48 lessons, 11
  summaries, 49 "Wozu?" cards in five languages: powers and logarithms, the quadratic formula,
  inequalities, exponential and log equations, sequences and series, the function concept, quadratic,
  exponential and log functions, combinatorics, right and general trigonometry.
- Content pipeline: theory notes (run A), then build agents in two waves (run B, de-CH and en), then
  one translation agent per topic (run C), then samples read in five languages (run D). Each theory
  note's section 10 ends with a "Build" note on where and why the items differ from the note.
- Fixes found on the way: the decimal comma in fr/it texts of alg.powers-logs, the Romansh singular
  imperative "Schlia" (13 places across both packs), "triangolo di Tartaglia", a ladder bound in
  trig.apply, three card sliders, five unused messages.
- Engine: with the Gymnasium skills the simulator failed two targets. Calibration picked two-option
  items of year 10 for young students (a guess passes half the time), and a lucky guess lifted all
  their prerequisites. Calibration now chooses by the chance of knowing, choice answers move G less,
  G moves at two fifths of a step, and the calibration target uses 500 students (decision log).
- e2e: "Ohne Klasse" is now the 16th year choice; three tests raced their own clicks against the
  automatic theory skip or read the map position before it was there.
- The first build wave ran through the Workflow tool, without the user asking for a workflow; the
  later waves used single agents.

**Verified**
- `pnpm omp validate packs/math-ch-sek2` (500 seeds, five locales): 0 errors, 0 warnings, 93 500
  instances. Core 120 and engine 97 unit tests; the simulator on the default seed and three others
  (targets with few students, goals and world, miss on some seeds with or without the new pack).
  `pnpm run ci` up to e2e, then the full e2e alone (253 passed).
- Samples read in five languages for the quadratic formula, the sine rule and sums.

**Not verified**
- A Gymnasium teacher's review of placement, levels and terms (phase 11 gate); 58 *(check)* marks in
  the theory notes, the main questions in TODO.md.
- The native review of French, Italian and Romansh (G4); the agents' uncertain terms are in TODO.md.
- The new topics in the browser (the shell loads both packs; no e2e test opens a year-10 topic yet).

**Open** (phase 11): calculus, vectors, probability and statistics, complex numbers, the university
topics, proof exercises, Rechenblatt v3; answers for sets, intervals and pairs; a function-plot scene;
the simulator over students of years 7–15.

## 2026-12-06 — Phase 10: backup, install guidance, privacy, start-up speed

**Done**
- Backup file and a calm reminder ([architecture/app.md](architecture/app.md) "Backup").
- Install guidance in the settings, the privacy page `#/privacy` ([privacy.md](privacy.md)), read-aloud
  with device voices only.
- Start-up speed: pack outlines, content and UI texts loaded lazily (app.md "Content loading"). JS
  before the start screen 1801 → 285 KB gzipped; start screen 579 → 218 ms (1×), 1917 → 813 ms (6×).
- Accessibility audit: axe-core on 25 screens in light and dark, three viewports; four findings fixed
  ([architecture/accessibility.md](architecture/accessibility.md)).

**Verified**
- Typecheck, lint, 707 unit tests; full e2e on three viewports (one world map test flaked under load
  and passed three times alone); the measurements above on the production build.

**Open**
- A screen reader pass on real devices; review of the privacy page by a data protection officer (TODO.md); Tauri and
  Capacitor wait for G5 and G7.

## 2026-12-06 — Phase 9 committed; pack script and a sideways layout fix

**Done**
- Phase 9 committed and pushed (0a2f2f8) after three CI runs. Fixes found by CI: the math pack file
  had grown past 12 MB; the pack script no longer carries the message catalogs (the host passes each
  locale's catalog into the sandbox; script 5.7 → 1.9 MB, file 10.6 MB; spec in
  [specs/pack-format.md](specs/pack-format.md)). The sandbox validation no longer reports every message
  as unused. Two unused qty.speed keys removed; the overview e2e test updated for the new areas.
- A long `eq.system` word problem overflowed by 23 px on a phone held sideways (740 × 360) even at the
  smallest fit scale: the practice page's 40rem column shrank with the scale. Sideways on a short
  screen, narrow pages now take the full width; the problem then fits at full size.

**Verified**
- `pnpm run ci` green apart from that e2e case; all 2589 generator levels give identical data, prompts,
  steps and hints in the sandbox and in-process (de-CH, fr-CH, rm); full e2e after the layout fix.

**Open**
- Pack size: phase 11 will need a second pack or a higher limit (TODO.md, decision for the user).

## 2026-12-05 — Phase W1: the world engine and the village

**Done**
- Specs: [specs/world-pack.md](specs/world-pack.md), [specs/quests.md](specs/quests.md).
- `@openmathesis/world` (pure): types, maps and path finding, the quest director over the scheduler
  (`offerQuests`, `bindTask`), the world state reducer and economy (rappen, pay by effort, nothing is
  taken away, two problems per task step), the validator. Quest QR (`Q`) in the teacher codec.
- `omp world validate|coverage`; `pnpm validate:world` (200 seeds) in CI.
- `packs/world-ch`, the village: six places, 12 stations, 7 people, 26 items, 6 recipes, 16 native
  situations (number strand of years 1–6 and money; written by a sub-agent), 28 quest templates
  (25 by a sub-agent; 8 about sustainability, 5 with an activity), five locales.
- App (`#/world`, lazy chunk): Canvas 2D map from `--world-*` tokens, WASD/arrows/click/tap, list
  view, task screen with the normal problem view and helpers (coins, basket, steppers), activities,
  backpack, shop, the student's room, offers and thanks. Home entry "Das Dorf". Teacher: tab "Quest"
  under the class codes; student: the code starts the quest.
- Simulator world mode ([architecture/sim.md](architecture/sim.md)); docs: world.md section 13,
  app.md, pack-cli.md, sim.md, [authoring/world.md](authoring/world.md).

**Verified**
- Unit tests, `omp world validate` (0 errors, 0 warnings, 200 seeds), coverage (127 skills reachable,
  16 native), `pnpm sim` (9 targets; every template finishes for each of its school years, world
  learning per minute 0.89 of the feed), e2e `world.spec.ts` on three viewports (year 2 and year 5 get
  different offers, a quest played to its end through the list view changes the overview, keys and
  clicks walk on the map, a teacher's quest code starts the same quest on another device).

**Open**
- Gate GW: the look (screenshots in `docs/screenshots/phase-w1/`, see TODO.md). Romansh of the village
  with G4. Walking sprite and the class-goal picture moved to W2.
- A bug found on the way: the worked solution in a world task needed the explain context of a session
  (fixed: the task screen provides it).

## 2026-12-05 — Phase 8: open platform

**Done**
- Pack file format v1 (one JSON document, `.ompack`): [specs/pack-format.md](specs/pack-format.md).
  `packFileOf`, `packFromFile`, `checkPackFile`, `guestDispatch`, `pregenerate` in the pack SDK;
  helpers the math pack used (`mergeMessages`, `distinctBugs`, …) moved into the SDK.
- `@openmathesis/pack-host`: imported generators run in QuickJS (WASM) without clock, `Math.random`,
  network or DOM, with memory, stack and time limits.
- `omp init`, `omp pack build` (rolldown bundle, `--pregen`, `--no-code`), `omp pack check`,
  `omp validate --sandbox`; `pnpm validate:sandbox` in CI.
- `@openmathesis/mcp` (`pnpm mcp`): resources (guides, specs, math skill graph and theory notes,
  examples), 17 tools, prompts "new chapter" and "new theme": [architecture/mcp.md](architecture/mcp.md).
  Guide for agents: [authoring/packs.md](authoring/packs.md).
- Example pack "Zeitspannen" (years 3–4, two skills, five languages, extends mathematics) written
  through the MCP tools: [examples/pack-zeitspannen](examples/pack-zeitspannen/).
- App: Settings → Lernpakete (`#/packs`): load a pack with a structure check and a trial run of every
  generator in the sandbox, report, install, remove. Dexie version 8 (`packs`). Imported packs start
  before the app; their topics merge into the subject's areas; all screens format texts with the
  messages of every pack (`contentToolkit`).

**Verified**
- Unit tests (663), the MCP server test (an agent client builds the example pack and the tennis theme
  from nothing), e2e `packs.spec.ts` on three viewports (import, overview, practice, export read by a
  teacher device with the same pack, remove; a wrong licence and an endless loop are refused), the math
  pack inside the sandbox (0 errors).

**Open**
- A run by a real external agent (TODO.md). Signing packs; the iOS pregen question (TODO.md).
- `fit.spec.ts` (tablet, phone held sideways) failed once in the full parallel e2e run and passed three
  times alone: a timing flake under load, to watch.

## 2026-12-05 — The world: concept and roadmap

**Done**
- At the user's request, a design for a world above the subjects (avatar walks, helps people,
  procedural quests over the same learning engine, money and making, every subject and year, BNE,
  LP21 and Lehrmittel references, teacher quest QR):
  [architecture/world.md](architecture/world.md). PLAN.md: decision in 3.1, section 7.10, phases
  W1–W5 (W1 after phase 8), decision log. Open points in TODO.md (gate GW: the look; currency; art sets;
  publishers).

**Verified**
- Concept only; no code yet.

**Open**
- Specs `world-pack.md` and `quests.md` with the code of W1.

## 2026-12-05 — Phase 7: personal space

**Done**
- Theme packs: format and validator in the pack SDK (contrast in each mode, file types by their bytes,
  sizes, licence, SVG sanitized), `omp theme validate/build`, import screen "Designs" with the report
  before anything is stored; five built-in themes (Meer, Wald, Abendrot, Weltall, Hoher Kontrast);
  corner shapes by cycle; an example tennis theme in `docs/examples/theme-tennis`.
- Avatar builder (ten parts) replacing the letter avatar everywhere.
- Surprise stickers for effort and persistence (24 built-in, plus each pack's), the board on the home
  page with drag, keys, size and turn.
- Reward bursts (four styles, calm glow) and four synthesized sound sets, or the theme's own.
- Docs: [specs/theme-pack.md](specs/theme-pack.md), [authoring/themes.md](authoring/themes.md),
  [architecture/personal-space.md](architecture/personal-space.md).

**Verified**
- Unit tests (sanitizer, validator, built-in themes, collect rule, omp theme, appearance, store);
  `e2e/personal.spec.ts`: the tennis theme built with `omp` imports and restyles the app, a bad theme is
  refused with reasons, the avatar builder, a round's sticker on the board and the home page. Screens
  looked at in the browser (themes, avatar builder, board).

**Open**
- Native review of the new Romansh texts (sticker and theme names); sounds on real devices; a teacher
  trying the theme guide with an AI.

## 2026-12-05 — Phase 6: exams and worksheets as PDF

**Done**
- `packages/exam`: composer with variants A–C, reproducible seed, document model with answer spaces and
  solution key; `GeneratorDef.printable`.
- PDF writer (jsPDF, svg2pdf.js, MathJax SVG, Andika): formulas and figures as vectors, squared paper,
  footer with pack version and seed; offline (precached chunk and font).
- Teacher screen "Prüfungen und Arbeitsblätter" with preview, sheet language, steps in the key.

**Verified**
- Unit tests (composer, documents in five languages, every formula of the pack typesets), e2e reading
  the PDFs with pdftotext (two variants, figure, word problem, key, seed; all five languages); pages
  looked at as images.

**Open**
- A teacher's review of the layout and a real printer (G3); storing exam settings.

## 2026-12-05 — Phase 5 finished: classroom loop, skipping, theory first, phone fit

**Done**
- Teacher codes C/S/G/P/R with signatures, check animal and short session code; the student's "Code
  der Lehrperson" screen; playlists with the teacher's board and the Wochenplan.
- Skipping: calibration ("gleich loslegen") and problems; a hidden limit per student by personal code
  (export v2 carries the skip rate).
- Theory first: the lessons open as full-screen pages before practice (`TheoryDeck`).
- Phone fit: `useAutoFit` shrinks text and keys until the problem fits; phones held sideways put the
  keys beside the problem; number lines without empty room; calculator key order.
- Teacher guide for the classroom loop ([guides/teacher.md](guides/teacher.md)) and the in-app
  walk-through on the teacher home in five languages.

**Verified**
- Typecheck, unit tests, `e2e/fit.spec.ts` (6 problem kinds × 8 screens), `e2e/theory.spec.ts`,
  `e2e/codes.spec.ts`, the full e2e suite on three viewports.

**Open**
- Gate: scanning a class from one real device to another (TODO.md).
- The user's own phone: check the fit on the real device.

## 2026-12-05 — User feedback round: phone practice, ways to answer, looks, content process

**Done**
- Practice fits one phone screen: short prompt with a "?" for the full instruction, the calculation on
  its own line, keypad hidden after the answer.
- Multiple choice as a second way to answer (about 30 % of number and fraction problems, never facts;
  can be switched off), weighted half in the engine.
- Profiles "ohne Klasse": learn anything, wide prior, no "later" markers.
- Backgrounds: six tints and ten slowly moving patterns, per profile.
- Rechenblatt: a handwritten page beside the typed one.
- Hints and feedback for years 1–2: at most 9 words per sentence and 16 per text, checked by
  `omp validate`; 67 texts rewritten ([young-learners.md](authoring/young-learners.md)).
- Content pipeline: `omp scaffold`, `validate --topic`, fixed agent briefs
  ([content-pipeline.md](authoring/content-pipeline.md)).
- Simplified: one `localized()` helper instead of 72 copies, 16 dead exports removed.

**Verified**
- `omp validate packs/math-ch`: 0 errors, 0 warnings; typecheck, lint, 555 unit tests; e2e for the
  practice layout, choice, onboarding without a year, backgrounds and the handwritten page.

**Open**
- A deeper structural simplification (large screens such as SettingsScreen, ClassScreen, ProblemView).
- Some year 2 texts still say "Zehnerziffer", "Einerziffer", "Summe"; a teacher should judge (G3).
- Phase 5 items as before (teacher codes, CSP for zxing, two-device test at gate G5).

## 2026-12-05 — Phase 4: number strand content (built, waiting at gates G3 and G4)

**Done**
- Eleven content batches (B1–B11, run by agents in worktrees from one brief, merged one by one):
  generators, bugs, explanations and lessons for all 127 skills, 162 lessons, 34 printable summaries,
  156 "Wozu?" cards, puzzle formats. Topic table and status in [packs.md](architecture/packs.md).
- Core: brackets with letters multiply without a dot, capital letters keep it; −(1/4) counts as
  collected; rationals reject term objects; power form checks `onePower`, `scientific`,
  `positiveExponents` (each "wrongForm" with its own message). Pack SDK: "Zahlengerade" below zero,
  negative parts in the area model. `omp validate` warns when a summary's first heading repeats the
  topic name.
- Engine tuned on the full graph: steering range ±0.3, goal pacing at least 30 items for a skill that is
  not secure (decision log). Calibration simulated over years 1–9.
- GitHub runs fixed: CI failed since B1 because the simulator targets missed on the larger graph
  (fixed by the tuning); Deploy failed since B9 because the main script passed workbox's 2 MiB
  precache limit (raised to 16 MiB, everything is still precached for offline use).
- Review sheets for all five languages generated (`pnpm review-sheets`, not committed).

**Verified**
- `omp validate packs/math-ch`: 127/127 skills, 0 errors, 0 warnings (500 seeds, five locales).
- Simulator: all 7 targets on the default seed; calibration places 97 % within ±1 year (years 1–9).
- `pnpm run ci` green locally; browser check of summaries (KaTeX), the uses browse and the power form
  message.

**Open**
- Gate G3 (teacher): calculator policy, set letter per locale, systems special cases, repeating
  decimals, written subtraction method and whether written ×/÷ is still taught, rounding to 5 Rp.,
  30/360 interest, year placements (distributive law, powers in year 8 or 9).
- Gate G4 (native review): all Romansh text including place-value and tenths words; huitante;
  French and Italian method names and job titles; percent spacing.
- Follow-ups for later phases: answer kinds for lists, ranges and "rounded to"; signed decimal keypad
  and minus in fraction boxes; a root node, percent and money formatting in core; scenes for coins,
  coordinate plane, bar model, value table and 10×10 grid; stricter `isFactored`; a validator check
  for French punctuation. The main script is 4.1 MB: split packs into their own chunks later.

## 2026-12-04 — Phase 4: number strand, step 1 (graph, theory notes, content types)

**Done**
- Skill graph for MA.1, years 1–9: 34 topics, 127 skills (83 new), LP21 codes per topic, tiers from
  LP21 (decision log). A theory note for every topic (21 new, 13 extended), each with section 11
  "Where it is used"; written by parallel agents from one brief, their graph suggestions applied where
  they fixed a prerequisite. Open questions for G3 in [curriculum-notes.md](curriculum-notes.md).
- Pack SDK: `summary` and `uses` content types (`defineSummary`, `defineUse`, 18 fields, one-slider
  models), `puzzle` on skills. `omp validate`: eleven headings, summary and uses checks, coverage
  warnings per topic.
- Core: `factored` form check for factoring answers (`isFactored`, issue `notFactored`).
- Engine: puzzle skills in the stretch slot (once a session, also when known).
- App: summary screen (printable), "Wozu?" cards on the topic page, "Where maths is used" browse.
- Scene catalog v2 ([scene-catalog.md](authoring/scene-catalog.md)): number wall, arithmetic triangle,
  hundred chart, dot field, area model (Malkreuz), equal groups, factor tree and Rechenbaum, written
  calculation on squared paper, double number line, fraction shapes; fraction ticks on the number line;
  `conceal` so read-aloud does not give a count away; "?" for the asked field; tighter size checks.
- [Writing a topic's content](authoring/topic-content.md): the guide for the content batches; a
  placeholder `content.ts` in every new topic folder, all registered in the pack.

**Verified**
- `pnpm validate` 0 errors (warnings: the 13 older topics have no summary or uses cards yet); the
  simulator passes all 7 targets on the 127-skill graph; typecheck, lint, all unit tests.
- Docs: [packs.md](architecture/packs.md) (topic table), [app.md](architecture/app.md) (summary and
  "Wozu?"), [specs/engine.md](specs/engine.md) (stretch), problem contract 5a/5b, pack-cli.

**Open**
- The generator batches, summaries and uses cards per topic, Rechenblatt v1, review sheets (G4),
  calibration on the full graph. Gates G3 and G4. Scenes not checked in print (black and white) or
  with a screen reader.

## 2026-12-04 — Phase 3: pen (built, waiting at gate G2)

**Done**
- `packages/ink` (pure): capture model, raster input, own TypeScript CNN (int8 weights, no ONNX
  runtime), segmentation search, Ink A (`readNumber`), Ink B (`readExpression`, LaTeX), personal
  prototypes, sample file format, synthetic handwriting. `tools/ink`: `pnpm ink train|eval|preview`.
  Design and constants: [specs/ink.md](specs/ink.md).
- First model, synthetic only: symbols 99.7 %, numbers 99.0 %, terms 96.3 % on fresh synthetic data.
- App: scratchpad on every problem; keys/pen switch; live reading with alternatives; the confirm step
  ("Gelesen: … Hast du das so geschrieben?", a misread counts nothing, once per problem); settings
  section "Stift und Handschrift" (Ink B behind "Terme von Hand", off); sample collection screen
  `#/ink/samples` with export; Dexie version 3 (`inkPersonal`, `inkSamples`); `FilePort`.
- Fixed in passing: the name field in Settings made the page scroll sideways below 360 px.

**Verified**
- Typecheck, lint, all unit tests (incl. a regression test of the shipped model); Playwright pen tests
  on three viewports; in the browser: "17" written with the mouse is read right, the confirm step.

- Docs: [architecture/ink.md](architecture/ink.md), pen sections in [app](architecture/app.md#pen-phase-3)
  and [widgets](architecture/widgets.md#pen-phase-3), `pnpm ink` in tooling, a pen section in the
  [teacher guide](guides/teacher.md); PLAN ticks and decision log (own TypeScript inference, synthetic
  first model, confirm step, Ink B behind a setting).

**Open**
- Gate G2: real samples (children, with consent) and a real iPad and Android tablet; then measure the
  targets on held-out writers, train with the samples, and decide about Ink B.

## 2026-12-04 — Phase 2: learning engine (done, M1 demo next)

**Done**
- `@openmathesis/engine`: learner model with mastery and display levels, review ladder, ts-fsrs cards
  for facts, traits, the feed scheduler with slots and rhythm rules, session modes, calibration,
  goals with due days and pacing, suggested exam dates, progress summaries
  ([engine](architecture/engine.md), [spec](specs/engine.md)).
- `tools/sim`: simulated students run through the engine; `pnpm sim` is a CI step and all seven targets
  pass, also on three other seed sets ([sim](architecture/sim.md)).
- Tuning against the simulator changed several rules (decision log, 2026-12-04): personal learning gain,
  slip in predictions, a closed loop with an integral term, recovery after a failure, first-try counting
  in calibration.
- App wiring ([app](architecture/app.md)): the learner state is stored per profile (Dexie version 2,
  table `learners`) and saved after every problem; "Üben starten" runs a timed session (with "10
  Aufgaben" and "Ohne Ende üben" beside it), calibration first while an area is not calibrated; a topic
  or a skill on the topic page runs a round inside it; lesson offer after three misses, mastered and break
  toasts, a session summary without a score; "Mein Niveau neu finden" in Settings; teacher mode uses a
  learner in memory. The phase-1 practice module (`practice/session.ts`) is gone.
- Fixed in passing: after checking an answer, Enter did not reach "Weiter" (React reused the Check
  button, so autofocus never ran).
- Plan: goals and exam dates (8.9); losing progress must be cheap, a scan-check animal for teacher QR
  codes and a teacher guide (8.5, 10.1); theory to look at, topic icons, a Rechenblatt and playlists
  (8.10, 12); one QR code each way and a scan station (10.1); "Wozu?" cards with real uses by age and job
  (12, theory-note section 11). All requested by the user during this phase.
- Overview pages ([app](architecture/app.md#overview-pages-phase-2)): the subject overview with
  "Als Nächstes für dich", topic cards by area and a "Bis Klasse N / Alle Klassen" filter; the topic
  page with levels, practice of the topic or a skill, attempts and help in neutral words, the lessons as
  cards to read, a goal with a date and the weekly trend; the skill map; the ring on the home tile;
  "So lerne ich" with the challenge choice and what the app has noticed. Levels are icon and word;
  inferred levels are outlined, later topics read "Später".
- Topic icons: `TOPIC_ICONS` in the pack SDK, `icon` required on every topic and checked by `omp
  validate`; all thirteen math topics have one.
- First teacher guide ([guides/teacher.md](guides/teacher.md)).
- `Link`: in-app links are real links that navigate inside the app, so "Back" returns to them.

**Verified**
- Engine unit tests and `pnpm sim` (values in the spec, section 9); lint, formatting and types clean.
- Playwright on three viewports: calibration with "Noch nicht gelernt" into the feed, a round with its
  summary, the lesson offer, sub-steps that close once the lcm is secure; the overview filter, levels
  that change after a round, the home ring filling, goals, a lesson from the topic page, the skill map,
  "How I learn".
- In the browser: a year-7 profile calibrated in 15 items to G = 8.9, then the feed and its summary; the
  overview shows its inferred levels outlined.

- Plan: content beyond mathematics 1–9 as asked by the user (PLAN.md 1, 3.1, 7.9, 11, phases 11–17):
  mathematics to the first university year, a content engine for playful subjects (cards, worlds,
  stories, models, language courses), NMG, sciences, Dutch, German, all language pairs, RZG, ERG, MI and
  BO, in the user's order; a mode without a school year.

**Open**
- The M1 demo with the user; a play-through by a person; screen readers.

## 2026-12-04 — Phase 1: problem pipeline

**Done**
- `core`: RNG, rationals, expressions with normal form and equivalence, answer checking with form issues
  and mistake tags, number formatting and parsing per locale ([core](architecture/core.md)). Formulas
  are written as school does: −3a, 2 · (−8), a · a, and "·" in English once letters are involved.
- `pack-sdk` contract and the `omp validate` / `omp sample` CLI ([pack-sdk](architecture/pack-sdk.md),
  [pack-cli](architecture/pack-cli.md)); specs: [problem contract](specs/problem-contract.md),
  [answers](specs/answers.md), [scene catalog](authoring/scene-catalog.md).
- `widgets`: scenes v1 (twenty frame, number line, place-value table, base-ten blocks, fraction bars,
  balance), rich text with KaTeX, answer inputs (keypad, fraction boxes, MathLive, choice)
  ([widgets](architecture/widgets.md)). Read-aloud through `SpeechPort`.
- Math pack: 13 topics with theory notes, 19 generators (12 spine skills plus helpers), one or two
  lessons per topic, five languages ([packs](architecture/packs.md)). Written by four parallel agents
  against the theory notes, then reviewed.
- App: the problem screen with feedback, a second attempt, mistake-specific feedback, "Wie geht das?"
  (hints, steps, sub-steps that open by mastery), a similar problem, lessons and rounds; the maths page
  lists every practisable skill ([app](architecture/app.md)).
- CI validates the math pack with 500 seeds.
- Fixed during testing: the practice screen kept the previous skill's problem after a hash change; the
  production CSP blocked KaTeX's and MathLive's layout styles (formulas lost spacing); a small KaTeX font
  was inlined as a `data:` URL; scene descriptions used the plural for one; nested sub-steps all opened
  at once and made explanations seven screens long on a phone; repeated problems within a round; the
  dev galleries put KaTeX into the main script (now 234 KB gzip).

**Verified**
- `pnpm validate`: 19 generators, 500 seeds per level, five locales, 0 errors, 0 warnings (1.5 min).
- 310 unit tests; lint, types, formatting, licenses.
- Playwright on desktop, tablet and phone (Google Chrome), against the production build: 81 passed, 2 skipped,
  including the practice flow and the 1/4 + 1/6 example whose lcm step starts closed after three lcm
  problems.
- In the browser by the model: the maths list, num.lcm, num.mul.facts (bug feedback "Du hast addiert"),
  frac.add.unlike with steps, sub-steps and the lesson, eq.linear and term.collect (MathLive) in the
  production build. Samples of every generator read in all five languages by the authoring agents;
  spot checks in de-CH, fr-CH and it-CH.

**Not verified**
- A play-through by a person; real students.
- Theory notes and texts are AI-written: teacher review (G3), native review of FR, IT, RM (G4).
- Read-aloud with real voices; Safari and Firefox; real tablets.

**Open**
- `frac.add.unlike`: the like-fractions sub-step already reduces, and the next step reduces again.
- Romansh word for tenths differs between scenes, speech and theory notes (G4 decides).
- No word problems, missing-number or find-the-mistake forms yet (phase 4).
- Skill records are in memory only; phase 2 brings the learner model, the scheduler and the simulator.

## 2026-12-04 — Phase 0: foundation and app shell

**Done**
- Gate G0: Node 24.23 (official tarball in `~/.local/share/node-24`), pnpm 12.26, git repository pushed
  to a private GitHub repository; commit after each finished step.
- Workspace: pnpm monorepo, TypeScript 6.0 strict, ESLint 10 with layering rules, Prettier, Vitest 5,
  Playwright, license gate, GitHub Actions CI ([tooling](architecture/tooling.md)).
- `@openmathesis/core`: locales, localized text, WCAG contrast, subject model, school-year labels per
  region ([core](architecture/core.md)).
- `@openmathesis/ui`: tokens, light and dark themes, OFL fonts bundled, primitives, reduced motion
  ([ui](architecture/ui.md)).
- Packs: 18 subjects with names in five languages and contrast-checked colors; the mathematics pack with
  its three areas ([packs](architecture/packs.md)). Curriculum notes now carry the final palette.
- `@openmathesis/app`: onboarding (language, role), profiles (several per device), student and teacher
  home, subject pages, settings, Dexie storage, five message catalogs, offline PWA with CSP and update
  prompt ([app](architecture/app.md)).
- Fixed during testing: creating a second profile from the profile picker left the empty form open.

**Verified**
- 153 unit tests (core, subjects, ui, catalogs, store, appearance, router), lint, types, formatting and
  licenses pass.
- Playwright, 46 tests on desktop, tablet and phone in Google Chrome: onboarding in all five languages,
  teacher path, profiles across reloads, settings persistence, profile deletion, no request to another
  origin, no console error or CSP violation, offline reload through the service worker (desktop).
- GitHub Actions: the full pipeline including Playwright passes on Ubuntu (first run 2 min 22 s).
- Production build: 435 KB JavaScript (136 KB gzip), 22 precached files (615 KB).
- Screenshots of all screens, light and dark, three viewports, reviewed by the model for layout faults
  (tablet area cards and teacher card grid fixed).

**Not verified**
- Installing the PWA on a real tablet or phone, Safari, Firefox, real screen readers.
- French, Italian and Romansh texts are AI-written; native review is gate G4.

**Open**
- Gate G1: the user approves the visual direction from the screenshots (`pnpm screenshots`).
- Then phase 1 (problem pipeline).

## 2026-12-04 — Planning

**Done**
- Master plan ([PLAN.md](../PLAN.md)), curriculum notes, CLAUDE.md.
- Plan extended at the user's request: documentation as you go, a theory note per topic, overview pages.
- Documentation skeleton: this log, the docs index, the theory-note template and one example note
  (adding and subtracting fractions).

**Verified**
- Nothing is built or tested yet; there is no code.
- Library versions and research claims in the plan were checked on this date by web research. Items
  marked *(unsure)* in the curriculum notes are not confirmed.
- The example theory note is AI-written and not yet reviewed by a teacher (`status: draft`).

**Open**
- Gate G0: the dev machine has Node 18 and no pnpm; phase 0 needs Node 24 LTS and pnpm.
- Then phase 0 (foundation and app shell).

## 2026-12-05 — Phase 9: remaining mathematics

**Done.**
- Rechenblatt v2: graphs of function lines, value tables, and sliders with Play.
- Curriculum for MA.2 and MA.3: 21 topics and 73 skills, each topic with a theory note.
- Answer kinds `point` and `compound`, and a unit beside the answer box.
- Scene catalog v3: ten new scenes.
- All 21 topics built with the content pipeline: run B in de-CH and en, then run C in fr-CH, it-CH and rm,
  then sample reading. The usage limit interrupted the session once. The cut-off agents were resumed
  where they had stopped.
- Fixes found on the way:
  - the validator reads the fr/it/en point notation and the localized compound units;
  - the sampler shows money as decimals;
  - a concealed figure no longer names its number of corners;
  - money in fr/it uses the locale decimal comma (decision log).

**Verified.**
- `pnpm run ci`: lint, format, types, unit tests, the full validator (500 seeds, five locales), sandbox,
  world, simulator, licenses, build and e2e on three viewports.
- Samples read in all five languages for clock, change, linear equations and others.
- The new inputs (point, compound, unit) and the scenes were checked in the dev galleries.
- The Rechenblatt graph was checked in the browser.

**Not verified.**
- A teacher's review of years, LP21 step letters and item families (G3).
- The native review of French, Italian and Romansh (G4).
- Screen readers on the new scenes.
- The look of the three-candidate symmetry items on a phone.

**Open.** TODO.md has the teacher questions, the review items and the scenes and inputs to build next.

## 2026-12-06 — CI fix and the NMG and village design

**Done.**
- GitHub CI and Pages failed since phase 10: pnpm 12 refused the core-js install script. The script is
  now denied in `pnpm-workspace.yaml` (Pages green). The CI job got 45 minutes instead of 20, because
  validation, simulator and e2e on three viewports take about 17.
- The user's decisions on NMG and the village are in the decision log: NMG feed learning first, with
  cards; districts by theme; a production tree instead of grinding; collection book, own house,
  stickers; villagers and class goals; Noto Emoji as placeholder pictures; read-aloud as a button.
- Design: [architecture/nmg.md](architecture/nmg.md).
- CI also needed `pdftotext` (poppler-utils) for the exam e2e tests; the runner image lacks it.
- NMG curriculum notes: the twelve areas and eleven year 1 topics with cards, skills and their place in
  the village (curriculum-notes.md section 8); teacher questions in TODO.md.
- Engine pieces for NMG: picture set with 105 Noto Emoji placeholders (license and safety checked by the
  license gate), picture scene, picture options for choice, answer kinds `sort` and `order` with tap
  widgets, paper versions in the exam, validator checks, five locales
  ([architecture/pictures.md](architecture/pictures.md)).

**Verified.** lint, types, unit tests, licenses, build and e2e on three viewports; the new inputs on a
phone viewport in the browser.

**Not verified.** `pnpm validate` and `pnpm sim` locally after the engine change (CI runs them). Romansh
texts (G4). The sort input is tall on a phone (about 650 px for 4 cards); a design pass may be needed.

- Decks of cards (Lernkarten): `defineDeck`, card items in three levels (name the picture, which
  picture), one FSRS card per card through the existing fact path, collected cards counted on the
  overview pages, the Lernkarten view with flip and read-aloud, validator checks
  ([specs/decks.md](specs/decks.md)). Sample pack `packs/nmg-ch` with the farm animals deck (8 cards)
  and a products skill. The skill map is now "Lernlandkarte" in German.
- CI is green again (first time since phase 10).

**Open.** The rest of NMG year 1 through the content pipeline; lessons and summaries for farm animals.

## 2026-12-06 (evening) — Village local only, the autopilot first, Dutch begins

**Done.**
- The village world is left out of the published site (`VITE_PUBLIC_SITE=1` in the Pages build,
  `__PROTOTYPES__`); locally it stays. Checked: the published build has no world or quest-code chunks.
- The autopilot (endless) is the main button "Lernen" on every subject page and stays inside the
  subject; "Alles gemischt lernen" on the home page mixes all subjects; the other modes are explained
  behind "Was bedeuten die Arten zu lernen?".
- Dutch for German speakers: design (architecture/dutch.md), A1–B1 topic list (curriculum-notes.md
  section 9), engine pieces (pack locales, `text` and `tiles` answers, target-language speech with
  auto-play, CEFR labels, subject `nl`) and a sample topic.

**Verified.** lint, format, types, unit tests (818), e2e on three viewports (261 passed; one focus test
failed once on desktop and passed 9 of 9 on rerun), the subject page and home in the browser.

- Dutch A1 built through the content pipeline: curriculum (14 topics, 35 skills), 13 theory notes, 105
  more pictures (210 in all), generators with `text`, `tiles` and `choice` items, bugs for German
  interference (gender, spelling, word order, *kein*, *-t*), lessons, summaries, "Wozu?" cards and five
  decks (122 cards). The validator accepts "## 1. The language" in language theory notes.
- The overview's calibration hint names the new button «Lernen».

**Verified (Dutch A1).** `omp validate packs/nl-de` (500 seeds): 0 errors, 2 warnings (no trade "Wozu?"
card for sounds and articles). Unit tests, types, lint, format, simulator (9 targets; the world target
sits exactly on 0.80), licenses, e2e 262 passed. Samples read for word order, negation and articles; the
level check played in the browser on a phone viewport.

**Not verified.** A native Dutch speaker has not reviewed anything (PLAN phase 15 gate). Real-device
Dutch voices. Same-group distractors for picture cards (`cards.similar`) need an SDK change.

**Open.** Dutch A2, then B1.
