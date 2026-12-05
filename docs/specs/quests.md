# Quests, the director, money and the quest QR

How a quest is chosen, how its tasks are bound to skills, what a student earns, what is stored and how
a teacher shares a quest. Code: `packages/world` (pure: no DOM, clock and RNG injected). Design:
[architecture/world.md](../architecture/world.md); formats: [world-pack.md](world-pack.md).

## 1. Principle: the world asks the same scheduler as the feed

Every learning task in the world is one item of a normal engine session. When a quest step with
`kind: 'task'` is reached, the director calls the scheduler's `nextItem` with the student's learner
state and the world session, exactly as the feed does. The choice `(skill, generator, level)` is what
the student learns next; the quest only decides **where** and **in which story** it is asked. So the
world teaches the same skills at the same moments as the feed, reviews come when due, goals and the
teacher's plan apply, and the attempt goes into the learner model unchanged. The simulator's world
mode (section 7) checks this.

## 2. Choosing a quest (`offerQuests`)

Input: the world (installed world packs), the curriculum, the learner, the engine context, the
student's world state and a seed. Output: two or three quest offers for the quest board of a place
("Wer braucht Hilfe?"), never more, never a deadline.

1. Candidates: templates whose `years` contain the student's school year (a free profile: all), whose
   giver stands in the student's current region, not among the last five templates done.
2. Weight: 1, plus 2 for every station of the template that has a native situation for one of the
   skills the scheduler would pick now (`learnCandidates` top 6 and the skills with a due review),
   plus 1 if the template's places were not visited in the last three quests.
3. Draw without replacement with the seeded RNG (`offer:<day>:<count of quests done>`), so the board
   stays the same while the student walks around and changes after a quest.

The student may take any offer or none, and leave a quest at any time; a left quest can be resumed
from the board or dropped without any loss.

## 3. A quest instance

```ts
QuestState = {
  template: string, seed: string,   // the seed of the instance: numbers of the tasks
  step: number,                     // index of the current step
  task?: BoundTask,                 // the bound task of the current step, once reached
  started: number,                  // day
  shared?: { policy: 'same' | 'own', code: string }  // from a teacher's quest QR
}
BoundTask = { skill, generator, level, situation?: string, situationLevel?: number, slot, reason, p, n }
```

Also stored: `solved`, the problems of the current task step that are over.

```ts
```

That is all that is stored. A quest is reproduced from its template, its seed and the learner state.

## 4. Binding a task (`bindTask`)

1. `choice = nextItem(curriculum, learner, session, ctx, rng)`; `rng` is seeded from the quest seed
   and the step: `quest:<seed>:<step>:<attempts in the step>`.
2. Native situation: among the situations of the step's station whose `skill` is `choice.skill`, take
   the first (by id). Its level is the one whose `b` is nearest to the `b` of the chosen generator's
   level (ties: the easier one).
3. Otherwise a **generic frame**: the station's person (or the giver) asks the chosen generator's
   problem in a speech bubble: "Kannst du mir helfen?" The task is the feed's problem as it is.
4. If `nextItem` returns nothing (no practicable skill), the step becomes a short visit and is done
   when the student talks to the person. It still gives its things (`step-done` carries `gives`).

**Problems per step.** A task step asks `problems` problems (1–3, default `TASK_PROBLEMS` = 2), each
bound anew with `n` = 0, 1, …: helping at a station is a few small jobs. Its `gives` comes after the
last one. Two is the default because walking and talking cost time that teaches nothing: with one
problem per station the simulator's learning per minute was 0.80 of the feed, with two it is about
0.87 (decision log, W1).

The instance seed of the problem is `quest:<seed>:<step>:<n>` (`n` counts problems within the step,
so a second problem after a miss has new numbers).

**Attempts.** The attempt is recorded as in the feed (`recordAttempt`, `afterAttempt`) with the
chosen generator and level, also when a situation asked it: the situation is the same skill at the
same difficulty, and the model's level calibration stays with the generator. The attempt carries
`context: 'world'` in the app's attempt log, nothing else changes; export and dashboard see a normal
attempt.

**When a task is done.** A problem is over: solved at the first or second try,
or solved with the worked solution after two misses; the step is done when its last problem is over.
A missed problem is not repeated in the step: the
quest goes on (the scheduler brings the skill back later, as in the feed). Nothing is lost.

## 5. Money and things (`economy`)

- Money is counted in **rappen** (integers). Shown as "Fr. 3.50".
- **Pay follows effort, never speed, never a penalty**:
  - every finished task: 50 rappen;
  - plus 50 rappen when the student kept going after a wrong answer or used a hint and then
    solved it (persistence);
  - finishing a quest: the template's `reward.money` and `reward.items`.
  - A wrong answer, a missed task, leaving a quest: 0, nothing is taken away.
- **Spending**: things sold at places (`sold`) at their price; only if the student has enough. Food can
  be eaten (a little animation); decor can be placed in the room. No real money, no random draws, no
  trading.
- **Quest items**: a step's `gives` and a quest's reward go to the inventory. `make` steps use a recipe's
  inputs from the inventory and add its output; `give` steps hand an item to a person. The validator
  guarantees the items are there (world-pack.md).

## 6. World state (`reduceWorld`)

```ts
WorldState = {
  v: 1,
  region: string, place?: string, at: { x, y },   // tile position
  money: number,                                   // rappen
  inventory: Record<itemId, number>,
  quest?: QuestState,
  done: Record<templateId, number>, recent: string[],  // last templates, newest first (max 5)
  room: { item, x, y }[],                          // decor placed in the student's room
  visited: string[],                               // places of the last three quests
}
```

A pure reducer applies actions: `move`, `enter`, `leave`, `start-quest`, `bind-task`, `task-done`
(with the result, which pays), `activity-done`, `make`, `give`, `step-done`, `drop-quest`, `buy`, `eat`,
`place`, `take`. Every action that would break a rule (pay more than one has, give a thing one does
not have) leaves the state unchanged. The state is stored per profile (`profile.world`).

## 7. Simulator: world mode

`pnpm sim` runs the simulated students of the feed through quests: each task is bound as in section 4,
walking costs 20 s per step. Targets: every template of the installed world packs can be finished by
every simulated student (no step without a task or a reachable station); learning per minute (secure
skills per hour) in the world is at least 0.8 of the feed's.

## 8. The quest QR (`Q`)

A signed teacher code (same frame, class id, curriculum hash and signature as the other codes of
[export-codec.md](export-codec.md)):

| Field | Bits | |
|---|---|---|
| template | 8 + UTF-8 (≤ 40 bytes) | the template id |
| seed | 32 | the quest seed |
| policy | 1 | 1: everyone the same numbers (`same`), 0: each student their own (`own`) |
| goal | 6 | class goal: quests to finish together, 0 for none |
| picture | 4 | the class goal's picture (playground, garden, tree house, …) |

On a student's device the code starts the quest from the template with the seed (`same`), or with the
seed mixed with the profile id (`own`). Tasks are still bound to each student's level: "the same
numbers" means the same instance seeds where the level is the same. The class goal is shown as a
picture that grows with the class's quests on the teacher's device (counted from the exports); it never
shows who did how much.
