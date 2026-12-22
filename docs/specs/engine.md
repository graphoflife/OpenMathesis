# Learning engine: algorithm and constants

What `@openmathesis/engine` does, in the order a student meets it. PLAN.md section 8 is the design;
this page is the algorithm as built. Every constant lives in
[packages/engine/src/config.ts](../../packages/engine/src/config.ts) with a comment; the values below
are the ones the simulator targets were reached with (`pnpm sim`, [sim.md](../architecture/sim.md)).
Change a constant there only, and run `pnpm sim` afterwards.

The engine is pure: the caller passes the learner state, the curriculum, the time (`EngineContext`:
`now`, `day`, `schoolYear`) and a seeded RNG. Everything it returns is plain JSON.

## 1. Curriculum

`curriculumFromPacks(packs)` builds the `Curriculum` from the packs' skills, topics and generators:

- Skills with their year, tier, kind, prerequisites, dependents and generators. A skill without
  generators cannot be practised yet; it is *transparent*: satisfied when its own prerequisites are.
- Per generator: its levels with difficulty `b` (logits, relative to the skill) and the `extended` flag,
  the input format of its problems (for the format rule), the number of options of a single choice
  (guessing floor), and whether its instances name a fact.
- `bTop` per skill: the difficulty of the *top core level*, the hardest level not marked extended.
  The two hardest core levels count as "top levels" for mastery.

## 2. Learner model

**Abilities.** Each area has a global ability `G` in school years; each skill an ability `θ` in logits.
Before the student answers an item of a skill, `θ` comes from the prior `θ = 1.5 · (G − year)`
(`PRIOR_SLOPE`), held inside the bounds calibration inferred (section 6). The source is `own`,
`inferred` or `prior` (`thetaOf`).

**Prediction.** The chance of a first-try success at a level:

```
P = floor + (1 − floor − SLIP) · σ(θ − b)
```

with `floor = 1/k` for a single choice of k options (else 0) and `SLIP = 0.04` (careless errors: a 4PL
upper asymptote). Mastery and display levels use the ability itself, `pTop = σ(θ − bTop)`.

**Scores.** 1 for a first-try success without help; 0.5 for a second-try success or one after a hint;
0 for a miss (wrong twice), a solution the student opened, or "Not learned yet". A wrong answer faster
than 1.5 s (`GUESS_MS`) is a guess: half weight, guess counter. An answer picked from four options
(`format: 'choice'`, multiple choice) has half the weight too (`CHOICE_WEIGHT`), since one in four is
right by chance; the two halvings multiply.

**Update after a feed attempt** (`recordAttempt`):

```
θ ← θ + U · w · (s − P) + gain            (gain only while the skill is not mastered)
U = max(U_LEARNING, 1 / (1 + 0.05 · n_eff))   (U_LEARNING = 0.4; mastered skills: the formula alone)
n_eff = n · 0.5^(days since last practice / 45)
```

- `gain` is the student's personal learning gain per practice item (Additive Factors Model). It starts
  at `PRACTICE_GAIN = 0.05` logits and follows the residuals on skills being learned:
  `gain ← clamp(gain + 0.002 · w · (s − P), 0, 0.2)`. Without it the estimate trails a learning student
  by a logit; with a fixed value it runs ahead of slow learners.
- `G ← G + 0.4 · U_G · w · (s − P_G) / 1.5` (Elo step), where `P_G` is the prediction from the prior
  alone, with slip, and `U_G` uses the area's attempt count. (Without slip, as before phase 18 A, every
  careless error pulled G down: the simulator measured G 0.14 years low after 60 items, now 0.02.)
- **Spread** (PLAN.md 18 A): `AreaState.spread` is how unsure G is, in years: the level check's
  posterior deviation (`finishCalibration`), one year for an area placed from another area's check
  (`SHARED_PRIOR_SD`), the prior's deviation for an area placed without answers. While it is at least
  `PROBE_SPREAD` (0.45), a check (`Attempt.evidence`) moves G by a Glicko step when that is larger than
  the Elo step, and narrows the spread by the answer's information:
  ```
  spread'² = 1 / (1 / spread² + 1.5² · P_G (1 − P_G) · w)      G ← G + spread'² · 1.5 · w · (s − P_G)
  ```
  Practice does not narrow it: what was practised tells about the practice, not the placement.
- Checks (`Attempt.evidence`, see section 4) take `U = 1` like calibration items and do not count as
  practice or toward mastery; G moves with them. A test-out check (evidence `testOut`) solved at the
  first try at the top level raises θ to at least the "known" bound of the level check
  (`bTop + logit(0.8)`).
- A wrong answer whose misconception tag belongs to another skill lowers that skill by 0.3 of a miss.
- Calibration items take `U = 1` and do not count toward practice, traits or the gain.

**Mastery** (`meetsMastery`): `pTop ≥ 0.85`, at least 4 attempts at the top levels, the last 3 scores
all 1; skills of kind `fact` also need a median time of the last correct answers under the fluency
threshold of the school year (6 s in years 1–2 down to 3.5 s; never shown).

**Display levels** (`skillLevel`): mastered (on the review ladder and not shaky); otherwise from `pTop`:
secure ≥ 0.75, getting there ≥ 0.5, started below. A skill without own attempts shows an inferred
level (secure or getting there) when calibration inferred it, marked `inferred`, else not started.

## 3. Review

- **Ladder** for mastered skills: 1, 3, 7, 16, 35, 75, 150 days. A passed due review moves one rung
  up; a miss drops two rungs and marks the skill shaky (it shows as "refresh"). A shaky skill recovers
  when it meets the mastery rule again. Opening a sub-step of a mastered skill makes it due.
- **Facts** (times tables, number bonds): one ts-fsrs card per fact (FSRS-6, default weights,
  retention 0.9, maximum 365 days, no learning steps). Rating from score and time: miss → again,
  helped → hard, under half the fluency time → easy, under it → good, slower → hard. A skill of kind
  `fact` is due when one of its facts is due; `pickFact` draws the weakest of 12 candidate instances.
- **Grade by evidence.** A right answer chosen from options counts at most as Good, never Easy. Only
  the first answer of a day moves a card's FSRS state (`FactState.day`); later answers that day feed
  the in-session queue only.

### Words inside a session (`words.ts`, PLAN.md phase 18 C)

The engine, not the app, decides which card comes next. `nextItem` attaches `Choice.fact`:
`{ reason: 'relearn' | 'due' | 'review', fact }` or `{ reason: 'new', fact? }` (`factTarget`: the
weakest due card, else a new one if the budget allows, else the weakest seen card). A new card is the
next unseen one in the author's order of the level (`LevelInfo.facts`, from `GeneratorDef.factOrder`;
a deck lists its cards in the order of the pack file); without a list (number facts) `fact` is empty.
The app searches up to `FACT_SEARCH` (400) seeds for an instance that asks the named card, or one
whose card the student has not met for a `new` without a name.

- **New card.** In a language pack or a deck the app first shows it ("Neu für dich": the explanation
  steps, sound, not scored) and calls `introduceFact`. The card enters the relearning queue: asked
  after `RELEARN_GAP_ITEMS` (3) items and needed right `RELEARN_NEW_RIGHT` (2) times. At most
  `NEW_FACTS_PER_QUARTER_HOUR` (10) new cards per quarter of an hour (`NEW_FACTS_WINDOW_MS`), the
  first at once, and at most
  `MAX_INTROS_IN_A_ROW` (3) introductions in a row: then the earliest queued card is asked.
- **Relearning queue** (`SessionState.relearn`). A missed card comes back after 3 items and leaves the
  queue after one right answer; a right answer on a queued card that needs two sends it back after
  `RELEARN_LATER_ITEMS` (8). A waiting card is served before anything else except a review that is
  due, also after failures. No card repeats within `NO_FACT_REPEAT_ITEMS` (3). Three misses on a skill of
  cards offer its lesson but do not park the skill, and no twin item follows a missed card: the queue
  is the second chance.
- **Due before new.** While a card of the skill is due, no new card is offered. And while more cards
  of the session's skills are due than a quarter hour's budget (`backlogged`, 10), a new card of any
  skill gives way to the most forgotten due card: a backlog is worked off first.
- **Tight sets** (`GeneratorInfo.sets`, from `GeneratorDef.factSet`: the Dutch colours). A card waits
  while another of its set was asked within the last `NO_FACT_REPEAT_ITEMS` items, so the two are not
  mixed up with each other.
- **"Wörter wiederholen"** (`SessionPlan.words`): only due and queued cards of the plan's skills, the
  most forgotten first, at its top level; the session ends when none is left.
- `factEntries(learner, skills, now)` lists every card met (skill, fact, next review, due, known),
  due first, for the words page.
- **Writing follows recognising** (`follows.ts`, `SkillInfo.follows` from `SkillDef.follows`: a fact
  skill after the cards of one of its prerequisites). The prerequisite checks of the scheduler
  (learn, confidence, stretch, goals, the overview's status) read `Pools.opens`: the satisfied skills
  plus every followed skill with at least one known card (`openedByCards`). A new fact of the
  following skill must have its card known (`newFactAllowed`, passed to `factTarget`): the card
  `${cardPrefix}${fact}` or that of one of the fact's dotted parts; a fact without a card is free.
  When no new fact is allowed, `factTarget` falls back to the weakest seen fact as before.

**Fallback.** When no slot has a candidate, the scheduler takes the learning path (learn, then due mix,
then other mix, then any allowed skill), easiest first. It used to draw a random skill, which gave a
Dutch beginner B1 items.

## 4. The feed scheduler

`startSession(plan)` → repeatedly `nextItem` → the app shows the problem → `answerItem`
(`recordAttempt` and `afterAttempt` in one step; the answer to a check is marked as evidence) → … → `endSession`. A playlist's fixed
item becomes a choice through `scriptedChoice` (reason `script`, the predicted success of its level,
the lesson first for a skill not practised yet), so nothing made up enters the session. Plans: timed (5–45 minutes, default 15), rounds (default 10 items),
endless; each optionally inside a topic or a skill set.

**Target.** `p*` from the challenge setting (gentle 0.9, balanced 0.75, bold 0.6; balanced is 0.8 in
years 1–2), plus drift (section 7). The working target of Learn, Mix and Stretch is closed-loop:

```
target = clamp(p* + steer + 1.5 · (p* − success), p* ± 0.3)
steer  ← clamp(steer + 0.03 · (p* − first-try success), ±0.3)      after every feed item
```

`success` is the rolling first-try rate (moving average, weight 0.05). The easy slots and the rules
below sit above `p*`, so the rest of the feed has to sit below it; the integral term `steer` removes a
lasting offset that the proportional term only reduces. After a failure the target is at least 0.95;
in a rough patch (2 of the last 4 items not solved at the first try) at least 0.85.

**Rules, in order** (the first that applies chooses the item):

1. **Closing**: the last item of a timed or rounds session comes from Confidence at 0.92.
2. **Twin now**: after a solution was shown (miss or opened), the same generator with new numbers,
   at the same level unless P there is below 0.9 (then lower). It comes at once only when P ≥ 0.85;
   otherwise it waits (rule 3). A second twin comes 4 items later; up to 5 wait for the next session.
3. **Twins waiting** in the session (not right after a failure), at the level kept unless P is below
   the target − 0.1.
4. **Easier**: after two failures in a row, the easiest level (target 1) of the surest skill: the
   Confidence candidates, weighted 10 × P(easiest level), prerequisites of the failed skill preferred.
5. **Block**: a new skill is practised 4 items in a row first. After a failure the block pauses unless
   its easiest level reaches the raised target − 0.05. Two failures end the block.
6. **Start**: the first item of a session comes from Confidence at 0.92.

**Check before building on the prior** (PLAN.md 18 A, like ALEKS's progress check): when the slot
draw or a goal picks a Learn skill whose prerequisite counts as known from the prior alone (no own
answer, no review, no floor from a harder skill answered right in the level check), that
prerequisite comes first as a `check` item. `answerItem` records it like a
level-check answer (`Attempt.evidence`: a large step on θ, no practice; G moves), it has no lesson and
no twin, and the simulator does not count it as a feed item. Passed, the skill has its own evidence;
missed, it becomes a skill to learn, with its lesson.

**The level check goes on in the feed** (rule 6c, `probe`, PLAN.md 18 A): while an area's spread is at
least `PROBE_SPREAD` (0.45 years), every third item is a check on a skill of that area never answered,
the one whose top level the learner masters with even odds by G, served at the level of P = 0.5
(`PROBE_P`). It tells the most about G, which then moves by the Glicko step (section 2). A learner
placed two years too low or too high from a starting guess is placed right within 30 feed items
(section 9).

**Test-out** (rule 1b, `testOut`, PLAN.md 18 A): "Kenne ich schon" on a new skill's lesson
(`testOut(session, skill)`) serves `TEST_OUT_ITEMS` (2) checks (reason `testOut`) at the skill's top
level. Both right:
θ is at least the known bound, the skill counts as secure and the feed moves on. The first miss ends
it; the skill is learnt as usual and its lesson comes again, since checks are not practice.

**A skill's first item** (PLAN.md 18 B), whichever rule above chose it (`firstOfSkill` in
`scheduler/next.ts`): when the learner has not practised the skill in the feed, the choice carries
`lesson` if the skill has one (`SkillInfo.lesson`, from the packs' lessons). With a predicted success at
the top level below `LESSON_SHORT_P` (0.6) it is `full`: the item moves to level 0 of its generator and
is `guided` (the app opens its first hint or step); otherwise `short` (the gist of the lesson) and the
level stays. Twins and cards are never first items. The app shows the lesson once per session.
6b. **Overdue reviews** (due before today) come every other item, oldest first, so none waits longer
   than two sessions.
7. **Goals** (section 5) take their share.
8. **Slot draw**: Learn 0.5, Mix 0.35, Confidence 0.1, Stretch 0.05. Mix grows by 0.05 per due review
   up to 0.6 (Learn shrinks by the same). Then a skill inside the slot by softmax (temperature 0.6),
   then the level whose P is closest to the slot's target, by softmax over −|P − target| (temperature
   0.04, a little jitter).

**Slots.**

- *Learn*: frontier skills (prerequisites satisfied, not mastered, not already secure without
  practice). Score: earlier skills first (−1.2 per school year above the earliest candidate), started
  ones +1, −1.5 per year beyond the next school year, and −10 per unit of P by which the target is out
  of reach (hardest level still easier than target + 0.05, or easiest level harder than target − 0.05).
- *Mix*: due reviews first (longest overdue, shaky first). Otherwise skills already practised: idle
  time, shaky +1.5, −4 per unit of P by which the easiest level is below 0.75, −5 per unit by which the
  hardest is above target + 0.05. Excludes the last item's skill and the block skill.
- *Confidence* (target 0.92): satisfied skills, or any skill whose easiest level is at least 0.85.
  Score: 2 × recent success + P(easiest) + 0.5 when already in this session.
- *Stretch* (target min(target, 0.6)): skills calibration only inferred (P between 0.3 and 0.92), or a
  first look at a skill with half of its prerequisites satisfied, at most 1.5 years ahead. Puzzle skills
  (`puzzle: true`: number walls, arithmetic triangles, operative series) whose prerequisites are all
  satisfied come here too, also when known, at most once a session; they score 0.5 (`PUZZLE_SCORE`),
  probes 0, a first look −0.5.
- **After a failure**, Learn and Mix offer only skills whose easiest level reaches 0.9; Stretch and the
  twins carried from the last session wait.

**Format rule.** No more than 3 items in a row with the same input format when another is possible:
slots and skills offering another format are preferred, then levels of another generator.

**After an attempt** (`afterAttempt`): the block counts down; 3 misses on one skill in a session park
it and offer its lesson; a shown solution queues a later twin; endless sessions get a break hint every
15 minutes; once per session, when accuracy of the last 6 items falls 0.25 below the first 6 after at
least 10 minutes, a gentle "tired?" hint. Hints never block.

## 5. Goals and exam dates (PLAN.md 8.9)

A goal is a set of topics (optionally some of their skills) with a due day, from the student or (phase
5) the teacher. It is met when every practicable goal skill is secure or mastered from the student's
own answers.

- `itemsToSecure(skill)`: 0 when met; 5 to confirm an inferred level; otherwise the logit gap to
  P = 0.75 at the top core level divided by the personal gain (at least 0.02), at least 30 (about what
  simulated students need from first practice to secure on the full number strand).
- `goalStatus`: need = items of the open goal skills plus their unsatisfied practicable prerequisites;
  pressure = need ÷ (practice days left × 20 items), practice days from the last four weeks (3 per
  week until two weeks are known).
- Rule 7 serves the goal with probability `clamp(pressure, 0.3, 0.8)`: open goal skills whose
  prerequisites are there, otherwise the frontier on the way to them (earliest first). In the last 3
  days before the due day, with every skill met, it revises them at 0.3.
- `suggestExamDates(curriculum, schoolYear, day)`: for each topic with skills in that school year, a
  date at the year fraction of its last skill + 0.08 (at most 0.95), counted in teaching weeks (school
  year from the Monday on or after 11 August, holiday weeks 7, 8, 19, 20, 26, 34 and 35 skipped).

## 6. Calibration

`startCalibration(area, ctx, start?)` → `nextCalibrationItem` → `recordCalibration` … →
`finishCalibration`.

- A grid posterior over G from 0 to 15 school years (step 0.05; the last school year of a Gymnasium
  or a language's top level). The prior is normal around the school
  year plus the part of the year already past, standard deviation 1.5 years, or around a given starting
  point (a class QR, phase 5) with its own, narrower deviation (at least 0.4). Only the answers decide
  where the student stands; the prior only makes it faster. Without an expected year (`expectedYear`
  undefined: a profile "ohne Klasse", or an area of a subject with its own levels) the prior is centred
  on year 5 (`FREE_PRIOR_G`) with deviation 2.5 years (`FREE_PRIOR_SD`), unseen areas start there too
  and nothing is marked "later"; without a school year every skill counts as expected
  (`isExpected`), and fluency times and the target success are those of the oldest year.
- Each response counts as a first-try success or not (P predicts the first try; counting a second-try
  success as half would place students too high).
- Items: the first 2 aim at P = 0.75, then 0.5, preferring skills not asked yet. Stop after 12 items in
  years 1–2 or 15 otherwise, or when the deviation is below 0.4 after at least 6 items, or after 3
  misses in a row at the lowest year tried. "Not learned yet" is enabled after 4 s and counts as a miss.
- `finishCalibration` sets G and propagates through the graph: a success lifts every prerequisite to at
  least P(top) = 0.8 (floor), a miss caps every dependent at 0.3 (ceiling). These bounds hold until the
  student's own answers replace them; they show as inferred levels.
- Losing the saved state costs one calibration (PLAN.md 8.5); "Find my level again" runs one anytime.
- `startFromZero(curriculum, learner, area, ctx)` ("Ich fange bei null an", user 2026-12-10) places the
  area without a test: G is half a year (`ZERO_BELOW_FIRST_SKILL`) below the earliest skill the area
  builds on, its own or a prerequisite in another area (decimals build on the numbers of year 1, so a
  beginner's decimals are not placed at year 5), as a finished calibration. Nothing counts as known;
  the feed begins with the first skills and their lessons.
- `startCalibration(area, ctx, start?, ahead?)`: with `ahead` ("Ich kann schon viel") the check starts
  one spread above the usual guess.
- `placeLike(curriculum, learner, area, ctx, from, start?)` (one check per subject, PLAN.md 18 A): the
  subject's other areas move from their own starting guess by as much as the answers moved the checked
  area, never below their zero, with a spread of one year (`SHARED_PRIOR_SD`). The feed's checks then
  finish the job (section 4). The app's `CalibrationFlow` places them when the first area ends or the
  check is stopped; it offers "Ich fange bei null an" after two "Noch nicht gelernt" in a row.
- `placeUnasked(curriculum, learner, area, ctx, start?)` places an area the student never reached
  because the level check was stopped: a teacher's starting point or the school-year prior as before,
  but a free area starts from zero, so that a guess never marks skills as known.

## 7. Traits (PLAN.md 8.7)

Moving averages per item (weight 0.05): first-try success, hints, solutions the student opened, misses,
skims, guesses; per session (weight 0.2): minutes, quitting right after a miss, fatigue. Also `steer`
and `gain` (above). Drift of `p*`, within ±0.05, after 30 items:

- gentler by 0.3 × the excess of quitting after a miss over 0.15, of opened solutions over 0.15, and of
  guesses over 0.1;
- 0.03 more challenge after 100 items for a student who needs no help (hints + opened solutions under
  0.05), does not quit after misses, and leaves fewer than 10 % of problems unsolved.

The student sees all of it on "How I learn" and can switch the drift off or pick another challenge.

### Skipping (PLAN.md 8.4)

Code: `packages/engine/src/skip.ts`. A skip is no answer: the skill's estimate does not move, only the
skip rate `Traits.skip` (moving average, weight 0.05), which the export carries to the teacher. The
limit per student (`SkipLimit`, set by the teacher's personal code R) is 0 free (default), 1 somewhat,
2 strictly limited or 3 not possible. `expectedMs(curriculum, generator, level)` estimates how long a
first answer takes: by input kind (choice 15 s, number 25 s, fraction 40 s, expression or equation
60 s, ink 40 s, other 30 s), times 1 + 0.25 × level; fact skills 8 s. `skipRule(limit, expected,
served, skipped)` opens the button after a share of that time (0, ½, 1, never) and allows one skip per
4 (limit 1) or 10 (limit 2) problems served, plus one. A teacher practising has no limit. The button
appears only before the first answer to a problem.

## 8. Progress (PLAN.md section 12)

`summarizeProgress` returns per skill, topic and area: level, inferred flag, status (locked, ready,
learning, mastered, shaky), refresh marker, "next for you", counters, and per topic its progress
(share of practicable skills secure or better), the topic level (the highest level reached by at least
75 % of its practicable skills), a 12-week trend from weekly snapshots, and its open goal.
`endSession` updates the session traits, keeps up to 5 twins for the next session and writes the
weekly snapshot; `summarizeSession` lists what was mastered and what improved.

Decks (Lernkarten, [decks.md](decks.md)): a topic with a deck gets `cards: { collected, total }`, an
area the sum of its topics. A card is collected once its fact was typed right at the first try, or
chosen right on a later day than it was first met (`FactState.known`, set once by `recordAttempt` and
never removed). A fact skill that lists its cards (a deck, or `LevelInfo.facts` of its core levels: `skillCards`) is
secure or mastered only when also `MASTERY_DECK_SHARE` (90 %) of them have a stability of at least
`MASTERY_CARD_STABILITY_DAYS` (21 days) (`cardCoverage`). Counts only: no ranking, no
percentage, nothing taken back.

## 9. Simulator targets

`pnpm sim` runs simulated students through this engine and fails when a target is missed (PLAN.md 8.8
and 8.9). Values at the time of writing:

| Target | Required | Reached |
|---|---|---|
| First-try success within ±0.05 of the student's own `p*` after 30 items | ≥ 90 % of students | 95.0 % |
| Calibration within ±1 school year after at most 15 items | ≥ 85 % | 96.8 % |
| Within ±0.5 school year after 60 further feed items | ≥ 85 % | 86.8 % |
| Items to master a target set, engine ÷ random order | ≤ 0.75 | 0.40 |
| Due reviews served within two sessions | 100 % | 100 % |
| Sessions with three or more failures (not solved at the first try) in a row | < 5 % | 3.3 % |
| Feasible goals met by the due day (next topic, two weeks) | ≥ 85 % | 90.9 % |
| Every first item of a skill with a lesson comes after it | 100 % | 100 % |
| A true beginner's first 10 items from the lowest year band (maths and Dutch, with and without a school year) | ≥ 95 % | 100 % |
| Placed two years too low (spread one year), within a year after 30 feed items | ≥ 85 % | 95.0 % |
| Placed two years too high (spread one year), within a year after 30 feed items | ≥ 85 % | 90.0 % |
| Missed cards asked again in the same session (words) | ≥ 95 % | 100 % |
| New cards per quarter of an hour | ≤ 10 | 10 |
| New cards while more of two 200-card lists are due than a quarter hour's budget (60 days) | 0 | 0 |
| Days a 200-card list counts as mastered with fewer than 80 % of its cards stable | 0 | 0 |
| A word asked to be written before its picture card is known (Dutch greetings, 10 days) | 0 | 0 |
| Writing starts before the whole picture deck is mastered | ≥ 90 % | 100 % |

Measured on the full number strand (phase 4, 123 skills with generators). The goal target draws 160
students, of whom about 15 have a feasible goal, so one goal moves it by six points.
On the other seed sets (`pnpm sim --seed a|b|c`) every target held except, by one goal or a tenth of a
point: feasible goals 83.3 % (a) and 81.3 % (b), runs of failures 5.0 % (c).
