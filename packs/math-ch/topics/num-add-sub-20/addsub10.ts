/**
 * Plus and minus within 10 (`num.addsub10`, theory.md sections 3, 5 and 7):
 * counters in the first row of the twenty-frame, crossed out for taking away;
 * the five as a landmark; task families from three numbers at the top level.
 */
import { E, rat, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  type LevelDef,
  type Step,
  type Toolkit,
  localized,
  distinctBugs,
  numberValue,
} from '@openmathesis/pack-sdk'
import { frame } from './common.ts'

/**
 * `a + b` or `a − b` with a result from 0 to 10. With `known` (task family) the
 * prompt first gives the addition `known[0] + known[1]` of the same three numbers.
 */
export interface AddSub10Data {
  readonly a: number
  readonly b: number
  readonly op: 'add' | 'sub'
  readonly known?: readonly [number, number]
}

interface AddSub10Level extends LevelDef {
  readonly stage: 'small' | 'five' | 'all' | 'family'
}

const LEVELS: readonly AddSub10Level[] = [
  {
    b: -1.2,
    stage: 'small',
    names: localized(
      'Plus und minus 1 und 2',
      'Plus et moins 1 et 2',
      'Più e meno 1 e 2',
      'Plus and minus 1 and 2',
      'Plus e minus 1 e 2',
    ),
  },
  {
    b: -0.4,
    stage: 'five',
    names: localized(
      'Mit der Fünf',
      'Avec le cinq',
      'Con il cinque',
      'With five',
      'Cun il tschintg',
    ),
  },
  {
    b: 0.4,
    stage: 'all',
    names: localized(
      'Alle Aufgaben bis 10',
      'Tous les calculs jusqu’à 10',
      'Tutti i calcoli fino a 10',
      'All facts to 10',
      'Tut ils quints fin 10',
    ),
  },
  {
    b: 1.2,
    stage: 'family',
    names: localized(
      'Aufgabenfamilien',
      'Familles de calculs',
      'Famiglie di calcoli',
      'Task families',
      'Famiglias da quints',
    ),
  },
]

const resultOf = (d: AddSub10Data) => (d.op === 'add' ? d.a + d.b : d.a - d.b)

function pickSmall(rng: Rng): AddSub10Data {
  const b = rng.int(1, 2)
  if (rng.chance(0.5)) return { a: rng.int(b + 1, 10), b, op: 'sub' }
  const a = rng.int(1, 10 - b)
  return rng.chance(0.25) ? { a: b, b: a, op: 'add' } : { a, b, op: 'add' }
}

function pickFive(rng: Rng): AddSub10Data {
  const k = rng.int(1, 5)
  switch (rng.int(0, 3)) {
    case 0:
      return { a: 5, b: k, op: 'add' }
    case 1:
      return { a: k, b: 5, op: 'add' }
    case 2:
      return { a: 5 + k, b: 5, op: 'sub' }
    default:
      return { a: 5 + k, b: k, op: 'sub' }
  }
}

function pickAll(rng: Rng): AddSub10Data {
  // About one item in ten with 0 (theory.md section 7).
  if (rng.chance(0.1)) {
    const x = rng.int(1, 9)
    switch (rng.int(0, 3)) {
      case 0:
        return { a: x, b: 0, op: 'add' }
      case 1:
        return { a: 0, b: x, op: 'add' }
      case 2:
        return { a: x, b: 0, op: 'sub' }
      default:
        return { a: x, b: x, op: 'sub' }
    }
  }
  const sum = rng.int(3, 10)
  const part = rng.int(1, sum - 1)
  return rng.chance(0.5) ? { a: part, b: sum - part, op: 'add' } : { a: sum, b: part, op: 'sub' }
}

function pickFamily(rng: Rng): AddSub10Data {
  // Parts of at least 2: plus and minus 1 are already the first level.
  const sum = rng.int(4, 10)
  const p = rng.int(2, sum - 2)
  const q = sum - p
  const form = rng.int(0, 2)
  // The swap of a double is the same task, so a double gets a subtraction.
  if (form === 0 && p !== q) return { a: q, b: p, op: 'add', known: [p, q] }
  return form === 2
    ? { a: sum, b: p, op: 'sub', known: [p, q] }
    : { a: sum, b: q, op: 'sub', known: [p, q] }
}

const PICK = { small: pickSmall, five: pickFive, all: pickAll, family: pickFamily } as const

function fits(d: AddSub10Data, level: AddSub10Level): string[] {
  const problems: string[] = []
  const { a, b } = d
  if (![a, b].every((x) => Number.isInteger(x) && x >= 0 && x <= 10)) problems.push('numbers 0–10')
  const x = resultOf(d)
  if (x < 0 || x > 10) problems.push('result must be 0–10')
  if ((level.stage === 'family') !== (d.known !== undefined)) problems.push('family form')
  switch (level.stage) {
    case 'small':
      if (d.op === 'add' ? Math.min(a, b) < 1 || Math.min(a, b) > 2 : b < 1 || b > 2 || x < 1)
        problems.push('plus or minus 1 or 2')
      break
    case 'five':
      if (d.op === 'add' ? !(a === 5 || b === 5) || a < 1 || b < 1 : a < 6 || !(b === 5 || x === 5))
        problems.push('with the five')
      break
    case 'family': {
      const [p, q] = d.known ?? [0, 0]
      const fam =
        d.op === 'add' ? a === q && b === p && p !== q : a === p + q && (b === p || b === q)
      if (!fam || p < 1 || q < 1) problems.push('not a task family')
      break
    }
    case 'all':
      break
  }
  return problems
}

/** The twenty-frame of the task: both parts in the first row, or the taken-away ones crossed out. */
const picture = (d: AddSub10Data) =>
  d.op === 'add'
    ? frame([
        [d.a, 'a'],
        [d.b, 'b'],
      ])
    : frame([[d.a, 'a']], d.b)

const exprOf = (d: AddSub10Data) =>
  d.op === 'add' ? E.add(E.num(d.a), E.num(d.b)) : E.sub(E.num(d.a), E.num(d.b))

function resultStep(d: AddSub10Data, t: Toolkit): Step {
  const x = resultOf(d)
  const eq = E.eq(exprOf(d), E.num(x))
  return d.op === 'add'
    ? t.say('num.addsub10.step.together', { x, eq })
    : t.say('num.addsub10.step.left', { x, eq })
}

export const addSub10Generator = defineGenerator({
  id: 'num.addsub10.basic',
  skill: 'num.addsub10',
  levels: LEVELS,
  generate: (level, rng): AddSub10Data => PICK[level.stage](rng),
  check: fits,
  // 3 + 5 and 5 + 3 are one fact; a subtraction is its own fact.
  fact: (d) => (d.op === 'add' ? `${Math.min(d.a, d.b)}+${Math.max(d.a, d.b)}` : `${d.a}-${d.b}`),
  answer: (d) => ({ kind: 'number', value: rat(resultOf(d)) }),
  bugs(d) {
    const x = resultOf(d)
    const zero = d.a === 0 || d.b === 0
    return distinctBugs(numberValue(x), [
      zero
        ? undefined
        : {
            tag: 'num.addsub10.count-includes-start',
            answer: numberValue(d.op === 'add' ? x - 1 : x + 1),
          },
      d.op === 'sub'
        ? { tag: 'num.addsub10.adds-in-subtraction', answer: numberValue(d.a + d.b) }
        : undefined,
      zero && x !== 0 ? { tag: 'num.addsub10.zero-gives-zero', answer: numberValue(0) } : undefined,
    ])
  },
  render(d, t) {
    const expr = exprOf(d)
    if (d.known) {
      const [p, q] = d.known
      return {
        ...t.say('num.addsub10.prompt.family', {
          known: E.eq(E.add(E.num(p), E.num(q)), E.num(p + q)),
          expr,
        }),
        input: { kind: 'number' },
      }
    }
    return {
      ...t.say('common.calculate', { expr }),
      scenes: [picture(d)],
      input: { kind: 'number' },
    }
  },
  explain(d, t) {
    const x = resultOf(d)
    if (d.known) {
      const [p, q] = d.known
      const known = E.eq(E.add(E.num(p), E.num(q)), E.num(p + q))
      if (d.op === 'add') {
        return [
          t.say('num.addsub10.step.swap', {
            eq: E.eq(E.add(E.num(d.a), E.num(d.b)), E.add(E.num(p), E.num(q))),
          }),
          resultStep(d, t),
        ]
      }
      return [
        {
          ...t.say('num.addsub10.step.family', { known, b: d.b }),
          scene: frame(
            [
              [x, 'a'],
              [d.b, 'b'],
            ],
            d.b,
          ),
        },
        resultStep(d, t),
      ]
    }
    if (d.op === 'add') {
      if (d.a === 0 || d.b === 0) {
        return [{ ...t.say('num.addsub10.step.zero-add'), scene: picture(d) }, resultStep(d, t)]
      }
      const steps: Step[] = [
        { ...t.say('num.addsub10.step.lay-add', { a: d.a, b: d.b }), scene: picture(d) },
      ]
      // The gap after five shows 7 as 5 and 2 (Kraft der Fünf).
      if (x >= 6 && x <= 9 && d.a !== 5 && d.b !== 5) {
        steps.push(t.say('num.addsub10.step.five', { x, rest: x - 5 }))
      }
      steps.push(resultStep(d, t))
      return steps
    }
    if (d.b === 0) {
      return [{ ...t.say('num.addsub10.step.zero-sub'), scene: picture(d) }, resultStep(d, t)]
    }
    return [
      { ...t.say('num.addsub10.step.lay-sub', { a: d.a, b: d.b }), scene: picture(d) },
      resultStep(d, t),
    ]
  },
  hints(d, t) {
    if (d.known) {
      const [p, q] = d.known
      return [
        t.say('num.addsub10.hint.family', { p, q, s: p + q }),
        d.op === 'add'
          ? t.say('num.addsub10.hint.swap')
          : t.say('num.addsub10.hint.reverse', { a: d.a, b: d.b }),
      ]
    }
    const zero = d.a === 0 || d.b === 0
    if (zero) return [t.say('num.addsub10.hint.frame'), t.say('num.addsub10.hint.zero')]
    return [
      t.say('num.addsub10.hint.frame'),
      t.say(d.op === 'add' ? 'num.addsub10.hint.add' : 'num.addsub10.hint.sub', {
        a: d.a,
        b: d.b,
      }),
    ]
  },
  feedback(tag, d, t) {
    switch (tag) {
      case 'num.addsub10.count-includes-start':
        return t.say(
          d.op === 'add' ? 'num.addsub10.feedback.count-on' : 'num.addsub10.feedback.count-back',
        )
      case 'num.addsub10.adds-in-subtraction':
        return t.say('num.addsub10.feedback.adds', { b: d.b })
      case 'num.addsub10.zero-gives-zero':
        return t.say('num.addsub10.feedback.zero')
      default:
        return undefined
    }
  },
})
