/**
 * Word equations (theory.md, skill eq.word, year 8). Items come from the
 * templates of section 6: number riddles, a fixed amount plus a rate (F),
 * shares of a total (P), consecutive numbers, a perimeter (G), the angles of a
 * triangle, two offers (O) and two savings. The method of section 5: name the
 * unknown, write the other quantities as terms, set up the equation, solve
 * (an expandable eq.linear step), answer in a sentence and check against the
 * text. The answer is the asked quantity, with its unit after the field.
 */
import { E, rat, toRappen, type Equation, type Expr, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  localized,
  moneyInput,
  pickPeople,
  type BugDef,
  type LevelDef,
  type Person,
  type Said,
  type Step,
  type Toolkit,
} from '@openmathesis/pack-sdk'
import { distinctBugs, NBSP, numberValue } from '../../src/lib.ts'
import {
  bPart,
  eqOf,
  nPart,
  sideExpr,
  solutionOf,
  valueAt,
  x,
  xPart,
  xTerm,
  type Part,
  type Sides,
} from './equation.ts'

type FixedContext = 'camp' | 'fair' | 'taxi'
type Small = 'small' | 'large'

export type WordData =
  | {
      readonly tpl: 'riddle'
      readonly kind: 'mul-add' | 'mul-sub' | 'add-mul'
      readonly a: number
      readonly b: number
      readonly c: number
    }
  | {
      readonly tpl: 'fixed'
      readonly ctx: FixedContext
      readonly f: number
      readonly r: number
      readonly total: number
      readonly person: Person
      /** Choose the equation among three (order rotated by `order`) instead of solving. */
      readonly choose: boolean
      readonly order: number
    }
  | {
      readonly tpl: 'shares'
      readonly kind: 'more' | 'times'
      /** Difference in francs (more) or factor (times). */
      readonly d: number
      readonly total: number
      readonly ask: Small
      readonly people: readonly Person[]
    }
  | { readonly tpl: 'consecutive'; readonly total: number; readonly ask: Small }
  | {
      readonly tpl: 'rectangle'
      readonly ctx: 'bed' | 'frame'
      readonly d: number
      readonly perimeter: number
      readonly ask: 'width' | 'length'
    }
  | {
      readonly tpl: 'triangle'
      /** Second angle k·x, third x + e. */
      readonly k: number
      readonly e: number
      readonly ask: 'first' | 'second' | 'third'
    }
  | {
      readonly tpl: 'offers'
      readonly f: number
      readonly r1: number
      readonly r2: number
      readonly ask: 'x' | 'amount'
    }
  | {
      readonly tpl: 'savings'
      readonly a: number
      readonly r1: number
      readonly b: number
      readonly r2: number
      readonly ask: 'x' | 'amount'
      readonly people: readonly Person[]
    }

type Stage = 1 | 2 | 3 | 4 | 5

interface WordLevel extends LevelDef {
  readonly stage: Stage
}

const WORD_LEVELS: readonly WordLevel[] = [
  {
    b: -1,
    stage: 1,
    names: localized(
      'Zahlenrätsel',
      'Devinettes de nombres',
      'Indovinelli numerici',
      'Number riddles',
      'Enigmas da dumbers',
    ),
  },
  {
    b: -0.4,
    stage: 2,
    names: localized(
      'Fester Betrag und Preis pro Stück',
      'Montant fixe et prix à l’unité',
      'Importo fisso e prezzo per unità',
      'Fixed amount and price per unit',
      'Import fix e pretsch per toc',
    ),
  },
  {
    b: 0.2,
    stage: 3,
    names: localized(
      'Teile eines Ganzen',
      'Parts d’un total',
      'Parti di un totale',
      'Parts of a total',
      'Parts d’in total',
    ),
  },
  {
    b: 0.7,
    stage: 4,
    names: localized(
      'Geometrie: Umfang und Winkel',
      `Géométrie${NBSP}: périmètre et angles`,
      'Geometria: perimetro e angoli',
      'Geometry: perimeter and angles',
      'Geometria: circumferenza ed anguls',
    ),
  },
  {
    b: 1.2,
    stage: 5,
    names: localized(
      'Zwei Situationen vergleichen',
      'Comparer deux situations',
      'Confrontare due situazioni',
      'Comparing two situations',
      'Cumparegliar duas situaziuns',
    ),
  },
]

const TAG = {
  answeredX: 'eq.word.answered-x',
  partLeftOut: 'eq.word.part-left-out',
  rateFixedSwapped: 'eq.word.rate-fixed-swapped',
  lastStepOnly: 'eq.try.last-step-only',
  undoWrongOrder: 'eq.try.undo-wrong-order',
} as const

// The equation of each template ---------------------------------------------------------

/** The equation as it is set up from the text (x as in `unknownKey`). */
export function sidesOf(d: WordData): Sides {
  switch (d.tpl) {
    case 'riddle':
      if (d.kind === 'add-mul') return { l: [bPart(d.a, d.b)], r: [nPart(d.c)] }
      return { l: [xPart(d.a), nPart(d.kind === 'mul-add' ? d.b : -d.b)], r: [nPart(d.c)] }
    case 'fixed':
      return { l: [nPart(d.f), xPart(d.r)], r: [nPart(d.total)] }
    case 'shares':
      return d.kind === 'more'
        ? { l: [xPart(1), bPart(1, d.d)], r: [nPart(d.total)] }
        : { l: [xPart(1), xPart(d.d)], r: [nPart(d.total)] }
    case 'consecutive':
      return { l: [xPart(1), bPart(1, 1), bPart(1, 2)], r: [nPart(d.total)] }
    case 'rectangle':
      return { l: [xPart(2), bPart(2, d.d)], r: [nPart(d.perimeter)] }
    case 'triangle':
      return { l: [xPart(1), xPart(d.k), bPart(1, d.e)], r: [nPart(180)] }
    case 'offers':
      return { l: [nPart(d.f), xPart(d.r1)], r: [xPart(d.r2)] }
    case 'savings':
      return { l: [nPart(d.a), xPart(d.r1)], r: [nPart(d.b), xPart(-d.r2)] }
  }
}

/** The asked quantity as a term in x (x itself when x is asked). */
function askedTerm(d: WordData): { readonly k: number; readonly n: number } {
  switch (d.tpl) {
    case 'shares':
      if (d.ask === 'small') return { k: 1, n: 0 }
      return d.kind === 'more' ? { k: 1, n: d.d } : { k: d.d, n: 0 }
    case 'consecutive':
      return d.ask === 'small' ? { k: 1, n: 0 } : { k: 1, n: 2 }
    case 'rectangle':
      return d.ask === 'width' ? { k: 1, n: 0 } : { k: 1, n: d.d }
    case 'triangle':
      return d.ask === 'first'
        ? { k: 1, n: 0 }
        : d.ask === 'second'
          ? { k: d.k, n: 0 }
          : { k: 1, n: d.e }
    case 'offers':
      return d.ask === 'x' ? { k: 1, n: 0 } : { k: d.r2, n: 0 }
    case 'savings':
      return d.ask === 'x' ? { k: 1, n: 0 } : { k: -d.r2, n: d.b }
    default:
      return { k: 1, n: 0 }
  }
}

const termExpr = (k: number, n: number): Expr => sideExpr(termParts(k, n))

const termAt = (k: number, n: number, s: number) => k * s + n

/** k·x + n as parts, the number first when k is negative (200 − 15x). */
function termParts(k: number, n: number): Part[] {
  if (n === 0) return [xPart(k)]
  return k < 0 ? [nPart(n), xPart(k)] : [xPart(k), nPart(n)]
}
const isX = (term: { k: number; n: number }) => term.k === 1 && term.n === 0

function solutionX(d: WordData): number {
  return solutionOf(sidesOf(d)) ?? 0
}

function answerValue(d: WordData): number {
  const term = askedTerm(d)
  return termAt(term.k, term.n, solutionX(d))
}

// Generating -----------------------------------------------------------------------------

function riddle(rng: Rng): WordData {
  const kind = rng.weighted([
    ['mul-add', 0.4],
    ['mul-sub', 0.3],
    ['add-mul', 0.3],
  ] as const)
  const s = rng.int(2, 20)
  const a = rng.int(2, 9)
  if (kind === 'add-mul') {
    const b = rng.int(2, 15)
    return { tpl: 'riddle', kind, a, b, c: a * (s + b) }
  }
  const b = rng.int(2, 30)
  return { tpl: 'riddle', kind, a, b, c: kind === 'mul-add' ? a * s + b : a * s - b }
}

function fixed(rng: Rng): WordData {
  const ctx = rng.pick(['camp', 'fair', 'taxi'] as const)
  const [person] = pickPeople(rng, 1)
  let f: number
  let r: number
  let s: number
  if (ctx === 'camp') {
    f = 50 * rng.int(8, 18)
    r = 5 * rng.int(6, 12)
    s = rng.int(11, 30)
  } else if (ctx === 'fair') {
    f = rng.int(3, 8)
    r = rng.int(2, 9)
    s = rng.int(3, 12)
  } else {
    f = rng.int(5, 10)
    r = rng.int(3, 5)
    s = rng.int(3, 25)
  }
  return {
    tpl: 'fixed',
    ctx,
    f,
    r,
    total: f + r * s,
    person: person!,
    choose: rng.chance(1 / 3),
    order: rng.int(0, 2),
  }
}

function shares(rng: Rng): WordData {
  const people = pickPeople(rng, 2)
  const ask: Small = rng.chance(0.65) ? 'large' : 'small'
  if (rng.chance(0.5)) {
    const s = rng.int(20, 80)
    const d = rng.int(4, 30)
    return { tpl: 'shares', kind: 'more', d, total: 2 * s + d, ask, people }
  }
  const s = rng.int(10, 40)
  const k = rng.int(2, 4)
  return { tpl: 'shares', kind: 'times', d: k, total: (k + 1) * s, ask, people }
}

function geometry(rng: Rng): WordData {
  if (rng.chance(0.5)) {
    const ctx = rng.chance(0.5) ? 'bed' : 'frame'
    const s = ctx === 'bed' ? rng.int(2, 12) : rng.int(10, 40)
    const d = ctx === 'bed' ? rng.int(1, 6) : rng.int(2, 15)
    return {
      tpl: 'rectangle',
      ctx,
      d,
      perimeter: 4 * s + 2 * d,
      ask: rng.chance(0.65) ? 'length' : 'width',
    }
  }
  const k = rng.int(2, 3)
  for (let i = 0; i < 30; i++) {
    const e = 5 * rng.int(-6, 8)
    if (e === 0 || (180 - e) % (k + 2) !== 0) continue
    return {
      tpl: 'triangle',
      k,
      e,
      ask: rng.weighted([
        ['second', 0.45],
        ['third', 0.4],
        ['first', 0.15],
      ] as const),
    }
  }
  return { tpl: 'triangle', k: 2, e: 20, ask: 'second' }
}

function twoSituations(rng: Rng): WordData {
  const ask = rng.chance(0.5) ? 'x' : 'amount'
  if (rng.chance(0.5)) {
    const r1 = rng.int(2, 6)
    const delta = rng.int(2, 8)
    const s = rng.int(4, 15)
    return { tpl: 'offers', f: delta * s, r1, r2: r1 + delta, ask }
  }
  const people = pickPeople(rng, 2)
  const r1 = 5 * rng.int(1, 5)
  const r2 = 5 * rng.int(1, 5)
  const s = rng.int(2, 12)
  const a = 10 * rng.int(3, 30)
  return { tpl: 'savings', a, r1, b: a + (r1 + r2) * s, r2, ask, people }
}

function candidate(stage: Stage, rng: Rng): WordData {
  switch (stage) {
    case 1:
      return riddle(rng)
    case 2:
      return fixed(rng)
    case 3:
      if (rng.chance(0.3)) {
        const s = rng.int(10, 60)
        return { tpl: 'consecutive', total: 3 * s + 3, ask: rng.chance(0.7) ? 'large' : 'small' }
      }
      return shares(rng)
    case 4:
      return geometry(rng)
    case 5:
      return twoSituations(rng)
  }
}

const STAGE_TEMPLATES: Record<Stage, readonly WordData['tpl'][]> = {
  1: ['riddle'],
  2: ['fixed'],
  3: ['shares', 'consecutive'],
  4: ['rectangle', 'triangle'],
  5: ['offers', 'savings'],
}

function wordFits(d: WordData, level: WordLevel): string[] {
  const problems: string[] = []
  if (!STAGE_TEMPLATES[level.stage].includes(d.tpl)) problems.push('template of another stage')
  const s = solutionOf(sidesOf(d))
  if (s === undefined || s < 1) return [...problems, 'no natural solution']
  const answer = answerValue(d)
  if (!Number.isInteger(answer) || answer < 1) problems.push('the answer must be natural')
  switch (d.tpl) {
    case 'riddle':
      if (d.c < 1 || d.c > 250) problems.push('result 1–250')
      break
    case 'fixed':
      if (d.f === d.r) problems.push('fixed amount and rate must differ')
      if (d.ctx === 'camp' && (s < 11 || s > 30)) problems.push('11–30 people')
      break
    case 'triangle': {
      const angles = [s, d.k * s, s + d.e]
      if (angles.some((a) => a < 10) || new Set(angles).size < 3)
        problems.push('three different angles')
      break
    }
    case 'savings':
      if (d.b - d.r2 * s < 10) problems.push('money left')
      break
    default:
      break
  }
  return problems
}

const FALLBACK: Record<Stage, WordData> = {
  1: { tpl: 'riddle', kind: 'mul-add', a: 4, b: 7, c: 43 },
  2: {
    tpl: 'fixed',
    ctx: 'camp',
    f: 600,
    r: 45,
    total: 1680,
    person: { name: 'Lena', gender: 'f' },
    choose: false,
    order: 0,
  },
  3: {
    tpl: 'shares',
    kind: 'more',
    d: 12,
    total: 92,
    ask: 'large',
    people: [
      { name: 'Lena', gender: 'f' },
      { name: 'Arben', gender: 'm' },
    ],
  },
  4: { tpl: 'rectangle', ctx: 'bed', d: 3, perimeter: 34, ask: 'length' },
  5: { tpl: 'offers', f: 40, r1: 5, r2: 10, ask: 'x' },
}

function generateWord(level: WordLevel, rng: Rng): WordData {
  for (let attempt = 0; attempt < 200; attempt++) {
    const d = candidate(level.stage, rng)
    if (wordFits(d, level).length === 0) return d
  }
  return FALLBACK[level.stage]
}

// Choosing the equation ------------------------------------------------------------------

/** The three equations of a choice item: right, a part left out, rate and fixed amount swapped. */
function equationOptions(d: WordData & { tpl: 'fixed' }): Sides[] {
  const right = sidesOf(d)
  const leftOut: Sides = { l: [xPart(d.r)], r: [nPart(d.total)] }
  const swapped: Sides = { l: [xPart(d.f), nPart(d.r)], r: [nPart(d.total)] }
  const all = [right, leftOut, swapped]
  return [0, 1, 2].map((i) => all[(i + d.order) % 3]!)
}

/** Index of option `which` (0 right, 1 left out, 2 swapped) after the rotation. */
const optionIndex = (order: number, which: number) => (which - order + 3) % 3

// Bugs -----------------------------------------------------------------------------------

function wordBugs(d: WordData): BugDef[] {
  if (d.tpl === 'fixed' && d.choose) {
    return distinctBugs({ kind: 'choice', index: optionIndex(d.order, 0) }, [
      { tag: TAG.partLeftOut, answer: { kind: 'choice', index: optionIndex(d.order, 1) } },
      { tag: TAG.rateFixedSwapped, answer: { kind: 'choice', index: optionIndex(d.order, 2) } },
    ])
  }
  const s = solutionX(d)
  const answer = numberValue(answerValue(d))
  const term = askedTerm(d)
  const bugs: (BugDef | undefined)[] = []
  if (!isX(term)) bugs.push({ tag: TAG.answeredX, answer: numberValue(s) })
  switch (d.tpl) {
    case 'riddle':
      if (d.kind === 'add-mul') {
        bugs.push({ tag: TAG.lastStepOnly, answer: numberValue(rat(d.c, d.a)) })
        bugs.push({ tag: TAG.undoWrongOrder, answer: numberValue(rat(d.c - d.b, d.a)) })
      } else {
        bugs.push({
          tag: TAG.lastStepOnly,
          answer: numberValue(d.kind === 'mul-add' ? d.c - d.b : d.c + d.b),
        })
        if (d.c % d.a === 0) {
          const v = d.kind === 'mul-add' ? d.c / d.a - d.b : d.c / d.a + d.b
          bugs.push({ tag: TAG.undoWrongOrder, answer: numberValue(v) })
        }
      }
      break
    case 'fixed':
      bugs.push({ tag: TAG.partLeftOut, answer: numberValue(rat(d.total, d.r)) })
      bugs.push({ tag: TAG.rateFixedSwapped, answer: numberValue(rat(d.total - d.r, d.f)) })
      break
    case 'rectangle': {
      // Half the perimeter forgotten: x + (x + d) = P.
      const wrong = rat(d.perimeter - d.d, 2)
      const value = term.n === 0 ? wrong : rat(wrong.n + term.n * wrong.d, wrong.d)
      bugs.push({ tag: TAG.partLeftOut, answer: numberValue(value) })
      break
    }
    default:
      break
  }
  return distinctBugs(answer, bugs)
}

// Texts ----------------------------------------------------------------------------------

/** m or cm, read aloud as a word. */
const lengthUnit = (d: { readonly ctx: 'bed' | 'frame' }, t: Toolkit) =>
  t.unit(d.ctx === 'bed' ? 'm' : 'cm')

/** An amount in francs as text and spoken: "Fr. 3.50", "3 Franken 50". */
const chf = (t: Toolkit, francs: number): Said => t.money(toRappen(francs))

function situation(d: WordData, t: Toolkit): Said {
  switch (d.tpl) {
    case 'riddle':
      return t.say(`eq.word.riddle.${d.kind}`, { a: d.a, b: d.b, c: d.c })
    case 'fixed':
      return t.say(`eq.word.fixed.${d.ctx}`, {
        f: chf(t, d.f),
        r: chf(t, d.r),
        total: chf(t, d.total),
        name: d.person.name,
      })
    case 'shares':
      return t.say(`eq.word.shares.${d.kind}`, {
        big: d.people[0]!.name,
        small: d.people[1]!.name,
        d: d.kind === 'more' ? chf(t, d.d) : d.d,
        total: chf(t, d.total),
      })
    case 'consecutive':
      return t.say('eq.word.consecutive', { total: d.total })
    case 'rectangle':
      return t.say(`eq.word.rectangle.${d.ctx}`, { d: d.d, perimeter: d.perimeter })
    case 'triangle':
      return t.say('eq.word.triangle', {
        k: d.k,
        e: Math.abs(d.e),
        dir: d.e > 0 ? 'more' : 'less',
      })
    case 'offers':
      return t.say('eq.word.offers', { f: chf(t, d.f), r1: chf(t, d.r1), r2: chf(t, d.r2) })
    case 'savings':
      return t.say('eq.word.savings', {
        p1: d.people[0]!.name,
        p2: d.people[1]!.name,
        a: chf(t, d.a),
        r1: chf(t, d.r1),
        b: chf(t, d.b),
        r2: chf(t, d.r2),
      })
  }
}

function question(d: WordData, t: Toolkit): Said {
  switch (d.tpl) {
    case 'riddle':
      return t.say('eq.word.riddle.ask')
    case 'fixed':
      return t.say(`eq.word.fixed.${d.ctx}.ask`, { name: d.person.name })
    case 'shares':
      return t.say('eq.word.shares.ask', {
        name: d.ask === 'large' ? d.people[0]!.name : d.people[1]!.name,
      })
    case 'consecutive':
      return t.say('eq.word.consecutive.ask', { which: d.ask })
    case 'rectangle':
      return t.say(`eq.word.rectangle.${d.ctx}.ask`, { which: d.ask })
    case 'triangle':
      return t.say('eq.word.triangle.ask', { which: d.ask })
    case 'offers':
      return t.say('eq.word.offers.ask', { which: d.ask })
    case 'savings':
      return t.say('eq.word.savings.ask', { which: d.ask })
  }
}

/** What x stands for, with its unit: "x: Anzahl Personen". */
function unknown(d: WordData, t: Toolkit): Said {
  switch (d.tpl) {
    case 'fixed':
      return t.say(`eq.word.fixed.${d.ctx}.x`, { x })
    case 'shares':
      return t.say('eq.word.shares.x', { x, name: d.people[1]!.name })
    case 'rectangle':
      return t.say('eq.word.rectangle.x', { x, u: lengthUnit(d, t) })
    case 'savings':
      return t.say('eq.word.savings.x', { x })
    default:
      return t.say(`eq.word.${d.tpl}.x`, { x })
  }
}

/** The other quantities as terms in x, for the templates that have them. */
function terms(d: WordData, t: Toolkit): Said | undefined {
  switch (d.tpl) {
    case 'shares':
      return t.say('eq.word.shares.terms', {
        name: d.people[0]!.name,
        term: d.kind === 'more' ? E.add(x, E.num(d.d)) : xTerm(d.d, true),
      })
    case 'consecutive':
      return t.say('eq.word.consecutive.terms', {
        a: x,
        b: E.add(x, E.num(1)),
        c: E.add(x, E.num(2)),
      })
    case 'rectangle':
      return t.say('eq.word.rectangle.terms', { term: E.add(x, E.num(d.d)) })
    case 'triangle':
      return t.say('eq.word.triangle.terms', {
        a: x,
        b: xTerm(d.k, true),
        c: E.add(x, E.num(d.e)),
      })
    case 'offers':
      return t.say('eq.word.offers.terms', {
        ta: E.add(E.num(d.f), xTerm(d.r1, true)),
        tb: xTerm(d.r2, true),
      })
    case 'savings':
      return t.say('eq.word.savings.terms', {
        p1: d.people[0]!.name,
        p2: d.people[1]!.name,
        ta: E.add(E.num(d.a), xTerm(d.r1, true)),
        tb: E.add(E.num(d.b), xTerm(-d.r2, false)),
      })
    default:
      return undefined
  }
}

function answerSaid(d: WordData, t: Toolkit): Said {
  const n = answerValue(d)
  switch (d.tpl) {
    case 'riddle':
      return t.say('eq.word.riddle.answer', { n })
    case 'fixed':
      return t.say(`eq.word.fixed.${d.ctx}.answer`, { n, name: d.person.name })
    case 'shares':
      return t.say('eq.word.shares.answer', {
        n: chf(t, n),
        name: d.ask === 'large' ? d.people[0]!.name : d.people[1]!.name,
      })
    case 'consecutive':
      return t.say('eq.word.consecutive.answer', { n, which: d.ask })
    case 'rectangle':
      return t.say('eq.word.rectangle.answer', { n, which: d.ask, u: lengthUnit(d, t) })
    case 'triangle':
      return t.say('eq.word.triangle.answer', { n, which: d.ask })
    case 'offers':
      return t.say('eq.word.offers.answer', { n: d.ask === 'x' ? n : chf(t, n), which: d.ask })
    case 'savings':
      return t.say('eq.word.savings.answer', { n: d.ask === 'x' ? n : chf(t, n), which: d.ask })
  }
}

/** The unit shown after the answer field; 'money' for the franc box ("Fr. □"). */
function unitOf(d: WordData, t: Toolkit): string | undefined {
  switch (d.tpl) {
    case 'fixed':
      return d.ctx === 'taxi'
        ? t.unit('km').text
        : t.msg(d.ctx === 'camp' ? 'eq.word.unit.people' : 'eq.word.unit.rides')
    case 'shares':
      return 'money'
    case 'rectangle':
      return t.unit(d.ctx === 'bed' ? 'm' : 'cm').text
    case 'triangle':
      return '°'
    case 'offers':
      return d.ask === 'x' ? t.msg('eq.word.unit.visits') : 'money'
    case 'savings':
      return d.ask === 'x' ? t.msg('eq.word.unit.weeks') : 'money'
    default:
      return undefined
  }
}

/** The check against the text: the quantities of the text with the numbers found. */
function textCheck(d: WordData): Equation {
  const s = solutionX(d)
  switch (d.tpl) {
    case 'shares': {
      const other = d.kind === 'more' ? s + d.d : d.d * s
      return E.eq(E.add(E.num(s), E.num(other)), E.num(d.total))
    }
    case 'consecutive':
      return E.eq(E.add(E.num(s), E.num(s + 1), E.num(s + 2)), E.num(d.total))
    case 'rectangle':
      return E.eq(
        E.add(E.mul(E.num(2), E.num(s)), E.mul(E.num(2), E.num(s + d.d))),
        E.num(d.perimeter),
      )
    case 'triangle':
      return E.eq(E.add(E.num(s), E.num(d.k * s), E.num(s + d.e)), E.num(180))
    default:
      return eqOf(sidesOf(d), s)
  }
}

function explainWord(d: WordData, t: Toolkit): Step[] {
  const eq = sidesOf(d)
  const s = solutionX(d)
  const steps: Step[] = [t.say('eq.word.step.unknown', { unknown: unknown(d, t) })]
  const more = terms(d, t)
  if (more) steps.push(t.say('eq.word.step.terms', { x, terms: more }))
  if (d.tpl === 'fixed' && d.choose) {
    steps.push(t.say('eq.word.step.equation', { eq: eqOf(eq) }))
    steps.push(t.say('eq.word.step.choose'))
    return steps
  }
  steps.push(t.say('eq.word.step.equation', { eq: eqOf(eq) }))
  steps.push({
    ...t.say('eq.word.step.solve', { sol: E.eq(x, E.num(s)) }),
    uses: 'eq.linear',
    sub: { skill: 'eq.linear', generator: 'eq.linear.basic', data: eq },
  })
  const term = askedTerm(d)
  if (!isX(term)) {
    steps.push(
      t.say('eq.word.step.compute', {
        x,
        calc: E.eq(sideExpr(termParts(term.k, term.n), s), E.num(answerValue(d))),
      }),
    )
  }
  if (d.tpl === 'offers' || d.tpl === 'savings') {
    // x on both sides: both quantities with the numbers found, each worked out.
    const at = (parts: readonly Part[]) => E.eq(sideExpr(parts, s), E.num(valueAt(parts, s)))
    steps.push(t.say('eq.word.step.check-both', { left: at(eq.l), right: at(eq.r) }))
  } else {
    steps.push(t.say('eq.word.step.check', { calc: textCheck(d) }))
  }
  steps.push(t.say('eq.word.step.answer', { answer: answerSaid(d, t) }))
  return steps
}

// Generator ------------------------------------------------------------------------------

export const wordGenerator = defineGenerator({
  id: 'eq.word.basic',
  skill: 'eq.word',
  levels: WORD_LEVELS,
  generate: (level, rng): WordData => generateWord(level, rng),
  check: (d, level) => wordFits(d, level),
  answer: (d) =>
    d.tpl === 'fixed' && d.choose
      ? { kind: 'choice', count: 3, correct: optionIndex(d.order, 0) }
      : { kind: 'number', value: rat(answerValue(d)) },
  bugs: wordBugs,
  render(d, t) {
    if (d.tpl === 'fixed' && d.choose) {
      return {
        ...t.say('eq.word.prompt.choose', { situation: situation(d, t), unknown: unknown(d, t) }),
        input: { kind: 'choice', options: equationOptions(d).map((o) => t.math(eqOf(o))) },
      }
    }
    const unit = unitOf(d, t)
    return {
      ...t.say('eq.word.prompt', { situation: situation(d, t), question: question(d, t) }),
      input:
        unit === 'money'
          ? moneyInput(t, 'digits')
          : { kind: 'number', keypad: 'digits', ...(unit ? { after: unit } : {}) },
    }
  },
  explain: explainWord,
  hints: (d, t) => [
    t.say('eq.word.hint.unknown', { x }),
    t.say(`eq.word.hint.${d.tpl}`, {
      x,
      next: E.add(x, E.num(1)),
      after: E.add(x, E.num(2)),
    }),
  ],
  feedback(tag, d, t) {
    const term = askedTerm(d)
    switch (tag) {
      case TAG.answeredX:
        return t.say('eq.word.feedback.answered-x', {
          wrong: solutionX(d),
          x,
          term: termExpr(term.k, term.n),
        })
      case TAG.partLeftOut:
        return t.say(
          d.tpl === 'rectangle'
            ? 'eq.word.feedback.half-perimeter'
            : 'eq.word.feedback.part-left-out',
          {
            x,
          },
        )
      case TAG.rateFixedSwapped:
        return d.tpl === 'fixed'
          ? t.say('eq.word.feedback.rate-fixed-swapped', { term: xTerm(d.r, true), f: chf(t, d.f) })
          : undefined
      case TAG.lastStepOnly:
        return t.say('eq.word.feedback.last-step-only', { x })
      case TAG.undoWrongOrder:
        return t.say('eq.word.feedback.undo-wrong-order', { eq: eqOf(sidesOf(d)) })
      default:
        return undefined
    }
  },
})
