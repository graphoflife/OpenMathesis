/**
 * Tens and ones (`num.place100`, theory.md sections 1, 5–7): bundles of ten
 * as the first picture, then the place-value table, the expanded form, the
 * value of a digit, number words and unusual bundles. "How many?" pictures
 * are concealed, so read-aloud does not give the answer away.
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
import { boxed } from '../num-add-sub-20/generators.ts'
import { blocks, BOX, reversed, table } from './common.ts'

/**
 * t tens and u ones. `blocks`, `table`, `word`: the number 10·t + u from blocks,
 * the place-value table or the number word; `bundle`: t rods and u cubes with u
 * from 10 to 19; `split`: 10·t + u = □ tens and u ones (or t tens and □ ones);
 * `expanded`: 34 = □ + 4, 34 = 30 + □, □ = 30 + 4; `value`: what a digit of
 * 10·t + u is worth; `unbundle`: 10·t + u = (t − 1) tens and □ ones; `ones`:
 * (10·t + u) ones = □ tens and u ones; `hundred`: 100 = □ tens (t = 10, u = 0).
 */
export type Place100Data =
  | {
      readonly form: 'blocks' | 'table' | 'word' | 'bundle'
      readonly t: number
      readonly u: number
    }
  | {
      readonly form: 'split'
      readonly t: number
      readonly u: number
      readonly ask: 'tens' | 'ones'
      readonly picture: boolean
    }
  | {
      readonly form: 'expanded'
      readonly t: number
      readonly u: number
      readonly ask: 'tens' | 'ones' | 'number'
      readonly picture: boolean
    }
  | {
      readonly form: 'value'
      readonly t: number
      readonly u: number
      readonly digit: 'tens' | 'ones'
    }
  | { readonly form: 'unbundle' | 'ones' | 'hundred'; readonly t: number; readonly u: number }

type Stage = 'compose' | 'split' | 'value' | 'bundles'

interface Place100Level extends LevelDef {
  readonly stage: Stage
}

const LEVELS: readonly Place100Level[] = [
  {
    b: -1.2,
    stage: 'compose',
    names: localized(
      'Zehner und Einer zählen',
      'Compter les dizaines et les unités',
      'Contare decine e unità',
      'Counting tens and ones',
      'Dumbrar dieschinas ed unitads',
    ),
  },
  {
    b: -0.4,
    stage: 'split',
    names: localized(
      'Zahlen zerlegen',
      'Décomposer les nombres',
      'Scomporre i numeri',
      'Splitting numbers',
      'Decumponer dumbers',
    ),
  },
  {
    b: 0.4,
    stage: 'value',
    names: localized(
      'Stellenwert und Zahlwort',
      'Valeur de position et nombre en lettres',
      'Valore posizionale e numeri in parole',
      'Place value and number words',
      'Valur da posiziun e dumbers en pleds',
    ),
  },
  {
    b: 1.2,
    stage: 'bundles',
    names: localized(
      'Bündeln und entbündeln',
      'Grouper et défaire des dizaines',
      'Raggruppare e cambiare',
      'Bundling and unbundling',
      'Gruppar e sgruppar',
    ),
  },
]

const FORMS: Readonly<Record<Stage, readonly Place100Data['form'][]>> = {
  compose: ['blocks', 'table'],
  split: ['split', 'expanded'],
  value: ['value', 'word'],
  bundles: ['bundle', 'unbundle', 'ones', 'hundred'],
}

/** Tens digits of number words: no 80–89, whose Swiss French word depends on the canton. */
const WORD_TENS = [2, 3, 4, 5, 6, 7, 9] as const

/** Ones 1–9 different from t, so a reversal shows (theory.md section 7). */
const onesNot = (rng: Rng, t: number) => {
  const u = rng.int(1, 8)
  return u >= t ? u + 1 : u
}

function pick(stage: Stage, rng: Rng): Place100Data {
  switch (stage) {
    case 'compose': {
      const t = rng.int(1, 9)
      const u = rng.chance(0.15) ? 0 : rng.int(1, 9)
      return { form: rng.chance(0.6) ? 'blocks' : 'table', t, u }
    }
    case 'split': {
      const t = rng.int(1, 9)
      const u = rng.int(1, 9)
      const picture = rng.chance(0.6)
      if (rng.chance(0.5)) {
        return { form: 'split', t, u, ask: rng.chance(0.6) ? 'tens' : 'ones', picture }
      }
      const ask = rng.weighted<'tens' | 'ones' | 'number'>([
        ['tens', 4],
        ['ones', 3],
        ['number', 3],
      ])
      return { form: 'expanded', t, u, ask, picture }
    }
    case 'value': {
      if (rng.chance(0.5)) {
        const digit = rng.chance(0.75) ? 'tens' : 'ones'
        const t = rng.int(1, 9)
        const u = digit === 'tens' && rng.chance(0.1) ? 0 : onesNot(rng, t)
        return { form: 'value', t, u, digit }
      }
      const t = rng.pick(WORD_TENS)
      const u = rng.chance(0.9) ? onesNot(rng, t) : rng.pick([0, t])
      return { form: 'word', t, u }
    }
    case 'bundles': {
      const form = rng.weighted<'bundle' | 'unbundle' | 'ones' | 'hundred'>([
        ['bundle', 4],
        ['unbundle', 2.5],
        ['ones', 2.5],
        ['hundred', 1],
      ])
      switch (form) {
        case 'bundle':
          return { form, t: rng.int(1, 8), u: rng.int(10, 19) }
        case 'unbundle':
          return { form, t: rng.int(2, 9), u: rng.int(0, 9) }
        case 'ones':
          return { form, t: rng.int(2, 4), u: rng.chance(0.85) ? rng.int(1, 9) : 0 }
        case 'hundred':
          return { form, t: 10, u: 0 }
      }
    }
  }
}

function problemsOf(d: Place100Data, level: Place100Level): string[] {
  const problems: string[] = []
  if (!FORMS[level.stage].includes(d.form)) problems.push(`form ${d.form} not in the level`)
  const digits = d.t >= 1 && d.t <= 9 && d.u >= 0 && d.u <= 9
  switch (d.form) {
    case 'blocks':
    case 'table':
    case 'split':
    case 'expanded':
      if (!digits) problems.push('t from 1 to 9, u from 0 to 9')
      if ((d.form === 'split' || d.form === 'expanded') && d.u === 0) problems.push('u ≠ 0')
      break
    case 'value':
      if (!digits || d.u === d.t) problems.push('two different digits')
      if (d.digit === 'ones' && d.u === 0) problems.push('the asked digit is not 0')
      break
    case 'word':
      if (!(WORD_TENS as readonly number[]).includes(d.t) || d.u < 0 || d.u > 9)
        problems.push('number words 20–99 without 80–89')
      break
    case 'bundle':
      if (d.t < 1 || d.t > 8 || d.u < 10 || d.u > 19)
        problems.push('t from 1 to 8, u from 10 to 19')
      break
    case 'unbundle':
      if (d.t < 2 || !digits) problems.push('t from 2 to 9')
      break
    case 'ones':
      if (d.t < 2 || d.t > 4 || !digits) problems.push('21 to 49 ones')
      break
    case 'hundred':
      if (d.t !== 10 || d.u !== 0) problems.push('100 = 10 tens')
      break
  }
  return problems
}

const valueOf = (d: Place100Data) => 10 * d.t + d.u

function answerOf(d: Place100Data): number {
  switch (d.form) {
    case 'split':
      return d.ask === 'tens' ? d.t : d.u
    case 'expanded':
      return d.ask === 'tens' ? 10 * d.t : d.ask === 'ones' ? d.u : valueOf(d)
    case 'value':
      return d.digit === 'tens' ? 10 * d.t : d.u
    case 'unbundle':
      return 10 + d.u
    case 'ones':
    case 'hundred':
      return d.t
    default:
      return valueOf(d)
  }
}

const rev = (x: number) => {
  const r = reversed(x)
  return r === undefined
    ? undefined
    : { tag: 'num.place100.digits-reversed', answer: numberValue(r) }
}

/** "34 = □ tens and 4 ones" with the plural forms of the visible counts. */
function splitSaid(
  t: Toolkit,
  x: number,
  tens: number | null,
  ones: number | null,
  ask: 'tens' | 'ones',
) {
  return t.say('num.place100.prompt.split', {
    n: x,
    tens: tens ?? BOX,
    ones: ones ?? BOX,
    // An asked count takes the plural form, so the word does not give it away.
    tc: tens ?? 2,
    oc: ones ?? 2,
    ask,
    t: tens ?? 0,
    u: ones ?? 0,
  })
}

/** The rods counted in tens and the cubes counted on (theory.md section 8 A). */
function countSteps(d: { t: number; u: number }, t: Toolkit): Step[] {
  const x = 10 * d.t + d.u
  return [
    {
      ...t.say('num.place100.step.rods', { t: d.t, tens: 10 * d.t }),
      scene: blocks([[d.t, d.u]]),
    },
    t.say('num.place100.step.cubes', {
      u: d.u,
      sum: E.eq(E.add(E.num(10 * d.t), E.num(d.u)), E.num(x)),
    }),
    t.say('num.place100.step.write', { x, t: d.t, u: d.u }),
  ]
}

export const place100Generator = defineGenerator({
  id: 'num.place100.basic',
  skill: 'num.place100',
  levels: LEVELS,
  generate: (level, rng): Place100Data => pick(level.stage, rng),
  check: problemsOf,
  answer: (d) => ({ kind: 'number', value: rat(answerOf(d)) }),
  bugs(d) {
    const x = answerOf(d)
    switch (d.form) {
      case 'blocks':
      case 'table':
        return distinctBugs(numberValue(x), [
          rev(x),
          { tag: 'num.place100.pieces-counted-as-ones', answer: numberValue(d.t + d.u) },
        ])
      case 'word':
        return distinctBugs(numberValue(x), [rev(x)])
      case 'expanded':
        if (d.ask === 'tens') {
          return distinctBugs(numberValue(x), [
            { tag: 'num.place100.digit-not-value', answer: numberValue(d.t) },
          ])
        }
        return d.ask === 'number' ? distinctBugs(numberValue(x), [rev(x)]) : []
      case 'value':
        return d.digit === 'tens'
          ? distinctBugs(numberValue(x), [
              { tag: 'num.place100.digit-not-value', answer: numberValue(d.t) },
            ])
          : []
      case 'bundle':
        return distinctBugs(numberValue(x), [
          { tag: 'num.place100.pieces-counted-as-ones', answer: numberValue(d.t + d.u) },
          { tag: 'num.place100.overfull-place-joined', answer: numberValue(100 * d.t + d.u) },
        ])
      default:
        return []
    }
  },
  render(d, t) {
    const x = valueOf(d)
    const input = { kind: 'number' } as const
    switch (d.form) {
      case 'blocks':
        return {
          ...t.say('num.place100.prompt.blocks'),
          scenes: [blocks([[d.t, d.u]], true)],
          input,
        }
      case 'table':
        return { ...t.say('num.place100.prompt.table'), scenes: [table(d.t, d.u, true)], input }
      case 'word':
        return {
          ...t.say('num.place100.prompt.word', {
            word: t.say('num.place100.word', { t: d.t, u: d.u }),
          }),
          input,
        }
      case 'split':
        return {
          ...(d.ask === 'tens'
            ? splitSaid(t, x, null, d.u, 'tens')
            : splitSaid(t, x, d.t, null, 'ones')),
          ...(d.picture ? { scenes: [blocks([[d.t, d.u]], true)] } : {}),
          input,
        }
      case 'expanded': {
        const tens = 10 * d.t
        const eq =
          d.ask === 'tens'
            ? boxed(t, [x, '=', null, '+', d.u])
            : d.ask === 'ones'
              ? boxed(t, [x, '=', tens, '+', null])
              : boxed(t, [null, '=', tens, '+', d.u])
        return {
          ...t.say('num.place100.prompt.expanded', { eq, ask: d.ask, n: x, tens, u: d.u }),
          ...(d.picture ? { scenes: [blocks([[d.t, d.u]], true)] } : {}),
          input,
        }
      }
      case 'value':
        return {
          ...t.say('num.place100.prompt.value', {
            d: d.digit === 'tens' ? d.t : d.u,
            n: x,
          }),
          scenes: [table(d.t, d.u)],
          input,
        }
      case 'bundle':
        return {
          ...t.say('num.place100.prompt.bundle', { t: d.t, u: d.u }),
          scenes: [blocks([[d.t, d.u]], true)],
          input,
        }
      case 'unbundle':
        return {
          ...splitSaid(t, x, d.t - 1, null, 'ones'),
          scenes: [blocks([[d.t, d.u]])],
          input,
        }
      case 'ones':
        return {
          ...t.say('num.place100.prompt.ones', { x, box: BOX, u: d.u }),
          scenes: [blocks([[0, x]], true)],
          input,
        }
      case 'hundred':
        return {
          ...t.say('num.place100.prompt.hundred', { box: BOX }),
          scenes: [blocks([[10, 0]], true)],
          input,
        }
    }
  },
  explain(d, t) {
    const x = valueOf(d)
    switch (d.form) {
      case 'blocks':
        return countSteps(d, t)
      case 'table':
        return [
          {
            ...t.say('num.place100.step.table', { t: d.t, u: d.u, tens: 10 * d.t }),
            scene: table(d.t, d.u),
          },
          t.say('num.place100.step.write', { x, t: d.t, u: d.u }),
        ]
      case 'word': {
        const word = t.say('num.place100.word', { t: d.t, u: d.u })
        const steps: Step[] = [
          {
            ...t.say('num.place100.step.word', { word, t: d.t, u: d.u }),
            scene: blocks([[d.t, d.u]]),
          },
        ]
        if (d.u !== 0) steps.push(t.say('num.place100.step.word-order'))
        steps.push(t.say('num.place100.step.write', { x, t: d.t, u: d.u }))
        return steps
      }
      case 'split':
      case 'expanded':
        return [
          {
            ...t.say('num.place100.step.split', { n: x, t: d.t, u: d.u }),
            scene: blocks([[d.t, d.u]]),
          },
          t.say('num.place100.step.expanded', {
            t: d.t,
            tens: 10 * d.t,
            eq:
              d.form === 'expanded' && d.ask === 'number'
                ? E.eq(E.add(E.num(10 * d.t), E.num(d.u)), E.num(x))
                : E.eq(E.num(x), E.add(E.num(10 * d.t), E.num(d.u))),
          }),
        ]
      case 'value':
        return [
          {
            ...(d.digit === 'tens'
              ? t.say('num.place100.step.value-tens', { t: d.t, tens: 10 * d.t })
              : t.say('num.place100.step.value-ones', { u: d.u })),
            scene: table(d.t, d.u),
          },
        ]
      case 'bundle': {
        const r = d.u - 10
        return [
          {
            ...t.say('num.place100.step.bundle', {
              u: d.u,
              eq: E.eq(E.num(d.u), E.add(E.num(10), E.num(r))),
            }),
            scene: blocks([[d.t, d.u]]),
          },
          {
            ...t.say('num.place100.step.bundled', { t: d.t + 1, u: r }),
            scene: blocks([[d.t + 1, r]]),
          },
          t.say('num.place100.step.write', { x, t: d.t + 1, u: r }),
        ]
      }
      case 'unbundle':
        return [
          {
            ...t.say('num.place100.step.unbundle', { n: x, t: d.t, u: d.u }),
            scene: blocks([[d.t - 1, d.u + 10]]),
          },
          t.say('num.place100.step.unbundled', {
            n: x,
            t: d.t - 1,
            eq: E.eq(E.add(E.num(d.u), E.num(10)), E.num(d.u + 10)),
            ones: d.u + 10,
          }),
        ]
      case 'ones':
        return [
          {
            ...t.say('num.place100.step.ones', { x, t: d.t, u: d.u }),
            scene: blocks([[d.t, d.u]]),
          },
          t.say('num.place100.step.ones-result', { x, t: d.t, u: d.u }),
        ]
      case 'hundred':
        return [
          { ...t.say('num.place100.step.hundred'), scene: blocks([[10, 0]]) },
          t.say('num.place100.step.hundred-result'),
        ]
    }
  },
  hints(d, t) {
    const x = valueOf(d)
    switch (d.form) {
      case 'blocks':
        return [t.say('num.place100.hint.rods'), t.say('num.place100.hint.count-on')]
      case 'table':
        return [t.say('num.place100.hint.table'), t.say('num.place100.hint.tens-first')]
      case 'word':
        return [t.say('num.place100.hint.word'), t.say('num.place100.hint.tens-first')]
      case 'split':
        return [t.say('num.place100.hint.rods'), t.say('num.place100.hint.split')]
      case 'expanded':
        return [
          t.say('num.place100.hint.expanded', { n: x }),
          d.ask === 'ones'
            ? t.say('num.place100.hint.split')
            : t.say('num.place100.hint.tens-value', { t: d.t }),
        ]
      case 'value':
        return [t.say('num.place100.hint.place'), t.say('num.place100.hint.ten-is')]
      case 'bundle':
        return [
          t.say('num.place100.hint.bundle'),
          t.say('num.place100.hint.bundle-rest', { u: d.u, r: d.u - 10 }),
        ]
      case 'unbundle':
        return [
          t.say('num.place100.hint.unbundle'),
          t.say('num.place100.hint.unbundle-rest', { u: d.u }),
        ]
      case 'ones':
        return [t.say('num.place100.hint.ones'), t.say('num.place100.hint.ones-tens', { x })]
      case 'hundred':
        return [t.say('num.place100.hint.hundred'), t.say('num.place100.hint.hundred-steps')]
    }
  },
  feedback(tag, d, t) {
    switch (tag) {
      case 'num.place100.digits-reversed':
        return t.say('num.place100.feedback.reversed', { t: d.t, u: d.u })
      case 'num.place100.pieces-counted-as-ones':
        return t.say('num.place100.feedback.pieces')
      case 'num.place100.digit-not-value':
        return t.say('num.place100.feedback.digit-value', { t: d.t, tens: 10 * d.t })
      case 'num.place100.overfull-place-joined':
        return t.say('num.place100.feedback.overfull', { u: d.u })
      default:
        return undefined
    }
  },
})
