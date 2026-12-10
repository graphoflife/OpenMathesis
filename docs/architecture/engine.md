# `@openmathesis/engine`

The learning engine (PLAN.md section 8): learner model, review, the feed scheduler, calibration,
goals, traits and the progress summaries for the overview pages. The algorithm and every constant are
in [specs/engine.md](../specs/engine.md).

**Status:** phase 2. Verified by unit tests (`packages/engine/src/*.test.ts`) and by the simulator
targets ([sim.md](sim.md), `pnpm sim`, a CI step). The app wiring (feed, calibration, summary and
overview screens) is the next step of phase 2.

## Rules

- Pure TypeScript (`tsconfig.pure.json`, lint layering): no DOM, no React, no `Date.now()`, no
  `Math.random()`. The caller passes `EngineContext` (`now` in ms, local `day` number, `schoolYear`,
  undefined for a profile without one) and a seeded `Rng` from `@openmathesis/core`. Whether an area
  follows the school year is one rule, `expectedYear(curriculum, ctx, area)`: the year when the area
  is `anchored`, undefined without a year or for a subject with its own levels such as Dutch (the
  caller of `curriculumFromOutlines` names those subjects). `isExpected` says which skills the
  overall progress counts. The app asks the same two functions instead of keeping copies.
- Every function returns a new state; nothing is mutated. The learner state, session state, calibration
  state and attempts are plain JSON, so the app stores them in IndexedDB as they are.
- The engine never sees content: it works on the `Curriculum` built from the packs (ids, years,
  prerequisites, level difficulties, input formats). Problems are generated and checked by the app with
  the pack SDK; the engine only learns the outcome (`Attempt`).
- Dependencies: `@openmathesis/core`, `@openmathesis/pack-sdk` (types and `curriculumFromPacks`),
  `ts-fsrs` 6.0.1 (MIT; its dependency `srs-kit` is BSD-3-Clause).

## Modules

| Module | Exports | Notes |
|---|---|---|
| `config.ts` | all constants (as `config`), `Slot`, `Challenge` | The only place to change a number. |
| `types.ts` | `Curriculum`, `EngineContext`, `Attempt`, `LearnerState`, `SkillState`, `Traits`, `Goal`, `SessionPlan`, `SessionState`, `Choice`, `CalibrationState`, … | All JSON. `LearnerState.v` is the schema version. |
| `curriculum.ts` | `curriculumFromPacks`, `buildCurriculum` (with the decks' card ids, `Curriculum.decks`), `ancestors`, `descendants`, `skillOfTag`, `isPracticable`, `topCoreIndex`, `isTopLevel` | Renders a level-0 sample of each generator once (in English) to learn its input format. |
| `model.ts` | `thetaOf`, `predictAt`, `pTop`, `scoreOf`, `meetsMastery`, `skillLevel`, `skillStatus`, `satisfiedSet`, `priorTheta`, `stepSize`, `effectiveCount` | The learner model of the spec, section 2. |
| `learner.ts` | `newLearner`, `recordAttempt`, `recordExpansion`, `setChallenge`, `setDriftOff`, `setGoal`, `removeGoal`, `openGoals`, `goalSkills` | `recordAttempt` returns the new state, events (mastered, shaky, recovered, reviewed, level change) and the score. |
| `review.ts` | `startReview`, `passReview`, `failReview`, `isDue` | The ladder. |
| `facts.ts`, `pick.ts` | `reviewFact`, `factGrade`, `factRecall`, `factDue`, `factKey`, `pickFact` | ts-fsrs FSRS-6 with `numericChrono` (time in days since the last review); cards stored as plain fields. `FactState.known` is the first right answer at the first try (a deck's card is collected from then on). Deck cards are facts of the deck skill. |
| `traits.ts` | `newTraits`, `targetP`, `driftOf`, `traitsAfterAttempt`, `traitsAfterSession` | Including the closed-loop term `steer` and the personal `gain`. |
| `scheduler/` | `startSession`, `nextItem`, `afterAttempt`, `isClosing`, `sessionProgress`, `goalStatus`, `itemsToSecure`, `isReviewDue`, `daysPerWeek` (re-exported by `index.ts`) | Spec section 4 and 5. `session.ts` lifecycle and scope; `rules.ts` the rules of `nextItem` as an ordered list of functions over one `Pick` context (closing, twin now, relearn, later twin, easier, block, start, overdue review, goal), then the slot draw; `candidates.ts` the slot candidates; `goals.ts`; `level.ts` generator and level; `next.ts` `nextItem` with the card (words.ts) and "Wörter wiederholen"; `after.ts` `afterAttempt`. |
| `calibration.ts` | `areasToCalibrate`, `startCalibration`, `nextCalibrationItem`, `recordCalibration`, `finishCalibration`, `posterior`, `maxCalibrationItems` | Grid posterior; an optional starting point narrows the prior. |
| `progress.ts` | `summarizeProgress`, `summarizeSession`, `endSession`, `cardCollected`, `collectedCards` | What the overview pages and the session summary show; cards collected per topic and area for decks ([decks.md](../specs/decks.md)). |
| `exams.ts`, `calendar.ts` | `suggestExamDates`; `dayOf`, `dateOf`, `schoolYearStart`, `yearFraction` | Swiss school year in teaching weeks. |
| `codec/` | `frame`, `unframe`, `kindOf`, Base45, `crc16`, `hash16`, `BitWriter`/`BitReader`, `codecIndex`, `buildExport`, `encodeExport`, `decodeExport`, `exportBand`, `attentionList`, `CodecError` | QR codes between devices ([export-codec.md](../specs/export-codec.md)). UTF-8 by hand, so it also runs without `TextEncoder`. Every payload's layout is written once as a schema of fields (`schema.ts`: `uint`, `bool`, `oneOf`, `label`, `optional`, `list`, `struct`, `map`, `valid`, `hexId`), each of which both writes and reads, so encoder and decoder cannot drift; the export's topics follow `exportBand` between two schema parts. |

## How the app drives it

```ts
const curriculum = curriculumFromPacks(packs)            // once at start-up
let learner = stored ?? newLearner(curriculum, ctx)      // a lost state is just a new learner
for (const area of areasToCalibrate(curriculum, learner)) {
  let cal = startCalibration(area, ctx)                  // or with a class starting point
  while (!cal.done) {
    const item = nextCalibrationItem(curriculum, cal, rng)
    // … show it, with "Not learned yet" after 4 s …
    ;({ learner, calibration: cal } = recordCalibration(curriculum, learner, cal, attempt, ctx))
  }
  learner = finishCalibration(curriculum, learner, cal, ctx)
}
let session = startSession(curriculum, learner, { mode: 'timed', minutes: 15 }, ctx)
while (!session.over) {
  const choice = nextItem(curriculum, learner, session, ctx, rng)
  // … generate the problem from choice.generator / choice.level, show it, check the answer …
  const out = recordAttempt(curriculum, learner, attempt, ctx)
  learner = out.learner                                  // save after every item
  session = afterAttempt(curriculum, session, choice, attempt, out.s).session
}
learner = endSession(curriculum, learner, session, ctx, false)
const overview = summarizeProgress(curriculum, learner, ctx)
```

## Tests

- `model.test.ts`: prior, prediction with guessing floor and slip, scores, mastery, levels, calendar.
- `learner.test.ts`: θ, G and gain updates, counters and misconceptions, facts, review ladder, traits
  (drift, closed loop).
- `scheduler.test.ts`: every rhythm rule, recovery after a failure, format rule, closing, timed sessions,
  reviews, goals and their pacing.
- `calibration.test.ts`: posterior, starting point, first-try counting, placement, propagation.
- `progress.test.ts`: summaries, topic levels, snapshots, session summary.
- The fixture (`fixture.test-util.ts`) is a seven-skill curriculum in two areas with a transparent skill.
