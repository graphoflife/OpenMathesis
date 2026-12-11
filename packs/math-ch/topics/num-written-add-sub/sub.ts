/**
 * Written subtraction (num.sub.written, theory.md sections 1, 3, 5–7) by
 * adding on (Ergänzen mit Erweitern): in each column "lower digit plus □ is
 * the upper digit, or the upper digit plus 10"; when 10 was added, a small 1
 * goes to the next digit of the subtrahend. Forms: bare, the layout on
 * squared paper, "find the mistake", and the missing minuend (□ − 275 = 368).
 */
import { E, rat, type AnswerSpec, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  pickPerson,
  type BugDef,
  type LevelDef,
  type Person,
  type Prompt,
  type Said,
  type Step,
  type Toolkit,
  localized,
  distinctBugs,
} from '@openmathesis/pack-sdk'
import { boxed } from '../num-add-sub-20/generators.ts'
import { ADD_GENERATOR, type AddData } from './add.ts'
import {
  borrowCount,
  digitAt,
  lengthOf,
  partialResult,
  placeName,
  subColumns,
  type SubColumn,
  layoutScene,
} from './columns.ts'

export type SubForm = 'bare' | 'column' | 'mistake' | 'missing'
export type SubMistake = 'larger' | 'carry' | 'past'

export interface SubData {
  readonly form: SubForm
  /** Minuend and subtrahend: m − s. In 'missing' items m is asked (□ − s = m − s). */
  readonly m: number
  readonly s: number
  readonly mistake?: SubMistake
  readonly person?: Person
}

export const SUB_GENERATOR = 'num.sub.written.basic'
const diff = (x: SubData) => x.m - x.s
const expr = (x: SubData) => E.sub(E.num(x.m), E.num(x.s))

const MISTAKES: readonly SubMistake[] = ['larger', 'carry', 'past']
const TAG: Record<SubMistake, string> = {
  larger: 'num.sub.written.smaller-from-larger',
  carry: 'num.sub.written.carry-forgotten',
  past: 'num.sub.written.carry-lost-past-subtrahend',
}

// Wrong results (section 6) -----------------------------------------------------------

function wrongValue(x: SubData, mistake: SubMistake): number | undefined {
  const width = lengthOf(x.m)
  const places = [...Array(width).keys()]
  switch (mistake) {
    case 'larger':
      return places.reduce(
        (acc, i) => acc + Math.abs(digitAt(x.m, i) - digitAt(x.s, i)) * 10 ** i,
        0,
      )
    case 'carry':
      return places.reduce(
        (acc, i) => acc + ((digitAt(x.m, i) - digitAt(x.s, i) + 10) % 10) * 10 ** i,
        0,
      )
    case 'past': {
      const len = lengthOf(x.s)
      const top = subColumns(x.m, x.s)[len - 1]
      return width > len && top?.carryOut ? diff(x) + 10 ** len : undefined
    }
  }
}

// Levels ------------------------------------------------------------------------------

type SubStage = 'nocarry' | 'one' | 'several' | 'zeros' | 'large'

interface SubLevel extends LevelDef {
  readonly stage: SubStage
}

const SUB_LEVELS: readonly SubLevel[] = [
  {
    b: -1.0,
    stage: 'nocarry',
    names: localized(
      'Ohne Übertrag',
      'Sans retenue',
      'Senza riporto',
      'No carrying',
      'Senza transport',
    ),
  },
  {
    b: -0.3,
    stage: 'one',
    names: localized(
      'Mit einem Übertrag',
      'Avec une retenue',
      'Con un riporto',
      'One carry',
      'Cun in transport',
    ),
  },
  {
    b: 0.4,
    stage: 'several',
    names: localized(
      'Mehrere Überträge',
      'Plusieurs retenues',
      'Più riporti',
      'Several carries',
      'Plirs transports',
    ),
  },
  {
    b: 1.0,
    stage: 'zeros',
    names: localized(
      'Nullen und verschieden lange Zahlen',
      'Zéros et nombres de longueurs différentes',
      'Zeri e numeri di lunghezza diversa',
      'Zeros and numbers of different lengths',
      'Nullas e dumbers da differenta lunghezza',
    ),
  },
  {
    b: 1.5,
    stage: 'large',
    names: localized(
      'Grosse Zahlen, volle Tausender, fehlende Zahl',
      'Grands nombres, milliers entiers, nombre manquant',
      'Numeri grandi, migliaia intere, numero mancante',
      'Large numbers, whole thousands, missing number',
      'Gronds dumbers, millers entirs, dumber mancant',
    ),
  },
]

const boring = (v: number) => v >= 100 && new Set(String(v)).size === 1

/** A random number with `len` digits (leading digit ≥ 1). */
const anyOfLength = (rng: Rng, len: number) => rng.int(10 ** (len - 1), 10 ** len - 1)

/** m − s with equal lengths built column by column; `borrow(i)` says whether column i borrows. */
function buildPair(
  rng: Rng,
  len: number,
  borrow: (place: number) => boolean,
): [number, number] | undefined {
  let m = 0
  let s = 0
  let cin = 0
  for (let i = 0; i < len; i++) {
    const top = i === len - 1
    let found = false
    for (let tries = 0; tries < 40 && !found; tries++) {
      const dm = rng.int(top ? 2 : 0, 9)
      const ds = rng.int(top ? 1 : 0, 9)
      const want = borrow(i)
      if (ds + cin > dm === want && (!top || ds + cin < dm)) {
        m += dm * 10 ** i
        s += ds * 10 ** i
        cin = want ? 1 : 0
        found = true
      }
    }
    if (!found) return undefined
  }
  return [m, s]
}

function places(rng: Rng, top: number, count: number): (i: number) => boolean {
  const chosen = new Set(rng.sample([...Array(top + 1).keys()], count))
  return (i) => chosen.has(i)
}

type Picked = { m: number; s: number; missing?: boolean }

function pickPair(stage: SubStage, rng: Rng): Picked | undefined {
  const pair = (p: [number, number] | undefined) => (p ? { m: p[0], s: p[1] } : undefined)
  switch (stage) {
    case 'nocarry':
      return pair(buildPair(rng, rng.chance(0.6) ? 3 : 4, () => false))
    case 'one': {
      const len = rng.chance(0.7) ? 3 : 4
      const c = rng.int(0, len - 2)
      return pair(buildPair(rng, len, (i) => i === c))
    }
    case 'several': {
      const len = rng.chance(0.6) ? 3 : 4
      return pair(buildPair(rng, len, places(rng, len - 2, Math.min(len - 1, rng.int(2, 3)))))
    }
    case 'zeros': {
      // 503 − 268, 5003 − 2768, 1043 − 275.
      const len = rng.int(3, 4)
      const digits = [...String(anyOfLength(rng, len))]
      const zeros = rng.sample([...Array(len - 1).keys()], rng.chance(0.3) && len === 4 ? 2 : 1)
      for (const z of zeros) digits[len - 1 - z] = '0'
      const m = Number(digits.join(''))
      const s = anyOfLength(rng, rng.chance(0.5) ? len : len - 1)
      return { m, s }
    }
    case 'large': {
      const kind = rng.weighted<'big' | 'thousand' | 'missing'>([
        ['big', 2],
        ['thousand', 1],
        ['missing', 1],
      ])
      if (kind === 'thousand') {
        // 10'000 − 3'486.
        const m = 1000 * rng.int(2, 10)
        return { m, s: anyOfLength(rng, rng.chance(0.7) ? 4 : 3) }
      }
      if (kind === 'missing') {
        const len = rng.int(3, 4)
        const p = pair(buildPair(rng, len, places(rng, len - 2, rng.int(1, 2))))
        return p ? { ...p, missing: true } : undefined
      }
      const len = rng.int(5, 6)
      return pair(buildPair(rng, len, places(rng, len - 2, rng.int(2, 3))))
    }
  }
}

const FORMS: Record<SubStage, readonly (readonly [SubForm, number])[]> = {
  nocarry: [
    ['bare', 1],
    ['column', 1],
  ],
  one: [
    ['bare', 4],
    ['column', 3.5],
    ['mistake', 2.5],
  ],
  several: [
    ['bare', 3.5],
    ['column', 3],
    ['mistake', 3.5],
  ],
  zeros: [
    ['bare', 3.5],
    ['column', 3],
    ['mistake', 3.5],
  ],
  large: [
    ['bare', 2],
    ['column', 1],
  ],
}

function withForm(p: Picked, form: SubForm, rng: Rng): SubData {
  if (p.missing) return { form: 'missing', m: p.m, s: p.s }
  if (form === 'mistake') {
    const x: SubData = { form, m: p.m, s: p.s }
    const fitting = MISTAKES.filter((k) => {
      const v = wrongValue(x, k)
      return v !== undefined && v !== diff(x)
    })
    if (fitting.length > 0) return { ...x, mistake: rng.pick(fitting), person: pickPerson(rng) }
    return { form: 'bare', m: p.m, s: p.s }
  }
  return { form, m: p.m, s: p.s }
}

function subProblems(x: SubData, level: SubLevel): string[] {
  const problems: string[] = []
  const { m, s } = x
  if (![m, s].every((v) => Number.isInteger(v) && v >= 10) || s >= m)
    return ['whole numbers from 10, s < m']
  if (boring(m) || boring(s)) problems.push('a number with equal digits')
  if (s % 10 === 0) problems.push('the subtrahend is not round')
  const lm = lengthOf(m)
  const ls = lengthOf(s)
  const borrows = borrowCount(m, s)
  const zeros = String(m).slice(1).includes('0')
  switch (level.stage) {
    case 'nocarry':
    case 'one':
    case 'several': {
      const [lo, hi] = level.stage === 'nocarry' ? [0, 0] : level.stage === 'one' ? [1, 1] : [2, 3]
      if (lm !== ls || lm < 3 || lm > 4) problems.push('equal lengths of 3–4 digits')
      if (borrows < lo || borrows > hi) problems.push('carries do not fit the level')
      if (lengthOf(diff(x)) < lm - 1) problems.push('a difference of about the same size')
      break
    }
    case 'zeros':
      if (lm < 3 || lm > 4 || ls < lm - 1 || borrows < 1 || !(zeros || ls < lm))
        problems.push('zeros in the minuend or different lengths, 3–4 digits')
      break
    case 'large': {
      const thousand = m % 1000 === 0 && m >= 2000 && m <= 10_000 && ls >= 3 && borrows >= 2
      const big = lm >= 5 && lm <= 6 && ls === lm && borrows >= 2
      const missing = x.form === 'missing' && lm >= 3 && lm <= 4 && ls === lm && borrows >= 1
      if (!(thousand || big || missing)) problems.push('large numbers, full thousands or □ − s')
      if (x.form === 'missing' && !missing) problems.push('missing minuend with 3–4 digits')
      break
    }
  }
  if (x.form === 'missing' && level.stage !== 'large') problems.push('missing minuend at level 5')
  if (x.form === 'mistake') {
    const v = x.mistake ? wrongValue(x, x.mistake) : undefined
    if (v === undefined || v === diff(x) || !x.person) problems.push('the shown mistake must fit')
    if (level.stage === 'nocarry' || level.stage === 'large')
      problems.push('mistakes at levels 2–4')
  } else if (x.mistake || x.person) problems.push('a mistake only in mistake items')
  return problems
}

// Answer, bugs, prompt --------------------------------------------------------------------

function subAnswer(x: SubData): AnswerSpec {
  if (x.form === 'mistake')
    return { kind: 'choice', count: MISTAKES.length, correct: MISTAKES.indexOf(x.mistake!) }
  return { kind: 'number', value: rat(x.form === 'missing' ? x.m : diff(x)) }
}

function subBugs(x: SubData): BugDef[] {
  if (x.form === 'mistake' || x.form === 'missing') return []
  return distinctBugs(
    { kind: 'number', value: rat(diff(x)) },
    MISTAKES.flatMap((k) => {
      const v = wrongValue(x, k)
      return v === undefined || v <= 0
        ? []
        : [{ tag: TAG[k], answer: { kind: 'number' as const, value: rat(v) } }]
    }),
  )
}

const rows = (x: SubData) => [{ text: String(x.m) }, { text: String(x.s) }]

function subRender(x: SubData, t: Toolkit): Prompt {
  switch (x.form) {
    case 'bare':
      return {
        ...t.say('num.sub.written.prompt.bare', { expr: expr(x) }),
        input: { kind: 'number', keypad: 'digits' },
      }
    case 'column':
      return {
        ...t.say('num.sub.written.prompt.column', { expr: expr(x) }),
        scenes: [layoutScene('−', rows(x), [], '?'.repeat(lengthOf(diff(x))))],
        input: { kind: 'number', keypad: 'digits' },
      }
    case 'missing':
      return {
        ...t.say('num.sub.written.prompt.missing', {
          eq: boxed(t, [null, '-', x.s, '=', diff(x)]),
          s: x.s,
          d: diff(x),
        }),
        input: { kind: 'number', keypad: 'digits' },
      }
    case 'mistake': {
      const wrong = wrongValue(x, x.mistake!)!
      return {
        ...t.say('num.sub.written.prompt.mistake', {
          name: x.person!.name,
          expr: expr(x),
          wrong,
        }),
        scenes: [layoutScene('−', rows(x), [], String(wrong))],
        input: {
          kind: 'choice',
          options: MISTAKES.map((k) => t.say(`num.sub.written.option.${k}`).text),
        },
      }
    }
  }
}

// Worked solution -----------------------------------------------------------------------

const isCrossing = (p: number, q: number) => p >= 2 && p <= 9 && q >= 2 && q <= 9 && p + q >= 11

/** The result row after column `upTo`; a 0 at the front is not written. */
function resultRow(cols: readonly SubColumn[], upTo: number): string {
  const text = partialResult(
    cols.map((c) => c.write),
    upTo,
  )
  return upTo >= cols.length - 1 ? String(Number(text)) : text
}

function columnStep(t: Toolkit, x: SubData, cols: readonly SubColumn[], i: number): Step {
  const c = cols[i]!
  const carries = cols.map((_, p) => (p >= 1 && p - 1 <= i ? cols[p - 1]!.carryOut : undefined))
  const scene = layoutScene('−', rows(x), carries, resultRow(cols, i))
  const place = placeName(i)
  if (c.low === undefined && c.carryIn === 0) {
    return { ...t.say('num.sub.written.step.copy', { place, d: c.top }), scene }
  }
  const eq = E.eq(E.add(E.num(c.base), E.num(c.write)), E.num(c.target))
  const main =
    c.carryOut > 0
      ? t.say('num.sub.written.step.add-on-ten', { base: c.base, top: c.top, target: c.target, eq })
      : t.say('num.sub.written.step.add-on', { base: c.base, top: c.top, eq })
  const write =
    c.last && c.write === 0
      ? t.say('num.sub.written.step.write-zero')
      : c.carryOut > 0
        ? t.say('num.sub.written.step.write-carry', { d: c.write })
        : t.say('num.sub.written.step.write', { d: c.write })
  const said =
    c.carryIn === 0
      ? t.say('num.sub.written.step.column', { place, main, write })
      : t.say('num.sub.written.step.column-carried', {
          place,
          pre:
            c.low === undefined
              ? t.say('num.sub.written.step.only-carry')
              : t.say('num.sub.written.step.carried', { low: c.low, base: c.base }),
          main,
          write,
        })
  return {
    ...said,
    scene,
    ...(isCrossing(c.base, c.write)
      ? {
          sub: {
            skill: 'num.missing20',
            generator: 'num.missing20.basic',
            data: { op: 'add', a: c.base, b: c.write, box: 'second', flip: false, picture: true },
          },
        }
      : {}),
  }
}

function columnSteps(x: SubData, t: Toolkit): Step[] {
  const cols = subColumns(x.m, x.s)
  return [
    { ...t.say('num.sub.written.step.layout'), scene: layoutScene('−', rows(x), [], '') },
    ...cols.map((_, i) => columnStep(t, x, cols, i)),
    t.say('num.sub.written.step.check', {
      eq: E.eq(expr(x), E.num(diff(x))),
      check: E.eq(E.add(E.num(diff(x)), E.num(x.s)), E.num(x.m)),
    }),
  ]
}

function subExplain(x: SubData, t: Toolkit): Step[] {
  if (x.form === 'missing') {
    const data: AddData = { form: 'bare', nums: [diff(x), x.s] }
    return [
      t.say('num.sub.written.step.inverse', {
        eq: boxed(t, [null, '-', x.s, '=', diff(x)]),
        s: x.s,
        d: diff(x),
      }),
      {
        ...t.say('num.sub.written.step.inverse-add', {
          eq: E.eq(E.add(E.num(diff(x)), E.num(x.s)), E.num(x.m)),
        }),
        uses: 'num.add.written',
        sub: { skill: 'num.add.written', generator: ADD_GENERATOR, data },
      },
      t.say('num.sub.written.step.inverse-check', { m: x.m, eq: E.eq(expr(x), E.num(diff(x))) }),
    ]
  }
  const steps = columnSteps(x, t)
  if (x.form !== 'mistake') return steps
  return [
    ...steps,
    t.say('num.sub.written.step.mistake', {
      name: x.person!.name,
      wrong: wrongValue(x, x.mistake!)!,
      right: diff(x),
      mistake: x.mistake!,
    }),
  ]
}

function subHints(x: SubData, t: Toolkit): Said[] {
  if (x.form === 'missing') {
    return [
      t.say('num.sub.written.hint.missing', { s: x.s, d: diff(x) }),
      t.say('num.sub.written.hint.missing-add', { add: E.add(E.num(diff(x)), E.num(x.s)) }),
    ]
  }
  if (x.form === 'mistake') {
    return [
      t.say('num.sub.written.hint.compare', { name: x.person!.name }),
      t.say(`num.sub.written.hint.mistake-${x.mistake!}`, { name: x.person!.name }),
    ]
  }
  const ones = subColumns(x.m, x.s)[0]!
  return [
    t.say('num.sub.written.hint.layout'),
    t.say('num.sub.written.hint.ones', { low: ones.base, top: ones.top }),
    ones.carryOut > 0
      ? t.say('num.sub.written.hint.ones-ten', {
          eq: E.eq(E.add(E.num(ones.base), E.num(ones.write)), E.num(ones.target)),
          d: ones.write,
        })
      : t.say('num.sub.written.hint.ones-fits', { d: ones.write }),
  ]
}

function subFeedback(tag: string, x: SubData, t: Toolkit): Said | undefined {
  const cols = subColumns(x.m, x.s)
  const borrow = cols.find((c) => c.carryOut > 0)
  switch (tag) {
    case TAG.larger:
      return borrow
        ? t.say('num.sub.written.feedback.larger', {
            place: placeName(borrow.place),
            top: borrow.top,
            base: borrow.base,
            target: borrow.target,
          })
        : undefined
    case TAG.carry: {
      const next = borrow ? cols[borrow.place + 1] : undefined
      return next
        ? t.say('num.sub.written.feedback.carry', { place: placeName(next.place) })
        : undefined
    }
    case TAG.past:
      return t.say('num.sub.written.feedback.past', { place: placeName(lengthOf(x.s)) })
    default:
      return undefined
  }
}

const FALLBACK: Readonly<Record<SubStage, SubData>> = {
  nocarry: { form: 'bare', m: 687, s: 254 },
  one: { form: 'bare', m: 643, s: 218 },
  several: { form: 'bare', m: 643, s: 275 },
  zeros: { form: 'bare', m: 503, s: 268 },
  large: { form: 'bare', m: 10_000, s: 3486 },
}

export const subGenerator = defineGenerator({
  id: SUB_GENERATOR,
  skill: 'num.sub.written',
  levels: SUB_LEVELS,
  generate(level, rng): SubData {
    for (let i = 0; i < 200; i++) {
      const p = pickPair(level.stage, rng)
      if (!p) continue
      const x = withForm(p, rng.weighted(FORMS[level.stage]), rng)
      if (subProblems(x, level).length === 0) return x
    }
    return FALLBACK[level.stage]
  },
  check: subProblems,
  answer: subAnswer,
  bugs: subBugs,
  render: subRender,
  explain: subExplain,
  hints: subHints,
  feedback: subFeedback,
})
