/**
 * Comparing to 20 (`num.compare20`, theory.md sections 3–7), by the ten first: L1 comparing
 * amounts; L2 signs up to 10; L3 with teen numbers; L4 largest, smallest, how many more.
 */
import { E, rat, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  type DotFieldScene,
  type LevelDef,
  type Said,
  type Step,
  type Toolkit,
  localized,
} from '@openmathesis/pack-sdk'
import { distinctBugs, numberValue } from '../../src/lib.ts'
import { boxed } from '../num-add-sub-20/generators.ts'
import { chain, frame, line, n, relation, relOf, rowSaid } from './common.ts'

/**
 * `frames`: two frames, where are more (top, bottom, the same); `sign`: a □ b
 * with <, >, =; `larger`: which of two numbers is larger; `extreme`: the
 * largest or smallest of three or four; `more`: how many more or fewer.
 */
export type Compare20Data =
  | { readonly form: 'frames'; readonly top: number; readonly bottom: number }
  | {
      readonly form: 'sign'
      readonly a: number
      readonly b: number
      readonly picture: 'frames' | 'line'
    }
  | { readonly form: 'larger'; readonly a: number; readonly b: number }
  | {
      readonly form: 'extreme'
      readonly numbers: readonly number[]
      readonly want: 'largest' | 'smallest'
    }
  | {
      readonly form: 'more'
      readonly top: number
      readonly bottom: number
      readonly ask: 'more' | 'fewer'
    }

interface Compare20Level extends LevelDef {
  readonly stage: 'pictures' | 'to10' | 'teens' | 'several'
}

const COMPARE_LEVELS: readonly Compare20Level[] = [
  {
    b: -1.2,
    stage: 'pictures',
    names: localized(
      'Mengen vergleichen',
      'Comparer des quantités',
      'Confrontare quantità',
      'Comparing amounts',
      'Cumparegliar quantitads',
    ),
  },
  {
    b: -0.4,
    stage: 'to10',
    names: localized(
      'Zeichen bis 10',
      'Les signes jusqu’à 10',
      'I segni fino a 10',
      'Signs up to 10',
      'Ils segns fin 10',
    ),
  },
  {
    b: 0.4,
    stage: 'teens',
    names: localized(
      'Mit Zehnerzahlen',
      'Avec les nombres de 10 à 20',
      'Con i numeri da 10 a 20',
      'With teen numbers',
      'Cun ils dumbers da 10 fin 20',
    ),
  },
  {
    b: 1.2,
    stage: 'several',
    names: localized(
      'Grösste, kleinste, wie viele mehr',
      'Le plus grand, le plus petit, combien de plus',
      'Il più grande, il più piccolo, quanti di più',
      'Largest, smallest, how many more',
      'Il pli grond, il pli pitschen, quants dapli',
    ),
  },
]

/** a and b for the teen level: mostly a teen number whose ones are at most the one-digit number. */
function pickTeenPair(rng: Rng): [number, number] {
  const kind = rng.weighted<'trap' | 'teens' | 'plain'>([
    ['trap', 6],
    ['teens', 2.5],
    ['plain', 1.5],
  ])
  let teen: number
  let other: number
  if (kind === 'trap') {
    other = rng.int(2, 9)
    teen = 10 + rng.int(Math.max(1, other - 7), other)
  } else if (kind === 'teens') {
    teen = rng.int(11, 19)
    other = rng.int(11, 18)
    if (other >= teen) other++
    if (other > 19) other = teen - 1
  } else {
    other = rng.int(2, 8)
    teen = 10 + rng.int(other + 1, 9)
  }
  return rng.chance(0.5) ? [teen, other] : [other, teen]
}

const SIGN_INDEX = { lt: 0, gt: 1, eq: 2 } as const

/** The sign a student who looks at the ones only would set (theory.md section 6). */
function onesOnlyRel(a: number, b: number) {
  return a >= 10 || b >= 10 ? relOf(a % 10, b % 10) : undefined
}

/** Whether the number has a full ten (10 to 20). */
const hasTen = (x: number) => x >= 10

export const compare20Generator = defineGenerator({
  id: 'num.compare20.basic',
  skill: 'num.compare20',
  levels: COMPARE_LEVELS,
  generate(level, rng): Compare20Data {
    switch (level.stage) {
      case 'pictures': {
        const top = rng.int(3, 15)
        const diff = rng.chance(0.12) ? 0 : rng.int(1, 5)
        const other = rng.chance(0.5) && top - diff >= 3 ? top - diff : top + diff
        return { form: 'frames', top, bottom: other > 15 ? top - diff : other }
      }
      case 'to10': {
        const a = rng.int(1, 10)
        if (rng.chance(0.12)) return { form: 'sign', a, b: a, picture: 'frames' }
        const b = rng.int(1, 9)
        return { form: 'sign', a, b: b >= a ? b + 1 : b, picture: 'frames' }
      }
      case 'teens': {
        if (rng.chance(0.3)) {
          const [a, b] = pickTeenPair(rng)
          return { form: 'larger', a, b }
        }
        if (rng.chance(0.1)) {
          const a = rng.int(11, 19)
          return { form: 'sign', a, b: a, picture: 'line' }
        }
        const [a, b] = pickTeenPair(rng)
        return { form: 'sign', a, b, picture: 'line' }
      }
      case 'several': {
        if (rng.chance(0.5)) {
          const count = rng.chance(0.5) ? 3 : 4
          const small = rng.sample([2, 3, 4, 5, 6, 7, 8, 9], count === 3 ? 1 : 2)
          const teens = rng.sample([11, 12, 13, 14, 15, 16, 17, 18, 19], count - small.length)
          return {
            form: 'extreme',
            numbers: rng.shuffle([...small, ...teens]),
            want: rng.chance(0.5) ? 'largest' : 'smallest',
          }
        }
        const larger = rng.int(6, 20)
        const smaller = larger - rng.int(1, 5)
        const largerOnTop = rng.chance(0.5)
        return {
          form: 'more',
          top: largerOnTop ? larger : smaller,
          bottom: largerOnTop ? smaller : larger,
          ask: rng.chance(0.6) ? 'more' : 'fewer',
        }
      }
    }
  },
  check(d, level) {
    const problems: string[] = []
    const forms = {
      pictures: ['frames'],
      to10: ['sign'],
      teens: ['sign', 'larger'],
      several: ['extreme', 'more'],
    }[level.stage]
    if (!forms.includes(d.form)) problems.push(`form ${d.form} not in the level`)
    switch (d.form) {
      case 'frames':
        if (d.top < 3 || d.top > 15 || d.bottom < 3 || d.bottom > 15) problems.push('amounts 3–15')
        if (Math.abs(d.top - d.bottom) > 5) problems.push('difference at most 5')
        break
      case 'sign':
        if (level.stage === 'to10' && (d.a > 10 || d.b > 10)) problems.push('numbers up to 10')
        if (level.stage === 'teens' && d.a < 11 && d.b < 11) problems.push('a teen number')
        if (Math.min(d.a, d.b) < 1 || Math.max(d.a, d.b) > 20) problems.push('numbers 1–20')
        break
      case 'larger':
        if (d.a === d.b) problems.push('two different numbers')
        if (d.a < 11 && d.b < 11) problems.push('a teen number')
        break
      case 'extreme':
        if (new Set(d.numbers).size !== d.numbers.length) problems.push('distinct numbers')
        if (d.numbers.length < 3 || d.numbers.length > 4) problems.push('three or four numbers')
        if (!d.numbers.some(hasTen) || d.numbers.every(hasTen))
          problems.push('mix with and without ten')
        break
      case 'more': {
        const diff = Math.abs(d.top - d.bottom)
        if (diff < 1 || diff > 5) problems.push('difference 1–5')
        if (Math.max(d.top, d.bottom) > 20 || Math.min(d.top, d.bottom) < 1) problems.push('1–20')
        break
      }
    }
    return problems
  },
  answer(d) {
    switch (d.form) {
      case 'frames':
        return {
          kind: 'choice',
          count: 3,
          correct: d.top > d.bottom ? 0 : d.top < d.bottom ? 1 : 2,
        }
      case 'sign':
        return { kind: 'choice', count: 3, correct: SIGN_INDEX[relOf(d.a, d.b)] }
      case 'larger':
        return { kind: 'choice', count: 2, correct: d.a > d.b ? 0 : 1 }
      case 'extreme':
        return {
          kind: 'choice',
          count: d.numbers.length,
          correct: d.numbers.indexOf(extremeOf(d.numbers, d.want)),
        }
      case 'more':
        return { kind: 'number', value: rat(Math.abs(d.top - d.bottom)) }
    }
  },
  bugs(d) {
    const choice = (index: number) => ({ kind: 'choice' as const, index })
    switch (d.form) {
      case 'frames':
        return []
      case 'sign': {
        const correct = relOf(d.a, d.b)
        const onesOnly = onesOnlyRel(d.a, d.b)
        const out = []
        if (onesOnly !== undefined && onesOnly !== correct)
          out.push({ tag: 'num.compare20.ones-only', answer: choice(SIGN_INDEX[onesOnly]) })
        if (correct !== 'eq') {
          const other = SIGN_INDEX[correct === 'lt' ? 'gt' : 'lt']
          if (!out.some((b) => b.answer.index === other))
            out.push({ tag: 'num.compare20.sign-reversed', answer: choice(other) })
        }
        return out
      }
      case 'larger': {
        const onesOnly = onesOnlyRel(d.a, d.b)
        if (onesOnly === undefined || onesOnly === 'eq' || onesOnly === relOf(d.a, d.b)) return []
        return [{ tag: 'num.compare20.ones-only', answer: choice(onesOnly === 'gt' ? 0 : 1) }]
      }
      case 'extreme': {
        const ones = d.numbers.map((x) => x % 10)
        const pick = d.want === 'largest' ? Math.max(...ones) : Math.min(...ones)
        const candidates = d.numbers.filter((x) => x % 10 === pick)
        const correct = extremeOf(d.numbers, d.want)
        if (candidates.length !== 1 || candidates[0] === correct) return []
        return [
          { tag: 'num.compare20.ones-only', answer: choice(d.numbers.indexOf(candidates[0]!)) },
        ]
      }
      case 'more':
        return distinctBugs(numberValue(Math.abs(d.top - d.bottom)), [
          {
            tag: 'num.compare20.larger-not-difference',
            answer: numberValue(Math.max(d.top, d.bottom)),
          },
        ])
    }
  },
  render(d, t) {
    switch (d.form) {
      case 'frames':
        return {
          ...t.say('num.compare20.prompt.frames'),
          scenes: [frame([[d.top, 'a']], true), frame([[d.bottom, 'b']], true)],
          input: {
            kind: 'choice',
            options: [
              t.msg('num.compare20.option.top'),
              t.msg('num.compare20.option.bottom'),
              t.msg('num.compare20.option.same'),
            ],
          },
        }
      case 'sign':
        return {
          ...t.say('num.compare20.prompt.sign', {
            task: boxed(t, [d.a, null, d.b]),
            a: d.a,
            b: d.b,
          }),
          scenes:
            d.picture === 'frames'
              ? [frame([[d.a, 'a']]), frame([[d.b, 'b']])]
              : [
                  line({
                    marks: [
                      { at: d.a, tone: 'a' },
                      { at: d.b, tone: 'b' },
                    ],
                  }),
                ],
          input: { kind: 'choice', options: ['$<$', '$>$', '$=$'] },
        }
      case 'larger':
        return {
          ...t.say('num.compare20.prompt.larger', { a: d.a, b: d.b }),
          input: { kind: 'choice', options: [t.math(n(d.a)), t.math(n(d.b))] },
        }
      case 'extreme':
        return {
          ...t.say('num.compare20.prompt.extreme', {
            want: d.want,
            list: rowSaid(t, d.numbers),
          }),
          input: { kind: 'choice', options: d.numbers.map((x) => t.math(n(x))) },
        }
      case 'more':
        return {
          ...t.say('num.compare20.prompt.more', {
            top: d.top,
            bottom: d.bottom,
            ask: d.ask,
            side: (d.ask === 'more') === d.top > d.bottom ? 'top' : 'bottom',
          }),
          scenes: [frame([[d.top, 'a']]), frame([[d.bottom, 'b']])],
          input: { kind: 'number' },
        }
    }
  },
  explain(d, t) {
    switch (d.form) {
      case 'frames':
      case 'more':
        return pairSteps(d, t)
      case 'sign':
      case 'larger': {
        const steps = whichLargerSteps(d.a, d.b, t)
        if (d.form === 'larger') return steps
        steps.push(
          t.say(d.a === d.b ? 'num.compare20.step.sign-equal' : 'num.compare20.step.sign', {
            rel: relation(t, d.a, d.b),
          }),
        )
        return steps
      }
      case 'extreme': {
        const x = extremeOf(d.numbers, d.want)
        return [
          t.say('num.compare20.step.ten-first'),
          t.say('num.compare20.step.order', { chain: chain(t, d.numbers) }),
          t.say('num.compare20.step.extreme', { want: d.want, x }),
        ]
      }
    }
  },
  hints(d, t) {
    switch (d.form) {
      case 'frames':
        return [t.say('num.compare20.hint.pairs'), t.say('num.compare20.hint.no-partner')]
      case 'more':
        return [
          t.say('num.compare20.hint.pairs'),
          t.say('num.compare20.hint.count-up', {
            small: Math.min(d.top, d.bottom),
            large: Math.max(d.top, d.bottom),
          }),
        ]
      case 'sign':
      case 'larger': {
        const hints = [t.say('num.compare20.hint.which'), largerHint(d.a, d.b, t)]
        if (d.form === 'sign') hints.push(t.say('num.compare20.hint.open-side'))
        return hints
      }
      case 'extreme':
        return [t.say('num.compare20.hint.tens-first'), t.say('num.compare20.hint.order')]
    }
  },
  feedback(tag, d, t) {
    switch (tag) {
      case 'num.compare20.ones-only': {
        if (d.form === 'extreme') return t.say('num.compare20.feedback.ones-only-many')
        if (d.form !== 'sign' && d.form !== 'larger') return undefined
        const big = Math.max(d.a, d.b)
        const small = Math.min(d.a, d.b)
        return t.say('num.compare20.feedback.ones-only', { big, small })
      }
      case 'num.compare20.sign-reversed':
        return t.say('num.compare20.feedback.sign-reversed')
      case 'num.compare20.larger-not-difference':
        return d.form === 'more'
          ? t.say('num.compare20.feedback.larger-not-difference', {
              large: Math.max(d.top, d.bottom),
            })
          : undefined
      default:
        return undefined
    }
  },
})

function extremeOf(numbers: readonly number[], want: 'largest' | 'smallest'): number {
  return want === 'largest' ? Math.max(...numbers) : Math.min(...numbers)
}

/** Pairing on a two-row dot field: the larger amount above, the empty places below have no partner. */
function pairSteps(d: Extract<Compare20Data, { form: 'frames' | 'more' }>, t: Toolkit): Step[] {
  const large = Math.max(d.top, d.bottom)
  const small = Math.min(d.top, d.bottom)
  const diff = large - small
  const field: DotFieldScene = {
    type: 'dot-field',
    rows: 2,
    cols: large,
    fill: [
      { count: large, tone: d.top >= d.bottom ? 'a' : 'b' },
      { count: small, tone: d.top >= d.bottom ? 'b' : 'a' },
    ],
  }
  const first = { ...t.say('num.compare20.step.pairs'), scene: field }
  if (diff === 0) return [first, t.say('num.compare20.step.same')]
  const side = d.top > d.bottom ? 'top' : 'bottom'
  if (d.form === 'frames') {
    return [first, t.say('num.compare20.step.no-partner', { diff, small, side })]
  }
  return [
    first,
    t.say('num.compare20.step.no-partner', { diff, small, side }),
    t.say('num.compare20.step.more-result', {
      eq: E.eq(E.add(n(small), n(diff)), n(large)),
      diff,
      ask: d.ask,
      side: d.ask === 'more' ? side : side === 'top' ? 'bottom' : 'top',
    }),
  ]
}

/** Which of two numbers is larger: by the full ten first, then by the ones (theory.md section 5). */
function whichLargerSteps(a: number, b: number, t: Toolkit): Step[] {
  if (a === b) return [t.say('num.compare20.step.equal', { a })]
  const big = Math.max(a, b)
  const small = Math.min(a, b)
  const result = t.say('num.compare20.step.larger', { big, small })
  if (hasTen(big) && !hasTen(small)) {
    return [
      {
        ...t.say('num.compare20.step.one-ten', { big, ones: big - 10, small }),
        scene: frame([
          [10, 'a'],
          [big - 10, 'a'],
        ]),
      },
      result,
    ]
  }
  if (hasTen(small)) {
    return [t.say('num.compare20.step.both-tens', { ua: a - 10, ub: b - 10, a, b }), result]
  }
  return [
    {
      ...t.say('num.compare20.step.right', { big, small }),
      scene: line(
        {
          marks: [
            { at: small, tone: 'b' },
            { at: big, tone: 'a' },
          ],
        },
        0,
        10,
        5,
      ),
    },
    result,
  ]
}

function largerHint(a: number, b: number, t: Toolkit): Said {
  const big = Math.max(a, b)
  const small = Math.min(a, b)
  if (a === b) return t.say('num.compare20.hint.same-number')
  if (hasTen(big) && !hasTen(small))
    return t.say('num.compare20.hint.full-row', { big, ones: big - 10, small })
  if (hasTen(small)) return t.say('num.compare20.hint.both-tens')
  return t.say('num.compare20.hint.right')
}
