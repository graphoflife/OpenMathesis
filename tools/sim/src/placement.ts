/**
 * Finding where the learner stands (PLAN.md phase 18 A), three cohorts through the real engine:
 *
 * - True beginners, in mathematics (with a school year and without) and in Dutch: "Ich fange bei
 *   null an" on every area, then the feed. Their first 10 items must come from the lowest year band
 *   of the subject (the first skill's year plus one).
 * - Placed two years too low or too high: the area's G starts two years off the student's true
 *   frontier. After 30 feed items G must be within a year of it.
 */
import { createRng } from '@openmathesis/core'
import {
  afterAttempt,
  attemptAt,
  curriculumFromPacks,
  finishCalibration,
  newLearner,
  nextItem,
  recordAttempt,
  startCalibration,
  startFromZero,
  startSession,
  type Curriculum,
  type EngineContext,
  type LearnerState,
  config,
  type SessionPlan,
} from '@openmathesis/engine'
import { mathPack } from '@openmathesis/pack-math-ch'
import { nlPack } from '@openmathesis/pack-nl-de'
import { AREA, CURRICULUM, FIRST_DAY, randomStudent } from './run.ts'
import { MS_PER_DAY, answer, createStudent, type SimStudent } from './student.ts'

// Dutch has CEFR levels, not school years: its areas are not anchored to the year.
const NL: Curriculum = curriculumFromPacks([nlPack], () => true)
const ITEM_MS = 40_000
const BAND_YEARS = 1

interface Feed {
  learner: LearnerState
  readonly years: number[]
}

/** `items` feed items of one endless session over `skills`; the skill year of each item. */
function practise(
  curriculum: Curriculum,
  student: SimStudent,
  learner: LearnerState,
  skills: readonly string[],
  ctx: EngineContext,
  items: number,
  seed: string,
): Feed {
  const rng = createRng(seed)
  const plan: SessionPlan = { mode: 'endless', skills: [...skills] }
  let session = startSession(curriculum, learner, plan, ctx)
  const years: number[] = []
  for (let i = 0; years.length < items && i < items * 3; i++) {
    const c = { ...ctx, now: ctx.now + i * ITEM_MS }
    const choice = nextItem(curriculum, learner, session, c, rng)
    if (!choice) break
    const raw = answer(curriculum, student, choice, c.day, c.now + ITEM_MS / 2, rng)
    const a = attemptAt(choice, choice.guided ? { ...raw, hints: 1 } : raw)
    const out = recordAttempt(curriculum, learner, a, c)
    learner = out.learner
    session = afterAttempt(curriculum, session, choice, a, out.s).session
    if (choice.reason !== 'check') years.push(curriculum.skills.get(choice.skill)!.year)
  }
  return { learner, years }
}

function practicable(curriculum: Curriculum, areas: ReadonlySet<string>): string[] {
  return curriculum.skillOrder.filter((id) => {
    const info = curriculum.skills.get(id)!
    return areas.has(info.area) && info.generators.length > 0
  })
}

/** Share of true beginners whose first 10 items all lie in the lowest year band. */
function beginners(
  curriculum: Curriculum,
  areas: ReadonlySet<string>,
  ctxFor: (k: number) => EngineContext,
  students: number,
  salt: string,
): { ok: number; total: number } {
  const skills = practicable(curriculum, areas)
  const lowest = Math.min(...skills.map((id) => curriculum.skills.get(id)!.year))
  let ok = 0
  for (let k = 0; k < students; k++) {
    const ctx = ctxFor(k)
    const rng = createRng(`${salt}beginner-${k}`)
    const student = createStudent(curriculum, rng, {
      // Without a school year the simulated student answers like the oldest.
      schoolYear: ctx.schoolYear ?? 9,
      frontier: lowest - 1,
      learning: true,
    })
    let learner = newLearner(curriculum, ctx)
    for (const area of areas) learner = startFromZero(curriculum, learner, area, ctx)
    const feed = practise(curriculum, student, learner, skills, ctx, 10, `${salt}beginner-${k}`)
    if (feed.years.every((y) => y <= lowest + BAND_YEARS)) ok++
  }
  return { ok, total: students }
}

/** Share of students placed `off` years from their frontier whose G is within a year after 30 items. */
function misplaced(off: number, students: number, salt: string): { ok: number; total: number } {
  const skills = practicable(CURRICULUM, new Set([AREA]))
  let ok = 0
  for (let k = 0; k < students; k++) {
    const rng = createRng(`${salt}misplaced-${off}-${k}`)
    const { schoolYear, frontier } = randomStudent(rng, [3, 7], [3, 7], 0.5)
    const ctx: EngineContext = {
      day: FIRST_DAY,
      schoolYear,
      now: FIRST_DAY * MS_PER_DAY + 9 * 3_600_000,
    }
    const student = createStudent(CURRICULUM, rng, { schoolYear, frontier, learning: true })
    // A starting guess two years off: the teacher's class start or another area's check.
    const cal = startCalibration(CURRICULUM, AREA, ctx, {
      g: frontier + off,
      sd: config.SHARED_PRIOR_SD,
    })
    const learner = finishCalibration(CURRICULUM, newLearner(CURRICULUM, ctx), cal, ctx)
    const feed = practise(CURRICULUM, student, learner, skills, ctx, 30, `${salt}misplaced-${k}`)
    if (Math.abs(feed.learner.areas[AREA]!.g - student.frontier) <= 1) ok++
  }
  return { ok, total: students }
}

export function placementExperiment(students: number, salt = '') {
  const mathAreas = new Set(mathPack.areas.map((a) => a.id))
  const nlAreas = new Set(nlPack.areas.map((a) => a.id))
  const at = (schoolYear: number | undefined): EngineContext => ({
    day: FIRST_DAY,
    schoolYear,
    now: FIRST_DAY * MS_PER_DAY + 9 * 3_600_000,
  })
  const cohorts = {
    'maths, school year': beginners(CURRICULUM, mathAreas, (k) => at(1 + (k % 9)), students, salt),
    'maths, no school year': beginners(CURRICULUM, mathAreas, () => at(undefined), students, salt),
    'Dutch, school year': beginners(NL, nlAreas, (k) => at(1 + (k % 9)), students, salt),
    'Dutch, no school year': beginners(NL, nlAreas, () => at(undefined), students, salt),
  }
  const ok = Object.values(cohorts).reduce((a, c) => a + c.ok, 0)
  const total = Object.values(cohorts).reduce((a, c) => a + c.total, 0)
  return {
    cohorts,
    beginners: { ok, total, share: ok / total },
    low: misplaced(-2, students, salt),
    high: misplaced(2, students, salt),
  }
}
