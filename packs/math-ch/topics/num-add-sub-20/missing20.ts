/**
 * Missing numbers to 20 (`num.missing20`, theory.md sections 3, 5 and 8 F):
 * the full fact is built first, then one number is hidden. A missing addend or
 * subtrahend is found by counting up through ten on the Rechenstrich; a missing
 * minuend by adding back what was taken away. Stories ("how many more") only at
 * the top level.
 */
import { E, rat, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  type LevelDef,
  type Said,
  type Step,
  type Toolkit,
  localized,
  distinctBugs,
  numberValue,
} from '@openmathesis/pack-sdk'
import type { AddSub10Data } from './addsub10.ts'
import { frame, jumpLabel, rechenstrich } from './common.ts'
import { boxed, type Add20Data, type BondData } from './generators.ts'
import type { Add20NoCrossData } from './nocross.ts'

/**
 * `a + b = c` or `a − b = c` with one number hidden: `box` is the first or the
 * second number (never the result). `flip` writes the result on the left
 * (13 = □ + 5); `story` tells the task as a short story without names.
 * `picture`: the Rechenstrich (levels M1–M4; the mixed level is bare).
 */
export interface Missing20Data {
  readonly op: 'add' | 'sub'
  readonly a: number
  readonly b: number
  readonly box: 'first' | 'second'
  readonly flip: boolean
  readonly picture: boolean
  readonly story?: 'need' | 'bus' | 'more' | 'eaten'
}

interface Missing20Level extends LevelDef {
  readonly stage: 'nocross' | 'add' | 'sub' | 'min' | 'mixed'
}

const LEVELS: readonly Missing20Level[] = [
  {
    b: -1.2,
    stage: 'nocross',
    names: localized(
      'Ohne Zehnerübergang, bis 20 ergänzen',
      'Sans passage de la dizaine, compléter à 20',
      'Senza cambio di decina, completare a 20',
      'No crossing, making 20',
      'Senza passar la diesch, cumplettar fin 20',
    ),
  },
  {
    b: -0.5,
    stage: 'add',
    names: localized(
      'Plusaufgaben über den Zehner',
      'Additions avec passage de la dizaine',
      'Addizioni con cambio di decina',
      'Addition across ten',
      'Plus sur la diesch',
    ),
  },
  {
    b: 0.1,
    stage: 'sub',
    names: localized(
      'Fehlende Zahl nach dem Minus',
      'Nombre manquant après le moins',
      'Numero mancante dopo il meno',
      'Missing number after minus',
      'Dumber mancant suenter il minus',
    ),
  },
  {
    b: 0.7,
    stage: 'min',
    names: localized(
      'Fehlende Startzahl',
      'Nombre de départ manquant',
      'Numero di partenza mancante',
      'Missing start number',
      'Dumber da partenza mancant',
    ),
  },
  {
    b: 1.3,
    stage: 'mixed',
    names: localized(
      'Gemischt und Rechengeschichten',
      'Mélangé et petits problèmes',
      'Misti e piccoli problemi',
      'Mixed and stories',
      'Maschadà ed istorgias',
    ),
  },
]

const resultOf = (d: Pick<Missing20Data, 'op' | 'a' | 'b'>) =>
  d.op === 'add' ? d.a + d.b : d.a - d.b
const hiddenOf = (d: Missing20Data) => (d.box === 'first' ? d.a : d.b)

/** One of the 36 crossing facts p + q (p, q from 2 to 9, sum 11–18), the sum spread evenly. */
function crossingFact(rng: Rng): [number, number] {
  const sum = rng.int(11, 18)
  const p = rng.int(sum - 9, 9)
  return [p, sum - p]
}

const isCrossing = (p: number, q: number) => p >= 2 && p <= 9 && q >= 2 && q <= 9 && p + q >= 11

function pickNoCross(rng: Rng): Missing20Data {
  if (rng.chance(0.4)) {
    const a = rng.int(11, 18)
    return { op: 'add', a, b: 20 - a, box: 'second', flip: false, picture: true }
  }
  const u = rng.int(1, 7)
  const w = rng.int(u + 2, 9)
  return { op: 'add', a: 10 + u, b: w - u, box: 'second', flip: false, picture: true }
}

const pickAdd = (rng: Rng): Missing20Data => {
  const [p, q] = crossingFact(rng)
  return {
    op: 'add',
    a: p,
    b: q,
    box: rng.chance(0.5) ? 'first' : 'second',
    flip: false,
    picture: true,
  }
}

function pickSub(rng: Rng): Missing20Data {
  if (rng.chance(0.25))
    return { op: 'sub', a: 20, b: rng.int(2, 9), box: 'second', flip: false, picture: true }
  const [p, q] = crossingFact(rng)
  return { op: 'sub', a: p + q, b: q, box: 'second', flip: false, picture: true }
}

const pickMin = (rng: Rng): Missing20Data => {
  const [p, q] = crossingFact(rng)
  return { op: 'sub', a: p + q, b: q, box: 'first', flip: false, picture: true }
}

function pickMixed(rng: Rng): Missing20Data {
  const [p, q] = crossingFact(rng)
  if (rng.chance(0.3)) {
    const story = rng.pick(['need', 'bus', 'more', 'eaten'] as const)
    return story === 'eaten'
      ? { op: 'sub', a: p + q, b: q, box: 'second', flip: false, picture: false, story }
      : { op: 'add', a: p, b: q, box: 'second', flip: false, picture: false, story }
  }
  const flip = rng.chance(0.3)
  // The box hides 0 or 1 only at this level (theory.md section 7).
  if (rng.chance(0.15)) {
    const x = rng.int(0, 1)
    return rng.chance(0.5)
      ? { op: 'add', a: rng.int(3, 19), b: x, box: 'second', flip, picture: false }
      : { op: 'sub', a: rng.int(3, 19), b: x, box: 'second', flip, picture: false }
  }
  switch (rng.int(0, 3)) {
    case 0:
      return {
        op: 'add',
        a: p,
        b: q,
        box: rng.chance(0.5) ? 'first' : 'second',
        flip,
        picture: false,
      }
    case 1:
      return { ...pickNoCross(rng), flip, picture: false }
    case 2:
      return { op: 'sub', a: p + q, b: q, box: 'second', flip, picture: false }
    default:
      return { op: 'sub', a: p + q, b: q, box: 'first', flip, picture: false }
  }
}

const PICK = {
  nocross: pickNoCross,
  add: pickAdd,
  sub: pickSub,
  min: pickMin,
  mixed: pickMixed,
} as const

function fits(d: Missing20Data, level: Missing20Level): string[] {
  const problems: string[] = []
  const c = resultOf(d)
  const x = hiddenOf(d)
  if (![d.a, d.b, c].every((v) => Number.isInteger(v) && v >= 0 && v <= 20))
    problems.push('numbers 0–20')
  if (x < 2 && level.stage !== 'mixed') problems.push('the box hides 0 or 1 only at the top level')
  const mixed = level.stage === 'mixed'
  if (d.picture === mixed) problems.push('the picture belongs to M1–M4')
  if (!mixed && (d.flip || d.story !== undefined)) problems.push('flip and stories only at M5')
  const teenNoCross =
    d.op === 'add' && d.box === 'second' && d.a >= 11 && (c === 20 || (c <= 19 && d.b >= 2))
  switch (level.stage) {
    case 'nocross':
      if (!teenNoCross) problems.push('missing addend in the second ten')
      break
    case 'add':
      if (d.op !== 'add' || !isCrossing(d.a, d.b)) problems.push('crossing addition')
      break
    case 'sub':
      if (d.op !== 'sub' || d.box !== 'second' || !(d.a === 20 || isCrossing(c, d.b)))
        problems.push('missing subtrahend')
      break
    case 'min':
      if (d.op !== 'sub' || d.box !== 'first' || !isCrossing(c, d.b))
        problems.push('missing minuend')
      break
    case 'mixed':
      break
  }
  return problems
}

/** The task as an equation with a box, in the written order (or flipped: 13 = □ + 5). */
function boxedTask(d: Missing20Data, t: Toolkit, flip = d.flip): Said {
  const c = resultOf(d)
  const first = d.box === 'first' ? null : d.a
  const second = d.box === 'second' ? null : d.b
  const sign = d.op === 'add' ? '+' : '-'
  return flip ? boxed(t, [c, '=', first, sign, second]) : boxed(t, [first, sign, second, '=', c])
}

/**
 * "Ergänze: 8 + □ = 13" with its spoken question ("8 plus wie viel gibt 13?");
 * a flipped task keeps the question: "Ergänze: 13 = 8 + □".
 */
function promptOf(d: Missing20Data, t: Toolkit, flip = d.flip): Said {
  const c = resultOf(d)
  const eq = boxedTask(d, t, flip)
  if (d.op === 'add') {
    return d.box === 'second'
      ? t.say('num.add20.cross.prompt.missing-second', { eq, a: d.a, sum: c })
      : t.say('num.add20.cross.prompt.missing-first', { eq, b: d.b, sum: c })
  }
  return d.box === 'second'
    ? t.say('num.sub20.cross.prompt.missing-sub', { eq, m: d.a, d: c })
    : t.say('num.sub20.cross.prompt.missing-min', { eq, s: d.b, d: c })
}

/** The Rechenstrich of the task: the known numbers marked, the asked jump or start as "?". */
function picture(d: Missing20Data) {
  const c = resultOf(d)
  if (d.box === 'second') {
    return rechenstrich(
      [
        { at: d.a, tone: 'a' },
        { at: c, tone: 'a' },
      ],
      [{ from: d.a, to: c, label: '?' }],
      true,
    )
  }
  return rechenstrich(
    [
      { at: d.a, tone: 'a', label: '?' },
      { at: c, tone: 'a' },
    ],
    [{ from: d.a, to: c, label: jumpLabel(d.op === 'add' ? d.b : -d.b) }],
    true,
  )
}

/** The true equation with the hidden number filled in. */
const filled = (d: Missing20Data) =>
  E.eq(
    d.op === 'add' ? E.add(E.num(d.a), E.num(d.b)) : E.sub(E.num(d.a), E.num(d.b)),
    E.num(resultOf(d)),
  )

/**
 * Counting up from `known` to `target` (theory.md 8 F): through 10 when the way
 * crosses it, else within one ten. The last step puts x into the box.
 */
function countUpSteps(
  known: number,
  target: number,
  final: ReturnType<typeof filled>,
  t: Toolkit,
): Step[] {
  const x = target - known
  const check: Step = {
    ...t.say('num.missing20.step.check', { x, eq: final }),
    scene: frame([
      [known, 'a'],
      [x, 'b'],
    ]),
  }
  if (x === 0) return [t.say('num.missing20.step.zero', { known, target }), check]
  if (known < 10 && target > 10) {
    const fill = 10 - known
    const rest = target - 10
    const fillData: BondData = { whole: 10, part: known }
    return [
      {
        ...t.say('num.add20.cross.step.up-to-ten', {
          known,
          fill,
          eq: E.eq(E.add(E.num(known), E.num(fill)), E.num(10)),
        }),
        scene: rechenstrich(
          [
            { at: known, tone: 'a' },
            { at: 10, tone: 'b' },
            { at: target, tone: 'a' },
          ],
          [
            { from: known, to: 10, label: jumpLabel(fill) },
            { from: 10, to: target, label: jumpLabel(rest) },
          ],
        ),
        uses: 'num.bonds10',
        sub: { skill: 'num.bonds10', generator: 'num.bonds10.basic', data: fillData },
      },
      t.say('num.add20.cross.step.up-to-sum', {
        sum: target,
        rest,
        eq: E.eq(E.add(E.num(10), E.num(rest)), E.num(target)),
      }),
      t.say('num.missing20.step.together', { eq: E.eq(E.add(E.num(fill), E.num(rest)), E.num(x)) }),
      check,
    ]
  }
  if (known >= 10) {
    // Within the second ten, or completing to 20: the ten stays.
    const ku = known - 10
    const tu = target - 10
    const ones: BondData = { whole: tu, part: ku }
    return [
      {
        ...t.say('num.missing20.step.ones', {
          ku,
          tu,
          x,
          eq: E.eq(E.add(E.num(ku), E.num(x)), E.num(tu)),
        }),
        ...(ku >= 1 && tu >= 2
          ? {
              uses: 'num.bonds10',
              sub: { skill: 'num.bonds10', generator: 'num.bonds10.basic', data: ones },
            }
          : {}),
      },
      check,
    ]
  }
  // Within the first ten.
  const bond: BondData = { whole: target, part: known }
  return [
    {
      ...t.say('num.missing20.step.count', {
        known,
        target,
        x,
        eq: E.eq(E.add(E.num(known), E.num(x)), E.num(target)),
      }),
      ...(known >= 1 && target >= 2
        ? {
            uses: 'num.bonds10',
            sub: { skill: 'num.bonds10', generator: 'num.bonds10.basic', data: bond },
          }
        : {}),
    },
    check,
  ]
}

/** The addition that undoes □ − b = c, with the sub-step of its own skill. */
function addBackStep(c: number, b: number, d: Missing20Data, t: Toolkit): Step {
  const said = t.say('num.sub20.cross.step.add-back', {
    eq: E.eq(E.add(E.num(c), E.num(b)), E.num(c + b)),
    result: filled(d),
  })
  const scene = frame([
    [c, 'a'],
    [b, 'b'],
  ])
  if (c >= 1 && c <= 9 && b >= 1 && b <= 9 && c + b >= 11) {
    const data: Add20Data = { a: c, b, missing: 'sum' }
    return {
      ...said,
      scene,
      uses: 'num.add20.cross',
      sub: { skill: 'num.add20.cross', generator: 'num.add20.cross.basic', data },
    }
  }
  if (c + b <= 10) {
    const data: AddSub10Data = { a: c, b, op: 'add' }
    return {
      ...said,
      scene,
      uses: 'num.addsub10',
      sub: { skill: 'num.addsub10', generator: 'num.addsub10.basic', data },
    }
  }
  if (c >= 10 && c - 10 + b <= 9) {
    const data: Add20NoCrossData = { a: c, b, form: 'calc' }
    return {
      ...said,
      scene,
      uses: 'num.add20.nocross',
      sub: { skill: 'num.add20.nocross', generator: 'num.add20.nocross.basic', data },
    }
  }
  return { ...said, scene }
}

/** Where counting up starts and ends: the known addend to the sum, or the result to the minuend. */
function countWay(d: Missing20Data): { known: number; target: number } {
  const c = resultOf(d)
  if (d.op === 'add') return { known: d.box === 'first' ? d.b : d.a, target: c }
  return { known: c, target: d.a }
}

export const missing20Generator = defineGenerator({
  id: 'num.missing20.basic',
  skill: 'num.missing20',
  levels: LEVELS,
  generate: (level, rng): Missing20Data => PICK[level.stage](rng),
  check: fits,
  answer: (d) => ({ kind: 'number', value: rat(hiddenOf(d)) }),
  bugs(d) {
    const x = hiddenOf(d)
    const c = resultOf(d)
    if (d.op === 'add') {
      const known = d.box === 'first' ? d.b : d.a
      return distinctBugs(numberValue(x), [
        { tag: 'num.bonds10.adds-given-numbers', answer: numberValue(known + c) },
        { tag: 'num.missing20.counts-both-ends', answer: numberValue(x + 1) },
      ])
    }
    if (d.box === 'second') {
      return distinctBugs(numberValue(x), [
        { tag: 'num.missing20.subtrahend-added', answer: numberValue(d.a + c) },
        { tag: 'num.missing20.counts-both-ends', answer: numberValue(x + 1) },
      ])
    }
    return distinctBugs(numberValue(x), [
      c === d.b
        ? undefined
        : { tag: 'num.missing20.minuend-subtracted', answer: numberValue(Math.abs(c - d.b)) },
    ])
  },
  render(d, t) {
    const c = resultOf(d)
    if (d.story) {
      return {
        ...t.say(`num.missing20.story.${d.story}`, { a: d.a, c }),
        input: { kind: 'number' },
      }
    }
    return {
      ...promptOf(d, t),
      ...(d.picture ? { scenes: [picture(d)] } : {}),
      input: { kind: 'number' },
    }
  },
  explain(d, t) {
    const steps: Step[] = []
    // A story or a flipped task is first written as the task in normal order.
    if (d.story || d.flip) steps.push(promptOf(d, t, false))
    const c = resultOf(d)
    if (d.op === 'sub' && d.box === 'first') {
      steps.push(t.say('num.sub20.cross.step.before', { s: d.b, d: c }), addBackStep(c, d.b, d, t))
      return steps
    }
    if (d.op === 'add' && d.box === 'first') {
      steps.push(
        t.say('num.missing20.step.swap', {
          eq: boxed(t, [d.b, '+', null, '=', c]),
          b: d.b,
          c,
        }),
      )
    }
    if (d.op === 'sub') {
      steps.push(
        t.say('num.sub20.cross.step.reverse', {
          eq: boxed(t, [c, '+', null, '=', d.a]),
          d: c,
          m: d.a,
        }),
      )
    }
    const { known, target } = countWay(d)
    steps.push(...countUpSteps(known, target, filled(d), t))
    return steps
  },
  hints(d, t) {
    const c = resultOf(d)
    let hints: Said[]
    if (d.op === 'sub' && d.box === 'first') {
      hints = [
        t.say('num.sub20.cross.hint.before'),
        t.say('num.sub20.cross.hint.add-back', { s: d.b, d: c }),
      ]
    } else {
      const { known, target } = countWay(d)
      if (known === target)
        return [t.say('num.missing20.hint.try'), t.say('num.addsub10.hint.zero')]
      const first =
        d.op === 'sub'
          ? t.say('num.sub20.cross.hint.reverse', { d: c, m: d.a })
          : t.say('num.missing20.hint.count', { known, target })
      const second =
        known < 10 && target > 10
          ? t.say('num.add20.cross.hint.count-up-rest', { known, fill: 10 - known, sum: target })
          : known >= 10
            ? t.say('num.add20.nocross.hint.ten')
            : t.say('num.missing20.hint.try')
      hints = [first, second]
    }
    return d.story ? [t.say('num.missing20.hint.story'), hints[0]!] : hints
  },
  feedback(tag, d, t) {
    const c = resultOf(d)
    switch (tag) {
      case 'num.bonds10.adds-given-numbers':
        return t.say('num.add20.cross.feedback.adds-given', {
          known: d.box === 'first' ? d.b : d.a,
          sum: c,
        })
      case 'num.missing20.counts-both-ends':
        return t.say('num.missing20.feedback.counts-both-ends')
      case 'num.missing20.subtrahend-added':
        return t.say('num.missing20.feedback.subtrahend-added', { a: d.a })
      case 'num.missing20.minuend-subtracted':
        return t.say('num.missing20.feedback.minuend-subtracted', { b: d.b, c })
      default:
        return undefined
    }
  },
})
