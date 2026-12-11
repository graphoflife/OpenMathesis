/**
 * Whole tens (`num.addsub100.tens`, theory.md sections 1, 3 and 7, stages 1–2):
 * 40 + 30 by analogy with 4 + 3, a two-digit number plus or minus whole tens,
 * and the way to or from the neighbouring ten (47 + 3, 63 − 3, 60 − 4). The
 * tens fact opens into `num.addsub10.basic`, the neighbouring ten into
 * `num.bonds10.basic`.
 */
import { E, rat, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  type LevelDef,
  type Scene,
  type Step,
  type Toolkit,
  localized,
  distinctBugs,
  numberValue,
} from '@openmathesis/pack-sdk'
import type { AddSub10Data } from '../num-add-sub-20/addsub10.ts'
import type { BondData } from '../num-add-sub-20/generators.ts'
import {
  blocks,
  onesOf,
  rechenstrich as strich,
  stepLabel,
  tensOf,
} from '../num-numbers-100/common.ts'

/**
 * a + b or a − b. `picture`: blocks for adding, a concealed Rechenstrich for
 * subtracting; `analogy`: the fact to 10 is given first; `calc`: bare.
 */
export interface Tens100Data {
  readonly a: number
  readonly b: number
  readonly op: 'add' | 'sub'
  readonly form: 'picture' | 'analogy' | 'calc'
}

/** 40 + 30; 47 + 30, 63 − 20; 47 + 3; 63 − 3; 60 − 4. */
type Kind = 'whole' | 'plus-tens' | 'to-ten' | 'down-to-ten' | 'from-ten'

interface Tens100Level extends LevelDef {
  readonly kinds: readonly Kind[]
  readonly forms: readonly Tens100Data['form'][]
}

const LEVELS: readonly Tens100Level[] = [
  {
    b: -1.4,
    kinds: ['whole'],
    forms: ['picture', 'analogy'],
    names: localized(
      'Zehnerzahlen: 40 + 30',
      'Dizaines entières : 40 + 30',
      'Decine intere: 40 + 30',
      'Whole tens: 40 + 30',
      'Dieschinas entiras: 40 + 30',
    ),
  },
  {
    b: -0.7,
    kinds: ['plus-tens'],
    forms: ['picture', 'calc'],
    names: localized(
      'Plus und minus Zehner: 47 + 30',
      'Plus et moins des dizaines : 47 + 30',
      'Più e meno decine: 47 + 30',
      'Plus and minus tens: 47 + 30',
      'Plus e minus dieschinas: 47 + 30',
    ),
  },
  {
    b: -0.1,
    kinds: ['to-ten', 'down-to-ten', 'from-ten'],
    forms: ['picture', 'calc'],
    names: localized(
      'Zum Nachbarzehner: 47 + 3, 60 − 4',
      'Vers la dizaine voisine : 47 + 3, 60 − 4',
      'Alla decina vicina: 47 + 3, 60 − 4',
      'To the neighbouring ten: 47 + 3, 60 − 4',
      'Tar la dieschina vischina: 47 + 3, 60 − 4',
    ),
  },
  {
    b: 0.5,
    kinds: ['whole', 'plus-tens', 'to-ten', 'down-to-ten', 'from-ten'],
    forms: ['calc'],
    names: localized(
      'Gemischt, ohne Bild',
      'Mélangé, sans image',
      'Misti, senza immagine',
      'Mixed, without a picture',
      'Maschadà, senza maletg',
    ),
  },
]

export function kindOf(d: { a: number; b: number; op: 'add' | 'sub' }): Kind | undefined {
  const u = onesOf(d.a)
  if (d.b % 10 === 0) return u === 0 ? 'whole' : 'plus-tens'
  if (d.b > 9) return undefined
  if (d.op === 'add') return u !== 0 && u + d.b === 10 ? 'to-ten' : undefined
  if (u === 0) return 'from-ten'
  return d.b === u ? 'down-to-ten' : undefined
}

const resultOf = (d: Tens100Data) => (d.op === 'add' ? d.a + d.b : d.a - d.b)

function pickKind(kind: Kind, rng: Rng): Omit<Tens100Data, 'form'> {
  const op = rng.chance(0.5) ? 'add' : 'sub'
  switch (kind) {
    case 'whole': {
      if (op === 'add') {
        const ka = rng.int(1, 8)
        return { a: 10 * ka, b: 10 * rng.int(1, 10 - ka), op }
      }
      const ka = rng.int(2, 10)
      return { a: 10 * ka, b: 10 * rng.int(1, ka - 1), op }
    }
    case 'plus-tens': {
      if (op === 'add') {
        const t = rng.int(1, 8)
        return { a: 10 * t + rng.int(1, 9), b: 10 * rng.int(1, 9 - t), op }
      }
      const t = rng.int(2, 9)
      return { a: 10 * t + rng.int(1, 9), b: 10 * rng.int(1, t - 1), op }
    }
    case 'to-ten': {
      const u = rng.int(1, 8)
      return { a: 10 * rng.int(1, 9) + u, b: 10 - u, op: 'add' }
    }
    case 'down-to-ten': {
      const u = rng.int(2, 9)
      return { a: 10 * rng.int(1, 9) + u, b: u, op: 'sub' }
    }
    case 'from-ten':
      return { a: 10 * rng.int(2, 10), b: rng.int(1, 9), op: 'sub' }
  }
}

function pick(level: Tens100Level, rng: Rng): Tens100Data {
  const kind =
    level.kinds.length === 1
      ? level.kinds[0]!
      : level.kinds.length === 3
        ? rng.weighted<Kind>([
            ['to-ten', 4],
            ['down-to-ten', 3],
            ['from-ten', 3],
          ])
        : rng.weighted<Kind>([
            ['whole', 2],
            ['plus-tens', 4],
            ['to-ten', 1.5],
            ['down-to-ten', 1.2],
            ['from-ten', 1.3],
          ])
  const task = pickKind(kind, rng)
  const form =
    level.forms.length === 1
      ? level.forms[0]!
      : level.forms.includes('analogy')
        ? rng.chance(0.5)
          ? 'analogy'
          : 'picture'
        : rng.chance(0.6)
          ? 'picture'
          : 'calc'
  return { ...task, form }
}

function problemsOf(d: Tens100Data, level: Tens100Level): string[] {
  const problems: string[] = []
  const kind = kindOf(d)
  if (kind === undefined || !level.kinds.includes(kind)) problems.push('kind not in the level')
  if (!level.forms.includes(d.form)) problems.push(`form ${d.form} not in the level`)
  if (d.form === 'analogy' && kind !== 'whole') problems.push('the analogy is for whole tens')
  const x = resultOf(d)
  if (d.a < 10 || d.a > 100 || d.b < 1 || x < 10 || x > 100) problems.push('numbers 10–100')
  if (kind === 'plus-tens' && (x > 99 || x < 11)) problems.push('result keeps its ones')
  return problems
}

const exprOf = (d: { a: number; b: number; op: 'add' | 'sub' }) =>
  d.op === 'add' ? E.add(E.num(d.a), E.num(d.b)) : E.sub(E.num(d.a), E.num(d.b))

/** Blocks of both numbers for adding; the Rechenstrich of the jump for subtracting. */
function picture(d: Tens100Data, conceal: boolean): Scene {
  const x = resultOf(d)
  if (d.op === 'add') {
    return blocks(
      [
        [tensOf(d.a), onesOf(d.a), 'a'],
        [tensOf(d.b), onesOf(d.b), 'b'],
      ],
      conceal,
    )
  }
  return strich(
    [{ at: d.a, tone: 'a' }, conceal ? { at: x, label: '?' } : { at: x, tone: 'c' }],
    [{ from: d.a, to: x, label: stepLabel(-d.b) }],
    conceal,
  )
}

/** "4 tens and 3 tens are 7 tens: 4 + 3 = 7", opening into the fact to 10. */
function tensFact(ka: number, kb: number, op: 'add' | 'sub', t: Toolkit): Step {
  const kx = op === 'add' ? ka + kb : ka - kb
  const data: AddSub10Data = { a: ka, b: kb, op }
  return {
    ...t.say('num.addsub100.tens.step.tens', {
      ka,
      kb,
      kx,
      op,
      fact: E.eq(
        op === 'add' ? E.add(E.num(ka), E.num(kb)) : E.sub(E.num(ka), E.num(kb)),
        E.num(kx),
      ),
    }),
    uses: 'num.addsub10',
    sub: { skill: 'num.addsub10', generator: 'num.addsub10.basic', data },
  }
}

export const tens100Generator = defineGenerator({
  id: 'num.addsub100.tens.basic',
  skill: 'num.addsub100.tens',
  levels: LEVELS,
  generate: (level, rng): Tens100Data => pick(level, rng),
  check: problemsOf,
  answer: (d) => ({ kind: 'number', value: rat(resultOf(d)) }),
  bugs(d) {
    const x = resultOf(d)
    const add = d.op === 'add'
    const kind = kindOf(d)
    return distinctBugs(numberValue(x), [
      d.b % 10 === 0
        ? {
            tag: 'num.addsub100.tens.tens-as-ones',
            answer: numberValue(add ? d.a + d.b / 10 : d.a - d.b / 10),
          }
        : undefined,
      kind === 'to-ten'
        ? { tag: 'num.order100.ten-not-changed', answer: numberValue(x - 10) }
        : kind === 'from-ten'
          ? { tag: 'num.order100.ten-not-changed', answer: numberValue(x + 10) }
          : undefined,
      d.b < 10
        ? { tag: 'num.addsub10.count-includes-start', answer: numberValue(add ? x - 1 : x + 1) }
        : undefined,
    ])
  },
  render(d, t) {
    const input = { kind: 'number' } as const
    if (d.form === 'analogy') {
      const ka = d.a / 10
      const kb = d.b / 10
      const kx = resultOf(d) / 10
      return {
        ...t.say('num.addsub10.prompt.family', {
          known: E.eq(
            d.op === 'add' ? E.add(E.num(ka), E.num(kb)) : E.sub(E.num(ka), E.num(kb)),
            E.num(kx),
          ),
          expr: exprOf(d),
        }),
        input,
      }
    }
    return {
      ...t.say('common.calculate', { expr: exprOf(d) }),
      ...(d.form === 'picture' ? { scenes: [picture(d, true)] } : {}),
      input,
    }
  },
  explain(d, t) {
    const x = resultOf(d)
    const result: Step = {
      ...t.say('num.addsub100.tens.step.result', { eq: E.eq(exprOf(d), E.num(x)) }),
      scene: picture(d, false),
    }
    const u = onesOf(d.a)
    switch (kindOf(d)) {
      case 'whole':
        return [tensFact(d.a / 10, d.b / 10, d.op, t), result]
      case 'plus-tens':
        return [
          t.say('num.addsub100.tens.step.ones-stay', { a: d.a, u }),
          tensFact(tensOf(d.a), d.b / 10, d.op, t),
          result,
        ]
      case 'to-ten': {
        const data: BondData = { whole: 10, part: u }
        return [
          {
            ...t.say('num.addsub100.tens.step.to-ten', {
              a: d.a,
              b: d.b,
              ten: x,
              fact: E.eq(E.add(E.num(u), E.num(d.b)), E.num(10)),
            }),
            uses: 'num.bonds10',
            sub: { skill: 'num.bonds10', generator: 'num.bonds10.basic', data },
          },
          result,
        ]
      }
      case 'down-to-ten':
        return [t.say('num.addsub100.tens.step.down-to-ten', { a: d.a, u, ten: x }), result]
      case 'from-ten':
      default: {
        const data: BondData = { whole: 10, part: d.b }
        return [
          {
            ...t.say('num.addsub100.tens.step.from-ten', {
              b: d.b,
              fact: E.eq(E.sub(E.num(10), E.num(d.b)), E.num(10 - d.b)),
            }),
            uses: 'num.bonds10',
            sub: { skill: 'num.bonds10', generator: 'num.bonds10.basic', data },
          },
          {
            ...t.say('num.addsub100.tens.step.from-ten-rest', {
              k: tensOf(d.a) - 1,
              r: 10 - d.b,
              eq: E.eq(exprOf(d), E.num(x)),
            }),
            scene: picture(d, false),
          },
        ]
      }
    }
  },
  hints(d, t) {
    const u = onesOf(d.a)
    const fact = (ka: number, kb: number) =>
      t.say('num.addsub100.tens.hint.fact', {
        expr: d.op === 'add' ? E.add(E.num(ka), E.num(kb)) : E.sub(E.num(ka), E.num(kb)),
      })
    switch (kindOf(d)) {
      case 'whole':
        return [t.say('num.addsub100.tens.hint.like-ones'), fact(d.a / 10, d.b / 10)]
      case 'plus-tens':
        return [t.say('num.addsub100.tens.hint.ones-stay'), fact(tensOf(d.a), d.b / 10)]
      case 'to-ten':
        return [
          t.say('num.addsub100.tens.hint.to-ten', { a: d.a }),
          t.say('num.sub100.cross.hint.from-ten', { fact: E.add(E.num(u), E.num(d.b)) }),
        ]
      case 'down-to-ten':
        return [
          t.say('num.addsub100.tens.hint.down'),
          t.say('num.addsub100.tens.hint.which-ten', { a: d.a }),
        ]
      case 'from-ten':
      default:
        return [
          t.say('num.addsub100.tens.hint.break'),
          t.say('num.sub100.cross.hint.from-ten', { fact: E.sub(E.num(10), E.num(d.b)) }),
        ]
    }
  },
  feedback(tag, d, t) {
    switch (tag) {
      case 'num.addsub100.tens.tens-as-ones':
        return tensAsOnes(d.b, t)
      case 'num.order100.ten-not-changed':
        return t.say('num.order100.feedback.ten-not-changed', {
          dir: d.op === 'add' ? 'up' : 'down',
        })
      case 'num.addsub10.count-includes-start':
        return t.say(
          d.op === 'add' ? 'num.addsub10.feedback.count-on' : 'num.addsub10.feedback.count-back',
        )
      default:
        return undefined
    }
  },
})

/** "The 3 in 30 is 3 tens, so 30, not 3" (shared by the generators of this topic). */
export function tensAsOnes(b: number, t: Toolkit) {
  return t.say('num.addsub100.tens.feedback.tens-as-ones', {
    b,
    k: tensOf(b),
    tens: 10 * tensOf(b),
  })
}
