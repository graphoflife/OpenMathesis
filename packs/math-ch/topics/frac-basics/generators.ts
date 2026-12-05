/**
 * Understanding fractions (theory.md): naming shaded parts (frac.parts), a
 * fraction of an amount (frac.of-quantity), fractions on the number line
 * (frac.number-line) and mixed numbers (frac.mixed). Levels follow section 3,
 * mistakes the rules of section 6, pictures the scenes of section 4.
 */
import { E, gcd, R, rat, type AnswerValue, type Expr, type Rng } from '@openmathesis/core'
import {
  defineGenerator,
  pickPerson,
  type FractionBarsScene,
  type FractionShapeScene,
  type LevelDef,
  type NumberLineScene,
  type Person,
  type Said,
  type Scene,
  type Step,
  type Toolkit,
  speakMath,
} from '@openmathesis/pack-sdk'
import { distinctBugs, fractionValue, fracExpr, NNBSP, numberValue } from '../../src/lib.ts'
import { factSub, type FactData } from '../num-times-tables/generators.ts'

const same = (de: string, fr: string, it: string, en: string, rm: string) => ({
  'de-CH': de,
  'fr-CH': fr,
  'it-CH': it,
  en,
  rm,
})

const range = (n: number): number[] => Array.from({ length: n }, (_, i) => i)
const total = (xs: readonly number[]): number => xs.reduce((s, x) => s + x, 0)
const byValue = (x: number, y: number) => x - y

/** Proper numerators of b that share no divisor with it. */
function coprime(b: number): number[] {
  return range(b).filter((r) => r > 0 && gcd(r, b) === 1)
}

/**
 * Math as a message argument. A mixed-number node has fields `n` and `d` and
 * would be taken for a Rational (by message arguments and by `t.speak`), so it
 * goes in as finished text, spoken with `speakMath`.
 */
function mathSaid(t: Toolkit, e: Expr): Said {
  return { text: t.math(e), spoken: speakMath(e, t.locale) }
}

/** A step that can open the times-table fact behind it (only for facts up to 10 · 10). */
function factStep(said: Said, uses: string, fact: FactData): Step {
  const small = fact.a >= 1 && fact.a <= 10 && fact.b >= 1 && fact.b <= 10
  return small ? { ...said, uses, sub: factSub(fact) } : { ...said, uses }
}

// Parts of a whole ------------------------------------------------------------------------

export type PartsShape = 'bar' | 'circle' | 'rect' | 'square'

/**
 * A shape cut into pieces, some shaded. `pieces` are the sizes in units of the
 * smallest part (all 1: equal parts). `form` 'name' asks for the fraction,
 * 'yesno' asks whether the shaded part is `claim`.
 */
export interface PartsData {
  readonly form: 'name' | 'yesno'
  readonly shape: PartsShape
  readonly pieces: readonly number[]
  readonly shaded: readonly number[]
  readonly claim: { readonly n: number; readonly d: number } | null
}

type PartsStage = 'unit' | 'piece' | 'scattered' | 'unequal'

interface PartsLevel extends LevelDef {
  readonly stage: PartsStage
  readonly dens: readonly number[]
}

const PARTS_LEVELS: readonly PartsLevel[] = [
  {
    b: -1.2,
    stage: 'unit',
    dens: [2, 3, 4],
    names: same(
      'Stammbrüche: Halbe, Drittel, Viertel',
      'Fractions unitaires : demis, tiers, quarts',
      'Frazioni unitarie: mezzi, terzi, quarti',
      'Unit fractions: halves, thirds, quarters',
      'Fracziuns unitaras: mezs, terzs, quarts',
    ),
  },
  {
    b: -0.5,
    stage: 'piece',
    dens: [3, 4, 5, 6],
    names: same(
      'Nenner bis 6, an einem Stück gefärbt',
      'Dénominateurs jusqu’à 6, parts côte à côte',
      'Denominatori fino a 6, parti una accanto all’altra',
      'Denominators up to 6, shaded in one piece',
      'Numnaders fin 6, colurà en in toc',
    ),
  },
  {
    b: 0.2,
    stage: 'scattered',
    dens: [4, 5, 6, 8, 10],
    names: same(
      'Nenner bis 10, verteilt gefärbt',
      'Dénominateurs jusqu’à 10, parts dispersées',
      'Denominatori fino a 10, parti sparse',
      'Denominators up to 10, scattered shading',
      'Numnaders fin 10, colurà en differents lieus',
    ),
  },
  {
    b: 1,
    stage: 'unequal',
    dens: [3, 4, 5, 6, 8],
    names: same(
      'Gleich grosse Teile?',
      `Des parts égales${NNBSP}?`,
      'Parti uguali?',
      'Equal parts?',
      'Parts egualas?',
    ),
  },
]

/** Cuts into unequal pieces that can be re-cut into equal ones (halves and quarters, thirds and sixths). */
const CUTS: readonly (readonly number[])[] = [
  [2, 1, 1],
  [1, 2, 1],
  [1, 1, 2],
  [2, 1, 1, 2],
  [1, 1, 2, 2],
  [2, 2, 1, 1],
  [4, 2, 1, 1],
  [1, 1, 2, 4],
  [3, 1, 1, 1],
  [1, 1, 1, 3],
]

interface Cut {
  readonly pieces: readonly number[]
  readonly shaded: readonly number[]
}

/** Every cut with one or two shaded pieces (never all of them). */
const UNEQUAL: readonly Cut[] = CUTS.flatMap((pieces) => {
  const out: Cut[] = []
  for (let i = 0; i < pieces.length; i++) {
    out.push({ pieces, shaded: [i] })
    for (let j = i + 1; j < pieces.length; j++)
      if (pieces.length > 2) out.push({ pieces, shaded: [i, j] })
  }
  return out
})

const cutValue = (c: Cut) => rat(total(c.shaded.map((i) => c.pieces[i]!)), total(c.pieces))
/** What counting pieces gives: shaded pieces over pieces drawn. */
const cutCount = (c: Cut) => rat(c.shaded.length, c.pieces.length)
/** Cuts where counting pieces gives a different value: these items tell the two apart. */
const MISLEADING = UNEQUAL.filter((c) => !R.eq(cutValue(c), cutCount(c)))

const isEqualParts = (d: PartsData) => d.pieces.every((p) => p === 1)
const partsValue = (d: PartsData) => cutValue(d)
const claimHolds = (d: PartsData) =>
  d.claim !== null && R.eq(partsValue(d), rat(d.claim.n, d.claim.d))

function partsScene(d: PartsData, conceal: boolean): Scene {
  const hide = conceal ? { conceal: true } : {}
  if (d.shape === 'bar') {
    return {
      type: 'fraction-bars',
      bars: [{ parts: d.pieces.length, shaded: d.shaded.length }],
      ...hide,
    }
  }
  return {
    type: 'fraction-shape',
    shape: d.shape,
    parts: d.pieces.length,
    shaded: [...d.shaded],
    ...(isEqualParts(d) ? {} : { sizes: [...d.pieces] }),
    ...hide,
  }
}

/** The shape re-cut into equal pieces of the smallest size. */
function recut(d: PartsData): FractionShapeScene {
  const shaded: number[] = []
  let k = 0
  d.pieces.forEach((size, i) => {
    for (let j = 0; j < size; j++, k++) if (d.shaded.includes(i)) shaded.push(k)
  })
  const shape = d.shape === 'bar' ? 'rect' : d.shape
  return { type: 'fraction-shape', shape, parts: k, shaded, sizes: range(k).map(() => 1) }
}

const ones = (b: number) => range(b).map(() => 1)

function equalPartsItem(rng: Rng, stage: PartsStage, dens: readonly number[]): PartsData {
  const b = rng.pick(dens)
  if (stage === 'unit') {
    const shapes: PartsShape[] =
      b === 4 ? ['bar', 'circle', 'rect', 'square'] : ['bar', 'circle', 'rect']
    const shape = rng.pick(shapes)
    return {
      form: 'name',
      shape,
      pieces: ones(b),
      shaded: [shape === 'bar' ? 0 : rng.int(0, b - 1)],
      claim: null,
    }
  }
  if (stage === 'piece') {
    const shape = rng.pick<PartsShape>(['bar', 'circle', 'rect'])
    const a = rng.int(2, b - 1)
    const start = shape === 'circle' ? rng.int(0, b - 1) : 0
    const shaded = range(a)
      .map((i) => (start + i) % b)
      .sort(byValue)
    return { form: 'name', shape, pieces: ones(b), shaded, claim: null }
  }
  const shapes: PartsShape[] = b === 4 ? ['circle', 'rect', 'square'] : ['circle', 'rect']
  const shape = rng.pick(shapes)
  const a = rng.chance(0.1) ? b : rng.int(1, b - 1)
  return {
    form: 'name',
    shape,
    pieces: ones(b),
    shaded: rng.sample(range(b), a).sort(byValue),
    claim: null,
  }
}

function unequalItem(rng: Rng, dens: readonly number[]): PartsData {
  const shape = rng.pick<PartsShape>(['circle', 'rect'])
  const kind = rng.weighted<'name' | 'cut-no' | 'cut-yes' | 'equal-yes' | 'equal-no'>([
    ['name', 2],
    ['cut-no', 1],
    ['cut-yes', 1],
    ['equal-yes', 1],
    ['equal-no', 1],
  ])
  if (kind === 'name' || kind === 'cut-no') {
    const c = rng.pick(MISLEADING)
    const claim = kind === 'name' ? null : { n: c.shaded.length, d: c.pieces.length }
    return {
      form: kind === 'name' ? 'name' : 'yesno',
      shape,
      pieces: c.pieces,
      shaded: c.shaded,
      claim,
    }
  }
  if (kind === 'cut-yes') {
    const c = rng.pick(UNEQUAL)
    const v = cutValue(c)
    return { form: 'yesno', shape, pieces: c.pieces, shaded: c.shaded, claim: { n: v.n, d: v.d } }
  }
  // Equal parts: the claim is right, or it compares shaded with unshaded parts.
  const b = rng.pick(dens)
  const a = kind === 'equal-yes' ? rng.int(1, b - 1) : rng.int(1, Math.floor((b - 1) / 2))
  const equalShape = rng.pick<PartsShape>(['bar', 'circle', 'rect'])
  const shaded = equalShape === 'bar' ? range(a) : rng.sample(range(b), a).sort(byValue)
  const claim = kind === 'equal-yes' ? { n: a, d: b } : { n: a, d: b - a }
  return { form: 'yesno', shape: equalShape, pieces: ones(b), shaded, claim }
}

export const partsGenerator = defineGenerator({
  id: 'frac.parts.basic',
  skill: 'frac.parts',
  levels: PARTS_LEVELS,
  generate(level, rng): PartsData {
    return level.stage === 'unequal'
      ? unequalItem(rng, level.dens)
      : equalPartsItem(rng, level.stage, level.dens)
  },
  check(d, level) {
    const problems: string[] = []
    const b = d.pieces.length
    const a = d.shaded.length
    if (a === 0 || new Set(d.shaded).size !== a || d.shaded.some((i) => i < 0 || i >= b))
      problems.push('shaded pieces must be distinct pieces of the shape')
    if (d.shape === 'bar' && (!isEqualParts(d) || d.shaded.some((i, k) => i !== k)))
      problems.push('a bar is shaded from the left')
    if ((d.form === 'yesno') !== (d.claim !== null))
      problems.push('a claim belongs to yes/no items')
    if (level.stage === 'unequal') {
      if (d.form === 'name' && isEqualParts(d)) problems.push('level 4 names unequal pieces')
      if (!isEqualParts(d) && a >= b) problems.push('not every piece may be shaded')
      if (d.form === 'yesno' && isEqualParts(d) && !claimHolds(d) && d.claim!.d !== b - a)
        problems.push('a wrong claim compares shaded with unshaded parts')
      return problems
    }
    if (d.form !== 'name' || !isEqualParts(d)) problems.push('equal parts only before level 4')
    if (!level.dens.includes(b)) problems.push('denominator not in the level')
    if (level.stage === 'unit' && a !== 1) problems.push('one part only')
    if (level.stage === 'piece' && (a < 2 || a >= b)) problems.push('2 to b − 1 parts')
    return problems
  },
  answer(d) {
    if (d.form === 'yesno') return { kind: 'choice', count: 2, correct: claimHolds(d) ? 0 : 1 }
    return { kind: 'fraction', value: partsValue(d), mixed: 'forbid' }
  },
  bugs(d) {
    const b = d.pieces.length
    const a = d.shaded.length
    if (d.form === 'yesno') {
      if (claimHolds(d)) return []
      const tag = isEqualParts(d) ? 'frac.parts.part-to-part' : 'frac.parts.unequal-parts'
      return [{ tag, answer: { kind: 'choice', index: 0 } }]
    }
    const correct: AnswerValue = { kind: 'fraction', value: partsValue(d) }
    if (!isEqualParts(d))
      return distinctBugs(correct, [
        { tag: 'frac.parts.unequal-parts', answer: fractionValue(a, b) },
      ])
    return distinctBugs(correct, [
      a < b ? { tag: 'frac.parts.part-to-part', answer: fractionValue(a, b - a) } : undefined,
      { tag: 'frac.parts.swapped', answer: fractionValue(b, a) },
    ])
  },
  render(d, t) {
    const scenes = [partsScene(d, true)]
    if (d.form === 'yesno') {
      return {
        ...t.say('frac.parts.prompt.yesno', { claim: fracExpr(d.claim!.n, d.claim!.d) }),
        scenes,
        input: {
          kind: 'choice',
          options: [t.msg('frac.parts.option.yes'), t.msg('frac.parts.option.no')],
        },
      }
    }
    return { ...t.say('frac.parts.prompt.name'), scenes, input: { kind: 'fraction' } }
  },
  explain(d, t) {
    const steps: Step[] = []
    let a = d.shaded.length
    let b = d.pieces.length
    if (isEqualParts(d)) {
      steps.push({ ...t.say('frac.parts.step.equal', { b }), scene: partsScene(d, false) })
    } else {
      const again = recut(d)
      steps.push({ ...t.say('frac.parts.step.unequal'), scene: partsScene(d, false) })
      a = again.shaded.length
      b = again.parts
      steps.push({ ...t.say('frac.parts.step.recut', { b }), scene: again })
    }
    steps.push(t.say('frac.parts.step.count', { a }))
    const f = fracExpr(a, b)
    const value = rat(a, b)
    steps.push(
      a === b
        ? t.say('frac.parts.step.whole', { eq: E.eq(f, E.num(1)) })
        : t.say('frac.parts.step.result', { f }),
    )
    if (d.form === 'name') {
      if (a !== b && value.d !== b)
        steps.push(t.say('frac.parts.step.same', { f, g: fracExpr(value.n, value.d) }))
      return steps
    }
    const claim = fracExpr(d.claim!.n, d.claim!.d)
    if (!claimHolds(d)) steps.push(t.say('frac.parts.step.no', { f, claim }))
    else if (d.claim!.n === a && d.claim!.d === b) steps.push(t.say('frac.parts.step.yes'))
    else steps.push(t.say('frac.parts.step.yes-same', { f, claim }))
    return steps
  },
  hints(d, t) {
    if (!isEqualParts(d)) return [t.say('frac.parts.hint.equal'), t.say('frac.parts.hint.recut')]
    if (d.form === 'yesno')
      return [
        t.say('frac.parts.hint.count'),
        t.say('frac.parts.hint.compare', { claim: fracExpr(d.claim!.n, d.claim!.d) }),
      ]
    return [t.say('frac.parts.hint.count'), t.say('frac.parts.hint.shaded', { b: d.pieces.length })]
  },
  feedback(tag, d, t) {
    if (tag === 'frac.parts.part-to-part')
      return t.say('frac.parts.feedback.part-to-part', { b: d.pieces.length })
    if (tag === 'frac.parts.swapped') return t.say('frac.parts.feedback.swapped')
    if (tag === 'frac.parts.unequal-parts') return t.say('frac.parts.feedback.unequal-parts')
    return undefined
  },
})

// A fraction of an amount -----------------------------------------------------------------

export type OfKind = 'bare' | 'convert' | 'pocket' | 'class' | 'hike' | 'cake' | 'marbles' | 'whole'

/**
 * a/b of an amount. `whole` is the whole in the asked unit (60 for "3/4 h in
 * minutes"); `kind` 'whole' gives the part and asks for the whole (extended).
 * `unit`: 'none' or 'chf' for bare items and the whole, the conversion for
 * 'convert' ('h', 'km', 'm', 'l-dl', 'l-ml', 'kg'), the story's unit otherwise.
 */
export interface OfQuantityData {
  readonly kind: OfKind
  readonly unit: string
  readonly a: number
  readonly b: number
  readonly whole: number
  readonly person: Person | null
}

type OfStage = 'unit' | 'amount' | 'convert' | 'story' | 'whole'

interface OfLevel extends LevelDef {
  readonly stage: OfStage
}

const OF_LEVELS: readonly OfLevel[] = [
  {
    b: -1,
    stage: 'unit',
    names: same(
      'Stammbruch einer Zahl',
      'Fraction unitaire d’un nombre',
      'Frazione unitaria di un numero',
      'Unit fraction of a number',
      'Fracziun unitara d’in dumber',
    ),
  },
  {
    b: -0.4,
    stage: 'amount',
    names: same(
      'Bruchteil einer Zahl oder eines Betrags',
      'Fraction d’un nombre ou d’un montant',
      'Frazione di un numero o di un importo',
      'Fraction of a number or an amount',
      'Fracziun d’in dumber u d’ina summa',
    ),
  },
  {
    b: 0.3,
    stage: 'convert',
    names: same(
      'Mit Masseinheiten: 3/4 h in Minuten',
      'Avec des unités : 3/4 h en minutes',
      'Con le unità di misura: 3/4 h in minuti',
      'With units: 3/4 h in minutes',
      'Cun unitads da mesira: 3/4 h en minutas',
    ),
  },
  {
    b: 0.9,
    stage: 'story',
    names: same('Textaufgaben', 'Problèmes', 'Problemi', 'Word problems', 'Problems cun text'),
  },
  {
    b: 1.5,
    stage: 'whole',
    extended: true,
    names: same(
      'Vom Teil zum Ganzen',
      'De la partie au tout',
      'Dalla parte all’intero',
      'From the part to the whole',
      'Da la part a l’entir',
    ),
  },
]

const CONVERSIONS: Readonly<
  Record<
    string,
    {
      readonly whole: number
      readonly from: string
      readonly to: string
      readonly dens: readonly number[]
    }
  >
> = {
  h: { whole: 60, from: 'h', to: 'min', dens: [2, 3, 4, 5, 6, 10] },
  km: { whole: 1000, from: 'km', to: 'm', dens: [2, 4, 5, 8, 10] },
  m: { whole: 100, from: 'm', to: 'cm', dens: [2, 4, 5, 10] },
  'l-dl': { whole: 10, from: 'l', to: 'dl', dens: [2, 5] },
  'l-ml': { whole: 1000, from: 'l', to: 'ml', dens: [2, 4, 5, 8, 10] },
  kg: { whole: 1000, from: 'kg', to: 'g', dens: [2, 4, 5, 8, 10] },
}

const STORIES: Readonly<
  Record<string, { readonly unit: string; readonly wholes: readonly number[] }>
> = {
  pocket: { unit: 'chf', wholes: [12, 20, 24, 30, 40, 60] },
  class: { unit: 'children', wholes: [20, 24] },
  hike: { unit: 'km', wholes: [6, 8, 9, 10, 12, 15] },
  cake: { unit: 'pieces', wholes: [8, 12, 16, 24] },
  marbles: { unit: 'marbles', wholes: [12, 18, 20, 24, 30, 36, 40] },
}

const OF_DENS = [2, 3, 4, 5, 6, 8, 10]

/** SI symbols after the answer box; money and counts come from the messages. */
const SYMBOL: Readonly<Record<string, string>> = {
  min: 'min',
  m: 'm',
  cm: 'cm',
  dl: 'dl',
  ml: 'ml',
  g: 'g',
  km: 'km',
}

/** The asked unit of the answer (what the part is measured in). */
function answerUnit(d: OfQuantityData): string {
  if (d.kind === 'convert') return CONVERSIONS[d.unit]!.to
  return STORIES[d.kind]?.unit ?? d.unit
}

const shareOf = (d: OfQuantityData) => d.whole / d.b
const partOf = (d: OfQuantityData) => shareOf(d) * d.a

/** An amount with its unit, e.g. "20 Franken", "45 min". */
const amount = (t: Toolkit, v: number, u: string): Said => t.say('frac.of-quantity.q', { u, v })

/** A numerator for a/b: proper, without a common divisor with b. */
function numeratorFor(rng: Rng, b: number, atLeastTwo: boolean): number {
  const options = coprime(b).filter((a) => !atLeastTwo || a >= 2)
  return rng.pick(options.length > 0 ? options : coprime(b))
}

function ofItem(rng: Rng, stage: OfStage): OfQuantityData {
  if (stage === 'unit' || stage === 'amount' || stage === 'whole') {
    const b = rng.pick(stage === 'unit' ? OF_DENS : OF_DENS.filter((x) => x > 2))
    const share =
      stage === 'amount' && [2, 4, 5, 10].includes(b) && rng.chance(0.2) ? 100 / b : rng.int(2, 10)
    const a = stage === 'unit' ? 1 : numeratorFor(rng, b, true)
    const unit = rng.chance(0.5) ? 'chf' : 'none'
    return {
      kind: stage === 'whole' ? 'whole' : 'bare',
      unit,
      a,
      b,
      whole: b * share,
      person: null,
    }
  }
  if (stage === 'convert') {
    const unit = rng.pick(Object.keys(CONVERSIONS))
    const c = CONVERSIONS[unit]!
    const b = rng.pick(c.dens)
    return {
      kind: 'convert',
      unit,
      a: numeratorFor(rng, b, false),
      b,
      whole: c.whole,
      person: null,
    }
  }
  const kind = rng.pick(Object.keys(STORIES)) as OfKind
  const story = STORIES[kind]!
  const whole = rng.pick(story.wholes)
  const b = rng.pick(OF_DENS.filter((x) => whole % x === 0 && whole / x >= 2))
  return {
    kind,
    unit: story.unit,
    a: numeratorFor(rng, b, true),
    b,
    whole,
    person: pickPerson(rng),
  }
}

const STAGE_OF_KIND: Readonly<Record<OfKind, OfStage>> = {
  bare: 'amount',
  convert: 'convert',
  pocket: 'story',
  class: 'story',
  hike: 'story',
  cake: 'story',
  marbles: 'story',
  whole: 'whole',
}

/** The bar of the Streckenmodell: b parts, a shaded, the whole as label. */
function amountBar(t: Toolkit, d: OfQuantityData, label: string): FractionBarsScene {
  return { type: 'fraction-bars', bars: [{ parts: d.b, shaded: d.a, label }] }
}

const wholeLabel = (t: Toolkit, d: OfQuantityData) =>
  t.msg('frac.of-quantity.label', { u: d.unit === 'chf' ? 'chf' : 'none', v: d.whole })

export const ofQuantityGenerator = defineGenerator({
  id: 'frac.of-quantity.basic',
  skill: 'frac.of-quantity',
  levels: OF_LEVELS,
  generate: (level, rng): OfQuantityData => ofItem(rng, level.stage),
  check(d, level) {
    const problems: string[] = []
    const stage = d.kind === 'bare' && d.a === 1 ? 'unit' : STAGE_OF_KIND[d.kind]
    if (stage !== level.stage)
      problems.push(`a ${d.kind} item with a = ${d.a} is not stage ${level.stage}`)
    if (d.whole % d.b !== 0 || d.whole / d.b < 2) problems.push('the whole must be a multiple of b')
    if (d.a < 1 || d.a >= d.b || gcd(d.a, d.b) !== 1)
      problems.push('a/b must be proper and reduced')
    if (d.kind === 'convert') {
      const c = CONVERSIONS[d.unit]
      if (!c || c.whole !== d.whole || !c.dens.includes(d.b)) problems.push('unknown conversion')
    }
    const story = STORIES[d.kind]
    if (story && !story.wholes.includes(d.whole)) problems.push('whole not in the story')
    if ((story !== undefined) !== (d.person !== null)) problems.push('stories have a person')
    return problems
  },
  answer: (d) => ({ kind: 'number', value: rat(d.kind === 'whole' ? d.whole : partOf(d)) }),
  bugs(d) {
    const share = shareOf(d)
    if (d.kind === 'whole') {
      return distinctBugs(numberValue(d.whole), [
        d.a >= 2 ? { tag: 'frac.of-quantity.divide-only', answer: numberValue(share) } : undefined,
      ])
    }
    const hour = d.kind === 'convert' && d.unit === 'h' && (100 * d.a) % d.b === 0
    return distinctBugs(numberValue(partOf(d)), [
      d.a >= 2 ? { tag: 'frac.of-quantity.divide-only', answer: numberValue(share) } : undefined,
      d.a >= 2 && d.whole % d.a === 0
        ? { tag: 'frac.of-quantity.roles-swapped', answer: numberValue((d.whole / d.a) * d.b) }
        : undefined,
      hour
        ? { tag: 'frac.of-quantity.hour-as-100', answer: numberValue((100 * d.a) / d.b) }
        : undefined,
    ])
  },
  render(d, t) {
    const f = fracExpr(d.a, d.b)
    const u = answerUnit(d)
    const after =
      u === 'chf'
        ? { after: t.msg('frac.of-quantity.after-chf') }
        : SYMBOL[u]
          ? { after: SYMBOL[u] }
          : {}
    if (d.kind === 'convert') {
      const c = CONVERSIONS[d.unit]!
      return {
        ...t.say('frac.of-quantity.prompt.convert', {
          qf: t.say('frac.of-quantity.qf', { u: c.from, f }),
          to: c.to,
        }),
        input: { kind: 'number', ...after },
      }
    }
    if (d.kind === 'whole') {
      return {
        ...t.say(
          d.unit === 'chf'
            ? 'frac.of-quantity.prompt.whole-chf'
            : 'frac.of-quantity.prompt.whole-none',
          {
            f,
            part: amount(t, partOf(d), d.unit),
          },
        ),
        scenes: [amountBar(t, d, '?')],
        input: { kind: 'number', ...after },
      }
    }
    if (d.kind === 'bare') {
      return {
        ...t.say('frac.of-quantity.prompt.bare', { f, whole: amount(t, d.whole, d.unit) }),
        scenes: [amountBar(t, d, wholeLabel(t, d))],
        input: { kind: 'number', ...after },
      }
    }
    return {
      ...t.say(`frac.of-quantity.prompt.${d.kind}`, {
        name: d.person!.name,
        gender: d.person!.gender,
        f,
        whole: amount(t, d.whole, d.unit),
      }),
      input: { kind: 'number', ...after },
    }
  },
  explain(d, t) {
    const f = fracExpr(d.a, d.b)
    const share = shareOf(d)
    const part = partOf(d)
    const u = answerUnit(d)
    const steps: Step[] = []
    if (d.kind === 'whole') {
      steps.push(
        {
          ...factStep(
            t.say('frac.of-quantity.step.part-share', {
              f,
              a: d.a,
              eq: E.eq(E.divide(E.num(part), E.num(d.a)), E.num(share)),
            }),
            'num.div.facts',
            { a: share, b: d.a, missing: 'a' },
          ),
          scene: amountBar(t, d, '?'),
        },
        factStep(
          t.say('frac.of-quantity.step.whole-times', {
            b: d.b,
            eq: E.eq(E.mul(E.num(d.b), E.num(share)), E.num(d.whole)),
          }),
          'num.mul.facts',
          { a: d.b, b: share, missing: 'none' },
        ),
        t.say('frac.of-quantity.step.whole-result', { whole: amount(t, d.whole, d.unit) }),
      )
      return steps
    }
    const whole = amount(t, d.whole, u)
    if (d.kind === 'convert') {
      const c = CONVERSIONS[d.unit]!
      steps.push(t.say('frac.of-quantity.step.unit', { one: amount(t, 1, c.from), whole }))
    }
    const shareStep = factStep(
      t.say('frac.of-quantity.step.share', {
        whole,
        b: d.b,
        u: fracExpr(1, d.b),
        eq: E.eq(E.divide(E.num(d.whole), E.num(d.b)), E.num(share)),
      }),
      'num.div.facts',
      { a: share, b: d.b, missing: 'a' },
    )
    const label =
      d.kind === 'convert' ? t.msg('frac.of-quantity.q', { u, v: d.whole }) : wholeLabel(t, d)
    steps.push(
      d.kind === 'bare' || d.kind === 'convert'
        ? { ...shareStep, scene: amountBar(t, d, label) }
        : shareStep,
    )
    if (d.a >= 2) {
      steps.push(
        factStep(
          t.say('frac.of-quantity.step.times', {
            f,
            a: d.a,
            eq: E.eq(E.mul(E.num(d.a), E.num(share)), E.num(part)),
          }),
          'num.mul.facts',
          { a: d.a, b: share, missing: 'none' },
        ),
      )
    }
    if (d.kind === 'convert') {
      const c = CONVERSIONS[d.unit]!
      steps.push(
        t.say('frac.of-quantity.step.convert', {
          lhs: t.say('frac.of-quantity.qf', { u: c.from, f }),
          rhs: amount(t, part, u),
        }),
      )
      return steps
    }
    steps.push(t.say('frac.of-quantity.step.result', { f, whole, part: amount(t, part, u) }))
    if (d.a >= 2)
      steps.push(t.say('frac.of-quantity.step.check', { whole, part: amount(t, part, u) }))
    return steps
  },
  hints(d, t) {
    const u = answerUnit(d)
    if (d.kind === 'whole')
      return [
        t.say('frac.of-quantity.hint.part-share', { f: fracExpr(d.a, d.b), a: d.a }),
        t.say('frac.of-quantity.hint.whole', { b: d.b }),
      ]
    const whole = amount(t, d.whole, u)
    const hints: Said[] = []
    if (d.kind === 'convert') {
      const c = CONVERSIONS[d.unit]!
      hints.push(t.say('frac.of-quantity.hint.unit', { one: amount(t, 1, c.from), whole }))
    }
    hints.push(t.say('frac.of-quantity.hint.share', { whole, b: d.b }))
    hints.push(
      d.a >= 2
        ? t.say('frac.of-quantity.hint.times', { share: amount(t, shareOf(d), u), a: d.a })
        : t.say('frac.of-quantity.hint.which', { expr: E.divide(E.num(d.whole), E.num(d.b)) }),
    )
    return hints
  },
  feedback(tag, d, t) {
    const u = fracExpr(1, d.b)
    if (tag === 'frac.of-quantity.divide-only')
      return d.kind === 'whole'
        ? t.say('frac.of-quantity.feedback.divide-only-whole', { u, b: d.b })
        : t.say('frac.of-quantity.feedback.divide-only', { u, a: d.a })
    if (tag === 'frac.of-quantity.roles-swapped')
      return t.say('frac.of-quantity.feedback.roles-swapped', {
        f: fracExpr(d.a, d.b),
        whole: amount(t, d.whole, answerUnit(d)),
      })
    if (tag === 'frac.of-quantity.hour-as-100')
      return t.say('frac.of-quantity.feedback.hour-as-100')
    return undefined
  },
})

// Fractions on the number line ------------------------------------------------------------

/**
 * A point a/b on a line from 0 to L. 'read' asks for the fraction at the
 * point; 'choose' names a/b and asks which of the points A, B, C it is
 * (`points`: positions in steps of 1/b, left to right).
 */
export interface NumberLineData {
  readonly form: 'read' | 'choose'
  readonly a: number
  readonly b: number
  readonly L: number
  readonly points: readonly number[]
}

interface LineLevel extends LevelDef {
  readonly form: 'read' | 'choose'
  readonly dens: readonly number[]
  readonly lengths: readonly number[]
}

const LINE_LEVELS: readonly LineLevel[] = [
  {
    b: -1,
    form: 'read',
    dens: [2, 4, 5, 10],
    lengths: [1],
    names: same(
      'Halbe, Viertel, Fünftel, Zehntel zwischen 0 und 1',
      'Demis, quarts, cinquièmes, dixièmes entre 0 et 1',
      'Mezzi, quarti, quinti, decimi tra 0 e 1',
      'Halves, quarters, fifths, tenths between 0 and 1',
      'Mezs, quarts, tschintgavels, diesavels tranter 0 ed 1',
    ),
  },
  {
    b: -0.3,
    form: 'read',
    dens: [3, 6, 8],
    lengths: [1],
    names: same(
      'Drittel, Sechstel, Achtel',
      'Tiers, sixièmes, huitièmes',
      'Terzi, sesti, ottavi',
      'Thirds, sixths, eighths',
      'Terzs, sisavels, otgavels',
    ),
  },
  {
    b: 0.5,
    form: 'read',
    dens: [2, 3, 4, 5, 6],
    lengths: [2, 3],
    names: same('Über 1 hinaus', 'Au-delà de 1', 'Oltre 1', 'Beyond 1', 'Sur 1 ora'),
  },
  {
    b: 1.2,
    form: 'choose',
    dens: [3, 4, 5, 6, 8],
    lengths: [2, 3],
    extended: true,
    names: same(
      'Den richtigen Punkt finden',
      'Trouver le bon point',
      'Trovare il punto giusto',
      'Finding the right point',
      'Chattar il dretg punct',
    ),
  },
]

const LETTERS = ['A', 'B', 'C'] as const

/** Where a mistake puts a/b, in steps of 1/b, with its tag. */
function misplaced(a: number, b: number, L: number): { at: number; tag: string | null }[] {
  const out: { at: number; tag: string | null }[] = []
  if (a < b && L >= 2) out.push({ at: a * L, tag: 'frac.number-line.whole-line-as-unit' })
  if (a > b) out.push({ at: a % b, tag: 'frac.number-line.whole-ignored' })
  out.push({ at: a - 1, tag: 'frac.number-line.count-ticks' })
  // Other points near a/b, nearest first, for when the mistakes fall on whole numbers.
  for (let k = 1; k <= L * b; k++) out.push({ at: a + k, tag: null }, { at: a - k, tag: null })
  return out
}

/** Two wrong points: inside the line, not on a whole number, different from a/b and each other. */
function distractors(a: number, b: number, L: number): number[] {
  const chosen: number[] = []
  for (const { at } of misplaced(a, b, L)) {
    if (chosen.length === 2) break
    if (at <= 0 || at >= L * b || at % b === 0 || at === a || chosen.includes(at)) continue
    chosen.push(at)
  }
  return chosen
}

function lineScene(
  d: NumberLineData,
  labelled: boolean,
  marks: NumberLineScene['marks'],
): NumberLineScene {
  return {
    type: 'number-line',
    min: 0,
    max: d.L,
    tick: 1,
    labelEvery: labelled && d.L * d.b <= 12 ? 1 : d.b,
    fractions: { den: d.b },
    marks,
  }
}

export const numberLineGenerator = defineGenerator({
  id: 'frac.number-line.basic',
  skill: 'frac.number-line',
  levels: LINE_LEVELS,
  generate(level, rng): NumberLineData {
    const b = rng.pick(level.dens)
    const L = rng.pick(level.lengths)
    const inner = range(L * b).filter((k) => k > 0 && k % b !== 0)
    // On longer lines most points lie above 1, some below (the whole is still 0 to 1).
    const above = inner.filter((k) => k > b)
    const a =
      L > 1 && above.length > 0 && rng.chance(0.7)
        ? rng.pick(above)
        : rng.pick(inner.filter((k) => L === 1 || k < b))
    if (level.form === 'read') return { form: 'read', a, b, L, points: [] }
    return { form: 'choose', a, b, L, points: [a, ...distractors(a, b, L)].sort(byValue) }
  },
  check(d, level) {
    const problems: string[] = []
    if (d.form !== level.form || !level.dens.includes(d.b) || !level.lengths.includes(d.L))
      problems.push('does not fit the level')
    if (d.a <= 0 || d.a >= d.L * d.b || d.a % d.b === 0)
      problems.push('the point must lie between whole numbers')
    if (d.form === 'choose') {
      if (d.points.length !== 3 || new Set(d.points).size !== 3 || !d.points.includes(d.a))
        problems.push('three different points, one of them a/b')
      if (d.points.some((p) => p <= 0 || p >= d.L * d.b || p % d.b === 0))
        problems.push('points between whole numbers')
    }
    return problems
  },
  answer(d) {
    if (d.form === 'choose') return { kind: 'choice', count: 3, correct: d.points.indexOf(d.a) }
    return { kind: 'fraction', value: rat(d.a, d.b), mixed: 'allow' }
  },
  bugs(d) {
    const { a, b, L } = d
    if (d.form === 'choose') {
      // Each wrong point once, with the first mistake that puts a/b there.
      const seen = new Set<number>()
      const bugs: { tag: string; answer: AnswerValue }[] = []
      for (const { at, tag } of misplaced(a, b, L)) {
        const index = d.points.indexOf(at)
        if (!tag || index < 0 || at === a || seen.has(index)) continue
        seen.add(index)
        bugs.push({ tag, answer: { kind: 'choice', index } })
      }
      return bugs
    }
    return distinctBugs(fractionValue(a, b), [
      { tag: 'frac.number-line.count-ticks', answer: fractionValue(a, b + 1) },
      a < b - 1
        ? { tag: 'frac.number-line.count-ticks', answer: fractionValue(a, b - 1) }
        : undefined,
      L >= 2
        ? { tag: 'frac.number-line.whole-line-as-unit', answer: fractionValue(a, b * L) }
        : undefined,
      a > b
        ? { tag: 'frac.number-line.whole-ignored', answer: fractionValue(a % b, b) }
        : undefined,
    ])
  },
  render(d, t) {
    if (d.form === 'choose') {
      return {
        ...t.say('frac.number-line.prompt.choose', { f: fracExpr(d.a, d.b) }),
        scenes: [
          lineScene(
            d,
            false,
            d.points.map((p, i) => ({ at: p / d.b, label: LETTERS[i]! })),
          ),
        ],
        input: { kind: 'choice', options: [...LETTERS] },
      }
    }
    return {
      ...t.say('frac.number-line.prompt.read'),
      scenes: [lineScene(d, false, [{ at: d.a / d.b, label: '?' }])],
      input: { kind: 'fraction' },
    }
  },
  explain(d, t) {
    const { a, b } = d
    const f = fracExpr(a, b)
    const jumps = range(a).map((k) => ({ from: k / b, to: (k + 1) / b }))
    const steps: Step[] = [
      {
        ...t.say('frac.number-line.step.steps', { b, u: fracExpr(1, b) }),
        scene: lineScene(d, true, []),
      },
    ]
    if (a > b)
      steps.push(t.say('frac.number-line.step.past-one', { b, eq: E.eq(fracExpr(b, b), E.num(1)) }))
    const marked = lineScene(d, true, [{ at: a / b, tone: 'a' }])
    if (d.form === 'choose') {
      steps.push(
        { ...t.say('frac.number-line.step.count-to', { a, f }), scene: { ...marked, jumps } },
        t.say('frac.number-line.step.chosen', { p: LETTERS[d.points.indexOf(a)]!, f }),
      )
      return steps
    }
    steps.push({ ...t.say('frac.number-line.step.point', { a, f }), scene: { ...marked, jumps } })
    const value = rat(a, b)
    if (value.d !== b)
      steps.push(t.say('frac.number-line.step.same', { f, g: fracExpr(value.n, value.d) }))
    return steps
  },
  hints(d, t) {
    return [
      t.say('frac.number-line.hint.spaces'),
      d.form === 'choose'
        ? t.say('frac.number-line.hint.count', { b: d.b, a: d.a })
        : t.say('frac.number-line.hint.step', { u: fracExpr(1, d.b) }),
    ]
  },
  feedback(tag, d, t) {
    if (tag === 'frac.number-line.count-ticks')
      return t.say('frac.number-line.feedback.count-ticks', { b: d.b })
    if (tag === 'frac.number-line.whole-line-as-unit')
      return t.say('frac.number-line.feedback.whole-line', { b: d.b })
    if (tag === 'frac.number-line.whole-ignored')
      return t.say('frac.number-line.feedback.whole-ignored', { b: d.b })
    return undefined
  },
})

// Mixed numbers and improper fractions ----------------------------------------------------

export type MixedForm = 'to-mixed' | 'to-improper' | 'to-whole' | 'check'

/**
 * The improper fraction n/b and its mixed number. 'to-mixed' and 'to-whole'
 * start from n/b, 'to-improper' from the mixed number; 'check' shows a
 * person's n/b = 1 (n − b)/b and asks what is true about it.
 */
export interface MixedData {
  readonly form: MixedForm
  readonly n: number
  readonly b: number
  readonly picture: boolean
  readonly person: Person | null
}

interface MixedLevel extends LevelDef {
  readonly forms: readonly MixedForm[]
  readonly dens: readonly number[]
  readonly picture: boolean
  readonly maxWholes: number
}

const MIXED_LEVELS: readonly MixedLevel[] = [
  {
    b: -1,
    forms: ['to-mixed'],
    dens: [2, 3, 4, 5, 6, 8],
    picture: true,
    maxWholes: 2,
    names: same(
      'In gemischte Zahlen, mit Bild',
      'En nombres mixtes, avec une image',
      'In numeri misti, con un’immagine',
      'To mixed numbers, with a picture',
      'En dumbers maschadads, cun in maletg',
    ),
  },
  {
    b: -0.3,
    forms: ['to-mixed'],
    dens: [2, 3, 4, 5, 6, 7, 8, 9, 10],
    picture: false,
    maxWholes: 9,
    names: same(
      'In gemischte Zahlen, ohne Bild',
      'En nombres mixtes, sans image',
      'In numeri misti, senza immagine',
      'To mixed numbers, without a picture',
      'En dumbers maschadads, senza maletg',
    ),
  },
  {
    b: 0.3,
    forms: ['to-improper'],
    dens: [2, 3, 4, 5, 6, 7, 8, 9, 10],
    picture: false,
    maxWholes: 9,
    names: same(
      'In unechte Brüche',
      'En fractions impropres',
      'In frazioni improprie',
      'To improper fractions',
      'En fracziuns nunpropras',
    ),
  },
  {
    b: 0.9,
    forms: ['to-mixed', 'to-improper', 'to-whole', 'check'],
    dens: [2, 3, 4, 5, 6, 7, 8, 9, 10],
    picture: false,
    maxWholes: 9,
    names: same(
      'Beide Richtungen, auch ganze Zahlen',
      'Dans les deux sens, aussi des nombres entiers',
      'In entrambe le direzioni, anche numeri interi',
      'Both ways, whole numbers too',
      'En omaduas direcziuns, era dumbers entirs',
    ),
  },
]

const wholesOf = (d: MixedData) => Math.floor(d.n / d.b)
const restOf = (d: MixedData) => d.n % d.b

/** The options of a 'check' item, rotated by the data so the right one moves. */
function checkOptions(d: MixedData): readonly ('right' | 'not-done' | 'wrong')[] {
  const base = ['right', 'not-done', 'wrong'] as const
  const k = (d.n + d.b) % 3
  return [...base.slice(k), ...base.slice(0, k)]
}

/** n/b as bars of b parts: full bars for the wholes, then the rest. */
function wholeBars(n: number, b: number): FractionBarsScene {
  const bars: FractionBarsScene['bars'][number][] = []
  for (let left = n; left > 0; left -= b) bars.push({ parts: b, shaded: Math.min(left, b) })
  return { type: 'fraction-bars', bars }
}

/** n/b as circles of b pieces (a Wähe for each whole). */
function wholeCircles(n: number, b: number): FractionShapeScene[] {
  const out: FractionShapeScene[] = []
  for (let left = n; left > 0; left -= b)
    out.push({
      type: 'fraction-shape',
      shape: 'circle',
      parts: b,
      shaded: range(Math.min(left, b)),
      conceal: true,
    })
  return out
}

export const mixedGenerator = defineGenerator({
  id: 'frac.mixed.basic',
  skill: 'frac.mixed',
  levels: MIXED_LEVELS,
  generate(level, rng): MixedData {
    const form = rng.pick(level.forms)
    const b = rng.pick(level.dens)
    const minWholes = form === 'check' || form === 'to-whole' ? 2 : 1
    const q = rng.int(minWholes, form === 'check' ? Math.min(4, level.maxWholes) : level.maxWholes)
    const r = form === 'to-whole' ? 0 : rng.pick(coprime(b))
    return {
      form,
      n: q * b + r,
      b,
      picture: level.picture,
      person: form === 'check' ? pickPerson(rng) : null,
    }
  },
  check(d, level) {
    const problems: string[] = []
    const q = wholesOf(d)
    const r = restOf(d)
    if (!level.forms.includes(d.form) || !level.dens.includes(d.b) || d.picture !== level.picture)
      problems.push('does not fit the level')
    if (q < 1 || q > level.maxWholes) problems.push('number of wholes out of range')
    if (d.form === 'to-whole' ? r !== 0 : r === 0 || gcd(r, d.b) !== 1)
      problems.push('the rest must be reduced, or zero for whole numbers')
    if (d.form === 'check' && q < 2) problems.push('a check item needs two wholes or more')
    if ((d.form === 'check') !== (d.person !== null)) problems.push('a check item has a person')
    return problems
  },
  answer(d) {
    switch (d.form) {
      case 'to-mixed':
        return { kind: 'fraction', value: rat(d.n, d.b), mixed: 'require' }
      case 'to-improper':
        return { kind: 'fraction', value: rat(d.n, d.b), mixed: 'forbid' }
      case 'to-whole':
        return { kind: 'number', value: rat(wholesOf(d)) }
      case 'check':
        return { kind: 'choice', count: 3, correct: checkOptions(d).indexOf('not-done') }
    }
  },
  bugs(d) {
    const q = wholesOf(d)
    const r = restOf(d)
    if (d.form === 'check')
      return [
        {
          tag: 'frac.mixed.one-whole-only',
          answer: { kind: 'choice', index: checkOptions(d).indexOf('right') },
        },
      ]
    if (d.form !== 'to-improper') return []
    return distinctBugs(fractionValue(d.n, d.b), [
      { tag: 'frac.mixed.whole-added-to-num', answer: fractionValue(q + r, d.b) },
      { tag: 'frac.mixed.whole-times-num', answer: fractionValue(q * r, d.b) },
    ])
  },
  render(d, t) {
    const f = fracExpr(d.n, d.b)
    switch (d.form) {
      case 'to-mixed':
        return {
          ...t.say('frac.mixed.prompt.to-mixed', { f }),
          ...(d.picture ? { scenes: wholeCircles(d.n, d.b) } : {}),
          input: { kind: 'fraction', mixed: true },
        }
      case 'to-improper':
        return {
          ...t.say('frac.mixed.prompt.to-improper', {
            m: mathSaid(t, E.mixed(wholesOf(d), restOf(d), d.b)),
          }),
          input: { kind: 'fraction' },
        }
      case 'to-whole':
        return { ...t.say('frac.mixed.prompt.to-whole', { f }), input: { kind: 'number' } }
      case 'check': {
        const rest = fracExpr(d.n - d.b, d.b)
        return {
          ...t.say('frac.mixed.prompt.check', {
            name: d.person!.name,
            eq: E.eq(f, E.mixed(1, d.n - d.b, d.b)),
          }),
          input: {
            kind: 'choice',
            options: checkOptions(d).map((o) => t.msg(`frac.mixed.option.${o}`, { rest })),
          },
        }
      }
    }
  },
  explain(d, t) {
    const q = wholesOf(d)
    const r = restOf(d)
    const f = fracExpr(d.n, d.b)
    const one = t.say('frac.mixed.step.whole', { b: d.b, eq: E.eq(fracExpr(d.b, d.b), E.num(1)) })
    switch (d.form) {
      case 'to-mixed':
        return [
          { ...one, scene: wholeBars(d.n, d.b) },
          {
            ...t.say('frac.mixed.step.divide', {
              f,
              r,
              eq: E.eq(E.divide(E.num(d.n), E.num(d.b)), E.num(q)),
            }),
            uses: 'num.div1.remainder',
          },
          t.say('frac.mixed.step.to-mixed', {
            q,
            rest: fracExpr(r, d.b),
            eq: E.eq(f, E.mixed(q, r, d.b)),
          }),
        ]
      case 'to-improper':
        return [
          { ...one, scene: wholeBars(d.n, d.b) },
          factStep(
            t.say('frac.mixed.step.wholes-to-parts', {
              q,
              qb: q * d.b,
              eq: E.eq(E.mul(E.num(q), E.num(d.b)), E.num(q * d.b)),
            }),
            'num.mul.facts',
            { a: q, b: d.b, missing: 'none' },
          ),
          t.say('frac.mixed.step.add-rest', {
            rest: fracExpr(r, d.b),
            eq: E.eq(E.add(fracExpr(q * d.b, d.b), fracExpr(r, d.b)), f),
          }),
          t.say('common.result', { result: E.eq(E.mixed(q, r, d.b), f) }),
        ]
      case 'to-whole':
        return [
          { ...one, scene: wholeBars(d.n, d.b) },
          {
            ...t.say('frac.mixed.step.to-whole', {
              eq: E.eq(E.divide(E.num(d.n), E.num(d.b)), E.num(q)),
              result: E.eq(f, E.num(q)),
            }),
            uses: 'num.div.facts',
          },
        ]
      case 'check': {
        const rest = rat(d.n - d.b, d.b)
        return [
          {
            ...t.say('frac.mixed.step.still-more', {
              rest: fracExpr(d.n - d.b, d.b),
              eq: E.eq(fracExpr(d.n - d.b, d.b), E.mixedExpr(rest)),
            }),
            scene: wholeBars(d.n, d.b),
          },
          t.say('frac.mixed.step.done', {
            eq: E.eq(f, E.mixed(q, r, d.b)),
            name: d.person!.name,
          }),
          t.say('frac.mixed.step.answer', {
            option: t.say('frac.mixed.option.not-done', { rest: fracExpr(d.n - d.b, d.b) }),
          }),
        ]
      }
    }
  },
  hints(d, t) {
    const wholes = t.say('frac.mixed.hint.wholes', {
      b: d.b,
      eq: E.eq(fracExpr(d.b, d.b), E.num(1)),
    })
    switch (d.form) {
      case 'to-improper':
        return [
          t.say('frac.mixed.hint.parts', { b: d.b }),
          t.say('frac.mixed.hint.count', { q: wholesOf(d), rest: fracExpr(restOf(d), d.b) }),
        ]
      case 'check':
        return [t.say('frac.mixed.hint.check', { rest: fracExpr(d.n - d.b, d.b) }), wholes]
      case 'to-whole':
        return [
          wholes,
          t.say('frac.mixed.hint.divide-whole', { expr: E.divide(E.num(d.n), E.num(d.b)) }),
        ]
      default:
        return [wholes, t.say('frac.mixed.hint.divide', { expr: E.divide(E.num(d.n), E.num(d.b)) })]
    }
  },
  feedback(tag, d, t) {
    const q = wholesOf(d)
    const r = restOf(d)
    if (tag === 'frac.mixed.whole-added-to-num')
      return t.say('frac.mixed.feedback.whole-added-to-num', {
        q,
        b: d.b,
        eq: E.eq(E.num(q), fracExpr(q * d.b, d.b)),
      })
    if (tag === 'frac.mixed.whole-times-num')
      return t.say('frac.mixed.feedback.whole-times-num', {
        eq: E.eq(E.mixed(q, r, d.b), E.add(E.num(q), fracExpr(r, d.b))),
      })
    if (tag === 'frac.mixed.one-whole-only')
      return t.say('frac.mixed.feedback.one-whole-only', { rest: fracExpr(d.n - d.b, d.b) })
    return undefined
  },
})
