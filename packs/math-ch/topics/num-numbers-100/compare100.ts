/**
 * Compare to 100 (`num.compare100`, theory.md sections 5–7): different tens,
 * equal tens and reversed pairs, one-digit against two-digit numbers, the
 * largest or smallest of four. The signs and their messages come from
 * `num.compare20`, where they were learned.
 */
import { E, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  type BugDef,
  type LevelDef,
  type Scene,
  type Step,
  type Toolkit,
  localized,
} from '@openmathesis/pack-sdk'
import { relation } from '../num-numbers-20/common.ts'
import { blocks, chainOf, chainSaid, line, onesOf, reversed, rowSaid, tensOf } from './common.ts'

/**
 * `sign`: < > or = between a and b; `larger`: which of a and b is larger;
 * `extreme`: the largest or smallest of four numbers.
 */
export type Compare100Data =
  | {
      readonly form: 'sign'
      readonly a: number
      readonly b: number
      readonly picture: 'blocks' | 'line'
    }
  | { readonly form: 'larger'; readonly a: number; readonly b: number }
  | {
      readonly form: 'extreme'
      readonly numbers: readonly number[]
      readonly want: 'largest' | 'smallest'
    }

type Stage = 'tens' | 'ones' | 'digits'

interface Compare100Level extends LevelDef {
  readonly stage: Stage
}

const LEVELS: readonly Compare100Level[] = [
  {
    b: -1,
    stage: 'tens',
    names: localized(
      'Verschiedene Zehner',
      'Des dizaines différentes',
      'Decine diverse',
      'Different tens',
      'Dieschinas differentas',
    ),
  },
  {
    b: -0.1,
    stage: 'ones',
    names: localized(
      'Gleiche Zehner, Zahlendreher',
      'Mêmes dizaines, chiffres inversés',
      'Stesse decine, cifre invertite',
      'Equal tens, reversed digits',
      'Las medemas dieschinas, cifras stravuntas',
    ),
  },
  {
    b: 0.8,
    stage: 'digits',
    names: localized(
      'Einstellig und zweistellig',
      'À un et à deux chiffres',
      'A una e a due cifre',
      'One and two digits',
      'Cun ina e cun duas cifras',
    ),
  },
]

type Rel = 'lt' | 'gt' | 'eq'
const relOf = (a: number, b: number): Rel => (a < b ? 'lt' : a > b ? 'gt' : 'eq')
const SIGN_INDEX: Readonly<Record<Rel, number>> = { lt: 0, gt: 1, eq: 2 }
const twoDigit = (x: number) => x >= 10 && x <= 99
const oneDigit = (x: number) => x >= 1 && x <= 9

const order = (rng: Rng, x: number, y: number): [number, number] =>
  rng.chance(0.5) ? [x, y] : [y, x]

/** Two two-digit numbers with different tens; mostly with more ones in the smaller one (39, 41). */
function pickTens(rng: Rng): [number, number] {
  if (rng.chance(0.6)) {
    const ts = rng.int(1, 8)
    const us = rng.int(1, 9)
    return order(rng, 10 * ts + us, 10 * rng.int(ts + 1, 9) + rng.int(0, us - 1))
  }
  const ta = rng.int(1, 9)
  let tb = rng.int(1, 8)
  if (tb >= ta) tb++
  return order(rng, 10 * ta + rng.int(0, 9), 10 * tb + rng.int(0, 9))
}

function pickOnes(rng: Rng): Compare100Data {
  const kind = rng.weighted<'tens' | 'reversed' | 'equal'>([
    ['tens', 4.5],
    ['reversed', 4.5],
    ['equal', 1],
  ])
  if (kind === 'equal') {
    const a = 10 * rng.int(1, 9) + rng.int(1, 9)
    return { form: 'sign', a, b: a, picture: 'blocks' }
  }
  if (kind === 'tens') {
    const t = rng.int(1, 9)
    const ua = rng.int(0, 9)
    let ub = rng.int(0, 8)
    if (ub >= ua) ub++
    const [a, b] = [10 * t + ua, 10 * t + ub]
    return rng.chance(0.7) ? { form: 'sign', a, b, picture: 'line' } : { form: 'larger', a, b }
  }
  const t = rng.int(1, 8)
  const x = 10 * t + rng.int(t + 1, 9)
  const [a, b] = order(rng, x, reversed(x)!)
  return rng.chance(0.7) ? { form: 'sign', a, b, picture: 'blocks' } : { form: 'larger', a, b }
}

function pickDigits(rng: Rng): Compare100Data {
  if (rng.chance(0.35)) {
    const want = rng.chance(0.5) ? 'largest' : 'smallest'
    // 29, 92, 30, 9: a reversed pair, the next ten, and a one-digit number
    // whose digit beats the first digit of a two-digit one (theory.md section 7).
    const t = rng.int(1, 6)
    const u = want === 'largest' ? rng.int(t + 1, 8) : rng.int(t + 1, 9)
    const d = want === 'largest' ? rng.int(u + 1, 9) : rng.int(t + 1, 9)
    return {
      form: 'extreme',
      want,
      numbers: rng.shuffle([10 * t + u, 10 * u + t, 10 * (t + 1), d]),
    }
  }
  const d = rng.int(1, 9)
  const kind = rng.weighted<'trap' | 'tens' | 'plain'>([
    ['trap', 6],
    ['tens', 1.5],
    ['plain', 2.5],
  ])
  const x =
    kind === 'trap' && d >= 2
      ? 10 * rng.int(1, d - 1) + rng.int(0, 9)
      : kind === 'tens'
        ? 10 * d
        : 10 * rng.int(1, 9) + rng.int(0, 9)
  const [a, b] = order(rng, d, x)
  return rng.chance(0.65) ? { form: 'sign', a, b, picture: 'blocks' } : { form: 'larger', a, b }
}

const PICK: Readonly<Record<Stage, (rng: Rng) => Compare100Data>> = {
  tens: (rng) => {
    const [a, b] = pickTens(rng)
    return rng.chance(0.65) ? { form: 'sign', a, b, picture: 'blocks' } : { form: 'larger', a, b }
  },
  ones: pickOnes,
  digits: pickDigits,
}

const extremeOf = (numbers: readonly number[], want: 'largest' | 'smallest') =>
  want === 'largest' ? Math.max(...numbers) : Math.min(...numbers)

function problemsOf(d: Compare100Data, level: Compare100Level): string[] {
  const problems: string[] = []
  if (d.form === 'extreme') {
    if (level.stage !== 'digits') problems.push('four numbers only on the last level')
    if (d.numbers.length !== 4 || new Set(d.numbers).size !== 4)
      problems.push('four distinct numbers')
    if (d.numbers.filter(oneDigit).length !== 1 || d.numbers.filter(twoDigit).length !== 3)
      problems.push('one one-digit and three two-digit numbers')
    return problems
  }
  const { a, b } = d
  switch (level.stage) {
    case 'tens':
      if (!twoDigit(a) || !twoDigit(b) || tensOf(a) === tensOf(b))
        problems.push('two two-digit numbers with different tens')
      break
    case 'ones':
      if (!twoDigit(a) || !twoDigit(b)) problems.push('two two-digit numbers')
      else if (a !== b && tensOf(a) !== tensOf(b) && reversed(a) !== b)
        problems.push('equal tens or a reversed pair')
      break
    case 'digits':
      if (!((oneDigit(a) && twoDigit(b)) || (twoDigit(a) && oneDigit(b))))
        problems.push('a one-digit and a two-digit number')
      break
  }
  if (d.form === 'larger' && a === b) problems.push('two different numbers')
  return problems
}

/** The digits compared from the left like words (theory.md section 6, `first-digit-only`). */
const dictionaryRel = (a: number, b: number): Rel => {
  const [x, y] = [String(a), String(b)]
  return x < y ? 'lt' : x > y ? 'gt' : 'eq'
}

/** The ones compared first: the reversed numbers (theory.md section 6, `ones-first`). */
const onesFirstRel = (a: number, b: number): Rel =>
  relOf(10 * onesOf(a) + tensOf(a), 10 * onesOf(b) + tensOf(b))

/** The relation each bug of the table would give, in the order of the table. */
function bugRels(a: number, b: number): [string, Rel][] {
  const out: [string, Rel][] = []
  if (reversed(a) === b) out.push(['num.compare100.same-digits-equal', 'eq'])
  if (String(a).length !== String(b).length)
    out.push(['num.compare100.first-digit-only', dictionaryRel(a, b)])
  if (twoDigit(a) && twoDigit(b)) out.push(['num.compare100.ones-first', onesFirstRel(a, b)])
  const rel = relOf(a, b)
  if (rel !== 'eq') out.push(['num.compare20.sign-reversed', rel === 'lt' ? 'gt' : 'lt'])
  return out
}

/** Choice bugs without the correct index and without repeats (the first one wins). */
function choiceBugs(correct: number, list: readonly [string, number | undefined][]): BugDef[] {
  const out: BugDef[] = []
  for (const [tag, index] of list) {
    if (index === undefined || index < 0 || index === correct) continue
    if (out.some((b) => b.answer.kind === 'choice' && b.answer.index === index)) continue
    out.push({ tag, answer: { kind: 'choice', index } })
  }
  return out
}

const pairBlocks = (a: number, b: number) =>
  blocks([
    [tensOf(a), onesOf(a), 'a'],
    [tensOf(b), onesOf(b), 'b'],
  ])

function picture(d: Extract<Compare100Data, { form: 'sign' }>): Scene {
  if (d.picture === 'blocks') return pairBlocks(d.a, d.b)
  const lo = 10 * tensOf(Math.min(d.a, d.b))
  return line(lo, lo + 10, 1, 5, [
    { at: d.a, tone: 'a' },
    { at: d.b, tone: 'b' },
  ])
}

/** Which of a and b is larger, by the number of digits, the tens, then the ones. */
function largerSteps(a: number, b: number, t: Toolkit, scene: Scene | undefined): Step[] {
  const withScene = (step: Step): Step => (scene ? { ...step, scene } : step)
  if (a === b) return [withScene(t.say('num.compare20.step.equal', { a }))]
  const big = Math.max(a, b)
  const small = Math.min(a, b)
  const result = t.say('num.compare20.step.larger', { big, small })
  if (oneDigit(small) && twoDigit(big))
    return [withScene(t.say('num.compare100.step.digits', { big, small, t: tensOf(big) })), result]
  if (tensOf(a) === tensOf(b))
    return [
      withScene(
        t.say('num.compare100.step.same-tens', {
          t: tensOf(a),
          a,
          b,
          ua: onesOf(a),
          ub: onesOf(b),
        }),
      ),
      result,
    ]
  return [
    withScene(t.say('num.compare100.step.tens', { a, b, ta: tensOf(a), tb: tensOf(b) })),
    result,
  ]
}

export const compare100Generator = defineGenerator({
  id: 'num.compare100.basic',
  skill: 'num.compare100',
  levels: LEVELS,
  generate: (level, rng): Compare100Data => PICK[level.stage](rng),
  check: problemsOf,
  answer(d) {
    switch (d.form) {
      case 'sign':
        return { kind: 'choice', count: 3, correct: SIGN_INDEX[relOf(d.a, d.b)] }
      case 'larger':
        return { kind: 'choice', count: 2, correct: d.a > d.b ? 0 : 1 }
      case 'extreme':
        return {
          kind: 'choice',
          count: 4,
          correct: d.numbers.indexOf(extremeOf(d.numbers, d.want)),
        }
    }
  },
  bugs(d) {
    switch (d.form) {
      case 'sign':
        return choiceBugs(
          SIGN_INDEX[relOf(d.a, d.b)],
          bugRels(d.a, d.b).map(([tag, rel]) => [tag, SIGN_INDEX[rel]]),
        )
      case 'larger':
        // "=" has no option here; a bug that sees b as larger picks b.
        return choiceBugs(
          d.a > d.b ? 0 : 1,
          bugRels(d.a, d.b)
            .filter(([tag, rel]) => rel !== 'eq' && tag !== 'num.compare20.sign-reversed')
            .map(([tag, rel]) => [tag, rel === 'gt' ? 0 : 1]),
        )
      case 'extreme': {
        const strings = d.numbers.map(String).sort()
        const pick = d.want === 'largest' ? strings[strings.length - 1]! : strings[0]!
        return choiceBugs(d.numbers.indexOf(extremeOf(d.numbers, d.want)), [
          ['num.compare100.first-digit-only', d.numbers.indexOf(Number(pick))],
        ])
      }
    }
  },
  render(d, t) {
    switch (d.form) {
      case 'sign':
        return {
          ...t.say('num.compare20.prompt.sign', {
            task: chainSaid(t, [d.a, null, d.b]),
            a: d.a,
            b: d.b,
          }),
          scenes: [picture(d)],
          input: { kind: 'choice', options: ['$<$', '$>$', '$=$'] },
        }
      case 'larger':
        return {
          ...t.say('num.compare20.prompt.larger', { a: d.a, b: d.b }),
          input: { kind: 'choice', options: [t.math(E.num(d.a)), t.math(E.num(d.b))] },
        }
      case 'extreme':
        return {
          ...t.say('num.compare20.prompt.extreme', { want: d.want, list: rowSaid(t, d.numbers) }),
          input: { kind: 'choice', options: d.numbers.map((x) => t.math(E.num(x))) },
        }
    }
  },
  explain(d, t) {
    switch (d.form) {
      case 'sign':
        return [
          ...largerSteps(d.a, d.b, t, picture(d)),
          t.say(d.a === d.b ? 'num.compare20.step.sign-equal' : 'num.compare20.step.sign', {
            rel: relation(t, d.a, d.b),
          }),
        ]
      case 'larger':
        return largerSteps(d.a, d.b, t, pairBlocks(d.a, d.b))
      case 'extreme': {
        const one = d.numbers.find(oneDigit)!
        const steps: Step[] = [t.say('num.compare100.step.one-digit', { d: one })]
        if (d.want === 'largest') steps.push(t.say('num.compare100.step.tens-decide'))
        steps.push(
          t.say('num.compare20.step.order', { chain: chainOf(t, d.numbers) }),
          t.say('num.compare20.step.extreme', { want: d.want, x: extremeOf(d.numbers, d.want) }),
        )
        return steps
      }
    }
  },
  hints(d, t) {
    if (d.form === 'extreme')
      return [t.say('num.compare100.hint.one-digit'), t.say('num.compare20.hint.order')]
    const { a, b } = d
    const second =
      a === b
        ? t.say('num.compare20.hint.same-number')
        : !twoDigit(a) || !twoDigit(b)
          ? t.say('num.compare100.hint.digits')
          : tensOf(a) === tensOf(b)
            ? t.say('num.compare100.hint.same-tens')
            : t.say('num.compare100.hint.tens', { a, b })
    const hints = [t.say('num.compare20.hint.which'), second]
    if (d.form === 'sign') hints.push(t.say('num.compare20.hint.open-side'))
    return hints
  },
  feedback(tag, d, t) {
    switch (tag) {
      case 'num.compare100.same-digits-equal':
        return d.form === 'extreme'
          ? undefined
          : t.say('num.compare100.feedback.same-digits', {
              a: d.a,
              b: d.b,
              ta: tensOf(d.a),
              tb: tensOf(d.b),
            })
      case 'num.compare100.first-digit-only':
        if (d.form === 'extreme') return t.say('num.compare100.feedback.first-digit-many')
        return t.say('num.compare100.feedback.first-digit', {
          big: Math.max(d.a, d.b),
          small: Math.min(d.a, d.b),
          t: tensOf(Math.max(d.a, d.b)),
        })
      case 'num.compare100.ones-first': {
        if (d.form === 'extreme') return undefined
        const big = Math.max(d.a, d.b)
        const small = Math.min(d.a, d.b)
        return t.say('num.compare100.feedback.ones-first', {
          big,
          small,
          tb: tensOf(big),
          ts: tensOf(small),
        })
      }
      case 'num.compare20.sign-reversed':
        return t.say('num.compare20.feedback.sign-reversed')
      default:
        return undefined
    }
  },
})
