/**
 * Simulated students (PLAN.md 8.8): true abilities per skill, learning,
 * forgetting, slips and guesses. They answer the engine's choices; the
 * engine never sees their true state.
 *
 * Truth model: θ*(skill) = slope · (frontier − skill.year) + noise, in the
 * same logit scale as the engine's levels. P(first-try success) =
 * floor + (1 − floor − slip) · σ(θ*_eff − b), where θ*_eff subtracts
 * forgetting since the last practice. Practice raises θ* most at medium
 * difficulty and only when the practicable prerequisites are known.
 */
import type { Rng } from '@openmathesis/core'
import type { Attempt, Choice, Curriculum } from '@openmathesis/engine'

export const MS_PER_DAY = 86_400_000

const sigmoid = (x: number) => 1 / (1 + Math.exp(-x))

/** Standard normal from two uniforms (Box–Muller). */
export function normal(rng: Rng, sd = 1): number {
  const u = Math.max(1e-12, rng.next())
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * rng.next()) * sd
}

export interface StudentOptions {
  readonly schoolYear: number
  /** True frontier in school years. */
  readonly frontier: number
  /** Learns from practice (off for the calibration target). */
  readonly learning: boolean
}

export interface SimStudent extends StudentOptions {
  readonly slope: number
  readonly learnRate: number
  readonly slip: number
  readonly guess: number
  readonly theta: Map<string, number>
  /** Forgetting stability in days. */
  readonly tau: Map<string, number>
  readonly last: Map<string, number>
}

/** Logits lost per unit of ln(1 + days / τ). */
const FORGET = 0.25
const INITIAL_TAU = 5

export function createStudent(
  curriculum: Curriculum,
  rng: Rng,
  options: StudentOptions,
): SimStudent {
  const slope = 1.2 + 0.6 * rng.next()
  const theta = new Map<string, number>()
  for (const info of curriculum.skills.values()) {
    theta.set(info.id, slope * (options.frontier - info.year) + normal(rng, 0.5))
  }
  return {
    ...options,
    slope,
    learnRate: 0.08 + 0.12 * rng.next(),
    slip: 0.03 + 0.04 * rng.next(),
    guess: 0.02,
    theta,
    tau: new Map(),
    last: new Map(),
  }
}

/** θ* now, after forgetting. */
export function effectiveTheta(student: SimStudent, skill: string, day: number): number {
  const theta = student.theta.get(skill) ?? 0
  const last = student.last.get(skill)
  if (last === undefined) return theta
  const tau = student.tau.get(skill) ?? INITIAL_TAU
  return theta - FORGET * Math.log1p(Math.max(0, day - last) / tau)
}

export function trueP(
  curriculum: Curriculum,
  student: SimStudent,
  generator: string,
  level: number,
  day: number,
): number {
  const gen = curriculum.generators.get(generator)!
  const base = sigmoid(effectiveTheta(student, gen.skill, day) - gen.levels[level]!.b)
  const floor = gen.choices ? Math.max(student.guess, 1 / gen.choices) : student.guess
  return floor + (1 - floor - student.slip) * base
}

/** True P(success) at the top core level, without slips: the truth behind "mastered". */
export function trueTop(curriculum: Curriculum, student: SimStudent, skill: string, day: number) {
  return sigmoid(effectiveTheta(student, skill, day) - curriculum.skills.get(skill)!.bTop)
}

/** How well the practicable prerequisites are known (0–1): learning needs them. */
function gate(curriculum: Curriculum, student: SimStudent, skill: string, day: number): number {
  let g = 1
  for (const p of curriculum.skills.get(skill)!.prerequisites) {
    if (!curriculum.skills.get(p)!.generators.length) continue
    g *= sigmoid(2 * (effectiveTheta(student, p, day) - curriculum.skills.get(p)!.bTop + 0.5))
  }
  return g
}

/** The student answers a chosen item; learns from it when learning is on. */
export function answer(
  curriculum: Curriculum,
  student: SimStudent,
  choice: Pick<Choice, 'skill' | 'generator' | 'level'>,
  day: number,
  at: number,
  rng: Rng,
): Attempt {
  const gen = curriculum.generators.get(choice.generator)!
  const p = trueP(curriculum, student, choice.generator, choice.level, day)
  const first = rng.chance(p)
  const second = !first && rng.chance(p * 0.5)
  const result: Attempt['result'] = first ? 'first' : second ? 'second' : 'missed'
  const isFact = curriculum.skills.get(choice.skill)!.kind === 'fact'
  const ms = isFact
    ? Math.max(800, 1500 + 6000 * (1 - p) + normal(rng, 400))
    : Math.max(2000, 12000 + normal(rng, 3000))

  if (student.learning) {
    const base = sigmoid(effectiveTheta(student, choice.skill, day) - gen.levels[choice.level]!.b)
    const g = gate(curriculum, student, choice.skill, day)
    const gain =
      result === 'missed'
        ? student.learnRate * g * 0.5 * (1 - base) // the worked solution teaches a little
        : student.learnRate * g * 4 * base * (1 - base)
    // Forgetting is applied to the stored θ*, then the gain; spaced practice grows the stability.
    const now = effectiveTheta(student, choice.skill, day)
    student.theta.set(choice.skill, now + gain)
    const last = student.last.get(choice.skill)
    const tau = student.tau.get(choice.skill) ?? INITIAL_TAU
    if (last !== undefined && result !== 'missed') {
      student.tau.set(choice.skill, tau * (1 + Math.min(1, (day - last) / tau)))
    }
    student.last.set(choice.skill, day)
  }

  return {
    skill: choice.skill,
    generator: choice.generator,
    level: choice.level,
    at,
    day,
    ms,
    result,
    hints: 0,
    // Simulated students never ask for the solution; after two wrong answers the app shows it.
    solution: false,
    format: gen.format,
  }
}
