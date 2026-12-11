/**
 * Missing numbers and completing to 100 (`num.missing100`, theory.md sections
 * 1, 3, 5 and 7, levels C1–C5). The box is found by counting up on the
 * Rechenstrich: to the next ten, then in tens, then the rest (38 → 40 → 100).
 * A missing minuend is found with the inverse task (□ − 27 = 36: 36 + 27).
 * The jump to the next ten opens into `num.bonds10.basic`, the jump in whole
 * tens into `num.addsub100.tens.basic`, the inverse task into
 * `num.add100.cross.basic`.
 */
import { E, rat, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  type LevelDef,
  type Said,
  type Scene,
  type Step,
  type Toolkit,
  localized,
  distinctBugs,
  numberValue,
} from '@openmathesis/pack-sdk'
import { boxed, type BondData } from '../num-add-sub-20/generators.ts'
import { blocks, onesOf, tensOf } from '../num-numbers-100/common.ts'
import type { Add100CrossData } from './add-cross.ts'
import { countUpLine } from './common.ts'
import { countUpJumps, type Jump } from './generators.ts'
import type { Tens100Data } from './tens.ts'

/**
 * `a + b = c` or `a − b = c` with one of a and b hidden (`box`). `picture`:
 * the Rechenstrich of counting up with the jumps asked, or the blocks of the
 * given number; `story` tells the task as a short story without names.
 */
export interface Missing100Data {
  readonly op: 'add' | 'sub'
  readonly a: number
  readonly b: number
  readonly box: 'first' | 'second'
  readonly picture: 'line' | 'blocks' | 'none'
  readonly story?: 'change' | 'game' | 'save' | 'more' | 'spent' | 'before'
}

type Stage = 'next-ten' | 'tens' | 'hundred' | 'crossing' | 'mixed'

interface Missing100Level extends LevelDef {
  readonly stage: Stage
}

const LEVELS: readonly Missing100Level[] = [
  {
    b: -1,
    stage: 'next-ten',
    names: localized(
      'Bis zum nächsten Zehner: 46 + □ = 50',
      'Jusqu’à la prochaine dizaine : 46 + □ = 50',
      'Fino alla prossima decina: 46 + □ = 50',
      'To the next ten: 46 + □ = 50',
      'Fin la proxima dieschina: 46 + □ = 50',
    ),
  },
  {
    b: -0.4,
    stage: 'tens',
    names: localized(
      'Bis zu einem Zehner: 30 + □ = 100, 38 + □ = 60',
      'Jusqu’à une dizaine : 30 + □ = 100, 38 + □ = 60',
      'Fino a una decina: 30 + □ = 100, 38 + □ = 60',
      'Up to a ten: 30 + □ = 100, 38 + □ = 60',
      'Fin ad ina dieschina: 30 + □ = 100, 38 + □ = 60',
    ),
  },
  {
    b: 0.2,
    stage: 'hundred',
    names: localized(
      'Bis 100 ergänzen: 38 + □ = 100',
      'Compléter à 100 : 38 + □ = 100',
      'Completare a 100: 38 + □ = 100',
      'Complete to 100: 38 + □ = 100',
      'Cumplettar fin 100: 38 + □ = 100',
    ),
  },
  {
    b: 0.7,
    stage: 'crossing',
    names: localized(
      'Fehlende Zahl: 38 + □ = 65, 63 − □ = 36',
      'Nombre manquant : 38 + □ = 65, 63 − □ = 36',
      'Numero mancante: 38 + □ = 65, 63 − □ = 36',
      'Missing number: 38 + □ = 65, 63 − □ = 36',
      'Dumber mancant: 38 + □ = 65, 63 − □ = 36',
    ),
  },
  {
    b: 1.3,
    stage: 'mixed',
    names: localized(
      'Gemischt, mit Geschichten: □ − 27 = 36',
      'Mélangé, avec des histoires : □ − 27 = 36',
      'Misti, con storie: □ − 27 = 36',
      'Mixed, with stories: □ − 27 = 36',
      'Maschadà, cun istorgias: □ − 27 = 36',
    ),
  },
]

const resultOf = (d: Missing100Data) => (d.op === 'add' ? d.a + d.b : d.a - d.b)
const hiddenOf = (d: Missing100Data) => (d.box === 'first' ? d.a : d.b)
/** The two parts and the whole: a + b = c, or c + b = a for subtraction. */
const wholeOf = (d: Missing100Data) => (d.op === 'add' ? d.a + d.b : d.a)
/** For adding: the given addend. */
const knownOf = (d: Missing100Data) => (d.box === 'first' ? d.b : d.a)

/** Two two-digit parts whose ones add to 11 or more, the whole at most 99 (C4–C5). */
function crossingPair(rng: Rng): [number, number] {
  const pu = rng.int(2, 9)
  const qu = rng.int(11 - pu, 9)
  const pt = rng.int(1, 7)
  const qt = rng.int(1, 8 - pt)
  return [10 * pt + pu, 10 * qt + qu]
}

type Form = 'add-second' | 'add-first' | 'sub-second' | 'sub-first' | 'hundred'

function build(form: Form, rng: Rng): Omit<Missing100Data, 'picture'> {
  if (form === 'hundred') {
    const a = 10 * rng.int(1, 8) + rng.int(1, 9)
    return { op: 'add', a, b: 100 - a, box: 'second' }
  }
  const [p, q] = crossingPair(rng)
  switch (form) {
    case 'add-second':
      return { op: 'add', a: p, b: q, box: 'second' }
    case 'add-first':
      return { op: 'add', a: q, b: p, box: 'first' }
    case 'sub-second':
      return { op: 'sub', a: p + q, b: q, box: 'second' }
    case 'sub-first':
      return { op: 'sub', a: p + q, b: q, box: 'first' }
  }
}

function pickTask(level: Missing100Level, rng: Rng): Missing100Data | undefined {
  const line = (share: number) => (rng.chance(share) ? 'line' : 'blocks')
  switch (level.stage) {
    case 'next-ten': {
      const u = rng.int(1, 8)
      return { op: 'add', a: 10 * rng.int(1, 8) + u, b: 10 - u, box: 'second', picture: line(0.6) }
    }
    case 'tens': {
      if (rng.chance(0.4)) {
        const a = 10 * rng.int(1, 8)
        return { op: 'add', a, b: 100 - a, box: 'second', picture: line(0.6) }
      }
      const t = rng.int(1, 7)
      const a = 10 * t + rng.int(1, 9)
      const z = 10 * rng.int(t + 2, 9)
      return { op: 'add', a, b: z - a, box: 'second', picture: line(0.6) }
    }
    case 'hundred': {
      const d = build('hundred', rng)
      // T + U = 10 makes the tens-to-ten answer the reversed number; keep such givens rare.
      if (tensOf(d.a) + onesOf(d.a) === 10 && rng.chance(0.85)) return undefined
      return { ...d, picture: line(0.6) }
    }
    case 'crossing': {
      const form = rng.weighted<Form>([
        ['add-second', 4],
        ['add-first', 2],
        ['sub-second', 4],
      ])
      return { ...build(form, rng), picture: rng.chance(0.5) ? 'line' : 'none' }
    }
    case 'mixed': {
      const form = rng.weighted<Form>([
        ['sub-first', 4],
        ['hundred', 2],
        ['add-second', 2],
        ['sub-second', 2],
      ])
      const d = build(form, rng)
      if (!rng.chance(0.3)) return { ...d, picture: 'none' }
      const story =
        form === 'sub-first'
          ? 'before'
          : form === 'sub-second'
            ? 'spent'
            : form === 'hundred'
              ? rng.pick(['change', 'game'] as const)
              : rng.pick(['save', 'more'] as const)
      return { ...d, picture: 'none', story }
    }
  }
}

function problemsOf(d: Missing100Data, level: Missing100Level): string[] {
  const problems: string[] = []
  const c = resultOf(d)
  const x = hiddenOf(d)
  const whole = wholeOf(d)
  const parts = d.op === 'add' ? [d.a, d.b] : [c, d.b]
  if (Math.min(d.a, d.b, c) < 1 || whole > 100) problems.push('numbers 1–100')
  if (x < 2 || x >= 100) problems.push('the box must not hide 0, 1 or 100')
  const crossing =
    whole <= 99 && parts.every((p) => p >= 10) && onesOf(parts[0]!) + onesOf(parts[1]!) >= 11
  const add = d.op === 'add' && d.box === 'second'
  const g = d.a
  const u = onesOf(g)
  const story = d.story !== undefined
  switch (level.stage) {
    case 'next-ten':
      if (!add || u === 0 || c !== g - u + 10 || g > 89) problems.push('to the next ten')
      break
    case 'tens':
      if (!add || onesOf(c) !== 0 || (u === 0 ? c !== 100 : c < 10 * (tensOf(g) + 2) || c > 90))
        problems.push('to a later full ten')
      break
    case 'hundred':
      if (!add || u === 0 || c !== 100 || g > 89) problems.push('a two-digit number to 100')
      break
    case 'crossing':
      if (!crossing || (d.op === 'sub' && d.box === 'first'))
        problems.push('missing addend or subtrahend with crossing')
      break
    case 'mixed':
      if (!crossing && !(add && u !== 0 && c === 100)) problems.push('crossing or to 100')
      break
  }
  if (level.stage === 'mixed' || level.stage === 'crossing') {
    if (level.stage === 'mixed' && d.picture !== 'none') problems.push('no picture when mixed')
    if (d.picture === 'blocks') problems.push('blocks only up to C3')
  } else if (d.picture === 'none') problems.push('a picture up to C3')
  if (story && level.stage !== 'mixed') problems.push('stories only when mixed')
  if (story) {
    const fits =
      d.story === 'before'
        ? d.op === 'sub' && d.box === 'first'
        : d.story === 'spent'
          ? d.op === 'sub' && d.box === 'second'
          : d.story === 'change' || d.story === 'game'
            ? add && c === 100
            : add
    if (!fits) problems.push(`story ${d.story ?? ''} does not fit the task`)
  }
  return problems
}

const FALLBACK: readonly Missing100Data[] = [
  { op: 'add', a: 46, b: 4, box: 'second', picture: 'line' },
  { op: 'add', a: 38, b: 22, box: 'second', picture: 'line' },
  { op: 'add', a: 38, b: 62, box: 'second', picture: 'line' },
  { op: 'add', a: 38, b: 27, box: 'second', picture: 'line' },
  { op: 'sub', a: 63, b: 27, box: 'first', picture: 'none' },
]

/** The task with its box: "38 + □ = 100", read as "38 plus how much is 100?". */
function promptOf(d: Missing100Data, t: Toolkit): Said {
  const c = resultOf(d)
  const sign = d.op === 'add' ? '+' : '-'
  const eq =
    d.box === 'second' ? boxed(t, [d.a, sign, null, '=', c]) : boxed(t, [null, sign, d.b, '=', c])
  if (d.op === 'add') {
    return d.box === 'second'
      ? t.say('num.add20.cross.prompt.missing-second', { eq, a: d.a, sum: c })
      : t.say('num.add20.cross.prompt.missing-first', { eq, b: d.b, sum: c })
  }
  return d.box === 'second'
    ? t.say('num.sub20.cross.prompt.missing-sub', { eq, m: d.a, d: c })
    : t.say('num.sub20.cross.prompt.missing-min', { eq, s: d.b, d: c })
}

/** Where counting up starts and ends: from the given addend, or from the difference to the minuend. */
function countUp(d: Missing100Data): [number, number] {
  return d.op === 'add' ? [knownOf(d), resultOf(d)] : [resultOf(d), d.a]
}

function pictureOf(d: Missing100Data): Scene | undefined {
  if (d.picture === 'blocks') {
    const g = knownOf(d)
    return blocks([[tensOf(g), onesOf(g), 'a']], true)
  }
  if (d.picture === 'line') {
    const [from, to] = countUp(d)
    return countUpLine(countUpJumps(from, to), true)
  }
  return undefined
}

/** The true equation with the hidden number filled in. */
const filled = (d: Missing100Data) =>
  E.eq(
    d.op === 'add' ? E.add(E.num(d.a), E.num(d.b)) : E.sub(E.num(d.a), E.num(d.b)),
    E.num(resultOf(d)),
  )

/** One step per jump; the jump to the next ten opens into the bonds to 10, a jump in tens into the tens. */
function jumpSteps(jumps: readonly Jump[], t: Toolkit): Step[] {
  return jumps.map(([from, to], i) => {
    const size = to - from
    const step: Step = {
      ...t.say('num.sub100.cross.step.jump', {
        from,
        to,
        eq: E.eq(E.add(E.num(from), E.num(size)), E.num(to)),
      }),
      ...(i === 0 ? { scene: countUpLine(jumps, false) } : {}),
    }
    if (onesOf(from) !== 0 && onesOf(to) === 0) {
      const bond: BondData = { whole: 10, part: onesOf(from) }
      return {
        ...step,
        uses: 'num.bonds10',
        sub: { skill: 'num.bonds10', generator: 'num.bonds10.basic', data: bond },
      }
    }
    if (onesOf(from) === 0 && onesOf(to) === 0 && size >= 10) {
      const tens: Tens100Data = { a: from, b: size, op: 'add', form: 'calc' }
      return {
        ...step,
        uses: 'num.addsub100.tens',
        sub: { skill: 'num.addsub100.tens', generator: 'num.addsub100.tens.basic', data: tens },
      }
    }
    return step
  })
}

export const missing100Generator = defineGenerator({
  id: 'num.missing100.basic',
  skill: 'num.missing100',
  levels: LEVELS,
  generate(level, rng): Missing100Data {
    for (let i = 0; i < 100; i++) {
      const d = pickTask(level, rng)
      if (d && problemsOf(d, level).length === 0) return d
    }
    return FALLBACK[LEVELS.indexOf(level)] ?? FALLBACK[0]!
  },
  check: problemsOf,
  answer: (d) => ({ kind: 'number', value: rat(hiddenOf(d)) }),
  bugs(d) {
    const x = hiddenOf(d)
    const c = resultOf(d)
    if (d.op === 'add') {
      const g = knownOf(d)
      const tt = tensOf(g)
      const u = onesOf(g)
      const lost = c - 10 * (tt + 1)
      return distinctBugs(numberValue(x), [
        c === 100 && u !== 0
          ? { tag: 'num.missing100.tens-to-ten', answer: numberValue(10 * (10 - tt) + (10 - u)) }
          : undefined,
        onesOf(c) === 0 && u !== 0 && lost > 0
          ? { tag: 'num.missing100.jump-lost', answer: numberValue(lost) }
          : undefined,
        { tag: 'num.bonds10.adds-given-numbers', answer: numberValue(g + c) },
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
        : { tag: 'num.missing100.minuend-subtracted', answer: numberValue(Math.abs(c - d.b)) },
      { tag: 'num.add100.cross.ten-not-carried', answer: numberValue(x - 10) },
    ])
  },
  render(d, t) {
    const input = { kind: 'number' } as const
    if (d.story) {
      const money = d.story !== 'game' && d.story !== 'more'
      const v = (n: number) => (money ? t.money(n * 100) : n)
      return {
        ...t.say(`num.missing100.story.${d.story}`, {
          a: v(d.a),
          b: v(d.b),
          c: v(resultOf(d)),
        }),
        input,
      }
    }
    const scene = pictureOf(d)
    return { ...promptOf(d, t), ...(scene ? { scenes: [scene] } : {}), input }
  },
  explain(d, t) {
    const x = hiddenOf(d)
    const c = resultOf(d)
    const steps: Step[] = []
    if (d.story) steps.push(promptOf(d, t))
    const check = t.say('num.missing20.step.check', { x, eq: filled(d) })
    if (d.op === 'sub' && d.box === 'first') {
      const sum: Add100CrossData = { a: c, b: d.b, form: 'calc' }
      steps.push(
        t.say('num.sub100.cross.step.inverse', {
          task: boxed(t, [null, '-', d.b, '=', c]),
          inverse: boxed(t, [c, '+', d.b, '=', null]),
        }),
        {
          ...t.say('num.missing100.step.add', { eq: E.eq(E.add(E.num(c), E.num(d.b)), E.num(x)) }),
          uses: 'num.add100.cross',
          sub: { skill: 'num.add100.cross', generator: 'num.add100.cross.basic', data: sum },
        },
        check,
      )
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
    const [from, to] = countUp(d)
    const jumps = countUpJumps(from, to)
    // One jump (46 → 50) needs no announcement; the subtraction says why it counts up.
    if (d.op === 'sub') steps.push(t.say('num.sub100.cross.step.distance', { r: c, m: d.a }))
    else if (jumps.length > 1) steps.push(t.say('num.missing100.step.count-up', { from, to }))
    steps.push(...jumpSteps(jumps, t))
    if (jumps.length > 1) {
      steps.push(
        t.say('num.sub100.cross.step.together', {
          eq: E.eq(E.add(...jumps.map(([p, q]) => E.num(q - p))), E.num(x)),
        }),
      )
    }
    steps.push(check)
    return steps
  },
  hints(d, t) {
    const c = resultOf(d)
    const story = d.story ? [t.say('num.missing20.hint.story')] : []
    if (d.op === 'sub' && d.box === 'first') {
      return [
        ...story,
        t.say('num.sub100.cross.hint.inverse'),
        t.say('num.sub100.cross.hint.add', { expr: E.add(E.num(c), E.num(d.b)) }),
      ]
    }
    const [from, to] = countUp(d)
    const first =
      d.op === 'sub'
        ? t.say('num.sub20.cross.hint.reverse', { d: c, m: d.a })
        : onesOf(from) === 0
          ? t.say('num.missing100.hint.tens', { from, to })
          : t.say('num.missing100.hint.next-ten', { from })
    const next = countUpJumps(from, to)[0]![1]
    const second =
      onesOf(from) === 0
        ? t.say('num.sub100.cross.hint.from-ten', {
            fact: boxed(t, [tensOf(from), '+', null, '=', tensOf(to)]),
          })
        : next === to
          ? t.say('num.sub100.cross.hint.from-ten', {
              fact: boxed(t, [onesOf(from), '+', null, '=', 10]),
            })
          : t.say('num.sub100.cross.hint.count-up-rest', {
              from,
              next,
              jump: next - from,
              to,
            })
    return [...story, first, second]
  },
  feedback(tag, d, t) {
    const c = resultOf(d)
    switch (tag) {
      case 'num.missing100.tens-to-ten': {
        const g = knownOf(d)
        const bug = 10 * (10 - tensOf(g)) + (10 - onesOf(g))
        return t.say('num.missing100.feedback.tens-to-ten', {
          eq: E.eq(E.add(E.num(g), E.num(bug)), E.num(g + bug)),
        })
      }
      case 'num.missing100.jump-lost': {
        const g = knownOf(d)
        const ten = g - onesOf(g) + 10
        return t.say('num.missing100.feedback.jump-lost', { from: g, ten, small: ten - g })
      }
      case 'num.bonds10.adds-given-numbers':
        return t.say('num.add20.cross.feedback.adds-given', { known: knownOf(d), sum: c })
      case 'num.missing20.counts-both-ends':
        return t.say('num.missing20.feedback.counts-both-ends')
      case 'num.missing20.subtrahend-added':
        return t.say('num.missing20.feedback.subtrahend-added', { a: d.a })
      case 'num.missing100.minuend-subtracted':
        return t.say('num.missing20.feedback.minuend-subtracted', { b: d.b, c })
      case 'num.add100.cross.ten-not-carried': {
        const ones = onesOf(c) + onesOf(d.b)
        return t.say('num.add100.cross.feedback.ten-not-carried', {
          eq: E.eq(E.add(E.num(onesOf(c)), E.num(onesOf(d.b))), E.num(ones)),
          rest: ones - 10,
        })
      }
      default:
        return undefined
    }
  },
})
