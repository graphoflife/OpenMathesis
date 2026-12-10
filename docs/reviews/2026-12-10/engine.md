# Review: packages/engine, packages/core, apps/app/src/learning (and the screens that drive the engine)

State reviewed: `e6c2ce3` (main). Structure, not correctness.

**Verdict: restructure first** for the scheduler/session boundary, facts and the free-area model (findings 1–4);
approve with changes for codec and core.

---

## Findings (ranked by consequence)

### 1. Facts (vocabulary, times tables) are bolted onto a skill scheduler, not modelled. **Presumptive blocker.** Effort: L

Locations:
- `apps/app/src/learning/packContent.ts:195-198` draws `FACT_CANDIDATES` (12) random instances.
- `packages/engine/src/pick.ts:16-31` picks the weakest of those 12.
- `packages/pack-sdk/src/deck.ts:151` has the deck generator pick a random card (`rng.pick(deck.cards)`).
- `packages/engine/src/scheduler.ts:164-182` (`hasDueFact`) scans every `learner.facts` key by string prefix.
- `packages/engine/src/learner.ts:166-176` (FSRS update) and `:178-199` (skill review ladder) both run for the same fact skill.
- `packages/engine/src/model.ts:203-207` decides fact mastery from skill-level times.

What is wrong: FSRS keeps one card per word, but nothing chooses *which word* comes next. A word only comes back if
a random draw in the app happens to produce it. The engine only learns "this skill has some due fact" (one
boolean), so the scheduler sees 1 due word and 300 due words alike. A fact skill also has two parallel review
systems: the procedure ladder `REVIEW_LADDER_DAYS` (because `meetsMastery` marks the *skill* mastered from θ) and
the per-card FSRS schedule. `isReviewDue` ORs them. Facts are stored as `"<skill>|<fact>"` strings and read back by
prefix scans, which costs O(all facts) per skill per `nextItem`.

Why it costs: every deck added makes this worse in two ways. The share of due cards that actually get served drops
roughly as 12/N, and the prefix scan grows with every word learned. Item selection is split between pack-sdk, the
app and the engine, so no single module owns it, and the simulator cannot test it (it never goes through
`instanceFor`).

Shape of the fix: make the card the scheduled unit and delete the 12-candidate lottery.
- `LearnerState.facts: Record<skill, Record<card, FactState>>`.
- The engine gets `nextCard(curriculum, learner, skill, now): { card, reason: 'due' | 'new' | 'relearn' }`. It
  serves due cards first, most overdue first, then new cards in deck order with a per-day cap.
- Generators of fact skills take the card as input (`generate(level, rng, { fact })`). The deck generator already
  has `fact: (d) => d.card`, so it only needs to accept the card instead of drawing one.
- `isReviewDue` returns a count. Mix weights fact skills by the number of due cards.
- Fact skills drop the review ladder. Their "mastered" status comes from card states, e.g. ≥ x % of cards in
  review with recall ≥ 0.9, not from θ.
- `pick.ts`, `FACT_CANDIDATES` and `NEW_FACT_RECALL` are deleted.

### 2. "Does this area follow the school year?" is decided in about nine places, four different ways. **Presumptive blocker.** Effort: M

The checks:
- `EngineContext.free` and `freeAreas` (`packages/engine/src/types.ts:93-107`), plus `areaContext()` (`model.ts:72`).
- Uses of `areaContext` in `learner.ts:54,136`, `calibration.ts:63-65`, `scheduler.ts:222,342` and
  `progress.ts:158,209`.
- A hand-rolled variant in `progress.ts:240-245`.
- A copy of that variant in the app: `apps/app/src/learning/useProgress.ts:247-258` (`subjectCounts`, using
  `schoolYear === FREE_YEAR` instead of `ctx.free`).
- `subjectById(subject)?.levels` in `screens/overview/SubjectOverview.tsx:39-42`.
- `ctx.free` alone, which ignores `freeAreas`, in `screens/topic/GoalPanel.tsx:27` and
  `screens/topic/TopicScreen.tsx:93`. Result: a year-5 profile gets suggested school exam dates for Dutch topics.
- A profile without a school year is encoded as `schoolYear: LAST_SCHOOL_YEAR, free: true`
  (`apps/app/src/learning/engine.ts:117-118`). `schoolYear` then quietly sets fluency times and calibration length
  to those of year 15.

Why it costs: this is a feature with no home. The latest commit ("free areas in the engine context") added a second
flag rather than a model. The next subject with its own levels, or a per-area teacher start, will add another
branch in each of these places, and the call sites already disagree.

Shape of the fix: decide it once, as data.
- `AreaInfo.anchored: boolean` is set in `buildCurriculum` from the pack/subject (`SubjectDef.levels`).
- `EngineContext.schoolYear: number | undefined` (undefined = no school year). Delete `free`, `freeAreas` and
  `areaContext`.
- One function, `expectedYear(curriculum, ctx, area): number | undefined`, is used by the prior, `ahead`, stretch,
  `later` and `expected`.
- `summarizeProgress` returns `expected: { secure, total }`, and `subjectCounts` is deleted.
- Fluency gets its own input (age band or a default), not a fake school year.

### 3. `nextItem` is a 230-line precedence chain, and per-skill numbers are recomputed in five places. Effort: M

Locations: `packages/engine/src/scheduler.ts:549-781` (the whole of `nextItem`). The "easiest / hardest P over the
skill's generators" calculation is repeated in `learnCandidates` (`:214-220`), `mixCandidates` (`:261-268`),
`confidenceCandidates` (`:293-294`), the `easiestP` closure (`:610-615`) and `chooseLevel` (`:487-493`).
`thetaOf`/`pTop` are called several times per skill per item, and `satisfiedSet` walks the whole curriculum on
every call. The file is 896 lines.

What is wrong: rules 1–8 (closing, twin now, waiting twin, easier, block, start, overdue review, goal, slot draw)
are inline `if … return` blocks sharing a dozen closures (`target`, `blockedFormat`, `respectFormat`, `reachable`,
`make`, `confidence`). No rule can be tested or reordered alone. Adding a rule means editing the middle of the
function (finding 5 needs exactly that).

Shape of the fix:
- Compute a `FeedView` once per call: `skills: Map<id, { theta, source, pTop, easiest, hardest, ladder:
  {generator, level, p}[] }>`, plus `satisfied`, `target`, `blockedFormat` and `recovering`.
- `const RULES: readonly Rule[] = [closing, twinNow, waitingTwin, easier, block, start, overdueReview, goal,
  slotDraw]`, where `type Rule = (view: FeedView, rng: Rng) => Choice | undefined`.
- `nextItem` becomes `for (const r of RULES) { const c = r(view, rng); if (c) return c }`.
- Split the candidate functions and the goal pacing into `scheduler/candidates.ts` and `scheduler/goals.ts`.
- `progress.ts:136` then reads `next` from the same view instead of calling `learnCandidates` with a different
  target (0.75 instead of the student's p*).

### 4. `Choice` is a bag of optional flags; the session step is split between engine and three app screens. Effort: M

Engine side:
- `Choice` has optional `twin`, `closing`, `startsBlock` and `goal`, and `reason`/`slot` are overloaded
  (`types.ts:427-441`).
- Calibration returns a `Choice` with `slot: 'stretch'` (`calibration.ts:126`).
- `afterAttempt` works out where a served twin came from by matching skill and generator against two queues, and
  uses `picked.slot === 'mix'` as the signal for "came from carried" (`scheduler.ts:840-849`).
- There are three twin stores: `session.twins`, `session.carried` and `learner.twins`. Rule 2 adds an
  "immediate twin" that is in none of them.
- `SessionItem.solution` means "solution or missed" (`scheduler.ts:809`); `Attempt.solution` explicitly does not.

App side: the sequence `engineContext → attemptOf → recordAttempt → afterAttempt → save` is written out three times:
- `screens/practice/SessionScreen.tsx:257-272`, with 8 separate `engineContext()` calls in the file, each reading
  `Date.now()`.
- `world/WorldScreen.tsx:476-482`, with `attemptFor` duplicating `attemptOf` minus bug and fact at `:453-473`.
- `screens/practice/CalibrationFlow.tsx:107-116`.

The non-scheduler callers fabricate engine data to satisfy the type:
- `SessionScreen.tsx:108-120` (`scripted`) invents `p: 0.7, slot: 'learn', reason: 'slot'`.
- `WorldScreen.tsx:390-397` casts `task.slot as Slot` and `task.reason as ChoiceReason`.

Why it costs: every new rhythm rule has to touch `Choice`, `afterAttempt`'s matching logic and three screens.
Fabricated `p`/`slot` values are logged into `SessionItem` and read back by the steering and recovery logic.

Shape of the fix:
- Make the origin explicit: `Choice = { skill, generator, level, p, origin: Origin }`, where `Origin` is a
  discriminated union: `{ kind: 'slot', slot }`, `{ kind: 'block' }`, `{ kind: 'twin', queue: 'now' | 'later' |
  'carried', id }`, `{ kind: 'goal', goal, revision }`, `{ kind: 'closing' }`, `{ kind: 'script' }`,
  `{ kind: 'calibration' }`.
- Merge the twin queues into one `twins: { id, twin, after: number | 'next-session' }[]`.
- Add one engine entry point, `answer(curriculum, { learner, session }, choice, attempt, ctx) → { learner, session,
  events, offerLesson?, suggestBreak? }`, which wraps `recordAttempt` and `afterAttempt`. Each screen keeps one
  call, with one `ctx` per handler.

### 5. "Theory first" lives in three places, and the engine does not know about it. Effort: M

The three places:
- The `TheoryFirst` component, before topic and skill practice (`screens/practice/PracticeScreen.tsx:224-252`).
- `serve()` in `SessionScreen.tsx:137-148`, gated on `choice.startsBlock` plus a session-local `taught` list.
- `offerLesson` after three misses (`scheduler.ts:828-835`).

`startsBlock` is set only in the Learn slot and the goal path (`scheduler.ts:714,779`). Whether theory was seen is
not stored in `LearnerState`, so twins, blocks and the "after a failure" rules cannot take it into account, and the
simulator cannot measure it.

Why it costs: whether a new skill gets an introduction depends on which slot happened to pick it (finding 3).
Every new entry point, such as the world or playlists, needs its own copy; playlists pass `script` and skip it
entirely (`SessionScreen.tsx:139`).

Shape of the fix:
- `SkillState.introduced?: number` (day).
- `nextItem` may return a lesson step: `{ kind: 'lesson', skill }`, produced by the first rule in `RULES` for any
  chosen skill with `introduced === undefined`, whatever the slot.
- The app renders whatever step it gets. `TheoryFirst`, `taught` and the `startsBlock` check in `serve` are deleted.

### 6. Two estimators of G, and calibration's uncertainty is thrown away at the boundary. Effort: M

Calibration estimates G as a posterior mean and sd on a grid (`calibration.ts:131-160`). `finishCalibration` then
keeps only `g` (`:251-258`). The feed moves G with an Elo step based on a count `n` (`learner.ts:134-147`), and
`AreaState` has no `sd`.

The calibration flow is a separate screen run once per area, before any feed item (`PracticeScreen.tsx:70-88`,
`CalibrationFlow.tsx`). "Skip" writes `calibrated` with zero responses (`CalibrationFlow.tsx:125-139`). After that,
every skill below the prior reports as `inferred` secure (`model.ts:113-115,243-247`): the code treats "we never
asked" as "inferred".

Why it costs: PLAN 8.5 says "calibration never really ends" and wants calibration spread over the first sessions.
With two estimators, two state shapes and two screens, that cannot be done without a third mechanism.

Shape of the fix:
- `AreaState = { g, sd, lastDay }`. The feed uses the same grid-posterior update (or a Kalman-style step from `sd`).
  `n`, `G_STEP_SHARE` and the `calibrated` flag are deleted: an area is "calibrated" when `sd < CALIBRATION_STOP_SD`.
- Calibration items become a `probe` rule in `RULES` that fires while the area's `sd` is high.
- `startCalibration`/`recordCalibration`/`finishCalibration` and most of `CalibrationFlow` collapse into feed items
  with `origin: { kind: 'calibration' }`.
- `ThetaSource 'inferred'` only arises from actual responses.

### 7. Every QR payload is written twice, as mirrored encode/decode code. Effort: M

Locations: `codec/export.ts:246-280` vs `:287-350`; `codec/teacher.ts:187-282` (`body`) vs `:284-373` (`readBody`),
for six kinds; `sessionShortCode` vs `readSessionShortCode` (`:393-462`). Each field's width, order and validation
appears once in each direction. `quarter()` exists twice with different contracts: it clamps in `export.ts:142` and
throws in `teacher.ts:534`.

Why it costs: adding a field means two edits that must match bit for bit. Only the round-trip tests protect this,
and a mismatch that happens to fit the padding passes them. The dashboard, CSV, check animal and skip rules also
live in `@openmathesis/engine` (`index.ts:94-96` re-exports them with `export *`), so the learning engine's public
surface includes the teacher product.

Shape of the fix:
- Symmetric field codecs: `type Field<T> = { write(w: BitWriter, v: T): void; read(r: BitReader): T }` with
  combinators `uint(bits)`, `bool`, `oneOf(list, bits)`, `label(bytes)`, `optional(f)`,
  `list(countBits, min, max, f)`, `ref(list)` and `struct({...})`.
- Each kind becomes one schema constant. `body`/`readBody` become `schemas[kind].write/read`.
- Move `codec/`, `dashboard.ts`, `skip.ts` and `collect.ts` into a `packages/codes` package that depends on the
  engine's `ProgressSummary`.

### 8. core: the same `AnswerSpec` union is switched on three times, and bug matching re-implements `sameAnswer`. Effort: S–M

Locations: `packages/core/src/answer.ts:517-664` (`checkAnswer`), `:666-692` (`answerValueOf`) and `:694-720`
(`sameAnswer`). Ten of the eleven `matchBug` predicates in `checkAnswer` restate `sameAnswer` for their kind.
`poly.ts` (716 lines) holds three things: polynomial normal form and equivalence, float evaluation, and *form
predicates* (`isCollected`, `isFactored`, `hasPowerForm`, `isScientific`, `hasNegativeExponent`). The form
predicates belong with answer checking.

Shape of the fix:
- `read(spec, input): AnswerValue | undefined` (one switch) and `formIssue(spec, read): FormIssue | undefined` (one
  switch).
- `checkAnswer = read → (sameAnswer(read, answerValueOf(spec)) ? formIssue ?? correct : matchBug(bugs, b =>
  sameAnswer(read, b.answer)))`. Antiderivative and text stay as the only special cases.
- Split `poly.ts` along its existing seams into `poly.ts`, `evaluate.ts` and `form.ts`.

---

## Size facts (in scope)

- Over 1000 lines: none in `packages/engine` or `packages/core`. The engine caller `apps/app/src/world/WorldScreen.tsx`
  is 1229 lines; it is out of scope, but it carries its own copy of the attempt pipeline (finding 4).
- Over 600 lines: `packages/engine/src/scheduler.ts` 896, `packages/core/src/answer.ts` 720, `packages/core/src/poly.ts`
  716, and `packages/core/src/answer.test.ts` 688. Next largest: `codec/teacher.ts` 550, `core/parse.ts` 551,
  `engine/types.ts` 413, `progress.ts` 391.
- `scheduler.ts` is the file to decompose before anything else is added to it (findings 3–5 all land there).

## What is well shaped and should be kept

- The engine is genuinely pure: clock, day and RNG are injected, and state is plain JSON updated by returning new
  objects. That makes the simulator and the reproducibility guarantees possible.
- All constants live in `config.ts` with their rationale. `review.ts`, `traits.ts`, `calendar.ts` and `skip.ts` are
  small single-purpose modules with clean names.
- `summarizeProgress` is the single source for the overview, export and dashboard (with the one copy noted in
  finding 2). `buildCurriculum` derives indices once at the boundary.
- In the codec, the frame/CRC/Base45 layering (`frame.ts`, `bits.ts`, `errors.ts`) is tidy and strict, and the
  `CodecErrorReason` union is a good contract.

## Effort summary

| # | Finding | Effort |
|---|---|---|
| 1 | Facts scheduled per card, not by random candidates | L |
| 2 | One `expectedYear` instead of free / freeAreas / FREE_YEAR / levels | M |
| 3 | `FeedView` plus a rule list for `nextItem`; split scheduler.ts | M |
| 4 | `Choice.origin` union, one twin queue, one `answer()` step | M |
| 5 | Lesson as an engine step; `introduced` in SkillState | M |
| 6 | One estimator for G with sd; calibration as a feed rule | M |
| 7 | Symmetric field codecs; move codes out of engine | M |
| 8 | `read` → `sameAnswer` in checkAnswer; split poly.ts | S–M |

---

## Adaptivity: where the current model fails the user's goal

The goal is an endless "Lernen" that (a) first finds where *any* learner stands, from a total beginner of any age
to an advanced learner, (b) starts a beginner at absolute zero with theory whenever a skill is new, and (c) repeats
vocabulary word by word at growing intervals.

### (a) Finding where any learner stands

1. **Skipping calibration places the learner at the prior, and every skill below it counts as known.**
   - `CalibrationFlow.tsx:125-139` calls `finishCalibration` with no responses, which sets `calibrated`
     (`calibration.ts:251-258`).
   - From then on `thetaOf` reports `source: 'inferred'` (`model.ts:114-115`), so `skillLevel` shows "secure
     (inferred)" (`model.ts:243-247`).
   - `learnCandidates` skips unstarted skills with pTop ≥ 0.75 (`scheduler.ts:212`), and `satisfiedSet` counts
     them as prerequisites met (`model.ts:269`).
   - For a profile without a school year, the prior is `FREE_PRIOR_G = 5` (`config.ts:251`, `model.ts:83,88`).
     Dutch maps A1 to years 3–5 (`packs/subjects/src/subjects.ts:8`), so a total Dutch beginner who skips is
     treated as having finished A1. An adult without a school year is assumed to know mathematics up to year 4.
2. **Assumed-known skills are almost never re-checked.** The only probe is the Stretch slot (5 %), and only for
   skills with pTop in [0.3, 0.92] (`scheduler.ts:331`). Skills the prior puts above 0.92 are never probed. G moves
   only 0.4·U/1.5 years per feed item (`learner.ts:139-142`). Misses in the feed do not spread to prerequisites or
   dependents; that propagation exists only in `finishCalibration` (`calibration.ts:239-249`).
3. **Advanced learners hit a ceiling.** The calibration grid covers years 0–12 (`calibration.ts:131`,
   241 × 0.05), but the Gymnasium/university pack has skills in years 10–15
   (`packs/math-ch-sek2/src/index.ts:2-3`, `core/subject.ts:16 LAST_SCHOOL_YEAR = 15`). No learner can be placed
   above year 12. The free prior (5 ± 2.5) also puts year 14 at 3.6 sd.
4. **The placement is one long pre-test, against the plan.** `LearnScreen` calibrates every uncalibrated area in
   sequence before the first feed item (`PracticeScreen.tsx:70-88`). For "all subjects" that is every area of
   mathematics, Dutch and NMG, up to 15 items each (`config.ts:244`). PLAN 8.5 asks for calibration spread over the
   first sessions. Dutch is split into four areas (sounds, vocabulary, grammar, use), each calibrated separately,
   for what is one CEFR level.
5. **A total beginner's first experience is failure.** Calibration's first two items aim at P = 0.75 *at the
   prior* (`calibration.ts:87-90`, `config.ts:255-256`), which means year-4/5 material for a profile without a
   school year. It stops only after three misses at the lowest year tried (`calibration.ts:166-172`).
6. **Age has no input.** A profile without a school year is given `schoolYear = LAST_SCHOOL_YEAR`
   (`apps/app/src/learning/engine.ts:117-118`). As a result, fluency for facts is 3.5 s for a 6-year-old
   (`model.ts:178-181`, `config.ts:92`), calibration length is 15 items, and the gentler young target p* never
   applies (`traits.ts:309-312`).
7. **None of this is simulated.** `tools/sim/src/run.ts:34` uses only the mathematics packs. Students' frontiers
   are drawn around their school year (`run.ts:92-94`). There are no profiles without a school year, no beginners
   at zero, no area without a school year, and no target for facts. PLAN principle 8 ("verifiable intelligence")
   does not cover the stated goal.

### (b) Beginner at absolute zero, theory whenever a skill is new

1. **Theory depends on which slot picked the skill.** It is shown only for `choice.startsBlock`
   (`SessionScreen.tsx:138-142`), which is set only in the Learn slot and goal paths (`scheduler.ts:714,779`). New
   skills also arrive without theory through other routes:
   - Stretch's "look at something new" (`scheduler.ts:335-345`), with only *half* the prerequisites in place.
   - Session start, the easier-item rule and closing, through the Confidence pool, which admits unsatisfied skills
     whose easiest level is ≥ 0.85 (`scheduler.ts:295`).
   - The fallback (`:757-764`).
   - Playlists, which use `script` and so skip it (`SessionScreen.tsx:139`).
2. **"Taught" is not remembered.** The list lives only in the session (`SessionScreen.tsx:90,142`), and "new"
   means `practice === 0`. After the first item a skill is never introduced again, except through the
   three-misses offer, which also parks the skill (`scheduler.ts:828-835`).
3. **Topic and skill practice skip theory for inferred-secure skills.** `theoryFor` filters out skills at
   "secure" or above (`PracticeScreen.tsx:227-233`). Combined with (a)1, a beginner who skipped calibration gets no
   theory.
4. **The first item of a new skill is a test item, not a worked example.** `chooseLevel` picks the level closest
   to p* (`scheduler.ts:471-501`). For a beginner with θ well below level 0, that is level 0 at P ≈ 0.2. There is
   no item kind for a worked or pre-filled example. PLAN 8.3 says twins are "partly pre-filled when ability is
   low", but `twinChoice` only lowers the level (`scheduler.ts:521-543`).
5. **Skips and "Not learned yet" in the feed teach the model nothing.** A skip changes only `traits.skip`
   (`skip.ts:72-74`), and "Not learned yet" exists only in calibration (`engine.ts:148-149`,
   `packContent.ts:221`). A beginner who skips everything stays where the prior put them.

### (c) Vocabulary word by word with growing intervals (details in finding 1)

1. **Due words are not served on time.** Which word is asked is decided by a random draw: the deck generator picks
   a random card (`pack-sdk/src/deck.ts:151`), the app makes 12 draws (`packContent.ts:196`), and the engine takes
   the lowest recall among them (`pick.ts`). For a deck of 200 cards, a given due card shows up in about 6 % of
   deck items.
2. **New words beat due reviews.** `NEW_FACT_RECALL = 0.85` (`facts.ts:406`) is below `FACT_RETENTION = 0.9`
   (`config.ts:102`). A word that has just fallen due (recall ≈ 0.9) loses to any unseen word, and there is no cap
   on new words per day.
3. **The number of due words does not affect how often the deck comes.** `isReviewDue` is a boolean per skill
   (`scheduler.ts:172-182`), and Mix's due score uses only the procedure ladder's overdue days, which is 0 for a
   fact skill without `review` (`scheduler.ts:256-258`). Mix also requires `practice > 0` (`:254`).
4. **A deck counts as "mastered" after a handful of words.** `meetsMastery` uses skill-level θ, the last 3 scores
   and 4 top-level attempts (`model.ts:190-209`). Once mastered, the deck leaves Learn (`scheduler.ts:210`) and
   moves onto the 1/3/7/16-day procedure ladder (`learner.ts:195-197`), next to the per-card FSRS schedule. One θ
   per deck (`learner.ts:114`) says nothing about the next word.
5. **No learning steps within a session.** FSRS runs with `enableShortTerm: false, numRelearningSteps: 0`
   (`facts.ts:331-344`). A missed or brand-new word gets no "again in a few items"; it comes back only if the
   random draw happens to pick it.
6. **Recognition and collecting are weak signals.** Deck items are 3-option multiple choice
   (`deck.ts` answer `kind: 'choice'`), and a card counts as collected after the first correct first try
   (`learner.ts:171`), so a lucky guess collects it. There is no typed-recall form on the card schedule.
7. **The hot loop grows with every word.** `hasDueFact` scans every fact key by prefix, per skill, on every
   `nextItem` (`scheduler.ts:164-170`).

### What would close these gaps (shape only; the details are in findings 1, 5 and 6)

- One estimator per area with `sd`. Probe items run as a feed rule while `sd` is high, interleaved and spread over
  sessions. The free prior is centred at the *bottom* of the area's year range, wide, on a 0–15 grid. "Skip" never
  writes `calibrated`. Unasked skills are "unknown", not "inferred secure", until a response says otherwise. Feed
  misses propagate to prerequisites (lower their ceiling) the way calibration does.
- `SkillState.introduced`, with the engine emitting a lesson step before the first problem of *any* new skill,
  whatever the slot. For a new skill with P(level 0) below a threshold, the first problem is a worked or
  pre-filled example.
- Per-card scheduling in the engine: `nextCard` serves due cards first, then new cards in deck order with a daily
  cap and in-session relearn steps. Generators accept the card. Deck mastery comes from card states. The review
  ladder and θ-mastery are dropped for kind `fact`.
- Simulator targets for: a profile without a school year starting at zero (placed within ±1 year), an advanced
  learner at year 14, theory before the first item of every new skill, and per-card retention ≥ 0.85 at the due
  day for a 300-card deck.
