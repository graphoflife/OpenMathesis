/**
 * Multiple choice as a second way to answer (user feedback 2026-12-05): a
 * problem whose answer is a number or a fraction can be shown with four
 * options instead of the keypad. The wrong options are the generator's known
 * mistakes first (so a chosen option still tells which misconception it was),
 * then near misses. Pure and deterministic: the options follow from the
 * problem and a seed.
 */
import {
  createRng,
  fractionExpr,
  mixedExpr,
  R,
  toLatex,
  type AnswerSpec,
  type Rational,
} from '@openmathesis/core'
import type { Problem } from './instance.ts'
import { escapeRich, mathRich } from './rich.ts'
import type { Toolkit } from './toolkit.ts'
import type { BugDef, InputSpec, Rich } from './types.ts'

/** Options shown, the right one included. */
export const CHOICE_OPTIONS = 4

type ValueAnswer = Extract<AnswerSpec, { kind: 'number' | 'fraction' }>

/** True when this problem can be offered as multiple choice. */
export function choiceSupported(problem: Problem): boolean {
  const { input } = problem.prompt
  return (
    (problem.answer.kind === 'number' && input.kind === 'number') ||
    (problem.answer.kind === 'fraction' && input.kind === 'fraction')
  )
}

/**
 * The problem with four options in place of its input, or `undefined` when its
 * answer is not a number or fraction or too few distinct wrong options exist.
 * Bug tags carry over to the options that are known mistakes.
 */
export function asChoice(problem: Problem, t: Toolkit, seed: string): Problem | undefined {
  if (!choiceSupported(problem)) return undefined
  const answer = problem.answer as ValueAnswer
  const rng = createRng(`choice:${seed}`)
  const right = answer.value
  const seen: Rational[] = [right]
  const fresh = (v: Rational) => !seen.some((s) => R.eq(s, v))

  const bugs: { tag: string; value: Rational }[] = []
  for (const bug of problem.bugs) {
    const a = bug.answer
    if ((a.kind === 'number' || a.kind === 'fraction') && fresh(a.value)) {
      seen.push(a.value)
      bugs.push({ tag: bug.tag, value: a.value })
    }
  }
  const wrong: { tag?: string; value: Rational }[] = bugs.slice(0, CHOICE_OPTIONS - 1)
  for (const value of rng.shuffle(nearMisses(answer))) {
    if (wrong.length >= CHOICE_OPTIONS - 1) break
    if (fresh(value)) {
      seen.push(value)
      wrong.push({ value })
    }
  }
  if (wrong.length < 2) return undefined

  const options = rng.shuffle([
    { value: right, right: true },
    ...wrong.map((w) => ({ ...w, right: false })),
  ])
  const correct = options.findIndex((o) => o.right)
  const input = problem.prompt.input as Extract<InputSpec, { kind: 'number' | 'fraction' }>
  const after = input.kind === 'number' ? input.after : undefined
  const unit = input.unit && escapeRich(input.unit.text)
  const label = (v: Rational): Rich =>
    [
      input.before,
      input.unit?.before ? unit : undefined,
      show(v, answer, t),
      input.unit?.before ? undefined : unit,
      after,
    ]
      .filter(Boolean)
      .join(' ')
  const choiceBugs: BugDef[] = options.flatMap((o, index) =>
    'tag' in o && o.tag ? [{ tag: o.tag, answer: { kind: 'choice' as const, index } }] : [],
  )
  return {
    ...problem,
    prompt: {
      ...problem.prompt,
      input: { kind: 'choice', options: options.map((o) => label(o.value)) },
    },
    answer: { kind: 'choice', count: options.length, correct },
    bugs: choiceBugs,
  }
}

/** An option as the student would have written it. */
function show(v: Rational, answer: ValueAnswer, t: Toolkit): Rich {
  if (answer.kind === 'number') {
    const places = answer.places
    return t.num(v, places ? { minFractionDigits: places, maxFractionDigits: places } : undefined)
  }
  if (R.isInteger(v)) return t.num(v)
  const mixed = answer.mixed === 'require' && R.compare(R.abs(v), R.ONE) > 0
  return mathRich(toLatex(mixed ? mixedExpr(v) : fractionExpr(v), t.notation))
}

/** Plausible wrong answers near the right one: off by one, ten or a place; a fraction's neighbours. */
function nearMisses(answer: ValueAnswer): Rational[] {
  const v = answer.value
  const out: Rational[] = []
  if (answer.kind === 'number') {
    const places = R.decimalPlaces(v) ?? 0
    const unit = R.rat(1, 10 ** Math.max(places, answer.places ?? 0))
    for (const k of [1, 2, 10]) {
      out.push(R.add(v, R.mul(unit, R.rat(k))), R.sub(v, R.mul(unit, R.rat(k))))
    }
    if (!R.isInteger(v) || places === 0) {
      out.push(R.mul(v, R.rat(10)))
      // A tenth of a whole answer only when it is whole too: a count never gets "0.1".
      const tenth = R.div(v, R.rat(10))
      if (!R.isInteger(v) || R.isInteger(tenth)) out.push(tenth)
    }
  } else {
    const { n, d } = v
    out.push(R.rat(n + 1, d), R.rat(n - 1, d), R.rat(n, d + 1))
    if (d > 1) out.push(R.rat(n, d - 1))
    if (n !== 0) out.push(R.rat(d, n))
  }
  // No negative options for a positive answer; no zero unless it is close.
  return out.filter(
    (x) =>
      (R.sign(v) >= 0 ? R.sign(x) >= 0 : true) &&
      !(R.sign(x) === 0 && R.compare(R.abs(v), R.ONE) > 0),
  )
}
