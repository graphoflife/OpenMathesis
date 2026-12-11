/**
 * World mode of the simulator (PLAN.md phase W1, docs/specs/quests.md):
 * simulated students play quests of the village instead of the feed.
 *
 * - Every quest template can be finished by students of every school year it
 *   is meant for (the items a step needs come from earlier steps).
 * - Learning per minute in the world is not clearly below the feed: the same
 *   students get the same minutes once in the feed and once in the world,
 *   where walking, talking and activities cost time but teach nothing.
 */
import { createRng } from '@openmathesis/core'
import {
  afterAttempt,
  endSession,
  recordAttempt,
  startSession,
  type Choice,
  type ChoiceReason,
  type Slot,
  MS_PER_DAY,
} from '@openmathesis/engine'
import { worldPack } from '@openmathesis/pack-world-ch'
import {
  bindTask,
  cellOf,
  likelySkills,
  newWorldState,
  objectsOf,
  offerQuests,
  questSeed,
  reduceWorld,
  stepProblems,
  templatePlaces,
  worldIndex,
  type BoundTask,
  type ItemCount,
  type QuestTemplate,
  type WorldState,
} from '@openmathesis/world'
import {
  CURRICULUM,
  calibrate,
  ctxOf,
  newRun,
  nextSchoolDay,
  randomStudent,
  session,
  type SimRun,
} from './run.ts'
import { answer } from './student.ts'

export const WORLD = worldIndex([worldPack])
const REGION = 'village.region'

/** Time of one problem, as in the feed. */
const ITEM_MS = 40_000
/** Walking to a station and talking to the person (village paths are about 20 tiles, 6 tiles a second). */
const WALK_MS = 6_000
/** An activity (order, match): about half a minute, nothing recorded. */
const ACTIVITY_MS = 30_000
/** Choosing a quest from the board, the thank-you at the end. */
const QUEST_MS = 10_000

const choiceOf = (t: BoundTask): Choice => ({
  skill: t.skill,
  generator: t.generator,
  level: t.level,
  slot: t.slot as Slot,
  p: t.p,
  reason: t.reason as ChoiceReason,
})

function startState(): WorldState {
  const map = WORLD.regions.get(REGION)!.map
  return newWorldState(REGION, cellOf(objectsOf(map, 'spawn')[0]!))
}

interface Play {
  state: WorldState
  /** Templates that got stuck (a make or give step without the items). */
  readonly stuck: Set<string>
  quests: number
  tasks: number
}

/**
 * Plays quests for `budget` ms on the run's current day, then moves to the next
 * school day. An unfinished quest carries over to the next day, as in the app.
 */
function worldDay(
  run: SimRun,
  play: Play,
  budget: number,
  pick?: (o: QuestTemplate[]) => QuestTemplate,
) {
  const start = run.day * MS_PER_DAY + 15 * 3_600_000
  let used = 0
  let ctx = ctxOf(run.day, run.student.schoolYear, start)
  let s = startSession(CURRICULUM, run.learner, { mode: 'endless' }, ctx)
  while (used < budget) {
    ctx = ctxOf(run.day, run.student.schoolYear, start + used)
    if (!play.state.quest) {
      const offers = offerQuests(
        WORLD,
        play.state,
        ctx,
        likelySkills(CURRICULUM, run.learner, s, ctx),
      )
      const tpl = pick ? pick(offers) : offers[0]
      if (!tpl) break
      const done = Object.values(play.state.done).reduce((a, b) => a + b, 0)
      play.state = reduceWorld(play.state, {
        type: 'start-quest',
        template: tpl.id,
        seed: questSeed(`sim-${run.student.schoolYear}`, ctx.day, done),
        day: ctx.day,
      })
      used += QUEST_MS
      continue
    }
    const quest = play.state.quest
    const tpl = WORLD.quests.get(quest.template)!
    const step = tpl.steps[quest.step]
    if (!step) {
      play.state = reduceWorld(play.state, {
        type: 'quest-done',
        money: tpl.reward.money,
        ...(tpl.reward.items ? { items: tpl.reward.items } : {}),
        places: templatePlaces(WORLD, tpl),
      })
      play.quests++
      used += QUEST_MS
      continue
    }
    used += WALK_MS
    let pending: ItemCount | undefined
    switch (step.kind) {
      case 'task': {
        const problems = stepProblems(step)
        for (let n = 0; n < problems; n++) {
          const task = bindTask(WORLD, CURRICULUM, run.learner, s, ctx, quest, step.station, n)
          if (!task) {
            // Nothing to practise: a visit, the step still gives its things.
            if (step.gives) pending = step.gives
            break
          }
          play.state = reduceWorld(play.state, { type: 'bind-task', task })
          const choice = choiceOf(task)
          const a = answer(CURRICULUM, run.student, choice, run.day, ctx.now, run.rng)
          const out = recordAttempt(CURRICULUM, run.learner, a, ctx)
          run.learner = out.learner
          s = afterAttempt(CURRICULUM, s, choice, a, out.s).session
          run.feed.push(s.items.at(-1)!)
          const outcome = { result: a.result, hints: a.hints, solution: a.solution }
          const last = n === problems - 1
          play.state = reduceWorld(play.state, {
            type: 'task-done',
            outcome,
            ...(last && step.gives ? { gives: step.gives } : {}),
          })
          play.tasks++
          used += ITEM_MS
          ctx = ctxOf(run.day, run.student.schoolYear, start + used)
        }
        break
      }
      case 'activity':
        used += ACTIVITY_MS
        break
      case 'make': {
        const r = WORLD.recipes.get(step.recipe)!
        const before = play.state
        play.state = reduceWorld(play.state, { type: 'make', inputs: r.inputs, output: r.output })
        if (play.state === before) play.stuck.add(tpl.id)
        break
      }
      case 'give': {
        const before = play.state
        play.state = reduceWorld(play.state, { type: 'give', item: step.item, count: step.count })
        if (play.state === before) play.stuck.add(tpl.id)
        break
      }
    }
    if (play.stuck.has(tpl.id)) {
      play.state = reduceWorld(play.state, { type: 'drop-quest' })
      continue
    }
    play.state = reduceWorld(play.state, {
      type: 'step-done',
      ...(pending ? { gives: pending } : {}),
    })
  }
  run.learner = endSession(CURRICULUM, run.learner, s, ctx, false)
  run.day = nextSchoolDay(run.day)
}

/** Every template, played by a student of each of its school years: finished, never stuck. */
export function finishExperiment(salt = '') {
  let finished = 0
  let total = 0
  const failed: string[] = []
  for (const tpl of WORLD.quests.values()) {
    for (let year = tpl.years[0]; year <= tpl.years[1]; year++) {
      total++
      const rng = createRng(`${salt}finish-${tpl.id}-${year}`)
      const run = newRun(`${salt}finish-${tpl.id}-${year}`, {
        ...randomStudent(rng, [year, year], [0.5, 9.9], 0.5),
        learning: true,
      })
      const play: Play = { state: startState(), stuck: new Set(), quests: 0, tasks: 0 }
      // Ten minutes are plenty for one quest; only this template is picked.
      worldDay(run, play, 10 * 60_000, () => tpl)
      if (play.quests >= 1 && !play.stuck.size) finished++
      else failed.push(`${tpl.id}@${year}`)
    }
  }
  return { finished, total, share: finished / Math.max(1, total), failed }
}

/**
 * Sum of the stored true abilities over all skills: what practice built up.
 * Not θ after forgetting: forgetting starts with the first practice of a
 * skill, so that sum would punish touching more skills.
 */
function ability(run: SimRun): number {
  let sum = 0
  for (const id of CURRICULUM.skills.keys()) sum += run.student.theta.get(id) ?? 0
  return sum
}

/**
 * Learning per minute, world ÷ feed: the same students (years 1–9) get the
 * same minutes per day for `days` school days, once in the feed and once in
 * the world. Learning is the growth of the true abilities.
 */
export function worldLearningExperiment(students: number, days = 10, minutes = 20, salt = '') {
  let feedGain = 0
  let worldGain = 0
  let quests = 0
  let tasks = 0
  let feedItems = 0
  const budget = minutes * 60_000
  for (let k = 0; k < students; k++) {
    const rng = createRng(`${salt}world-${k}`)
    const options = { ...randomStudent(rng, [1, 9], [0.5, 9.9], 0.7), learning: true }

    const feed = newRun(`${salt}world-${k}`, options)
    calibrate(feed)
    const feedStart = ability(feed)
    for (let d = 0; d < days; d++) {
      const before = feed.feed.length
      session(feed, { mode: 'rounds', items: Math.floor(budget / ITEM_MS) })
      feedItems += feed.feed.length - before
    }
    feedGain += ability(feed) - feedStart

    const world = newRun(`${salt}world-${k}`, options)
    calibrate(world)
    const worldStart = ability(world)
    const play: Play = { state: startState(), stuck: new Set(), quests: 0, tasks: 0 }
    for (let d = 0; d < days; d++) worldDay(world, play, budget)
    worldGain += ability(world) - worldStart
    quests += play.quests
    tasks += play.tasks
  }
  return {
    ratio: worldGain / Math.max(1e-9, feedGain),
    feedGain: feedGain / students,
    worldGain: worldGain / students,
    questsPerDay: quests / (students * days),
    tasksPerDay: tasks / (students * days),
    feedItemsPerDay: feedItems / (students * days),
  }
}
