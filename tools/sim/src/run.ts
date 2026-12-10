/**
 * Runs simulated students through the real engine: calibration, then daily
 * sessions. Each experiment measures one target of PLAN.md 8.8 (and 8.9).
 */
import { createRng, type Rng } from '@openmathesis/core'
import {
  afterAttempt,
  attemptAt,
  curriculumFromPacks,
  dateOf,
  dayOf,
  endSession,
  finishCalibration,
  newLearner,
  nextCalibrationItem,
  nextItem,
  recordAttempt,
  recordCalibration,
  setGoal,
  skillLevel,
  startCalibration,
  startSession,
  targetP,
  yearFraction,
  type Choice,
  type Curriculum,
  type EngineContext,
  type LearnerState,
  type SessionItem,
  type SessionPlan,
} from '@openmathesis/engine'
import { mathPack } from '@openmathesis/pack-math-ch'
import { sek2Pack } from '@openmathesis/pack-math-ch-sek2'
import { MS_PER_DAY, answer, createStudent, normal, trueTop, type SimStudent } from './student.ts'

export const CURRICULUM: Curriculum = curriculumFromPacks([mathPack, sek2Pack])
export const AREA = 'numbers'
/** A Monday in November: a third into the school year. */
export const FIRST_DAY = dayOf(2026, 11, 2)
const ITEM_MS = 40_000
export const SESSION_ITEMS = 20

const clamp = (x: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, x))

export function ctxOf(
  day: number,
  schoolYear: number,
  now = day * MS_PER_DAY + 9 * 3_600_000,
): EngineContext {
  return { day, schoolYear, now }
}

/** The next school day (Monday–Friday). */
export function nextSchoolDay(day: number): number {
  let d = day + 1
  while (dateOf(d).weekday >= 5) d++
  return d
}

export interface SimRun {
  readonly student: SimStudent
  learner: LearnerState
  day: number
  readonly rng: Rng
  /** Feed items with their score, in order. */
  readonly feed: SessionItem[]
  /** Sessions as lists of scores. */
  readonly sessions: number[][]
}

export function newRun(
  seed: string,
  options: { schoolYear: number; frontier: number; learning: boolean },
): SimRun {
  const rng = createRng(seed)
  const student = createStudent(CURRICULUM, rng, options)
  return {
    student,
    learner: newLearner(CURRICULUM, ctxOf(FIRST_DAY, options.schoolYear)),
    day: FIRST_DAY,
    rng,
    feed: [],
    sessions: [],
  }
}

/** A plausible student for a school year: the frontier spreads around the year's position. */
export function randomStudent(
  rng: Rng,
  years: readonly [number, number],
  range: readonly [number, number],
  spread: number,
) {
  const schoolYear = rng.int(years[0], years[1])
  const frontier = clamp(
    schoolYear + yearFraction(FIRST_DAY) + normal(rng, spread),
    range[0],
    range[1],
  )
  return { schoolYear, frontier }
}

/** Calibration of the area; returns the number of items asked. */
export function calibrate(run: SimRun): number {
  const ctx = ctxOf(run.day, run.student.schoolYear)
  let cal = startCalibration(CURRICULUM, AREA, ctx)
  let learner = run.learner
  let i = 0
  while (!cal.done) {
    const choice = nextCalibrationItem(CURRICULUM, cal, run.rng)
    if (!choice) break
    const at = ctx.now + i * ITEM_MS
    // Calibration items do not teach: the student only shows what they know.
    const student = { ...run.student, learning: false }
    const a = answer(CURRICULUM, student, choice, run.day, at, run.rng)
    ;({ learner, calibration: cal } = recordCalibration(CURRICULUM, learner, cal, a, ctx))
    i++
  }
  run.learner = finishCalibration(CURRICULUM, learner, cal, ctx)
  return cal.responses.length
}

/** One session on the current day; moves to the next school day afterwards. */
export function session(
  run: SimRun,
  plan: SessionPlan = { mode: 'rounds', items: SESSION_ITEMS },
  onItem?: (skill: string, choice: Choice, learner: LearnerState) => void,
): void {
  const start = run.day * MS_PER_DAY + 15 * 3_600_000
  let ctx = ctxOf(run.day, run.student.schoolYear, start)
  let s = startSession(CURRICULUM, run.learner, plan, ctx)
  const scores: number[] = []
  for (let i = 0; !s.over && i < 200; i++) {
    ctx = ctxOf(run.day, run.student.schoolYear, start + i * ITEM_MS)
    const choice = nextItem(CURRICULUM, run.learner, s, ctx, run.rng)
    if (!choice) break
    onItem?.(choice.skill, choice, run.learner)
    const answered = answer(
      CURRICULUM,
      run.student,
      choice,
      run.day,
      ctx.now + ITEM_MS / 2,
      run.rng,
    )
    // A guided item (the first after a lesson) is answered with its first hint open, as in the app.
    const a = attemptAt(choice, choice.guided ? { ...answered, hints: 1 } : answered)
    const out = recordAttempt(CURRICULUM, run.learner, a, ctx)
    run.learner = out.learner
    s = afterAttempt(CURRICULUM, s, choice, a, out.s).session
    // A check is a level-check answer inside the feed (calibration items are not counted either).
    if (choice.reason !== 'check') run.feed.push(s.items.at(-1)!)
    scores.push(out.s)
  }
  run.learner = endSession(CURRICULUM, run.learner, s, ctx, false)
  run.sessions.push(scores)
  run.day = nextSchoolDay(run.day)
}

export function hasRunOfFailures(scores: readonly number[], length = 3): boolean {
  let run = 0
  for (const s of scores) {
    run = s < 1 ? run + 1 : 0
    if (run >= length) return true
  }
  return false
}

// Experiments -----------------------------------------------------------------------------------

export interface Share {
  readonly passed: number
  readonly total: number
  readonly share: number
}
const share = (passed: number, total: number): Share => ({
  passed,
  total,
  share: passed / Math.max(1, total),
})

/**
 * Target 1 and 5: success near the student's own p* (balanced, plus drift)
 * after 30 items, and few runs of three failures. Students of years 3–7 with
 * frontiers inside the content.
 */
export function successExperiment(students: number, items = 330, salt = '') {
  let near = 0
  const offsets: number[] = []
  let sessionsTotal = 0
  let sessionsWithRun = 0
  const rates: number[] = []
  for (let k = 0; k < students; k++) {
    const rng = createRng(`${salt}success-${k}`)
    const run = newRun(`${salt}success-${k}`, {
      ...randomStudent(rng, [3, 7], [2.2, 7], 0.7),
      learning: true,
    })
    calibrate(run)
    // The student's own p* (challenge plus drift) while each item was served.
    const targets: number[] = []
    while (run.feed.length < items) {
      const pStar = targetP(run.learner.traits, run.student.schoolYear)
      const before = run.feed.length
      session(run)
      for (let i = before; i < run.feed.length; i++) targets.push(pStar)
    }
    const after = run.feed.slice(30, items)
    const rate = after.filter((i) => i.s >= 1).length / after.length
    const target = targets.slice(30, items).reduce((a, b) => a + b, 0) / after.length
    rates.push(rate)
    offsets.push(rate - target)
    if (Math.abs(rate - target) <= 0.05) near++
    sessionsTotal += run.sessions.length
    sessionsWithRun += run.sessions.filter((s) => hasRunOfFailures(s)).length
  }
  return {
    near: share(near, students),
    meanRate: rates.reduce((a, b) => a + b, 0) / rates.length,
    meanOffset: offsets.reduce((a, b) => a + b, 0) / offsets.length,
    runsOfThree: share(sessionsWithRun, sessionsTotal),
  }
}

/** Target 2: calibration within a year after ≤ 15 items, within half a year after 60 feed items. */
export function calibrationExperiment(students: number, salt = '') {
  let within1 = 0
  let within05 = 0
  let maxItems = 0
  const errors: number[] = []
  for (let k = 0; k < students; k++) {
    const rng = createRng(`${salt}calibration-${k}`)
    const run = newRun(`${salt}calibration-${k}`, {
      ...randomStudent(rng, [1, 9], [1.6, 9.4], 0.8),
      learning: false,
    })
    maxItems = Math.max(maxItems, calibrate(run))
    const truth = run.student.frontier
    const g1 = run.learner.areas[AREA]!.g
    if (Math.abs(g1 - truth) <= 1) within1++
    for (let i = 0; i < 3; i++) session(run)
    const g2 = run.learner.areas[AREA]!.g
    errors.push(g2 - truth)
    if (Math.abs(g2 - truth) <= 0.5) within05++
  }
  return {
    within1: share(within1, students),
    within05: share(within05, students),
    maxItems,
    meanError: errors.reduce((a, b) => a + b, 0) / errors.length,
  }
}

/** Practicable skills a student should learn next: the target set of target 3. */
function targetSet(run: SimRun): string[] {
  const f = run.student.frontier
  for (const width of [1, 1.5, 2.5]) {
    const set = CURRICULUM.skillOrder.filter((id) => {
      const info = CURRICULUM.skills.get(id)!
      return (
        info.generators.length > 0 &&
        info.area === AREA &&
        trueTop(CURRICULUM, run.student, id, run.day) < 0.85 &&
        info.year <= f + width
      )
    })
    if (set.length >= 3) return set.slice(0, 5)
  }
  return []
}

function pool(targets: readonly string[]): string[] {
  const all = new Set(targets)
  for (const t of targets) {
    const stack = [...CURRICULUM.skills.get(t)!.prerequisites]
    while (stack.length) {
      const id = stack.pop()!
      if (all.has(id)) continue
      if (CURRICULUM.skills.get(id)!.generators.length) all.add(id)
      stack.push(...CURRICULUM.skills.get(id)!.prerequisites)
    }
  }
  return [...all]
}

const allKnown = (run: SimRun, targets: readonly string[]) =>
  targets.every((t) => trueTop(CURRICULUM, run.student, t, run.day) >= 0.85)

/** Target 3: items to master a target set, engine against random order. */
export function efficiencyExperiment(students: number, cap = 2500, salt = '') {
  let engineItems = 0
  let randomItems = 0
  let counted = 0
  for (let k = 0; k < students; k++) {
    const rng = createRng(`${salt}efficiency-${k}`)
    const options = { ...randomStudent(rng, [3, 7], [2.5, 6.5], 0.7), learning: true }
    const engineRun = newRun(`${salt}efficiency-${k}`, options)
    const targets = targetSet(engineRun)
    if (!targets.length) continue
    const scope = pool(targets)

    let used = calibrate(engineRun)
    while (!allKnown(engineRun, targets) && used < cap) {
      const before = engineRun.feed.length
      session(engineRun, { mode: 'rounds', items: SESSION_ITEMS, skills: scope })
      used += engineRun.feed.length - before
    }

    const randomRun = newRun(`${salt}efficiency-${k}`, options)
    let n = 0
    while (!allKnown(randomRun, targets) && n < cap) {
      for (let i = 0; i < SESSION_ITEMS; i++, n++) {
        const skill = scope[randomRun.rng.int(0, scope.length - 1)]!
        const generator = randomRun.rng.pick(CURRICULUM.skills.get(skill)!.generators)
        const level = randomRun.rng.int(0, CURRICULUM.generators.get(generator)!.levels.length - 1)
        answer(
          CURRICULUM,
          randomRun.student,
          { skill, generator, level },
          randomRun.day,
          0,
          randomRun.rng,
        )
      }
      randomRun.day = nextSchoolDay(randomRun.day)
    }
    engineItems += used
    randomItems += n
    counted++
  }
  return {
    students: counted,
    engineMean: engineItems / counted,
    randomMean: randomItems / counted,
    ratio: engineItems / randomItems,
  }
}

/** Target 4: every due review is served within two sessions. */
export function reviewExperiment(students: number, days = 60, salt = '') {
  let served = 0
  let total = 0
  const late: string[] = []
  for (let k = 0; k < students; k++) {
    const rng = createRng(`${salt}review-${k}`)
    const run = newRun(`${salt}review-${k}`, {
      ...randomStudent(rng, [3, 7], [2.2, 7], 0.7),
      learning: true,
    })
    calibrate(run)
    /** skill → sessions it has been waiting (due at session start). */
    const waiting = new Map<string, number>()
    for (let d = 0; d < days; d++) {
      for (const [id, st] of Object.entries(run.learner.skills)) {
        if (st.review && st.review.due <= run.day && !waiting.has(id)) waiting.set(id, 0)
      }
      const seen = new Set<string>()
      session(run, undefined, (skill) => seen.add(skill))
      for (const [id, n] of [...waiting]) {
        if (seen.has(id)) {
          waiting.delete(id)
          total++
          served++
        } else if (n + 1 >= 2) {
          waiting.delete(id)
          total++
          late.push(id)
        } else waiting.set(id, n + 1)
      }
    }
  }
  return { ...share(served, total), late: [...new Set(late)] }
}

/** Goal skills (practicable ones of the topic) are secure from the student's own answers. */
function goalMet(run: SimRun, topic: string, day: number): boolean {
  const ctx = ctxOf(day, run.student.schoolYear)
  return CURRICULUM.topics
    .get(topic)!
    .skills.filter((id) => CURRICULUM.skills.get(id)!.generators.length > 0)
    .every((id) => {
      const { level, inferred } = skillLevel(CURRICULUM, run.learner, id, ctx)
      return (level === 'secure' || level === 'mastered') && !inferred
    })
}

/**
 * Goals (8.9): the topic of the next skill above the student's frontier, due
 * in two weeks of daily sessions. A goal counts as feasible when the same
 * student reaches it by practising only that topic and its open prerequisites
 * in the same sessions; the target is that the normal feed with the goal
 * meets the feasible ones.
 */
export function goalExperiment(students: number, withGoal = true, salt = '') {
  let met = 0
  let counted = 0
  for (let k = 0; k < students; k++) {
    const seed = `${salt}goal-${k}`
    const options = { ...randomStudent(createRng(seed), [3, 7], [2.5, 6.5], 0.7), learning: true }
    const run = newRun(seed, options)
    calibrate(run)
    const ctx0 = ctxOf(run.day, run.student.schoolYear)
    const next = CURRICULUM.skillOrder.find((id) => {
      const info = CURRICULUM.skills.get(id)!
      const level = skillLevel(CURRICULUM, run.learner, id, ctx0).level
      return (
        info.generators.length > 0 &&
        info.year > run.student.frontier &&
        level !== 'secure' &&
        level !== 'mastered'
      )
    })
    if (!next) continue
    const topic = CURRICULUM.skills.get(next)!.topic
    const due = run.day + 14

    // Feasible: focused practice on the topic gets there.
    const focus = newRun(seed, options)
    calibrate(focus)
    const scope = pool(
      CURRICULUM.topics
        .get(topic)!
        .skills.filter((id) => CURRICULUM.skills.get(id)!.generators.length > 0),
    )
    while (focus.day <= due) session(focus, { mode: 'rounds', items: SESSION_ITEMS, skills: scope })
    if (!goalMet(focus, topic, due)) continue

    if (withGoal) {
      run.learner = setGoal(run.learner, {
        id: 'test',
        topics: [topic],
        due,
        source: 'teacher',
        created: run.day,
      })
    }
    while (run.day <= due) session(run)
    if (goalMet(run, topic, due)) met++
    counted++
  }
  return share(met, counted)
}
