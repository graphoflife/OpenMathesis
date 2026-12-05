/**
 * Comparing decimals (theory.md sections 1, 3 and 6): the same number of
 * decimal places, then different lengths (0.5 and 0.45; 3.09 and 3.1, where
 * "longer is larger" fails), then ordering three numbers and placing them on
 * the number line. The method: write both with the same number of decimal
 * places, then compare place by place from the left.
 */
import { R, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  type BugDef,
  type LevelDef,
  type NumberLineScene,
  type PlaceValueTableScene,
  type Said,
  type Step,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import {
  decimalDigitsOf,
  decLatex,
  decSaid,
  decValue,
  digitAt,
  placeName,
  ten,
  wholeDigitCount,
  wholeOf,
  type Dec,
} from './numbers.ts'
import { joinList } from './place.ts'

const same = (de: string, fr: string, it: string, en: string, rm: string) => ({
  'de-CH': de,
  'fr-CH': fr,
  'it-CH': it,
  en,
  rm,
})

/**
 * 'relation': which of x < y, x = y, x > y is true. 'larger': which of two is
 * larger. 'largest' / 'smallest': which of three.
 */
export interface DecCompareData {
  readonly form: 'relation' | 'larger' | 'largest' | 'smallest'
  /** Numbers as written; trailing zeros only in an "equal" item (0.5 and 0.50). */
  readonly xs: readonly Dec[]
}

type CompareStage = 'same' | 'lengths' | 'order'

interface CompareLevel extends LevelDef {
  readonly stage: CompareStage
}

const LEVELS: readonly CompareLevel[] = [
  {
    b: -1,
    stage: 'same',
    names: same(
      'Gleich viele Dezimalstellen',
      'Même nombre de chiffres après la virgule',
      'Stesso numero di cifre dopo la virgola',
      'Same number of decimal places',
      'Tuttina bleras cifras suenter il punct',
    ),
  },
  {
    b: -0.2,
    stage: 'lengths',
    names: same(
      'Verschieden viele Dezimalstellen: 0.5 und 0.45',
      'Nombres de décimales différents : 0,5 et 0,45',
      'Numero diverso di decimali: 0,5 e 0,45',
      'Different numbers of decimal places: 0.5 and 0.45',
      'Different bleras cifras suenter il punct: 0.5 e 0.45',
    ),
  },
  {
    b: 0.6,
    stage: 'order',
    names: same(
      'Drei Zahlen ordnen',
      'Ranger trois nombres',
      'Ordinare tre numeri',
      'Ordering three numbers',
      'Ordinar trais dumbers',
    ),
  },
]

const RELS = ['lt', 'eq', 'gt'] as const
type Rel = (typeof RELS)[number]
const SYMBOL: Readonly<Record<Rel, string>> = { lt: '<', eq: '=', gt: '>' }
const sign = (v: number) => (v < 0 ? -1 : v > 0 ? 1 : 0)
const cmp = (x: Dec, y: Dec) => R.compare(decValue(x), decValue(y))
const relOf = (s: number): Rel => RELS[sign(s) + 1]!

/** "Longer is larger": equal whole parts, the digits after the point compared as whole numbers. */
function bugKey(x: Dec): [number, number] {
  return [wholeOf(x), decimalDigitsOf(x)]
}
const bugCmp = (x: Dec, y: Dec) => {
  const [a, b] = [bugKey(x), bugKey(y)]
  return sign(a[0] - b[0]) || sign(a[1] - b[1])
}

/** Index of the largest (dir 1) or smallest (dir −1) under a comparison, if unique. */
function extremeIndex(xs: readonly Dec[], dir: 1 | -1, compare: (x: Dec, y: Dec) => number) {
  let best = 0
  xs.forEach((x, i) => {
    if (dir * compare(x, xs[best]!) > 0) best = i
  })
  const ties = xs.filter((x) => compare(x, xs[best]!) === 0).length
  return ties === 1 ? best : undefined
}

const dirOf = (d: DecCompareData): 1 | -1 => (d.form === 'smallest' ? -1 : 1)
const maxPlaces = (xs: readonly Dec[]) => Math.max(...xs.map((x) => x.p))
const padded = (x: Dec, P: number): Dec => ({ m: x.m * ten(P - x.p), p: P })

function correctIndex(d: DecCompareData): number {
  if (d.form === 'relation') return sign(cmp(d.xs[0]!, d.xs[1]!)) + 1
  return extremeIndex(d.xs, dirOf(d), cmp) ?? 0
}

function bugsOf(d: DecCompareData): BugDef[] {
  const tag = 'dec.compare.longer-is-larger'
  const correct = correctIndex(d)
  let index: number | undefined
  if (d.form === 'relation') {
    const [x, y] = d.xs as [Dec, Dec]
    if (wholeOf(x) === wholeOf(y)) index = bugCmp(x, y) + 1
  } else index = extremeIndex(d.xs, dirOf(d), bugCmp)
  return index === undefined || index === correct
    ? []
    : [{ tag, answer: { kind: 'choice', index } }]
}

// Levels -----------------------------------------------------------------------------------

function problems(d: DecCompareData, level: CompareLevel): string[] {
  const out: string[] = []
  const { xs } = d
  const count = d.form === 'largest' || d.form === 'smallest' ? 3 : 2
  if (xs.length !== count) return [`${d.form} needs ${count} numbers`]
  for (const x of xs) {
    if (!Number.isInteger(x.m) || x.m <= 0 || !Number.isInteger(x.p) || x.p < 1 || x.p > 3) {
      return ['a number is not a positive decimal with one to three places']
    }
    if (wholeOf(x) >= 100) out.push('a number is too large')
  }
  const trailing = xs.filter((x) => x.m % 10 === 0)
  const equalPair = xs.length === 2 && cmp(xs[0]!, xs[1]!) === 0
  if (equalPair) {
    if (d.form !== 'relation' || level.stage !== 'lengths' || trailing.length !== 1) {
      out.push('equal numbers only as 0.5 and 0.50 in a relation item')
    }
  } else if (trailing.length > 0) out.push('a number has a trailing zero')
  if (xs.some((x, i) => xs.slice(0, i).some((y) => cmp(x, y) === 0)) && !equalPair) {
    out.push('two numbers are equal')
  }
  const ps = new Set(xs.map((x) => x.p))
  switch (level.stage) {
    case 'same':
      if (count !== 2 || ps.size !== 1) out.push('not two numbers with the same places')
      break
    case 'lengths':
      if (count !== 2 || ps.size !== 2 || wholeOf(xs[0]!) !== wholeOf(xs[1]!)) {
        out.push('not two numbers with equal whole parts and different places')
      }
      break
    case 'order': {
      const wholes = new Set(xs.map(wholeOf))
      if (count !== 3 || ps.size < 2 || wholes.size > 2) {
        out.push('not three numbers with different places and a shared whole part')
      }
      break
    }
  }
  return out
}

/** A decimal with exactly p places, whole part w, no trailing zero. */
function randomDec(rng: Rng, w: number, p: number): Dec {
  let decimals = rng.int(1, ten(p) - 1)
  if (decimals % 10 === 0) decimals += rng.int(1, 9)
  return { m: w * ten(p) + decimals, p }
}

/** Places of two numbers of different lengths. */
const LENGTH_PAIRS: readonly (readonly [number, number])[] = [
  [1, 2],
  [2, 1],
  [1, 2],
  [2, 1],
  [2, 3],
  [3, 2],
  [1, 3],
]

function candidate(level: CompareLevel, rng: Rng): DecCompareData {
  switch (level.stage) {
    case 'same': {
      const p = rng.int(1, 2)
      const w = rng.int(0, 20)
      const w2 = rng.chance(0.75) ? w : rng.int(0, 20)
      return {
        form: rng.chance(0.5) ? 'relation' : 'larger',
        xs: [randomDec(rng, w, p), randomDec(rng, w2, p)],
      }
    }
    case 'lengths': {
      const w = rng.int(0, 20)
      if (rng.chance(0.15)) {
        const short = randomDec(rng, w, rng.int(1, 2))
        const long = padded(short, short.p + 1)
        return { form: 'relation', xs: rng.chance(0.5) ? [short, long] : [long, short] }
      }
      const [p, q] = rng.pick(LENGTH_PAIRS)
      return {
        form: rng.chance(0.5) ? 'relation' : 'larger',
        xs: [randomDec(rng, w, p), randomDec(rng, w, q)],
      }
    }
    case 'order': {
      const w = rng.int(0, 15)
      const other = rng.chance(0.3) ? w + rng.pick([-1, 1]) : w
      const ps = rng.shuffle([1, 2, rng.int(2, 3)])
      const xs = ps.map((p, i) => randomDec(rng, i === 2 && other >= 0 ? other : w, p))
      return { form: rng.chance(0.5) ? 'largest' : 'smallest', xs: rng.shuffle(xs) }
    }
  }
}

const FALLBACK: Readonly<Record<CompareStage, DecCompareData>> = {
  same: {
    form: 'relation',
    xs: [
      { m: 37, p: 1 },
      { m: 42, p: 1 },
    ],
  },
  lengths: {
    form: 'relation',
    xs: [
      { m: 5, p: 1 },
      { m: 45, p: 2 },
    ],
  },
  order: {
    form: 'largest',
    xs: [
      { m: 345, p: 2 },
      { m: 35, p: 1 },
      { m: 3405, p: 3 },
    ],
  },
}

// Texts and pictures -------------------------------------------------------------------------

/** "x < y" as one piece of math, spoken in words. */
function relation(t: Toolkit, x: Said, rel: Rel, y: Said): Said {
  const strip = (s: Said) => s.text.slice(1, -1)
  return {
    text: `$${strip(x)} ${SYMBOL[rel]} ${strip(y)}$`,
    spoken: t.say('dec.compare.relation', { a: x, rel, b: y }).spoken,
  }
}

/** The numbers padded to the same places, as rows of one place-value table. */
function padTable(xs: readonly Dec[]): PlaceValueTableScene {
  const P = maxPlaces(xs)
  const top = Math.max(...xs.map(wholeDigitCount)) - 1
  const places: number[] = []
  for (let k = top; k >= -P; k--) places.push(k)
  return {
    type: 'place-value-table',
    places,
    rows: xs.map((x) => ({
      digits: places.map((k) => (k >= wholeDigitCount(x) ? null : digitAt(padded(x, P), k))),
    })),
  }
}

/** The first place from the left where two numbers differ (undefined if equal). */
function firstDifference(x: Dec, y: Dec): number | undefined {
  if (wholeOf(x) !== wholeOf(y)) return 0
  const P = Math.max(x.p, y.p)
  for (let k = -1; k >= -P; k--) if (digitAt(x, k) !== digitAt(y, k)) return k
  return undefined
}

/** A number line from the tenth below the smallest to the tenth above the largest. */
function lineOf(t: Toolkit, xs: readonly Dec[]): NumberLineScene {
  const values = xs.map((x) => R.toNumber(decValue(x)))
  const lo = Math.floor(Math.min(...values) * 10) / 10
  let hi = Math.ceil(Math.max(...values) * 10) / 10
  if (hi <= lo) hi = lo + 0.1
  const wide = hi - lo > 1
  const tick = wide ? 0.1 : 0.01
  return {
    type: 'number-line',
    min: Number(lo.toFixed(1)),
    max: Number(hi.toFixed(1)),
    tick,
    labelEvery: 10,
    marks: xs.map((x, i) => ({
      at: values[i]!,
      tone: (['a', 'b', 'c'] as const)[i],
      label: t.num(decValue(x)),
    })),
  }
}

const said = (t: Toolkit, x: Dec) => decSaid(t, x)

/** "0.5 = 0.50" as one piece of math. */
function paddedSaid(t: Toolkit, x: Dec, P: number): Said {
  const long = padded(x, P)
  return {
    text: `$${decLatex(t, x)} = ${decLatex(t, long)}$`,
    spoken: t.say('dec.compare.padded', { short: said(t, x), long: said(t, long) }).spoken,
  }
}

export const decCompareGenerator = defineGenerator({
  id: 'dec.compare.basic',
  skill: 'dec.compare',
  levels: LEVELS,
  generate(level, rng): DecCompareData {
    const wantBug = level.stage !== 'same' && rng.chance(0.85)
    for (let i = 0; i < 200; i++) {
      const data = candidate(level, rng)
      if (problems(data, level).length > 0) continue
      if (
        wantBug &&
        bugsOf(data).length === 0 &&
        data.xs[0]!.m % 10 !== 0 &&
        data.xs[1]!.m % 10 !== 0
      )
        continue
      return data
    }
    return FALLBACK[level.stage]
  },
  check: problems,
  answer: (d) => ({
    kind: 'choice',
    count: d.form === 'relation' ? 3 : d.xs.length,
    correct: correctIndex(d),
  }),
  bugs: bugsOf,
  render(d, t) {
    const xs = d.xs.map((x) => said(t, x))
    if (d.form === 'relation') {
      const [x, y] = xs as [Said, Said]
      return {
        ...t.say('dec.compare.prompt.relation', { a: x, b: y }),
        input: { kind: 'choice', options: RELS.map((r) => relation(t, x, r, y).text) },
      }
    }
    const options = xs.map((x) => x.text)
    if (d.form === 'larger') {
      return {
        ...t.say('dec.compare.prompt.larger', { a: xs[0]!, b: xs[1]! }),
        input: { kind: 'choice', options },
      }
    }
    return {
      ...t.say('dec.compare.prompt.extreme', { dir: d.form, list: joinList(t, xs, 'or') }),
      input: { kind: 'choice', options },
    }
  },
  explain(d, t) {
    const steps: Step[] = []
    const P = maxPlaces(d.xs)
    const lengths = new Set(d.xs.map((x) => x.p)).size > 1
    if (lengths) {
      const changed = d.xs.filter((x) => x.p < P)
      steps.push({
        ...t.say('dec.compare.step.pad', {
          list: joinList(
            t,
            changed.map((x) => paddedSaid(t, x, P)),
          ),
        }),
        scene: padTable(d.xs),
      })
    } else {
      steps.push({ ...t.say('dec.compare.step.same-places'), scene: padTable(d.xs) })
    }
    if (d.form === 'relation' || d.form === 'larger') {
      const [x, y] = d.xs as [Dec, Dec]
      const k = firstDifference(x, y)
      const rel = relOf(cmp(x, y))
      if (k === undefined) {
        steps.push(t.say('dec.compare.step.all-equal'))
      } else if (k === 0) {
        steps.push(
          t.say('dec.compare.step.wholes', {
            rel: relation(
              t,
              decSaid(t, { m: wholeOf(x), p: 0 }),
              rel,
              decSaid(t, { m: wholeOf(y), p: 0 }),
            ),
          }),
        )
      } else {
        steps.push(
          t.say('dec.compare.step.place', {
            unit: placeName(k),
            rel: relation(
              t,
              decSaid(t, { m: digitAt(x, k), p: 0 }),
              rel,
              decSaid(t, { m: digitAt(y, k), p: 0 }),
            ),
          }),
        )
      }
      const result = relation(t, said(t, x), rel, said(t, y))
      steps.push(
        d.form === 'relation'
          ? t.say('dec.compare.step.result', { rel: result })
          : t.say('dec.compare.step.larger', { rel: result, x: said(t, cmp(x, y) > 0 ? x : y) }),
      )
      return steps
    }
    const sorted = [...d.xs].sort(cmp)
    const chain: Said = {
      text: `$${sorted.map((x) => said(t, x).text.slice(1, -1)).join(' < ')}$`,
      spoken: sorted.map((x) => said(t, x).spoken).join(` ${t.say('dec.compare.word.lt').spoken} `),
    }
    steps.push({ ...t.say('dec.compare.step.order', { chain }), scene: lineOf(t, d.xs) })
    steps.push(
      t.say('dec.compare.step.extreme', {
        dir: d.form,
        x: said(t, d.xs[correctIndex(d)]!),
      }),
    )
    return steps
  },
  hints(d, t) {
    const P = maxPlaces(d.xs)
    return [t.say('dec.compare.hint.pad', { places: P }), t.say('dec.compare.hint.left')]
  },
  feedback(tag, d, t) {
    if (tag !== 'dec.compare.longer-is-larger') return undefined
    const P = maxPlaces(d.xs)
    const short = d.xs.find((x) => x.p < P) ?? d.xs[0]!
    return t.say('dec.compare.feedback.longer-is-larger', {
      eq: paddedSaid(t, short, P),
    })
  },
})
