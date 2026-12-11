/**
 * Hundreds, tens and ones (num.place1000, theory.md sections 1, 3, 5–8 A–B):
 * blocks and the place-value table to a number, the zero as a placeholder,
 * expanded form and the value of a digit, number words, unusual bundles and
 * the thousand. Four levels, stages 1–4 of section 3.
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
import { blocks, digitsOf, equationSaid, partsExpr, table, type Token } from './shared.ts'
import { numberWord } from './words.ts'

export type PlaceData =
  /** Base-ten blocks → number. */
  | { readonly form: 'blocks'; readonly n: number }
  /** Place-value table (a 0 is an empty cell) → number. */
  | { readonly form: 'table'; readonly n: number }
  /** 300 + 40 + 7 → number. */
  | { readonly form: 'parts'; readonly n: number }
  /** 347 = 300 + □ + 7: the value of place `place` (2 hundreds, 1 tens, 0 ones). */
  | { readonly form: 'gap'; readonly n: number; readonly place: number }
  /** What is the digit at place `place` of n worth? */
  | { readonly form: 'value'; readonly n: number; readonly place: number }
  /** Number word → number. */
  | { readonly form: 'word'; readonly n: number }
  /** 3 H 14 Z 5 E → number (one place may hold 10 or more). */
  | { readonly form: 'bundles'; readonly h: number; readonly t: number; readonly u: number }
  /** 1000 = □ H (unit 'h') or □ Z (unit 'z'). */
  | { readonly form: 'thousand'; readonly unit: 'h' | 'z' }

type PlaceStage = 'plain' | 'zero' | 'expanded' | 'words'

interface PlaceLevel extends LevelDef {
  readonly stage: PlaceStage
}

const PLACE_LEVELS: readonly PlaceLevel[] = [
  {
    b: -0.8,
    stage: 'plain',
    names: localized(
      'Hunderter, Zehner, Einer',
      'Centaines, dizaines, unités',
      'Centinaia, decine, unità',
      'Hundreds, tens, ones',
      'Tschientaners, dieschers, unitads',
    ),
  },
  {
    b: -0.1,
    stage: 'zero',
    names: localized(
      'Die Null als Platzhalter',
      'Le zéro qui marque une place vide',
      'Lo zero come segnaposto',
      'Zero as a placeholder',
      'La nulla sco tegnaplaz',
    ),
  },
  {
    b: 0.5,
    stage: 'expanded',
    names: localized(
      'Zerlegen und Wert einer Ziffer',
      'Décomposer et valeur d’un chiffre',
      'Scomporre e valore di una cifra',
      'Expanded form and the value of a digit',
      'Decumponer e valur d’ina cifra',
    ),
  },
  {
    b: 1.1,
    stage: 'words',
    names: localized(
      'Zahlwörter, Bündel und Tausend',
      'Nombres en lettres, groupements et mille',
      'Numeri in lettere, raggruppamenti e mille',
      'Number words, bundles and a thousand',
      'Dumbers en bustabs, fasch e milli',
    ),
  },
]

// Numbers -------------------------------------------------------------------------------

const zeros = (x: number) => digitsOf(x).filter((d) => d === 0).length
const allSame = (x: number) => new Set(digitsOf(x)).size === 1
const fromDigits = (h: number, t: number, u: number) => 100 * h + 10 * t + u

/** All three digits 1–9, not all equal. */
function plainNumber(rng: Rng): number {
  for (;;) {
    const x = fromDigits(rng.int(1, 9), rng.int(1, 9), rng.int(1, 9))
    if (!allSame(x)) return x
  }
}

/** Exactly one 0, in the tens or the ones. */
function zeroNumber(rng: Rng): number {
  const h = rng.int(1, 9)
  const d = rng.int(1, 9)
  return rng.chance(0.6) ? fromDigits(h, 0, d) : fromDigits(h, d, 0)
}

/** A number word item: half with no tens (305), half with tens and ones (347); never 80–89. */
function wordNumber(rng: Rng): number {
  const h = rng.int(1, 9)
  if (rng.chance(0.5)) return fromDigits(h, 0, rng.int(1, 9))
  const t = rng.pick([1, 2, 3, 4, 5, 6, 7, 9])
  const u = rng.pick([1, 2, 3, 4, 5, 6, 7, 8, 9].filter((x) => x !== t))
  return fromDigits(h, t, u)
}

function bundlesItem(rng: Rng): PlaceData {
  switch (rng.pick(['tens', 'only-tens', 'ones'] as const)) {
    case 'tens':
      return { form: 'bundles', h: rng.int(1, 8), t: rng.int(10, 19), u: rng.int(1, 9) }
    case 'only-tens':
      return { form: 'bundles', h: 0, t: rng.int(11, 50), u: rng.int(1, 9) }
    case 'ones':
      return { form: 'bundles', h: rng.int(1, 9), t: rng.int(0, 8), u: rng.int(10, 19) }
  }
}

function generatePlace(level: PlaceLevel, rng: Rng): PlaceData {
  switch (level.stage) {
    case 'plain':
      return {
        form: rng.pick(['blocks', 'blocks', 'table', 'parts'] as const),
        n: plainNumber(rng),
      }
    case 'zero':
      return { form: rng.pick(['blocks', 'table', 'table', 'parts'] as const), n: zeroNumber(rng) }
    case 'expanded': {
      if (rng.chance(0.6)) {
        const x = rng.chance(0.7) ? plainNumber(rng) : zeroNumber(rng)
        const places = [2, 1, 0].filter((p) => digitsOf(x)[2 - p] !== 0)
        return { form: 'gap', n: x, place: rng.pick(places) }
      }
      const [h, t, u] = rng.sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 3) as [number, number, number]
      return { form: 'value', n: fromDigits(h, t, u), place: rng.pick([1, 2]) }
    }
    case 'words': {
      const kind = rng.weighted<'word' | 'bundles' | 'thousand'>([
        ['word', 50],
        ['bundles', 35],
        ['thousand', 15],
      ])
      if (kind === 'word') return { form: 'word', n: wordNumber(rng) }
      if (kind === 'bundles') return bundlesItem(rng)
      return { form: 'thousand', unit: rng.chance(0.5) ? 'h' : 'z' }
    }
  }
}

function placeProblems(d: PlaceData, level: PlaceLevel): string[] {
  const problems: string[] = []
  const forms: Readonly<Record<PlaceStage, readonly PlaceData['form'][]>> = {
    plain: ['blocks', 'table', 'parts'],
    zero: ['blocks', 'table', 'parts'],
    expanded: ['gap', 'value'],
    words: ['word', 'bundles', 'thousand'],
  }
  if (!forms[level.stage].includes(d.form)) problems.push(`form ${d.form} not in the level`)
  if ('n' in d) {
    if (!Number.isInteger(d.n) || d.n < 100 || d.n > 999) problems.push('a three-digit number')
    else {
      if (allSame(d.n)) problems.push('not all digits equal')
      if (zeros(d.n) > 1) problems.push('at most one zero')
      if (level.stage === 'plain' && zeros(d.n) > 0) problems.push('no zero at this level')
      if (level.stage === 'zero' && zeros(d.n) !== 1)
        problems.push('exactly one zero at this level')
    }
  }
  const [h, t, u] = 'n' in d ? digitsOf(d.n) : [0, 0, 0]
  switch (d.form) {
    case 'gap':
      if (![0, 1, 2].includes(d.place) || digitsOf(d.n)[2 - d.place] === 0)
        problems.push('the gap is a place with a digit')
      break
    case 'value':
      if (zeros(d.n) > 0 || new Set([h, t, u]).size !== 3)
        problems.push('three different digits 1–9')
      if (d.place !== 1 && d.place !== 2) problems.push('ask the tens or the hundreds')
      break
    case 'word':
      if (u === 0 || t === 8 || (t !== 0 && t === u))
        problems.push('word: ones 1–9, tens not 8, t ≠ u')
      break
    case 'bundles': {
      const total = fromDigits(d.h, d.t, d.u)
      const over = [d.t >= 10, d.u >= 10].filter(Boolean).length
      if (over !== 1 || total > 999 || d.u === 0 || d.u > 19 || d.t > 50 || d.h > 9)
        problems.push('exactly one place with 10–19 (or 11–50 tens), total at most 999')
      break
    }
  }
  return problems
}

// Answer --------------------------------------------------------------------------------

function answerOf(d: PlaceData): number {
  switch (d.form) {
    case 'gap':
    case 'value':
      return digitsOf(d.n)[2 - d.place]! * 10 ** d.place
    case 'bundles':
      return fromDigits(d.h, d.t, d.u)
    case 'thousand':
      return d.unit === 'h' ? 10 : 100
    default:
      return d.n
  }
}

/** The non-zero digits side by side: 305 → 35. */
const zeroDropped = (x: number) => Number(String(x).replaceAll('0', ''))

// Explaining ----------------------------------------------------------------------------

const PLACE_NAMES = ['ones', 'tens', 'hundreds'] as const

function writeStep(t: Toolkit, x: number): Step {
  return {
    ...t.say('num.place1000.step.write', { eq: E.eq(partsExpr(x), E.num(x)) }),
    scene: table([x]),
  }
}

function readSteps(d: PlaceData & { n: number }, t: Toolkit): Step[] {
  const [h, tens, u] = digitsOf(d.n)
  const steps: Step[] = []
  if (d.form === 'word') {
    steps.push(
      t.say('num.place1000.step.listen', {
        word: numberWord(d.n, t.locale),
        h,
        t: tens,
        u,
      }),
    )
    if (tens >= 2) steps.push(t.say('num.place1000.step.order'))
  } else {
    steps.push({
      ...t.say('num.place1000.step.places', { h, t: tens, u }),
      scene: d.form === 'blocks' ? blocks(h, tens, u) : table([d.n], true),
    })
  }
  if (zeros(d.n) === 1) {
    steps.push(t.say('num.place1000.step.zero', { place: tens === 0 ? 'tens' : 'ones' }))
  }
  steps.push(writeStep(t, d.n))
  return steps
}

function bundleSteps(d: PlaceData & { form: 'bundles' }, t: Toolkit): Step[] {
  const total = fromDigits(d.h, d.t, d.u)
  const [h, tens, u] = digitsOf(total)
  const over = d.u >= 10 ? 'ones' : 'tens'
  const count = over === 'ones' ? d.u : d.t
  return [
    {
      ...t.say('num.place1000.step.bundle', {
        place: over,
        count,
        big: Math.floor(count / 10),
        rest: count % 10,
      }),
      scene: blocks(h, tens, u),
    },
    writeStep(t, total),
  ]
}

// The generator -------------------------------------------------------------------------

/** A problem of each stage that passes the checks, if sampling finds none. */
const PLACE_FALLBACK: Readonly<Record<PlaceStage, PlaceData>> = {
  plain: { form: 'parts', n: 862 },
  zero: { form: 'table', n: 503 },
  expanded: { form: 'gap', n: 159, place: 1 },
  words: { form: 'bundles', h: 8, t: 6, u: 15 },
}

export const place1000Generator = defineGenerator({
  id: 'num.place1000.basic',
  skill: 'num.place1000',
  levels: PLACE_LEVELS,
  candidate: generatePlace,
  fallback: (level) => PLACE_FALLBACK[level.stage],
  attempts: 100,
  check: placeProblems,
  answer: (d) => ({ kind: 'number', value: rat(answerOf(d)) }),
  bugs(d) {
    const correct = numberValue(answerOf(d))
    switch (d.form) {
      case 'blocks':
      case 'table':
      case 'parts':
        return zeros(d.n) === 1
          ? distinctBugs(correct, [
              { tag: 'num.place1000.zero-dropped', answer: numberValue(zeroDropped(d.n)) },
            ])
          : []
      case 'word': {
        const [h, tens, u] = digitsOf(d.n)
        const r = d.n % 100
        return distinctBugs(correct, [
          zeros(d.n) === 1
            ? { tag: 'num.place1000.zero-dropped', answer: numberValue(zeroDropped(d.n)) }
            : undefined,
          r < 20 || u === 0
            ? {
                tag: 'num.place1000.written-as-heard',
                answer: numberValue(Number(`${100 * h}${r}`)),
              }
            : undefined,
          tens >= 1 && u >= 1 && tens !== u
            ? {
                tag: 'num.place1000.tens-ones-reversed',
                answer: numberValue(fromDigits(h, u, tens)),
              }
            : undefined,
        ])
      }
      case 'gap':
      case 'value':
        return d.place === 0
          ? []
          : distinctBugs(correct, [
              {
                tag: 'num.place1000.digit-not-value',
                answer: numberValue(digitsOf(d.n)[2 - d.place]!),
              },
            ])
      case 'bundles':
        return distinctBugs(correct, [
          {
            tag: 'num.place1000.overfull-place-joined',
            answer: numberValue(Number(`${d.h || ''}${d.t || (d.h ? 0 : '')}${d.u}`)),
          },
        ])
      case 'thousand':
        return []
    }
  },
  render(d, t) {
    const number = { kind: 'number' } as const
    switch (d.form) {
      case 'blocks': {
        const [h, tens, u] = digitsOf(d.n)
        return {
          ...t.say('num.place1000.prompt.blocks'),
          scenes: [blocks(h, tens, u, true)],
          input: number,
        }
      }
      case 'table':
        return {
          ...t.say('num.place1000.prompt.table'),
          scenes: [table([d.n], true, true)],
          input: number,
        }
      case 'parts':
        return { ...t.say('num.place1000.prompt.parts', { sum: partsExpr(d.n) }), input: number }
      case 'gap': {
        const values = digitsOf(d.n)
          .map((x, i) => [x * 10 ** (2 - i), 2 - i] as const)
          .filter(([v]) => v > 0)
        const tokens: Token[] = [d.n, '=']
        values.forEach(([v, p], i) => {
          if (i > 0) tokens.push('+')
          tokens.push(p === d.place ? null : v)
        })
        return {
          ...t.say('num.place1000.prompt.gap', { task: equationSaid(t, tokens) }),
          input: number,
        }
      }
      case 'value':
        return {
          ...t.say('num.place1000.prompt.value', {
            digit: digitsOf(d.n)[2 - d.place]!,
            n: d.n,
          }),
          input: number,
        }
      case 'word':
        return {
          ...t.say('num.place1000.prompt.word', { word: numberWord(d.n, t.locale) }),
          input: number,
        }
      case 'bundles':
        return {
          ...t.say('num.place1000.prompt.bundles', { h: d.h, t: d.t, u: d.u }),
          scenes: [blocks(d.h, d.t, d.u, true)],
          input: number,
        }
      case 'thousand':
        return {
          ...t.say('num.place1000.prompt.thousand', { unit: d.unit }),
          scenes: [blocks(10, 0, 0, true)],
          input: number,
        }
    }
  },
  explain(d, t) {
    switch (d.form) {
      case 'blocks':
      case 'table':
      case 'parts':
      case 'word':
        return readSteps(d, t)
      case 'gap': {
        const [h, tens, u] = digitsOf(d.n)
        return [
          {
            ...t.say('num.place1000.step.split', { n: d.n, h, t: tens, u }),
            scene: blocks(h, tens, u),
          },
          t.say('num.place1000.step.gap', {
            value: answerOf(d),
            eq: E.eq(E.num(d.n), partsExpr(d.n)),
          }),
        ]
      }
      case 'value': {
        const digit = digitsOf(d.n)[2 - d.place]!
        const value = answerOf(d)
        return [
          {
            ...t.say('num.place1000.step.where', { digit, place: PLACE_NAMES[d.place]! }),
            scene: table([d.n]),
          },
          {
            ...t.say('num.place1000.step.value', {
              digit,
              place: PLACE_NAMES[d.place]!,
              eq: E.eq(E.mul(E.num(digit), E.num(10 ** d.place)), E.num(value)),
            }),
            scene: d.place === 2 ? blocks(digit, 0, 0) : blocks(0, digit, 0),
          },
        ]
      }
      case 'bundles':
        return bundleSteps(d, t)
      case 'thousand':
        return [
          {
            ...t.say('num.place1000.step.thousand', {
              unit: d.unit,
              eq:
                d.unit === 'h'
                  ? E.eq(E.mul(E.num(10), E.num(100)), E.num(1000))
                  : E.eq(E.mul(E.num(100), E.num(10)), E.num(1000)),
            }),
            scene: blocks(10, 0, 0),
          },
        ]
    }
  },
  hints(d, t) {
    switch (d.form) {
      case 'blocks':
      case 'table':
      case 'parts':
      case 'word': {
        const [h, tens, u] = digitsOf(d.n)
        return [
          t.say(d.form === 'word' ? 'num.place1000.hint.three' : 'num.place1000.hint.places'),
          zeros(d.n) === 1
            ? t.say('num.place1000.hint.empty')
            : t.say('num.place1000.hint.count', { h, t: tens, u }),
        ]
      }
      case 'gap':
      case 'value':
        return [
          t.say('num.place1000.hint.split', { n: d.n }),
          t.say('num.place1000.hint.value', { place: PLACE_NAMES[d.place]! }),
        ]
      case 'bundles':
        return [
          t.say('num.place1000.hint.bundle', { place: d.u >= 10 ? 'ones' : 'tens' }),
          t.say('num.place1000.hint.one-digit'),
        ]
      case 'thousand':
        return [t.say('num.place1000.hint.thousand')]
    }
  },
  feedback(tag, d, t) {
    switch (tag) {
      case 'num.place1000.zero-dropped':
        return 'n' in d ? t.say('num.place1000.feedback.zero-dropped', { n: d.n }) : undefined
      case 'num.place1000.written-as-heard':
        return t.say('num.place1000.feedback.written-as-heard')
      case 'num.place1000.tens-ones-reversed':
        return t.say('num.place1000.feedback.tens-ones-reversed')
      case 'num.place1000.digit-not-value':
        return d.form === 'gap' || d.form === 'value'
          ? t.say('num.place1000.feedback.digit-not-value', {
              digit: digitsOf(d.n)[2 - d.place]!,
              place: PLACE_NAMES[d.place]!,
              value: answerOf(d),
            })
          : undefined
      case 'num.place1000.overfull-place-joined':
        return t.say('num.place1000.feedback.overfull-place-joined')
      default:
        return undefined
    }
  },
})
