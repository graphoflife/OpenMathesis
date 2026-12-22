# `tools/sim` (`@openmathesis/sim`)

The simulator of PLAN.md 8.8: simulated students with a hidden true state answer the real engine's
choices on the real mathematics pack. It measures the engine against fixed targets and fails CI when
one is missed. The targets and the values reached are in [specs/engine.md](../specs/engine.md),
section 9.

**Status:** phase 2. `pnpm sim` (about a minute and a half) is a CI step; `tools/sim/src/sim.test.ts` is a smoke test
in the unit suite.

## Usage

```bash
pnpm sim                 # all targets, exit code 1 when one fails
pnpm sim --quick         # a quarter of the students, for a fast look while tuning
pnpm sim --seed a        # another set of students (robustness check)
```

Results are deterministic for a given seed set: every student has a seed (`success-17`,
`calibration-3`, …) that drives both the student and the engine's RNG.

## Simulated students (`student.ts`)

- True ability per skill: `θ* = slope · (frontier − year) + N(0, 0.5)`, slope uniform in 1.2–1.8 logits
  per school year, frontier around the school year (spread 0.7–0.8 years), clamped to the content.
- First-try success: `0.02 + (1 − 0.02 − slip) · σ(θ*_eff − b)`, slip 3–7 %; a second try succeeds
  with half that chance.
- Learning: a solved item raises θ* by `learnRate · 4 · P(1 − P)` (most at medium difficulty),
  learnRate 0.08–0.2; a missed item with its shown solution by half of `learnRate · (1 − P)`. Learning
  needs the practicable prerequisites (a gate that closes when they are not known).
- Forgetting: `θ*_eff = θ* − 0.25 · ln(1 + days / τ)`, τ starts at 5 days and grows with spaced success.
- Response times: facts get faster with P; other items about 12 s.
- Not modelled yet: hints, solutions opened on purpose, quitting and fatigue (simulated students never
  ask for help and always finish the session). The drift rules for those behaviours are covered by unit
  tests instead.

## Runs and experiments (`run.ts`, `targets.ts`)

A run is: calibration of the numbers area (calibration items do not teach), then one session of 20
items per school day, 40 s per item, starting on a Monday in November.

| Experiment | Students | What it measures |
|---|---|---|
| `successExperiment` | 120, years 3–7 | First-try success of items 31–330 against the student's own `p*`; sessions with three failures in a row. |
| `calibrationExperiment` | 200, years 1–8, not learning | G after calibration, and after three sessions (60 items), against the true frontier. |
| `efficiencyExperiment` | 40 | Items until 3–5 target skills are truly known (true P(top) ≥ 0.85): the engine inside the skills and their prerequisites, against uniformly random skill and level. |
| `reviewExperiment` | 30, 60 school days | Every review due at the start of a session is served within that session or the next. |
| `finishExperiment` | every template × every school year it is for | The quest is played to its end; a make or give step never lacks its things. |
| `worldLearningExperiment` | 40, years 1–9, 10 days of 20 minutes | The same students once in the feed, once in the world (walking 6 s per step, activities 30 s, choosing and thanks 10 s each). Learning is the growth of the stored true abilities from practice. Target: world ÷ feed ≥ 0.8. |
| `lessonsExperiment` | 40, years 1–8, half calibrated, 10 days | Every first feed item of a skill with a lesson carries `Choice.lesson`. Target: 100 %. |
| `placementExperiment` | 40 per cohort | True beginners from zero (maths and Dutch, with and without a school year): their first 10 feed items lie in the lowest year band. Students placed two years too low or too high from a starting guess with a spread of one year: G within a year of the true frontier after 30 feed items. Checks are evidence, not feed items. |
| `wordsExperiment` | 60, one fact skill, 60 items of 30 s | Cards in one session through the real engine (`Choice.fact`, `introduceFact`); a simple memory answers (shown or right raises recall, a miss drops it). Targets: ≥ 95 % of missed cards (not in the last 8 items) asked again in the same session; new cards per quarter of an hour ≤ the budget. |
| `wordListExperiment` | 12, two fact skills with 200 listed cards each, 40 items a day for 60 days | The same memory, fading overnight the less the more often a card was recalled. Targets: no new card while more cards of the two are due than a quarter hour's budget (189 without the backlog rule); no day on which a list counts as mastered with fewer than 80 % of its cards stable (11 with the old deck-only rule). |
| `followsExperiment` | 30, the Dutch greetings cards and their typing skill, 30 items a day for 10 days | The same memory on the real Dutch curriculum. Targets: no word asked to be written as new before its picture card is known; writing starts before the whole deck is mastered for ≥ 90 % of the students who write. |
| `goalExperiment` | 40 | A goal on the topic of the next skill above the frontier, due in 14 days. It counts when focused practice on that topic reaches it; the normal feed with the goal must then reach it too. Also run without the goal for comparison. |

The two world targets are reported as `INFO` and do not fail the run unless `VITE_PROTOTYPES=1` is
set: the village is switched off (PLAN.md phase 18 F).

## Files

| File | Contents |
|---|---|
| `student.ts` | `createStudent`, `answer`, `trueP`, `trueTop`, `effectiveTheta`, `normal` |
| `run.ts` | `newRun`, `calibrate`, `session`, the experiments |
| `world.ts` | World mode: `finishExperiment`, `worldLearningExperiment` |
| `words.ts` | `wordsExperiment`: relearning queue and new-card budget; `wordListExperiment`: backlog and list mastery; `followsExperiment`: writing after the picture cards |
| `lessons.ts` | `lessonsExperiment`: the lesson before every new skill |
| `placement.ts` | `placementExperiment`: beginners and misplaced students (uses the Dutch pack too) |
| `targets.ts` | `runExperiment(name, scale, salt)`: every experiment with its targets and thresholds |
| `cli.ts`, `worker.ts` | Each experiment in its own worker thread, two cores left free; `--times` shows how long each took |
| `cli.ts` | `pnpm sim` |
| `sim.test.ts` | Smoke test |
