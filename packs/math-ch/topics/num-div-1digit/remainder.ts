/**
 * Division with remainder (theory.md sections 1, 3 R1–R3, 5 and 8 D): find the
 * largest multiple of d not above a; what is left is the remainder, smaller
 * than d. 38 : 7 = 5 R 3 because 5 · 7 + 3 = 38. Semi-written items split
 * a − r like num.div1.semi; stories ask what the remainder means.
 */
import { E, rat, type AnswerSpec } from '@openmathesis/core'
import {
  defineGenerator,
  pickPerson,
  type BugDef,
  type DotFieldScene,
  type LevelDef,
  type NumberLineScene,
  type Prompt,
  type Said,
  type Step,
  type Toolkit,
  localized,
  NBSP,
} from '@openmathesis/pack-sdk'
import { factStep } from '../num-times-tables/generators.ts'
import { partsOf, partStep, type Part } from './generators.ts'

/** Stories: round up (cabins, tables), round down (tickets, bags), or ask the remainder (marbles). */
export type RemainderStory = 'none' | 'cabins' | 'tables' | 'tickets' | 'bags' | 'marbles'

/** a : d = q R r. */
export interface RemainderData {
  readonly form: 'fact' | 'semi' | 'story'
  /** Dividend q · d + r. */
  readonly a: number
  /** Divisor, 3–9. */
  readonly d: number
  readonly story: RemainderStory
  /** A first name from the pack's pool, for stories ('' otherwise). */
  readonly name: string
}

export const REMAINDER_GENERATOR = 'num.div1.remainder.basic'

interface RemainderLevel extends LevelDef {
  readonly form: RemainderData['form']
}

const REMAINDER_LEVELS: readonly RemainderLevel[] = [
  {
    b: -0.8,
    form: 'fact',
    names: localized(
      'Einmaleins mit Rest: 38 : 7',
      `Livrets avec reste${NBSP}: 38 : 7`,
      'Tabelline con resto: 38 : 7',
      'Times-table facts with a remainder: 38 ÷ 7',
      'Tabella cun rest: 38 : 7',
    ),
  },
  {
    b: 0.3,
    form: 'semi',
    names: localized(
      'Halbschriftlich mit Rest: 457 : 3',
      `Calcul réfléchi avec reste${NBSP}: 457 : 3`,
      'Semiscritto con resto: 457 : 3',
      'Semi-written with a remainder: 457 ÷ 3',
      'Mez en scrit cun rest: 457 : 3',
    ),
  },
  {
    b: 0.8,
    form: 'story',
    names: localized(
      'Der Rest in Geschichten',
      'Le reste dans des histoires',
      'Il resto nelle storie',
      'The remainder in stories',
      'Il rest en istorgias',
    ),
  },
]

/** Stories where the remainder needs one more group. */
const UP: readonly RemainderStory[] = ['cabins', 'tables']

const q = (x: RemainderData) => Math.floor(x.a / x.d)
const r = (x: RemainderData) => x.a % x.d

/** The number a story asks for: one more group, the full groups, or the remainder. */
function storyAnswer(x: RemainderData): number {
  if (UP.includes(x.story)) return q(x) + 1
  if (x.story === 'marbles') return r(x)
  return q(x)
}

function remainderProblems(x: RemainderData, level: RemainderLevel): string[] {
  const problems: string[] = []
  if (x.form !== level.form) problems.push(`form ${x.form} is not in the level`)
  if (x.d < 3 || x.d > 9) problems.push('divisor must be 3–9')
  if (r(x) === 0) problems.push('needs a remainder')
  if (x.form === 'semi') {
    if (x.a < 100 || x.a > 999 || q(x) < 20)
      problems.push('semi-written: 100–999, quotient from 20')
  } else if (x.a > 89 || q(x) < 2 || q(x) > 9) problems.push('dividend up to 89, quotient 2–9')
  if ((x.form === 'story') !== (x.story !== 'none'))
    problems.push('stories only at the story level')
  if ((x.form === 'story') !== (x.name !== '')) problems.push('a name only in stories')
  return problems
}

/** "38 : 7 = 5 R 3" in the locale's notation (theory.md section 7). */
function withRemainder(x: RemainderData, t: Toolkit): Said {
  return t.say('num.div1.remainder.notation', {
    eq: E.eq(E.divide(E.num(x.a), E.num(x.d)), E.num(q(x))),
    r: r(x),
  })
}

/** The dividend as dots in rows of d: q full rows and the remainder in a last row. */
const rowsScene = (x: RemainderData): DotFieldScene => ({
  type: 'dot-field',
  rows: q(x) + 1,
  cols: x.d,
  fill: [
    { count: q(x) * x.d, tone: 'a' },
    { count: r(x), tone: 'b' },
  ],
})

/** Big jumps on the empty number line up to a − r; the gap to a is the remainder. */
function jumpsScene(x: RemainderData, parts: readonly Part[], t: Toolkit): NumberLineScene {
  const stops: number[] = []
  let at = 0
  for (const p of parts) {
    at += p.part
    stops.push(at)
  }
  return {
    type: 'number-line',
    min: 0,
    max: x.a,
    tick: 1,
    labelEvery: 1,
    empty: true,
    marks: [...stops.map((s) => ({ at: s, tone: 'a' as const })), { at: x.a, tone: 'b' }],
    jumps: parts.map((p, i) => ({
      from: i === 0 ? 0 : stops[i - 1]!,
      to: stops[i]!,
      label: t.plain(E.mul(E.num(p.quotient), E.num(x.d))),
    })),
  }
}

/** The steps that find q and r of a fact with remainder (38 : 7). */
function factSteps(x: RemainderData, t: Toolkit): Step[] {
  const m = q(x) * x.d
  return [
    {
      ...factStep(
        t.say('num.div1.remainder.step.row', {
          d: x.d,
          a: x.a,
          m,
          q: q(x),
          eq: E.eq(E.mul(E.num(q(x)), E.num(x.d)), E.num(m)),
        }),
        { a: q(x), b: x.d, missing: 'none' },
      ),
      scene: rowsScene(x),
    },
    t.say('num.div1.remainder.step.rest', {
      r: r(x),
      d: x.d,
      eq: E.eq(E.sub(E.num(x.a), E.num(m)), E.num(r(x))),
    }),
  ]
}

const check = (x: RemainderData) =>
  E.eq(E.add(E.mul(E.num(q(x)), E.num(x.d)), E.num(r(x))), E.num(x.a))

export const remainderGenerator = defineGenerator({
  id: REMAINDER_GENERATOR,
  skill: 'num.div1.remainder',
  levels: REMAINDER_LEVELS,
  generate(level, rng): RemainderData {
    const d = rng.int(3, 9)
    const rest = rng.int(1, d - 1)
    if (level.form === 'semi') {
      const quotient = rng.int(
        Math.max(20, Math.ceil((100 - rest) / d)),
        Math.floor((999 - rest) / d),
      )
      return { form: 'semi', a: quotient * d + rest, d, story: 'none', name: '' }
    }
    const quotient = rng.int(2, 9)
    if (level.form === 'fact') {
      return { form: 'fact', a: quotient * d + rest, d, story: 'none', name: '' }
    }
    const story = rng.pick<RemainderStory>(['cabins', 'tables', 'tickets', 'bags', 'marbles'])
    return { form: 'story', a: quotient * d + rest, d, story, name: pickPerson(rng).name }
  },
  check: remainderProblems,
  answer(x): AnswerSpec {
    if (x.form === 'story') return { kind: 'number', value: rat(storyAnswer(x)) }
    return { kind: 'quotientRemainder', divisor: x.d, quotient: q(x), remainder: r(x) }
  },
  bugs(x): BugDef[] {
    if (x.form === 'story') {
      return UP.includes(x.story)
        ? [
            {
              tag: 'num.div1.remainder.context-not-rounded-up',
              answer: { kind: 'number', value: rat(q(x)) },
            },
          ]
        : []
    }
    return [
      {
        tag: 'num.div1.remainder.too-large',
        answer: { kind: 'quotientRemainder', quotient: q(x) - 1, remainder: r(x) + x.d },
      },
      {
        tag: 'num.div1.remainder.dropped',
        answer: { kind: 'quotientRemainder', quotient: q(x), remainder: 0 },
      },
    ]
  },
  render(x, t): Prompt {
    if (x.form === 'story') {
      return {
        ...t.say('num.div1.remainder.story', {
          story: x.story,
          a: x.story === 'tickets' ? t.money(x.a * 100) : x.a,
          d: x.story === 'tickets' ? t.money(x.d * 100) : x.d,
          name: x.name,
        }),
        input: { kind: 'number' },
      }
    }
    return {
      ...t.say('num.div1.remainder.prompt', { expr: E.divide(E.num(x.a), E.num(x.d)) }),
      input: { kind: 'quotientRemainder' },
    }
  },
  explain(x, t): Step[] {
    const result = t.say('num.div1.semi.step.result', {
      result: withRemainder(x, t),
      check: check(x),
    })
    if (x.form === 'semi') {
      const parts = partsOf({ a: x.a - r(x), d: x.d })
      return [
        {
          ...t.say('num.div1.remainder.step.split', {
            a: x.a,
            d: x.d,
            eq: E.eq(E.num(x.a), E.add(...parts.map((p) => E.num(p.part)), E.num(r(x)))),
          }),
          scene: jumpsScene(x, parts, t),
        },
        ...parts.map((p) => partStep(p, x.d, t)),
        t.say('num.div1.remainder.step.left', { r: r(x), d: x.d }),
        t.say('num.div1.semi.step.sum', {
          eq: E.eq(E.add(...parts.map((p) => E.num(p.quotient))), E.num(q(x))),
        }),
        result,
      ]
    }
    if (x.form === 'fact') return [...factSteps(x, t), result]
    return [
      ...factSteps(x, t),
      t.say('num.div1.remainder.step.story', {
        story: x.story,
        q: q(x),
        r: r(x),
        answer: storyAnswer(x),
        result: withRemainder(x, t),
      }),
    ]
  },
  hints(x, t): Said[] {
    if (x.form === 'story') {
      return [
        t.say('num.div1.remainder.hint.story', { div: E.divide(E.num(x.a), E.num(x.d)) }),
        t.say('num.div1.remainder.hint.use', {
          story: x.story,
          d: x.story === 'tickets' ? t.money(x.d * 100) : x.d,
        }),
      ]
    }
    const first =
      x.form === 'semi'
        ? t.say('num.div1.semi.hint.split', { a: x.a, d: x.d })
        : t.say('num.div1.remainder.hint.row', { d: x.d, a: x.a })
    return [first, t.say('num.div1.remainder.hint.rest', { d: x.d })]
  },
  feedback(tag, x, t) {
    switch (tag) {
      case 'num.div1.remainder.too-large':
        return t.say('num.div1.remainder.feedback.too-large', { rr: r(x) + x.d, d: x.d })
      case 'num.div1.remainder.dropped':
        return t.say('num.div1.remainder.feedback.dropped', {
          eq: E.eq(E.mul(E.num(q(x)), E.num(x.d)), E.num(q(x) * x.d)),
          a: x.a,
          r: r(x),
        })
      case 'num.div1.remainder.context-not-rounded-up':
        return t.say('num.div1.remainder.feedback.round-up', { story: x.story, r: r(x) })
      default:
        return undefined
    }
  },
})
