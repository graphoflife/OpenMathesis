/**
 * Adding and subtracting to 100 without crossing ten (`num.add100.nocross`,
 * `num.sub100.nocross`; theory.md sections 1 and 3, stages 2–3). The ones stay
 * within their ten: 43 + 5 by analogy with 3 + 5, 43 + 25 tens first and then
 * the ones. The tens step opens into `num.addsub100.tens.basic`, the ones step
 * into the first level of the same generator, and that one into
 * `num.addsub10.basic`.
 */
import { E, rat, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  type LevelDef,
  type Scene,
  type Step,
  localized,
  distinctBugs,
  numberValue,
} from '@openmathesis/pack-sdk'
import type { AddSub10Data } from '../num-add-sub-20/addsub10.ts'
import { blocks, onesOf, rechenstrich, stepLabel, tensOf } from '../num-numbers-100/common.ts'
import { tensAsOnes, type Tens100Data } from './tens.ts'

type Sub = NonNullable<Step['sub']>

/** `picture`: blocks for adding, a Rechenstrich for subtracting; `analogy`: the fact to 10 first. */
type Form = 'picture' | 'analogy' | 'calc'

/** The ones fact of a one-digit step (3 + 5 for 43 + 5), opening into the facts to 10. */
function onesFact(u: number, b: number, op: 'add' | 'sub'): Sub {
  const data: AddSub10Data = { a: u, b, op }
  return { skill: 'num.addsub10', generator: 'num.addsub10.basic', data }
}

/** The tens step (43 + 20), opening into the whole-tens generator. */
function tensSub(a: number, tens: number, op: 'add' | 'sub'): Sub {
  const data: Tens100Data = { a, b: tens, op, form: 'calc' }
  return { skill: 'num.addsub100.tens', generator: 'num.addsub100.tens.basic', data }
}

const factExpr = (x: number, y: number, op: 'add' | 'sub') =>
  op === 'add' ? E.add(E.num(x), E.num(y)) : E.sub(E.num(x), E.num(y))

// Adding without crossing ---------------------------------------------------------------

/** a + b; the one-digit addend may come first (5 + 43) at the mixed level. */
export interface Add100NoCrossData {
  readonly a: number
  readonly b: number
  readonly form: Form
}

interface AddLevel extends LevelDef {
  readonly kind: 'one-digit' | 'two-digit' | 'mixed'
  readonly forms: readonly Form[]
}

const ADD_LEVELS: readonly AddLevel[] = [
  {
    b: -1,
    kind: 'one-digit',
    forms: ['picture', 'analogy'],
    names: localized(
      'Plus einstellige Zahl: 43 + 5',
      'Plus un nombre à un chiffre : 43 + 5',
      'Più un numero a una cifra: 43 + 5',
      'Plus a one-digit number: 43 + 5',
      'Plus in dumber cun ina cifra: 43 + 5',
    ),
  },
  {
    b: -0.3,
    kind: 'two-digit',
    forms: ['picture', 'calc'],
    names: localized(
      'Plus zweistellige Zahl: 43 + 25',
      'Plus un nombre à deux chiffres : 43 + 25',
      'Più un numero a due cifre: 43 + 25',
      'Plus a two-digit number: 43 + 25',
      'Plus in dumber cun duas cifras: 43 + 25',
    ),
  },
  {
    b: 0.4,
    kind: 'mixed',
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

/** The number to start from and the one to add: a one-digit first addend is swapped. */
const sortedAdd = (d: { a: number; b: number }): readonly [number, number] =>
  d.a < 10 ? [d.b, d.a] : [d.a, d.b]

function pickAdd(level: AddLevel, rng: Rng): Add100NoCrossData {
  const form = level.forms.length === 1 ? level.forms[0]! : rng.pick(level.forms)
  const oneDigit = level.kind === 'one-digit' || (level.kind === 'mixed' && rng.chance(0.35))
  const u = rng.int(1, 7)
  const a = 10 * rng.int(1, 9) + u
  if (oneDigit) {
    const b = rng.int(2, 9 - u)
    return level.kind === 'mixed' && rng.chance(0.4) ? { a: b, b: a, form } : { a, b, form }
  }
  const t = tensOf(a)
  if (t === 9) return { a: a - 10 * rng.int(1, 4), b: 10 + rng.int(2, 9 - u), form }
  return { a, b: 10 * rng.int(1, 9 - t) + rng.int(2, 9 - u), form }
}

function addProblems(d: Add100NoCrossData, level: AddLevel): string[] {
  const problems: string[] = []
  const [big, small] = sortedAdd(d)
  if (!level.forms.includes(d.form)) problems.push(`form ${d.form} not in the level`)
  if (big < 11 || big > 99 || onesOf(big) === 0) problems.push('a two-digit number not ending in 0')
  if (small < 1 || onesOf(small) === 0) problems.push('the second number must not end in 0')
  if (onesOf(big) + onesOf(small) > 9) problems.push('ones must not cross ten')
  if (big + small > 99) problems.push('sum at most 99')
  if (level.kind === 'one-digit' && (small > 9 || d.a < 10)) problems.push('two-digit + one-digit')
  if (level.kind === 'two-digit' && (small < 10 || d.a < 10)) problems.push('two-digit + two-digit')
  return problems
}

function addPicture(d: Add100NoCrossData, conceal: boolean): Scene {
  return blocks(
    [
      [tensOf(d.a), onesOf(d.a), 'a'],
      [tensOf(d.b), onesOf(d.b), 'b'],
    ],
    conceal,
  )
}

export const add100NoCrossGenerator = defineGenerator({
  id: 'num.add100.nocross.basic',
  skill: 'num.add100.nocross',
  levels: ADD_LEVELS,
  generate: (level, rng): Add100NoCrossData => pickAdd(level, rng),
  check: addProblems,
  answer: (d) => ({ kind: 'number', value: rat(d.a + d.b) }),
  bugs(d) {
    const sum = d.a + d.b
    const [big, small] = sortedAdd(d)
    return distinctBugs(numberValue(sum), [
      small >= 10
        ? {
            tag: 'num.addsub100.tens.tens-as-ones',
            answer: numberValue(big + tensOf(small) + onesOf(small)),
          }
        : undefined,
      small < 10
        ? { tag: 'num.addsub10.count-includes-start', answer: numberValue(sum - 1) }
        : undefined,
    ])
  },
  render(d, t) {
    const input = { kind: 'number' } as const
    const expr = E.add(E.num(d.a), E.num(d.b))
    if (d.form === 'analogy') {
      const u = onesOf(d.a)
      return {
        ...t.say('num.addsub10.prompt.family', {
          known: E.eq(E.add(E.num(u), E.num(d.b)), E.num(u + d.b)),
          expr,
        }),
        input,
      }
    }
    return {
      ...t.say('common.calculate', { expr }),
      ...(d.form === 'picture' ? { scenes: [addPicture(d, true)] } : {}),
      input,
    }
  },
  explain(d, t) {
    const sum = d.a + d.b
    const [big, small] = sortedAdd(d)
    const result = t.say('common.result', {
      result: E.eq(E.add(E.num(d.a), E.num(d.b)), E.num(sum)),
    })
    const steps: Step[] = []
    if (d.a < 10) {
      steps.push(
        t.say('num.addsub10.step.swap', {
          eq: E.eq(E.add(E.num(d.a), E.num(d.b)), E.add(E.num(big), E.num(small))),
        }),
      )
    }
    if (small < 10) {
      const u = onesOf(big)
      steps.push(
        {
          ...t.say('num.add100.nocross.step.ones', {
            eq: E.eq(E.add(E.num(u), E.num(small)), E.num(u + small)),
          }),
          uses: 'num.addsub10',
          sub: onesFact(u, small, 'add'),
        },
        {
          ...t.say('num.add100.nocross.step.tens-stay', {
            k: tensOf(big),
            eq: E.eq(E.add(E.num(big), E.num(small)), E.num(sum)),
          }),
          scene: blocks([
            [tensOf(big), onesOf(big), 'a'],
            [0, small, 'b'],
          ]),
        },
      )
      // The last step already shows the result, unless the task was swapped.
      if (d.a < 10) steps.push(result)
      return steps
    }
    const tens = 10 * tensOf(small)
    const v = onesOf(small)
    const mid = big + tens
    const ones: Add100NoCrossData = { a: mid, b: v, form: 'calc' }
    steps.push(
      {
        ...t.say('num.add100.nocross.step.tens', {
          b: small,
          tens,
          v,
          eq: E.eq(E.add(E.num(big), E.num(tens)), E.num(mid)),
        }),
        uses: 'num.addsub100.tens',
        sub: tensSub(big, tens, 'add'),
      },
      {
        ...t.say('num.sub100.cross.step.add-ones', {
          eq: E.eq(E.add(E.num(mid), E.num(v)), E.num(sum)),
        }),
        scene: rechenstrich(
          [
            { at: big, tone: 'a' },
            { at: mid, tone: 'b' },
            { at: sum, tone: 'c' },
          ],
          [
            { from: big, to: mid, label: stepLabel(tens) },
            { from: mid, to: sum, label: stepLabel(v) },
          ],
        ),
        uses: 'num.add100.nocross',
        sub: { skill: 'num.add100.nocross', generator: 'num.add100.nocross.basic', data: ones },
      },
      result,
    )
    return steps
  },
  hints(d, t) {
    const [big, small] = sortedAdd(d)
    if (small < 10) {
      return [
        t.say('num.add100.nocross.hint.ones'),
        t.say('num.addsub100.tens.hint.fact', { expr: E.add(E.num(onesOf(big)), E.num(small)) }),
      ]
    }
    const tens = 10 * tensOf(small)
    return [
      t.say('num.add100.nocross.hint.split', { b: small, tens, v: onesOf(small) }),
      t.say('num.add100.nocross.hint.tens', {
        expr: E.add(E.num(big), E.num(tens)),
        v: onesOf(small),
      }),
    ]
  },
  feedback(tag, d, t) {
    switch (tag) {
      case 'num.addsub100.tens.tens-as-ones':
        return tensAsOnes(sortedAdd(d)[1], t)
      case 'num.addsub10.count-includes-start':
        return t.say('num.addsub10.feedback.count-on')
      default:
        return undefined
    }
  },
})

// Subtracting without crossing ---------------------------------------------------------

/** m − s with the ones of s at most the ones of m. */
export interface Sub100NoCrossData {
  readonly m: number
  readonly s: number
  readonly form: Form
}

interface SubLevel extends LevelDef {
  readonly kind: 'one-digit' | 'two-digit' | 'mixed'
  readonly forms: readonly Form[]
}

const SUB_LEVELS: readonly SubLevel[] = [
  {
    b: -0.9,
    kind: 'one-digit',
    forms: ['picture', 'analogy'],
    names: localized(
      'Minus einstellige Zahl: 47 − 5',
      'Moins un nombre à un chiffre : 47 − 5',
      'Meno un numero a una cifra: 47 − 5',
      'Minus a one-digit number: 47 − 5',
      'Minus in dumber cun ina cifra: 47 − 5',
    ),
  },
  {
    b: -0.2,
    kind: 'two-digit',
    forms: ['picture', 'calc'],
    names: localized(
      'Minus zweistellige Zahl: 67 − 25',
      'Moins un nombre à deux chiffres : 67 − 25',
      'Meno un numero a due cifre: 67 − 25',
      'Minus a two-digit number: 67 − 25',
      'Minus in dumber cun duas cifras: 67 − 25',
    ),
  },
  {
    b: 0.5,
    kind: 'mixed',
    forms: ['calc'],
    names: localized(
      'Gemischt, auch nahe Zahlen',
      'Mélangé, aussi des nombres proches',
      'Misti, anche numeri vicini',
      'Mixed, also close numbers',
      'Maschadà, era dumbers vischins',
    ),
  },
]

type SubPath = 'one-digit' | 'two-digit' | 'close'

const subPathOf = (d: { m: number; s: number }): SubPath =>
  d.s < 10 ? 'one-digit' : tensOf(d.m) === tensOf(d.s) ? 'close' : 'two-digit'

function pickSub(level: SubLevel, rng: Rng): Sub100NoCrossData {
  const form = level.forms.length === 1 ? level.forms[0]! : rng.pick(level.forms)
  const path: SubPath =
    level.kind === 'mixed'
      ? rng.weighted<SubPath>([
          ['one-digit', 3],
          ['two-digit', 5],
          ['close', 2],
        ])
      : level.kind
  const u = rng.int(3, 9)
  const t = rng.int(path === 'two-digit' ? 2 : 1, 9)
  const m = 10 * t + u
  switch (path) {
    case 'one-digit':
      return { m, s: rng.int(2, u - 1), form }
    case 'close':
      return { m, s: 10 * t + rng.int(1, u - 1), form }
    case 'two-digit': {
      // The result keeps at least one ten: S < M. Ones of s up to the ones of m.
      return { m, s: 10 * rng.int(1, t - 1) + rng.int(2, u), form }
    }
  }
}

function subProblems(d: Sub100NoCrossData, level: SubLevel): string[] {
  const problems: string[] = []
  const path = subPathOf(d)
  const u = onesOf(d.m)
  const v = onesOf(d.s)
  if (!level.forms.includes(d.form)) problems.push(`form ${d.form} not in the level`)
  if (d.m < 11 || d.m > 99 || u === 0) problems.push('a two-digit minuend not ending in 0')
  if (d.s < 1 || v === 0 || v > u) problems.push('ones must not cross ten')
  if (path === 'one-digit' && v === u) problems.push('down to the full ten belongs to the tens')
  if (path === 'close' && v === u) problems.push('close numbers differ')
  if (level.kind !== 'mixed' && path !== level.kind) problems.push(`must be ${level.kind}`)
  return problems
}

function subPicture(d: Sub100NoCrossData, conceal: boolean): Scene {
  const x = d.m - d.s
  return rechenstrich(
    [{ at: d.m, tone: 'a' }, conceal ? { at: x, label: '?' } : { at: x, tone: 'c' }],
    [{ from: d.m, to: x, label: stepLabel(-d.s) }],
    conceal,
  )
}

export const sub100NoCrossGenerator = defineGenerator({
  id: 'num.sub100.nocross.basic',
  skill: 'num.sub100.nocross',
  levels: SUB_LEVELS,
  generate: (level, rng): Sub100NoCrossData => pickSub(level, rng),
  check: subProblems,
  answer: (d) => ({ kind: 'number', value: rat(d.m - d.s) }),
  bugs(d) {
    const x = d.m - d.s
    return distinctBugs(numberValue(x), [
      d.s >= 10
        ? {
            tag: 'num.addsub100.tens.tens-as-ones',
            answer: numberValue(d.m - tensOf(d.s) - onesOf(d.s)),
          }
        : undefined,
      { tag: 'num.addsub10.adds-in-subtraction', answer: numberValue(d.m + d.s) },
      d.s < 10
        ? { tag: 'num.addsub10.count-includes-start', answer: numberValue(x + 1) }
        : undefined,
    ])
  },
  render(d, t) {
    const input = { kind: 'number' } as const
    const expr = E.sub(E.num(d.m), E.num(d.s))
    if (d.form === 'analogy') {
      const u = onesOf(d.m)
      return {
        ...t.say('num.addsub10.prompt.family', {
          known: E.eq(E.sub(E.num(u), E.num(d.s)), E.num(u - d.s)),
          expr,
        }),
        input,
      }
    }
    return {
      ...t.say('common.calculate', { expr }),
      ...(d.form === 'picture' ? { scenes: [subPicture(d, true)] } : {}),
      input,
    }
  },
  explain(d, t) {
    const x = d.m - d.s
    const result: Step = {
      ...t.say('num.sub100.cross.step.result', {
        result: E.eq(E.sub(E.num(d.m), E.num(d.s)), E.num(x)),
        check: E.eq(E.add(E.num(x), E.num(d.s)), E.num(d.m)),
      }),
      uses: 'num.add100.nocross',
    }
    switch (subPathOf(d)) {
      case 'one-digit': {
        const u = onesOf(d.m)
        return [
          {
            ...t.say('num.sub100.nocross.step.ones', {
              eq: E.eq(E.sub(E.num(u), E.num(d.s)), E.num(u - d.s)),
            }),
            uses: 'num.addsub10',
            sub: onesFact(u, d.s, 'sub'),
          },
          {
            ...t.say('num.add100.nocross.step.tens-stay', {
              k: tensOf(d.m),
              eq: E.eq(E.sub(E.num(d.m), E.num(d.s)), E.num(x)),
            }),
            scene: subPicture(d, false),
          },
        ]
      }
      case 'close':
        return [
          {
            ...t.say('num.sub100.cross.step.close', { s: d.s, m: d.m }),
            scene: rechenstrich(
              [
                { at: d.s, tone: 'b' },
                { at: d.m, tone: 'a' },
              ],
              [{ from: d.s, to: d.m, label: stepLabel(x) }],
            ),
          },
          t.say('num.sub100.cross.step.jump', {
            from: d.s,
            to: d.m,
            eq: E.eq(E.add(E.num(d.s), E.num(x)), E.num(d.m)),
          }),
          result,
        ]
      case 'two-digit':
      default: {
        const tens = 10 * tensOf(d.s)
        const v = onesOf(d.s)
        const mid = d.m - tens
        const ones: Sub =
          v === onesOf(mid)
            ? tensSub(mid, v, 'sub')
            : {
                skill: 'num.sub100.nocross',
                generator: 'num.sub100.nocross.basic',
                data: { m: mid, s: v, form: 'calc' } satisfies Sub100NoCrossData,
              }
        return [
          {
            ...t.say('num.sub100.cross.step.tens', {
              s: d.s,
              tens,
              v,
              eq: E.eq(E.sub(E.num(d.m), E.num(tens)), E.num(mid)),
            }),
            uses: 'num.addsub100.tens',
            sub: tensSub(d.m, tens, 'sub'),
          },
          {
            ...t.say('num.sub100.cross.step.ones', {
              eq: E.eq(E.sub(E.num(mid), E.num(v)), E.num(x)),
            }),
            scene: rechenstrich(
              [
                { at: d.m, tone: 'a' },
                { at: mid, tone: 'b' },
                { at: x, tone: 'c' },
              ],
              [
                { from: d.m, to: mid, label: stepLabel(-tens) },
                { from: mid, to: x, label: stepLabel(-v) },
              ],
            ),
            uses: v === onesOf(mid) ? 'num.addsub100.tens' : 'num.sub100.nocross',
            sub: ones,
          },
          result,
        ]
      }
    }
  },
  hints(d, t) {
    switch (subPathOf(d)) {
      case 'one-digit':
        return [
          t.say('num.sub100.nocross.hint.ones'),
          t.say('num.addsub100.tens.hint.fact', { expr: factExpr(onesOf(d.m), d.s, 'sub') }),
        ]
      case 'close':
        return [
          t.say('num.sub100.nocross.hint.close', { s: d.s, m: d.m }),
          t.say('num.addsub100.tens.hint.fact', {
            expr: factExpr(onesOf(d.m), onesOf(d.s), 'sub'),
          }),
        ]
      case 'two-digit':
      default: {
        const tens = 10 * tensOf(d.s)
        return [
          t.say('num.sub100.cross.hint.tens-first'),
          t.say('num.sub100.cross.hint.tens', { expr: E.sub(E.num(d.m), E.num(tens)) }),
          t.say('num.addsub100.tens.hint.fact', {
            expr: factExpr(d.m - tens, onesOf(d.s), 'sub'),
          }),
        ]
      }
    }
  },
  feedback(tag, d, t) {
    switch (tag) {
      case 'num.addsub100.tens.tens-as-ones':
        return tensAsOnes(d.s, t)
      case 'num.addsub10.adds-in-subtraction':
        return t.say('num.addsub10.feedback.adds', { b: d.s })
      case 'num.addsub10.count-includes-start':
        return t.say('num.addsub10.feedback.count-back')
      default:
        return undefined
    }
  },
})
